# Vue desde cero

**Para quién:** personas que saben lo básico de JavaScript (variables, funciones, arrays, objetos, `fetch` y `async/await`) y algo de HTML, pero nunca usaron Vue ni otro framework de interfaces. Cada idea de Vue se explica desde el principio; el código usa `<script setup>` con TypeScript liviano y cada anotación de tipos se explica la primera vez que aparece.  
**Al terminar vas a poder:** crear un proyecto Vue con Vite y dividir una pantalla en componentes `.vue` con plantillas, directivas y estado reactivo; elegir entre `ref`, `computed` y `watch` para cada dato y escribir formularios con validación; diseñar componentes reutilizables con props, eventos, `v-model`, slots, composables y `provide/inject`; armar una app de varias pantallas con Vue Router y Pinia; testear, optimizar, proteger y desplegar una app Vue (o Nuxt) como en un equipo real.  
**Antes conviene:** JavaScript desde cero (al menos hasta async/await) y HTML y CSS. Después de esta ruta siguen bien TypeScript y Testing.  
**Duración estimada:** 3 horas y 8 minutos (188 minutos).

Versiones de referencia (fines de 2026): Vue 3.5 con Composition API y `<script setup>`, Vite, Vue Router, Pinia, Vitest, Vue Test Utils y Nuxt 4. Las lecciones evitan atarse a números de versión salvo donde una función nació en una versión concreta (por ejemplo, la desestructuración reactiva de props de Vue 3.5).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `vue-que-es-vue` Qué es Vue y qué problema resuelve | Al terminar vas a poder explicar qué problema resuelve Vue y en qué se diferencia de actualizar la página a mano con JavaScript. | 6 | — |
| 2 | `vue-tu-primer-proyecto` Tu primer proyecto con Vite | Al terminar vas a poder crear un proyecto Vue con `create-vue`, levantarlo en tu computadora y explicar qué hace cada archivo principal. | 7 | — |
| 3 | `vue-componentes-sfc` Componentes de archivo único (.vue) | Al terminar vas a poder leer y escribir un componente `.vue` con `<script setup>`, plantilla y estilos con alcance. | 7 | — |
| 4 | `vue-plantillas-datos-atributos-y-eventos` Plantillas: datos, atributos y eventos | Al terminar vas a poder mostrar datos con `{{ }}`, enlazar atributos con `:` y responder a eventos con `@` y sus modificadores. | 8 | — |
| 5 | `vue-v-if-v-show-y-v-for` Mostrar, ocultar y repetir: v-if, v-show y v-for | Al terminar vas a poder elegir entre `v-if` y `v-show` y renderizar listas con una `:key` correcta. | 8 | — |

### Datos que reaccionan
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `vue-ref-y-reactive` Estado reactivo: ref y reactive | Al terminar vas a poder guardar estado con `ref` y `reactive`, evitar perder la reactividad al desestructurar y explicar por qué el DOM se actualiza después. | 8 | — |
| 7 | `vue-computed` Valores derivados con computed | Al terminar vas a poder calcular datos a partir del estado con `computed` y explicar por qué es mejor que copiar valores a mano. | 7 | — |
| 8 | `vue-watch-y-watcheffect` Efectos secundarios: watch y watchEffect | Al terminar vas a poder reaccionar a cambios con `watch` o `watchEffect`, cancelar peticiones viejas y decidir cuándo no necesitas un watcher. | 8 | — |
| 9 | `vue-formularios-con-v-model` Formularios con v-model y validación | Al terminar vas a poder conectar campos con `v-model`, validar con un `computed` y evitar envíos dobles con mensajes de error accesibles. | 8 | — |

### Componentes que se hablan
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `vue-props` Props: pasar datos al hijo | Al terminar vas a poder declarar props tipadas con valores por defecto y explicar por qué el hijo no debe modificarlas. | 8 | — |
| 11 | `vue-emits-y-define-model` Eventos propios y v-model en tus componentes | Al terminar vas a poder avisar al padre con `defineEmits` y crear un control propio compatible con `v-model` usando `defineModel`. | 8 | — |
| 12 | `vue-slots-y-atributos` Slots y atributos heredados | Al terminar vas a poder dejar huecos que el padre rellena con slots (también con alcance) y controlar a dónde van los atributos que no son props. | 8 | `vue-resolver-props` |
| 13 | `vue-ciclo-de-vida-y-refs-de-plantilla` Ciclo de vida y acceso al DOM | Al terminar vas a poder ejecutar código al montar y desmontar un componente, limpiar lo que dejaste y acceder a un elemento con `useTemplateRef`. | 7 | — |
| 14 | `vue-composables` Composables: lógica reutilizable | Al terminar vas a poder extraer lógica con estado a una función `useX` que acepte refs o getters y devuelva refs. | 8 | `vue-composable-paginacion` |
| 15 | `vue-provide-inject` provide e inject: datos para todo un subárbol | Al terminar vas a poder compartir datos con muchos descendientes sin prop drilling, con una clave tipada y estado de solo lectura. | 7 | — |

### Apps con varias pantallas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `vue-router-rutas` Vue Router: rutas y parámetros | Al terminar vas a poder definir rutas con parámetros, anidadas y con carga diferida, y explicar cómo elige Vue Router la ruta ganadora. | 9 | `vue-matching-de-rutas` |
| 17 | `vue-router-guards-y-navegacion` Navegar y proteger rutas | Al terminar vas a poder navegar por nombre, guardar filtros en la URL y proteger rutas con `beforeEach` y `meta`, sabiendo que la seguridad real está en la API. | 8 | — |
| 18 | `vue-pinia-estado-global` Pinia: estado global | Al terminar vas a poder crear un store de Pinia con estado, getters y acciones, usarlo sin perder reactividad y decidir qué estado merece ser global. | 9 | `vue-store-estilo-pinia` |
| 19 | `vue-transiciones` Transiciones y animaciones | Al terminar vas a poder animar la entrada, salida y reordenamiento de elementos con `<Transition>` y `<TransitionGroup>` respetando a quien prefiere menos movimiento. | 6 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `vue-rendimiento` Rendimiento: cómo decide Vue qué actualizar | Al terminar vas a poder explicar cómo rastrea Vue las dependencias y elegir la técnica que arregla una pantalla lenta después de medirla. | 9 | `vue-mini-reactividad` |
| 21 | `vue-nuxt-ssr-y-hidratacion` Nuxt, SSR e hidratación | Al terminar vas a poder decidir si un proyecto necesita Nuxt, cargar datos con `useFetch` sin duplicar peticiones y evitar errores de hidratación. | 9 | — |
| 22 | `vue-testing-con-vitest-y-vue-test-utils` Testing con Vitest y Vue Test Utils | Al terminar vas a poder escribir tests de componentes, stores y composables con Vitest y Vue Test Utils, simulando la red sin tocarla. | 9 | — |
| 23 | `vue-seguridad-xss-y-secretos` Seguridad: XSS, v-html y secretos | Al terminar vas a poder mostrar contenido de usuarios sin abrir un XSS, validar URLs dinámicas y mantener los secretos fuera del bundle. | 8 | — |
| 24 | `vue-build-despliegue-y-errores-comunes` Build, despliegue y errores comunes | Al terminar vas a poder generar el build, desplegar una SPA sin 404 al recargar, configurar variables de entorno y revisar los errores más comunes. | 8 | — |

## Ruta rápida
Si ya hiciste componentes `.vue` con plantillas, `ref`, `computed` y `v-model`, empieza en `vue-props`: desde ahí la ruta cubre el contrato entre componentes (props, eventos, `defineModel`, slots), composables, `provide/inject`, Vue Router, Pinia y todo lo de producción.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `vue-modelo-mental-vite-y-componentes-sfc` | `vue-componentes-sfc` (modelo mental en `vue-que-es-vue`, Vite y `createApp` en `vue-tu-primer-proyecto`, qué pasa en el build en `vue-build-despliegue-y-errores-comunes`) |
| `vue-plantillas-directivas-y-eventos` | `vue-plantillas-datos-atributos-y-eventos` (condicionales y listas en `vue-v-if-v-show-y-v-for`, `v-model` en `vue-formularios-con-v-model`) |
| `vue-reactividad-ref-reactive-computed-y-watch` | `vue-ref-y-reactive` (`computed` en `vue-computed`, watchers en `vue-watch-y-watcheffect`, `shallowRef` en `vue-rendimiento`) |
| `vue-props-emits-slots-y-define-model` | `vue-props` (eventos y `defineModel` en `vue-emits-y-define-model`, slots y fallthrough en `vue-slots-y-atributos`) |
| `vue-composables-provide-inject-y-ciclo-de-vida` | `vue-composables` (ciclo de vida, `useTemplateRef` y `useId` en `vue-ciclo-de-vida-y-refs-de-plantilla`, `provide/inject` en `vue-provide-inject`) |
| `vue-router-rutas-guards-y-carga-diferida` | `vue-router-rutas` (guards, `meta`, query e historial en `vue-router-guards-y-navegacion`) |
| `vue-pinia-stores-getters-y-acciones` | `vue-pinia-estado-global` (instancia por petición en SSR en `vue-nuxt-ssr-y-hidratacion`) |
| `vue-formularios-v-model-y-transiciones` | `vue-formularios-con-v-model` (transiciones en `vue-transiciones`) |
| `vue-rendimiento-y-reactividad-por-dentro` | `vue-rendimiento` |
| `vue-nuxt-ssr-y-hidratacion` | Mismo slug, reescrita en formato guiado |
| `vue-testing-con-vitest-y-vue-test-utils` | Mismo slug, reescrita en formato guiado |
| `vue-seguridad-xss-v-html-y-despliegue` | `vue-seguridad-xss-y-secretos` (build y despliegue en `vue-build-despliegue-y-errores-comunes`) |

## Fuera de alcance
- **Options API** a fondo: se presenta para que puedas leer código viejo, pero toda la ruta usa Composition API con `<script setup>`, la forma recomendada para proyectos nuevos.
- **Vapor Mode** (Vue 3.6, todavía en versión candidata a fines de 2026): no cambia cómo escribes componentes con `<script setup>`; cuando sea estable alcanza con leer sus notas de versión.
- **Funciones de render y JSX**, directivas personalizadas y plugins propios: casos poco frecuentes en el día a día de un equipo.
- **Librerías de componentes** (Vuetify, PrimeVue, Nuxt UI) y de formularios (VeeValidate, FormKit): se mencionan, pero cada una tiene su propia documentación.
- **Nuxt en profundidad** (módulos, Nitro, despliegue edge): la ruta cubre lo necesario para decidir y empezar. El diseño de APIs está en HTTP y diseño de APIs.
- **TypeScript avanzado** (genéricos en componentes, tipos utilitarios): ver la ruta de TypeScript.
- **Tests de punta a punta** con Playwright: se nombran; el detalle está en la ruta de Testing.
