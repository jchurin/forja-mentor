# TypeScript desde cero

**Para quién:** personas que escriben algo de JavaScript (variables, funciones, objetos, arrays) y nunca usaron TypeScript, o lo usan copiando tipos sin entenderlos. Cada idea del sistema de tipos se explica desde el principio.  
**Al terminar vas a poder:** crear y configurar un proyecto TypeScript estricto y chequearlo en CI; modelar los datos de una app con interfaces, uniones y uniones discriminadas sin estados imposibles; escribir código reutilizable con genéricos, utility types, módulos y archivos de declaración; leer los tipos avanzados de las librerías (mapeados, condicionales, template literals) y aplicar patrones como Result, branded types y máquinas de estado; validar datos externos en la frontera, probar tus tipos y migrar un proyecto JavaScript sin frenar al equipo.  
**Antes conviene:** JavaScript desde cero (al menos hasta funciones, objetos y arrays). Después siguen bien Node.js, React, NestJS y Testing.  
**Duración estimada:** 3 horas y 5 minutos (185 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `typescript-que-es-y-por-que` Qué es TypeScript y qué problema resuelve | Al terminar vas a poder explicar qué agrega TypeScript a JavaScript, qué errores detecta antes de ejecutar y cuáles no puede detectar. | 6 | — |
| 2 | `typescript-tu-primer-proyecto` Tu primer proyecto: ejecutar y chequear | Al terminar vas a poder crear un proyecto TypeScript, ejecutar un `.ts` con Node y correr el chequeo con `tsc --noEmit`. | 7 | — |
| 3 | `typescript-tipos-basicos-e-inferencia` Tipos básicos e inferencia | Al terminar vas a poder anotar los tipos básicos donde hacen falta y dejar que TypeScript deduzca el resto. | 7 | — |
| 4 | `typescript-funciones-tipadas` Funciones con tipos | Al terminar vas a poder escribir funciones con parámetros obligatorios, opcionales y por defecto, y aprovechar el tipado contextual de los callbacks. | 8 | — |

### Modelar datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `typescript-objetos-e-interfaces` Objetos e interfaces | Al terminar vas a poder describir los datos de una app con `interface` o `type`, con propiedades opcionales y de solo lectura. | 8 | — |
| 6 | `typescript-uniones-y-literales` Uniones y tipos literales | Al terminar vas a poder modelar valores con opciones cerradas y derivarlas de una lista con `as const`. | 7 | — |
| 7 | `typescript-narrowing` Narrowing: TypeScript sigue tus if | Al terminar vas a poder usar `typeof`, `in`, `instanceof` y retornos tempranos para trabajar con uniones y valores que pueden faltar. | 8 | — |
| 8 | `typescript-uniones-discriminadas` Uniones discriminadas | Al terminar vas a poder modelar estados con una unión discriminada y comprobar con `never` que tratas todos los casos. | 8 | `typescript-areas-union-discriminada` |
| 9 | `typescript-any-unknown-y-aserciones` any, unknown y las salidas de emergencia | Al terminar vas a poder elegir entre `any`, `unknown`, `as` y `satisfies`, y explicar por qué `unknown` es la opción segura. | 8 | — |

### Código reutilizable
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `typescript-genericos` Genéricos: tipos como parámetros | Al terminar vas a poder escribir funciones genéricas con restricciones y decidir cuándo un genérico conviene más que `any` o una unión. | 9 | — |
| 11 | `typescript-utility-types` Utility types | Al terminar vas a poder derivar tipos de alta, edición y resumen desde una sola definición con `Partial`, `Pick`, `Omit` y `Record`. | 7 | — |
| 12 | `typescript-clases` Clases con tipos | Al terminar vas a poder escribir una clase que proteja su estado y decidir entre clase y objeto plano. | 7 | — |
| 13 | `typescript-modulos-e-import-type` Módulos e imports de tipos | Al terminar vas a poder organizar código en módulos, usar `import type` y elegir entre `bundler` y `nodenext`. | 7 | — |
| 14 | `typescript-archivos-de-declaracion` Archivos de declaración (.d.ts) | Al terminar vas a poder conseguir o escribir los tipos de una librería, ampliar tipos de terceros y publicar los de tu paquete. | 8 | — |

### Tipos avanzados
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `typescript-tipos-mapeados` Tipos mapeados | Al terminar vas a poder leer y escribir tipos mapeados que transforman cada propiedad de otro tipo. | 8 | — |
| 16 | `typescript-tipos-condicionales` Tipos condicionales e infer | Al terminar vas a poder leer tipos condicionales con `infer` de las librerías y escribir uno que extraiga un tipo de otro. | 8 | — |
| 17 | `typescript-template-literal-types` Template literal types | Al terminar vas a poder armar uniones de textos y extraer los parámetros de una ruta con `infer`. | 8 | `typescript-get-set-por-ruta-inmutable` |
| 18 | `typescript-errores-como-valores-result` Errores como valores: el tipo Result | Al terminar vas a poder devolver errores esperables con `Result` para que quien llama tenga que tratarlos. | 7 | `typescript-parsear-entero-result` |
| 19 | `typescript-branded-types` Branded types | Al terminar vas a poder crear tipos marcados para ids y datos validados que no se puedan mezclar. | 7 | — |
| 20 | `typescript-maquinas-de-estado` Máquinas de estado tipadas | Al terminar vas a poder escribir una función de transición tipada sin mutar el estado anterior. | 8 | `typescript-maquina-estados-pedido` |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `typescript-tsconfig-estricto` Un tsconfig estricto para un equipo real | Al terminar vas a poder armar un `tsconfig.json` estricto (incluidos los cambios de TypeScript 7) y explicar qué protege cada opción. | 8 | — |
| 22 | `typescript-validacion-en-runtime` Validar datos externos con esquemas | Al terminar vas a poder validar datos externos con un esquema, derivar el tipo con `z.infer` y frenar mass assignment en el servidor. | 9 | `typescript-mini-validador-esquemas` |
| 23 | `typescript-testing-y-ci` Tests de tipos, CI y despliegue | Al terminar vas a poder agregar tests de tipos, correr `tsc` en CI, mantener el chequeo rápido y elegir cómo desplegar. | 9 | — |
| 24 | `typescript-migrar-desde-javascript` Migrar de JavaScript y errores comunes | Al terminar vas a poder planificar una migración incremental y reconocer los errores más comunes al adoptar TypeScript. | 8 | — |

## Ruta rápida
Si ya escribes TypeScript con interfaces, uniones y narrowing en el día a día, empieza en `typescript-genericos`: desde ahí la ruta cubre genéricos, módulos, declaraciones, tipos avanzados, patrones de diseño con tipos y todo lo de producción (tsconfig estricto, validación, tests de tipos, CI y migración).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `typescript-por-que-y-tipos-basicos` | `typescript-que-es-y-por-que` (ejecutar y `tsc --noEmit` en `typescript-tu-primer-proyecto`; `any`/`unknown`/`never` en `typescript-any-unknown-y-aserciones`) |
| `typescript-inferencia-funciones-y-literales` | `typescript-tipos-basicos-e-inferencia` (funciones en `typescript-funciones-tipadas`; `as const` en `typescript-uniones-y-literales`; sobrecargas reemplazadas por la guía «¿genérico, unión o nada?» de `typescript-genericos`) |
| `typescript-objetos-interfaces-y-clases` | `typescript-objetos-e-interfaces` (clases en `typescript-clases`) |
| `typescript-uniones-narrowing-tipos-discriminados` | `typescript-uniones-discriminadas` (más `typescript-uniones-y-literales`, `typescript-narrowing` y `satisfies` en `typescript-any-unknown-y-aserciones`) |
| `typescript-genericos-y-utility-types` | `typescript-genericos` (utility types en `typescript-utility-types`) |
| `typescript-modulos-y-archivos-de-declaracion` | `typescript-modulos-e-import-type` (`.d.ts`, augmentation y publicación en `typescript-archivos-de-declaracion`) |
| `typescript-tsconfig-y-modo-estricto` | `typescript-tsconfig-estricto` (chequeo en CI y rendimiento en `typescript-testing-y-ci`) |
| `typescript-tipos-mapeados-condicionales-y-template-literals` | `typescript-tipos-mapeados` (más `typescript-tipos-condicionales` y `typescript-template-literal-types`) |
| `typescript-patrones-avanzados-de-diseno-con-tipos` | `typescript-branded-types` (más `typescript-errores-como-valores-result` y `typescript-maquinas-de-estado`) |
| `typescript-apis-type-safe-y-validacion-en-runtime` | `typescript-validacion-en-runtime` |
| `typescript-migrar-javascript-y-testing-de-tipos` | `typescript-migrar-desde-javascript` (tests de tipos en `typescript-testing-y-ci`) |

## Fuera de alcance
- **Sobrecargas de funciones:** se reemplazan por uniones o genéricos, que cubren casi todos los casos con menos código; aparecen solo como lectura en código ajeno.
- **Varianza en detalle** (`in`/`out`, covarianza de arrays): queda como regla práctica («recibe `readonly T[]` si solo lees») en `typescript-genericos`.
- **Project references y monorepos a fondo**, `isolatedDeclarations` y `@arethetypeswrong/cli`: son temas de quien mantiene librerías o monorepos grandes. La ruta llega hasta publicar tipos con `declaration` y `exports` (`typescript-archivos-de-declaracion`) y separar el código viejo en un subproyecto con su propio `tsconfig` (`typescript-tsconfig-estricto`).
- **Contratos de extremo a extremo** (tRPC, clientes RPC de Hono, OpenAPI con generadores): pertenecen a las rutas de APIs y HTTP, Node.js y NestJS.
- **Decoradores, `namespace` y `enum`:** no son sintaxis borrable; se explica por qué evitarlos en código nuevo, sin enseñarlos.
- **TypeScript en frameworks** (props de React, Vue con `vue-tsc`, Angular): cada ruta de framework lo cubre.
