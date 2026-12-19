# Agentes de IA: herramientas, MCP y producción

**Para quién:** desarrolladores y desarrolladoras que ya programan (idealmente en TypeScript, JavaScript o Python) pero nunca construyeron un sistema con modelos de lenguaje que use herramientas. Es parte del plan de carrera "AI Software Engineer".  
**Al terminar vas a poder:**
- Decidir con criterio si un problema pide una llamada simple, un flujo fijo, un enrutador o un agente.
- Escribir el ciclo de un agente con herramientas bien diseñadas, argumentos validados, errores útiles y límites de pasos, tokens y tiempo.
- Conectar o exponer herramientas con Model Context Protocol (MCP) y evaluar los riesgos de servidores de terceros.
- Proteger un agente con permisos acotados, confirmación humana para acciones irreversibles y defensas contra la inyección de prompts por datos de herramientas.
- Probar un agente con modelos simulados y escenarios, y observarlo en producción con trazas y métricas.

**Antes conviene:** saber programar en JavaScript/TypeScript o Python y entender qué es una API HTTP (rutas de JavaScript o TypeScript y de HTTP y diseño de APIs). Recomendado haber hecho **LLMs en aplicaciones** (`llm-apps`): cómo se llama a un modelo, mensajes, tokens y salida estructurada.  
**Duración estimada:** 162 minutos (21 lecciones) + 6 ejercicios de código (~135 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `ai-agents-que-es-un-agente` Qué es un agente (y en qué se diferencia de un flujo fijo) | Al terminar vas a poder explicar qué es un agente y distinguirlo de un flujo fijo que usa un modelo. | 7 | — |
| 2 | `ai-agents-cuando-no-usar-un-agente` Cuándo NO usar un agente | … decidir entre una llamada simple, un flujo fijo o un agente. | 6 | — |
| 3 | `ai-agents-el-ciclo-del-agente` El ciclo del agente: pensar, actuar, observar | … seguir qué mensajes se intercambian en cada vuelta. | 7 | — |
| 4 | `ai-agents-como-el-modelo-pide-herramientas` Cómo el modelo pide una herramienta | … definir una herramienta y leer el pedido del modelo (nombre, argumentos, id). | 8 | — |
| 5 | `ai-agents-tu-primer-agente-en-codigo` Tu primer agente en código | … escribir un ciclo con registro cerrado de herramientas y tope de pasos. | 9 | `ai-agents-ciclo-basico` |

### Herramientas que el modelo entiende
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `ai-agents-nombres-y-descripciones-de-herramientas` Diseñar herramientas: nombres y descripciones | … nombrar y describir herramientas para que el modelo elija bien. | 7 | — |
| 7 | `ai-agents-esquemas-y-validacion` Esquemas estrictos y validación de argumentos | … diseñar esquemas (enum, required, formatos) y validar antes de ejecutar. | 8 | `ai-agents-validar-argumentos` |
| 8 | `ai-agents-errores-y-resultados-utiles` Resultados y errores que el modelo puede usar | … devolver resultados concisos y errores accionables. | 7 | — |

### Conectar herramientas con MCP
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `ai-agents-mcp-que-es` Model Context Protocol (MCP): qué es | … explicar host, cliente y servidor, y herramientas, recursos y prompts. | 8 | — |
| 10 | `ai-agents-mcp-en-la-practica` MCP en la práctica: conectar, construir y desconfiar | … elegir local o remoto, decidir si escribir un servidor y evaluar servidores de terceros. | 8 | — |

### Contexto, memoria y tareas largas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `ai-agents-manejo-del-contexto` Manejo del contexto: cuando el historial no entra | … elegir entre resultados cortos, ventana deslizante, resumen o archivos externos. | 8 | `ai-agents-recortar-contexto` |
| 12 | `ai-agents-memoria-entre-sesiones` Memoria: que el agente recuerde entre sesiones | … decidir qué recordar, dónde y cómo traerlo, cuidando datos personales y envenenamiento. | 7 | — |
| 13 | `ai-agents-planificacion-y-tareas-largas` Planificación y tareas largas | … pedir un plan, guardar el avance fuera del contexto y retomar. | 8 | — |
| 14 | `ai-agents-errores-y-reintentos-en-el-ciclo` Errores y reintentos dentro del ciclo | … distinguir transitorios de permanentes, usar espera exponencial, idempotencia y detectar bucles. | 9 | `ai-agents-reintentos` |

### Seguridad y límites
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `ai-agents-permisos-y-confirmacion-humana` Permisos, confirmación humana y acciones irreversibles | … clasificar herramientas por riesgo y decidir qué confirma una persona. | 8 | — |
| 16 | `ai-agents-inyeccion-de-prompts-por-herramientas` Inyección de prompts a través de las herramientas | … reconocer la combinación peligrosa y limitar el daño con contaminación y mínimo privilegio. | 9 | `ai-agents-control-de-permisos` |
| 17 | `ai-agents-presupuestos-de-costo-pasos-y-tiempo` Presupuestos: costo, pasos y tiempo | … poner límites y cerrar con un resultado parcial honesto. | 7 | `ai-agents-agente-con-presupuesto` |

### Patrones y producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `ai-agents-patrones-enrutador-y-cadenas` Patrones: cadenas y enrutadores | … elegir entre cadena, enrutador o agente. | 7 | — |
| 19 | `ai-agents-orquestador-y-trabajadores` Orquestador y trabajadores: cuándo usar varios agentes | … decidir si una tarea justifica varios agentes y cómo delegar. | 8 | — |
| 20 | `ai-agents-probar-agentes` Probar agentes | … combinar tests con modelo simulado y escenarios que revisan la trayectoria. | 8 | — |
| 21 | `ai-agents-observar-agentes-en-produccion` Observar agentes en producción | … definir trazas y métricas, y revisar ejecuciones reales. | 8 | — |

Ejercicios (todos en JavaScript, tipo `function`, con el modelo simulado por funciones; sin red):
`ai-agents-ciclo-basico` (1), `ai-agents-validar-argumentos` (2), `ai-agents-recortar-contexto` (2),
`ai-agents-reintentos` (2), `ai-agents-control-de-permisos` (2), `ai-agents-agente-con-presupuesto` (3).

## Ruta rápida
Si ya llamaste a un modelo con herramientas y escribiste el ciclo de pedir, ejecutar y devolver resultados, empieza en
`ai-agents-nombres-y-descripciones-de-herramientas`: el diseño de herramientas, el contexto y los controles de
seguridad y costo son lo que separa un prototipo de un agente que se puede poner en producción.

## De la versión anterior
Ruta nueva: no hay lecciones anteriores ni `legacySlugs`.

## Fuera de alcance
- **Cómo llamar a un modelo, prompts, salida estructurada y streaming:** ruta *LLMs en aplicaciones* (`llm-apps`). Aquí se mencionan solo en lo que el agente necesita.
- **Búsqueda semántica, embeddings y RAG** (usados para memoria y para recuperar documentos): ruta *RAG y búsqueda semántica* (`rag`).
- **Evals sistemáticas, jueces automáticos, red teaming y LLMOps a escala:** ruta *Evals, seguridad y LLMOps* (`llm-evals`). Aquí se cubre lo específico de agentes: modelo simulado, escenarios y trayectorias.
- **SDKs y frameworks de agentes concretos:** cambian muy rápido; la ruta enseña los conceptos estables con un cliente genérico estilo "messages" y aclara que los nombres de campos varían por proveedor.
- **Detalles de autorización OAuth de MCP y de cada versión de la especificación:** se explica el concepto y se remite a la especificación vigente (modelcontextprotocol.io; versión 2026-07-28 al escribir esta ruta).
- **Entrenamiento o ajuste fino de modelos:** no es necesario para construir agentes.
