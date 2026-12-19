# LLMs en aplicaciones

**Para quién:** desarrolladores que ya programan (por ejemplo, una API o una app web) pero nunca construyeron nada con
modelos de lenguaje. Primera ruta del plan de carrera "AI Software Engineer".  
**Al terminar vas a poder:**
- Explicar cómo genera texto un modelo de lenguaje (tokens, contexto, probabilidad) y por qué a veces inventa.
- Llamar a un modelo por API desde tu backend, con mensajes, rol de sistema, parámetros y streaming.
- Pedir y validar salida estructurada con JSON Schema y conectar al modelo con una función de tu código.
- Operar una integración real: errores y reintentos, límites de uso, caché de prompts, costos y latencia.
- Elegir un modelo, proteger los datos que envías y diseñar una experiencia honesta ante los errores del modelo.

**Antes conviene:** Fundamentos de programación, HTTP y diseño de APIs, y algo de JavaScript/TypeScript o Python.  
**Duración estimada:** 152 minutos (21 lecciones).

## Temario

### Cómo funciona un modelo de lenguaje
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `llm-apps-que-es-un-modelo-de-lenguaje` Qué es un modelo de lenguaje | Explicar que un modelo genera texto prediciendo el siguiente fragmento, uno por vez. | 7 | — |
| 2 | `llm-apps-tokens-y-ventana-de-contexto` Tokens y ventana de contexto | Estimar tokens y explicar qué pasa cuando una conversación no entra en el contexto. | 7 | — |
| 3 | `llm-apps-por-que-alucina` Por qué un modelo inventa cosas | Reconocer cuándo es probable una alucinación y qué la reduce. | 7 | — |
| 4 | `llm-apps-temperatura-y-parametros` Temperatura y otros parámetros | Elegir temperatura y límite de salida según la tarea. | 7 | — |

### Tu primera integración
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `llm-apps-llamar-a-un-modelo-por-api` Llamar a un modelo por API | Hacer una llamada con `fetch` y leer texto, motivo de corte y uso de tokens. | 8 | — |
| 6 | `llm-apps-rol-de-sistema-y-conversaciones` Rol de sistema y conversaciones | Mantener una conversación reenviando el historial y recortarlo. | 8 | `llm-apps-recortar-historial` |
| 7 | `llm-apps-costos-y-latencia` Costos y latencia | Estimar el costo y el tiempo de una función con IA antes de lanzarla. | 7 | `llm-apps-estimar-costo` |
| 8 | `llm-apps-claves-y-backend` La clave en el servidor, nunca en el navegador | Armar un endpoint propio que proteja la clave y limite el abuso. | 7 | — |

### Escribir buenos prompts
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `llm-apps-instrucciones-claras` Instrucciones claras | Reescribir un prompt vago con tarea, contexto, formato y criterios. | 7 | — |
| 10 | `llm-apps-ejemplos-en-el-prompt` Enseñar con ejemplos | Agregar ejemplos variados que fijen formato y criterio. | 6 | — |
| 11 | `llm-apps-delimitar-datos` Separar instrucciones de datos | Delimitar los datos externos y no confiar en instrucciones que vengan dentro. | 7 | — |

### Respuestas que tu código entiende
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `llm-apps-salida-estructurada-json-schema` Salida estructurada con JSON Schema | Pedir un objeto con un esquema y saber qué garantiza. | 8 | — |
| 13 | `llm-apps-validar-la-salida` Validar lo que responde el modelo | Validar en capas: corte, esquema y reglas de negocio. | 7 | `llm-apps-validar-respuesta-json` |
| 14 | `llm-apps-streaming` Streaming: mostrar la respuesta mientras se escribe | Consumir una respuesta por eventos y manejar cortes a mitad. | 8 | `llm-apps-leer-stream-sse` |
| 15 | `llm-apps-uso-de-herramientas` Uso de herramientas (function calling) | Declarar una herramienta, ejecutarla y devolver su resultado. | 9 | `llm-apps-ejecutar-herramienta` |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `llm-apps-errores-reintentos-y-limites` Errores, reintentos y límites de uso | Decidir qué errores reintentar y con qué espera. | 8 | `llm-apps-reintentos-con-espera` |
| 17 | `llm-apps-cache-de-prompts` Caché de prompts | Ordenar un prompt para que su parte fija se reutilice. | 7 | — |
| 18 | `llm-apps-elegir-modelo` Elegir modelo | Elegir modelo con casos de prueba y calidad, costo y latencia. | 7 | — |
| 19 | `llm-apps-privacidad-de-los-datos` Privacidad de los datos que envías | Decidir qué datos enviar y qué revisar del proveedor. | 7 | — |
| 20 | `llm-apps-imagenes-y-multimodalidad` Imágenes: modelos multimodales | Enviar una imagen y conocer sus límites. | 6 | — |
| 21 | `llm-apps-disenar-productos-con-ia` Diseñar productos con IA | Diseñar expectativas, control humano y manejo de errores en la UX. | 7 | — |

## Ruta rápida
Si ya llamaste a un modelo por API y entiendes tokens y temperatura, empieza en
`llm-apps-salida-estructurada-json-schema`: desde ahí la ruta trata lo que separa una demo de un producto
(salida validada, streaming, herramientas, errores, caché, privacidad).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| — (ruta nueva) | — |

## Fuera de alcance
- **RAG, embeddings y búsqueda semántica** (responder con tus propios documentos): ruta `rag`.
- **Agentes** (el modelo encadena muchas llamadas y herramientas por su cuenta), **MCP** y manejo avanzado de
  contexto: ruta `ai-agents`. Aquí las herramientas se ven solo a nivel de una llamada.
- **Evals sistemáticos, inyección de prompts en profundidad, guardrails y LLMOps**: ruta `llm-evals`. Aquí se
  introducen la validación, la delimitación de datos y los casos de prueba para elegir modelo.
- Entrenar o ajustar modelos (fine-tuning) y correr modelos propios en GPU: no es parte del día a día de quien
  integra modelos en productos; se menciona como opción en "Elegir modelo".

Decisiones: el código usa `fetch` contra una API genérica estilo "messages" (URL y nombres de campos ilustrativos) para
ser neutral entre proveedores; cada SDK cambia detalles. No se citan precios ni tamaños de contexto: cambian seguido y
se consultan en la documentación del proveedor.
