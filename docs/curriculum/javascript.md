# JavaScript desde cero

**Para quién:** personas que nunca escribieron JavaScript (o lo copiaron sin entenderlo). Ayuda haber visto variables, condicionales y bucles en cualquier lenguaje, pero cada idea se explica desde el principio.  
**Al terminar vas a poder:** leer y escribir JavaScript moderno sin caer en las trampas de tipos, coerción y `this`; transformar datos con arrays, `Map` y `Set`; escribir código asíncrono correcto, en paralelo y cancelable; organizar un proyecto en módulos con errores bien manejados y tests; reconocer y evitar XSS, prototype pollution, fugas de memoria y dependencias peligrosas antes de desplegar.  
**Antes conviene:** Fundamentos de programación (opcional). Después de esta ruta siguen bien TypeScript, Node.js y React.  
**Duración estimada:** 3 horas y 17 minutos (197 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `javascript-que-es-y-donde-corre` Qué es JavaScript y dónde corre | Al terminar vas a poder explicar qué hace JavaScript en una página y en un servidor, y ejecutar tus primeras líneas en la consola y con Node. | 7 | — |
| 2 | `javascript-variables-let-y-const` Variables: let y const | Al terminar vas a poder decidir entre `let` y `const` para cada dato y explicar por qué `var` ya no se usa. | 7 | — |
| 3 | `javascript-tipos-primitivos` Los tipos de datos primitivos | Al terminar vas a poder identificar el tipo de un valor con `typeof` y evitar los errores típicos con decimales, `null` y `undefined`. | 8 | — |
| 4 | `javascript-coercion-e-igualdad` Coerción, truthy/falsy e igualdad | Al terminar vas a poder predecir qué pasa cuando JavaScript convierte tipos solo, y escribir comparaciones y valores por defecto seguros. | 9 | `javascript-sumar-valores-numericos` |

### Funciones, objetos y colecciones
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `javascript-funciones-y-flechas` Funciones y funciones flecha | Al terminar vas a poder escribir funciones con parámetros por defecto, pasarlas como valor y evitar el `return` olvidado en las flechas. | 8 | — |
| 6 | `javascript-scope-y-closures` Scope y closures | Al terminar vas a poder predecir qué variables ve una función y usar un closure para guardar estado privado. | 8 | — |
| 7 | `javascript-objetos-y-referencias` Objetos y referencias | Al terminar vas a poder crear, leer y copiar objetos sin modificar el original por accidente. | 8 | — |
| 8 | `javascript-arrays-y-sus-metodos` Arrays y sus métodos | Al terminar vas a poder transformar listas con `map`, `filter`, `reduce` y `find`, y ordenar sin mutar el original. | 9 | — |
| 9 | `javascript-map-set-y-colecciones` Map, Set y cómo recorrer colecciones | Al terminar vas a poder elegir entre objeto, `Map` y `Set`, y recorrer cada colección con el bucle correcto. | 9 | `javascript-memoizar-funcion`, `javascript-ranking-de-dominios` |

### Objetos, clases y errores
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `javascript-prototipos-y-this` Prototipos y el valor de this | Al terminar vas a poder explicar de dónde salen los métodos de un objeto y arreglar un `this` perdido en un callback. | 8 | — |
| 11 | `javascript-clases-y-campos-privados` Clases, herencia y campos privados | Al terminar vas a poder escribir una clase que proteja su estado con campos `#privados` y decidir entre herencia y composición. | 8 | — |
| 12 | `javascript-manejo-de-errores` Manejo de errores | Al terminar vas a poder lanzar errores útiles con causa, crear tus propios tipos de error y capturar solo lo que sabes manejar. | 8 | — |

### Asincronía
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `javascript-event-loop` El event loop: un solo hilo que no se bloquea | Al terminar vas a poder predecir el orden en que se ejecutan código síncrono, promesas y temporizadores. | 8 | — |
| 14 | `javascript-promesas` Promesas: valores que llegan después | Al terminar vas a poder consumir una petición con `fetch` y promesas, manejar sus errores y detectar un 404 que no rechaza. | 8 | — |
| 15 | `javascript-async-await-y-paralelismo` async/await y tareas en paralelo | Al terminar vas a poder reescribir promesas con `async`/`await` y lanzar pedidos independientes en paralelo con el combinador adecuado. | 9 | — |
| 16 | `javascript-errores-asincronos-y-cancelacion` Errores asíncronos y cancelación | Al terminar vas a poder cancelar pedidos que ya no sirven con `AbortController`, ponerles un tiempo límite y no dejar rechazos sin manejar. | 8 | — |

### Código que escala
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `javascript-modulos-import-export` Módulos: import y export | Al terminar vas a poder dividir un programa en módulos ES, elegir entre exportaciones con nombre y por defecto, y cargar código bajo demanda. | 8 | — |
| 18 | `javascript-iteradores-y-generadores` Iteradores y generadores | Al terminar vas a poder escribir un generador que produzca datos de a uno y encadenar transformaciones perezosas sin crear arrays intermedios. | 9 | `javascript-generadores-perezosos` |
| 19 | `javascript-proxy-reflect-y-metaprogramacion` Proxy y Reflect: interceptar objetos | Al terminar vas a poder leer un `Proxy` con trampas `get` y `set`, y explicar cómo lo usan frameworks como Vue para la reactividad. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `javascript-testing-vitest-y-node-test` Testing con Vitest y node:test | Al terminar vas a poder escribir tests unitarios con Vitest o `node:test`, simular el reloj y evitar tests asíncronos que pasan siempre. | 9 | — |
| 21 | `javascript-seguridad-xss` Seguridad: XSS y cómo mostrar datos sin riesgo | Al terminar vas a poder mostrar en una página texto escrito por usuarios sin abrir la puerta a un ataque XSS. | 8 | — |
| 22 | `javascript-seguridad-prototype-pollution` Seguridad: prototype pollution y eval | Al terminar vas a poder escribir un merge de objetos que resista claves maliciosas y explicar por qué nunca se evalúan datos del usuario. | 8 | `javascript-merge-profundo-seguro` |
| 23 | `javascript-memoria-rendimiento-y-motor-v8` Memoria y rendimiento | Al terminar vas a poder encontrar y corregir una fuga de memoria típica y decidir qué medir antes de optimizar. | 8 | — |
| 24 | `javascript-dependencias-build-y-despliegue` Dependencias, build y despliegue | Al terminar vas a poder instalar dependencias de forma reproducible, explicar qué hace el build y revisar una lista de errores comunes antes de publicar. | 9 | — |

## Ruta rápida
Si ya escribes JavaScript y manejas funciones, objetos y arrays, empieza en `javascript-prototipos-y-this`: desde ahí la ruta cubre lo que separa a quien usa el lenguaje de quien lo entiende (`this`, clases, errores, asincronía, módulos y producción).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `javascript-tipos-valores-y-coercion` | `javascript-tipos-primitivos` (sigue en `javascript-coercion-e-igualdad` y `javascript-objetos-y-referencias`) |
| `javascript-funciones-scope-y-closures` | `javascript-scope-y-closures` (las formas de declarar funciones, en `javascript-funciones-y-flechas`) |
| `javascript-objetos-prototipos-y-clases` | `javascript-prototipos-y-this` (descriptores y `freeze` en `javascript-objetos-y-referencias`; clases en `javascript-clases-y-campos-privados`) |
| `javascript-arrays-iteracion-y-colecciones` | `javascript-arrays-y-sus-metodos` (`Map`, `Set` e iteración en `javascript-map-set-y-colecciones`) |
| `javascript-asincronia-promesas-async-await-event-loop` | `javascript-promesas` (más `javascript-event-loop`, `javascript-async-await-y-paralelismo` y `javascript-errores-asincronos-y-cancelacion`) |
| `javascript-modulos-y-javascript-moderno` | `javascript-modulos-import-export` (las novedades del lenguaje quedaron repartidas en cada lección) |
| `javascript-manejo-de-errores-y-excepciones` | `javascript-manejo-de-errores` |
| `javascript-iteradores-y-generadores` | se conserva el mismo slug |
| `javascript-proxy-reflect-y-metaprogramacion` | se conserva el mismo slug |
| `javascript-memoria-rendimiento-y-motor-v8` | se conserva el mismo slug |
| `javascript-testing-vitest-y-node-test` | se conserva el mismo slug |
| `javascript-seguridad-xss-prototype-pollution` | `javascript-seguridad-xss` (prototype pollution y `eval` en `javascript-seguridad-prototype-pollution`; cadena de suministro en `javascript-dependencias-build-y-despliegue`) |

## Fuera de alcance
- El DOM y los eventos del navegador en detalle (seleccionar elementos, formularios, accesibilidad): se ven en HTML y CSS y en las rutas de frameworks (React, Vue, Svelte, Angular).
- Node.js como servidor (HTTP, archivos, streams, variables de entorno): ruta de Node.js.
- Tipos estáticos: ruta de TypeScript.
- Web Workers, WebAssembly y `SharedArrayBuffer`: se mencionan como salida para trabajo pesado, pero no se enseñan.
- Descriptores de propiedad avanzados, `Symbol` bien conocidos y `Intl` en profundidad: aparecen solo donde hacen falta para entender otro tema.
