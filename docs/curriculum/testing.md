# Testing de software desde cero

**Para quién:** personas que ya escriben código (en cualquier lenguaje, idealmente JavaScript o TypeScript) pero
nunca escribieron un test automatizado, o los escriben sin saber bien qué probar ni cómo.  
**Al terminar vas a poder:**
- Escribir tests unitarios claros con Vitest (preparar, actuar, comprobar), elegir los casos que importan y leer un fallo.
- Diseñar código testeable, aislar dependencias con dobles de prueba sin atar los tests a la implementación, y controlar el tiempo y el azar.
- Probar el sistema por capas: integración contra una base de datos real con Testcontainers, endpoints HTTP con supertest, servicios externos con MSW y flujos críticos con Playwright.
- Mantener una suite confiable en equipo: evitar tests inestables, interpretar la cobertura, correr los tests en CI y sumar pruebas de seguridad y de carga.

**Antes conviene:** Fundamentos de programación y, para los ejemplos, JavaScript o TypeScript. Para las lecciones
de API ayuda HTTP y APIs (`apis`).  
**Duración estimada:** 151 minutos (unas 2 horas y media).

Los ejemplos usan el ecosistema de JavaScript/TypeScript (Vitest, supertest, MSW, Testcontainers, Playwright, k6)
porque es el más común en la web, pero cada idea se explica sin atarla a la herramienta: lo mismo vale para pytest,
JUnit o xUnit.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `testing-por-que-testear` Qué es un test y por qué probar a mano no alcanza | Al terminar vas a poder explicar qué es un test automatizado y qué problema resuelve frente a probar a mano. | 6 | — |
| 2 | `testing-tu-primer-test-con-vitest` Tu primer test con Vitest | … instalar Vitest, escribir un test, ejecutarlo y leer el mensaje cuando falla. | 7 | — |
| 3 | `testing-arrange-act-assert` La anatomía de un buen test | … estructurar un test en preparar, actuar y comprobar, y ponerle un nombre que explique qué se espera. | 6 | — |
| 4 | `testing-que-casos-probar` Qué casos probar | … elegir los casos de una función (feliz, fronteras, vacíos e inválidos) y escribirlos con `it.each`. | 7 | — |

### Tests unitarios de verdad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `testing-aserciones-utiles` Aserciones que dicen la verdad | … elegir el matcher correcto (`toBe`, `toEqual`, `toBeCloseTo`, `toThrow`) y probar código asíncrono sin falsos verdes. | 7 | — |
| 6 | `testing-tdd-rojo-verde-refactor` TDD: rojo, verde, refactor | … aplicar el ciclo de TDD a una regla de negocio y a la corrección de un bug. | 8 | — |
| 7 | `testing-codigo-testeable` Código fácil de testear | … separar la lógica de los efectos e inyectar dependencias para que una función se pueda probar. | 7 | — |
| 8 | `testing-dobles-de-prueba` Dobles de prueba: stubs, mocks y fakes | … elegir entre stub, mock y fake y crearlos con `vi.fn`. | 8 | — |
| 9 | `testing-cuando-no-mockear` Cuándo no usar mocks | … reconocer un test atado a la implementación y reescribirlo para que pruebe comportamiento. | 7 | — |
| 10 | `testing-tiempo-y-azar` Tests con fechas, tiempo y azar | … controlar el reloj y los números aleatorios para que un test dé siempre el mismo resultado. | 7 | — |

### Probar el sistema completo
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `testing-piramide-y-estrategia` La pirámide de testing | … repartir el esfuerzo entre tests unitarios, de integración y end-to-end para un proyecto concreto. | 7 | — |
| 12 | `testing-integracion-con-base-de-datos` Tests de integración con una base de datos real | … probar el acceso a datos contra la misma base que producción con Testcontainers y aislar cada test. | 8 | — |
| 13 | `testing-probar-una-api-http` Probar una API HTTP de punta a punta | … escribir tests de un endpoint con supertest que revisen códigos de estado, validación y persistencia. | 7 | — |
| 14 | `testing-simular-servicios-externos` Simular servicios externos | … reemplazar una API de terceros con MSW y explicar qué aporta un test de contrato. | 7 | — |
| 15 | `testing-end-to-end-con-playwright` Tests end-to-end con Playwright | … escribir un test e2e de un flujo crítico con localizadores por rol y esperas automáticas. | 8 | — |
| 16 | `testing-tests-flaky` Tests inestables (flaky) | … diagnosticar por qué un test falla a veces y arreglarlo en lugar de relanzarlo. | 7 | — |

### En el equipo y en producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `testing-cobertura-y-mutacion` Cobertura: qué mide y qué no | … leer un reporte de cobertura, poner un umbral razonable y explicar qué agrega el mutation testing. | 7 | — |
| 18 | `testing-tests-en-ci` Los tests en CI | … armar un pipeline que corra los tests en cada pull request y mantenerlo rápido. | 8 | — |
| 19 | `testing-tests-de-seguridad` Tests de seguridad | … escribir tests que comprueben autenticación, autorización entre usuarios y entradas maliciosas. | 7 | — |
| 20 | `testing-pruebas-de-carga` Pruebas de carga | … escribir una prueba de carga con k6, leer el percentil 95 y fijar un umbral. | 8 | — |
| 21 | `testing-errores-comunes` Errores comunes y cómo mantener la suite sana | … detectar los errores típicos de una suite (tests que no prueban nada, snapshots gigantes, estado compartido) y corregirlos. | 7 | — |

## Ruta rápida
Si ya escribes tests unitarios con algún framework (Jest, Vitest, pytest, JUnit) y conoces el patrón preparar,
actuar, comprobar, empieza en **`testing-codigo-testeable`** (lección 7): desde ahí la ruta se ocupa de lo que
separa una suite útil de una frágil (dependencias, mocks, tiempo, integración, e2e y CI).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `por-que-testear-y-piramide-de-testing` | Lecciones 1, 3, 11 y 17 → redirige a `testing-por-que-testear` |
| `tests-unitarios-y-tdd` | Lecciones 4, 6, 7, 8 y 9 → redirige a `testing-tdd-rojo-verde-refactor` |
| `tests-de-integracion-y-end-to-end` | Lecciones 12 a 16 y 18 → redirige a `testing-integracion-con-base-de-datos` |

Temas de la versión anterior y su lección nueva: para qué sirven los tests (1), preparar-actuar-comprobar (3),
tipos de tests y pirámide, trofeo y cono de helado (11), qué hace bueno a un test (3, 10, 16), cobertura (17),
qué es una unidad y funciones puras (7), casos frontera (4), TDD (6), stubs, mocks y fakes (8), abuso de mocks (9),
integración con base de datos real y Testcontainers (12), endpoints HTTP (13), tests de contrato (14),
e2e con Playwright y selectores por rol (15), tests flaky (16), escalonar la ejecución en CI (18).

## Fuera de alcance
- **Property-based testing** (fast-check, Hypothesis) y **fuzzing**: se nombran en la lección 4 como siguiente paso; son valiosos, pero no imprescindibles para empezar a trabajar en un equipo.
- **Tests de componentes de interfaz** (Testing Library, tests visuales): las rutas de React, Vue y Angular cubren cómo probar componentes con su framework.
- **Frameworks de testing de cada lenguaje** (pytest, JUnit, xUnit, RSpec): cada ruta de lenguaje tiene su lección de testing; esta ruta enseña las ideas que valen en todos.
- **Pruebas de seguridad especializadas** (pentesting, escáneres DAST/SAST): se ve lo que el propio equipo escribe como test; el resto está en la ruta de Seguridad de aplicaciones (`seguridad`).
- **Pipelines de CI en detalle**: la lección 18 da lo necesario; la ruta de GitHub Actions y la de Docker y CI/CD profundizan.
