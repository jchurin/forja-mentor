# Python desde cero

**Para quién:** personas que nunca programaron en Python (o que recién empiezan a programar) y quieren usarlo para automatizar tareas, procesar datos o construir el backend de una app.  
**Al terminar vas a poder:** escribir programas en Python moderno con funciones, colecciones, clases y manejo de errores; organizar un proyecto con módulos, `pyproject.toml`, entornos virtuales y `uv`; leer y escribir archivos, JSON, fechas con zona horaria y logs; elegir entre asyncio, hilos y procesos para tareas concurrentes; testear con pytest, medir rendimiento, evitar las trampas de seguridad del lenguaje y llevar el código a producción con CI y Docker.  
**Antes conviene:** Fundamentos de programación (recomendado, no obligatorio: la ruta explica cada concepto desde cero).  
**Duración estimada:** 3 horas y 10 minutos (190 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `python-que-es-y-tu-primer-programa` Qué es Python y tu primer programa | Al terminar vas a poder instalar Python, ejecutar un programa corto desde un archivo y leer un mensaje de error básico. | 7 | — |
| 2 | `python-variables-y-tipos-basicos` Variables y tipos básicos | Al terminar vas a poder guardar datos en variables, convertir texto en números y mostrar resultados con f-strings. | 7 | — |
| 3 | `python-decisiones-y-bucles` Decisiones y bucles | Al terminar vas a poder escribir un programa que tome decisiones con `if` y repita trabajo con `for` y `while`. | 8 | — |
| 4 | `python-funciones` Funciones: escribir una vez, usar muchas | Al terminar vas a poder escribir funciones con parámetros, valores por defecto y `return`, y evitar la trampa del valor por defecto mutable. | 8 | — |

### Guardar y ordenar datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `python-listas-y-tuplas` Listas y tuplas | Al terminar vas a poder guardar secuencias en listas, acceder por índice y por porciones, y decidir cuándo usar una tupla. | 7 | — |
| 6 | `python-diccionarios-y-conjuntos` Diccionarios y conjuntos | Al terminar vas a poder buscar datos por clave con un diccionario, quitar duplicados con un conjunto y elegir la colección adecuada. | 8 | — |
| 7 | `python-variables-son-etiquetas` Las variables son etiquetas | Al terminar vas a poder predecir cuándo un cambio en una lista se ve desde otra variable y hacer copias cuando las necesitas. | 8 | — |
| 8 | `python-comprehensions-y-funciones-integradas` Comprehensions y funciones integradas | Al terminar vas a poder transformar y filtrar colecciones en una línea y ordenar datos con `sorted` y `key`. | 8 | `python-fusionar-intervalos` |

### Programas de verdad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `python-modulos-paquetes-y-pyproject` Módulos, paquetes y pyproject.toml | Al terminar vas a poder repartir un programa en módulos, importarlos y describir el proyecto en `pyproject.toml`. | 7 | — |
| 10 | `python-entornos-virtuales-y-uv` Entornos virtuales y uv | Al terminar vas a poder crear un proyecto con su propio entorno, instalar dependencias y dejar un lockfile para el equipo. | 7 | — |
| 11 | `python-errores-y-excepciones` Errores y excepciones | Al terminar vas a poder capturar errores concretos con `try`, lanzar los tuyos y no esconder bugs con `except` genéricos. | 8 | — |
| 12 | `python-archivos-pathlib-y-with` Archivos, rutas y JSON | Al terminar vas a poder leer y escribir archivos de texto y JSON con `pathlib` y `with`, y recorrer datos anidados. | 8 | `python-aplanar-json` |
| 13 | `python-collections-y-re` Contar, agrupar y buscar: collections y re | Al terminar vas a poder contar, agrupar y buscar patrones en texto con `Counter`, `defaultdict`, `OrderedDict` y expresiones regulares. | 8 | `python-frecuencia-de-palabras`, `python-cache-lru` |
| 14 | `python-fechas-y-logging` Fechas con zona horaria y logging | Al terminar vas a poder guardar fechas en UTC, mostrarlas en la zona del usuario y registrar lo que hace tu programa con `logging`. | 8 | `python-resumen-de-logs` |

### Código profesional
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `python-clases-y-objetos` Clases y objetos | Al terminar vas a poder escribir una clase con atributos, métodos y una propiedad, y hacer que se imprima de forma útil. | 8 | — |
| 16 | `python-dataclasses-y-composicion` Dataclasses y composición | Al terminar vas a poder modelar datos con `@dataclass` y decidir entre herencia y composición para un caso concreto. | 8 | — |
| 17 | `python-closures-y-decoradores` Funciones como valores, closures y decoradores | Al terminar vas a poder leer y escribir un decorador simple con `functools.wraps` y explicar qué es una closure. | 9 | — |
| 18 | `python-generadores-e-iteradores` Generadores: datos de a uno | Al terminar vas a poder procesar archivos enormes con generadores sin llenar la memoria. | 7 | — |
| 19 | `python-type-hints-y-chequeo` Type hints y chequeo de tipos | Al terminar vas a poder anotar funciones, manejar valores que pueden ser `None` y usar un chequeador de tipos para atrapar errores antes de ejecutar. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `python-asyncio-y-concurrencia` Concurrencia: asyncio, hilos y procesos | Al terminar vas a poder clasificar una tarea como de espera o de cálculo y elegir entre asyncio, hilos o procesos. | 9 | — |
| 21 | `python-testing-con-pytest` Tests con pytest | Al terminar vas a poder escribir tests con pytest usando `parametrize`, fixtures y `monkeypatch`. | 9 | — |
| 22 | `python-rendimiento-medir-y-optimizar` Rendimiento: medir antes de optimizar | Al terminar vas a poder encontrar con un profiler dónde se va el tiempo y aplicar las optimizaciones que más rinden. | 7 | — |
| 23 | `python-seguridad-y-dependencias` Seguridad en Python | Al terminar vas a poder reconocer y corregir los usos peligrosos de `eval`, `pickle`, `shell=True`, SQL armado a mano y aleatoriedad insegura. | 8 | — |
| 24 | `python-del-codigo-a-produccion` Del código a producción | Al terminar vas a poder armar los controles de CI de un proyecto Python, empaquetarlo en un contenedor y evitar los errores más comunes. | 9 | — |

## Ruta rápida
Si ya programas en otro lenguaje, las primeras lecciones te resultarán conocidas. Empieza en `python-variables-son-etiquetas`: desde ahí aparece lo propio de Python (su modelo de objetos, comprehensions, el ecosistema de proyectos y el estilo idiomático).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `python-sintaxis-y-colecciones` | Repartida en lecciones 2, 3, 5 y 6 → redirige a `python-listas-y-tuplas` |
| `python-modelo-de-datos-objetos-y-mutabilidad` | `python-variables-son-etiquetas` (los métodos especiales, en `python-clases-y-objetos`) |
| `python-funciones-modulos-y-entornos-virtuales` | Lecciones 4, 9 y 10 → redirige a `python-modulos-paquetes-y-pyproject` |
| `python-biblioteca-estandar-esencial` | Lecciones 12, 13 y 14 → redirige a `python-collections-y-re` |
| `python-closures-y-decoradores` | Se mantiene el slug (mismo tema, reescrita) |
| `python-poo-clases-y-dataclasses` | Lecciones 15 y 16 → redirige a `python-clases-y-objetos` |
| `python-idiomatico-comprehensions-generadores-typing` | Lecciones 8, 18 y 19 → redirige a `python-comprehensions-y-funciones-integradas` |
| `python-excepciones-y-context-managers` | Lecciones 11 y 12 → redirige a `python-errores-y-excepciones` |
| `python-typing-avanzado-genericos-y-protocolos` | `python-type-hints-y-chequeo` |
| `python-asyncio-y-concurrencia` | Se mantiene el slug (mismo tema, reescrita) |
| `python-testing-con-pytest` | Se mantiene el slug (mismo tema, reescrita) |
| `python-rendimiento-y-seguridad-en-produccion` | Lecciones 22, 23 y 24 → redirige a `python-rendimiento-medir-y-optimizar` |

## Fuera de alcance
- Detalles avanzados de typing (`@overload`, `TypeIs`, `assert_never`, varianza): se nombran, pero no se profundizan; la lección 19 da lo necesario para trabajar en equipo.
- `ExceptionGroup` y `except*`: se mencionan junto a `TaskGroup`, sin ejercicios propios.
- Metaclases, descriptores y `__slots__` a mano: rara vez hacen falta en código de aplicación.
- Frameworks web y de datos: Django, Flask y FastAPI tienen sus propias rutas en Forja; NumPy, pandas y Polars se nombran como herramientas de rendimiento.
- Empaquetar y publicar librerías en PyPI.
