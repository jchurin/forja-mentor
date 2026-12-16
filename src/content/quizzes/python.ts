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
      "La lista se copia en cada llamada y es lenta",
      "La lista por defecto se crea una sola vez y se comparte entre todas las llamadas",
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
      "Para ejecutar Python en una máquina virtual",
      "Para aislar las dependencias de cada proyecto y evitar conflictos de versiones",
      "Para compilar Python a código máquina",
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
      "Python lanza un TypeError antes de ejecutar la función",
      "Python convierte los strings a float automáticamente",
      "El intérprete no comprueba las anotaciones; solo un chequeador como mypy o Pyright lo detectaría",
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
      "Que el archivo se lee completo en memoria",
      "Que el archivo se abre en modo binario",
      "Que el archivo nunca lanza excepciones",
      "Que el archivo se cierra al salir del bloque, incluso si ocurre una excepción",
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
      "Hace que el decorador se ejecute más rápido",
      "Permite que el decorador acepte argumentos",
      "Conserva el nombre, el docstring y otros metadatos de la función original en el envoltorio",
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
      "`items: list[str] = list`",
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
      "Lanza la nueva excepción guardando la original como causa (`__cause__`), visible en la traza",
      "Ignora la excepción original y la borra de la traza",
      "Relanza `e` sin cambios",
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
      "asyncio con un `TaskGroup` y un `Semaphore` para limitar la concurrencia",
      "Un bucle secuencial con `time.sleep` entre peticiones",
      "Hilos sin límite, uno por URL",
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
      "`monkeypatch` no funciona con librerías de terceros",
      "Hay que parchear donde se usa el nombre: `tienda.pagos.post`, porque el módulo ya tiene su propia referencia",
      "`httpx.post` es inmutable y no se puede reemplazar",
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
      "Escala linealmente con el número de núcleos",
      "Es más rápido porque el GIL se libera durante los bucles",
      "Apenas mejora, porque solo un hilo ejecuta bytecode a la vez; conviene usar procesos o código nativo",
      "Falla con `RuntimeError` porque los hilos no se permiten",
    ],
    answer: 2,
    explanation:
      "El GIL serializa la ejecución de bytecode Python; para CPU-bound usa `ProcessPoolExecutor`, NumPy o una compilación free-threaded tras medir.",
  },
];

export default questions;
