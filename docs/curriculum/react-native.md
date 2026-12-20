# React Native desde cero

**Para quién:** personas que ya saben lo básico de React (componentes, props, `useState` y `useEffect`) y de JavaScript con `async/await`, pero nunca hicieron una app móvil. Cada idea propia del móvil (vistas nativas, hilos, permisos, tiendas, deep links) se explica desde el principio; el código usa TypeScript liviano.  
**Al terminar vas a poder:** crear una app para iOS y Android con Expo y armar pantallas con componentes, estilos y listas rápidas; organizar la navegación con Expo Router (pilas, pestañas, modales y rutas protegidas); pedir datos, guardarlos en el teléfono y seguir funcionando sin conexión; usar la cámara, la ubicación y otras APIs pidiendo permisos bien; testear, asegurar, medir y publicar la app en las tiendas con actualizaciones OTA, como en un equipo real.  
**Antes conviene:** React desde cero (al menos hasta efectos y hooks propios). JavaScript desde cero y TypeScript ayudan.  
**Duración estimada:** 3 horas y 18 minutos (198 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `react-native-que-es-react-native` Qué es React Native y por qué existe | Al terminar vas a poder explicar qué es React Native, en qué se diferencia de una web y cuándo conviene usarlo. | 7 | — |
| 2 | `react-native-tu-primer-proyecto-con-expo` Tu primer proyecto con Expo | Al terminar vas a poder crear una app con Expo, verla en tu teléfono y elegir entre Expo Go y un development build. | 8 | — |
| 3 | `react-native-view-text-e-image` View, Text e Image: las piezas básicas | Al terminar vas a poder armar una pantalla con `View`, `Text`, `Image` y `ScrollView` sin los errores típicos de quien viene de la web. | 8 | — |
| 4 | `react-native-estilos-y-flexbox` Estilos y flexbox en el móvil | Al terminar vas a poder dar estilo a una pantalla con `StyleSheet`, combinar variantes con arrays y ubicar elementos con flexbox. | 8 | `react-native-aplanar-estilos` |
| 5 | `react-native-pressable-y-textinput` Tocar y escribir: Pressable y TextInput | Al terminar vas a poder crear botones con `Pressable` y formularios con `TextInput` cómodos de usar con el dedo y el teclado del teléfono. | 8 | — |

### Pantallas de verdad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `react-native-pantallas-que-se-adaptan` Pantallas que se adaptan a cada teléfono | Al terminar vas a poder respetar la zona segura, el teclado, el modo oscuro y el tamaño de letra del usuario. | 8 | — |
| 7 | `react-native-listas-con-flatlist` Listas largas con FlatList | Al terminar vas a poder mostrar una lista de miles de elementos con `FlatList` y explicar por qué no conviene `ScrollView`. | 8 | — |
| 8 | `react-native-listas-rapidas-y-flashlist` Listas rápidas: paginación y FlashList | Al terminar vas a poder hacer que una lista larga se desplace sin tirones, cargue más al llegar al final y decidir cuándo usar FlashList. | 9 | `react-native-rango-visible-lista` |

### Navegar entre pantallas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `react-native-navegacion-con-expo-router` Navegación con Expo Router | Al terminar vas a poder crear pantallas con archivos, navegar entre ellas con una pila y pasar parámetros correctamente. | 9 | `react-native-reducer-pila-navegacion` |
| 10 | `react-native-tabs-modales-y-rutas-protegidas` Pestañas, modales y rutas protegidas | Al terminar vas a poder organizar una app con pestañas, abrir modales y mostrar pantallas distintas según haya sesión o no. | 8 | — |

### Datos y dispositivo
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `react-native-datos-remotos-con-tanstack-query` Pedir datos al servidor con TanStack Query | Al terminar vas a poder cargar datos de una API con `useQuery`, mostrar carga y error, y actualizar la pantalla al instante tras un cambio. | 8 | — |
| 12 | `react-native-red-movil-y-ciclo-de-vida` Redes que fallan y apps que se duermen | Al terminar vas a poder preparar tu app para perder la conexión, volver de segundo plano y reintentar sin duplicar operaciones. | 8 | — |
| 13 | `react-native-guardar-datos-en-el-telefono` Guardar datos en el teléfono | Al terminar vas a poder elegir entre AsyncStorage, MMKV, SQLite, almacenamiento seguro y archivos según el tipo de dato. | 8 | — |
| 14 | `react-native-apps-offline-first` Apps que funcionan sin conexión | Al terminar vas a poder diseñar una cola de cambios pendientes, compactarla y sincronizarla sin duplicados ni pérdidas. | 9 | `react-native-compactar-cola-offline` |
| 15 | `react-native-permisos-y-apis-del-dispositivo` Permisos y APIs del dispositivo | Al terminar vas a poder pedir un permiso en el momento justo, manejar un «no» y escribir código distinto por plataforma solo cuando hace falta. | 9 | — |

### Por dentro y con fluidez
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `react-native-como-funciona-por-dentro` Cómo funciona por dentro: hilos y Nueva Arquitectura | Al terminar vas a poder explicar qué hacen el hilo de JavaScript y el de UI, y por qué bloquear uno congela la app. | 8 | — |
| 17 | `react-native-animaciones-con-reanimated` Animaciones con Reanimated | Al terminar vas a poder crear animaciones fluidas con shared values, transiciones y animaciones de entrada y salida. | 8 | — |
| 18 | `react-native-gestos-que-siguen-al-dedo` Gestos que siguen al dedo | Al terminar vas a poder crear una tarjeta que se arrastra con el dedo y avisar a React solo cuando el gesto termina. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `react-native-rendimiento-medir-y-optimizar` Rendimiento: medir antes de optimizar | Al terminar vas a poder encontrar si una app lenta sufre en el hilo de JS o en el de UI y aplicar el arreglo adecuado. | 9 | — |
| 20 | `react-native-testing-de-la-app` Testing: de la función al flujo completo | Al terminar vas a poder escribir un test de componente con React Native Testing Library y un flujo end-to-end con Maestro. | 9 | — |
| 21 | `react-native-seguridad-secretos-y-tokens` Seguridad: secretos, tokens e inicio de sesión | Al terminar vas a poder mantener los secretos fuera de la app, guardar tokens en almacenamiento seguro e iniciar sesión con OAuth y PKCE. | 8 | — |
| 22 | `react-native-deep-links-seguros` Deep links seguros | Al terminar vas a poder configurar deep links, elegir entre esquemas y Universal/App Links y validar cada enlace que llega. | 8 | `react-native-validar-deep-link` |
| 23 | `react-native-publicar-con-eas-y-ota` Publicar en las tiendas y actualizar por OTA | Al terminar vas a poder generar builds con EAS, publicarlos de forma escalonada y enviar actualizaciones OTA sin romper la app. | 9 | — |
| 24 | `react-native-errores-comunes-y-actualizaciones` Errores comunes y cómo mantener la app al día | Al terminar vas a poder reconocer los errores más frecuentes de un proyecto React Native y actualizar el SDK de Expo sin dolor. | 8 | — |

## Ruta rápida
Si ya hiciste pantallas con `View`, `Text`, estilos y `FlatList`, y navegaste con Expo Router, empieza en `react-native-datos-remotos-con-tanstack-query`: desde ahí la ruta cubre lo que distingue una app de juguete de una de producción (red móvil, offline, permisos, hilos, animaciones, testing, seguridad y publicación).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `react-native-arquitectura-nueva-jsi-fabric` | `react-native-como-funciona-por-dentro` |
| `react-native-expo-vs-bare-y-entorno` | `react-native-tu-primer-proyecto-con-expo` (config plugins en `react-native-permisos-y-apis-del-dispositivo`, CNG y actualizaciones en `react-native-errores-comunes-y-actualizaciones`, perfiles de `eas.json` en `react-native-publicar-con-eas-y-ota`) |
| `react-native-componentes-core-y-estilos-flexbox` | `react-native-estilos-y-flexbox` (primitivos en `react-native-view-text-e-image` y `react-native-pressable-y-textinput`, zonas seguras en `react-native-pantallas-que-se-adaptan`) |
| `react-native-listas-flatlist-rendimiento` | `react-native-listas-con-flatlist` (optimización y FlashList en `react-native-listas-rapidas-y-flashlist`) |
| `react-native-navegacion-expo-router` | `react-native-navegacion-con-expo-router` (tabs, modales y rutas protegidas en `react-native-tabs-modales-y-rutas-protegidas`) |
| `react-native-estado-y-datos-remotos` | `react-native-datos-remotos-con-tanstack-query` (conectividad y `AppState` en `react-native-red-movil-y-ciclo-de-vida`) |
| `react-native-apis-de-plataforma-y-permisos` | `react-native-permisos-y-apis-del-dispositivo` |
| `react-native-almacenamiento-offline` | `react-native-apps-offline-first` (opciones de almacenamiento en `react-native-guardar-datos-en-el-telefono`) |
| `react-native-animaciones-reanimated-y-gestos` | `react-native-animaciones-con-reanimated` (gestos en `react-native-gestos-que-siguen-al-dedo`) |
| `react-native-rendimiento-y-perfilado` | `react-native-rendimiento-medir-y-optimizar` |
| `react-native-testing-publicacion-y-ota` | `react-native-testing-de-la-app` (publicación y OTA en `react-native-publicar-con-eas-y-ota`) |
| `react-native-seguridad-almacenamiento-seguro-deep-links` | `react-native-seguridad-secretos-y-tokens` (deep links en `react-native-deep-links-seguros`) |

## Fuera de alcance
- **Escribir módulos nativos propios** en Swift o Kotlin (Expo Modules API, TurboModules a mano): se mencionan en `react-native-como-funciona-por-dentro`, pero la mayoría de los equipos los usa ya hechos. Para el lado nativo, ver las rutas de Swift y Kotlin.
- **React Native dentro de una app nativa existente** (brownfield) y proyectos sin framework: casos de equipos con mucha experiencia nativa; se nombran en la lección 2.
- **Fundamentos de React** (estado, efectos, contexto, reducers): están en la ruta de React y aquí se dan por sabidos.
- **El backend** que consume la app (APIs, autenticación del lado del servidor): rutas de HTTP y diseño de APIs, Node.js y Seguridad.
- **Sincronización con CRDTs** o motores de sync completos (PowerSync, ElectricSQL): se nombran en `react-native-apps-offline-first` como opción, sin implementarlos.
