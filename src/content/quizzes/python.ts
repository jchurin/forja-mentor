import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "py-01",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué define los bloques de código en Python?",
    options: ["Las llaves `{}`", "La indentación", "Las palabras `begin` y `end`", "El punto y coma"],
    answer: 1,
    explanation:
      "En Python la indentación es parte de la sintaxis; la convención es usar cuatro espacios por nivel.",
  },
  {
    id: "py-02",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué crea la expresión `{}` en Python?",
    options: ["Un conjunto vacío", "Una tupla vacía", "Una lista vacía", "Un diccionario vacío"],
    answer: 3,
    explanation:
      "`{}` crea un diccionario vacío. Para un conjunto vacío hay que usar `set()`.",
  },
  {
    id: "py-03",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué colección elegirías para comprobar rápidamente si un email ya está registrado entre miles?",
    options: ["Un conjunto (`set`)", "Una lista", "Una tupla", "Un string con todos los emails"],
    answer: 0,
    explanation:
      "Comprobar pertenencia en un conjunto es casi instantáneo, mientras que en una lista o tupla hay que recorrer los elementos.",
  },
  {
    id: "py-04",
    skillId: "python",
    difficulty: 2,
    prompt:
      "¿Cuál es el problema de `def agregar(item, lista=[]): lista.append(item); return lista`?",
    options: [
      "No compila porque los argumentos no pueden tener valores por defecto",
      "La lista se copia en cada llamada, lo que la vuelve lenta con muchos datos",
      "La lista por defecto se crea una vez y la comparten todas las llamadas",
      "`append` no existe en las listas",
    ],
    answer: 2,
    explanation:
      "Los valores por defecto se evalúan al definir la función, así que todas las llamadas comparten la misma lista. Usa `None` y crea la lista dentro.",
  },
  {
    id: "py-05",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Para qué sirve un entorno virtual?",
    options: [
      "Para ejecutar Python en una máquina virtual separada del sistema",
      "Para aislar las dependencias de cada proyecto y sus versiones",
      "Para compilar Python a código máquina más rápido",
      "Para ocultar el código fuente",
    ],
    answer: 1,
    explanation:
      "Un entorno virtual tiene su propio intérprete y sus propias librerías, de modo que cada proyecto usa las versiones que necesita.",
  },
  {
    id: "py-06",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué devuelve `[x * 2 for x in range(5) if x % 2 == 0]`?",
    options: ["`[0, 2, 4]`", "`[2, 6]`", "`[0, 2, 4, 6, 8]`", "`[0, 4, 8]`"],
    answer: 3,
    explanation:
      "Se filtran los pares de 0 a 4 (0, 2 y 4) y después se multiplican por 2, lo que da `[0, 4, 8]`.",
  },
  {
    id: "py-07",
    skillId: "python",
    difficulty: 3,
    prompt: "¿Qué ventaja principal tiene un generador con `yield` frente a devolver una lista completa?",
    options: [
      "Produce los valores bajo demanda, con un consumo de memoria constante",
      "Permite recorrer los resultados tantas veces como quieras sin volver a llamarlo",
      "Ejecuta el código en paralelo en varios núcleos",
      "Ordena los valores automáticamente",
    ],
    answer: 0,
    explanation:
      "Un generador calcula cada valor cuando se pide y se pausa entre ellos. Además, solo puede recorrerse una vez.",
  },
  {
    id: "py-08",
    skillId: "python",
    difficulty: 3,
    prompt: "Si una función se anota como `def total(precios: list[float]) -> float` y le pasas una lista de strings, ¿qué ocurre al ejecutar?",
    options: [
      "Python lanza un TypeError al validar los argumentos, antes de ejecutar",
      "Python convierte los strings a float automáticamente por la anotación",
      "El intérprete ignora las anotaciones; mypy o Pyright lo detectarían",
      "La función devuelve siempre `None`",
    ],
    answer: 2,
    explanation:
      "Los type hints no se verifican en tiempo de ejecución; su valor está en las herramientas de análisis estático y en el editor.",
  },
  {
    id: "py-09",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Cuál es la forma idiomática de comprobar si una variable `x` es `None`?",
    options: ["`x == None`", "`x is None`", "`type(x) == None`", "`not x`"],
    answer: 1,
    explanation:
      "`None` es un objeto único, así que se compara por identidad con `is`. `not x` también sería verdadero con `0` o una lista vacía.",
  },
  {
    id: "py-10",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué módulo de la biblioteca estándar usarías para contar cuántas veces aparece cada palabra en una lista?",
    options: ["`itertools.chain`", "`functools.partial`", "`collections.Counter`", "`pathlib.Path`"],
    answer: 2,
    explanation:
      "`Counter` cuenta elementos hashables y ofrece métodos como `most_common(n)`.",
  },
  {
    id: "py-11",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué garantiza un bloque `with open(ruta, encoding=\"utf-8\") as f:`?",
    options: [
      "Que el archivo se lee completo en memoria al entrar al bloque",
      "Que el archivo se abre en modo binario",
      "Que el archivo nunca lanza excepciones dentro del bloque",
      "Que se cierra al salir del bloque, aunque haya una excepción",
    ],
    answer: 3,
    explanation:
      "`with` usa el protocolo de gestor de contexto: `__exit__` se ejecuta siempre, lo que cierra el archivo.",
  },
  {
    id: "py-12",
    skillId: "python",
    difficulty: 1,
    prompt: "En pytest, ¿cómo se verifica que una función lanza `ValueError`?",
    options: [
      "`with pytest.raises(ValueError):`",
      "`assert raises ValueError`",
      "`@pytest.mark.error(ValueError)`",
      "`try/except` y `assert True` dentro del except",
    ],
    answer: 0,
    explanation:
      "`pytest.raises` es un gestor de contexto que falla si el bloque no lanza la excepción indicada; acepta `match` para comprobar el mensaje.",
  },
  {
    id: "py-13",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué imprime este código?\n\n`a = [1, 2]; b = a; b.append(3); print(len(a))`",
    options: ["`2`", "`3`", "Lanza un error", "`1`"],
    answer: 1,
    explanation:
      "`b = a` no copia la lista: ambos nombres apuntan al mismo objeto, así que el `append` se ve desde `a`.",
  },
  {
    id: "py-14",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Por qué conviene usar `functools.wraps` al escribir un decorador?",
    options: [
      "Hace que el decorador se ejecute más rápido al cachear la función",
      "Permite que el decorador acepte argumentos propios, como `@retry(3)`",
      "Copia al envoltorio el nombre y el docstring de la original",
      "Convierte la función en asíncrona",
    ],
    answer: 2,
    explanation:
      "Sin `wraps`, la función decorada se llamaría como el envoltorio, lo que confunde logs, trazas y frameworks que usan `__name__`.",
  },
  {
    id: "py-15",
    skillId: "python",
    difficulty: 2,
    prompt: "En una `dataclass`, ¿cómo se declara correctamente un campo cuyo valor por defecto es una lista vacía?",
    options: [
      "`items: list[str] = []`",
      "`items: list[str] = field(default=list())`",
      "`items: list[str] = None` y nada más",
      "`items: list[str] = field(default_factory=list)`",
    ],
    answer: 3,
    explanation:
      "`default_factory` crea una lista nueva por instancia; la dataclass rechaza `= []` precisamente para evitar compartir un mutable.",
  },
  {
    id: "py-16",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué hace `raise ErrorDePago(\"falló\") from e` dentro de un `except ... as e`?",
    options: [
      "Lanza la nueva excepción con la original como `__cause__` en la traza",
      "Ignora la excepción original y la borra de la traza para limpiarla",
      "Relanza `e` sin cambios y descarta el mensaje nuevo",
      "Convierte ambas excepciones en un `ExceptionGroup`",
    ],
    answer: 0,
    explanation:
      "El encadenamiento explícito con `from` conserva la causa original, información clave al depurar.",
  },
  {
    id: "py-17",
    skillId: "python",
    difficulty: 2,
    prompt: "Tienes que descargar 500 URLs con una librería async. ¿Qué modelo de concurrencia encaja mejor?",
    options: [
      "`ProcessPoolExecutor` con un proceso por URL",
      "asyncio con `TaskGroup` y un `Semaphore` como límite",
      "Un bucle secuencial con `time.sleep` entre peticiones",
      "Hilos sin límite, uno por URL, para máxima velocidad",
    ],
    answer: 1,
    explanation:
      "Es trabajo I/O-bound: asyncio maneja cientos de esperas en un solo hilo, y el semáforo evita saturar al servidor.",
  },
  {
    id: "py-18",
    skillId: "python",
    difficulty: 3,
    prompt: "¿Qué imprime `print([f(10) for f in [lambda x: x * i for i in range(3)]])`?",
    options: ["`[0, 10, 20]`", "`[0, 0, 0]`", "`[20, 20, 20]`", "Lanza `NameError`"],
    answer: 2,
    explanation:
      "Las lambdas capturan la variable `i`, no su valor; al llamarlas, `i` vale 2 en todas (enlace tardío).",
  },
  {
    id: "py-19",
    skillId: "python",
    difficulty: 3,
    prompt: "Dentro de una corrutina de un servicio asyncio llamas a `requests.get(url)`. ¿Cuál es el efecto?",
    options: [
      "Ninguno: asyncio convierte la llamada en no bloqueante automáticamente",
      "Lanza un error porque no se puede usar `requests` en Python 3.13",
      "Se ejecuta en un hilo aparte sin que tengas que hacer nada",
      "Bloquea el bucle de eventos y congela todas las demás tareas hasta que responde",
    ],
    answer: 3,
    explanation:
      "Las llamadas síncronas bloquean el único hilo del bucle. Usa un cliente async como `httpx.AsyncClient` o `asyncio.to_thread`.",
  },
  {
    id: "py-20",
    skillId: "python",
    difficulty: 3,
    prompt: "¿Cuál de estas prácticas es segura para generar un token de restablecimiento de contraseña?",
    options: [
      "`secrets.token_urlsafe(32)`",
      "`str(random.random())`",
      "`hashlib.md5(email.encode()).hexdigest()`",
      "`str(uuid.uuid1())`",
    ],
    answer: 0,
    explanation:
      "`secrets` usa una fuente criptográficamente segura; `random` es predecible, el MD5 del email es reproducible y `uuid1` deriva de la hora y el host.",
  },
  {
    id: "py-21",
    skillId: "python",
    difficulty: 3,
    prompt: "Un test parchea `httpx.post`, pero `tienda/pagos.py` hace `from httpx import post`. El parche no surte efecto. ¿Por qué?",
    options: [
      "`monkeypatch` no funciona con librerías de terceros instaladas",
      "Hay que parchear `tienda.pagos.post`, la referencia que se usa",
      "`httpx.post` es inmutable y no se puede reemplazar en runtime",
      "Los parches solo se aplican a funciones `async`",
    ],
    answer: 1,
    explanation:
      "`from httpx import post` copia la referencia al espacio de nombres de `tienda.pagos`; reemplazar `httpx.post` después no cambia esa referencia.",
  },
  {
    id: "py-22",
    skillId: "python",
    difficulty: 3,
    prompt: "Con hilos de CPython (con GIL) quieres acelerar un cálculo intensivo en Python puro. ¿Qué ocurre?",
    options: [
      "Escala linealmente con el número de núcleos disponibles",
      "Es más rápido porque el GIL se libera durante los bucles",
      "Apenas mejora: solo un hilo ejecuta bytecode a la vez; usa procesos",
      "Falla con `RuntimeError` porque los hilos no se permiten con GIL",
    ],
    answer: 2,
    explanation:
      "El GIL serializa la ejecución de bytecode Python; para CPU-bound usa `ProcessPoolExecutor`, NumPy o una compilación free-threaded tras medir.",
  },
  {
    id: "py-23",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué imprime `print(\"Hola\", \"mundo\", sep=\"-\")`?",
    options: [
      "`Hola-mundo`",
      "`Hola mundo`",
      "`Hola-mundo-`",
      "`Hola - mundo`",
    ],
    answer: 0,
    explanation:
      "`sep` define el texto que `print` pone entre los argumentos; por defecto es un espacio y aquí se reemplaza por `-`.",
  },
  {
    id: "py-24",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué imprime `print(type(7 / 2))`?",
    options: [
      "`<class 'int'>`",
      "`<class 'decimal.Decimal'>`",
      "`<class 'float'>`",
      "`<class 'complex'>`",
    ],
    answer: 2,
    explanation:
      "En Python 3 el operador `/` siempre hace división real y devuelve `float`; la división entera es `//`.",
  },
  {
    id: "py-25",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué tipo devuelve siempre la función `input()`?",
    options: [
      "Un `int` si la persona escribe solo dígitos",
      "Un `str`, aunque la persona escriba solo dígitos",
      "El tipo que mejor encaje con lo que se escribió",
      "Un `bytes` con el texto tal como llega del teclado",
    ],
    answer: 1,
    explanation:
      "`input()` siempre devuelve texto; para operar con números hay que convertirlo, por ejemplo con `int(...)`.",
  },
  {
    id: "py-26",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué valores recorre `for i in range(1, 5):`?",
    options: [
      "1, 2, 3, 4 y 5",
      "0, 1, 2, 3 y 4",
      "2, 3, 4 y 5",
      "1, 2, 3 y 4",
    ],
    answer: 3,
    explanation:
      "`range(inicio, fin)` incluye el inicio y excluye el fin.",
  },
  {
    id: "py-27",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué devuelve una función que termina sin ejecutar ninguna sentencia `return`?",
    options: [
      "`0`",
      "`None`",
      "Una cadena vacía `\"\"`",
      "Lanza un `TypeError` al terminar",
    ],
    answer: 1,
    explanation:
      "Toda función de Python devuelve algo; si no hay `return`, el valor devuelto es `None`.",
  },
  {
    id: "py-28",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Cuál es la diferencia principal entre una lista y una tupla?",
    options: [
      "Un `int` si la persona escribe solo dígitos",
      "El tipo que mejor encaje con lo escrito, como `int` o `float`",
      "Un `bytes` con el texto tal como llega del teclado",
      "La tupla es inmutable: no puedes cambiar sus elementos",
    ],
    answer: 3,
    explanation:
      "Ambas son secuencias ordenadas; la tupla no permite modificar, agregar ni quitar elementos tras crearla.",
  },
  {
    id: "py-29",
    skillId: "python",
    difficulty: 1,
    prompt: "Con `stock = {\"te\": 3}`, ¿qué devuelve `stock.get(\"cafe\", 0)`?",
    options: [
      "Lanza `KeyError`",
      "`None`",
      "`3`",
      "`0`",
    ],
    answer: 3,
    explanation:
      "`get` devuelve el valor por defecto indicado cuando la clave no existe, en lugar de lanzar `KeyError` como `stock[\"cafe\"]`.",
  },
  {
    id: "py-30",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Para qué sirve el bloque `if __name__ == \"__main__\":` en un módulo?",
    options: [
      "Un `str`, aunque se escriban solo dígitos",
      "Para declarar la función principal que Python exige",
      "Para que el módulo se importe más rápido",
      "Para ejecutar código solo cuando otro módulo lo importa",
    ],
    answer: 0,
    explanation:
      "Al ejecutar el archivo, `__name__` vale `\"__main__\"`; al importarlo vale el nombre del módulo, así que ese código no se ejecuta.",
  },
  {
    id: "py-31",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué es el archivo `pyproject.toml` en un proyecto moderno de Python?",
    options: [
      "La salida de `pip freeze` con las versiones instaladas",
      "El archivo estándar de metadatos, dependencias y build",
      "Un archivo de configuración que solo lee el editor de código",
      "El reemplazo obligatorio de `__init__.py` en cada paquete",
    ],
    answer: 1,
    explanation:
      "`pyproject.toml` centraliza nombre, versión, dependencias y configuración de herramientas como pytest o Ruff.",
  },
  {
    id: "py-32",
    skillId: "python",
    difficulty: 1,
    prompt: "En un proyecto gestionado con uv, ¿qué hace `uv add httpx`?",
    options: [
      "Instala `httpx` globalmente, fuera del proyecto, sin tocar archivos",
      "Agrega `httpx` a `pyproject.toml`, actualiza el lockfile y lo instala",
      "Solo descarga `httpx` a la caché local sin instalarlo",
      "Crea un entorno virtual nuevo con el nombre `httpx`",
    ],
    answer: 1,
    explanation:
      "`uv add` declara la dependencia en `pyproject.toml`, resuelve versiones en `uv.lock` y sincroniza el entorno del proyecto.",
  },
  {
    id: "py-33",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué hace `Path(\"datos\") / \"ventas.csv\"` con `pathlib`?",
    options: [
      "Divide el contenido del archivo en partes iguales",
      "Abre `ventas.csv` en modo lectura dentro de `datos`",
      "Une las partes de la ruta con el separador del sistema",
      "Lanza un `TypeError` porque no se pueden dividir textos",
    ],
    answer: 2,
    explanation:
      "`pathlib` redefine el operador `/` para unir partes de una ruta de forma portable entre sistemas.",
  },
  {
    id: "py-34",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Por qué conviene usar `logging` en lugar de `print` para los mensajes de una aplicación?",
    options: [
      "Porque `print` no funciona dentro de funciones ni clases",
      "Porque `logging` escribe más rápido en la consola que `print`",
      "Porque `print` no puede mostrar acentos en todas las consolas",
      "Ofrece niveles, formato con hora y módulo, y destinos",
    ],
    answer: 3,
    explanation:
      "Con `logging` puedes filtrar por nivel (DEBUG, INFO, WARNING…), añadir contexto y enviar los mensajes a archivos o servicios sin tocar el código.",
  },
  {
    id: "py-35",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Qué método especial define la representación de un objeto pensada para depurar, la que muestra la consola interactiva?",
    options: [
      "`__repr__`",
      "`__str__`",
      "`__init__`",
      "`__format__`",
    ],
    answer: 0,
    explanation:
      "`__repr__` debe dar una representación precisa para desarrolladores; `__str__` es la versión legible para usuarios que usa `print`.",
  },
  {
    id: "py-36",
    skillId: "python",
    difficulty: 1,
    prompt: "En un bloque `try/except/finally`, ¿cuándo se ejecuta `finally`?",
    options: [
      "Siempre, haya o no excepción",
      "Solo si no hubo ninguna excepción",
      "Solo si la excepción se capturó en `except`",
      "Solo si la excepción no se capturó",
    ],
    answer: 0,
    explanation:
      "`finally` se ejecuta al salir del bloque en cualquier caso, por eso se usa para liberar recursos.",
  },
  {
    id: "py-37",
    skillId: "python",
    difficulty: 1,
    prompt: "Por defecto, ¿qué archivos y funciones descubre pytest como tests?",
    options: [
      "Cualquier archivo `.py` del proyecto que contenga un `assert`",
      "Solo las clases que heredan de `unittest.TestCase`",
      "Solo los archivos que estén dentro de una carpeta `pytest/`",
      "Archivos `test_*.py` o `*_test.py` y funciones `test*`",
    ],
    answer: 3,
    explanation:
      "pytest busca por convención de nombres: módulos `test_*.py` o `*_test.py` y funciones o métodos con prefijo `test`.",
  },
  {
    id: "py-38",
    skillId: "python",
    difficulty: 1,
    prompt: "¿Dónde deberías guardar la clave de una API que usa tu aplicación?",
    options: [
      "En una constante del código, dentro del repositorio",
      "En una variable de entorno o un gestor de secretos",
      "En un comentario del `pyproject.toml`",
      "En el `README` para que el equipo la encuentre",
    ],
    answer: 1,
    explanation:
      "Los secretos no deben llegar al control de versiones; se inyectan en tiempo de ejecución desde el entorno o un gestor de secretos.",
  },
  {
    id: "py-39",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué imprime `print(0.1 + 0.2 == 0.3)`?",
    options: [
      "`True`",
      "Lanza `ValueError`",
      "`False`",
      "`None`",
    ],
    answer: 2,
    explanation:
      "Los `float` usan representación binaria y `0.1 + 0.2` da `0.30000000000000004`; compara con `math.isclose` o usa `Decimal`.",
  },
  {
    id: "py-40",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué imprime este código?\n\n`def f(*args, **kwargs):\n    print(args, kwargs)\nf(1, 2, a=3)`",
    options: [
      "`(1, 2) {'a': 3}`",
      "`[1, 2] {'a': 3}`",
      "`(1, 2, 3) {}`",
      "`(1, 2) [('a', 3)]`",
    ],
    answer: 0,
    explanation:
      "`*args` recoge los posicionales en una tupla y `**kwargs` los nombrados en un diccionario.",
  },
  {
    id: "py-41",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué imprime `nums = [3, 1, 2]; r = nums.sort(); print(r)`?",
    options: [
      "`[1, 2, 3]`",
      "`[3, 1, 2]`",
      "Lanza `AttributeError`",
      "`None`",
    ],
    answer: 3,
    explanation:
      "`list.sort()` ordena en el sitio y devuelve `None`; para obtener una lista nueva ordenada usa `sorted(nums)`.",
  },
  {
    id: "py-42",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué imprime este código?\n\n`a = [[1], [2]]\nb = a.copy()\nb[0].append(9)\nprint(a)`",
    options: [
      "`[[1], [2]]`",
      "`[[1, 9], [2]]`",
      "`[[1], [2], [9]]`",
      "`[[9], [2]]`",
    ],
    answer: 1,
    explanation:
      "`copy()` hace una copia superficial: la lista externa es nueva, pero las listas internas son los mismos objetos. Para copiar todo usa `copy.deepcopy`.",
  },
  {
    id: "py-43",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué ocurre al ejecutar `for k in d: del d[k]` sobre un diccionario con varias claves?",
    options: [
      "Borra todas las claves sin ningún problema",
      "Lanza `RuntimeError` por cambiar de tamaño al iterar",
      "Borra solo la primera clave y termina el bucle",
      "Entra en un bucle infinito porque `d` se vuelve a llenar",
    ],
    answer: 1,
    explanation:
      "No se puede modificar el tamaño de un diccionario mientras se itera; recorre `list(d)` o usa `d.clear()`.",
  },
  {
    id: "py-44",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué ocurre con `visitas = {}; visitas[[\"/inicio\", \"/ayuda\"]] = 1`?",
    options: [
      "Se guarda la lista como clave sin problema",
      "Se crean dos claves, una por cada elemento de la lista",
      "La lista se convierte en tupla de forma automática",
      "`TypeError`: una lista no es hashable",
    ],
    answer: 3,
    explanation:
      "Las claves deben ser hashables (inmutables como `str` o `tuple`); usa `tuple(ruta)` si necesitas una secuencia como clave.",
  },
  {
    id: "py-45",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué devuelve `list(zip([1, 2, 3], \"ab\"))`?",
    options: [
      "`[(1, 'a'), (2, 'b')]`",
      "`[(1, 'a'), (2, 'b'), (3, None)]`",
      "Lanza `ValueError` por largos distintos",
      "`[(1, 2, 3), ('a', 'b')]`",
    ],
    answer: 0,
    explanation:
      "`zip` se detiene en el iterable más corto; usa `itertools.zip_longest` o `zip(..., strict=True)` según lo que necesites.",
  },
  {
    id: "py-46",
    skillId: "python",
    difficulty: 2,
    prompt: "Un compañero escribe `try: procesar()\nexcept: pass`. ¿Cuál es el problema principal?",
    options: [
      "Silencia todo, incluso `KeyboardInterrupt`, y oculta fallos",
      "Es más lento que capturar una excepción concreta como `ValueError`",
      "No compila: `except` exige indicar un tipo de excepción",
      "Solo captura los errores de sintaxis dentro de `procesar`",
    ],
    answer: 0,
    explanation:
      "Un `except` desnudo captura todo, también `KeyboardInterrupt` y `SystemExit`; captura excepciones concretas y registra lo que pasó.",
  },
  {
    id: "py-47",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué devuelve `re.findall(r\"\\d+\", \"a12b3c\")`?",
    options: [
      "`['12', '3']`",
      "`['1', '2', '3']`",
      "`[12, 3]`",
      "`'12'`",
    ],
    answer: 0,
    explanation:
      "`\\d+` busca secuencias de uno o más dígitos, y `findall` devuelve todas las coincidencias como strings.",
  },
  {
    id: "py-48",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Por qué `re.match(r\"\\d\", \"a1\")` devuelve `None`?",
    options: [
      "Porque `\\d` no reconoce dígitos si no activas `re.ASCII`",
      "Porque falta compilar el patrón antes con `re.compile`",
      "Porque `match` exige que coincida el texto completo",
      "`match` solo busca al inicio; `search` busca en todo",
    ],
    answer: 3,
    explanation:
      "`re.match` ancla al comienzo; `re.search` encuentra la primera coincidencia en cualquier posición y `re.fullmatch` exige el texto entero.",
  },
  {
    id: "py-49",
    skillId: "python",
    difficulty: 2,
    prompt: "Vas a guardar en la base de datos la hora de cada pedido. ¿Qué valor conviene usar?",
    options: [
      "`datetime.now(timezone.utc)`, una fecha con zona horaria",
      "`datetime.now()`, que usa la hora local del servidor",
      "`time.time()` convertido a `str` con dos decimales",
      "`date.today()`, porque para un pedido basta con el día",
    ],
    answer: 0,
    explanation:
      "Un `datetime` consciente en UTC es inequívoco; `datetime.now()` sin zona es ingenuo y depende de la configuración del servidor.",
  },
  {
    id: "py-50",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Cuál es el bug?\n\n`class Carrito:\n    items = []\n    def agregar(self, x):\n        self.items.append(x)`",
    options: [
      "`append` no puede usarse sobre atributos dentro de un método",
      "`items` es de la clase y lo comparten todos los carritos",
      "Falta declarar `items` como `global` antes de usarlo",
      "`self.items` crea una lista nueva en cada llamada a `agregar`",
    ],
    answer: 1,
    explanation:
      "Un mutable definido en el cuerpo de la clase se comparte entre instancias; créalo en `__init__` con `self.items = []`.",
  },
  {
    id: "py-51",
    skillId: "python",
    difficulty: 2,
    prompt: "Tu clase `Pedido` necesita enviar emails al confirmarse. ¿Qué diseño facilita probarla y cambiar el proveedor?",
    options: [
      "Recibir un notificador en el constructor (composición)",
      "Hacer que `Pedido` herede de `ClienteSMTP` y lo reutilice",
      "Crear la conexión SMTP en una variable global del módulo",
      "Copiar el código de envío dentro del método `confirmar`",
    ],
    answer: 0,
    explanation:
      "Con composición, `Pedido` depende de algo que sabe notificar; en los tests pasas un doble y en producción el cliente real.",
  },
  {
    id: "py-52",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué imprime este programa, que nunca llama a `g`?\n\n`def deco(f):\n    print(\"decorando\")\n    return f\n\n@deco\ndef g():\n    pass`",
    options: [
      "Nada, porque `g` nunca se llama",
      "`decorando` cada vez que se importa `deco`",
      "`decorando`, una vez, al definir `g`",
      "Lanza un error porque `deco` no define un envoltorio",
    ],
    answer: 2,
    explanation:
      "El decorador se ejecuta en el momento de la definición: `@deco` equivale a `g = deco(g)`.",
  },
  {
    id: "py-53",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué falla en este código y cómo se arregla?\n\n`def contador():\n    n = 0\n    def inc():\n        n += 1\n        return n\n    return inc`",
    options: [
      "Nada, `inc` incrementa la `n` externa sin ningún problema",
      "`NameError`; se arregla con `global n` en `contador`",
      "`UnboundLocalError`; se arregla con `nonlocal n` en `inc`",
      "`TypeError`; `n` debe ser una lista para poder sumarle",
    ],
    answer: 2,
    explanation:
      "Asignar `n` dentro de `inc` la vuelve local; `nonlocal` indica que se refiere a la variable del ámbito que la encierra.",
  },
  {
    id: "py-54",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué imprime este código?\n\n`g = (x * 2 for x in range(3))\nprint(sum(g))\nprint(list(g))`",
    options: [
      "`6` y luego `[]`",
      "`6` y luego `[0, 2, 4]`",
      "`[0, 2, 4]` dos veces",
      "`6` y luego lanza `StopIteration`",
    ],
    answer: 0,
    explanation:
      "Un generador se agota tras recorrerlo una vez; el segundo recorrido no produce elementos.",
  },
  {
    id: "py-55",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Qué comunica la firma `def buscar(id: int) -> Usuario | None`?",
    options: [
      "Que lanza una excepción `LookupError` si no encuentra al usuario",
      "Que puede devolver un `Usuario` o `None` y hay que tratar ambos",
      "Que `None` se convierte en un `Usuario` vacío al devolverse",
      "Que el intérprete comprueba el tipo devuelto en cada llamada",
    ],
    answer: 1,
    explanation:
      "La unión con `None` obliga, con un chequeador como mypy, a comprobar el caso vacío antes de usar el resultado.",
  },
  {
    id: "py-56",
    skillId: "python",
    difficulty: 2,
    prompt: "En pytest, ¿qué ofrece la fixture integrada `tmp_path`?",
    options: [
      "La ruta del archivo de test que se está ejecutando ahora",
      "Una copia completa del proyecto en `/tmp` para cada test",
      "Un archivo temporal que se borra al acabar toda la sesión",
      "Un directorio temporal único por test, como objeto `Path`",
    ],
    answer: 3,
    explanation:
      "`tmp_path` da a cada test su propia carpeta temporal, ideal para probar código que lee o escribe archivos sin ensuciar el proyecto.",
  },
  {
    id: "py-57",
    skillId: "python",
    difficulty: 2,
    prompt: "Construyes un informe de 100 000 líneas con `texto += linea` dentro de un bucle. ¿Qué alternativa es más eficiente?",
    options: [
      "Usar `texto = texto + linea` en lugar de `+=`",
      "Convertir cada línea a `bytes` antes de sumarla al texto",
      "Acumular en una lista y hacer `\"\".join(partes)` al final",
      "Llamar a `str()` sobre `texto` en cada vuelta del bucle",
    ],
    answer: 2,
    explanation:
      "Los strings son inmutables y concatenar repetidamente puede copiar todo el texto una y otra vez; `join` arma el resultado de una sola vez.",
  },
  {
    id: "py-58",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Para qué sirve ejecutar `pip-audit` en el pipeline de CI?",
    options: [
      "Para formatear el código según PEP 8",
      "Para actualizar todas las dependencias a la última versión",
      "Para detectar dependencias con vulnerabilidades conocidas",
      "Para medir la cobertura de los tests",
    ],
    answer: 2,
    explanation:
      "`pip-audit` compara las versiones instaladas o declaradas con bases de datos de vulnerabilidades publicadas.",
  },
  {
    id: "py-59",
    skillId: "python",
    difficulty: 2,
    prompt: "Un proyecto funciona en tu máquina pero falla en CI con otra versión de una librería. ¿Qué lo evita?",
    options: [
      "Fijar solo la versión de Python en el README del proyecto",
      "Instalar desde un lockfile (`uv.lock`) con versiones exactas",
      "Borrar la caché de pip antes de cada build en CI",
      "Usar siempre la última versión publicada de cada paquete",
    ],
    answer: 1,
    explanation:
      "El lockfile registra las versiones exactas resueltas, de modo que todos los entornos instalan lo mismo.",
  },
  {
    id: "py-60",
    skillId: "python",
    difficulty: 2,
    prompt: "¿Cuánto tarda aproximadamente esto si `a()` y `b()` esperan 1 segundo de red cada una?\n\n`await a()\nawait b()`",
    options: [
      "Alrededor de 1 segundo, porque `await` las lanza en paralelo",
      "Casi nada: `await` no espera a la red",
      "Unos 2 segundos, porque asyncio usa un hilo por corrutina",
      "Unos 2 segundos, porque se esperan una tras otra",
    ],
    answer: 3,
    explanation:
      "Cada `await` espera a que termine la corrutina antes de seguir; para solaparlas usa `asyncio.gather` o un `TaskGroup`.",
  },
  {
    id: "py-61",
    skillId: "python",
    difficulty: 3,
    prompt: "¿Qué ocurre con `t = (1, [2]); t[1].append(3); print(t)`?",
    options: [
      "Lanza `TypeError` porque la tupla es inmutable",
      "Imprime `(1, [2])` porque se modificó una copia",
      "Imprime `(1, [2, 3])`",
      "Imprime `(1, [2], 3)`",
    ],
    answer: 2,
    explanation:
      "La tupla no puede cambiar qué objetos contiene, pero si uno es mutable, como una lista, ese objeto sí puede modificarse.",
  },
  {
    id: "py-62",
    skillId: "python",
    difficulty: 3,
    prompt: "Escribes una librería que otros equipos importarán. ¿Cómo deberías configurar el logging?",
    options: [
      "Llamar a `logging.basicConfig(level=DEBUG)` al importarse",
      "Usar `print` para no depender del módulo `logging`",
      "Usar `logging.getLogger(__name__)` y que la app configure",
      "Crear un archivo de log propio en el directorio actual",
    ],
    answer: 2,
    explanation:
      "Una librería solo emite mensajes con su logger; decidir niveles, formato y destino corresponde a la aplicación que la usa.",
  },
  {
    id: "py-63",
    skillId: "python",
    difficulty: 3,
    prompt: "Comparas `pedido.creado < datetime.now(timezone.utc)` y obtienes `TypeError`. ¿Cuál es la causa más probable?",
    options: [
      "Los objetos `datetime` no pueden compararse con `<`",
      "`timezone.utc` debe importarse desde `zoneinfo` para comparar",
      "Uno de los `datetime` tiene microsegundos y el otro no",
      "`pedido.creado` es un `datetime` ingenuo, sin zona",
    ],
    answer: 3,
    explanation:
      "Python no compara fechas ingenuas con fechas conscientes de zona; normaliza todas a UTC con zona al leerlas.",
  },
  {
    id: "py-64",
    skillId: "python",
    difficulty: 3,
    prompt: "Quieres que tu función acepte cualquier objeto con un método `leer() -> bytes`, sin obligar a heredar de nada. ¿Qué usas?",
    options: [
      "Una clase base abstracta de la que todos deben heredar",
      "Un `typing.Protocol` con ese método",
      "Anotar el parámetro como `object` y usar `hasattr`",
      "Un `TypedDict` con una clave `leer`",
    ],
    answer: 1,
    explanation:
      "Con `Protocol`, el chequeador acepta cualquier tipo que tenga los métodos requeridos, sin herencia explícita.",
  },
  {
    id: "py-65",
    skillId: "python",
    difficulty: 3,
    prompt: "Un endpoint asyncio redimensiona imágenes con código Python puro y la API entera se vuelve lenta. ¿Qué cambio arregla el problema?",
    options: [
      "Envolver la función en `async def` para que deje de bloquear",
      "Añadir `await asyncio.sleep(0)` antes de cada redimensionado de imagen",
      "Lanzar más corrutinas con `gather` para repartir el cálculo",
      "Pasar el cálculo a un `ProcessPoolExecutor` vía `run_in_executor`",
    ],
    answer: 3,
    explanation:
      "El trabajo CPU-bound bloquea el bucle de eventos aunque esté en una corrutina; un pool de procesos lo saca del hilo del bucle y evita el GIL.",
  },
  {
    id: "py-66",
    skillId: "python",
    difficulty: 3,
    prompt: "En un handler async escribes `enviar_email(usuario)` sin `await`, siendo `enviar_email` una `async def`. ¿Qué ocurre?",
    options: [
      "Se crea la corrutina pero no se ejecuta, con un `RuntimeWarning`",
      "Se envía el email en segundo plano cuando el bucle quede libre",
      "Se envía de forma síncrona y bloquea el handler hasta terminar",
      "Lanza un `SyntaxError` al importar el módulo del handler",
    ],
    answer: 0,
    explanation:
      "Llamar a una función async solo crea un objeto corrutina; hay que esperarla o programarla como tarea para que corra.",
  },
  {
    id: "py-67",
    skillId: "python",
    difficulty: 3,
    prompt: "Un test de `es_fin_de_semana()` pasa de lunes a viernes y falla el sábado. ¿Cuál es la mejor corrección?",
    options: [
      "Marcar el test con `@pytest.mark.skip` los fines de semana",
      "Repetir el test hasta que pase",
      "Calcular el resultado esperado con la misma lógica del código",
      "Hacer que la función reciba la fecha o un reloj inyectable",
    ],
    answer: 3,
    explanation:
      "Inyectar la fecha hace el test determinista; repetir la lógica en el test solo replica el bug.",
  },
  {
    id: "py-68",
    skillId: "python",
    difficulty: 3,
    prompt: "Este código tarda minutos con 50 000 ids. ¿Qué cambio lo acelera más?\n\n`vistos = []\nfor i in ids:\n    if i not in vistos:\n        vistos.append(i)`",
    options: [
      "Usar un `set` para `vistos`: en lista, `in` es O(n)",
      "Cambiar el `for` por un `while` que recorra con índice",
      "Ordenar `ids` antes del bucle sin cambiar nada más",
      "Usar `vistos += [i]` en lugar de `vistos.append(i)`",
    ],
    answer: 0,
    explanation:
      "Con lista, cada `in` recorre todo lo visto y el total es cuadrático; en un conjunto la pertenencia es O(1) en promedio.",
  },
  {
    id: "py-69",
    skillId: "python",
    difficulty: 3,
    prompt: "¿Qué problema tiene `cur.execute(f\"SELECT * FROM usuarios WHERE email = '{email}'\")` con `sqlite3`?",
    options: [
      "Inyección SQL; se arregla con parámetros: `email = ?`",
      "Es lento porque las f-strings no se cachean entre consultas",
      "Falla con emails que tengan letras en mayúsculas",
      "`sqlite3` no admite comillas simples dentro de las consultas",
    ],
    answer: 0,
    explanation:
      "Interpolar datos del usuario en SQL permite alterar la consulta; los parámetros envían el valor por separado y el driver lo escapa.",
  },
  {
    id: "py-70",
    skillId: "python",
    difficulty: 3,
    prompt: "Un servicio recibe objetos serializados de clientes y hace `pickle.loads(datos)`. ¿Cuál es el riesgo?",
    options: [
      "Ninguno, siempre que los datos lleguen por HTTPS",
      "Solo que consume bastante más memoria que JSON",
      "Un pickle malicioso puede ejecutar código al cargarse",
      "Que los objetos pierdan sus métodos al deserializarse",
    ],
    answer: 2,
    explanation:
      "Deserializar pickle puede invocar cualquier callable; con datos no confiables usa formatos como JSON y valida su estructura.",
  },
  {
    id: "py-71",
    skillId: "python",
    difficulty: 3,
    prompt: "Tu app lee `DB_URL = os.environ.get(\"DB_URL\", \"\")` y en producción falla tarde, en la primera consulta. ¿Qué es mejor?",
    options: [
      "Poner la URL real de producción como valor por defecto",
      "Validar la configuración al arrancar y fallar si falta",
      "Capturar el error de conexión y reintentar sin ningún límite",
      "Leer la variable de nuevo en cada consulta por si aparece",
    ],
    answer: 1,
    explanation:
      "Fallar al inicio con un mensaje claro evita desplegar un servicio que parece sano pero no funciona.",
  },
  {
    id: "py-72",
    skillId: "python",
    difficulty: 3,
    prompt: "En un `Dockerfile` para una app Python, ¿por qué se copian `pyproject.toml` y `uv.lock` e instalan dependencias antes de copiar el código?",
    options: [
      "Porque uv no puede leer el lockfile si ya hay código copiado",
      "Para que la imagen final no incluya las dependencias",
      "Porque Docker copia los archivos siempre en orden alfabético",
      "Para reutilizar en caché la capa de dependencias",
    ],
    answer: 3,
    explanation:
      "Docker reconstruye desde la primera capa que cambia; si las dependencias se instalan antes, editar el código no obliga a reinstalarlas.",
  },
  {
    id: "py-73",
    skillId: "python",
    difficulty: 3,
    prompt: "¿Qué riesgo tiene `subprocess.run(f\"convert {nombre} salida.png\", shell=True)` si `nombre` viene del usuario?",
    options: [
      "Ninguno, porque `subprocess` escapa todos los argumentos por ti",
      "Solo que el comando no funciona igual en Windows",
      "Inyección de comandos; usa una lista de argumentos sin shell",
      "Que la salida del comando se pierde al usar `shell=True`",
    ],
    answer: 2,
    explanation:
      "Con `shell=True` el texto lo interpreta la shell, y algo como `x; rm -rf ~` ejecutaría otro comando. Con una lista no hay shell de por medio.",
  },
  {
    id: "py-74",
    skillId: "python",
    difficulty: 3,
    prompt: "Defines `__eq__` en una clase normal (no dataclass) y después `{Punto(1, 2)}` lanza `TypeError: unhashable type`. ¿Por qué?",
    options: [
      "Los objetos de clases propias nunca son hashables",
      "`__eq__` debe devolver un `int` en lugar de un `bool`",
      "Definir `__eq__` sin `__hash__` deja `__hash__` en `None`",
      "Los conjuntos solo aceptan instancias de tipos integrados",
    ],
    answer: 2,
    explanation:
      "Python desactiva el hash heredado para no romper la regla de que objetos iguales tengan el mismo hash; implementa `__hash__` con los mismos campos.",
  },
  {
    id: "py-75",
    skillId: "python",
    difficulty: 3,
    prompt: "Al arrancar ves `ImportError: cannot import name 'Cliente' from partially initialized module 'app.modelos'`. ¿Qué indica?",
    options: [
      "Que al paquete `app` le falta el archivo `__init__.py`",
      "Una importación circular entre dos módulos",
      "Que `Cliente` está mal escrito dentro del módulo",
      "Que el entorno virtual del proyecto no está activado",
    ],
    answer: 1,
    explanation:
      "El módulo se importó mientras aún se estaba inicializando; mueve lo compartido a otro módulo o importa dentro de la función.",
  },
];

export default questions;
