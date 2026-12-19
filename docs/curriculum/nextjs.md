# Next.js desde cero

**Para quién:** personas que ya escriben componentes de React (props, estado, formularios simples) y nunca usaron
Next.js, o que lo usaron por encima y quieren entender qué pasa en el servidor y qué en el navegador.  
**Al terminar vas a poder:**
- Crear una app con el App Router, organizar sus rutas con carpetas, layouts y rutas dinámicas.
- Decidir qué componente corre en el servidor y cuál en el navegador, y pasar datos entre ellos sin filtrar secretos.
- Cargar datos, cachearlos con `"use cache"` y revalidarlos después de un cambio con etiquetas.
- Escribir formularios con Server Actions, APIs con route handlers y protegerlos con sesiones y una capa de datos.
- Llevar la app a producción: SEO, imágenes, seguridad, tests y despliegue en Docker o en una plataforma.

**Antes conviene:** React desde cero (al menos hasta formularios) y TypeScript básico. Para la parte de producción
ayuda haber visto APIs y HTTP.  
**Duración estimada:** 24 lecciones, unos 176 minutos.

Versión de referencia: Next.js 16.x (App Router, Turbopack y Cache Components por defecto en proyectos nuevos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `nextjs-que-es-nextjs` Qué es Next.js y qué problema resuelve | Explicar qué agrega Next.js a React y cuándo conviene usarlo | 6 | — |
| 2 | `nextjs-tu-primer-proyecto` Tu primer proyecto | Crear un proyecto, reconocer sus archivos y usar los comandos dev, build y start | 7 | — |
| 3 | `nextjs-carpetas-son-rutas` Carpetas que se vuelven páginas | Crear páginas con carpetas y `page.tsx`, y enlazarlas con `Link` | 7 | — |
| 4 | `nextjs-layouts-y-grupos-de-rutas` Layouts y grupos de rutas | Compartir partes de la pantalla con layouts y separar secciones con grupos | 7 | — |
| 5 | `nextjs-rutas-dinamicas` Rutas dinámicas y parámetros de la URL | Leer `params` y `searchParams` sin confiar en ellos | 8 | `nextjs-coincidencia-de-rutas`, `nextjs-parsear-search-params` |

### Servidor y cliente
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `nextjs-server-components` Server Components | Escribir un componente que lee datos en el servidor y explicar qué llega al navegador | 7 | — |
| 7 | `nextjs-client-components` Client Components y `"use client"` | Ubicar la frontera `"use client"` en las hojas del árbol | 7 | — |
| 8 | `nextjs-pasar-datos-entre-servidor-y-cliente` Pasar datos del servidor al cliente | Pasar props serializables, componer con `children` y blindar módulos con `server-only` | 7 | — |

### Datos y caché
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `nextjs-cargar-datos-en-el-servidor` Cargar datos sin cascadas | Cargar datos en paralelo y deduplicar consultas con `cache` | 7 | — |
| 10 | `nextjs-streaming-y-suspense` Streaming con Suspense | Mostrar partes de la página mientras otras cargan con `loading.tsx` y `Suspense` | 7 | — |
| 11 | `nextjs-use-cache-y-cachelife` Cachear con `"use cache"` | Cachear una función y elegir su `cacheLife` sin mezclar datos de usuarios | 8 | — |
| 12 | `nextjs-prerenderizado-parcial` El shell estático y los huecos dinámicos | Leer el error de compilación del prerenderizado y decidir entre cachear o suspender | 8 | — |
| 13 | `nextjs-revalidar-con-etiquetas` Revalidar después de un cambio | Elegir entre `revalidateTag`, `updateTag`, `revalidatePath` y `refresh` | 7 | `nextjs-cache-con-tags` |

### Formularios y APIs
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `nextjs-server-actions` Server Actions | Escribir una acción que autentica, valida, guarda y revalida | 8 | — |
| 15 | `nextjs-estados-de-formulario` Estados de un formulario | Mostrar errores y "Guardando…" con `useActionState` y `useFormStatus` | 7 | — |
| 16 | `nextjs-route-handlers` Route handlers: tu propia API | Crear un endpoint con `route.ts` y recibir un webhook de forma segura | 7 | — |
| 17 | `nextjs-proxy` Proxy: la puerta de entrada | Redirigir y agregar cabeceras con `proxy.ts` sin usarlo como seguridad | 7 | — |

### Una app pulida
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `nextjs-errores-y-not-found` Errores y páginas 404 | Aislar fallos con `error.tsx` y responder 404 con `notFound()` | 6 | — |
| 19 | `nextjs-metadata-y-seo` Metadata y SEO | Generar título, descripción, Open Graph y sitemap por página | 8 | `nextjs-construir-metadata` |
| 20 | `nextjs-imagenes-y-fuentes` Imágenes y fuentes rápidas | Usar `next/image` y `next/font` sin saltos de diseño | 7 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `nextjs-autenticacion-y-sesiones` Sesiones y capa de datos | Guardar una sesión en una cookie segura y verificarla junto a los datos | 9 | `nextjs-redireccion-segura` |
| 22 | `nextjs-seguridad-secretos-y-csp` Secretos, cabeceras y CSP | Evitar filtrar secretos, configurar cabeceras y mantener la app parcheada | 8 | — |
| 23 | `nextjs-testing` Testing en Next.js | Repartir tests entre Vitest y Playwright según lo que pruebas | 7 | — |
| 24 | `nextjs-despliegue-y-produccion` Desplegar y operar | Desplegar con `standalone` y Docker, varias réplicas y observabilidad | 9 | — |

## Ruta rápida
Si ya hiciste páginas con el App Router y entiendes Server y Client Components, empieza en
`nextjs-cargar-datos-en-el-servidor`: desde ahí la ruta cubre el modelo de caché de Next.js 16, mutaciones,
seguridad y producción, que es donde están los cambios recientes y los errores caros.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `nextjs-app-router-estructura-y-convenciones` | `nextjs-carpetas-son-rutas` (más `nextjs-tu-primer-proyecto`) |
| `nextjs-layouts-paginas-y-rutas-dinamicas` | `nextjs-layouts-y-grupos-de-rutas` y `nextjs-rutas-dinamicas` |
| `nextjs-server-components-y-client-components` | `nextjs-server-components`, `nextjs-client-components`, `nextjs-pasar-datos-entre-servidor-y-cliente` |
| `nextjs-data-fetching-cache-y-revalidacion` | `nextjs-use-cache-y-cachelife` (más lecciones 9 y 13) |
| `nextjs-server-actions-y-formularios` | `nextjs-server-actions` y `nextjs-estados-de-formulario` |
| `nextjs-route-handlers-y-proxy` | `nextjs-route-handlers` y `nextjs-proxy` |
| `nextjs-metadata-seo-imagenes-y-fuentes` | `nextjs-metadata-y-seo` y `nextjs-imagenes-y-fuentes` |
| `nextjs-streaming-suspense-y-prerenderizado-parcial` | `nextjs-streaming-y-suspense`, `nextjs-prerenderizado-parcial`, `nextjs-errores-y-not-found` |
| `nextjs-patrones-de-autenticacion` | `nextjs-autenticacion-y-sesiones` |
| `nextjs-seguridad-en-produccion` | `nextjs-seguridad-secretos-y-csp` |
| `nextjs-despliegue-y-self-hosting` | `nextjs-despliegue-y-produccion` y `nextjs-testing` |

## Fuera de alcance
- **Pages Router** (`pages/`): sigue existiendo en proyectos viejos, pero los proyectos nuevos usan el App Router.
  Se menciona solo para reconocerlo.
- **Rutas paralelas e interceptadas** (`@modal`, `(.)foto`): se nombran en la lección de layouts; son un patrón
  avanzado de interfaz que conviene aprender cuando un proyecto lo necesite.
- **Internacionalización, MDX, multi-zonas y exportación estática en detalle**: temas de nicho; la exportación
  estática se menciona en despliegue.
- **React en sí** (estado, efectos, hooks): está en la ruta React desde cero.
- **Docker y CI/CD a fondo**: rutas Docker y GitHub Actions. Aquí solo el Dockerfile de una app Next.js.
- **Librerías de autenticación concretas** (Auth.js, Better Auth, Clerk): se mencionan como opción; la ruta enseña
  el patrón que todas usan por debajo.
