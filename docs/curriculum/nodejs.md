# Node.js de cero a producción

**Para quién:** personas que ya escriben JavaScript básico (variables, funciones, objetos, promesas) pero nunca usaron Node.js, o lo usaron copiando comandos sin entender qué pasaba. Cada idea propia de Node se explica desde cero.  
**Al terminar vas a poder:** explicar cómo Node atiende miles de pedidos con un solo hilo y detectar código que lo bloquea; organizar un proyecto con módulos ES, `package.json`, lockfile y scripts reproducibles; escribir código asíncrono en paralelo, con límite de concurrencia, cancelable y con errores bien manejados; construir un servidor HTTP y una API con archivos, streams y configuración validada; probar, medir, asegurar y desplegar un servicio Node que se apaga sin perder pedidos.  
**Antes conviene:** JavaScript desde cero (al menos hasta la lección de promesas). Después siguen bien Express, NestJS, TypeScript y Docker.  
**Duración estimada:** 3 horas y 17 minutos (197 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `nodejs-que-es-node` Qué es Node.js y tu primer programa | Al terminar vas a poder explicar qué es Node, qué versión instalar y ejecutar tu primer archivo desde la terminal. | 7 | — |
| 2 | `nodejs-un-hilo-que-no-se-bloquea` Un solo hilo que no se bloquea | Al terminar vas a poder explicar cómo Node atiende muchos pedidos a la vez y detectar el código que congela un servidor. | 8 | — |
| 3 | `nodejs-orden-del-event-loop` El orden de las cosas: fases, microtareas y nextTick | Al terminar vas a poder predecir en qué orden se ejecutan temporizadores, promesas, `setImmediate` y `process.nextTick`. | 8 | — |

### Módulos y paquetes
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `nodejs-modulos-es` Dividir tu programa: módulos ES | Al terminar vas a poder repartir un programa en módulos ES con `import`/`export`, rutas correctas y el prefijo `node:`. | 8 | — |
| 5 | `nodejs-commonjs-e-interoperabilidad` CommonJS, require(esm) y el campo exports | Al terminar vas a poder leer código CommonJS, mezclarlo con ESM sin errores y definir la API pública de un paquete con `exports`. | 8 | — |
| 6 | `nodejs-package-json-y-scripts` package.json, dependencias y scripts | Al terminar vas a poder crear un proyecto con `package.json`, separar dependencias de producción y desarrollo y automatizar tareas con scripts. | 7 | — |
| 7 | `nodejs-versiones-lockfile-y-npm-ci` Versiones, lockfile y npm ci | Al terminar vas a poder leer rangos semver, explicar para qué sirve el lockfile e instalar exactamente lo mismo en tu compu, en CI y en producción. | 8 | — |
| 8 | `nodejs-herramientas-de-linea-de-comandos` Tu primera herramienta de línea de comandos | Al terminar vas a poder leer argumentos con `util.parseArgs`, escribir en stdout y stderr y terminar con el código de salida correcto. | 8 | `nodejs-parsear-argumentos-cli` |

### Asincronía de verdad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `nodejs-callbacks-y-promesas` De callbacks a async/await | Al terminar vas a poder leer un callback error-first, pasarlo a promesas y evitar que un rechazo sin manejar tire tu proceso. | 7 | — |
| 10 | `nodejs-promesas-en-paralelo` Varias tareas a la vez (y con límite) | Al terminar vas a poder lanzar tareas independientes en paralelo con el combinador adecuado y limitar cuántas corren a la vez. | 9 | `nodejs-pool-de-concurrencia` |
| 11 | `nodejs-eventemitter` Avisar que algo pasó: EventEmitter | Al terminar vas a poder emitir y escuchar eventos, manejar el evento `error` y evitar fugas de oyentes. | 8 | `nodejs-event-emitter-minimo` |
| 12 | `nodejs-cancelar-con-abortcontroller` Cancelar y poner tiempo límite | Al terminar vas a poder cancelar operaciones con `AbortController` y ponerles un límite de tiempo con `AbortSignal.timeout`. | 7 | — |

### Archivos, streams y servidores
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `nodejs-archivos-y-rutas` Leer y escribir archivos sin sorpresas | Al terminar vas a poder leer y escribir archivos con `node:fs/promises`, armar rutas seguras y distinguir errores por su código. | 8 | — |
| 14 | `nodejs-streams-y-backpressure` Streams: datos grandes con poca memoria | Al terminar vas a poder procesar archivos enormes con streams y `pipeline`, y explicar qué es la backpressure. | 9 | `nodejs-parser-de-lineas-por-trozos` |
| 15 | `nodejs-servidor-http-nativo` Tu primer servidor HTTP | Al terminar vas a poder crear un servidor con `node:http` que lee JSON, limita el tamaño del cuerpo y responde con el código correcto. | 9 | — |
| 16 | `nodejs-de-servidor-a-api` De servidor a API: frameworks, capas y timeouts | Al terminar vas a poder elegir un framework, separar rutas, servicios y repositorios, y ajustar los timeouts detrás de un balanceador. | 8 | — |

### Servicios robustos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `nodejs-configuracion-y-variables-de-entorno` Configuración y variables de entorno | Al terminar vas a poder cargar la configuración con `--env-file`, validarla al arrancar y mantener los secretos fuera del código. | 8 | — |
| 18 | `nodejs-errores-operacionales-y-bugs` Errores que se manejan y errores que se corrigen | Al terminar vas a poder distinguir un error operacional de un bug, crear errores con `code` y `cause`, y reintentar con backoff. | 8 | `nodejs-reintentos-con-backoff` |
| 19 | `nodejs-worker-threads-y-escalar` Trabajo pesado: worker threads y varias instancias | Al terminar vas a poder mover cálculo intensivo a un worker y explicar por qué el estado compartido debe vivir fuera del proceso. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `nodejs-testing-con-node-test` Testing con node:test | Al terminar vas a poder escribir tests unitarios y de integración con `node:test`, simular el reloj y probar una API real. | 9 | — |
| 21 | `nodejs-rendimiento-y-fugas-de-memoria` Rendimiento y fugas de memoria | Al terminar vas a poder medir el retraso del event loop, encontrar la función lenta con un perfil de CPU y cazar una fuga de memoria. | 9 | — |
| 22 | `nodejs-seguridad-dependencias-y-permisos` Seguridad: dependencias y permisos | Al terminar vas a poder reducir el riesgo de un paquete malicioso de npm y limitar lo que puede hacer tu proceso con `--permission`. | 9 | — |
| 23 | `nodejs-seguridad-validar-entradas` Seguridad: validar todo lo que entra | Al terminar vas a poder validar entradas con un esquema y defenderte de path traversal, inyección de comandos, prototype pollution y SSRF. | 9 | — |
| 24 | `nodejs-despliegue-y-apagado-ordenado` Desplegar y apagar sin perder pedidos | Al terminar vas a poder empaquetar un servicio Node para producción, apagarlo de forma ordenada ante `SIGTERM` y repasar los errores más comunes antes de publicar. | 9 | — |

## Ruta rápida
Si ya usaste Node para scripts o APIs chicas y manejas `npm`, módulos y `async/await`, empieza en `nodejs-streams-y-backpressure`: desde ahí la ruta cubre lo que separa un servicio de juguete de uno de producción (streams, HTTP sin framework, configuración, errores, workers, testing, rendimiento, seguridad y despliegue). Si nunca entendiste por qué un `setImmediate` gana a un `setTimeout`, haz antes la lección 3.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `nodejs-runtime-y-event-loop` | `nodejs-un-hilo-que-no-se-bloquea` (las fases, en `nodejs-orden-del-event-loop`; las piezas del runtime y las versiones LTS, en `nodejs-que-es-node`) |
| `nodejs-modulos-esm-y-commonjs` | `nodejs-modulos-es` (CommonJS, `require(esm)`, `exports` e `imports`, en `nodejs-commonjs-e-interoperabilidad`) |
| `nodejs-npm-y-gestion-de-paquetes` | `nodejs-package-json-y-scripts` (semver, lockfile, `npm ci`, `overrides` y workspaces, en `nodejs-versiones-lockfile-y-npm-ci`) |
| `nodejs-asincronia-promesas-y-eventos` | `nodejs-callbacks-y-promesas` (más `nodejs-promesas-en-paralelo`, `nodejs-eventemitter` y `nodejs-cancelar-con-abortcontroller`) |
| `nodejs-streams-errores-y-produccion` | `nodejs-streams-y-backpressure` (archivos y códigos de error, en `nodejs-archivos-y-rutas`) |
| `nodejs-servidor-http-y-api` | `nodejs-servidor-http-nativo` (frameworks, capas y timeouts, en `nodejs-de-servidor-a-api`) |
| `nodejs-errores-y-ciclo-de-vida-del-proceso` | `nodejs-errores-operacionales-y-bugs` (códigos de salida, en `nodejs-herramientas-de-linea-de-comandos`; señales y apagado ordenado, en `nodejs-despliegue-y-apagado-ordenado`) |
| `nodejs-configuracion-y-variables-de-entorno` | se conserva el mismo slug |
| `nodejs-worker-threads-y-procesos-hijos` | `nodejs-worker-threads-y-escalar` (procesos hijos e inyección de comandos, en `nodejs-seguridad-validar-entradas`) |
| `nodejs-rendimiento-y-profiling` | `nodejs-rendimiento-y-fugas-de-memoria` |
| `nodejs-testing-con-node-test` | se conserva el mismo slug |
| `nodejs-seguridad-dependencias-y-permisos` | se conserva el mismo slug (validación de entradas, en `nodejs-seguridad-validar-entradas`) |

## Fuera de alcance
- El lenguaje JavaScript en sí (tipos, closures, clases, promesas desde cero): ruta de JavaScript.
- Frameworks web en profundidad: rutas de Express y NestJS. Acá solo se comparan y se explica qué resuelven.
- Tipos estáticos: ruta de TypeScript. Se menciona que Node ejecuta `.ts` quitando los tipos, sin enseñar TypeScript.
- Bases de datos (consultas, ORMs, migraciones): rutas de SQL, PostgreSQL y MongoDB.
- Docker y CI/CD en detalle: rutas de Docker y GitHub Actions. Acá solo lo que Node necesita para desplegarse bien (`npm ci`, señales, usuario no root).
- `node:cluster`, addons nativos en C++, `SharedArrayBuffer`/`Atomics` e `inspector` avanzado: se mencionan como salida, pero no se enseñan.
- Bun y Deno: se nombran como alternativas; la ruta usa solo Node.
