# Evals, seguridad y LLMOps

**Para quién:** desarrolladores que ya programan (y idealmente ya hicieron una primera integración con un modelo de
lenguaje) y necesitan que esa función con IA sea confiable, segura y barata de operar en un equipo real.  
**Al terminar vas a poder:**
- Diseñar un set de evaluación con casos reales, bordes y adversariales, y medirlo con chequeos deterministas y con un LLM como juez calibrado.
- Bloquear regresiones en CI con umbrales y repeticiones, y versionar prompts y modelos para saber qué cambió.
- Reconocer inyección de prompts directa e indirecta, fugas de datos y salida insegura, y aplicar defensas en capas.
- Operar en producción con trazas, métricas, feedback de usuarios, presupuestos de costo y latencia, y un plan de lanzamiento con rollback.

**Antes conviene:** `llm-apps` (LLMs en aplicaciones). Ayudan `testing` y `seguridad`. Para alucinaciones con
documentos propios, `rag`; para herramientas y agentes, `ai-agents`.  
**Duración estimada:** 157 minutos.

## Temario

### Por qué medir
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `llm-evals-por-que-medir` Por qué un LLM necesita evals | Al terminar vas a poder explicar por qué los tests clásicos no alcanzan y qué es una eval. | 7 | — |
| 2 | `llm-evals-definir-que-es-bueno` Definir qué es «bueno» | … escribir criterios medibles y una rúbrica para tu caso. | 7 | — |
| 3 | `llm-evals-armar-el-set-de-evaluacion` Armar el set de evaluación | … construir un set con casos reales, bordes y adversariales. | 8 | `llm-evals-correr-un-set` |

### Cómo se mide
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `llm-evals-chequeos-deterministas` Chequeos deterministas | … medir formato, exact match, regex y ejecución de código sin otro modelo. | 8 | `llm-evals-validar-formato` |
| 5 | `llm-evals-llm-como-juez` LLM como juez | … escribir un prompt de juez con rúbrica y salida estructurada. | 8 | — |
| 6 | `llm-evals-sesgos-del-juez` Los sesgos del juez | … detectar sesgos de posición, verbosidad y autopreferencia, y calibrar con humanos. | 7 | — |
| 7 | `llm-evals-comparacion-por-pares` Comparación por pares | … comparar dos versiones con win rate y orden intercambiado. | 7 | `llm-evals-pares-sin-sesgo` |
| 8 | `llm-evals-medir-alucinaciones` Alucinaciones y cómo medirlas | … medir si una respuesta está respaldada por las fuentes. | 8 | — |

### Evals en el día a día
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `llm-evals-evals-en-ci` Evals en CI y umbrales | … configurar una compuerta de CI que tolere el no determinismo. | 8 | `llm-evals-compuerta-de-ci` |
| 10 | `llm-evals-versionar-prompts-y-modelos` Versionar prompts y modelos | … tratar prompt, modelo y parámetros como una versión reproducible. | 7 | — |
| 11 | `llm-evals-trazas-y-observabilidad` Trazas y observabilidad | … instrumentar llamadas con trazas y decidir qué guardar. | 7 | — |
| 12 | `llm-evals-metricas-y-feedback` Métricas en producción y feedback | … elegir métricas online y cerrar el ciclo con feedback de usuarios. | 7 | — |

### Seguridad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `llm-evals-inyeccion-de-prompts` Inyección de prompts directa e indirecta | … reconocer ambos tipos en un caso real. | 8 | — |
| 14 | `llm-evals-defensas-en-capas` Defensas en capas | … diseñar defensas que limiten el daño aunque la inyección funcione. | 8 | `llm-evals-guardia-de-herramientas` |
| 15 | `llm-evals-salida-insegura` La salida del modelo no es confiable | … manejar la salida como entrada de usuario (XSS, SQL, comandos). | 7 | — |
| 16 | `llm-evals-fuga-de-datos-y-pii` Fuga de datos y PII | … evitar fugas de datos personales, secretos y del prompt de sistema. | 8 | `llm-evals-redactar-pii` |
| 17 | `llm-evals-red-teaming` Red teaming: atacar tu propio sistema | … convertir ataques en casos de eval permanentes. | 7 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `llm-evals-costos-bajo-control` Costos bajo control | … estimar y limitar el costo por pedido y por usuario. | 7 | — |
| 19 | `llm-evals-latencia-bajo-control` Latencia bajo control | … definir presupuestos de latencia con timeouts, streaming y fallbacks. | 7 | — |
| 20 | `llm-evals-lanzamiento-y-rollback` Lanzamiento y rollback | … lanzar un cambio en etapas y revertirlo rápido. | 8 | — |
| 21 | `llm-evals-ciclo-completo` El ciclo completo de LLMOps | … recorrer de punta a punta un incidente real y su arreglo. | 8 | — |

## Ruta rápida
Si ya escribiste tests para funciones con LLM y sabes qué es un set de evaluación, empieza en
`llm-evals-llm-como-juez`: desde ahí empieza lo que más falla en equipos con experiencia (jueces sin calibrar,
CI sin tolerancia al ruido, seguridad y operación).

## De la versión anterior
Ruta nueva: no hay lecciones anteriores.

## Fuera de alcance
- Cómo llamar a la API, tokens, prompts y salida estructurada: ruta `llm-apps`.
- Cómo armar la búsqueda de documentos (embeddings, chunking, retrieval): ruta `rag`. Acá solo se mide si la respuesta está respaldada.
- Diseño de agentes, herramientas y MCP: ruta `ai-agents`. Acá solo se ve cómo limitar el daño de una herramienta.
- Entrenamiento o fine-tuning de modelos y benchmarks públicos de investigación: no son trabajo del día a día de un equipo de producto.

## Decisiones y fuentes
- Taxonomía de riesgos alineada con el OWASP Top 10 para aplicaciones LLM (edición 2025: inyección de prompts,
  divulgación de información sensible, manejo inseguro de la salida, agencia excesiva, fuga del prompt de sistema,
  desinformación, consumo sin límites).
- Trazas: las convenciones semánticas GenAI de OpenTelemetry (`gen_ai.*`) siguen en estado «Development» a fines de
  2026; la ruta enseña el concepto y menciona los atributos sin prometer estabilidad.
- Sesgos del juez (posición, verbosidad, autopreferencia): documentados en la literatura de LLM-as-a-judge.
- Neutral entre proveedores: el código usa un cliente genérico; precios, límites y tamaños de contexto se consultan
  en la documentación de cada proveedor.
