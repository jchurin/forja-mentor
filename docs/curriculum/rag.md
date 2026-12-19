# RAG y búsqueda semántica

**Para quién:** desarrolladores que ya programan (idealmente en TypeScript o Python) y quieren que una app con un
modelo de lenguaje responda con **sus propios datos**: manuales, tickets, políticas internas, catálogos. No hace falta
haber construido nada con LLMs.  
**Al terminar vas a poder:**
- Diseñar y construir un sistema RAG completo: indexación, búsqueda, armado del prompt y respuesta con citas.
- Elegir cómo fragmentar documentos, qué metadatos guardar y cómo mantener el índice actualizado.
- Montar búsqueda vectorial en Postgres con pgvector, sumarle búsqueda por palabras clave (híbrida) y re-ranking.
- Garantizar que nadie recupere datos de otro usuario o cliente, y medir la recuperación con recall@k y precisión@k.
- Depurar respuestas malas paso a paso, estimar costos y decidir entre RAG, contexto largo y ajuste fino.

**Antes conviene:** *LLMs en aplicaciones* (`llm-apps`: tokens, prompts y llamadas a la API) y nociones de SQL
(*SQL y bases de datos*). Se recomienda *Evals, seguridad y LLMOps* (`llm-evals`) después de esta ruta.  
**Duración estimada:** 157 minutos.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `rag-por-que-rag` Por qué tu modelo no conoce tus datos | Explicar las tres razones para usar RAG: datos privados, datos actualizados y citas | 6 | — |
| 2 | `rag-el-recorrido-de-una-pregunta` El recorrido de una pregunta | Dibujar las dos fases de un RAG (indexar y consultar) y qué pasa en cada paso | 7 | — |
| 3 | `rag-embeddings-texto-como-coordenadas` Embeddings: el texto convertido en coordenadas | Explicar qué es un embedding y por qué textos parecidos quedan cerca | 7 | — |
| 4 | `rag-similitud-coseno` Medir parecido: la similitud coseno | Calcular la similitud coseno y leer correctamente sus valores | 7 | `rag-similitud-coseno` |
| 5 | `rag-busqueda-semantica-top-k` Tu primera búsqueda semántica | Implementar una búsqueda top-k y reconocer cuándo falla la búsqueda por significado | 7 | `rag-top-k-semantico` |

### Preparar los documentos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `rag-fragmentar-documentos` Fragmentar documentos (chunking) | Elegir tamaño, solapamiento y puntos de corte de los fragmentos | 8 | `rag-fragmentar-con-solapamiento` |
| 7 | `rag-metadatos-en-cada-fragmento` Metadatos: lo que viaja con cada fragmento | Decidir qué metadatos guardar para filtrar, citar, actualizar y depurar | 7 | — |
| 8 | `rag-bases-vectoriales` Bases vectoriales y búsqueda aproximada | Explicar qué resuelve un índice vectorial y qué se resigna con la búsqueda aproximada | 8 | — |
| 9 | `rag-pgvector-en-postgres` Búsqueda vectorial en Postgres con pgvector | Crear la tabla, el índice HNSW y la consulta de vecinos más cercanos | 8 | — |
| 10 | `rag-pipeline-de-indexacion` El pipeline de indexación y su actualización | Diseñar una ingesta que procese solo lo que cambió y no deje fragmentos huérfanos | 8 | — |

### Responder con fuentes
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `rag-armar-el-prompt-con-contexto` Armar el prompt con el contexto recuperado | Escribir un prompt que use el contexto, admita "no sé" y trate los fragmentos como datos | 8 | — |
| 12 | `rag-citar-fuentes` Citar fuentes y verificar las citas | Pedir citas al modelo y comprobar en tu código que son reales | 7 | — |

### Buscar mejor
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `rag-busqueda-hibrida` Búsqueda híbrida: palabras clave + vectores | Combinar BM25 y búsqueda vectorial con Reciprocal Rank Fusion | 8 | `rag-fusion-rrf` |
| 14 | `rag-re-ranking` Re-ranking: una segunda opinión más cuidadosa | Agregar un re-ranker y decidir cuántos candidatos pasarle | 7 | — |
| 15 | `rag-reescribir-la-consulta` Reescribir la consulta en una conversación | Convertir preguntas de seguimiento en consultas que se entienden solas | 7 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `rag-filtros-por-permisos` Filtros por permisos: que nadie vea lo ajeno | Filtrar por cliente y permisos antes de buscar, nunca después de generar | 8 | `rag-recuperacion-segura` |
| 17 | `rag-evaluar-la-recuperacion` Evaluar la recuperación: recall@k y precisión@k | Armar un set de evaluación y medir la búsqueda con números | 8 | `rag-recall-y-precision` |
| 18 | `rag-depurar-fallas-tipicas` Fallas típicas y cómo depurarlas | Localizar en qué paso del pipeline se pierde la respuesta correcta | 8 | — |
| 19 | `rag-costos-de-indexar-y-consultar` Costos de indexar y consultar | Identificar qué partes cuestan y cómo bajar el costo sin perder calidad | 7 | — |
| 20 | `rag-vs-contexto-largo-vs-ajuste-fino` RAG, contexto largo o ajuste fino | Elegir la estrategia adecuada para un caso y justificarla | 7 | — |
| 21 | `rag-arquitectura-de-un-asistente-completo` La arquitectura de un asistente completo | Diseñar de punta a punta un asistente con RAG listo para producción | 9 | — |

## Ruta rápida
Si ya armaste un RAG básico (generaste embeddings, guardaste fragmentos y los pegaste en un prompt), empieza en
`rag-busqueda-hibrida`: desde ahí se ve lo que separa una demo de un sistema que funciona en un equipo real
(híbrida, re-ranking, permisos, evaluación, depuración y costos). Antes repasa `rag-pipeline-de-indexacion` si tu
índice nunca se actualizó.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| — (ruta nueva) | — |

## Fuera de alcance
- **Cómo funciona un LLM por dentro, tokens, prompts en general, salida estructurada y streaming:** ruta *LLMs en
  aplicaciones* (`llm-apps`). Acá solo se usan.
- **RAG agéntico** (el modelo decide cuándo y qué buscar como herramienta) y **MCP**: ruta *Agentes de IA*
  (`ai-agents`). Se menciona en las lecciones 15 y 21.
- **Evaluar la respuesta final** (fidelidad al contexto, LLM como juez), **inyección de prompts** a fondo y
  observabilidad en producción: ruta *Evals, seguridad y LLMOps* (`llm-evals`). Acá se mide la recuperación.
- **Entrenar modelos de embeddings o re-rankers propios, y grafos de conocimiento (GraphRAG):** temas de
  especialización; la ruta explica cuándo podrían convenir, sin implementarlos.
- **Detalles de cada proveedor o base vectorial:** cambian rápido. Se enseñan los conceptos estables y pgvector como
  ejemplo concreto; precios, límites y dimensiones se consultan en la documentación de cada uno.

## Decisiones y fuentes
- pgvector: sintaxis (`vector(n)`, `hnsw`, `vector_cosine_ops`, `<=>`, `hnsw.ef_search`) y la versión 1.0
  (diciembre de 2026), que activa por defecto los *iterative index scans* de HNSW, verificadas en el README y el
  CHANGELOG oficiales.
- Búsqueda híbrida con RRF y re-ranking con cross-encoders: práctica estándar recomendada incluso por la
  documentación de pgvector y por la literatura reciente de RAG.
- RAG frente a contexto largo: se presenta como decisión de costo, latencia, frescura, permisos y precisión, sin
  cifras de proveedores (cambian cada pocos meses).
