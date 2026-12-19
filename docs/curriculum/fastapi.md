# FastAPI desde cero

**Para quién:** personas que ya escriben Python básico (funciones, clases, diccionarios, anotaciones de tipo simples) pero nunca construyeron una API con FastAPI, o la usaron copiando ejemplos sin entender qué pasaba. Cada idea propia de FastAPI y de las APIs web (HTTP, JSON, códigos de estado, dependencias, async) se explica desde cero.  
**Al terminar vas a poder:** construir una API REST con FastAPI con parámetros, modelos de Pydantic y errores coherentes; organizar un proyecto de equipo con dependencias, routers, servicios y configuración tipada; conectarla a PostgreSQL con SQLAlchemy 2 y Alembic sin caer en N+1; implementar login con Argon2, JWT, scopes y control por recurso; probarla con `TestClient`, endurecerla, desplegarla con Uvicorn y Docker y medir su rendimiento.  
**Antes conviene:** Python desde cero (al menos hasta clases, type hints y asyncio). Ayudan HTTP y diseño de APIs desde cero y SQL y bases de datos relacionales desde cero. Después siguen bien PostgreSQL, Docker y Diseño de sistemas.  
**Duración estimada:** 3 horas y 28 minutos (208 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `fastapi-que-es-fastapi-y-primera-api` Qué es FastAPI y tu primera API | Al terminar vas a poder explicar qué hace FastAPI por ti y levantar una API con un endpoint que responde JSON y se prueba desde `/docs`. | 8 | — |
| 2 | `fastapi-parametros-de-ruta` Parámetros de ruta: datos dentro de la dirección | Al terminar vas a poder leer un parámetro de la dirección con su tipo, distinguir un 404 de un 422 y ordenar las rutas para que no se pisen. | 8 | `fastapi-enrutamiento-parametros-de-ruta` |
| 3 | `fastapi-parametros-de-query` Parámetros de query: filtrar y paginar | Al terminar vas a poder declarar filtros y paginación en la query string con valores por defecto y límites que protejan tu API. | 8 | `fastapi-paginacion-skip-limit` |
| 4 | `fastapi-recibir-json-con-pydantic` Recibir JSON con modelos de Pydantic | Al terminar vas a poder recibir el cuerpo JSON de un `POST` con un modelo de Pydantic y leer un error 422 para saber qué campo falló. | 9 | `fastapi-validacion-estilo-pydantic` |

### Datos que entran y salen
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `fastapi-reglas-con-field-y-validadores` Reglas de negocio con Field y validadores | Al terminar vas a poder agregar a un modelo límites con `Field`, una regla propia con `field_validator` y una regla entre campos con `model_validator`. | 9 | — |
| 6 | `fastapi-modelos-de-salida` Lo que sale: modelos de respuesta y PATCH | Al terminar vas a poder definir un modelo de salida que filtre datos sensibles y escribir un `PATCH` que actualice solo los campos enviados. | 8 | — |
| 7 | `fastapi-errores-y-codigos-de-estado` Errores claros y códigos de estado | Al terminar vas a poder elegir el código de estado de cada error y traducir excepciones de negocio a respuestas con un formato único. | 9 | — |
| 8 | `fastapi-cabeceras-formularios-y-filtros` Cabeceras, formularios y filtros agrupados | Al terminar vas a poder leer datos de cabeceras y formularios, y agrupar los filtros de un listado en un modelo de query reutilizable. | 8 | — |

### Organizar el código
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `fastapi-dependencias-con-depends` Dependencias: preparar lo que cada endpoint necesita | Al terminar vas a poder escribir una dependencia con `Depends`, reutilizarla en varios endpoints con un alias de `Annotated` y explicar cuándo la ejecuta FastAPI. | 8 | — |
| 10 | `fastapi-dependencias-con-yield-y-cache` Dependencias con yield, subdependencias y caché | Al terminar vas a poder escribir una dependencia que abre y cierra un recurso, predecir en qué orden se ejecuta un árbol de dependencias y proteger un grupo de rutas. | 9 | `fastapi-grafo-de-dependencias` |
| 11 | `fastapi-routers-y-estructura` Routers y una estructura que escala | Al terminar vas a poder repartir los endpoints en routers por dominio, montarlos con prefijo de versión y separar las reglas de negocio de HTTP. | 9 | — |
| 12 | `fastapi-configuracion-con-pydantic-settings` Configuración y secretos con pydantic-settings | Al terminar vas a poder definir la configuración de la API con `BaseSettings`, leerla desde variables de entorno y usar secretos sin filtrarlos en logs. | 7 | — |

### Async por dentro
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `fastapi-async-def-o-def` async def o def: no congeles tu API | Al terminar vas a poder decidir si un endpoint va con `def` o `async def` según lo que llama adentro y detectar código que bloquea el event loop. | 9 | — |
| 14 | `fastapi-lifespan-y-middleware` Al arrancar y en cada pedido: lifespan y middleware | Al terminar vas a poder crear un recurso compartido al arrancar con `lifespan` y escribir un middleware que mida y marque cada pedido. | 9 | — |

### Guardar datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `fastapi-sqlalchemy-modelos-y-sesiones` Conectar una base de datos con SQLAlchemy | Al terminar vas a poder definir una tabla con SQLAlchemy 2, inyectar una sesión por pedido y guardar un registro nuevo desde un endpoint. | 9 | — |
| 16 | `fastapi-consultas-y-relaciones` Consultas, relaciones y el problema N+1 | Al terminar vas a poder escribir consultas con `select`, cargar relaciones sin caer en N+1 y responder 404 o 409 según lo que diga la base. | 9 | — |
| 17 | `fastapi-migraciones-con-alembic` Cambiar la base sin romper nada: migraciones con Alembic | Al terminar vas a poder crear y aplicar una migración con Alembic, revisar lo que genera y planear un cambio de columna sin cortar el servicio. | 8 | — |

### Usuarios y permisos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `fastapi-contrasenas-y-login` Contraseñas y login con OAuth2 | Al terminar vas a poder guardar contraseñas con un hash Argon2 y escribir un endpoint `/token` que verifique credenciales sin dar pistas a un atacante. | 9 | — |
| 19 | `fastapi-tokens-jwt` Tokens JWT: quién eres en cada pedido | Al terminar vas a poder emitir un JWT de vida corta, verificarlo en una dependencia de usuario actual y explicar qué se puede y qué no se puede guardar en él. | 9 | — |
| 20 | `fastapi-autorizacion-con-scopes` Autorización: permisos con scopes y por recurso | Al terminar vas a poder exigir permisos por endpoint con `Security` y scopes, y comprobar que cada recurso pertenezca al usuario que lo pide. | 9 | `fastapi-scopes-oauth2` |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `fastapi-testing-con-testclient` Tests con TestClient y pytest | Al terminar vas a poder escribir tests de endpoints con `TestClient`, reemplazar dependencias en una fixture y probar los errores 401, 403 y 422. | 9 | — |
| 22 | `fastapi-seguridad-en-produccion` Seguridad en producción: la lista que no puede faltar | Al terminar vas a poder configurar CORS, hosts confiables y documentación según el entorno, y revisar una API contra las fallas de seguridad más comunes. | 9 | — |
| 23 | `fastapi-despliegue-con-uvicorn-y-docker` Desplegar con Uvicorn y Docker | Al terminar vas a poder armar una imagen de Docker para tu API, elegir entre workers y réplicas y configurar proxy, apagado ordenado y health checks. | 9 | — |
| 24 | `fastapi-rendimiento-y-errores-comunes` Rendimiento y errores comunes | Al terminar vas a poder medir la latencia de tu API, paralelizar llamadas independientes, mover trabajo después de la respuesta y reconocer los errores de rendimiento más comunes. | 10 | — |

## Ruta rápida
Quien ya hizo endpoints con FastAPI y entiende parámetros de ruta y query, modelos de Pydantic y el error 422 puede empezar en la lección 9, `fastapi-dependencias-con-depends`. Desde ahí la ruta cubre lo que separa una API de juguete de una de equipo: dependencias con `yield`, routers y servicios, configuración, async sin bloquear, SQLAlchemy y Alembic, autenticación y autorización, testing y producción. Conviene hojear igual la lección 6 (modelos de salida) y la 7 (errores), porque son fuente frecuente de fallas de seguridad y de contratos inconsistentes.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `fastapi-modelo-mental-y-primera-api` | `fastapi-que-es-fastapi-y-primera-api` (1); `def` vs `async def` en `fastapi-async-def-o-def` (13) |
| `fastapi-parametros-de-ruta-query-y-body` | `fastapi-parametros-de-ruta` (2), `fastapi-parametros-de-query` (3), `fastapi-recibir-json-con-pydantic` (4) y `fastapi-cabeceras-formularios-y-filtros` (8) |
| `fastapi-modelos-pydantic-v2` | `fastapi-recibir-json-con-pydantic` (4), `fastapi-reglas-con-field-y-validadores` (5) y `fastapi-modelos-de-salida` (6) |
| `fastapi-inyeccion-de-dependencias` | `fastapi-dependencias-con-depends` (9) y `fastapi-dependencias-con-yield-y-cache` (10) |
| `fastapi-bases-de-datos-con-sqlalchemy-2` | `fastapi-sqlalchemy-modelos-y-sesiones` (15), `fastapi-consultas-y-relaciones` (16) y `fastapi-migraciones-con-alembic` (17) |
| `fastapi-autenticacion-oauth2-y-jwt` | `fastapi-contrasenas-y-login` (18), `fastapi-tokens-jwt` (19) y `fastapi-autorizacion-con-scopes` (20) |
| `fastapi-errores-tareas-en-segundo-plano-y-openapi` | `fastapi-errores-y-codigos-de-estado` (7); OpenAPI y tags en `fastapi-routers-y-estructura` (11); `BackgroundTasks` en `fastapi-rendimiento-y-errores-comunes` (24) |
| `fastapi-async-y-concurrencia` | `fastapi-async-def-o-def` (13), `fastapi-lifespan-y-middleware` (14); `TaskGroup` y `timeout` en `fastapi-rendimiento-y-errores-comunes` (24) |
| `fastapi-arquitectura-routers-y-configuracion` | `fastapi-routers-y-estructura` (11), `fastapi-configuracion-con-pydantic-settings` (12); middleware en `fastapi-lifespan-y-middleware` (14) |
| `fastapi-testing-con-testclient-y-pytest` | `fastapi-testing-con-testclient` (21) |
| `fastapi-despliegue-y-seguridad` | `fastapi-despliegue-con-uvicorn-y-docker` (23) y `fastapi-seguridad-en-produccion` (22); observabilidad y rendimiento en (24) |

En `legacySlugs` cada slug anterior redirige a la primera lección de su lista.

## Fuera de alcance
- **WebSockets, streaming y Server-Sent Events:** son útiles pero de nicho para una primera ruta; se pueden aprender sobre la base de async y lifespan.
- **Plantillas HTML y archivos estáticos:** FastAPI se usa sobre todo para APIs JSON; para sitios con HTML del lado del servidor, ver Django desde cero.
- **Login social y OpenID Connect con proveedores (Google, Auth0, Keycloak):** se menciona la idea en la lección de tokens, pero la integración depende de cada proveedor.
- **Colas de tareas en detalle (Celery, ARQ):** la ruta explica cuándo hacen falta frente a `BackgroundTasks`, no cómo operarlas.
- **Diseño de APIs REST en general (versionado, paginación por cursor, RFC 9457):** ver HTTP y diseño de APIs desde cero.
- **Kubernetes y pipelines de CI/CD:** la lección de despliegue cubre el contenedor y las decisiones de procesos; la orquestación está en las rutas de Docker, Kubernetes y GitHub Actions.
