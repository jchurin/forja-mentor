# SQL Server desde cero

**Para quién:** personas que nunca usaron SQL Server y van a trabajar (o ya trabajan) en un equipo que lo usa: backend .NET, sistemas de empresas, bancos o reportes. Sirve aunque solo hayas visto un poco de SQL.  
**Al terminar vas a poder:** levantar un SQL Server propio y diseñar tablas con tipos y restricciones adecuados; escribir T-SQL para consultar, rankear y modificar datos con transacciones, procedimientos y `MERGE` sin dejar nada a medias; encontrar y corregir consultas lentas con índices, planes de ejecución, Query Store y estadísticas de espera; manejar la concurrencia (aislamiento, bloqueos, deadlocks); y operar una base en producción con permisos mínimos, sin inyección SQL, con datos cifrados, respaldos probados, tests y despliegues seguros.  
**Antes conviene:** SQL y bases de datos relacionales (al menos hasta JOIN y GROUP BY). Para las lecciones de deadlocks y despliegue ayuda haber programado un poco en C# u otro lenguaje.  
**Duración estimada:** 3 horas y 39 minutos (219 minutos).

La ruta usa SQL Server 2022 como base, la versión más instalada a fines de 2026, y avisa cuando algo cambia en SQL Server 2025. Los ejercicios de práctica se ejecutan en SQLite (los de SQL portable) o se validan por su sintaxis T-SQL.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `sqlserver-que-es-y-tu-primer-entorno` Qué es SQL Server y cómo lo pruebas en tu computadora | Al terminar vas a poder explicar qué es una instancia de SQL Server, elegir la edición adecuada para practicar y levantar una en tu computadora con Docker. | 8 | — |
| 2 | `sqlserver-bases-esquemas-y-tablas` Bases, esquemas y tablas: dónde vive cada cosa | Al terminar vas a poder crear una base con un esquema y una tabla, escribir nombres completos de objetos y explicar para qué sirven las bases del sistema y el log. | 8 | — |
| 3 | `sqlserver-tipos-de-datos` Tipos de datos: elegir bien desde el principio | Al terminar vas a poder elegir el tipo adecuado para dinero, texto y fechas en una tabla de SQL Server y explicar qué falla si eliges mal. | 9 | — |
| 4 | `sqlserver-claves-identity-y-restricciones` Claves y restricciones: que la base se defienda sola | Al terminar vas a poder crear una tabla con clave primaria autonumérica y restricciones con nombre que rechacen datos inválidos, y elegir entre IDENTITY, SEQUENCE y GUID. | 8 | — |

### Consultar con T-SQL
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `sqlserver-select-top-y-paginacion` Consultas en T-SQL: TOP, ORDER BY y paginación | Al terminar vas a poder escribir consultas que devuelven las primeras filas con TOP, incluyen empates con WITH TIES y paginan resultados con OFFSET/FETCH o por clave. | 8 | `sqlserver-top-con-empates` |
| 6 | `sqlserver-joins-y-agregaciones` Combinar y resumir: JOIN y GROUP BY | Al terminar vas a poder escribir un reporte que combina dos tablas con LEFT JOIN, resume con GROUP BY y muestra 0 en lugar de NULL para los que no tienen datos. | 9 | `sqlserver-ventas-por-cliente` |
| 7 | `sqlserver-ctes-ventanas-y-apply` Top N por grupo: CTE, funciones de ventana y APPLY | Al terminar vas a poder obtener los N primeros de cada grupo con una CTE y ROW_NUMBER o con CROSS APPLY, y decidir cómo tratar los empates. | 9 | `sqlserver-top-n-por-categoria` |
| 8 | `sqlserver-fechas-texto-y-json` Fechas, texto y JSON: las funciones del día a día | Al terminar vas a poder agrupar ventas por período, filtrar rangos de fechas correctamente, unir y separar textos y extraer datos de un JSON con T-SQL. | 9 | — |

### Programar en el servidor
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `sqlserver-variables-y-lotes` Variables, lotes y control de flujo | Al terminar vas a poder escribir un script T-SQL con variables, decisiones y un bucle por lotes, y saber cuándo una variable deja de existir. | 8 | — |
| 10 | `sqlserver-transacciones-y-errores` Transacciones y errores: todo o nada | Al terminar vas a poder escribir una operación de varios pasos que se confirma completa o se deshace completa, capturando y relanzando el error con TRY/CATCH y THROW. | 10 | — |
| 11 | `sqlserver-procedimientos-y-funciones` Procedimientos almacenados y funciones | Al terminar vas a poder crear un procedimiento almacenado con parámetros y manejo de errores, y elegir entre un procedimiento, una función escalar y una función inline. | 9 | `sqlserver-transferencia-try-catch` |
| 12 | `sqlserver-output-y-merge` OUTPUT y MERGE: sincronizar datos y saber qué cambió | Al terminar vas a poder sincronizar una tabla con datos de otra usando MERGE de forma segura y registrar cada cambio con OUTPUT. | 10 | `sqlserver-merge-sincronizar-precios` |

### Rendimiento
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `sqlserver-indices-clustered-y-nonclustered` Cómo guarda SQL Server una tabla: índices clustered y nonclustered | Al terminar vas a poder explicar cómo usa SQL Server un índice clustered y uno nonclustered para encontrar filas, y elegir una buena clave para la tabla. | 9 | — |
| 14 | `sqlserver-indices-de-cobertura` Índices de cobertura y consultas que sí usan el índice | Al terminar vas a poder diseñar un índice que cubra una consulta frecuente sin Key Lookups y reescribir filtros para que puedan usarlo. | 10 | `sqlserver-indice-de-cobertura-include` |
| 15 | `sqlserver-planes-de-ejecucion` Leer un plan de ejecución | Al terminar vas a poder medir una consulta con lecturas lógicas y encontrar en su plan de ejecución la causa más probable de su lentitud. | 9 | — |
| 16 | `sqlserver-parameter-sniffing-y-query-store` Parameter sniffing y Query Store | Al terminar vas a poder reconocer un caso de parameter sniffing, elegir un remedio y usar Query Store para encontrar y estabilizar una consulta con regresión. | 9 | — |

### Muchos usuarios a la vez
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `sqlserver-aislamiento-y-rcsi` Niveles de aislamiento: qué ve cada transacción | Al terminar vas a poder elegir un nivel de aislamiento para un caso concreto y evitar actualizaciones perdidas con operaciones atómicas o rowversion. | 10 | — |
| 18 | `sqlserver-bloqueos-y-deadlocks` Bloqueos y deadlocks: cuando las sesiones se esperan | Al terminar vas a poder encontrar con una consulta la sesión que encabeza una cadena de bloqueos y aplicar las reglas que previenen y manejan los deadlocks. | 10 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `sqlserver-logins-usuarios-y-roles` Quién entra y qué puede hacer: logins, usuarios y roles | Al terminar vas a poder crear la identidad de una aplicación con permisos mínimos usando login, usuario, rol propio y permisos por esquema. | 9 | — |
| 20 | `sqlserver-sql-dinamico-sin-inyeccion` SQL dinámico sin inyección | Al terminar vas a poder construir una búsqueda con filtros y orden opcionales usando sp_executesql con parámetros, sin posibilidad de inyección SQL. | 9 | — |
| 21 | `sqlserver-rls-y-cifrado` Proteger los datos: Row-Level Security y cifrado | Al terminar vas a poder aislar los datos de cada cliente con Row-Level Security y elegir el tipo de cifrado según la amenaza. | 10 | — |
| 22 | `sqlserver-respaldos-y-alta-disponibilidad` No perder datos: respaldos, restauración y réplicas | Al terminar vas a poder diseñar una estrategia de respaldos a partir de RPO y RTO y restaurar una base al minuto anterior a un error. | 10 | — |
| 23 | `sqlserver-esperas-y-configuracion` El servidor está lento: esperas y configuración básica | Al terminar vas a poder leer las esperas principales de una instancia para saber qué recurso falta y revisar las opciones de configuración más importantes. | 9 | — |
| 24 | `sqlserver-tests-despliegue-y-errores-comunes` Llevar cambios a producción: tests, despliegues y errores comunes | Al terminar vas a poder escribir un test automático para un procedimiento, desplegar un cambio de esquema sin cortar la app y reconocer los errores más comunes en SQL Server. | 10 | — |

## Ruta rápida
Si ya escribes consultas con `JOIN`, `GROUP BY` y funciones de ventana en SQL Server, empieza por `sqlserver-variables-y-lotes` (lección 9). Ahí comienza lo propio de trabajar *dentro* del servidor (transacciones, procedimientos, `MERGE`) y desde ese punto se apoya todo lo de rendimiento, concurrencia y producción. Si solo te interesa operar o afinar una base existente, puedes ir directo al módulo Rendimiento (lección 13).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `sqlserver-arquitectura-y-herramientas` | `sqlserver-que-es-y-tu-primer-entorno` (instancia, ediciones, Docker y herramientas) y `sqlserver-bases-esquemas-y-tablas` (bases del sistema, archivos de datos y log) |
| `sqlserver-tipos-de-datos` | Se conserva el slug: `sqlserver-tipos-de-datos`; IDENTITY, SEQUENCE y GUID pasaron a `sqlserver-claves-identity-y-restricciones` y JSON a `sqlserver-fechas-texto-y-json` |
| `sqlserver-t-sql-esencial` | `sqlserver-variables-y-lotes` (lotes y variables), `sqlserver-select-top-y-paginacion` (TOP y paginación), `sqlserver-fechas-texto-y-json` (novedades de 2022) y `sqlserver-transacciones-y-errores` (TRY/CATCH y THROW) |
| `sqlserver-merge-output-y-dml-avanzado` | `sqlserver-output-y-merge`; los borrados por lotes, en `sqlserver-variables-y-lotes` |
| `sqlserver-indices-clustered-nonclustered-columnstore` | `sqlserver-indices-clustered-y-nonclustered` (incluye columnstore) y `sqlserver-indices-de-cobertura` (INCLUDE, SARGable, filtrados) |
| `sqlserver-procedimientos-almacenados-y-funciones` | `sqlserver-procedimientos-y-funciones`; el SQL dinámico, en `sqlserver-sql-dinamico-sin-inyeccion` |
| `sqlserver-planes-de-ejecucion-y-query-store` | `sqlserver-planes-de-ejecucion` y `sqlserver-parameter-sniffing-y-query-store` |
| `sqlserver-transacciones-aislamiento-y-snapshot` | `sqlserver-aislamiento-y-rcsi`; transacciones básicas en `sqlserver-transacciones-y-errores` |
| `sqlserver-bloqueos-bloqueos-en-cadena-y-deadlocks` | `sqlserver-bloqueos-y-deadlocks` |
| `sqlserver-seguridad-logins-rls-always-encrypted` | `sqlserver-logins-usuarios-y-roles` y `sqlserver-rls-y-cifrado` |
| `sqlserver-respaldos-alta-disponibilidad-y-rendimiento` | `sqlserver-respaldos-y-alta-disponibilidad` y `sqlserver-esperas-y-configuracion` |

Temas nuevos que no estaban: claves y restricciones con nombre, JOIN y GROUP BY en T-SQL, CTEs y APPLY, tests con tSQLt, migraciones idempotentes, expandir y contraer, y errores comunes.

## Fuera de alcance
- **SQL desde cero** (SELECT, WHERE, normalización): se repasa lo justo; la base completa está en la ruta SQL y bases de datos relacionales.
- **Acceso desde una app .NET** (Entity Framework Core, Dapper, `Microsoft.Data.SqlClient` en profundidad): rutas de C# y ASP.NET Core.
- **Administración avanzada de alta disponibilidad** (armar un clúster de Windows, Failover Cluster Instances, log shipping paso a paso, Distributed AG): se explica qué son los Availability Groups y cuándo usar cada modo, pero montarlos es tarea de administración dedicada.
- **Funciones de SQL Server 2025** (tipo `vector`, búsqueda semántica, tipo `json` nativo en profundidad): se mencionan donde corresponde; la ruta se apoya en 2022 porque es la versión más usada.
- **Servicios de BI** (SSIS, SSRS, SSAS) y **Extended Events en profundidad**: son herramientas aparte; solo se usa `system_health` y `blocked_process_report`.
- **Azure SQL en detalle** (niveles de servicio, serverless, elastic pools): ver la ruta de Azure.
