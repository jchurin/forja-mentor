# ASP.NET Core desde cero

**Para quién:** personas que saben lo básico de C# y nunca construyeron un backend con .NET, y quieren escribir las APIs que usan las apps web y móviles de bancos, tiendas online y empresas de servicios de Latinoamérica.  
**Al terminar vas a poder:** crear una API web con ASP.NET Core (Minimal APIs o controladores) que recibe, valida y devuelve datos con los códigos HTTP correctos; organizar el código con inyección de dependencias y configuración tipada por entorno; guardar y consultar datos con Entity Framework Core sin caer en consultas lentas; proteger endpoints con JWT y políticas de autorización; y trabajar en un equipo real: tests de integración con `WebApplicationFactory`, caché y límites de tasa, logs y trazas con OpenTelemetry, protecciones web (HTTPS, CORS, CSRF) y despliegue en un contenedor.  
**Antes conviene:** C# desde cero (necesario: clases, records, interfaces, LINQ y async). HTTP y diseño de APIs desde cero (recomendado).  
**Duración estimada:** 3 horas y 27 minutos (207 minutos).

Versión de referencia: .NET 10 (LTS). Lo que cambió en versiones recientes se señala en el texto (por ejemplo, la validación integrada de Minimal APIs de .NET 10).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `aspnet-que-es-y-tu-primera-api` Qué es ASP.NET Core y tu primera API | Al terminar vas a poder crear y ejecutar una API mínima con `dotnet new web`, y explicar las tres partes de `Program.cs`. | 8 | — |
| 2 | `aspnet-middleware-el-pipeline` El pipeline de middleware | Al terminar vas a poder explicar cómo pasa una petición por la cadena de middleware y escribir un middleware que mide el tiempo o corta la petición. | 9 | — |
| 3 | `aspnet-orden-del-pipeline` El orden del pipeline importa | Al terminar vas a poder ordenar los middlewares de una app real y diagnosticar un 401 o un error de CORS causado por un mal orden. | 8 | `aspnet-pipeline-de-middleware` |

### Construir una API
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `aspnet-endpoints-con-minimal-apis` Endpoints con Minimal APIs | Al terminar vas a poder escribir un CRUD con `MapGet`, `MapPost`, `MapPut` y `MapDelete` que devuelve DTOs y los códigos HTTP correctos con `TypedResults`. | 9 | — |
| 5 | `aspnet-rutas-y-restricciones` Rutas, restricciones y grupos | Al terminar vas a poder diseñar plantillas de ruta con parámetros y restricciones, predecir qué endpoint gana y agrupar endpoints con `MapGroup`. | 8 | `aspnet-coincidencia-de-rutas` |
| 6 | `aspnet-model-binding` De la petición a tus parámetros: model binding | Al terminar vas a poder decir de dónde sale cada parámetro de un endpoint (ruta, query, cabecera, cuerpo o servicios) y evitar el over-posting con DTOs. | 8 | — |
| 7 | `aspnet-validacion-de-entrada` Validar la entrada | Al terminar vas a poder validar un DTO con DataAnnotations o FluentValidation y responder un 400 con los errores por campo. | 9 | `aspnet-validacion-de-dto` |
| 8 | `aspnet-errores-con-problem-details` Errores claros con ProblemDetails | Al terminar vas a poder configurar el manejo global de excepciones para que la API responda errores uniformes sin filtrar detalles internos. | 8 | — |
| 9 | `aspnet-controladores-y-openapi` Controladores y documentación OpenAPI | Al terminar vas a poder escribir un controlador con `[ApiController]`, elegir entre controladores y Minimal APIs, y publicar el documento OpenAPI de tu API. | 9 | — |

### Piezas que se conectan
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `aspnet-inyeccion-de-dependencias` Inyección de dependencias | Al terminar vas a poder registrar un servicio detrás de una interfaz y recibirlo en un endpoint o en un constructor sin crearlo con `new`. | 8 | — |
| 11 | `aspnet-lifetimes-de-servicios` Singleton, Scoped y Transient | Al terminar vas a poder elegir el lifetime correcto de un servicio, detectar una dependencia cautiva y usar un servicio scoped desde una tarea en segundo plano. | 9 | `aspnet-lifetimes-de-di` |
| 12 | `aspnet-configuracion-y-entornos` Configuración y entornos | Al terminar vas a poder predecir qué valor de configuración gana entre `appsettings`, variables de entorno y user-secrets, y mantener los secretos fuera del repositorio. | 8 | — |
| 13 | `aspnet-patron-options` Configuración tipada con Options | Al terminar vas a poder leer una sección de configuración en una clase tipada, validarla al arrancar y elegir entre `IOptions`, `IOptionsSnapshot` e `IOptionsMonitor`. | 8 | — |

### Datos con EF Core
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `aspnet-ef-core-dbcontext-y-entidades` EF Core: tu base de datos como objetos | Al terminar vas a poder definir entidades con una relación, registrar un `DbContext` y leer y guardar datos desde un endpoint. | 9 | — |
| 15 | `aspnet-ef-core-migraciones-y-concurrencia` Migraciones y escrituras simultáneas | Al terminar vas a poder crear y aplicar migraciones de forma segura en producción y proteger un registro contra dos ediciones simultáneas. | 9 | — |
| 16 | `aspnet-ef-core-consultas-eficientes` Consultas rápidas con EF Core | Al terminar vas a poder detectar y corregir el problema N+1, proyectar a DTOs, paginar y hacer cambios masivos en una sola sentencia SQL. | 9 | — |

### Usuarios y permisos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `aspnet-autenticacion-jwt` Autenticación con JWT | Al terminar vas a poder configurar tu API para aceptar tokens JWT de un proveedor de identidad y leer quién hace cada petición. | 9 | — |
| 18 | `aspnet-autorizacion-politicas-y-recursos` Autorización: políticas y dueños de datos | Al terminar vas a poder definir políticas de autorización, proteger todos los endpoints por defecto y evitar que un usuario lea los datos de otro (IDOR). | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `aspnet-async-y-httpclient` Rendimiento: async de punta a punta y HttpClient | Al terminar vas a poder evitar que tu API se trabe bajo carga por bloquear hilos, y llamar a otras APIs con `IHttpClientFactory`, timeouts y reintentos. | 8 | — |
| 20 | `aspnet-cache-y-rate-limiting` Caché y límites de tasa | Al terminar vas a poder cachear respuestas y datos sin mezclar usuarios, invalidar la caché y limitar cuántas peticiones acepta un endpoint. | 9 | — |
| 21 | `aspnet-observabilidad-y-health-checks` Logs, trazas y health checks | Al terminar vas a poder escribir logs estructurados, activar OpenTelemetry y exponer health checks de liveness y readiness. | 9 | — |
| 22 | `aspnet-tests-de-integracion` Tests de integración con WebApplicationFactory | Al terminar vas a poder levantar tu API en un test, reemplazar dependencias externas y probar cada endpoint protegido con 401, 403 y éxito. | 9 | — |
| 23 | `aspnet-seguridad-web` Seguridad web: HTTPS, CORS y CSRF | Al terminar vas a poder configurar HTTPS y HSTS, una política CORS con orígenes exactos y la protección contra CSRF cuando usas cookies. | 9 | — |
| 24 | `aspnet-despliegue-y-errores-comunes` Despliegue y errores comunes | Al terminar vas a poder publicar tu API en una imagen de contenedor segura, configurarla por entorno y revisar la lista de errores que más tumban APIs en producción. | 9 | `aspnet-appsettings-produccion` |

## Ruta rápida
Si ya construiste APIs con otro framework web (Express, Spring, Django) y escribiste algún endpoint con Minimal APIs, empieza en `aspnet-inyeccion-de-dependencias` (lección 10): desde ahí aparece lo que más distingue a ASP.NET Core en proyectos reales (contenedor de DI, lifetimes, Options, EF Core, autenticación y producción). Las lecciones 1–9 sirven de repaso del pipeline, el routing, el binding y la validación.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `aspnet-hosting-y-pipeline-de-middleware` | Program.cs y Kestrel en la 1; middleware, `Use`/`Run`/`Map` en la 2; orden recomendado y `HasStarted` en la 3; `UseForwardedHeaders` en la 23 → redirige a `aspnet-middleware-el-pipeline` |
| `aspnet-minimal-apis-y-controladores` | Minimal APIs y `TypedResults` en la 4; rutas, restricciones y `MapGroup` en la 5; DTOs en la 4 y la 6; controladores, OpenAPI y criterios de elección en la 9; ProblemDetails en la 8 → redirige a `aspnet-endpoints-con-minimal-apis` |
| `aspnet-inyeccion-de-dependencias-y-lifetimes` | Registro e inyección en la 10 (con `IEnumerable<T>` y servicios con clave); lifetimes, dependencias cautivas, `ValidateScopes` e `IServiceScopeFactory` en la 11 → redirige a `aspnet-lifetimes-de-servicios` |
| `aspnet-configuracion-y-patron-options` | Proveedores, entornos, user-secrets, `__` y `AllowedHosts` en la 12; Options, `ValidateOnStart` y los tres `IOptions*` en la 13 → redirige a `aspnet-patron-options` |
| `aspnet-model-binding-y-validacion` | Orígenes de parámetros, `[AsParameters]` y over-posting en la 6; DataAnnotations, `AddValidation`, FluentValidation y niveles de validación en la 7 → redirige a `aspnet-model-binding` |
| `aspnet-ef-core-esencial` | DbContext, entidades y relaciones en la 14; migraciones y concurrencia optimista en la 15; proyecciones, `AsNoTracking`, N+1, paginación y `ExecuteUpdateAsync` en la 16 → redirige a `aspnet-ef-core-dbcontext-y-entidades` |
| `aspnet-autenticacion-y-autorizacion-jwt` | JWT Bearer y lectura de claims en la 17; políticas, requirements, política de respaldo y autorización por recurso en la 18 → redirige a `aspnet-autenticacion-jwt` |
| `aspnet-rendimiento-cache-y-rate-limiting` | Async, thread pool, `IHttpClientFactory` y resiliencia en la 19; output caching, HybridCache, rate limiting y compresión en la 20 → redirige a `aspnet-cache-y-rate-limiting` |
| `aspnet-logging-observabilidad-y-health-checks` | Logging estructurado, OpenTelemetry, health checks y herramientas de diagnóstico en la 21 → redirige a `aspnet-observabilidad-y-health-checks` |
| `aspnet-testing-con-webapplicationfactory` | `WebApplicationFactory`, `ConfigureTestServices`, Testcontainers y pruebas de autorización en la 22 → redirige a `aspnet-tests-de-integracion` |
| `aspnet-seguridad-y-despliegue` | HTTPS, HSTS, CORS, CSRF, cabeceras y Data Protection en la 23; Dockerfile, puertos, apagado ordenado y lista de despliegue en la 24 → redirige a `aspnet-seguridad-web` |

## Fuera de alcance
- **Interfaces web con Razor Pages, MVC con vistas y Blazor:** la ruta se enfoca en APIs consumidas por apps web y móviles. Para el frontend, mira las rutas de React o Next.js.
- **SignalR y gRPC:** útiles para tiempo real y comunicación entre servicios, pero se aprenden mejor una vez que dominas una API HTTP.
- **ASP.NET Core Identity completo (registro, login, passkeys):** se menciona como opción, pero la ruta recomienda delegar la emisión de tokens en un proveedor de identidad. Conceptos de seguridad generales en «Seguridad de aplicaciones desde cero».
- **Bases de datos en profundidad:** EF Core se ve desde la API; SQL, índices y diseño de tablas están en «SQL y bases de datos relacionales desde cero» y «PostgreSQL desde cero».
- **Contenedores y orquestación:** la lección 24 arma la imagen; Docker y Kubernetes en profundidad están en sus propias rutas.
