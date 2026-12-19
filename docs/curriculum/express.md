# Express desde cero

**Para quién:** personas que ya escriben JavaScript básico (funciones, objetos, `async/await`) y saben qué es Node, pero nunca construyeron una API con Express, o lo usaron copiando ejemplos sin entender qué pasaba. Cada idea propia de Express se explica desde cero.  
**Al terminar vas a poder:** construir una API REST con Express 5 con rutas, parámetros y query strings bien validados; encadenar middleware en el orden correcto y manejar los errores async en un solo lugar; organizar un proyecto que crece con routers, capas e inyección de dependencias; implementar login con sesiones o JWT, autorización por recurso, CORS, cabeceras de seguridad y rate limiting; probar la API con supertest y desplegarla con logs, health checks y apagado ordenado.  
**Antes conviene:** JavaScript desde cero (hasta promesas) y Node.js de cero a producción (al menos hasta «Tu primer servidor HTTP»). Después siguen bien TypeScript, NestJS, PostgreSQL y Docker.  
**Duración estimada:** 3 horas y 14 minutos (194 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `express-que-es-express` Qué es Express y tu primer servidor | Al terminar vas a poder explicar qué resuelve Express frente a `node:http` y levantar tu primer servidor con una ruta. | 7 | — |
| 2 | `express-peticion-y-respuesta` La petición y la respuesta: `req` y `res` | Al terminar vas a poder leer datos de `req` y responder con el código y el formato correctos, una sola vez por petición. | 8 | — |
| 3 | `express-rutas-y-metodos` Rutas y métodos HTTP | Al terminar vas a poder registrar las operaciones de un recurso con el método HTTP adecuado y predecir qué ruta atiende cada petición. | 8 | — |
| 4 | `express-parametros-de-ruta` Parámetros de ruta y la sintaxis de Express 5 | Al terminar vas a poder leer parámetros de la URL, convertirlos con seguridad y usar segmentos opcionales y comodines de Express 5. | 9 | `express-coincidir-rutas-con-parametros` |
| 5 | `express-query-strings` Filtrar, ordenar y paginar con la query string | Al terminar vas a poder leer `req.query` sin sorpresas de tipos y decidir qué va en la ruta y qué en la query. | 8 | — |

### Middleware: el corazón de Express
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `express-que-es-un-middleware` Qué es un middleware y cómo funciona `next()` | Al terminar vas a poder escribir un middleware que responde, continúa o señala un error, y explicar por qué una petición se queda colgada. | 8 | — |
| 7 | `express-orden-y-montaje-de-middleware` El orden lo es todo: montaje y fábricas | Al terminar vas a poder ordenar los middleware de una API, montarlos en un prefijo o una sola ruta y configurarlos con una fábrica. | 9 | — |
| 8 | `express-leer-el-cuerpo` Leer el cuerpo de la petición | Al terminar vas a poder parsear JSON y formularios con límites seguros y recibir los bytes originales de un webhook. | 8 | — |
| 9 | `express-validar-datos-con-esquemas` Validar lo que entra con un esquema | Al terminar vas a poder validar `body`, `query` y `params` con un middleware reutilizable y evitar la asignación masiva. | 9 | `express-middleware-de-validacion` |

### Errores y organización
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `express-errores-async-y-manejador` Cuando algo falla: errores async y el manejador de errores | Al terminar vas a poder lanzar errores con status desde cualquier ruta y atraparlos todos en un middleware de errores. | 9 | `express-ejecutor-de-middleware` |
| 11 | `express-respuestas-de-error-consistentes` Respuestas de error que ayudan (y no filtran nada) | Al terminar vas a poder responder 404 y 5xx con un formato estable, sin filtrar trazas ni detalles internos. | 8 | — |
| 12 | `express-routers` Dividir la API con `express.Router` | Al terminar vas a poder repartir las rutas en routers montados en prefijos, anidarlos y versionar la API. | 8 | — |
| 13 | `express-capas-e-inyeccion-de-dependencias` Capas, carpetas e inyección de dependencias | Al terminar vas a poder separar rutas, servicios y repositorios y ensamblarlos en `crearApp(deps)`. | 9 | — |
| 14 | `express-archivos-estaticos-y-descargas` Archivos estáticos, descargas y una SPA | Al terminar vas a poder servir un frontend con caché correcta, enviar descargas sin path traversal y montar el fallback de una SPA. | 9 | — |

### Usuarios y seguridad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `express-contrasenas-y-sesiones` Login con contraseñas y sesiones | Al terminar vas a poder guardar contraseñas con un hash lento e iniciar sesión con una cookie segura y un almacén compartido. | 9 | — |
| 16 | `express-tokens-jwt` Tokens JWT para APIs y apps móviles | Al terminar vas a poder emitir y verificar un JWT de vida corta y decidir cuándo conviene frente a una sesión. | 9 | — |
| 17 | `express-autorizacion-roles-y-recursos` Autorización: roles y dueños de los datos | Al terminar vas a poder proteger rutas por rol y evitar que un usuario vea los datos de otro (IDOR). | 8 | — |
| 18 | `express-cabeceras-seguras-y-cors` Cabeceras seguras con helmet y CORS sin malentendidos | Al terminar vas a poder configurar `helmet` y una política CORS con orígenes exactos y credenciales. | 9 | `express-decision-cors` |
| 19 | `express-rate-limiting-y-trust-proxy` Limitar peticiones y confiar en el proxy correcto | Al terminar vas a poder limitar peticiones por cliente con un almacén compartido y configurar `trust proxy` sin abrir agujeros. | 8 | `express-limitador-de-peticiones` |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `express-testing-con-supertest` Probar la API con supertest | Al terminar vas a poder escribir tests HTTP con supertest y `node:test` que cubran contrato, errores y acceso a datos ajenos. | 9 | — |
| 21 | `express-logs-y-rendimiento` Logs, métricas y rendimiento | Al terminar vas a poder registrar cada petición con un id, encontrar dónde se va el tiempo y evitar los frenos típicos de una API. | 8 | — |
| 22 | `express-despliegue-y-apagado-ordenado` Desplegar y apagar sin cortar peticiones | Al terminar vas a poder preparar una API para producción con health checks, timeouts alineados con el balanceador y apagado ante `SIGTERM`. | 9 | — |
| 23 | `express-errores-comunes` Los errores más comunes (y cómo detectarlos) | Al terminar vas a poder diagnosticar los fallos típicos de una API Express a partir de su síntoma, antes de que lleguen a producción. | 8 | — |

## Ruta rápida
Si ya construiste APIs chicas con Express 4 y entiendes `req`, `res` y `next()`, empieza en `express-errores-async-y-manejador`: desde ahí la ruta cubre lo que cambió en Express 5 (errores async, `req.query` de solo lectura, `req.body` indefinido) y lo que separa una API de juguete de una de equipo: organización, autenticación, seguridad, testing y despliegue. Antes repasa la sintaxis nueva de rutas en `express-parametros-de-ruta`.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `express-primeros-pasos-app-y-rutas` | `express-que-es-express` (responder, en `express-peticion-y-respuesta`; métodos y `app.route`, en `express-rutas-y-metodos`; separar app y servidor, en `express-capas-e-inyeccion-de-dependencias`) |
| `express-parametros-de-ruta-y-query` | `express-parametros-de-ruta` (query strings y paginación, en `express-query-strings`) |
| `express-middleware-y-orden` | `express-que-es-un-middleware` (orden, montaje y fábricas, en `express-orden-y-montaje-de-middleware`) |
| `express-manejo-de-errores` | `express-errores-async-y-manejador` (404, formato y filtraciones, en `express-respuestas-de-error-consistentes`) |
| `express-body-parsing-y-validacion` | `express-validar-datos-con-esquemas` (parsers y límites, en `express-leer-el-cuerpo`) |
| `express-archivos-estaticos-y-descargas` | se conserva el mismo slug |
| `express-routers-y-estructura-de-proyecto` | `express-routers` (capas e inyección de dependencias, en `express-capas-e-inyeccion-de-dependencias`) |
| `express-autenticacion-sesiones-y-jwt` | `express-contrasenas-y-sesiones` (JWT, en `express-tokens-jwt`; autorización, en `express-autorizacion-roles-y-recursos`) |
| `express-seguridad-helmet-cors-y-rate-limiting` | `express-cabeceras-seguras-y-cors` (rate limiting y `trust proxy`, en `express-rate-limiting-y-trust-proxy`) |
| `express-testing-con-supertest` | se conserva el mismo slug |
| `express-rendimiento-y-despliegue` | `express-despliegue-y-apagado-ordenado` (logs y rendimiento, en `express-logs-y-rendimiento`) |

## Fuera de alcance
- El lenguaje JavaScript y el runtime de Node (event loop, streams, `node:http`): rutas de JavaScript y Node.js.
- Diseño de APIs en general (recursos, códigos de estado, versionado, paginación por cursor): ruta HTTP y diseño de APIs. Acá se aplica lo justo.
- Bases de datos y ORMs: rutas de PostgreSQL, MySQL y MongoDB. Los ejemplos usan repositorios simples.
- Motores de plantillas (EJS, Pug) y renderizado de HTML en el servidor: hoy es poco frecuente en APIs; para páginas web, ver Next.js.
- Subida de archivos `multipart/form-data` en profundidad (multer, busboy): se menciona en «Leer el cuerpo» con sus límites, sin un ejemplo completo.
- Frameworks con más estructura sobre Express (NestJS) o alternativas (Fastify, Hono): ruta de NestJS; acá solo se mencionan.
- TypeScript con Express: se menciona cómo tipar propiedades añadidas a `req`; el lenguaje está en la ruta de TypeScript.
