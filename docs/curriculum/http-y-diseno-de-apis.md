# HTTP y diseño de APIs desde cero

**Para quién:** personas que programan algo básico (variables, funciones, un poco de JavaScript o Python) y usan apps todos los días, pero nunca miraron cómo se hablan un navegador, una app móvil y un servidor. No hace falta saber nada de redes ni de backend.  
**Al terminar vas a poder:** leer y escribir peticiones y respuestas HTTP con `curl` y `fetch`, y depurar problemas de CORS, caché y autenticación mirando las cabeceras reales; diseñar una API REST con rutas, errores, paginación e idempotencia consistentes y documentarla con OpenAPI; proteger una API con API keys, sesiones, JWT u OAuth 2.0 y limitar su tráfico; evolucionar una API sin romper a sus clientes, recibir webhooks de forma segura, probarla, defenderla de los ataques típicos (OWASP API Top 10) y operarla en producción con buenos timeouts, logs y métricas.  
**Antes conviene:** Fundamentos de programación. Ayuda haber visto algo de JavaScript (la ruta de JavaScript hasta promesas), porque los ejemplos de código usan `fetch`. Después siguen bien Node.js, Express, FastAPI, Seguridad de aplicaciones y Testing.  
**Duración estimada:** 2 horas 59 minutos (179 minutos).

## Temario

### Primeros pasos: cómo se habla la web
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `apis-que-es-una-api` Qué es una API (y por qué todo se conecta así) | Al terminar vas a poder explicar qué es una API, quién es el cliente y quién el servidor, y reconocer APIs en las apps que usas. | 7 | — |
| 2 | `apis-peticion-y-respuesta` Pedido y respuesta: el idioma de HTTP | Al terminar vas a poder leer las partes de una petición y de una respuesta HTTP, incluida la URL, y hacer tu primera petición con `curl`. | 8 | — |
| 3 | `apis-metodos-http` Métodos: GET, POST, PUT, PATCH y DELETE | Al terminar vas a poder elegir el método correcto para cada operación y explicar qué significa que un método sea seguro o idempotente. | 8 | — |
| 4 | `apis-codigos-de-estado` Códigos de estado: el resultado en tres dígitos | Al terminar vas a poder elegir el código de estado correcto para una respuesta y diagnosticar un problema a partir del código que recibes. | 8 | — |
| 5 | `apis-cabeceras-y-json` Cabeceras y JSON: los datos y sus etiquetas | Al terminar vas a poder enviar y recibir JSON con `fetch` usando las cabeceras `Content-Type` y `Accept` correctas. | 8 | — |

### Bajo el capó
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `apis-del-dominio-a-la-conexion` Qué pasa antes del primer byte: DNS, TCP, TLS y HTTP/2 | Al terminar vas a poder explicar los pasos que separan escribir una URL de recibir la respuesta y por qué reutilizar conexiones acelera una app. | 8 | — |
| 7 | `apis-cors-y-el-navegador` CORS: por qué el navegador bloquea tu petición | Al terminar vas a poder explicar qué es un origen, por qué el navegador bloquea una respuesta y configurar CORS en el servidor sin abrirlo de más. | 8 | — |
| 8 | `apis-cache-http` Caché HTTP: no pedir dos veces lo mismo | Al terminar vas a poder elegir la política de `Cache-Control` para cada tipo de respuesta y usar `ETag` para responder `304` sin reenviar datos. | 8 | — |

### Diseñar una API REST
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `apis-recursos-y-rutas` Recursos y rutas: diseñar con sustantivos | Al terminar vas a poder diseñar las rutas de una API REST a partir de los recursos de un negocio y modelar acciones que no son CRUD. | 8 | — |
| 10 | `apis-errores-consistentes` Errores que el cliente puede entender | Al terminar vas a poder devolver errores con el código correcto y un cuerpo con forma estable (`application/problem+json`). | 8 | — |
| 11 | `apis-paginacion-filtros-y-orden` Paginación, filtros y orden | Al terminar vas a poder paginar una colección con offset o con cursor según el caso, y exponer filtros y orden que se validan. | 8 | — |
| 12 | `apis-idempotencia-y-reintentos` Reintentar sin cobrar dos veces | Al terminar vas a poder hacer seguro el reintento de un `POST` con una clave de idempotencia y reintentar desde el cliente con timeout y backoff. | 9 | — |
| 13 | `apis-contrato-con-openapi` El contrato: documentar con OpenAPI | Al terminar vas a poder leer y escribir una especificación OpenAPI básica y explicar por qué conviene diseñar el contrato antes del código. | 8 | — |

### Quién entra y cuánto puede pedir
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `apis-autenticacion-y-autorizacion` Quién eres y qué puedes hacer: API keys y sesiones | Al terminar vas a poder distinguir autenticación de autorización, responder `401` o `403` correctamente y elegir entre API key y sesión con cookie. | 8 | — |
| 15 | `apis-tokens-jwt` Tokens JWT: credenciales que se verifican solas | Al terminar vas a poder leer un JWT, verificarlo en el servidor comprobando firma, emisor, audiencia y vencimiento, y saber cuándo no usarlo. | 8 | — |
| 16 | `apis-oauth-y-openid-connect` OAuth 2.0 y OpenID Connect: entrar con otra cuenta | Al terminar vas a poder explicar el flujo authorization code con PKCE, para qué sirven los scopes y qué agrega OpenID Connect. | 9 | — |
| 17 | `apis-rate-limiting` Limitar el tráfico: rate limiting | Al terminar vas a poder elegir un algoritmo de rate limiting, responder `429` con `Retry-After` y explicar por qué el contador debe ser compartido. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `apis-versionado-y-evolucion` Cambiar una API sin romper a nadie | Al terminar vas a poder distinguir un cambio compatible de uno incompatible, elegir una estrategia de versionado y retirar una versión con aviso. | 8 | — |
| 19 | `apis-webhooks` Webhooks: cuando la API te avisa a ti | Al terminar vas a poder recibir un webhook verificando su firma, responder rápido y tolerar entregas repetidas, y ubicar GraphQL, gRPC y SSE frente a REST. | 8 | — |
| 20 | `apis-testing-de-apis` Probar una API | Al terminar vas a poder escribir tests de integración que llaman a tu API por HTTP y explicar qué agregan los tests de contrato. | 8 | — |
| 21 | `apis-seguridad-owasp-api` Seguridad de APIs: los ataques más comunes | Al terminar vas a poder detectar y corregir los fallos del OWASP API Security Top 10 más frecuentes: acceso a objetos ajenos, asignación masiva y consumo sin límites. | 9 | — |
| 22 | `apis-rendimiento-y-observabilidad` Rápida y observable: la API en producción | Al terminar vas a poder ajustar timeouts, comprimir respuestas, rastrear una petición con un id de correlación y repasar los errores más comunes antes de publicar. | 9 | — |

Esta habilidad no tiene ejercicios de código propios todavía, por eso la columna Práctica queda vacía.

## Ruta rápida
Si ya consumiste APIs con `fetch` o Postman y conoces métodos, códigos de estado y JSON, empieza en `apis-recursos-y-rutas`: desde ahí la ruta cubre lo que separa una API improvisada de una profesional (errores, paginación, idempotencia, OpenAPI, autenticación, rate limiting, versionado, webhooks, testing, seguridad y operación). Si alguna vez CORS o la caché te hicieron perder una tarde, haz antes las lecciones 7 y 8.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `como-funciona-http` Cómo funciona HTTP | Repartida en las lecciones 2 a 8; la redirección va a `apis-peticion-y-respuesta`. |
| `disenar-una-api-rest` Diseñar una API REST | Repartida en las lecciones 9 a 13; la redirección va a `apis-recursos-y-rutas`. |
| `apis-autenticacion-rate-limiting-y-versionado` Autenticación, rate limiting y versionado | Repartida en las lecciones 14 a 18; la redirección va a `apis-autenticacion-y-autorizacion`. |

## Fuera de alcance
- **Cómo guardar contraseñas, MFA, passkeys y CSRF en detalle**: se nombran donde hace falta, pero se estudian a fondo en la ruta Seguridad de aplicaciones.
- **Construir la API en un framework concreto**: aquí se usa `fetch` y ejemplos neutrales; para implementarla, las rutas de Node.js, Express, NestJS, FastAPI, Django, Spring o ASP.NET.
- **GraphQL y gRPC en profundidad**: la lección 19 explica cuándo convienen frente a REST, pero no enseña a construirlos.
- **WebSockets y tiempo real a gran escala, gateways de API y mallas de servicio**: pertenecen a Diseño de sistemas y a las rutas de nube.
- **Redes por debajo de HTTP** (IP, enrutamiento, TCP en detalle): la lección 6 da el modelo mental justo para trabajar con APIs.
