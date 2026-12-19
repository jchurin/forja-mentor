# Tailwind CSS desde cero

**Para quién:** personas que ya escriben HTML y algo de CSS, pero nunca usaron Tailwind (o lo usaron copiando clases sin entenderlas), y quienes vienen de la v3 y necesitan ponerse al día con la v4.  
**Al terminar vas a poder:** maquetar pantallas completas y responsive con utilidades, flexbox, grid y container queries; construir componentes interactivos y accesibles (botones, formularios, menús) sin JavaScript de estilos; definir el diseño de tu marca con `@theme`, modo oscuro y tokens semánticos; crear componentes con variantes y un sistema de diseño que un equipo pueda mantener; publicar sin clases que «desaparecen», con pruebas visuales y de accesibilidad.  
**Antes conviene:** la ruta de HTML y CSS de Forja (al menos modelo de caja, flexbox y grid). Para las lecciones de componentes ayuda saber algo de React o TypeScript.  
**Duración estimada:** 3 horas (182 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `tailwind-por-que-utilidades` Por qué Tailwind: estilos con clases pequeñas | Al terminar vas a poder explicar qué es el enfoque de utilidades de Tailwind y en qué se diferencia de escribir tu propio CSS con clases como `.tarjeta`. | 6 | — |
| 2 | `tailwind-instalacion-con-vite` Instalar Tailwind v4 en tu proyecto | Al terminar vas a poder instalar Tailwind v4 en un proyecto con Vite y explicar cómo pasa de tus clases a un archivo CSS. | 7 | — |
| 3 | `tailwind-espaciado-y-tamanos` Espaciado y tamaños: la escala de Tailwind | Al terminar vas a poder aplicar relleno, márgenes, separación y tamaños con la escala de Tailwind y calcular cuánto mide cada valor. | 7 | — |
| 4 | `tailwind-tipografia` Tipografía: tamaños, pesos y textos que se leen bien | Al terminar vas a poder dar jerarquía a los textos de una página con las utilidades de tamaño, peso, altura de línea y recorte de Tailwind. | 7 | — |
| 5 | `tailwind-color-y-opacidad` Color: la paleta y la transparencia | Al terminar vas a poder aplicar colores de la paleta a fondos, textos y bordes, usar transparencias y elegir combinaciones con buen contraste. | 6 | — |
| 6 | `tailwind-valores-arbitrarios` Valores arbitrarios: la salida de emergencia | Al terminar vas a poder escribir valores arbitrarios y variables CSS en clases de Tailwind y decidir cuándo usarlos y cuándo no. | 5 | — |

### Ordenar la pantalla
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 7 | `tailwind-flexbox` Flexbox: alinear en una fila o una columna | Al terminar vas a poder alinear y repartir elementos en una fila o columna con `flex`, `justify-*`, `items-*`, `gap-*` y `flex-1`. | 8 | — |
| 8 | `tailwind-grid` Grid: filas y columnas que cuadran | Al terminar vas a poder construir rejillas con `grid`, `grid-cols-*` y `col-span-*`, y elegir entre grid y flexbox según el caso. | 8 | — |
| 9 | `tailwind-posicion-y-capas` Posicionar: insignias, barras fijas y capas | Al terminar vas a poder ubicar insignias, barras fijas y capas superpuestas con `relative`, `absolute`, `sticky`, `fixed` y `z-*`. | 7 | — |

### Todas las pantallas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `tailwind-responsive-mobile-first` Responsive: primero el celular | Al terminar vas a poder adaptar un diseño a celular, tablet y escritorio con los prefijos responsive de Tailwind, empezando por la pantalla más chica. | 8 | `tailwind-grid-responsive` |
| 11 | `tailwind-container-queries` Container queries: componentes que miran su espacio | Al terminar vas a poder decidir cuándo usar container queries en lugar de breakpoints y aplicarlas con `@container` y variantes como `@md:`. | 7 | — |

### Interfaces que reaccionan
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `tailwind-hover-focus-y-estados` Estados: hover, foco y deshabilitado | Al terminar vas a poder estilizar los estados de un botón (hover, foco con teclado, presionado y deshabilitado) con variantes de Tailwind. | 8 | `tailwind-boton-accesible` |
| 13 | `tailwind-formularios-y-peer` Formularios: errores visibles con user-invalid y peer | Al terminar vas a poder mostrar el estado de validación de un campo y su mensaje de error con `user-invalid:` y `peer-*` sin JavaScript. | 8 | `tailwind-campo-con-validacion` |
| 14 | `tailwind-group-has-y-aria` group, has y aria: el estado de otros elementos | Al terminar vas a poder estilizar un elemento según el estado de su padre, de sus hijos o de sus atributos ARIA y data con `group`, `has-*`, `aria-*` y `data-*`. | 8 | — |

### Tu propio diseño
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `tailwind-tokens-con-theme` Tu propio diseño con @theme | Al terminar vas a poder agregar colores, fuentes, breakpoints y otros tokens de tu marca con `@theme`, y decidir si extender o reemplazar los de Tailwind. | 8 | — |
| 16 | `tailwind-modo-oscuro` Modo oscuro con dark: | Al terminar vas a poder agregar modo oscuro a un componente con la variante `dark:` y elegir pares de colores que se lean bien en ambos modos. | 7 | `tailwind-tarjeta-modo-oscuro` |
| 17 | `tailwind-temas-y-tokens-semanticos` Selector de tema y colores con significado | Al terminar vas a poder crear un selector de tema manual con `@custom-variant` y definir colores semánticos con `@theme inline` que cambian solos entre claro y oscuro. | 9 | — |
| 18 | `tailwind-utilidades-y-variantes-propias` Crea tus propias utilidades y variantes | Al terminar vas a poder crear utilidades con `@utility` y variantes con `@custom-variant`, y decidir cuándo conviene cada una frente a un valor arbitrario o un componente. | 7 | — |
| 19 | `tailwind-apply-capas-y-plugins` @apply, capas y plugins: Tailwind junto a CSS propio | Al terminar vas a poder decidir cuándo usar `@apply`, estilizar contenido de un CMS y ordenar tu CSS propio en capas para que no pise a las utilidades. | 8 | — |

### Trabajo en equipo
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `tailwind-componentes-con-variantes` Componentes con variantes y sin conflictos de clases | Al terminar vas a poder crear un componente de botón con variantes tipadas y que acepte clases externas sin conflictos, usando `cn()` y `cva`. | 9 | — |
| 21 | `tailwind-sistema-de-diseno` Un sistema de diseño que el equipo pueda cuidar | Al terminar vas a poder organizar los tokens y componentes de un proyecto en capas y definir reglas de equipo para que el diseño se mantenga coherente. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 22 | `tailwind-accesibilidad-foco-y-contraste` Accesibilidad: foco, lectores de pantalla y contraste | Al terminar vas a poder revisar y corregir con utilidades de Tailwind los problemas de accesibilidad más comunes: foco, nombres de botones, contraste, tamaño táctil y movimiento. | 9 | `tailwind-navegacion-responsive-accesible` |
| 23 | `tailwind-clases-dinamicas-y-source` Clases dinámicas: por qué a veces «no existen» | Al terminar vas a poder escribir clases que dependen de datos sin que Tailwind deje de generarlas, y controlar qué archivos escanea con `@source`. | 8 | — |
| 24 | `tailwind-en-produccion` En producción: rendimiento, pruebas y tutoriales viejos | Al terminar vas a poder preparar un proyecto con Tailwind para producción: revisar rendimiento, depurar estilos que no se aplican, agregar pruebas visuales y evitar clases de la v3. | 9 | — |

## Ruta rápida
Quien ya maqueta con utilidades, breakpoints y variantes como `hover:` (aunque sea en la v3) puede empezar en la lección 15, `tailwind-tokens-con-theme`: desde ahí se cubre la configuración CSS-first, que es lo que más cambió en la v4, y luego temas, extensiones, componentes y producción. Si vienes de la v3, lee también la lección 24, con la tabla de clases que cambiaron de nombre.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `tailwind-filosofia-utility-first-e-instalacion` | `tailwind-por-que-utilidades` (filosofía y comparación) y `tailwind-instalacion-con-vite` (Vite, PostCSS, CLI, IntelliSense, Prettier) |
| `tailwind-espaciado-tipografia-y-color` | `tailwind-espaciado-y-tamanos`, `tailwind-tipografia`, `tailwind-color-y-opacidad` y `tailwind-valores-arbitrarios` |
| `tailwind-flexbox-y-grid` | `tailwind-flexbox` (incluye `min-w-0` y pie de página pegado abajo), `tailwind-grid` (plantillas, `auto-fill`, `mt-auto`) y `tailwind-posicion-y-capas` |
| `tailwind-diseno-responsive-y-container-queries` | `tailwind-responsive-mobile-first` (breakpoints, `max-*`, rangos) y `tailwind-container-queries`; los breakpoints propios están en `tailwind-tokens-con-theme` |
| `tailwind-variantes-de-estado` | `tailwind-hover-focus-y-estados`, `tailwind-formularios-y-peer` y `tailwind-group-has-y-aria` |
| `tailwind-modo-oscuro-y-temas` | `tailwind-modo-oscuro` y `tailwind-temas-y-tokens-semanticos` |
| `tailwind-configuracion-css-first-con-theme` | `tailwind-tokens-con-theme`; `@source` en `tailwind-clases-dinamicas-y-source`, `@plugin` en `tailwind-apply-capas-y-plugins` y migración desde v3 en `tailwind-en-produccion` |
| `tailwind-utilidades-personalizadas-y-apply` | `tailwind-utilidades-y-variantes-propias` y `tailwind-apply-capas-y-plugins`; `tailwind-merge` en `tailwind-componentes-con-variantes` |
| `tailwind-componentes-y-sistemas-de-diseno` | `tailwind-componentes-con-variantes` y `tailwind-sistema-de-diseno` |
| `tailwind-accesibilidad` | `tailwind-accesibilidad-foco-y-contraste` |
| `tailwind-rendimiento-y-buenas-practicas` | `tailwind-clases-dinamicas-y-source` (clases dinámicas, `@source`) y `tailwind-en-produccion` (rendimiento, cascada al depurar, pruebas) |

## Fuera de alcance
- **CSS en profundidad** (cascada, especificidad, modelo de caja, unidades): se da por sabido y se aprende en la ruta de HTML y CSS de Forja.
- **Librerías de componentes completas** (shadcn/ui, daisyUI, Flowbite): se mencionan las librerías sin estilos (Radix, React Aria, Headless UI) como base, pero no se enseña ninguna en detalle porque cambian rápido y cada equipo elige la suya.
- **Escribir plugins en JavaScript** con la API de plugins: en la v4 la mayoría de los casos se resuelven con `@utility` y `@custom-variant`, que sí se cubren.
- **Animaciones complejas** (librerías de animación, transiciones entre vistas): solo se ven transiciones cortas y `motion-safe:`/`motion-reduce:`; la base de animaciones en CSS está en la ruta de HTML y CSS.
- **Integración con un framework concreto** (Next.js, Vue, Angular) más allá de instalar y de `@reference`: se ve en las rutas de React, Next.js y Vue.
