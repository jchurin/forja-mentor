# Elasticsearch desde cero

**Para quién:** personas que programan un poco (saben qué es un JSON y una petición HTTP) y nunca usaron Elasticsearch, o lo usaron copiando consultas sin entender por qué devolvían lo que devolvían. No hace falta saber nada de motores de búsqueda: cada término se explica desde cero.  
**Al terminar vas a poder:** diseñar el mapping de un índice eligiendo bien entre `text`, `keyword` y `nested`; armar analizadores para español con sinónimos y autocompletado; escribir búsquedas con `bool`, entender por qué un resultado sale primero (BM25) y ajustar la relevancia; construir paneles y facetas con agregaciones y recorrer millones de resultados con PIT + `search_after`; usar Elasticsearch desde tu app (cliente oficial, Bulk API, alias, ILM, data streams) con tests, seguridad, rendimiento, snapshots y operación diaria de un equipo real.  
**Antes conviene:** Fundamentos de programación y HTTP y diseño de APIs. JavaScript (o Node.js) ayuda en el módulo «Desde tu aplicación» y en dos ejercicios. Docker desde cero es útil para el entorno local, pero no es obligatorio.  
**Duración estimada:** 3 horas y 19 minutos (199 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `elasticsearch-que-es-y-cuando-usarlo` Qué es Elasticsearch y qué problema resuelve | Al terminar vas a poder explicar por qué un buscador con `LIKE` se queda corto, qué es un motor de búsqueda y cuándo conviene (y cuándo no) usar Elasticsearch. | 7 | — |
| 2 | `elasticsearch-tu-entorno-docker-y-kibana` Tu entorno: Elasticsearch en Docker y Kibana | Al terminar vas a poder levantar Elasticsearch en tu computadora, conectarte con usuario y certificado y enviar tus primeras peticiones. | 7 | — |
| 3 | `elasticsearch-documentos-e-indices-con-la-api-rest` Documentos e índices con la API REST | Al terminar vas a poder crear, leer, actualizar y borrar documentos y explicar por qué una búsqueda tarda hasta un segundo en ver lo nuevo. | 8 | — |
| 4 | `elasticsearch-shards-replicas-y-nodos` Cómo crece: nodos, shards y réplicas | Al terminar vas a poder explicar cómo un índice se reparte en shards y réplicas entre nodos y elegir cuántos primarios y réplicas crear. | 8 | — |

### Modelar los datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `elasticsearch-indice-invertido-text-y-keyword` El índice invertido: `text` y `keyword` | Al terminar vas a poder explicar cómo el índice invertido encuentra texto y decidir si un campo es `text`, `keyword` o ambos. | 8 | — |
| 6 | `elasticsearch-mapping-explicito-y-tipos` Un mapping explícito y los tipos de campo | Al terminar vas a poder escribir un mapping estricto con los tipos correctos y evitar las trampas del mapping dinámico. | 8 | `elasticsearch-mapping-de-productos` |
| 7 | `elasticsearch-object-y-nested` Objetos, arrays y `nested` | Al terminar vas a poder detectar cuándo un array de objetos da resultados falsos y resolverlo con `nested` o `flattened`. | 7 | — |
| 8 | `elasticsearch-analizadores-por-dentro` Analizadores por dentro | Al terminar vas a poder leer un analizador (char filters, tokenizer, token filters), probarlo con `_analyze` y depurar una búsqueda sin resultados. | 8 | `elasticsearch-analizador-e-indice-invertido` |
| 9 | `elasticsearch-analizador-para-espanol-sinonimos-y-autocompletado` Un analizador para español, sinónimos y autocompletado | Al terminar vas a poder crear un analizador propio para español, aplicar sinónimos solo al buscar y armar autocompletado con edge n-grams. | 9 | — |

### Buscar con relevancia
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `elasticsearch-match-busqueda-de-texto` Buscar texto con `match` | Al terminar vas a poder buscar el texto de un usuario con `match`, `multi_match` y `match_phrase`, tolerar errores de tipeo y leer la respuesta. | 8 | — |
| 11 | `elasticsearch-filtros-exactos-term-y-range` Filtros exactos: `term`, `range` y el contexto de filtro | Al terminar vas a poder filtrar por valores exactos, rangos y fechas relativas, y evitar el clásico `term` sobre un campo `text`. | 8 | — |
| 12 | `elasticsearch-bool-query` Combinar condiciones con `bool` | Al terminar vas a poder repartir las condiciones de una búsqueda real entre `must`, `should`, `filter` y `must_not`. | 8 | `elasticsearch-bool-query-de-catalogo` |
| 13 | `elasticsearch-relevancia-bm25` Por qué un resultado sale primero: BM25 | Al terminar vas a poder explicar cómo BM25 calcula el score con IDF, frecuencia y longitud, y usar `explain` para entender un ranking. | 9 | `elasticsearch-ranking-bm25` |
| 14 | `elasticsearch-ajustar-relevancia-y-busqueda-hibrida` Ajustar la relevancia y búsqueda híbrida | Al terminar vas a poder sumar señales de negocio al score, medir cambios con un conjunto de consultas y combinar búsqueda léxica y semántica. | 9 | — |

### Analizar y recorrer resultados
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `elasticsearch-agregaciones-metricas-y-buckets` Agregaciones: métricas y buckets | Al terminar vas a poder armar un panel con `terms`, `date_histogram`, sumas, promedios y `cardinality` en una sola petición. | 8 | `elasticsearch-agregaciones-de-ventas` |
| 16 | `elasticsearch-facetas-y-agregaciones-grandes` Facetas, precisión y agregaciones grandes | Al terminar vas a poder construir facetas con `post_filter`, entender cuándo `terms` es imprecisa y recorrer todos los buckets con `composite`. | 8 | — |
| 17 | `elasticsearch-paginacion-search-after-y-pit` Paginación profunda con `search_after` y PIT | Al terminar vas a poder paginar sin castigar al clúster: primeras páginas con `from`/`size` y recorridos completos con PIT + `search_after`. | 9 | `elasticsearch-paginacion-pit-search-after` |

### Desde tu aplicación
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `elasticsearch-cliente-oficial-y-bulk` El cliente oficial, la Bulk API y la sincronización | Al terminar vas a poder buscar e indexar desde Node.js, cargar datos en lote sin perder errores y mantener Elasticsearch al día con tu base principal. | 9 | — |
| 19 | `elasticsearch-alias-y-reindexar-sin-cortes` Alias y reindexar sin cortes | Al terminar vas a poder cambiar el mapping de un índice en producción con `_reindex` y un cambio atómico de alias, sin cortar el servicio. | 8 | — |
| 20 | `elasticsearch-rollover-ilm-y-data-streams` Datos que crecen: rollover, ILM y data streams | Al terminar vas a poder guardar logs y eventos en un data stream con retención y fases hot, warm, cold y delete. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `elasticsearch-tests-y-despliegue` Tests y despliegue | Al terminar vas a poder probar tus búsquedas contra un Elasticsearch real y desechable, versionar mappings y políticas como código y elegir dónde desplegar. | 9 | — |
| 22 | `elasticsearch-seguridad-acceso-y-roles` Seguridad: red, API keys y roles | Al terminar vas a poder cerrar el acceso de red, dar a cada app una API key de mínimo privilegio y aislar datos con seguridad a nivel de documento y campo. | 9 | — |
| 23 | `elasticsearch-rendimiento-shards-ingesta-y-consultas` Rendimiento: shards, ingesta y consultas | Al terminar vas a poder dimensionar shards, acelerar una carga masiva y encontrar consultas lentas con `profile` y el slow log. | 9 | — |
| 24 | `elasticsearch-salud-snapshots-y-errores-comunes` Salud del clúster, snapshots y errores comunes | Al terminar vas a poder diagnosticar un clúster amarillo o rojo, vigilar el disco, programar snapshots y repasar los errores típicos antes de salir a producción. | 9 | — |

## Ruta rápida
Si ya indexaste documentos y escribiste algún `match` o `term`, empieza en **`elasticsearch-bool-query`** (lección 12): desde ahí la ruta cubre relevancia, agregaciones, paginación profunda, el cliente oficial, alias, ILM, tests, seguridad, rendimiento y operación. Si tus búsquedas devuelven resultados raros, repasa antes las lecciones 5, 8 y 11 (índice invertido, analizadores y `term` frente a `match`).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `elasticsearch-arquitectura-nodos-shards-y-replicas` | `elasticsearch-shards-replicas-y-nodos` (el arranque local pasó a `elasticsearch-tu-entorno-docker-y-kibana` y el refresh a la lección 3) |
| `elasticsearch-documentos-indices-y-api-rest` | `elasticsearch-documentos-e-indices-con-la-api-rest` (Bulk API, concurrencia y cliente en `elasticsearch-cliente-oficial-y-bulk`) |
| `elasticsearch-mappings-y-tipos-de-campo` | `elasticsearch-mapping-explicito-y-tipos` (+ lecciones 5 y 7) |
| `elasticsearch-analizadores-y-tokenizers` | `elasticsearch-analizadores-por-dentro` (+ lección 9) |
| `elasticsearch-consultas-full-text-vs-term` | `elasticsearch-filtros-exactos-term-y-range` (+ lección 10) |
| `elasticsearch-bool-queries-y-relevancia-bm25` | `elasticsearch-bool-query` (+ lecciones 13 y 14) |
| `elasticsearch-agregaciones` | `elasticsearch-agregaciones-metricas-y-buckets` (+ lección 16) |
| `elasticsearch-paginacion-profunda-search-after` | `elasticsearch-paginacion-search-after-y-pit` |
| `elasticsearch-ciclo-de-vida-ilm-y-alias` | `elasticsearch-rollover-ilm-y-data-streams` (alias y reindexación en la lección 19) |
| `elasticsearch-rendimiento-indexacion-y-busqueda` | `elasticsearch-rendimiento-shards-ingesta-y-consultas` |
| `elasticsearch-salud-del-cluster-y-operaciones` | `elasticsearch-salud-snapshots-y-errores-comunes` (rolling upgrades en la lección 21) |
| `elasticsearch-seguridad` | `elasticsearch-seguridad-acceso-y-roles` |

## Fuera de alcance
- **ES|QL y Kibana en profundidad** (dashboards, Discover, Lens): se mencionan, pero la ruta se centra en la API de búsqueda que usa una aplicación. La documentación de Elastic cubre ES|QL con detalle.
- **Machine learning, transforms y detección de anomalías:** son funciones de analítica avanzada que la mayoría de los equipos de producto no usa en su primera integración.
- **Observabilidad con el Elastic Stack** (Beats, Elastic Agent, APM): la ruta enseña cómo guardar logs en data streams, no cómo montar una plataforma de observabilidad. Ver la ruta Docker, CI/CD y observabilidad.
- **Búsqueda vectorial a fondo** (cuantización, HNSW, modelos de inferencia propios): la lección 14 explica la idea y la búsqueda híbrida; los embeddings y RAG se ven en las rutas RAG y Apps con LLMs.
- **Operar OpenSearch:** comparte la base, pero sus APIs avanzadas y su seguridad difieren; se menciona como alternativa en la lección 1.
- **Clústeres multi-región** (cross-cluster replication y search): son configuraciones de equipos de plataforma con clústeres grandes.
