# React desde cero

**Para quién:** personas que saben lo básico de JavaScript (variables, funciones, arrays, objetos y `fetch`) pero nunca usaron React, o lo copiaron de tutoriales sin entenderlo. Cada idea de React se explica desde el principio; el código usa TypeScript liviano, y cada anotación de tipos se explica la primera vez que aparece.  
**Al terminar vas a poder:** crear un proyecto React y dividir una pantalla en componentes con props, estado y listas bien identificadas; escribir formularios con validación y Actions de React 19; decidir cuándo un efecto es necesario y cuándo no, y extraer lógica a hooks propios; organizar el estado de una app que crece (reducer, contexto, caché de datos del servidor, Server Components); testear, hacer accesible, proteger y desplegar una app React como en un equipo real.  
**Antes conviene:** JavaScript desde cero (al menos hasta async/await). HTML y CSS ayuda. Después de esta ruta siguen bien TypeScript, Next.js y Testing.  
**Duración estimada:** 3 horas y 10 minutos (190 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `react-que-es-react` Qué es React y qué problema resuelve | Al terminar vas a poder explicar qué problema resuelve React y en qué se diferencia de actualizar la página a mano con JavaScript. | 7 | — |
| 2 | `react-tu-primer-proyecto` Tu primer proyecto con Vite | Al terminar vas a poder crear un proyecto React con Vite, recorrer sus archivos y decidir cuándo conviene un framework. | 7 | — |
| 3 | `react-jsx` JSX: describir la pantalla con JavaScript | Al terminar vas a poder escribir JSX correcto: insertar valores con llaves y convertir HTML a JSX sin errores. | 7 | — |
| 4 | `react-componentes-y-props` Componentes y props | Al terminar vas a poder dividir una pantalla en componentes reutilizables y pasarles datos con props y `children`. | 8 | — |
| 5 | `react-condicionales-y-listas` Mostrar u ocultar, y listas con key | Al terminar vas a poder mostrar contenido según una condición y renderizar listas con una `key` correcta. | 8 | — |

### Interactividad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `react-usestate-y-eventos` Estado y eventos: tu componente recuerda | Al terminar vas a poder responder a un clic con un manejador y guardar datos que cambian con `useState`. | 8 | — |
| 7 | `react-estado-inmutable` Objetos y arrays en el estado | Al terminar vas a poder agregar, modificar y quitar elementos del estado sin mutarlo. | 8 | — |
| 8 | `react-elevar-y-derivar-estado` Dónde vive el estado: elevarlo y derivarlo | Al terminar vas a poder decidir en qué componente vive cada dato y calcular en el render lo que no hace falta guardar. | 8 | `react-filtrar-tareas-estado-derivado` |
| 9 | `react-formularios-controlados` Formularios: inputs controlados y validación | Al terminar vas a poder escribir un formulario con inputs controlados, validación derivada y mensajes de error accesibles. | 8 | `react-validar-formulario-registro` |
| 10 | `react-formularios-con-actions` Enviar formularios con Actions | Al terminar vas a poder enviar un formulario con `useActionState` y mostrar el estado pendiente y los errores sin escribirlos a mano. | 8 | — |

### Cómo piensa React
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `react-como-renderiza` Cómo renderiza React: pureza y posición | Al terminar vas a poder explicar las fases de un render, escribir componentes puros y reiniciar estado con `key`. | 8 | `react-reconciliar-listas-por-key` |
| 12 | `react-useeffect-sincronizar` useEffect: sincronizar con el exterior | Al terminar vas a poder conectar un componente a algo externo con `useEffect`, declarar sus dependencias y limpiarlo. | 8 | — |
| 13 | `react-cuando-no-usar-un-efecto` Cuándo no necesitas un efecto | Al terminar vas a poder reemplazar efectos innecesarios por cálculos, manejadores o `key`, y pedir datos sin condiciones de carrera. | 8 | — |
| 14 | `react-hooks-personalizados` Reglas de los hooks y hooks propios | Al terminar vas a poder explicar las reglas de los hooks y extraer lógica repetida a un hook personalizado. | 8 | — |
| 15 | `react-refs-y-el-dom` Refs: recordar sin renderizar y tocar el DOM | Al terminar vas a poder usar una ref para enfocar un input o guardar un valor que no se muestra, y decidir entre ref y estado. | 8 | — |

### Apps que crecen
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `react-usereducer-estado-complejo` useReducer: estado con muchas reglas | Al terminar vas a poder modelar un estado con varias transiciones en un reducer puro y evitar estados imposibles. | 9 | `react-reducer-carrito-inmutable`, `react-hook-historial-deshacer-rehacer` |
| 17 | `react-context-datos-compartidos` Context y dónde vive cada estado | Al terminar vas a poder compartir datos con Context sin prop drilling y elegir dónde guardar cada tipo de estado. | 8 | — |
| 18 | `react-cargar-datos-con-suspense` Cargar datos: Suspense, use() y caché | Al terminar vas a poder cargar datos con una librería de caché o con `use()` y decidir dónde poner los límites de `Suspense`. | 8 | — |
| 19 | `react-server-components-y-server-functions` Server Components y Server Functions | Al terminar vas a poder decidir qué componente corre en el servidor y cuál en el navegador, y escribir una Server Function segura. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `react-rendimiento-medir-y-optimizar` Rendimiento: medir y optimizar | Al terminar vas a poder encontrar con el Profiler qué hace lenta una pantalla y elegir la técnica que la arregla. | 8 | — |
| 21 | `react-testing-de-componentes` Testing de componentes | Al terminar vas a poder escribir un test de componente con Vitest y Testing Library que pruebe lo que ve el usuario. | 8 | — |
| 22 | `react-accesibilidad` Accesibilidad en React | Al terminar vas a poder construir botones, formularios y diálogos que funcionen con teclado y lector de pantalla. | 7 | — |
| 23 | `react-seguridad-xss-y-secretos` Seguridad: XSS, URLs y secretos | Al terminar vas a poder mostrar contenido de usuarios sin abrir un XSS y mantener los secretos fuera del navegador. | 8 | — |
| 24 | `react-build-y-despliegue` Build, despliegue y errores comunes | Al terminar vas a poder generar el build, desplegarlo, configurar variables de entorno y revisar los errores más comunes. | 8 | — |

## Ruta rápida
Si ya hiciste componentes con props, `useState` y formularios simples, empieza en `react-como-renderiza`: desde ahí la ruta cubre lo que separa a quien usa React de quien lo entiende (render puro, efectos bien usados, hooks propios, refs, arquitectura de estado, Server Components y producción).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `react-componentes-props-y-jsx` | `react-componentes-y-props` (JSX en `react-jsx`, listas y `key` en `react-condicionales-y-listas`, cómo empezar en `react-tu-primer-proyecto`, pureza en `react-como-renderiza`) |
| `react-estado-y-eventos` | `react-usestate-y-eventos` (inmutabilidad y agrupación en `react-estado-inmutable`; dónde vive el estado en `react-elevar-y-derivar-estado`; estado y posición en `react-como-renderiza`) |
| `react-formularios-eventos-y-actions` | `react-formularios-controlados` (Actions, `useActionState` y `useFormStatus` en `react-formularios-con-actions`) |
| `react-efectos-cuando-no-usar-useeffect` | `react-cuando-no-usar-un-efecto` (para qué sirve un efecto y su limpieza en `react-useeffect-sincronizar`) |
| `react-reglas-de-hooks-y-hooks-personalizados` | `react-hooks-personalizados` (`useEffectEvent` en `react-useeffect-sincronizar`) |
| `react-usereducer-y-arquitectura-de-estado` | `react-usereducer-estado-complejo` (dónde vive cada tipo de estado en `react-context-datos-compartidos`) |
| `react-context-compartir-estado-sin-prop-drilling` | `react-context-datos-compartidos` |
| `react-refs-dom-y-valores-mutables` | `react-refs-y-el-dom` |
| `react-composicion-rendimiento-server-components` | `react-server-components-y-server-functions` (composición con `children` en `react-componentes-y-props`; rendimiento y React Compiler en `react-rendimiento-medir-y-optimizar`) |
| `react-suspense-use-y-server-actions` | `react-cargar-datos-con-suspense` (Server Functions y `useOptimistic` en `react-server-components-y-server-functions`) |
| `react-testing-library-y-vitest` | `react-testing-de-componentes` |
| `react-accesibilidad-y-seguridad-xss` | `react-seguridad-xss-y-secretos` (accesibilidad, foco y `dialog` en `react-accesibilidad`) |

## Fuera de alcance
- Enrutado, renderizado en servidor y despliegue de un framework en detalle (rutas, layouts, caché del framework): ruta de Next.js.
- Tipos avanzados (genéricos, utilidades de tipos): ruta de TypeScript. Acá solo se usan anotaciones simples.
- Estilos (CSS Modules, Tailwind, librerías de componentes): rutas de HTML y CSS y de Tailwind.
- Apps móviles con React: ruta de React Native.
- Librerías de estado global (Zustand, Redux Toolkit) y de formularios (React Hook Form, TanStack Form) más allá de cuándo conviene usarlas: se nombran, pero su API no se enseña.
- Tests end-to-end con Playwright en detalle: ruta de Testing.
