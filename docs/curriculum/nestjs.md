# NestJS desde cero

**Para quién:** personas que ya escriben JavaScript o TypeScript básico y saben qué es una API HTTP, pero nunca usaron NestJS (o lo usaron copiando ejemplos sin entender qué hace el framework por debajo). Cada pieza propia de Nest se explica desde cero.  
**Al terminar vas a poder:** crear una API con NestJS organizada en módulos, controladores y servicios conectados por inyección de dependencias; validar todo lo que entra con DTOs y pipes, y responder errores coherentes con filtros; proteger rutas con login, tokens JWT, guards y roles; conectar una base de datos con configuración validada, mover trabajo pesado a colas y comunicar servicios; probar, asegurar, medir y desplegar el servicio sin perder pedidos.  
**Antes conviene:** TypeScript desde cero (clases y tipos) y Node.js de cero a producción (al menos hasta el servidor HTTP). Ayuda conocer HTTP y diseño de APIs.  
**Duración estimada:** 3 horas y 11 minutos (191 minutos).

Versión de referencia: NestJS 12 (Express 5 como adaptador por defecto). Donde un detalle cambió respecto de Nest 11 se aclara en la lección.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `nestjs-que-es-nestjs` Qué es NestJS y tu primer proyecto | Al terminar vas a poder explicar qué problema resuelve NestJS, crear un proyecto con el CLI y leer qué hace `main.ts` al arrancar. | 8 | — |
| 2 | `nestjs-controladores-y-rutas` Controladores: de la URL a tu código | Al terminar vas a poder crear un controlador con rutas GET, POST, PATCH y DELETE y elegir el código de estado de cada una. | 7 | — |
| 3 | `nestjs-parametros-query-y-body` Leer lo que manda el cliente: parámetros, query y body | Al terminar vas a poder leer segmentos de la URL, la query string y el body de un pedido, y explicar por qué todo llega como texto. | 7 | — |

### Las piezas que se conectan
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `nestjs-servicios-e-inyeccion-de-dependencias` Servicios e inyección de dependencias | Al terminar vas a poder mover la lógica a un servicio, recibirlo por el constructor y explicar qué ganas con la inyección de dependencias. | 8 | — |
| 5 | `nestjs-modulos-imports-y-exports` Módulos: ordenar la app por dominio | Al terminar vas a poder repartir una app en módulos, compartir un servicio con `exports` e `imports` y leer el error de dependencia más común. | 7 | — |
| 6 | `nestjs-providers-personalizados` Providers personalizados: tokens y recetas | Al terminar vas a poder registrar providers con `useValue`, `useClass`, `useFactory` y `useExisting` e inyectarlos con `@Inject`. | 8 | — |
| 7 | `nestjs-scopes-y-dependencias-circulares` Cuántas instancias: scopes y dependencias circulares | Al terminar vas a poder elegir el scope de un provider, prever cómo se propaga y deshacer una dependencia circular. | 8 | `nestjs-contenedor-di-con-scopes` |

### Lo que entra y lo que sale
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 8 | `nestjs-pipes-transformar-y-validar` Pipes: transformar y validar en la puerta | Al terminar vas a poder usar los pipes integrados para convertir y validar parámetros y escribir un pipe propio. | 7 | — |
| 9 | `nestjs-dtos-y-validacion` DTOs y ValidationPipe: el contrato de entrada | Al terminar vas a poder describir el body de un endpoint con un DTO, validarlo de forma global y bloquear campos que el cliente no debe mandar. | 9 | `nestjs-validation-pipe` |
| 10 | `nestjs-excepciones-y-filtros` Errores claros: excepciones y filtros | Al terminar vas a poder lanzar la excepción HTTP correcta y escribir un filtro que traduzca errores de la base de datos sin filtrar detalles internos. | 8 | `nestjs-filtro-de-excepciones` |

### El camino de una petición
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `nestjs-ciclo-de-vida-de-una-peticion` El camino de una petición: middleware y el orden de las piezas | Al terminar vas a poder ordenar middleware, guards, interceptores, pipes y filtros y decidir dónde va cada responsabilidad. | 7 | — |
| 12 | `nestjs-guards-y-roles` Guards: quién puede pasar | Al terminar vas a poder escribir un guard que lea roles con `Reflector` y decidir entre la metadata del método y la de la clase. | 8 | `nestjs-guard-de-roles` |
| 13 | `nestjs-interceptores` Interceptores: envolver al handler | Al terminar vas a poder escribir un interceptor que mida tiempos, ponga un timeout y registrarlo de forma global con `APP_INTERCEPTOR`. | 8 | `nestjs-cadena-de-interceptores` |

### Datos y usuarios
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `nestjs-configuracion-y-base-de-datos` Configuración validada y tu base de datos | Al terminar vas a poder validar las variables de entorno al arrancar y conectar PostgreSQL con Prisma (o TypeORM) desde un provider. | 9 | — |
| 15 | `nestjs-consultas-seguras-y-eficientes` Datos sin sorpresas: migraciones, transacciones y N+1 | Al terminar vas a poder cambiar el esquema con migraciones, agrupar escrituras en una transacción, evitar consultas N+1 y no filtrar campos sensibles. | 8 | — |
| 16 | `nestjs-contrasenas-y-tokens-jwt` Login: contraseñas seguras y tokens JWT | Al terminar vas a poder guardar contraseñas con Argon2, implementar un login y emitir un token JWT de vida corta. | 8 | — |
| 17 | `nestjs-proteger-rutas-guard-global` Proteger todo por defecto: guard global y rutas públicas | Al terminar vas a poder proteger toda la API con un guard global, abrir rutas con `@Public()` y leer el usuario con un decorador propio. | 8 | — |

### Más allá de HTTP
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `nestjs-colas-con-bullmq` Trabajo en segundo plano: colas con BullMQ | Al terminar vas a poder mover una tarea lenta a una cola con reintentos y escribir un consumidor idempotente. | 8 | — |
| 19 | `nestjs-microservicios-y-eventos` Hablar con otros servicios: mensajes y eventos | Al terminar vas a poder distinguir mensajes de eventos, llamar a otro servicio con timeout y elegir entre eventos en memoria, colas y broker. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `nestjs-testing-unitario` Tests unitarios con módulos de prueba | Al terminar vas a poder probar un servicio con `Test.createTestingModule`, reemplazar sus dependencias por dobles y verificar comportamiento. | 8 | — |
| 21 | `nestjs-testing-e2e` Tests end-to-end: probar la app entera | Al terminar vas a poder levantar la app en un test, hacerle pedidos HTTP con supertest y asegurarte de probar la misma configuración que producción. | 8 | — |
| 22 | `nestjs-seguridad-de-la-api` Seguridad de tu API en producción | Al terminar vas a poder configurar helmet, CORS, rate limiting y `trust proxy`, y prevenir IDOR comprobando la dueña de cada recurso. | 8 | — |
| 23 | `nestjs-rendimiento-y-observabilidad` Rendimiento y observabilidad | Al terminar vas a poder decidir cuándo usar Fastify o caché, emitir logs JSON y exponer health checks separando liveness de readiness. | 8 | — |
| 24 | `nestjs-despliegue-y-errores-comunes` Desplegar, apagar ordenado y errores comunes | Al terminar vas a poder compilar y desplegar la app, apagarla sin perder pedidos con los hooks de ciclo de vida y repasar los errores más comunes. | 9 | — |

## Ruta rápida
Si ya creaste una API con Nest (controladores, servicios y módulos) empieza en `nestjs-providers-personalizados`: desde ahí la ruta cubre lo que separa una API de tutorial de una de equipo real (tokens y scopes, validación estricta, errores, el ciclo de una petición, autenticación, colas, testing, seguridad y despliegue). Si nunca configuraste un `ValidationPipe` global, no te saltes la lección 9.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `nestjs-modelo-mental-y-primer-proyecto` | `nestjs-que-es-nestjs` |
| `nestjs-modulos-y-controladores` | `nestjs-controladores-y-rutas` (parámetros, en `nestjs-parametros-query-y-body`; módulos, en `nestjs-modulos-imports-y-exports`; DTOs derivados, en `nestjs-dtos-y-validacion`) |
| `nestjs-providers-e-inyeccion-de-dependencias` | `nestjs-servicios-e-inyeccion-de-dependencias` (tokens y recetas, en `nestjs-providers-personalizados`; scopes y `forwardRef`, en `nestjs-scopes-y-dependencias-circulares`) |
| `nestjs-pipes-y-validacion-con-class-validator` | `nestjs-dtos-y-validacion` (pipes integrados y propios, en `nestjs-pipes-transformar-y-validar`) |
| `nestjs-guards-interceptores-y-filtros` | `nestjs-ciclo-de-vida-de-una-peticion` (más `nestjs-guards-y-roles`, `nestjs-interceptores` y `nestjs-excepciones-y-filtros`) |
| `nestjs-configuracion-y-bases-de-datos` | `nestjs-configuracion-y-base-de-datos` (migraciones, transacciones, N+1 y serialización, en `nestjs-consultas-seguras-y-eficientes`) |
| `nestjs-autenticacion-passport-y-jwt` | `nestjs-contrasenas-y-tokens-jwt` (guard global, `@Public` y Passport, en `nestjs-proteger-rutas-guard-global`) |
| `nestjs-ciclo-de-vida-y-modulos-dinamicos` | `nestjs-despliegue-y-errores-comunes` (módulos dinámicos y `ConfigurableModuleBuilder`, en `nestjs-modulos-imports-y-exports` y `nestjs-providers-personalizados`) |
| `nestjs-microservicios-y-colas` | `nestjs-colas-con-bullmq` (transportes, `MessagePattern` y `EventPattern`, en `nestjs-microservicios-y-eventos`) |
| `nestjs-testing-unitario-y-e2e` | `nestjs-testing-unitario` (e2e, en `nestjs-testing-e2e`) |
| `nestjs-seguridad-rendimiento-y-observabilidad` | `nestjs-seguridad-de-la-api` (rendimiento, logs y health checks, en `nestjs-rendimiento-y-observabilidad`) |

## Fuera de alcance
- TypeScript y JavaScript en sí (clases, tipos, promesas): rutas de TypeScript y JavaScript.
- El runtime de Node (event loop, streams, módulos): ruta de Node.js. Express sin Nest: ruta de Express.
- GraphQL, WebSockets y gRPC con Nest: siguen el mismo modelo de módulos, providers y guards, pero cada uno merece su propia ruta.
- Internos avanzados del contenedor (`ModuleRef`, `DiscoveryService`, `LazyModuleLoader`) y la escritura de librerías: útiles para autores de paquetes, no para el día a día de un equipo de producto. `ConfigurableModuleBuilder` solo se presenta.
- Diseño de sistemas distribuidos en profundidad (sagas, consistencia eventual): rutas de Arquitectura de software y Diseño de sistemas.
- Docker y Kubernetes en detalle: rutas de Docker y Kubernetes. Acá solo lo que toca a una app Nest.
