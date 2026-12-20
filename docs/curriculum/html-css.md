# HTML y CSS desde cero

**Para quién:** personas que nunca escribieron una página web, o que copiaron HTML y CSS sin entender por qué funcionaba.  
**Al terminar vas a poder:** escribir páginas con HTML semántico que funcionen con teclado y lector de pantalla; construir formularios accesibles con validación nativa; armar layouts responsive con Flexbox, Grid y container queries sin pelear con la cascada; crear un sistema de estilos con variables, modo oscuro y animaciones que respetan al usuario; revisar rendimiento, SEO, calidad y seguridad antes de publicar.  
**Antes conviene:** nada. Saber usar un editor de código y un navegador alcanza.  
**Duración estimada:** 3 horas (182 minutos).

## Temario

### Primeros pasos con HTML
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `html-css-que-es-html` Qué es HTML (y qué hace CSS) | Al terminar vas a poder explicar qué hacen HTML, CSS y el navegador, y leer una etiqueta con sus atributos. | 6 | — |
| 2 | `html-css-el-documento-html-minimo` El documento HTML mínimo | Al terminar vas a poder escribir desde cero el esqueleto de una página y explicar para qué sirve cada línea del `head`. | 6 | — |
| 3 | `html-css-landmarks-y-encabezados` Estructura con significado: regiones y encabezados | Al terminar vas a poder dividir una página en regiones semánticas y ordenar sus encabezados sin saltar niveles. | 7 | — |
| 4 | `html-css-enlaces-botones-y-controles-nativos` Enlaces, botones y controles nativos | Al terminar vas a poder elegir entre enlace y botón, y usar `details`, `dialog` y `popover` en lugar de reinventarlos con `div`. | 8 | `html-css-estructura-semantica` |
| 5 | `html-css-imagenes-y-texto-alternativo` Imágenes y texto alternativo | Al terminar vas a poder escribir el `alt` correcto para una imagen informativa, una decorativa y una que es enlace. | 6 | — |

### Formularios y accesibilidad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `html-css-formularios-etiquetas-y-tipos` Formularios: etiquetas y tipos de campo | Al terminar vas a poder crear campos con su etiqueta, el `type` correcto y `autocomplete` para que el navegador los complete. | 7 | — |
| 7 | `html-css-formularios-grupos-y-validacion` Formularios: grupos y validación | Al terminar vas a poder agrupar opciones con `fieldset`, validar con atributos nativos y mostrar errores claros sin olvidar el servidor. | 8 | `html-css-formulario-accesible` |
| 8 | `html-css-accesibilidad-teclado-foco-y-contraste` Accesibilidad: teclado, foco, contraste y ARIA | Al terminar vas a poder revisar una página con el teclado, detectar problemas de foco y contraste, y decidir cuándo ARIA ayuda y cuándo estorba. | 8 | — |

### CSS: cómo decide el navegador
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `html-css-tu-primera-hoja-de-estilos` Tu primera hoja de estilos | Al terminar vas a poder conectar un archivo CSS, escribir reglas con selectores de etiqueta y de clase, y aprovechar la herencia. | 7 | — |
| 10 | `html-css-cascada-y-especificidad` La cascada y la especificidad | Al terminar vas a poder predecir qué regla gana cuando dos chocan y ordenar tu CSS con `@layer` sin recurrir a `!important`. | 8 | — |
| 11 | `html-css-modelo-de-caja` El modelo de caja | Al terminar vas a poder calcular cuánto mide una caja, aplicar `box-sizing: border-box` y depurar espacios con las DevTools. | 7 | — |

### Layouts con Flexbox y Grid
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `html-css-flexbox-ejes-y-alineacion` Flexbox: ejes y alineación | Al terminar vas a poder alinear elementos en fila o columna con `justify-content`, `align-items` y `gap`. | 7 | — |
| 13 | `html-css-flexbox-repartir-el-espacio` Flexbox: repartir el espacio | Al terminar vas a poder decidir cuánto crece o encoge cada elemento con `flex` y arreglar el desborde típico con `min-width: 0`. | 7 | — |
| 14 | `html-css-grid-filas-y-columnas` Grid: filas y columnas | Al terminar vas a poder crear una cuadrícula con `fr`, `repeat()` y `minmax()`, incluida una galería que se adapta sin media queries. | 8 | — |
| 15 | `html-css-grid-areas-y-cuando-usarlo` Grid: áreas con nombre y cuándo elegirlo | Al terminar vas a poder dibujar el esqueleto de una página con `grid-template-areas`, alinear tarjetas con subgrid y elegir entre Grid y Flexbox. | 8 | — |

### Todas las pantallas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `html-css-responsive-mobile-first` Responsive: mobile first y unidades relativas | Al terminar vas a poder escribir estilos para móvil primero, agregar media queries en `rem` y usar `clamp()` para textos fluidos. | 9 | `html-css-layout-flexbox-y-grid` |
| 17 | `html-css-imagenes-responsive` Imágenes que se adaptan y no hacen saltar la página | Al terminar vas a poder servir la imagen del tamaño justo con `srcset` y `sizes`, reservar su espacio y decidir cuáles cargar en diferido. | 8 | `html-css-galeria-accesible-y-rapida` |
| 18 | `html-css-container-queries-y-has` Container queries y `:has()` | Al terminar vas a poder hacer que un componente cambie según el espacio de su contenedor y estilizar un elemento según lo que contiene. | 8 | — |

### Diseño a escala
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `html-css-custom-properties-y-temas` Variables CSS, tokens y modo oscuro | Al terminar vas a poder definir tokens de diseño con custom properties y armar un modo oscuro cambiando solo unas pocas variables. | 8 | — |
| 20 | `html-css-organizar-el-css` Organizar el CSS de un proyecto | Al terminar vas a poder ordenar el CSS de un proyecto en capas, anidar con moderación y adoptar funciones nuevas con `@supports`. | 7 | — |
| 21 | `html-css-transiciones-y-animaciones` Transiciones y animaciones | Al terminar vas a poder animar con `transition` y `@keyframes` sin trabar la página y respetando a quien pide menos movimiento. | 8 | `html-css-tokens-tema-y-movimiento` |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 22 | `html-css-rendimiento-core-web-vitals` Rendimiento: las Core Web Vitals | Al terminar vas a poder explicar LCP, INP y CLS y corregir las causas de HTML y CSS que más las empeoran. | 9 | — |
| 23 | `html-css-seo-y-metadatos` SEO técnico y metadatos | Al terminar vas a poder escribir los metadatos de una página, agregar datos estructurados y controlar qué indexan los buscadores. | 8 | — |
| 24 | `html-css-antes-de-publicar-calidad-y-seguridad` Antes de publicar: pruebas, seguridad y errores comunes | Al terminar vas a poder pasar una lista de control de calidad, accesibilidad y seguridad antes de cada despliegue de un sitio. | 9 | — |

## Ruta rápida
Si ya escribes HTML y CSS básicos pero a veces «no sabes por qué no se aplica un estilo», empieza en `html-css-cascada-y-especificidad`: desde ahí se construye todo lo de layouts, responsive y producción. Igual conviene repasar la lección 8 (accesibilidad), que suele ser el punto débil de quien aprendió sola o solo.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `html-css-html-semantico-y-estructura` | `html-css-landmarks-y-encabezados` (más 1, 2 y 4) |
| `html-css-accesibilidad-web-wcag` | `html-css-accesibilidad-teclado-foco-y-contraste` (más 5) |
| `html-css-formularios-accesibles-y-validacion` | `html-css-formularios-grupos-y-validacion` (más 6) |
| `html-css-cascada-especificidad-y-modelo-de-caja` | `html-css-cascada-y-especificidad` (más 9 y 11) |
| `html-css-flexbox-layouts-en-una-dimension` | `html-css-flexbox-ejes-y-alineacion` (más 13) |
| `html-css-css-grid-layouts-bidimensionales` | `html-css-grid-filas-y-columnas` (más 15) |
| `html-css-diseno-responsive-y-mobile-first` | `html-css-responsive-mobile-first` (más 17) |
| `html-css-custom-properties-y-arquitectura-css` | `html-css-custom-properties-y-temas` (más 20) |
| `html-css-container-queries-has-y-css-moderno` | `html-css-container-queries-y-has` (popover en 4, color moderno en 19, `@supports` en 20) |
| `html-css-animaciones-transiciones-y-movimiento-reducido` | `html-css-transiciones-y-animaciones` |
| `html-css-rendimiento-web-y-core-web-vitals` | `html-css-rendimiento-core-web-vitals` |
| `html-css-seo-tecnico-metadatos-y-calidad` | `html-css-seo-y-metadatos` (control de calidad en 24) |

## Fuera de alcance
- **JavaScript** y la manipulación del DOM: se ven en la ruta de JavaScript. Acá solo se menciona donde HTML o CSS lo reemplazan.
- **Frameworks de CSS** como Tailwind: tienen su propia ruta; esta da la base que esos frameworks usan por dentro.
- **Preprocesadores** (Sass, Less): el CSS actual ya trae variables y anidamiento; quedan fuera para no sumar herramientas.
- **Anchor positioning** y **animaciones ligadas al scroll**: se nombran pero no se enseñan en detalle, porque su soporte entre navegadores todavía no es parejo; conviene consultar Baseline antes de usarlas.
- **Tablas de datos complejas, SVG avanzado y correo HTML**: son nichos con reglas propias.
