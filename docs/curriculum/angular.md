# Angular desde cero

**Para quién:** personas que saben lo básico de JavaScript (variables, funciones, arrays, objetos, `fetch`, promesas) y algo de HTML, pero nunca usaron Angular, o lo usaron hace años con `NgModule` y Zone.js. Angular se escribe en TypeScript: cada anotación de tipos se explica la primera vez que aparece. El código sigue Angular 22 (la versión vigente a fines de 2026): componentes standalone, signals, control flow con `@if`/`@for`, zoneless y OnPush por defecto.  
**Al terminar vas a poder:** crear un proyecto con el CLI y dividir una pantalla en componentes que se comunican con inputs, outputs y servicios; manejar el estado con signals (`signal`, `computed`, `effect`) y mostrarlo con plantillas y pipes; armar la navegación con el router, guards y rutas lazy, y consumir una API con `HttpClient`, `httpResource`, interceptores y lo esencial de RxJS; construir formularios con validación (reactivos y Signal Forms); testear, proteger, optimizar y desplegar una app Angular como en un equipo real.  
**Antes conviene:** JavaScript desde cero (al menos hasta async/await) y HTML y CSS. TypeScript ayuda mucho, pero no es obligatorio. Después siguen bien Testing y Seguridad.  
**Duración estimada:** 3 horas y 11 minutos (191 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `angular-que-es-angular` Qué es Angular y cuándo elegirlo | Al terminar vas a poder explicar qué problema resuelve un framework como Angular y cuándo conviene elegirlo frente a una librería. | 7 | — |
| 2 | `angular-tu-primer-proyecto` Tu primer proyecto con el CLI | Al terminar vas a poder crear un proyecto con `ng new`, levantarlo con `ng serve` y ubicar los archivos que arrancan la app. | 7 | — |
| 3 | `angular-componentes-standalone` Componentes: las piezas de la pantalla | Al terminar vas a poder crear un componente standalone, usarlo desde otro con su selector y declarar lo que necesita en `imports`. | 8 | — |
| 4 | `angular-plantillas-y-bindings` Plantillas y bindings: datos y eventos | Al terminar vas a poder mostrar datos con interpolación, asignar propiedades con `[ ]` y reaccionar a eventos con `( )`. | 8 | — |
| 5 | `angular-control-flow-if-y-for` Mostrar, ocultar y repetir: @if, @for y @switch | Al terminar vas a poder mostrar contenido según una condición y recorrer listas con un `track` correcto. | 8 | — |

### Datos que cambian
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `angular-signals-estado-reactivo` Signals: datos que avisan cuando cambian | Al terminar vas a poder guardar estado en un signal, leerlo y cambiarlo con `set` y `update` sin mutarlo. | 8 | — |
| 7 | `angular-computed-y-effect` computed, effect y linkedSignal | Al terminar vas a poder derivar valores con `computed`, sincronizar con el exterior usando `effect` y elegir cuál corresponde en cada caso. | 9 | `angular-signals-y-computed` |
| 8 | `angular-pipes-formatear-datos` Pipes: formatear datos en la plantilla | Al terminar vas a poder formatear fechas, monedas y textos con pipes integrados y escribir un pipe puro propio. | 7 | `angular-pipe-truncar` |

### Componentes que se hablan
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `angular-inputs-y-outputs` Inputs y outputs: datos que bajan, eventos que suben | Al terminar vas a poder pasar datos a un componente hijo con `input()` y avisar al padre con `output()`. | 8 | — |
| 10 | `angular-model-y-ng-content` model, ng-content y viewChild | Al terminar vas a poder crear un control con `[( )]`, un componente que recibe marcado con `ng-content` y acceder a un elemento con `viewChild`. | 8 | — |
| 11 | `angular-servicios-e-inyeccion` Servicios e inyección de dependencias | Al terminar vas a poder mover lógica y estado compartido a un servicio, pedirlo con `inject()` y decidir si es único o por pantalla. | 9 | — |

### Navegación y datos del servidor
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `angular-router-rutas-y-enlaces` El router: una URL para cada pantalla | Al terminar vas a poder definir rutas, enlazarlas con `routerLink`, leer parámetros como inputs y cargar pantallas bajo demanda. | 8 | — |
| 13 | `angular-guards-y-rutas-anidadas` Guards, rutas anidadas y resolvers | Al terminar vas a poder proteger rutas con guards funcionales, armar un layout con rutas hijas y explicar por qué un guard no es seguridad. | 8 | `angular-guard-de-autenticacion` |
| 14 | `angular-httpclient-y-httpresource` Hablar con una API: HttpClient y httpResource | Al terminar vas a poder pedir datos a una API con `httpResource` o `HttpClient`, mostrar carga y errores, y no confiar a ciegas en los tipos. | 8 | — |
| 15 | `angular-rxjs-esencial` RxJS esencial: flujos de eventos | Al terminar vas a poder leer y escribir un flujo con `pipe` y operadores, y elegir entre `switchMap`, `concatMap` y `exhaustMap`. | 9 | — |
| 16 | `angular-interceptores-http` Interceptores: lo que pasa en cada petición | Al terminar vas a poder escribir un interceptor funcional que agregue un token solo a tu API y explicar el orden de la cadena. | 8 | `angular-cadena-de-interceptores` |

### Formularios
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `angular-formularios-reactivos` Formularios reactivos: el modelo en TypeScript | Al terminar vas a poder construir un formulario reactivo tipado con validadores integrados y mostrar errores en el momento justo. | 8 | — |
| 18 | `angular-validadores-propios` Validadores propios: de campo, de grupo y asíncronos | Al terminar vas a poder escribir un validador como función pura, validar reglas entre campos y consultar al servidor sin saturarlo. | 8 | `angular-validadores-componibles` |
| 19 | `angular-signal-forms` Signal Forms: formularios con signals | Al terminar vas a poder crear un formulario con `form()` y reglas de validación, y decidir entre Signal Forms y formularios reactivos. | 7 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `angular-deteccion-de-cambios` Detección de cambios: OnPush y zoneless | Al terminar vas a poder explicar cuándo Angular actualiza la pantalla, por qué una vista no se refresca y cómo medir qué se renderiza de más. | 8 | — |
| 21 | `angular-ssr-e-hidratacion` SSR, prerender e hidratación | Al terminar vas a poder elegir por ruta entre prerender, servidor y cliente, y evitar los errores típicos de código que corre en el servidor. | 8 | — |
| 22 | `angular-testing-con-testbed` Testing: TestBed, inputs y HTTP falso | Al terminar vas a poder escribir tests de un componente, de un servicio HTTP y de un guard, sustituyendo los bordes del sistema. | 8 | — |
| 23 | `angular-seguridad-xss-y-xsrf` Seguridad: XSS, sanitización y XSRF | Al terminar vas a poder mostrar contenido de usuarios sin abrir un XSS, revisar un `bypassSecurityTrust` y explicar qué protege Angular por ti. | 8 | — |
| 24 | `angular-build-despliegue-y-errores-comunes` Build, despliegue y errores comunes | Al terminar vas a poder generar el build, achicar la carga inicial con `@defer`, desplegar la app y reconocer los errores más comunes. | 8 | — |

## Ruta rápida
Si ya hiciste componentes con plantillas, `@if`/`@for` y signals básicos, empieza en `angular-inputs-y-outputs`: desde ahí la ruta cubre comunicación entre componentes, servicios e inyección, router, HTTP con RxJS, formularios y todo lo de producción. Si vienes del Angular de `NgModule` y Zone.js, igual conviene repasar las lecciones 3, 5, 6 y 20: es donde más cambió el framework.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `angular-modelo-mental-cli-y-componentes-standalone` | `angular-componentes-standalone` (qué es Angular en `angular-que-es-angular`; CLI, `bootstrapApplication` y `app.config.ts` en `angular-tu-primer-proyecto`) |
| `angular-plantillas-bindings-y-control-flow` | `angular-control-flow-if-y-for` (bindings, referencias `#` y `?.` en `angular-plantillas-y-bindings`; `@defer` en `angular-build-despliegue-y-errores-comunes`) |
| `angular-signals-computed-effect-y-linkedsignal` | `angular-computed-y-effect` (`signal`, `set`, `update` e inmutabilidad en `angular-signals-estado-reactivo`; `httpResource` en `angular-httpclient-y-httpresource`) |
| `angular-inputs-outputs-model-y-comunicacion` | `angular-inputs-y-outputs` (`model()`, `ng-content` y `viewChild` en `angular-model-y-ng-content`) |
| `angular-inyeccion-de-dependencias-servicios-y-providers` | `angular-servicios-e-inyeccion` (`InjectionToken` y dobles de prueba en `angular-testing-con-testbed`) |
| `angular-routing-guards-resolvers-y-lazy-loading` | `angular-router-rutas-y-enlaces` (guards, rutas hijas y resolvers en `angular-guards-y-rutas-anidadas`; precarga en `angular-build-despliegue-y-errores-comunes`) |
| `angular-formularios-reactivos-y-validadores` | `angular-formularios-reactivos` (validadores propios, de grupo y asíncronos en `angular-validadores-propios`) |
| `angular-httpclient-interceptores-y-rxjs` | `angular-httpclient-y-httpresource` (RxJS en `angular-rxjs-esencial`; interceptores en `angular-interceptores-http`) |
| `angular-deteccion-de-cambios-onpush-y-zoneless` | `angular-deteccion-de-cambios` |
| `angular-ssr-hidratacion-y-render-modes` | `angular-ssr-e-hidratacion` |
| `angular-testing-testbed-harnesses-y-http` | `angular-testing-con-testbed` |
| `angular-seguridad-xss-sanitizacion-y-csp` | `angular-seguridad-xss-y-xsrf` |

## Fuera de alcance
- Detalles avanzados de inyección: `useFactory`, `useExisting`, `multi` y modificadores (`self`, `skipSelf`, `host`). Se nombran, pero la ruta se queda con `providedIn`, providers de componente y `InjectionToken`, que cubren casi todo el trabajo diario.
- `HttpContext`, Subjects avanzados y operadores de RxJS más allá de los de uso diario: la ruta enseña lo que se necesita para leer y escribir código de un equipo real.
- Angular Material, CDK y harnesses en detalle (se nombran en testing y rendimiento), librerías de estado como NgRx y formularios de plantilla con `ngModel`.
- Detalles de CSP avanzada (Trusted Types, `autoCsp`): se nombran en seguridad; la teoría completa está en la ruta de Seguridad.
- Tipos avanzados de TypeScript (genéricos complejos, utilidades de tipos): ruta de TypeScript.
- Tests end-to-end con Playwright en detalle: ruta de Testing. Contenedores y CI/CD: rutas de Docker y GitHub Actions.
