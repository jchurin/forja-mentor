# Svelte y SvelteKit desde cero

**Para quién:** personas que saben lo básico de JavaScript (variables, funciones, arrays, objetos, `fetch` y `async/await`) y algo de HTML, pero nunca usaron Svelte ni otro framework de interfaces. Cada idea de Svelte se explica desde el principio; el código usa TypeScript liviano (`lang="ts"`) y cada anotación de tipos se explica la primera vez que aparece.  
**Al terminar vas a poder:** crear un proyecto SvelteKit con `sv` y dividir una pantalla en componentes `.svelte` con estado reactivo (`$state`, `$derived`, `$effect`); diseñar componentes reutilizables con props, callbacks, `bind:`, snippets, contexto y stores; armar una app de varias páginas con rutas de archivos, funciones `load`, manejo de errores y formularios que funcionan con y sin JavaScript; proteger, medir, testear y desplegar una app SvelteKit como en un equipo real, y leer código escrito en Svelte 4.  
**Antes conviene:** JavaScript desde cero (al menos hasta async/await) y HTML y CSS. Después de esta ruta siguen bien TypeScript, Testing y HTTP y diseño de APIs.  
**Duración estimada:** 3 horas y 4 minutos (184 minutos).

Versiones de referencia (fines de 2026): Svelte 5 con runes y SvelteKit 2, creados con la CLI `sv`, Vite, Vitest y Playwright. Las lecciones evitan atarse a números de versión salvo donde una función nació en una versión concreta (por ejemplo, `createContext`, de Svelte 5.40). Las funciones remotas y los componentes asíncronos (`await` en la plantilla) siguen marcados como experimentales: se nombran, pero la ruta enseña las APIs estables.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `svelte-que-es-svelte` Qué es Svelte y por qué es un compilador | Al terminar vas a poder explicar qué problema resuelve Svelte, en qué se diferencia de actualizar la página a mano y qué agrega SvelteKit. | 6 | — |
| 2 | `svelte-tu-primer-proyecto` Tu primer proyecto con sv | Al terminar vas a poder crear un proyecto SvelteKit con `npx sv create`, levantarlo y ubicar los archivos principales. | 7 | — |
| 3 | `svelte-anatomia-de-un-componente` Anatomía de un componente .svelte | Al terminar vas a poder escribir un componente con script, marcado con llaves, atributos dinámicos y estilos acotados, y usarlo dentro de otro. | 7 | — |
| 4 | `svelte-state-y-eventos` Estado con $state y eventos | Al terminar vas a poder declarar estado con `$state`, cambiarlo desde un `onclick` y explicar por qué la pantalla se actualiza sola. | 7 | — |
| 5 | `svelte-if-y-each` Mostrar, ocultar y repetir: {#if} y {#each} | Al terminar vas a poder mostrar contenido según una condición y renderizar listas con una clave correcta. | 7 | — |

### Datos que reaccionan
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `svelte-derived` Valores calculados con $derived | Al terminar vas a poder calcular datos a partir del estado con `$derived` y `$derived.by` en lugar de copiarlos a mano. | 7 | `svelte-resumen-carrito-derivado` |
| 7 | `svelte-effect` Efectos con $effect y cuándo no usarlos | Al terminar vas a poder sincronizar un componente con algo externo usando `$effect` con limpieza, y reconocer cuándo no hace falta un efecto. | 8 | — |
| 8 | `svelte-transiciones-y-animaciones` Transiciones y animaciones | Al terminar vas a poder animar la entrada, la salida y el reordenamiento de elementos respetando a quien prefiere menos movimiento. | 7 | — |

### Componentes que se hablan
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `svelte-props` Props: pasar datos al hijo | Al terminar vas a poder declarar props tipadas con `$props`, valores por defecto y reenvío de atributos. | 7 | — |
| 10 | `svelte-eventos-de-componentes` Avisar al padre: callbacks como props | Al terminar vas a poder hacer que un hijo avise al padre con una función recibida por props, sin mutar datos ajenos. | 7 | — |
| 11 | `svelte-bind-y-formularios` bind: y formularios | Al terminar vas a poder conectar campos de formulario con `bind:` y crear un componente propio compatible con `bind:` usando `$bindable`. | 8 | — |
| 12 | `svelte-snippets-y-children` Snippets y children: componentes con huecos | Al terminar vas a poder crear componentes que el padre rellena con `children` y snippets con parámetros. | 8 | — |
| 13 | `svelte-estado-compartido-y-contexto` Estado compartido: módulos .svelte.ts y contexto | Al terminar vas a poder compartir estado entre componentes lejanos con una clase en `.svelte.ts` o con contexto, y elegir cuál usar. | 8 | — |
| 14 | `svelte-stores` Stores: el contrato subscribe | Al terminar vas a poder leer y crear stores `writable`, `readable` y `derived`, y decidir cuándo convienen frente a las runes. | 8 | `svelte-implementar-writable-store`, `svelte-implementar-derived-store` |

### Apps con SvelteKit
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `svelte-sveltekit-rutas-y-layouts` Rutas con carpetas y layouts | Al terminar vas a poder crear páginas, rutas con parámetros, grupos y layouts compartidos, y predecir qué ruta atiende una URL. | 8 | `svelte-sveltekit-matching-de-rutas` |
| 16 | `svelte-sveltekit-load` Cargar datos con load | Al terminar vas a poder traer datos para una página con `load`, elegir entre `+page.ts` y `+page.server.ts` y mostrarlos con la prop `data`. | 8 | — |
| 17 | `svelte-sveltekit-esperas-y-errores` Esperas, streaming y errores | Al terminar vas a poder mostrar estados de carga con `{#await}`, transmitir datos lentos en streaming y responder con `error()` y `+error.svelte`. | 8 | — |
| 18 | `svelte-sveltekit-form-actions` Formularios con form actions | Al terminar vas a poder procesar un formulario en el servidor, validarlo, devolver errores con `fail` y redirigir con 303. | 9 | `svelte-validar-form-action-registro` |
| 19 | `svelte-sveltekit-use-enhance` Mejora progresiva con use:enhance | Al terminar vas a poder mejorar un formulario con `use:enhance` para enviarlo sin recargar y mostrar un estado de envío. | 7 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `svelte-sveltekit-hooks-y-sesiones` Hooks, sesiones y rutas protegidas | Al terminar vas a poder leer la sesión en `hooks.server.ts`, guardarla en `locals` y proteger páginas, actions y endpoints. | 8 | — |
| 21 | `svelte-seguridad-en-sveltekit` Seguridad: secretos, {@html} y CSP | Al terminar vas a poder mantener los secretos fuera del navegador, mostrar contenido de usuarios sin abrir un XSS y evitar fugas de datos en SSR. | 9 | — |
| 22 | `svelte-rendimiento-y-modos-de-renderizado` Rendimiento y modos de renderizado | Al terminar vas a poder elegir entre SSR, prerender y solo cliente por ruta y aplicar las técnicas que más aceleran una app Svelte, después de medir. | 8 | — |
| 23 | `svelte-testing` Testing con Vitest y Playwright | Al terminar vas a poder testear lógica con runes, componentes y flujos completos, y armar los chequeos de CI de un proyecto Svelte. | 9 | — |
| 24 | `svelte-despliegue-y-codigo-svelte-4` Despliegue, código Svelte 4 y errores comunes | Al terminar vas a poder desplegar con un adaptador explícito, leer y migrar código Svelte 4 y revisar los errores más comunes antes de publicar. | 8 | — |

## Ruta rápida
Si ya hiciste componentes Svelte con `$state`, `$derived`, `{#if}` y `{#each}`, empieza en `svelte-props`: desde ahí la ruta cubre el contrato entre componentes (props, callbacks, `$bindable`, snippets), estado compartido, stores, SvelteKit completo y todo lo de producción. Si vienes de Svelte 4, lee además `svelte-despliegue-y-codigo-svelte-4`, que tiene la tabla de equivalencias.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `svelte-modelo-mental-y-primer-componente` | `svelte-que-es-svelte` (proyecto con `sv` y `sv check` en `svelte-tu-primer-proyecto`, anatomía, `class`/`style:` y estilos acotados en `svelte-anatomia-de-un-componente`) |
| `svelte-runes-state-y-derived` | `svelte-state-y-eventos` (`$derived`, `$derived.by` e `$inspect` en `svelte-derived`, `$state.raw` en `svelte-rendimiento-y-modos-de-renderizado`, clases en `.svelte.ts` en `svelte-estado-compartido-y-contexto`) |
| `svelte-props-eventos-y-bindings` | `svelte-props` (callbacks en `svelte-eventos-de-componentes`, `bind:`, `$bindable` y `$props.id` en `svelte-bind-y-formularios`) |
| `svelte-bloques-de-control-y-snippets` | `svelte-if-y-each` (snippets en `svelte-snippets-y-children`, `{#await}` y `<svelte:boundary>` en `svelte-sveltekit-esperas-y-errores`, `{#key}` en `svelte-transiciones-y-animaciones`, `<svelte:head>` en `svelte-sveltekit-load`) |
| `svelte-efectos-y-ciclo-de-vida` | `svelte-effect` (incluye `onMount`, `untrack`, `<svelte:window>` y attachments) |
| `svelte-stores-contexto-y-estado-compartido` | `svelte-estado-compartido-y-contexto` (stores en `svelte-stores`, fugas entre peticiones en `svelte-seguridad-en-sveltekit`) |
| `svelte-sveltekit-rutas-y-carga-de-datos` | `svelte-sveltekit-rutas-y-layouts` (`load` en `svelte-sveltekit-load`, streaming y errores en `svelte-sveltekit-esperas-y-errores`) |
| `svelte-sveltekit-form-actions-y-mejora-progresiva` | `svelte-sveltekit-form-actions` (`use:enhance` en `svelte-sveltekit-use-enhance`) |
| `svelte-transiciones-animaciones-y-rendimiento` | `svelte-transiciones-y-animaciones` (rendimiento en `svelte-rendimiento-y-modos-de-renderizado`) |
| `svelte-sveltekit-ssr-seguridad-y-despliegue` | `svelte-seguridad-en-sveltekit` (hooks en `svelte-sveltekit-hooks-y-sesiones`, `ssr`/`csr`/`prerender` en `svelte-rendimiento-y-modos-de-renderizado`, adaptadores en `svelte-despliegue-y-codigo-svelte-4`) |
| `svelte-testing-y-buenas-practicas` | `svelte-testing` (migración a Svelte 5 en `svelte-despliegue-y-codigo-svelte-4`) |

## Fuera de alcance
- **Funciones remotas** (`query`, `form`, `command`) y **componentes asíncronos** con `await` en la plantilla: siguen siendo experimentales a fines de 2026. Se nombran en la lección de form actions; cuando sean estables alcanza con leer su documentación.
- **Librerías de componentes y formularios** (Bits UI, Melt UI, Superforms): se mencionan, pero cada una tiene su propia documentación.
- **Autenticación completa** (OAuth, hash de contraseñas, gestión de sesiones en base de datos): la ruta enseña dónde se engancha en SvelteKit; el resto está en la ruta de Seguridad.
- **Svelte Native, Capacitor o apps de escritorio** con Svelte: casos específicos fuera del día a día web.
- **TypeScript avanzado** (componentes genéricos complejos, tipos utilitarios): ver la ruta de TypeScript.
- **Tests de punta a punta en profundidad** con Playwright: se muestra cómo encajan en un proyecto Svelte; el detalle está en la ruta de Testing.
