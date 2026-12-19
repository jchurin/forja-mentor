# Laravel desde cero

**Para quién:** personas que ya escriben PHP básico (variables, arrays, funciones, clases) y saben qué es una petición HTTP, pero nunca usaron Laravel, o lo usaron copiando ejemplos sin entender qué pasaba por dentro. Cada pieza propia de Laravel (Artisan, Eloquent, Blade, middleware, el contenedor) se explica desde cero.  
**Al terminar vas a poder:** crear una app web y una API con Laravel 12/13 con rutas, controladores y vistas Blade seguras; diseñar el esquema con migraciones y consultar datos con Eloquent y colecciones sin caer en N+1; validar formularios, iniciar sesión, emitir tokens con Sanctum y decidir quién puede hacer qué con policies; mover trabajo lento a colas, reaccionar con eventos y programar tareas; probar la app con Pest, cachear con criterio, revisar su seguridad y desplegarla sin cortes.  
**Antes conviene:** PHP desde cero (al menos hasta «Composer, namespaces y autoloading» y «Bases de datos con PDO y consultas preparadas»). Después siguen bien SQL y bases de datos relacionales, Redis, Testing y Docker.  
**Duración estimada:** 3 horas y 16 minutos (196 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `laravel-que-es-y-primer-proyecto` Qué es Laravel y tu primer proyecto | Al terminar vas a poder explicar qué problemas te resuelve un framework, crear un proyecto Laravel y seguir el camino de una petición hasta la respuesta. | 7 | — |
| 2 | `laravel-estructura-y-configuracion` Las carpetas del proyecto y el archivo `.env` | Al terminar vas a poder ubicar cada pieza en su carpeta y leer la configuración con `config()` sin filtrar secretos. | 7 | — |
| 3 | `laravel-rutas-y-parametros` Rutas: de una URL a tu código | Al terminar vas a poder definir rutas con parámetros, opcionales y nombres, y predecir cuándo Laravel responde 404 o 405. | 8 | `laravel-coincidencia-de-rutas` |
| 4 | `laravel-controladores` Controladores: ordenar lo que responde cada ruta | Al terminar vas a poder mover la lógica de las rutas a controladores, usar rutas de recurso y el route model binding. | 8 | — |
| 5 | `laravel-blade-plantillas` Blade: páginas con datos (y sin XSS) | Al terminar vas a poder armar vistas con layouts y componentes, y explicar por qué `{{ }}` te protege y `{!! !!}` no. | 8 | — |

### Datos con Eloquent
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `laravel-migraciones` Migraciones: la base de datos versionada | Al terminar vas a poder crear y cambiar tablas con migraciones y saber por qué no se edita una ya aplicada. | 8 | — |
| 7 | `laravel-modelos-eloquent` Modelos Eloquent: filas como objetos | Al terminar vas a poder crear, leer, actualizar y borrar filas con un modelo, sin abrir la puerta a la asignación masiva. | 8 | — |
| 8 | `laravel-consultas-y-paginacion` Consultas, scopes y paginación | Al terminar vas a poder filtrar, ordenar y paginar con el query builder, reutilizar condiciones con scopes y recorrer tablas grandes sin agotar memoria. | 8 | — |
| 9 | `laravel-colecciones` Colecciones: transformar resultados sin bucles | Al terminar vas a poder encadenar `filter`, `map`, `groupBy` y `sortBy` y decidir qué hacer en SQL y qué en la colección. | 7 | `laravel-pipeline-de-colecciones` |
| 10 | `laravel-relaciones-eloquent` Relaciones: clientes, pedidos y etiquetas | Al terminar vas a poder declarar `belongsTo`, `hasMany` y `belongsToMany`, y crear registros a través de una relación. | 9 | — |
| 11 | `laravel-n-mas-1-y-eager-loading` El problema N+1 y la carga anticipada | Al terminar vas a poder detectar un N+1, corregirlo con `with()` y hacer que tus tests lo atrapen antes que producción. | 8 | `laravel-eager-loading-n-mas-1` |

### Formularios, usuarios y permisos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `laravel-validacion` Validar lo que llega del usuario | Al terminar vas a poder escribir reglas de validación, mostrar los errores en el formulario y predecir la respuesta 422 de una API. | 8 | `laravel-reglas-de-validacion` |
| 13 | `laravel-form-requests` Form Requests: la validación en su propia clase | Al terminar vas a poder mover reglas, mensajes y autorización a un Form Request y validar `unique` al editar sin falsos errores. | 7 | — |
| 14 | `laravel-middleware` Middleware: controles antes de llegar al controlador | Al terminar vas a poder proteger grupos de rutas con `auth` y `throttle` y escribir un middleware propio. | 8 | — |
| 15 | `laravel-autenticacion` Login, sesiones y contraseñas | Al terminar vas a poder explicar cómo inicia sesión un usuario en Laravel, qué hace un starter kit y cómo se guardan las contraseñas. | 9 | — |
| 16 | `laravel-api-con-sanctum` Una API con tokens de Sanctum | Al terminar vas a poder emitir y revocar tokens de API con Sanctum y dar forma al JSON con API Resources. | 9 | — |
| 17 | `laravel-autorizacion-policies` Autorización: gates y policies | Al terminar vas a poder decidir quién puede hacer qué con gates y policies, y evitar que un usuario toque datos ajenos (IDOR). | 8 | — |

### Cuando la app crece
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `laravel-contenedor-y-providers` El contenedor de servicios y los providers | Al terminar vas a poder explicar cómo Laravel arma tus clases, registrar una interfaz con `bind` o `singleton` y cambiarla en un test. | 9 | `laravel-contenedor-de-servicios` |
| 19 | `laravel-colas-y-jobs` Colas y jobs: trabajo en segundo plano | Al terminar vas a poder mover una tarea lenta a un job con reintentos, idempotente y despachado después del commit. | 9 | — |
| 20 | `laravel-eventos-y-tareas-programadas` Eventos, listeners y tareas programadas | Al terminar vas a poder desacoplar efectos secundarios con eventos y programar tareas periódicas con el scheduler. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `laravel-testing-con-pest` Tests con Pest | Al terminar vas a poder escribir tests de feature con factories, `RefreshDatabase` y fakes, incluidos los de permisos y APIs. | 9 | — |
| 22 | `laravel-cache-y-rendimiento` Caché y rendimiento | Al terminar vas a poder cachear datos con `Cache::remember`, invalidarlos a tiempo y activar las cachés del framework al desplegar. | 9 | — |
| 23 | `laravel-seguridad` Seguridad: lo que revisa un equipo | Al terminar vas a poder revisar una app Laravel contra los fallos típicos: SQL crudo, CSRF, subidas de archivos, `APP_DEBUG` y dependencias. | 8 | — |
| 24 | `laravel-despliegue-y-errores-comunes` Desplegar y los errores más comunes | Al terminar vas a poder desplegar Laravel con migraciones seguras, workers y scheduler, y diagnosticar los errores típicos por su síntoma. | 9 | — |

## Ruta rápida
Si ya hiciste un CRUD con Laravel (rutas, controladores, Blade y modelos básicos), empieza en `laravel-n-mas-1-y-eager-loading`: desde ahí la ruta cubre lo que separa una app de práctica de una de equipo: validación con Form Requests, autenticación y tokens, policies, el contenedor, colas, testing, caché, seguridad y despliegue. Si nunca usaste colecciones, repasa antes `laravel-colecciones`.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `laravel-arquitectura-y-ciclo-de-peticion` | `laravel-estructura-y-configuracion` (el ciclo de una petición y Artisan, en `laravel-que-es-y-primer-proyecto`) |
| `laravel-rutas-controladores-y-middleware` | `laravel-rutas-y-parametros` (controladores, en `laravel-controladores`; middleware y límites de tasa, en `laravel-middleware`) |
| `laravel-blade-y-vistas` | `laravel-blade-plantillas` |
| `laravel-eloquent-y-migraciones` | `laravel-modelos-eloquent` (esquema, en `laravel-migraciones`; consultas y scopes, en `laravel-consultas-y-paginacion`; factories, en `laravel-testing-con-pest`) |
| `laravel-relaciones-eloquent-y-n-mas-1` | `laravel-relaciones-eloquent` (N+1, en `laravel-n-mas-1-y-eager-loading`) |
| `laravel-validacion-y-form-requests` | `laravel-validacion` (Form Requests, en `laravel-form-requests`) |
| `laravel-autenticacion-sanctum-y-autorizacion` | `laravel-autenticacion` (Sanctum, en `laravel-api-con-sanctum`; gates y policies, en `laravel-autorizacion-policies`) |
| `laravel-contenedor-de-servicios-y-providers` | `laravel-contenedor-y-providers` |
| `laravel-colas-jobs-y-eventos` | `laravel-colas-y-jobs` (eventos y scheduler, en `laravel-eventos-y-tareas-programadas`) |
| `laravel-cache-y-rendimiento` | `laravel-cache-y-rendimiento` (mismo slug, reescrita) |
| `laravel-testing-con-pest-y-phpunit` | `laravel-testing-con-pest` |
| `laravel-despliegue-y-seguridad` | `laravel-despliegue-y-errores-comunes` (la lista de seguridad, en `laravel-seguridad`) |

## Fuera de alcance
- **Livewire e Inertia (React/Vue) en profundidad:** se presentan como opciones en la lección de Blade, pero cada uno merece su propia ruta. Para el frontend, ver las rutas de React y Vue.
- **Octane, Reverb (WebSockets), Horizon y Pulse en detalle:** se mencionan donde aplican (rendimiento, colas, observabilidad); su configuración fina queda para cuando el equipo los necesite.
- **Laravel AI SDK y búsqueda vectorial** (nuevos en Laravel 13): son recientes y cambian rápido; las ideas de fondo están en las rutas de apps con LLM y RAG.
- **Passport (ser servidor OAuth) y Socialite (login con Google, GitHub…):** se nombran en autenticación; Sanctum cubre la mayoría de los casos.
- **SQL, índices y diseño de tablas:** se usan sin profundizar; ver la ruta de SQL y bases de datos relacionales.
- **Contenedores e infraestructura** (Docker, Kubernetes, nubes): el despliegue se explica con principios que valen en cualquier plataforma; ver las rutas de Docker y nube.
