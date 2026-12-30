import type { Lesson } from "../../types";

/** Python: Código profesional y En producción (lecciones 17–24). Ver docs/curriculum/python.md */
const lessons: Lesson[] = [
  {
    slug: "python-closures-y-decoradores",
    title: "Funciones como valores, closures y decoradores",
    summary: "Trata funciones como valores, captura estado con closures y escribe decoradores que agregan comportamiento sin tocar el código original.",
    skillId: "python",
    level: "intermedio",
    minutes: 9,
    module: "Código profesional",
    objective: "leer y escribir un decorador simple con `functools.wraps` y explicar qué es una closure.",
    blocks: [
      {
        type: "p",
        text: "Tu jefa quiere saber cuánto tarda cada una de las diez funciones que generan informes. Podrías agregar a cada una las mismas cuatro líneas para medir el tiempo, pero sería repetir código diez veces y ensuciar funciones que no tienen nada que ver con medir. Python tiene una forma de envolverlas sin tocarlas.",
      },
      {
        type: "term",
        term: "Función de primera clase",
        definition: "que las funciones son valores como cualquier otro: se guardan en variables, se pasan como argumento y se devuelven desde otras funciones.",
      },
      { type: "h2", text: "Funciones que recuerdan: closures" },
      {
        type: "p",
        text: "Ya pasaste una función como valor al usar `key=` en `sorted`. Una función también puede **crear y devolver** otra función. Cuando la función interna usa variables de la externa, las recuerda aunque la externa ya haya terminado. Eso se llama closure.",
      },
      {
        type: "code",
        lang: "python",
        code: `def crear_contador():
    cuenta = 0
    def siguiente() -> int:
        nonlocal cuenta        # vamos a modificar la variable de afuera
        cuenta += 1
        return cuenta
    return siguiente

turnos = crear_contador()
print(turnos(), turnos(), turnos())   # 1 2 3
otro = crear_contador()
print(otro())                         # 1: cada contador tiene su cuenta`,
        caption: "siguiente recuerda la variable cuenta de la llamada que la creó.",
      },
      {
        type: "term",
        term: "Closure",
        definition: "una función que recuerda las variables del lugar donde fue creada y puede seguir usándolas después.",
      },
      {
        type: "p",
        text: "`nonlocal` avisa que `cuenta` es la variable de la función de afuera; sin él, `cuenta += 1` intentaría crear una variable local nueva y fallaría. Cada llamada a `crear_contador()` crea su propia `cuenta`, por eso `otro` empieza de nuevo en 1.",
      },
      {
        type: "check",
        question: "Creas funciones en un bucle: `fs = [lambda: i for i in range(3)]`. ¿Qué devuelve `[f() for f in fs]`?",
        options: [
          "`[0, 1, 2]`, porque cada función guardó el valor que tenía `i` en el momento de crearse.",
          "`[2, 2, 2]`: las closures recuerdan la **variable** `i`, no su valor, y al llamarlas `i` ya vale 2.",
          "Un error, porque `i` ya no existe cuando termina la comprehension y las funciones ya no pueden encontrarla.",
        ],
        answer: 1,
        explanation: "Las tres funciones miran la misma variable `i`, que al final del bucle vale 2. Para fijar el valor de cada vuelta, pásalo como valor por defecto: `lambda i=i: i`.",
      },
      { type: "h2", text: "Decoradores: envolver sin tocar" },
      {
        type: "term",
        term: "Decorador",
        definition: "una función que recibe otra función y devuelve una versión envuelta con comportamiento extra, como medir el tiempo o reintentar si falla. Se aplica con `@nombre` encima de un `def`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la funda de un celular. El teléfono sigue siendo el mismo y hace lo mismo, pero la funda le agrega algo: protección, un soporte, una tarjetera. Un decorador es una funda para funciones: la función original no cambia, pero ahora mide su tiempo o registra cada llamada.",
      },
      {
        type: "code",
        lang: "python",
        code: `import functools
import time

def cronometrar(func):
    @functools.wraps(func)             # conserva el nombre y la documentación
    def envoltorio(*args, **kwargs):
        inicio = time.perf_counter()
        try:
            return func(*args, **kwargs)
        finally:
            print(f"{func.__name__} tardó {time.perf_counter() - inicio:.3f} s")
    return envoltorio

@cronometrar                           # equivale a: informe = cronometrar(informe)
def informe(mes: int) -> str: ...`,
        caption: "envoltorio recibe cualquier argumento, llama a la función original y mide cuánto tardó.",
      },
      {
        type: "p",
        text: "Lee de afuera hacia adentro: `cronometrar` recibe la función y devuelve `envoltorio`, una closure que recuerda `func`. Cada vez que alguien llama a `informe(5)`, en realidad corre `envoltorio`, que toma la hora, llama a la función original con los mismos argumentos y, al final, muestra el tiempo. `*args, **kwargs` le permite aceptar cualquier combinación de argumentos.",
      },
      {
        type: "p",
        text: "`functools.wraps` copia el nombre y el docstring de la función original al envoltorio. Sin él, en los logs y tracebacks tu función aparecería como `envoltorio`, y herramientas como pytest o Flask se pueden confundir. Un decorador con parámetros, como `@reintentar(veces=3)`, agrega un nivel más: una función que recibe la configuración y devuelve el decorador.",
      },
      {
        type: "list",
        items: [
          "`@functools.cache` guarda el resultado de cada llamada y lo reutiliza si se repiten los argumentos.",
          "`@property`, `@classmethod` y `@dataclass`, que ya usaste, también son decoradores.",
          "`@contextlib.contextmanager` convierte una función con `yield` en algo usable con `with`.",
          "Los frameworks los usan mucho: `@app.get(\"/\")` en FastAPI o `@pytest.fixture` en tests.",
        ],
      },
      {
        type: "try",
        prompt: "Piensa un decorador `@registrar` que imprima «llamando a X con (args)» antes de ejecutar la función. ¿Qué cambiarías de `cronometrar`?",
        answer: "La misma forma: `def registrar(func):`, adentro `@functools.wraps(func)` y `def envoltorio(*args, **kwargs):`, que hace `print(f\"llamando a {func.__name__} con {args}\")` y después `return func(*args, **kwargs)`. No hace falta `try/finally`, porque no hay nada que medir al final.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico al escribir un decorador: olvidar el `return` delante de `func(*args, **kwargs)`. La función decorada sigue corriendo, pero siempre devuelve `None`, y el error aparece lejos, donde se usa el resultado.",
      },
      {
        type: "check",
        question: "Una función `tipo_de_cambio(moneda)` consulta una API lenta y se llama cientos de veces por minuto con las mismas monedas. El valor puede quedar desactualizado unos minutos sin problema. ¿Qué te da `@functools.cache`, y qué cuidado tiene?",
        options: [
          "Hace la API más rápida, porque `cache` mantiene abierta la conexión entre llamadas; no tiene ningún cuidado especial.",
          "Reutiliza el resultado de cada moneda ya consultada, pero lo guarda para siempre: si debe refrescarse, necesitas una caché con vencimiento.",
          "Nada útil: `cache` solo funciona con argumentos numéricos, y `moneda` es un texto como «USD» o «EUR».",
        ],
        answer: 1,
        explanation: "`cache` evita repetir la llamada para argumentos ya vistos, pero no vence nunca: el tipo de cambio quedaría congelado hasta reiniciar el programa. Sirve tal cual para funciones puras; para datos que cambian, hace falta una caché con tiempo de vida.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste `yield` de pasada, en `contextmanager`. En la próxima lección vas a entenderlo a fondo: los generadores, que producen datos de a uno y permiten procesar archivos gigantes con muy poca memoria.",
      },
    ],
    keyTakeaways: [
      "Las funciones son valores: se pasan, se devuelven y se guardan.",
      "Una closure recuerda las variables de donde fue creada; usa `nonlocal` para modificarlas.",
      "Un decorador envuelve una función para agregarle comportamiento; usa siempre `functools.wraps`.",
      "El envoltorio debe aceptar `*args, **kwargs` y devolver el resultado de la función original.",
    ],
  },
  {
    slug: "python-generadores-e-iteradores",
    title: "Generadores: datos de a uno",
    summary: "Procesa archivos enormes y secuencias largas con poca memoria usando generadores, yield, expresiones generadoras e itertools.",
    skillId: "python",
    level: "intermedio",
    minutes: 7,
    module: "Código profesional",
    objective: "procesar archivos enormes con generadores sin llenar la memoria.",
    blocks: [
      {
        type: "p",
        text: "Tienes un archivo de logs de 5 GB y quieres los primeros diez errores. Si lo cargas entero en una lista, tu programa se queda sin memoria o tarda minutos antes de mostrar nada. Lo que necesitas es leer de a una línea, quedarte con lo que sirve y detenerte cuando tengas suficiente.",
      },
      {
        type: "term",
        term: "Iterable",
        definition: "cualquier cosa que se puede recorrer con un `for`: listas, textos, diccionarios, archivos. Por detrás, el `for` le pide el siguiente elemento con `next()` hasta que no quedan más.",
      },
      {
        type: "term",
        term: "Generador",
        definition: "una función que usa `yield` en lugar de `return`. Entrega valores de a uno, solo cuando se los piden, y se pausa entre uno y otro.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos formas de servir panqueques. Una: el cocinero hace los cien, los apila y recién entonces sirve; necesitas una mesa enorme y esperas mucho. Otra: los hace de a uno mientras los vas pidiendo y para cuando dices «basta». El generador es el segundo cocinero.",
      },
      { type: "h2", text: "yield: producir bajo demanda" },
      {
        type: "code",
        lang: "python",
        code: `def leer_errores(ruta: str):
    with open(ruta, encoding="utf-8") as f:
        for linea in f:
            if "ERROR" in linea:
                yield linea.strip()     # entrega una línea y se pausa aquí

errores = leer_errores("app.log")       # todavía no leyó nada
print(next(errores))                    # lee hasta encontrar el primer error
for e in errores:                       # sigue desde donde quedó
    print(e)`,
        caption: "Cada next() reanuda la función hasta el próximo yield.",
      },
      {
        type: "p",
        text: "Llamar a `leer_errores(...)` no ejecuta nada todavía: devuelve un generador. Cada vez que le pides un valor, con `next()` o en un `for`, la función corre hasta el próximo `yield`, entrega la línea y queda pausada, recordando dónde estaba. Así, en memoria hay una sola línea a la vez, sin importar el tamaño del archivo.",
      },
      {
        type: "check",
        question: "Guardas `errores = leer_errores(\"app.log\")`, lo recorres con un `for` para contarlos y después lo recorres otra vez para mostrarlos. El segundo `for` no muestra nada. ¿Por qué?",
        options: [
          "Porque el archivo `app.log` se borró o se vació después del primer recorrido, y el segundo ya no encuentra líneas.",
          "Porque un generador se agota: una vez entregados sus valores, no vuelve a empezar. Llama de nuevo a `leer_errores` o guarda una lista.",
          "Porque `for` no funciona bien con generadores: solo recorre listas y tuplas de forma confiable.",
        ],
        answer: 1,
        explanation: "Un generador es de un solo uso. Si necesitas los datos varias veces y caben en memoria, conviértelos en lista con `list(...)`; si no, vuelve a crear el generador.",
      },
      { type: "h2", text: "Combinar piezas perezosas" },
      {
        type: "term",
        term: "Evaluación perezosa",
        definition: "calcular cada valor recién cuando se necesita, en lugar de calcularlos todos de antemano.",
      },
      {
        type: "code",
        lang: "python",
        code: `from itertools import batched, islice

primeros_10 = list(islice(leer_errores("app.log"), 10))   # y deja de leer

total = sum(1 for _ in leer_errores("app.log"))           # cuenta sin guardar

for lote in batched(range(7), 3):
    print(lote)                 # (0, 1, 2)  (3, 4, 5)  (6,)`,
        caption: "islice corta un generador; batched lo agrupa en lotes (Python 3.12 o más nuevo).",
      },
      {
        type: "p",
        text: "Una **expresión generadora** es como una comprehension con paréntesis: `sum(1 for _ in ...)` cuenta sin armar una lista. `itertools` tiene piezas listas para combinar generadores: `islice` toma los primeros N, `chain` encadena varios, y `batched` agrupa en lotes, muy útil para mandar datos a una API o una base de a cien registros.",
      },
      {
        type: "compare",
        caption: "Lista frente a generador",
        columns: ["Lista `[...]`", "Generador `(...)` o `yield`"],
        rows: [
          { label: "Memoria", values: ["Guarda todos los elementos a la vez", "Uno por vez"] },
          { label: "Recorrerlo de nuevo", values: ["Sí, las veces que quieras", "No: se agota"] },
          { label: "Acceso por índice", values: ["Sí: `lista[5]`", "No"] },
          { label: "Ideal para", values: ["Datos chicos que reutilizas", "Archivos grandes, flujos, secuencias largas"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe un generador `pares_hasta(n)` que entregue los números pares de 0 a `n`. ¿Cómo obtendrías solo los primeros cinco de `pares_hasta(1_000_000)` sin calcular el resto?",
        answer: "`def pares_hasta(n): for i in range(0, n + 1, 2): yield i`. Para los primeros cinco: `list(islice(pares_hasta(1_000_000), 5))`, que da `[0, 2, 4, 6, 8]` y nunca calcula el sexto. El guion bajo en `1_000_000` es solo para leer mejor el número.",
      },
      {
        type: "check",
        question: "Quieres la suma de los montos de un archivo de ventas de varios GB. ¿Cuál es mejor?",
        options: [
          "`sum([monto(l) for l in archivo])`, porque las listas son más rápidas que los generadores para sumar.",
          "`sum(monto(l) for l in archivo)`: la expresión generadora no arma una lista gigante en memoria.",
          "Leer el archivo completo con `read()` y después recorrerlo, porque así se lee de una sola vez.",
        ],
        answer: 1,
        explanation: "Con corchetes, Python arma primero la lista entera en memoria y recién después suma. Con paréntesis, suma de a un valor. `read()` carga todo el archivo de una vez: lo peor para varios GB.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya es eficiente y expresivo. El próximo paso es hacerlo más seguro en equipo: anotar qué tipo de dato espera y devuelve cada función, para que una herramienta detecte errores antes de que lleguen a producción.",
      },
    ],
    keyTakeaways: [
      "Un generador usa `yield` para entregar valores de a uno, bajo demanda.",
      "Los generadores mantienen la memoria constante aunque el archivo sea enorme.",
      "Un generador se agota: no se puede recorrer dos veces.",
      "`islice`, `chain` y `batched` combinan generadores sin cargar todo en memoria.",
    ],
  },
  {
    slug: "python-type-hints-y-chequeo",
    title: "Type hints y chequeo de tipos",
    summary: "Anota funciones con type hints, maneja valores que pueden ser None, describe datos con TypedDict, Literal y Protocol, y usa mypy o Pyright.",
    skillId: "python",
    level: "intermedio",
    minutes: 9,
    module: "Código profesional",
    objective: "anotar funciones, manejar valores que pueden ser `None` y usar un chequeador de tipos para atrapar errores antes de ejecutar.",
    blocks: [
      {
        type: "p",
        text: "Son las tres de la mañana y el servicio de pagos se cae con `AttributeError: 'NoneType' object has no attribute 'upper'`. Una función que buscaba el email de un usuario devolvió `None` porque el usuario no existía, y nadie lo había previsto. Una herramienta podría haberlo marcado mientras escribías el código.",
      },
      {
        type: "term",
        term: "Anotación de tipo (type hint)",
        definition: "una indicación en el código de qué tipo de dato espera o devuelve algo, como `edad: int` o `-> str`. Python no la comprueba al ejecutar: es información para personas y herramientas.",
      },
      {
        type: "term",
        term: "Chequeador de tipos",
        definition: "una herramienta, como mypy o Pyright, que lee tu código sin ejecutarlo y avisa cuando los tipos no encajan: pasar texto donde va un número o usar algo que puede ser `None`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el corrector ortográfico de un procesador de texto. No te impide escribir mal, pero subraya en rojo antes de que envíes el documento. Las anotaciones más un chequeador hacen eso con tu código: subrayan el error antes de que llegue a producción.",
      },
      { type: "h2", text: "Lo básico: anotar y manejar None" },
      {
        type: "code",
        lang: "python",
        code: `def buscar_email(usuarios: dict[int, str], id_: int) -> str | None:
    return usuarios.get(id_)

def saludar(usuarios: dict[int, str], id_: int) -> str:
    email = buscar_email(usuarios, id_)
    # return email.upper()   <- el chequeador avisa: email puede ser None
    if email is None:
        return "Usuario desconocido"
    return email.upper()        # aquí ya sabe que email es str`,
        caption: "str | None significa «texto o nada»; después del if, el chequeador sabe que no es None.",
      },
      {
        type: "p",
        text: "Las colecciones se anotan con lo que contienen: `list[int]`, `dict[str, float]`, `tuple[int, int]`. `str | None` dice que la función puede no encontrar nada. El chequeador sigue el flujo del código: después de `if email is None: return`, sabe que `email` es texto. A eso se le llama **estrechar** el tipo, y funciona igual con `isinstance`.",
      },
      {
        type: "check",
        question: "Anotas `def doble(n: int) -> int: return n * 2` y llamas `doble(\"5\")`. ¿Qué pasa al ejecutar?",
        options: [
          "Python lanza un error de tipos antes de ejecutar la función, porque la anotación dice que `n` es `int`.",
          "Python ejecuta sin quejarse y devuelve `\"55\"`; un chequeador de tipos habría marcado la llamada.",
          "Python convierte `\"5\"` a 5 automáticamente, siguiendo la anotación, y devuelve 10.",
        ],
        answer: 1,
        explanation: "Las anotaciones no se comprueban al ejecutar. Multiplicar un texto por 2 lo repite, así que devuelve `\"55\"`. Por eso las anotaciones valen de verdad cuando un chequeador corre en tu editor y en la integración continua.",
      },
      { type: "h2", text: "Describir datos e interfaces" },
      {
        type: "code",
        lang: "python",
        code: `from typing import Literal, Protocol, TypedDict

class UsuarioJSON(TypedDict):          # la forma de un diccionario
    id: int
    email: str

Orden = Literal["asc", "desc"]          # solo estos dos valores

class Notificador(Protocol):            # cualquier objeto con este método
    def enviar(self, destino: str, mensaje: str) -> None: ...

def primero[T](items: list[T], defecto: T) -> T:   # genérico (3.12+)
    return items[0] if items else defecto`,
        caption: "TypedDict describe diccionarios; Literal restringe valores; Protocol describe una interfaz por su forma.",
      },
      {
        type: "list",
        items: [
          "`TypedDict` describe qué claves y tipos tiene un diccionario, ideal para el JSON de una API.",
          "`Literal[\"asc\", \"desc\"]` hace que el chequeador rechace `\"ascendente\"`.",
          "`Protocol` acepta cualquier clase que tenga los métodos indicados, sin heredar de nada: el `notificador` de la lección de composición.",
          "`def primero[T]` es un **genérico**: si le pasas una lista de textos, el chequeador sabe que devuelve texto.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Evita `Any`: significa «cualquier cosa» y apaga el chequeo en silencio en todo lo que toca. Si de verdad no sabes el tipo, usa `object`, que obliga a comprobar qué es antes de usarlo.",
      },
      {
        type: "try",
        prompt: "Anota esta función: `def total(precios, descuento=None)`, que recibe una lista de precios con decimales y un descuento opcional entre 0 y 1, y devuelve el total. ¿Qué tendrías que comprobar dentro antes de usar el descuento?",
        answer: "`def total(precios: list[float], descuento: float | None = None) -> float:`. Antes de usarlo, `if descuento is not None:`; si no, el chequeador avisa que podrías multiplicar por `None`. Si usas `Decimal` para dinero, cambia `float` por `Decimal` en las anotaciones.",
      },
      { type: "h2", text: "Llevarlo a un proyecto real" },
      {
        type: "p",
        text: "Activa Pyright o mypy en tu editor y córrelo en la integración continua junto con los tests: un tipo roto debería frenar un merge igual que un test roto. Empieza anotando las funciones públicas y los modelos de datos; el resto se deduce bastante bien. Para validar al ejecutar datos que llegan de afuera, Pydantic reutiliza las mismas anotaciones.",
      },
      {
        type: "check",
        question: "Tu equipo agrega un nuevo estado de pedido, `\"devuelto\"`, a un `Literal` de estados. ¿Qué gana si usa un chequeador de tipos?",
        options: [
          "Nada: los `Literal` son solo documentación para quien lee el código, y el chequeador los ignora.",
          "Que el chequeador marque dónde se pasa un estado mal escrito y, con `match` y `assert_never`, qué código no maneja el nuevo.",
          "Que Python convierta solos los estados mal escritos al valor más parecido del `Literal` cuando el programa corre.",
        ],
        answer: 1,
        explanation: "Con un `Literal`, el chequeador rechaza valores que no están en la lista. Y si usas `match` con `typing.assert_never` en el caso final, avisa qué `match` no contempla el estado nuevo: errores encontrados en el editor, no en producción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya está listo para trabajar en equipo. Ahora entras a producción: cómo hacer muchas cosas a la vez, como consultar cien APIs, sin esperar a que termine cada una. Es el tema de la concurrencia.",
      },
    ],
    keyTakeaways: [
      "Las anotaciones no se comprueban al ejecutar: su valor depende de un chequeador como mypy o Pyright.",
      "`X | None` marca lo que puede faltar; compruébalo con `is None` antes de usarlo.",
      "`TypedDict`, `Literal` y `Protocol` describen datos e interfaces con precisión.",
      "Evita `Any`; corre el chequeador en el editor y en la integración continua.",
    ],
  },
  {
    slug: "python-asyncio-y-concurrencia",
    title: "Concurrencia: asyncio, hilos y procesos",
    summary: "Distingue tareas de espera y de cálculo, usa asyncio con TaskGroup para muchas peticiones, y elige hilos o procesos según el caso.",
    skillId: "python",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "clasificar una tarea como de espera o de cálculo y elegir entre asyncio, hilos o procesos.",
    blocks: [
      {
        type: "p",
        text: "Tu programa consulta el precio de 200 productos en una API externa. Cada respuesta tarda medio segundo, así que una tras otra suman 100 segundos. Durante casi todo ese tiempo, tu programa no hace nada: solo espera. ¿Y si mandara todas las consultas a la vez y procesara las respuestas a medida que llegan?",
      },
      {
        type: "term",
        term: "Concurrencia",
        definition: "avanzar con varias tareas en el mismo período de tiempo, alternando entre ellas, en lugar de terminar una para empezar la siguiente.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mesero: toma el pedido de una mesa, lo pasa a la cocina y, mientras la comida se prepara, atiende otra mesa. No cocina más rápido, pero no se queda parado esperando. Eso es asyncio. Si lo que falta es cocinar más rápido, necesitas más cocineros: eso son los procesos.",
      },
      { type: "h2", text: "Primero, clasifica el problema" },
      {
        type: "p",
        text: "Hay dos tipos de trabajo lento. Si tu programa pasa el tiempo **esperando** (respuestas de red, la base de datos, el disco), se beneficia de asyncio o de hilos: mientras una tarea espera, avanza otra. Si pasa el tiempo **calculando** (procesar imágenes, millones de filas), necesita varios núcleos del procesador trabajando, y eso se logra con procesos.",
      },
      {
        type: "term",
        term: "GIL",
        definition: "un candado interno de Python (CPython) que deja que un solo hilo ejecute código Python a la vez. Por eso los hilos ayudan a esperar, pero no a calcular más rápido.",
      },
      {
        type: "p",
        text: "Desde Python 3.13 existe una versión opcional sin GIL, llamada free-threaded, y desde 3.14 tiene soporte oficial. Todavía no es la instalación por defecto y depende de que tus librerías sean compatibles. Si la consideras, mide antes de asumir que acelera tu caso.",
      },
      { type: "h2", text: "asyncio: muchas esperas a la vez" },
      {
        type: "code",
        lang: "python",
        code: `import asyncio
import httpx

async def precio(cliente: httpx.AsyncClient, sku: str) -> float:
    r = await cliente.get(f"https://api.ejemplo.com/precios/{sku}")
    r.raise_for_status()
    return r.json()["precio"]

async def main(skus: list[str]) -> list[float]:
    async with httpx.AsyncClient(timeout=5) as cliente:
        async with asyncio.TaskGroup() as tg:
            tareas = [tg.create_task(precio(cliente, s)) for s in skus]
    return [t.result() for t in tareas]

print(asyncio.run(main(["A1", "B2", "C3"])))`,
        caption: "Las tres consultas viajan a la vez; TaskGroup espera a todas.",
      },
      {
        type: "term",
        term: "Corrutina",
        definition: "una función definida con `async def`. Puede pausarse en cada `await` mientras espera algo, y dejar que otras corrutinas avancen.",
      },
      {
        type: "p",
        text: "`async with` es el `with` de las corrutinas: abre el cliente HTTP y lo cierra al terminar. `httpx` es una librería externa (`uv add httpx`) y `raise_for_status()` lanza un error si la API respondió con un código de error, como 404 o 500.",
      },
      {
        type: "p",
        text: "`await` significa «espero esto y, mientras tanto, que avancen las demás». `TaskGroup` lanza las tareas y espera a que terminen todas; si una falla, cancela las demás y agrupa los errores en un `ExceptionGroup`. `asyncio.run` arranca todo y se llama una sola vez. Para no saturar la API, limita cuántas consultas van a la vez con `asyncio.Semaphore`, y pon plazos con `asyncio.timeout`.",
      },
      {
        type: "check",
        question: "Dentro de una corrutina, alguien usa `time.sleep(2)` para esperar entre reintentos. ¿Qué pasa con las otras 199 consultas?",
        options: [
          "Nada: siguen avanzando mientras esta duerme, porque asyncio le da a cada corrutina su propio hilo del sistema.",
          "Todas se congelan dos segundos: `time.sleep` bloquea el único hilo de asyncio. Usa `await asyncio.sleep(2)`.",
          "Python lo convierte automáticamente en `asyncio.sleep` cuando detecta que está dentro de una corrutina.",
        ],
        answer: 1,
        explanation: "asyncio usa un solo hilo que alterna entre tareas solo en cada `await`. Una llamada que bloquea, como `time.sleep`, `requests.get` o un cálculo largo, frena a todas. Para código bloqueante inevitable existe `await asyncio.to_thread(funcion, ...)`.",
      },
      { type: "h2", text: "Hilos y procesos" },
      {
        type: "compare",
        caption: "Qué herramienta para qué trabajo",
        columns: ["Cuándo", "Herramienta"],
        rows: [
          { label: "asyncio", values: ["Muchas esperas de red con librerías async (`httpx`, `asyncpg`)", "`async def`, `await`, `TaskGroup`"] },
          { label: "Hilos", values: ["Esperas con librerías que no son async", "`ThreadPoolExecutor` de `concurrent.futures`"] },
          { label: "Procesos", values: ["Cálculo pesado en Python puro", "`ProcessPoolExecutor`: un proceso por núcleo"] },
          { label: "Cola de tareas", values: ["Trabajo que puede tardar minutos", "Celery, RQ o Dramatiq, fuera del proceso web"] },
        ],
      },
      {
        type: "p",
        text: "`concurrent.futures` da la misma interfaz para hilos y procesos: `with ThreadPoolExecutor() as pool: resultados = list(pool.map(descargar, urls))`. Cada proceso tiene su propio Python y su propio GIL, así que el cálculo se reparte entre núcleos. Con hilos, cuidado: dos hilos que modifican la misma variable pueden pisarse; protégela con `threading.Lock` o, mejor, evita compartir estado.",
      },
      {
        type: "try",
        prompt: "Clasifica cada tarea y elige herramienta: a) generar miniaturas de 10.000 fotos, b) consultar 500 webhooks de clientes, c) enviar un reporte en PDF que tarda tres minutos en generarse cuando el usuario hace clic.",
        answer: "a) Cálculo: `ProcessPoolExecutor` (o una librería que procese imágenes en código nativo). b) Espera de red: asyncio con `httpx` y un `Semaphore`, o hilos si la librería no es async. c) Algo largo disparado desde la web: una cola de tareas, para responder al usuario al instante y avisarle cuando el PDF esté listo.",
      },
      {
        type: "check",
        question: "Un compañero usa 8 hilos para un cálculo matemático pesado en Python puro y no nota ninguna mejora. ¿Por qué?",
        options: [
          "Porque 8 hilos son pocos para un cálculo tan pesado: debería usar 100 o más, uno por cada parte del trabajo.",
          "Por el GIL: en el Python habitual, solo un hilo ejecuta código Python a la vez. Para cálculo conviene `ProcessPoolExecutor`.",
          "Porque los hilos solo aceleran en Windows; en Linux y Mac Python los ejecuta uno detrás del otro.",
        ],
        answer: 1,
        explanation: "Los hilos se turnan para ejecutar código Python, así que el cálculo no se reparte. Con procesos, cada uno tiene su propio intérprete y aprovecha un núcleo distinto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El código concurrente es más difícil de razonar, y el de producción, en general, más caro de romper. Por eso lo siguiente es la red de seguridad de cualquier equipo: los tests automáticos con pytest.",
      },
    ],
    keyTakeaways: [
      "Clasifica primero: si el programa espera, asyncio o hilos; si calcula, procesos.",
      "En asyncio, `await` cede el turno; `TaskGroup` lanza tareas y espera a todas.",
      "Nunca bloquees una corrutina con `time.sleep` o librerías síncronas; usa `asyncio.to_thread`.",
      "Por el GIL, los hilos no aceleran el cálculo en Python puro; los procesos sí.",
    ],
  },
  {
    slug: "python-testing-con-pytest",
    title: "Tests con pytest",
    summary: "Escribe tests automáticos con pytest: assert, parametrize, pytest.raises, fixtures, tmp_path y monkeypatch, y decide qué testear.",
    skillId: "python",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests con pytest usando `parametrize`, fixtures y `monkeypatch`.",
    blocks: [
      {
        type: "p",
        text: "Cambias la función de cupones para agregar uno nuevo y, sin darte cuenta, rompes el cupón de bienvenida. Te enteras una semana después, por los reclamos. Revisar todo a mano después de cada cambio es imposible; lo que necesitas es que el propio código se revise solo, en segundos.",
      },
      {
        type: "term",
        term: "Test automático",
        definition: "un pedazo de código que ejecuta otro pedazo de tu programa con datos conocidos y comprueba que el resultado sea el esperado. Se corre las veces que quieras.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la lista de control que repasa un piloto antes de cada despegue: frenos, combustible, instrumentos. No confía en que «la última vez estaba bien». Los tests son esa lista para tu código, y se repasan solos cada vez que alguien cambia algo.",
      },
      { type: "h2", text: "Tus primeros tests" },
      {
        type: "code",
        lang: "python",
        code: `# tests/test_precios.py
import pytest
from tienda.precios import aplicar_cupon

@pytest.mark.parametrize(("total", "cupon", "esperado"), [
    (100, "BIENVENIDA10", 90),
    (80, "VIP25", 60),
])
def test_aplicar_cupon(total, cupon, esperado):
    assert aplicar_cupon(total, cupon) == esperado

def test_cupon_desconocido():
    with pytest.raises(ValueError, match="desconocido"):
        aplicar_cupon(100, "FALSO")`,
        caption: "Se corre con: uv run pytest. Cada fila de parametrize es un test distinto.",
      },
      {
        type: "p",
        text: "Para pytest, un test es una función que empieza con `test_`, en un archivo que empieza con `test_`. Usa `assert` normal: si falla, pytest muestra qué valor obtuvo y cuál esperaba. `parametrize` repite el mismo test con varias filas de datos, y `pytest.raises` comprueba que el código lance el error correcto, con un mensaje que contenga cierto texto.",
      },
      {
        type: "check",
        question: "El test `test_aplicar_cupon` falla con `assert 89.99 == 90`. ¿Qué te está diciendo?",
        options: [
          "Que pytest está mal instalado o desactualizado, porque compara mal los números con decimales.",
          "Que `aplicar_cupon(100, \"BIENVENIDA10\")` devolvió 89.99 y no 90: hay un error de cálculo o redondeo en la función o en el test.",
          "Que hay que cambiar el test para que espere 89.99 y listo, porque lo que devuelve la función es siempre lo correcto.",
        ],
        answer: 1,
        explanation: "pytest muestra los dos valores para que veas exactamente la diferencia. Antes de «arreglar» el test, decide cuál es el comportamiento correcto: aquí, probablemente, un problema de redondeo con `float` que `Decimal` resolvería.",
      },
      { type: "h2", text: "Fixtures: preparar y limpiar" },
      {
        type: "term",
        term: "Fixture",
        definition: "una función marcada con `@pytest.fixture` que prepara algo que los tests necesitan, como una base de datos de prueba. El test la pide poniendo su nombre como parámetro.",
      },
      {
        type: "code",
        lang: "python",
        code: `@pytest.fixture
def repo():
    conn = sqlite3.connect(":memory:")       # base de datos temporal
    yield RepositorioProductos(conn)         # esto recibe el test
    conn.close()                             # limpieza al terminar

def test_guardar_y_buscar(repo):
    repo.guardar("A1", 9.99)
    assert repo.buscar("A1") == 9.99

def test_lee_api_key(monkeypatch):
    monkeypatch.setenv("API_KEY", "clave-de-prueba")   # se deshace al final
    assert leer_api_key() == "clave-de-prueba"`,
        caption: "Lo que va antes del yield prepara; lo que va después, limpia.",
      },
      {
        type: "p",
        text: "Cada test recibe un `repo` nuevo y limpio, así los tests no dependen unos de otros. Las fixtures compartidas se guardan en `tests/conftest.py`, que pytest encuentra solo. pytest trae algunas listas para usar: `tmp_path` da una carpeta temporal distinta para cada test y `monkeypatch` cambia variables de entorno o funciones durante un test y lo deshace al terminar.",
      },
      {
        type: "term",
        term: "Mock",
        definition: "un objeto falso que reemplaza a una dependencia real, como la pasarela de pagos, para que el test no la use de verdad. `unittest.mock` los crea y registra cómo se los llamó.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Reemplaza el nombre donde se **usa**, no donde se define. Si `tienda/pagos.py` hace `from httpx import post`, tienes que parchear `tienda.pagos.post`, no `httpx.post`. Y si necesitas parchear seis cosas para probar una función, es una señal de diseño: recibe esas dependencias como parámetros.",
      },
      {
        type: "try",
        prompt: "Escribe, en palabras, tres tests para una función `costo_envio(monto)` que da 0 desde 50.000, 1.500 desde 20.000 y 3.000 para el resto. ¿Qué valores elegirías y por qué?",
        answer: "Los bordes, que es donde se esconden los errores: 50.000 (debe dar 0), 49.999 y 20.000 (deben dar 1.500), y 19.999 (debe dar 3.000). Con `parametrize` son cuatro filas de un mismo test. Agregaría un test para montos negativos según la regla que decida el equipo.",
      },
      {
        type: "check",
        question: "La función `confirmar_compra` llama a la pasarela de pagos real. ¿Cómo la testeas sin cobrar dinero de verdad en cada ejecución?",
        options: [
          "No se puede testear: una función que cobra hay que probarla a mano en producción, con una compra real de bajo monto.",
          "Reemplazando la pasarela por un mock (con `monkeypatch` o `mock.patch`) que devuelva una respuesta preparada, y verificando el monto con que se la llamó.",
          "Usando una tarjeta de prueba en la pasarela real dentro de los tests unitarios, que se conectan a internet en cada ejecución.",
        ],
        answer: 1,
        explanation: "Los tests unitarios no deben depender de servicios externos: serían lentos, frágiles y costosos. El mock permite probar tu lógica y verificar la llamada. Los entornos de prueba de la pasarela se reservan para unos pocos tests de integración.",
      },
      { type: "h2", text: "Qué testear y cuánto" },
      {
        type: "p",
        text: "Piensa en una pirámide: muchos tests unitarios rápidos sobre la lógica, como precios y reglas de negocio; algunos de integración con una base de datos real; y pocos de punta a punta para los flujos críticos, como comprar. `pytest-cov` mide qué líneas no tocó ningún test; úsalo para encontrar huecos, no como un número que perseguir.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests que te cubren, puedes cambiar el código con confianza. Eso es justo lo que necesitas para la próxima lección: hacer más rápido un programa lento sin romper lo que ya funciona.",
      },
    ],
    keyTakeaways: [
      "Un test de pytest es una función `test_...` con `assert`; se corren con `uv run pytest`.",
      "`parametrize` prueba muchos casos con un solo test; `pytest.raises` comprueba errores.",
      "Las fixtures preparan y limpian; `tmp_path` y `monkeypatch` vienen incluidas.",
      "Reemplaza servicios externos con mocks, y parchea el nombre donde se usa.",
    ],
  },
  {
    slug: "python-rendimiento-medir-y-optimizar",
    title: "Rendimiento: medir antes de optimizar",
    summary: "Encuentra dónde se va el tiempo con timeit, cProfile y py-spy, y aplica las optimizaciones que más rinden en Python.",
    skillId: "python",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "encontrar con un profiler dónde se va el tiempo y aplicar las optimizaciones que más rinden.",
    blocks: [
      {
        type: "p",
        text: "El informe nocturno tarda 40 minutos y un compañero propone reescribirlo entero en otro lenguaje «porque Python es lento». Antes de tirar meses de trabajo, hay una pregunta más barata: ¿en qué se van esos 40 minutos? Muchas veces la respuesta es una sola línea.",
      },
      {
        type: "term",
        term: "Profiler",
        definition: "una herramienta que mide, mientras tu programa corre, cuánto tiempo pasa en cada función. Te dice dónde está el cuello de botella.",
      },
      {
        type: "term",
        term: "Cuello de botella",
        definition: "la parte del programa que más tiempo consume y frena a todo lo demás. Optimizar otra cosa casi no cambia el tiempo total.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un médico: antes de operar, pide análisis. Operar «por si acaso» es riesgoso y puede no curar nada. Optimizar sin medir es lo mismo: complicas el código en un lugar que quizá ni pesaba.",
      },
      { type: "h2", text: "Medir" },
      {
        type: "code",
        lang: "bash",
        code: `# ¿Qué funciones consumen más tiempo?
python -m cProfile -s cumulative informe.py | head -n 20

# Comparar dos variantes de una expresión
python -m timeit -s "vip = list(range(10_000))" "9_999 in vip"
python -m timeit -s "vip = set(range(10_000))" "9_999 in vip"

# Mirar un proceso que ya está corriendo, sin detenerlo
py-spy top --pid 4312`,
        caption: "cProfile viene con Python; py-spy se instala aparte y sirve para procesos en producción.",
      },
      {
        type: "p",
        text: "`cProfile` ejecuta tu programa y lista las funciones ordenadas por tiempo. `timeit` repite una expresión muchas veces y te dice cuánto tarda, ideal para comparar dos formas de hacer lo mismo. `py-spy` espía un proceso que ya está corriendo, sin modificarlo. Si pruebas el ejemplo, la búsqueda en el conjunto será muchísimo más rápida que en la lista.",
      },
      {
        type: "check",
        question: "El profiler muestra que el informe pasa el 90 % del tiempo esperando respuestas de la base de datos. ¿Qué conviene optimizar primero?",
        options: [
          "Los bucles de Python que arman el texto del informe, porque Python es lento para manejar strings.",
          "Las consultas: cuántas se hacen, si se pueden agrupar y si tienen los índices adecuados.",
          "Reescribir el programa en otro lenguaje.",
        ],
        answer: 1,
        explanation: "Aunque los bucles fueran instantáneos, ganarías como mucho un 10 %. El tiempo está en la base de datos, y otro lenguaje esperaría lo mismo. Se optimiza el cuello de botella que muestran las mediciones.",
      },
      { type: "h2", text: "Las optimizaciones que más rinden" },
      {
        type: "list",
        items: [
          "**La estructura de datos correcta**: buscar en un `set` o `dict` es casi instantáneo; en una lista, recorre todo.",
          "**Menos viajes**: agrupa consultas y evita hacer una por cada elemento de un bucle (el «problema N+1»).",
          "**No repetir cálculos**: guarda resultados con `functools.cache` o calcula una vez fuera del bucle.",
          "**Las funciones integradas**: `sum`, `sorted` y `collections` están escritas en C.",
          "**Datos numéricos masivos**: NumPy o Polars hacen en C lo que un bucle de Python haría lento.",
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `# Antes: búsqueda en lista y texto que se concatena en cada vuelta
def informe_lento(pedidos, vip):
    salida = ""
    for p in pedidos:
        if p["cliente"] in vip:              # vip es una lista
            salida += f"{p['id']};{p['total']}\\n"
    return salida

# Después: búsqueda en conjunto y join una sola vez
def informe(pedidos, vip):
    vip = set(vip)
    return "".join(f"{p['id']};{p['total']}\\n" for p in pedidos if p["cliente"] in vip)`,
        caption: "Mismo resultado, mucho menos trabajo cuando hay miles de pedidos.",
      },
      {
        type: "p",
        text: "El cambio grande no es un truco, es la estructura: `set(vip)` convierte miles de recorridos en búsquedas instantáneas. Y `\"\".join(...)` arma el texto final una sola vez, en lugar de crear un texto nuevo en cada vuelta. Además, actualizar a una versión reciente de Python suele dar mejoras de velocidad sin cambiar tu código.",
      },
      {
        type: "try",
        prompt: "Un endpoint muestra 50 pedidos y, para cada uno, hace una consulta para traer el nombre del cliente. ¿Cuántas consultas hace? ¿Cómo lo reducirías?",
        answer: "51 consultas: una para los pedidos y una por cada pedido. Es el problema N+1. Se reduce a dos (o a una) trayendo todos los clientes necesarios de una vez, por ejemplo con `WHERE id IN (...)` o un `JOIN`, y armando un diccionario id → cliente para buscarlos en memoria.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Optimizar casi siempre agrega complejidad. Hazlo solo donde el profiler lo señala, deja un test que asegure que el resultado no cambió y mide de nuevo para confirmar que valió la pena.",
      },
      {
        type: "check",
        question: "Una función revisa 200.000 ventas y, para cada una, pregunta `if venta.sku in skus_en_oferta`, donde `skus_en_oferta` es una lista de 30.000 elementos. ¿Cuál es el cambio más simple y efectivo?",
        options: [
          "Convertir `skus_en_oferta` en un conjunto antes del bucle.",
          "Usar hilos para revisar varias ventas a la vez y repartir el trabajo.",
          "Ordenar las ventas por SKU antes de revisarlas.",
        ],
        answer: 0,
        explanation: "Cada `in` sobre la lista puede recorrer 30.000 elementos, y eso se repite 200.000 veces. Con un conjunto, cada búsqueda es inmediata. Los hilos no aceleran cálculo en Python por el GIL, y ordenar no cambia cómo busca `in`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un programa rápido que se puede atacar no sirve. En la próxima lección vas a ver las trampas de seguridad propias de Python: funciones que parecen inocentes y, con datos de un usuario, le abren la puerta a un atacante.",
      },
    ],
    keyTakeaways: [
      "No optimices sin medir: usa `cProfile`, `timeit` o `py-spy`.",
      "Optimiza el cuello de botella; mejorar lo demás casi no cambia el total.",
      "Las mayores ganancias vienen de la estructura de datos correcta y de hacer menos viajes.",
      "Después de optimizar, comprueba con tests que el resultado no cambió y vuelve a medir.",
    ],
  },
  {
    slug: "python-seguridad-y-dependencias",
    title: "Seguridad en Python",
    summary: "Evita las trampas de seguridad de Python: eval, pickle, shell=True, SQL armado a mano, aleatoriedad insegura, contraseñas y dependencias.",
    skillId: "python",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "reconocer y corregir los usos peligrosos de `eval`, `pickle`, `shell=True`, SQL armado a mano y aleatoriedad insegura.",
    blocks: [
      {
        type: "p",
        text: "Tu app tiene una calculadora: el usuario escribe «2 + 3» y el código hace `eval(texto)`. Funciona perfecto, hasta que alguien escribe una línea que borra archivos del servidor y `eval` la ejecuta sin dudar. El problema no era la calculadora: era confiar en lo que escribe un desconocido.",
      },
      {
        type: "term",
        term: "Inyección",
        definition: "un ataque en el que un dato que debería ser solo texto termina ejecutado como código o como comando: en Python, en SQL o en la terminal del servidor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un empleado que obedece cualquier nota que encuentra en la bandeja de entrada, sin fijarse quién la escribió. Si un cliente deja una nota que dice «abre la caja fuerte», la abre. Las funciones peligrosas de esta lección son ese empleado: ejecutan lo que reciben.",
      },
      { type: "h2", text: "Datos que se ejecutan" },
      {
        type: "code",
        lang: "python",
        code: `import secrets
import sqlite3
import subprocess

conn = sqlite3.connect("tienda.db")
email = input("Email: ")
# MAL: conn.execute(f"SELECT * FROM usuarios WHERE email = '{email}'")
fila = conn.execute("SELECT * FROM usuarios WHERE email = ?", (email,)).fetchone()

archivo = input("Archivo: ")
# MAL: subprocess.run(f"convert {archivo} salida.png", shell=True)
subprocess.run(["convert", archivo, "salida.png"], check=True)

token = secrets.token_urlsafe(32)    # para enlaces de reseteo; nunca random`,
        caption: "El dato viaja aparte del código: la base de datos y el sistema nunca lo interpretan como instrucciones.",
      },
      {
        type: "p",
        text: "En SQL, el `?` es un **parámetro**: el email viaja separado de la consulta y nunca se interpreta como SQL. Con `subprocess`, pasar una lista de argumentos en lugar de un texto con `shell=True` evita que un nombre de archivo como `x; rm -rf ~` se ejecute como comando. En los dos casos, la regla es la misma: nunca armes código con datos del usuario.",
      },
      {
        type: "check",
        question: "Un compañero arma la consulta con `f\"SELECT * FROM productos WHERE nombre = '{busqueda}'\"`. ¿Por qué es peligroso?",
        options: [
          "Porque las f-strings son lentas para armar SQL y la consulta tarda más cuando hay muchos productos.",
          "Porque alguien puede escribir algo como `' OR '1'='1` y cambiar el sentido de la consulta: es inyección SQL. Usa parámetros.",
          "No es peligroso si la base de datos tiene una contraseña segura y el programa es el único que se conecta a ella.",
        ],
        answer: 1,
        explanation: "El texto del usuario pasa a formar parte del SQL. Con una comilla puede cerrar tu condición y agregar la suya, por ejemplo para ver todos los registros o borrar tablas. La contraseña de la base no protege de esto; los parámetros sí.",
      },
      {
        type: "term",
        term: "Deserializar",
        definition: "convertir datos guardados o recibidos (texto, bytes) de nuevo en objetos de Python. Algunos formatos, como `pickle`, pueden ejecutar código durante ese proceso.",
      },
      {
        type: "compare",
        caption: "Lo peligroso y su reemplazo seguro",
        columns: ["Peligroso con datos externos", "Usa en su lugar"],
        rows: [
          { label: "Evaluar texto", values: ["`eval`, `exec`", "`json.loads` o `ast.literal_eval` para literales"] },
          { label: "Leer objetos guardados", values: ["`pickle.loads` de origen desconocido", "JSON u otro formato que no ejecute código"] },
          { label: "YAML", values: ["`yaml.load` sin loader seguro", "`yaml.safe_load`"] },
          { label: "Descomprimir un tar", values: ["`extractall()` sin filtro", "`extractall(filter=\"data\")`, que bloquea rutas como `../../`"] },
          { label: "Números al azar para seguridad", values: ["`random`", "`secrets`"] },
        ],
      },
      { type: "h2", text: "Contraseñas, secretos y dependencias" },
      {
        type: "p",
        text: "Las contraseñas nunca se guardan tal cual ni con un hash rápido como `hashlib.sha256`: si roban la base de datos, se adivinan por fuerza bruta. Usa un algoritmo lento y con sal, como Argon2 (librería `argon2-cffi`) o bcrypt. Los secretos, como claves de API, van en variables de entorno o en un gestor de secretos, nunca en el código ni en Git.",
      },
      {
        type: "p",
        text: "La mayor parte del código que corre en tu app no lo escribiste tú: son tus dependencias. Fija versiones con el lockfile, revisa vulnerabilidades conocidas con `pip-audit` en la integración continua y desconfía de paquetes con nombres casi iguales a otros populares, un truco llamado **typosquatting**. Bandit y las reglas de seguridad de Ruff detectan muchos de los patrones de esta lección.",
      },
      {
        type: "try",
        prompt: "Revisa este código como si fuera un pull request: `token = str(random.randint(100000, 999999))` para el código de verificación por email, y `API_KEY = \"sk-live-123...\"` escrito en `config.py`. ¿Qué cambiarías?",
        answer: "El código de verificación debe salir de `secrets`, por ejemplo `f\"{secrets.randbelow(1_000_000):06d}\"`, porque `random` es predecible. La clave de API se saca del código y se lee de una variable de entorno (`os.environ[\"API_KEY\"]`). Además, como ya estuvo en Git, hay que revocarla y crear una nueva: borrarla del archivo no la borra del historial.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: registrar en los logs el cuerpo completo de cada petición «para depurar». Ahí viajan contraseñas, tokens y datos de tarjetas. Lo que llega a los logs suele quedar guardado mucho tiempo y lo pueden leer muchas personas.",
      },
      {
        type: "check",
        question: "Tu app genera enlaces para restablecer la contraseña. ¿Qué usas para el token del enlace?",
        options: [
          "`random.random()` convertido en texto, que da un número decimal distinto en cada llamada.",
          "`secrets.token_urlsafe(32)`: aleatoriedad pensada para seguridad, imposible de predecir.",
          "El email del usuario codificado en base64, así el enlace identifica a quién pertenece.",
        ],
        answer: 1,
        explanation: "`random` está pensado para simulaciones y juegos: con suficientes valores, se puede predecir el siguiente. Un email en base64 se decodifica en segundos. `secrets` usa la fuente segura del sistema operativo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código es correcto, rápido y seguro. Falta el último tramo: que cada cambio se revise solo antes de llegar a producción, que el proyecto corra igual en el servidor que en tu computadora y que evites los errores que más se repiten en equipos reales.",
      },
    ],
    keyTakeaways: [
      "Nunca armes SQL, comandos ni código con datos del usuario: usa parámetros y listas de argumentos.",
      "No uses `eval`, `pickle` ni `yaml.load` con datos externos.",
      "`secrets` para tokens y Argon2 o bcrypt para contraseñas.",
      "Secretos en variables de entorno; dependencias con lockfile y `pip-audit`.",
    ],
  },
  {
    slug: "python-del-codigo-a-produccion",
    title: "Del código a producción",
    summary: "Arma la integración continua de un proyecto Python con Ruff, un chequeador de tipos y pytest, empaquétalo con Docker y evita los errores más comunes.",
    skillId: "python",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "armar los controles de CI de un proyecto Python, empaquetarlo en un contenedor y evitar los errores más comunes.",
    blocks: [
      {
        type: "p",
        text: "Tu proyecto funciona en tu computadora. Ahora lo usan cinco personas que lo cambian todos los días, y tiene que correr en un servidor que no es el tuyo. Sin un proceso, cada cambio es una apuesta: alguien sube código sin formatear, otro rompe un test sin notarlo, y en el servidor falta una librería.",
      },
      {
        type: "term",
        term: "Integración continua (CI)",
        definition: "un servicio, como GitHub Actions, que ejecuta automáticamente los controles del proyecto (formato, tipos, tests) cada vez que alguien propone un cambio.",
      },
      {
        type: "term",
        term: "Linter",
        definition: "una herramienta que lee tu código y marca errores probables y malas prácticas sin ejecutarlo: variables sin usar, imports que sobran, patrones inseguros.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de calidad al final de una línea de producción: cada pieza pasa por las mismas revisiones antes de salir de la fábrica, sin excepciones y sin depender de que alguien se acuerde. La integración continua es ese control para cada cambio de código.",
      },
      { type: "h2", text: "Los controles de cada cambio" },
      {
        type: "code",
        lang: "bash",
        code: `uv sync --locked                 # instala exactamente lo del lockfile
uv run ruff format --check .     # ¿el código respeta el formato?
uv run ruff check .              # linter: errores probables y malas prácticas
uv run mypy src                  # chequeo de tipos (o pyright)
uv run pytest                    # tests
uv run pip-audit                 # dependencias con vulnerabilidades conocidas`,
        caption: "Los mismos comandos corren en tu computadora y en la CI: si pasan en un lado, pasan en el otro.",
      },
      {
        type: "p",
        text: "**Ruff** es hoy la herramienta más usada para formato y lint en Python: reemplaza a varias más viejas y es muy rápida. Se configura en `pyproject.toml`. `--locked` hace que la instalación falle si el lockfile no coincide con `pyproject.toml`, en lugar de cambiar versiones en silencio. La regla del equipo: si algún control falla, el cambio no se integra.",
      },
      {
        type: "check",
        question: "Un compañero propone desactivar el chequeo de tipos en la CI porque «frena los merges». ¿Qué le respondes?",
        options: [
          "Que tiene razón: los tipos son solo documentación, Python igual ejecuta el código aunque el chequeo falle, y los tests ya cubren lo importante.",
          "Que frenar un merge con un error de tipos es el objetivo: sale más barato que encontrarlo en producción. Si hay falsos positivos, se ajusta la configuración.",
          "Que hay que dejarlo, pero correrlo solo una vez por mes en una rama aparte, para que no frene los merges del día a día.",
        ],
        answer: 1,
        explanation: "Los controles existen para frenar problemas antes de que lleguen a los usuarios. Si un control molesta sin aportar, se ajusta (reglas, excepciones puntuales), pero apagarlo devuelve al equipo a depender de la memoria de cada uno.",
      },
      { type: "h2", text: "Correr igual en cualquier servidor" },
      {
        type: "term",
        term: "Imagen de contenedor",
        definition: "un paquete con tu app, la versión exacta de Python y todas sus dependencias, que corre igual en cualquier máquina con Docker. Se describe en un `Dockerfile`.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM python:3.14-slim
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-install-project   # dependencias primero
COPY src ./src
RUN uv sync --locked --no-dev                        # ahora, tu proyecto
ENV PATH="/app/.venv/bin:$PATH"
USER nobody
CMD ["python", "-m", "tienda"]`,
        caption: "Copiar primero el lockfile permite reutilizar la capa de dependencias si solo cambió tu código.",
      },
      {
        type: "p",
        text: "La imagen instala solo las dependencias de producción (`--no-dev`), exactamente las del lockfile, y corre con un usuario sin privilegios (`USER nobody`). En un equipo real conviene fijar también la versión de la imagen de uv en lugar de `latest`. La configuración, como la URL de la base de datos o las claves, no va en la imagen: llega por variables de entorno, que tu código lee con `os.environ`.",
      },
      {
        type: "p",
        text: "En producción, escribe los logs a la salida estándar, idealmente en formato JSON y con un identificador por petición, para que la plataforma los junte y puedas buscarlos. Si el sistema crece, suma métricas y trazas con OpenTelemetry. Sin esos datos no sabrás qué está lento ni qué está fallando.",
      },
      { type: "h2", text: "Los errores que más se repiten" },
      {
        type: "compare",
        caption: "Errores comunes en equipos que usan Python, y su solución",
        columns: ["El error", "La solución"],
        rows: [
          { label: "Valores por defecto", values: ["`def f(x, lista=[])`", "`lista=None` o `field(default_factory=list)`"] },
          { label: "Errores silenciados", values: ["`except: pass`", "Capturar tipos concretos y registrar con `log.exception`"] },
          { label: "Fechas", values: ["Fechas sin zona y la hora del servidor", "UTC con zona; convertir solo al mostrar"] },
          { label: "Archivos", values: ["Leer sin `encoding`", "`encoding=\"utf-8\"` siempre"] },
          { label: "asyncio", values: ["`time.sleep` o `requests` en una corrutina", "`await asyncio.sleep`, librerías async o `to_thread`"] },
          { label: "Entornos", values: ["Instalar sin lockfile o en el Python del sistema", "`uv sync --locked` dentro del proyecto"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu app lee la URL de la base de datos con `os.environ[\"DATABASE_URL\"]`. ¿Qué pasa si en el servidor alguien se olvida de definirla? ¿Es mejor que falle al arrancar o en el primer pedido?",
        answer: "`os.environ[\"...\"]` lanza `KeyError` si falta. Conviene leer y validar toda la configuración al arrancar, para que el servicio falle de inmediato con un mensaje claro («falta DATABASE_URL») y no a mitad de la noche con el primer pedido. `os.environ.get(...)` con un valor por defecto solo tiene sentido para datos que de verdad son opcionales.",
      },
      {
        type: "check",
        question: "La CI pasa, pero en el servidor la app falla porque una librería tiene una versión distinta de la que se probó. ¿Qué faltó?",
        options: [
          "Más tests unitarios que cubran las funciones de la librería que cambió de versión.",
          "Instalar en el servidor (o la imagen) desde el lockfile, con `uv sync --locked`, igual que en la CI.",
          "Usar `sudo` para instalar en el servidor, así `pip` tiene permisos para elegir la versión que haga falta.",
        ],
        answer: 1,
        explanation: "Si la CI y el servidor instalan de forma distinta, prueban cosas distintas. Instalar siempre desde el mismo lockfile, idealmente en la misma imagen de contenedor, hace que lo que pasó los controles sea exactamente lo que corre en producción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes escribir, organizar, probar, asegurar y desplegar código Python como en un equipo real. Para seguir, practica con los ejercicios de la ruta y elige un framework: Django, Flask o FastAPI tienen sus propias rutas en Forja.",
      },
    ],
    keyTakeaways: [
      "Cada cambio pasa por los mismos controles en la CI: formato, lint, tipos, tests y auditoría de dependencias.",
      "Instala siempre desde el lockfile (`uv sync --locked`), en la CI y en producción.",
      "Una imagen de contenedor lleva la app y sus dependencias; la configuración llega por variables de entorno.",
      "Logs a la salida estándar, estructurados y sin datos sensibles.",
    ],
  },
];

export default lessons;
