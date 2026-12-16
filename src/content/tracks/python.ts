import type { Track } from "../types";

const track: Track = {
  slug: "python",
  title: "Python de cero a producción",
  description:
    "Domina Python moderno (3.13+): del modelo de datos y las colecciones a decoradores, typing, asyncio, testing con pytest, rendimiento y seguridad.",
  kind: "tecnologia",
  icon: "🐍",
  skillIds: ["python"],
  lessons: [
    {
      slug: "python-sintaxis-y-colecciones",
      title: "Sintaxis y colecciones en Python",
      summary:
        "Domina la sintaxis básica de Python y sus colecciones: listas, tuplas, diccionarios y conjuntos, y cuándo conviene usar cada una.",
      skillId: "python",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Python se diseñó para que el código sea fácil de leer. Su sintaxis es limpia, sin llaves ni punto y coma, y una gran biblioteca estándar te permite hacer mucho sin instalar nada. En esta lección vas a ver las reglas básicas y, sobre todo, las colecciones que usarás en casi cualquier programa.",
        },
        { type: "h2", text: "La sintaxis en lo esencial" },
        {
          type: "list",
          items: [
            "La **indentación** define los bloques: cuatro espacios por nivel es la convención.",
            "Las variables no se declaran; se crean al asignarles un valor, y su tipo es el del valor.",
            "Los nombres siguen `snake_case` para variables y funciones, y `PascalCase` para clases.",
            "`None` representa la ausencia de valor y `True` y `False` son los booleanos.",
            "Los operadores lógicos se escriben con palabras: `and`, `or` y `not`.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `nombre = "Marta"
edad = 31

if edad >= 18 and nombre:
    print(f"{nombre} es mayor de edad")
elif edad > 0:
    print("Menor de edad")
else:
    print("Edad no válida")

for i in range(3):        # 0, 1, 2
    print(i)

contador = 0
while contador < 3:
    contador += 1`,
          caption: "Bloques por indentación y f-strings para interpolar valores.",
        },
        {
          type: "p",
          text: "Las **f-strings** son la forma moderna de construir texto: cualquier expresión entre llaves se evalúa e inserta. Admiten formato, como `f'{precio:.2f}'` para dos decimales, y la variante `f'{edad=}'` imprime el nombre y el valor, muy útil para depurar.",
        },
        { type: "h2", text: "Pattern matching con match" },
        {
          type: "p",
          text: "Desde Python 3.10, `match` compara un valor contra **patrones estructurales**: literales, secuencias, diccionarios y clases, con capturas y guardas `if`. No es un simple `switch`: desestructura datos, lo que lo hace ideal para procesar comandos o mensajes JSON.",
        },
        {
          type: "code",
          lang: "python",
          code: `def manejar(evento: dict) -> str:
    match evento:
        case {"tipo": "login", "usuario": str(nombre)}:
            return f"Hola, {nombre}"
        case {"tipo": "compra", "total": float(t) | int(t)} if t > 1000:
            return "Compra grande: revisar"
        case {"tipo": "compra"}:
            return "Compra registrada"
        case _:
            return "Evento desconocido"`,
        },
        { type: "h2", text: "Listas" },
        {
          type: "p",
          text: "Una **lista** es una secuencia ordenada y mutable. Puedes añadir con `append`, quitar con `pop` o `remove`, y acceder por índice, incluidos índices negativos: `lista[-1]` es el último elemento. El **slicing** extrae porciones: `lista[1:3]` devuelve los elementos en las posiciones 1 y 2, y `lista[::-1]` crea una copia invertida.",
        },
        { type: "h2", text: "Tuplas" },
        {
          type: "p",
          text: "Una **tupla** es como una lista inmutable: una vez creada, no cambia. Se usa para agrupar valores relacionados de tamaño fijo, como coordenadas o un par clave-valor, y para devolver varios resultados desde una función. Gracias al **desempaquetado** puedes escribir `x, y = punto` o intercambiar variables con `a, b = b, a`.",
        },
        { type: "h2", text: "Diccionarios" },
        {
          type: "p",
          text: "Un **diccionario** asocia claves con valores y permite búsquedas muy rápidas por clave. Desde Python 3.7 conserva el orden de inserción. Las claves deben ser inmutables, como strings, números o tuplas.",
        },
        {
          type: "code",
          lang: "python",
          code: `stock = {"manzana": 10, "pera": 4}

stock["kiwi"] = 7                  # añadir o actualizar
print(stock.get("uva", 0))         # 0: valor por defecto si no existe

for fruta, cantidad in stock.items():
    print(f"{fruta}: {cantidad}")

# Conjuntos: elementos únicos y operaciones de teoría de conjuntos
vistos = {"ana", "luis"}
nuevos = {"luis", "sara"}
print(vistos | nuevos)   # unión
print(vistos & nuevos)   # intersección: {'luis'}
print("sara" in nuevos)  # True, búsqueda muy rápida`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Acceder con `stock['uva']` a una clave que no existe lanza `KeyError`. Usa `get` con un valor por defecto, o `collections.defaultdict` y `collections.Counter` cuando estés agrupando o contando.",
        },
        { type: "h2", text: "Conjuntos" },
        {
          type: "p",
          text: "Un **conjunto** (`set`) guarda elementos únicos sin orden. Es ideal para eliminar duplicados y para comprobar pertenencia: buscar en un conjunto de un millón de elementos es casi instantáneo, mientras que en una lista implica recorrerla. Ojo: `{}` crea un diccionario vacío; un conjunto vacío se crea con `set()`.",
        },
        { type: "h2", text: "Cómo elegir" },
        {
          type: "list",
          items: [
            "¿Secuencia ordenada que cambia? Lista.",
            "¿Grupo fijo de valores que no debe cambiar? Tupla.",
            "¿Buscar por una clave? Diccionario.",
            "¿Valores únicos o comprobar si algo está presente? Conjunto.",
          ],
        },
        {
          type: "p",
          text: "Por último, recuerda que en Python las variables son nombres que apuntan a objetos. Si haces `b = a` con una lista, ambos nombres comparten la misma lista; para una copia superficial usa `a.copy()` o `list(a)`. Entender esto te ahorrará muchos errores cuando empieces a pasar colecciones a funciones.",
        },
      ],
      keyTakeaways: [
        "La indentación define los bloques y las f-strings son la forma moderna de formatear texto.",
        "Listas para secuencias mutables, tuplas para grupos fijos e inmutables.",
        "Los diccionarios buscan por clave rápidamente y conservan el orden de inserción.",
        "Los conjuntos eliminan duplicados y comprueban pertenencia de forma muy eficiente.",
        "Las variables apuntan a objetos: asignar no copia.",
      ],
    },
    {
      slug: "python-modelo-de-datos-objetos-y-mutabilidad",
      title: "El modelo de datos: objetos, identidad y mutabilidad",
      summary:
        "Entiende cómo Python maneja objetos y referencias: identidad frente a igualdad, mutabilidad, copias, truthiness y métodos especiales.",
      skillId: "python",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Casi todos los errores sutiles de quien empieza con Python vienen de una idea equivocada sobre qué es una variable. En Python **todo es un objeto**: números, strings, funciones, clases y módulos. Cada objeto tiene una identidad, un tipo y un valor. Las variables no son cajas que contienen datos, sino **etiquetas** que apuntan a objetos. Con este modelo mental claro, comportamientos que parecen mágicos se vuelven predecibles.",
        },
        { type: "h2", text: "Identidad, tipo y valor" },
        {
          type: "p",
          text: "La función `id(x)` devuelve la identidad de un objeto (en CPython, su dirección de memoria) y `type(x)` su tipo. El operador `==` compara **valores**, mientras que `is` compara **identidades**: si dos nombres apuntan exactamente al mismo objeto. Por eso la comparación con `None` se escribe siempre `x is None`: hay un único objeto `None` y la comprobación no depende de cómo una clase haya redefinido `==`.",
        },
        {
          type: "code",
          lang: "python",
          code: `a = [1, 2, 3]
b = a            # b es otra etiqueta para la MISMA lista
c = [1, 2, 3]    # una lista distinta con el mismo valor

print(a == c)    # True: mismo valor
print(a is c)    # False: objetos distintos
print(a is b)    # True: mismo objeto

b.append(4)
print(a)         # [1, 2, 3, 4]: el cambio se ve por ambos nombres

def agregar_iva(precios: list[float]) -> None:
    for i, p in enumerate(precios):
        precios[i] = round(p * 1.21, 2)   # muta la lista del llamador

carrito = [10.0, 20.0]
agregar_iva(carrito)
print(carrito)   # [12.1, 24.2]`,
          caption: "Asignar y pasar argumentos nunca copia: se comparte la referencia.",
        },
        {
          type: "p",
          text: "Python pasa los argumentos **por referencia a objeto** (a veces llamado *call by sharing*): la función recibe una referencia al mismo objeto. Si lo muta, el llamador ve el cambio; si reasigna el parámetro (`precios = [...]`), solo cambia la etiqueta local. Diseña tus funciones para que quede claro si modifican su entrada o devuelven un valor nuevo; lo segundo suele ser más seguro.",
        },
        { type: "h2", text: "Mutables e inmutables" },
        {
          type: "list",
          items: [
            "**Inmutables**: `int`, `float`, `bool`, `str`, `bytes`, `tuple`, `frozenset`, `None`. Cualquier \"modificación\" crea un objeto nuevo.",
            "**Mutables**: `list`, `dict`, `set`, `bytearray` y la mayoría de objetos de tus propias clases.",
            "Solo los objetos **hashables** (normalmente inmutables) pueden ser claves de diccionario o elementos de un conjunto.",
            "Una tupla es inmutable, pero si contiene una lista, esa lista sí puede cambiar.",
          ],
        },
        {
          type: "p",
          text: "Cuando necesitas una copia, elige su profundidad. `lista.copy()`, `dict(d)` o `copy.copy(x)` hacen una **copia superficial**: el contenedor es nuevo, pero los elementos internos se comparten. `copy.deepcopy(x)` copia recursivamente toda la estructura. Para datos anidados que vas a modificar, la copia superficial es una fuente clásica de bugs.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`matriz = [[0] * 3] * 3` crea tres referencias a la **misma** fila: al cambiar `matriz[0][0]` cambian las tres. Usa `[[0] * 3 for _ in range(3)]` para crear filas independientes.",
        },
        { type: "h2", text: "Números y strings" },
        {
          type: "p",
          text: "Los `int` de Python tienen precisión arbitraria: `2 ** 200` funciona sin desbordarse. Los `float` son de doble precisión IEEE 754, así que `0.1 + 0.2 == 0.3` es `False`; compara con `math.isclose` y usa `decimal.Decimal` para dinero. La división `/` siempre devuelve `float`, `//` es división entera hacia abajo (`-7 // 2` da `-4`) y `%` sigue el signo del divisor. Los `str` son secuencias inmutables de caracteres Unicode; los `bytes` son secuencias de bytes, y se convierte entre ambos con `encode` y `decode` indicando la codificación, normalmente `utf-8`.",
        },
        { type: "h2", text: "Truthiness" },
        {
          type: "p",
          text: "Cualquier objeto puede evaluarse como booleano. Son **falsos** `None`, `False`, el cero de cualquier tipo numérico y las colecciones vacías (`''`, `[]`, `{}`, `set()`). Todo lo demás es verdadero. Por eso `if pedidos:` es la forma idiomática de preguntar si una lista tiene elementos. Ojo con los valores que pueden ser `0` legítimamente: `if descuento:` falla cuando el descuento es `0`; ahí escribe `if descuento is not None:`.",
        },
        { type: "h2", text: "Métodos especiales: el corazón del modelo" },
        {
          type: "p",
          text: "Los operadores y funciones integradas se traducen a **métodos especiales** (dunder methods): `len(x)` llama a `x.__len__()`, `a + b` a `a.__add__(b)`, `x[i]` a `x.__getitem__(i)` y `print(x)` usa `__str__`. Implementándolos, tus clases se comportan como tipos nativos.",
        },
        {
          type: "code",
          lang: "python",
          code: `class Dinero:
    def __init__(self, centavos: int, moneda: str = "EUR") -> None:
        self.centavos = centavos
        self.moneda = moneda

    def __add__(self, otro: "Dinero") -> "Dinero":
        if otro.moneda != self.moneda:
            raise ValueError("No se pueden sumar monedas distintas")
        return Dinero(self.centavos + otro.centavos, self.moneda)

    def __eq__(self, otro: object) -> bool:
        return isinstance(otro, Dinero) and (self.centavos, self.moneda) == (otro.centavos, otro.moneda)

    def __repr__(self) -> str:
        return f"Dinero({self.centavos}, {self.moneda!r})"

total = Dinero(1050) + Dinero(250)
print(total)                     # Dinero(1300, 'EUR')
print(total == Dinero(1300))     # True`,
        },
        {
          type: "p",
          text: "Si defines `__eq__`, Python pone `__hash__` a `None` y tus objetos dejan de ser hashables, salvo que también definas `__hash__`. Es coherente: un objeto que se considera igual a otro debe tener el mismo hash. Más adelante verás que las `dataclass` generan estos métodos por ti.",
        },
      ],
      keyTakeaways: [
        "Las variables son etiquetas que apuntan a objetos; asignar o pasar argumentos no copia.",
        "`==` compara valores e `is` identidades; compara con `None` usando `is`.",
        "Distingue mutables de inmutables y elige entre copia superficial y profunda.",
        "Las colecciones vacías, el cero y `None` son falsos en un contexto booleano.",
        "Los métodos especiales como `__add__` o `__repr__` integran tus clases con el lenguaje.",
      ],
    },
    {
      slug: "python-funciones-modulos-y-entornos-virtuales",
      title: "Funciones, módulos y entornos virtuales",
      summary:
        "Escribe funciones claras con argumentos flexibles, organiza tu código en módulos y paquetes, y gestiona dependencias con entornos virtuales y uv.",
      skillId: "python",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "A medida que tus programas crecen, necesitas tres cosas: dividir la lógica en funciones reutilizables, repartir esas funciones en archivos con sentido y aislar las librerías de cada proyecto para que no choquen entre sí. Python tiene herramientas claras para cada una.",
        },
        { type: "h2", text: "Funciones y argumentos" },
        {
          type: "p",
          text: "Las funciones se definen con `def`. Python ofrece una flexibilidad notable en los argumentos: valores por defecto, argumentos por nombre y colecciones variables con `*args` y `**kwargs`.",
        },
        {
          type: "code",
          lang: "python",
          code: `def calcular_precio(base: float, *, descuento: float = 0.0, iva: float = 0.21) -> float:
    """Devuelve el precio final aplicando descuento e IVA."""
    return round(base * (1 - descuento) * (1 + iva), 2)

calcular_precio(100)                     # 121.0
calcular_precio(100, descuento=0.1)      # 108.9
# calcular_precio(100, 0.1)              # TypeError: descuento es solo por nombre

def registrar(mensaje: str, *etiquetas: str, **contexto: object) -> None:
    print(mensaje, etiquetas, contexto)

registrar("pedido creado", "ventas", "web", usuario_id=42)`,
          caption: "El asterisco solo obliga a pasar por nombre los argumentos que vienen después.",
        },
        {
          type: "p",
          text: "El `*` aislado en la firma hace que los argumentos posteriores solo se puedan pasar por nombre. Es una gran ayuda para la legibilidad: `calcular_precio(100, descuento=0.1)` se entiende sin mirar la definición. El texto entre triples comillas es un **docstring**, la documentación que muestran el editor y la función `help()`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses un objeto mutable como valor por defecto, como `def agregar(item, lista=[])`. El valor por defecto se crea una sola vez y se comparte entre todas las llamadas. Usa `lista=None` y crea la lista dentro de la función.",
        },
        { type: "h2", text: "Alcance de variables: la regla LEGB" },
        {
          type: "p",
          text: "Cuando usas un nombre, Python lo busca en este orden: **L**ocal (la función actual), **E**nclosing (funciones que la contienen), **G**lobal (el módulo) y **B**uilt-in (`len`, `print`…). Asignar a un nombre dentro de una función lo vuelve local; por eso modificar una variable global sin declararla con `global` lanza `UnboundLocalError`. En la práctica, evita el estado global mutable: pasa los datos como argumentos y devuelve resultados.",
        },
        { type: "h2", text: "Módulos y paquetes" },
        {
          type: "p",
          text: "Cada archivo `.py` es un **módulo**. Una carpeta con módulos forma un **paquete**. Con `import` traes código de otros módulos, ya sean tuyos, de la biblioteca estándar o de terceros.",
        },
        {
          type: "list",
          items: [
            "`import json` importa el módulo completo; usas `json.loads(...)`.",
            "`from pathlib import Path` trae un nombre concreto.",
            "Evita `from modulo import *`: oculta de dónde viene cada nombre.",
            "Al importarse, un módulo ejecuta su código de nivel superior una única vez.",
          ],
        },
        {
          type: "p",
          text: "Para que un archivo funcione como script y como módulo importable, coloca el código de arranque bajo `if __name__ == '__main__':`. Ese bloque solo se ejecuta cuando lanzas el archivo directamente, no cuando otro módulo lo importa.",
        },
        {
          type: "p",
          text: "Una estructura habitual de proyecto coloca el código en `src/nombre_paquete/`, los tests en `tests/` y la configuración en un archivo `pyproject.toml`, que es el estándar actual para declarar metadatos, dependencias y la configuración de herramientas como Ruff o pytest.",
        },
        {
          type: "code",
          lang: "toml",
          code: `[project]
name = "facturacion"
version = "0.3.0"
requires-python = ">=3.13"
dependencies = ["httpx>=0.27"]

[project.scripts]
facturar = "facturacion.cli:main"   # crea el comando facturar al instalar

[dependency-groups]
dev = ["pytest>=8", "ruff"]

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"`,
          caption: "pyproject.toml mínimo: metadatos, dependencias, un comando de consola y el backend de build.",
        },
        { type: "h2", text: "Entornos virtuales" },
        {
          type: "p",
          text: "Si instalas librerías en el Python global del sistema, tarde o temprano dos proyectos necesitarán versiones incompatibles de la misma dependencia. Un **entorno virtual** es una carpeta con su propio intérprete y sus propias librerías, aislada del resto.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Con las herramientas estándar
python -m venv .venv
source .venv/bin/activate      # en Windows: .venv\\Scripts\\activate
python -m pip install requests

# Con uv, rápido y cada vez más extendido
uv init mi-proyecto
cd mi-proyecto
uv add requests                # actualiza pyproject.toml y uv.lock
uv run python main.py          # ejecuta dentro del entorno del proyecto`,
        },
        {
          type: "p",
          text: "El módulo `venv` viene con Python y sigue siendo perfectamente válido. **uv** se ha convertido en una opción muy popular porque gestiona versiones de Python, entornos, dependencias y lockfiles con un solo comando y a gran velocidad. Sea cual sea la herramienta, la idea es la misma: un entorno por proyecto y dependencias declaradas en un archivo versionado.",
        },
        {
          type: "list",
          items: [
            "Añade `.venv/` al `.gitignore`: el entorno se recrea, no se versiona.",
            "Versiona el lockfile para que todo el equipo y la CI instalen exactamente las mismas versiones.",
            "Usa una versión de Python con soporte activo y fíjala en el proyecto.",
          ],
        },
      ],
      keyTakeaways: [
        "Usa argumentos por nombre con `*` para que las llamadas se lean solas.",
        "Nunca uses mutables como valores por defecto; usa `None`.",
        "Cada archivo es un módulo; protege el código de arranque con `if __name__ == '__main__':`.",
        "Un entorno virtual por proyecto, con dependencias en `pyproject.toml` y un lockfile versionado.",
      ],
    },
    {
      slug: "python-biblioteca-estandar-esencial",
      title: "La biblioteca estándar que usarás cada semana",
      summary:
        "Recorre los módulos estándar imprescindibles: pathlib, collections, itertools, functools, datetime y zoneinfo, json, logging, re y argparse.",
      skillId: "python",
      level: "principiante",
      minutes: 17,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Python viene \"con las pilas incluidas\": su biblioteca estándar resuelve buena parte de las tareas de un proyecto real sin instalar nada. Conocerla evita dos males habituales: reinventar código que ya existe, probado y optimizado, y añadir dependencias externas para cosas triviales. Esta lección es un mapa de los módulos que vas a usar con más frecuencia.",
        },
        { type: "h2", text: "Archivos y rutas con pathlib" },
        {
          type: "p",
          text: "`pathlib.Path` representa rutas como objetos y funciona igual en Linux, macOS y Windows. Sustituye a la mayoría de usos de `os.path` y concatenar strings a mano.",
        },
        {
          type: "code",
          lang: "python",
          code: `from pathlib import Path
import json

base = Path(__file__).parent / "datos"      # el operador / une rutas
base.mkdir(parents=True, exist_ok=True)

config = base / "config.json"
config.write_text(json.dumps({"debug": False}, indent=2), encoding="utf-8")
datos = json.loads(config.read_text(encoding="utf-8"))

for csv in sorted(base.glob("*.csv")):
    print(csv.name, csv.stat().st_size)`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Indica siempre `encoding=\"utf-8\"` al leer o escribir texto. Sin él, la codificación depende del sistema operativo y tu programa puede romperse en otra máquina.",
        },
        { type: "h2", text: "collections: estructuras con superpoderes" },
        {
          type: "list",
          items: [
            "`Counter` cuenta elementos: `Counter(palabras).most_common(3)` da las tres más frecuentes.",
            "`defaultdict(list)` crea automáticamente el valor de una clave nueva; perfecto para agrupar.",
            "`deque` es una cola de doble extremo con `append` y `popleft` en O(1); úsala en lugar de `list.pop(0)`, que es O(n).",
            "`OrderedDict` aporta `move_to_end` y `popitem(last=False)`, útiles para cachés LRU.",
            "`namedtuple` crea tuplas con campos con nombre, aunque hoy suele preferirse una `dataclass` o `typing.NamedTuple`.",
          ],
        },
        { type: "h2", text: "itertools y functools" },
        {
          type: "p",
          text: "`itertools` ofrece bloques perezosos para combinar iterables: `chain` concatena, `islice` corta sin cargar todo en memoria, `groupby` agrupa elementos consecutivos (ordena antes por la misma clave), `product` y `combinations` generan combinaciones y `batched` (3.12+) divide en lotes. `functools` aporta herramientas sobre funciones: `cache` y `lru_cache` memorizan resultados, `partial` fija argumentos, `reduce` pliega una secuencia y `wraps` es imprescindible al escribir decoradores.",
        },
        {
          type: "code",
          lang: "python",
          code: `from collections import Counter, defaultdict
from itertools import batched, groupby
from functools import cache

ventas = [("norte", 120), ("sur", 80), ("norte", 40), ("este", 15)]

por_region: defaultdict[str, list[int]] = defaultdict(list)
for region, importe in ventas:
    por_region[region].append(importe)
print(dict(por_region))   # {'norte': [120, 40], 'sur': [80], 'este': [15]}

print(Counter(r for r, _ in ventas).most_common(1))   # [('norte', 2)]

for lote in batched(range(7), 3):
    print(lote)           # (0, 1, 2) (3, 4, 5) (6,)

palabras = sorted(["ana", "alba", "beto", "bea", "carla"])
for letra, grupo in groupby(palabras, key=lambda p: p[0]):
    print(letra, list(grupo))

@cache
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(90))            # instantáneo gracias a la memorización`,
        },
        { type: "h2", text: "Fechas con datetime y zoneinfo" },
        {
          type: "p",
          text: "Trabaja siempre con fechas **conscientes de zona horaria** (aware). `datetime.now(UTC)` da la hora actual en UTC y `zoneinfo.ZoneInfo(\"America/Mexico_City\")` aplica las reglas de horario de cada zona sin dependencias externas. Guarda y transmite en UTC, y convierte a la zona del usuario solo al mostrar. Para intercambiar fechas usa ISO 8601 con `isoformat()` y `datetime.fromisoformat()`. Mezclar fechas naive y aware lanza `TypeError` al compararlas, lo cual es una ayuda, no un estorbo.",
        },
        { type: "h2", text: "logging, re, json y argparse" },
        {
          type: "list",
          items: [
            "`logging`: crea un logger por módulo con `logging.getLogger(__name__)` y configura handlers una sola vez en el punto de entrada. Usa niveles (`debug`, `info`, `warning`, `error`) y pasa argumentos en lugar de f-strings: `log.info(\"pedido %s creado\", pedido_id)`.",
            "`re`: expresiones regulares. Usa strings crudos (`r\"\\d+\"`), `re.fullmatch` para validar entradas completas y precompila con `re.compile` los patrones que usas a menudo.",
            "`json`: `loads`/`dumps` para strings y `load`/`dump` para archivos. Para tipos como `datetime` o `Decimal`, conviértelos tú explícitamente.",
            "`argparse`: interfaces de línea de comandos con ayuda automática, tipos y subcomandos.",
            "Otros que conviene conocer: `subprocess`, `csv`, `sqlite3`, `secrets`, `hashlib`, `tempfile`, `shutil`, `statistics` y `concurrent.futures`.",
          ],
        },
        {
          type: "p",
          text: "Antes de añadir una dependencia, pregúntate si la biblioteca estándar ya lo resuelve. A veces la respuesta es no: para HTTP, `httpx` o `requests` son más cómodos que `urllib`, y para validar datos complejos Pydantic aporta mucho. Pero cada dependencia tiene un coste en seguridad, mantenimiento y tiempo de instalación, así que elige con criterio.",
        },
      ],
      keyTakeaways: [
        "Usa `pathlib` para rutas y especifica siempre `encoding=\"utf-8\"`.",
        "`Counter`, `defaultdict` y `deque` simplifican conteos, agrupaciones y colas.",
        "`itertools` y `functools` (`cache`, `partial`, `wraps`) evitan reinventar utilidades.",
        "Trabaja con fechas aware en UTC y convierte con `zoneinfo` solo al mostrar.",
        "Configura `logging` una vez y usa un logger por módulo.",
      ],
    },
    {
      slug: "python-closures-y-decoradores",
      title: "Funciones de primera clase, closures y decoradores",
      summary:
        "Aprende a tratar funciones como valores, a capturar estado con closures y a escribir decoradores robustos con functools.wraps y parámetros.",
      skillId: "python",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En Python las funciones son **objetos de primera clase**: se pueden guardar en variables, pasar como argumento, devolver desde otra función y almacenar en diccionarios. Esta propiedad es la base de patrones que verás en todos los frameworks: callbacks, estrategias intercambiables y, sobre todo, decoradores como `@app.route` en Flask o `@pytest.fixture`.",
        },
        { type: "h2", text: "Funciones como valores" },
        {
          type: "code",
          lang: "python",
          code: `from collections.abc import Callable

def con_iva(p: float) -> float:
    return p * 1.21

def con_descuento(p: float) -> float:
    return p * 0.9

reglas: dict[str, Callable[[float], float]] = {
    "iva": con_iva,
    "descuento": con_descuento,
}

def aplicar(precio: float, *nombres: str) -> float:
    for n in nombres:
        precio = reglas[n](precio)
    return round(precio, 2)

print(aplicar(100, "descuento", "iva"))   # 108.9

# Funciones de orden superior integradas
productos = [("teclado", 45.0), ("ratón", 19.9), ("monitor", 210.0)]
print(sorted(productos, key=lambda p: p[1]))
print(max(productos, key=lambda p: p[1])[0])   # monitor`,
        },
        {
          type: "p",
          text: "Las `lambda` son funciones anónimas de una sola expresión. Son ideales como argumento `key` de `sorted`, `min` o `max`, pero si necesitas reutilizarla o tiene lógica, define una función con nombre: aparece mejor en las trazas de error y se puede testear.",
        },
        { type: "h2", text: "Closures: funciones que recuerdan" },
        {
          type: "p",
          text: "Una **closure** es una función interna que captura variables del ámbito donde se definió y las conserva aunque la función externa ya haya terminado. Es una forma ligera de encapsular estado sin crear una clase.",
        },
        {
          type: "code",
          lang: "python",
          code: `def crear_contador(inicio: int = 0):
    cuenta = inicio
    def siguiente() -> int:
        nonlocal cuenta          # sin esto, cuenta += 1 crearía una variable local
        cuenta += 1
        return cuenta
    return siguiente

ids = crear_contador(100)
print(ids(), ids())   # 101 102

# Trampa clásica: el enlace es tardío (late binding)
multiplicadores = [lambda x: x * i for i in range(3)]
print([f(10) for f in multiplicadores])    # [20, 20, 20]

multiplicadores = [lambda x, i=i: x * i for i in range(3)]
print([f(10) for f in multiplicadores])    # [0, 10, 20]`,
          caption: "nonlocal permite reasignar una variable capturada; el valor se busca al llamar, no al definir.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las closures capturan **variables**, no valores. Si creas funciones dentro de un bucle, todas verán el último valor de la variable del bucle. Fija el valor con un argumento por defecto o con `functools.partial`.",
        },
        { type: "h2", text: "Decoradores" },
        {
          type: "p",
          text: "Un **decorador** es una función que recibe una función y devuelve otra, normalmente un envoltorio que añade comportamiento antes o después de llamar a la original. La sintaxis `@decorador` sobre un `def` equivale a `f = decorador(f)`. Se usan para logging, medición de tiempos, reintentos, caché, control de permisos y registro de rutas.",
        },
        {
          type: "code",
          lang: "python",
          code: `import functools
import logging
import time

log = logging.getLogger(__name__)

def reintentar(veces: int = 3, espera: float = 0.5, excepciones=(ConnectionError,)):
    """Decorador con parámetros: reintenta la función si lanza ciertas excepciones."""
    def decorador(func):
        @functools.wraps(func)           # conserva __name__, __doc__ y la firma
        def envoltorio(*args, **kwargs):
            for intento in range(1, veces + 1):
                try:
                    return func(*args, **kwargs)
                except excepciones as e:
                    if intento == veces:
                        raise
                    log.warning("%s falló (%s); intento %d/%d", func.__name__, e, intento, veces)
                    time.sleep(espera * 2 ** (intento - 1))   # backoff exponencial
        return envoltorio
    return decorador

@reintentar(veces=4, espera=0.2)
def consultar_tipo_de_cambio(moneda: str) -> float:
    ...`,
        },
        {
          type: "p",
          text: "Observa los tres niveles: `reintentar(...)` recibe la configuración y devuelve el decorador real; `decorador(func)` recibe la función; `envoltorio` es lo que se ejecuta en cada llamada. Sin `functools.wraps`, la función decorada se llamaría `envoltorio` en logs, trazas y documentación, y herramientas como pytest o Flask podrían confundirse; Flask, por ejemplo, usa el nombre de la función como endpoint por defecto.",
        },
        { type: "h2", text: "Decoradores en la biblioteca estándar" },
        {
          type: "list",
          items: [
            "`@functools.cache` y `@functools.lru_cache(maxsize=256)` memorizan resultados de funciones puras con argumentos hashables.",
            "`@property`, `@staticmethod` y `@classmethod` cambian cómo se accede a métodos de una clase.",
            "`@dataclass` genera métodos de una clase a partir de sus anotaciones.",
            "`@contextlib.contextmanager` convierte un generador en un gestor de contexto.",
            "Los decoradores se aplican de abajo hacia arriba: el más cercano al `def` envuelve primero.",
          ],
        },
        {
          type: "p",
          text: "Un buen decorador es transparente: acepta `*args` y `**kwargs`, devuelve el resultado de la función original, propaga las excepciones que no maneja y usa `wraps`. Si el decorador necesita mucho estado o configuración, plantéate una clase con `__call__` o, simplemente, una función explícita; la magia excesiva dificulta depurar.",
        },
      ],
      keyTakeaways: [
        "Las funciones son objetos: se pasan, se devuelven y se guardan en estructuras.",
        "Una closure captura variables de su ámbito; usa `nonlocal` para reasignarlas.",
        "Cuidado con el enlace tardío al crear funciones en bucles.",
        "Un decorador con parámetros tiene tres niveles y siempre debe usar `functools.wraps`.",
      ],
    },
    {
      slug: "python-poo-clases-y-dataclasses",
      title: "Programación orientada a objetos y dataclasses",
      summary:
        "Diseña clases en Python: atributos, propiedades, herencia y composición, métodos de clase, ABC y dataclasses con frozen, slots y validación.",
      skillId: "python",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Python es multiparadigma: puedes escribir funciones sueltas, pero cuando datos y comportamiento van juntos, una clase es la herramienta natural. La orientación a objetos en Python es pragmática: no hay modificadores `private` reales ni interfaces obligatorias, sino convenciones, protocolos y un modelo de datos que tus clases pueden aprovechar.",
        },
        { type: "h2", text: "Clases, instancias y atributos" },
        {
          type: "code",
          lang: "python",
          code: `class CuentaBancaria:
    comision = 0.5                    # atributo de clase: compartido por todas

    def __init__(self, titular: str, saldo: float = 0.0) -> None:
        self.titular = titular        # atributos de instancia
        self._saldo = saldo           # _ indica "uso interno" por convención

    @property
    def saldo(self) -> float:         # se lee como atributo: cuenta.saldo
        return self._saldo

    def retirar(self, importe: float) -> None:
        if importe <= 0:
            raise ValueError("El importe debe ser positivo")
        total = importe + self.comision
        if total > self._saldo:
            raise ValueError("Saldo insuficiente")
        self._saldo -= total

    @classmethod
    def desde_dict(cls, datos: dict) -> "CuentaBancaria":
        return cls(datos["titular"], float(datos.get("saldo", 0)))

    def __repr__(self) -> str:
        return f"CuentaBancaria({self.titular!r}, saldo={self._saldo:.2f})"

c = CuentaBancaria.desde_dict({"titular": "Lucía", "saldo": "100"})
c.retirar(20)
print(c.saldo)        # 79.5
# c.saldo = 1000      # AttributeError: la propiedad no tiene setter`,
        },
        {
          type: "list",
          items: [
            "`self` es la instancia y se pasa explícitamente como primer parámetro.",
            "Un prefijo `_` indica atributo interno; `__nombre` activa el *name mangling*, útil solo para evitar colisiones en herencia.",
            "`@property` permite empezar con un atributo simple y añadir validación después sin romper a quien lo usa.",
            "`@classmethod` recibe la clase (`cls`) y es ideal para constructores alternativos; `@staticmethod` no recibe ni instancia ni clase.",
          ],
        },
        { type: "h2", text: "Herencia, composición y ABC" },
        {
          type: "p",
          text: "La herencia expresa una relación \"es un\" y permite reutilizar y especializar comportamiento; `super()` llama a la implementación del padre siguiendo el **MRO** (orden de resolución de métodos), que puedes inspeccionar con `Clase.__mro__`. Aun así, en código de aplicación suele ser mejor la **composición**: un objeto que contiene a otros y delega en ellos. Las jerarquías profundas son difíciles de cambiar.",
        },
        {
          type: "p",
          text: "Para definir contratos tienes dos opciones. Una **clase base abstracta** (`abc.ABC` con `@abstractmethod`) obliga a las subclases a implementar ciertos métodos y falla al instanciar si no lo hacen. Un `typing.Protocol` define la interfaz por su forma (tipado estructural) y lo comprueba el chequeador de tipos sin exigir herencia. Usa ABC cuando quieras compartir implementación base y Protocol cuando solo quieras describir lo que esperas.",
        },
        { type: "h2", text: "Dataclasses: clases de datos sin boilerplate" },
        {
          type: "p",
          text: "La mayoría de clases de una aplicación son, sobre todo, contenedores de datos. El decorador `@dataclass` genera `__init__`, `__repr__` y `__eq__` a partir de los campos anotados, y con opciones añade más.",
        },
        {
          type: "code",
          lang: "python",
          code: `from dataclasses import dataclass, field, replace
from datetime import UTC, datetime
from decimal import Decimal

@dataclass(frozen=True, slots=True)
class LineaPedido:
    sku: str
    cantidad: int
    precio: Decimal

    def __post_init__(self) -> None:
        if self.cantidad <= 0:
            raise ValueError(f"cantidad inválida: {self.cantidad}")

    @property
    def subtotal(self) -> Decimal:
        return self.precio * self.cantidad

@dataclass(kw_only=True)
class Pedido:
    cliente_id: int
    lineas: list[LineaPedido] = field(default_factory=list)   # nunca lineas=[]
    creado: datetime = field(default_factory=lambda: datetime.now(UTC))

    @property
    def total(self) -> Decimal:
        return sum((l.subtotal for l in self.lineas), Decimal("0"))

linea = LineaPedido("TECL-01", 2, Decimal("45.50"))
p = Pedido(cliente_id=7, lineas=[linea])
print(p.total)                                   # 91.00
mas = replace(linea, cantidad=3)                 # copia con un campo cambiado`,
          caption: "frozen hace las instancias inmutables y hashables; slots reduce memoria y evita atributos inventados.",
        },
        {
          type: "list",
          items: [
            "`frozen=True`: inmutable y hashable; modificar un campo lanza `FrozenInstanceError`.",
            "`slots=True`: usa `__slots__`, ahorra memoria y hace más rápido el acceso a atributos.",
            "`kw_only=True`: obliga a construir por nombre, más legible con muchos campos.",
            "`field(default_factory=...)`: valores por defecto mutables seguros.",
            "`order=True`: genera comparaciones `<`, `>` según el orden de los campos.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Las dataclasses no validan tipos en tiempo de ejecución. Si recibes datos externos (JSON de una API, formularios), valida en `__post_init__` o usa una librería como Pydantic, que valida y convierte a partir de las mismas anotaciones.",
        },
        { type: "h2", text: "Buenas prácticas de diseño" },
        {
          type: "p",
          text: "Mantén las clases pequeñas y con una responsabilidad clara. Prefiere objetos inmutables para valores (dinero, coordenadas, rangos de fechas) y reserva la mutabilidad para entidades con ciclo de vida. Implementa `__repr__` para depurar con comodidad, no abuses de getters y setters (en Python se accede al atributo directamente y se pasa a `@property` cuando hace falta) y no conviertas en clase lo que puede ser una función.",
        },
      ],
      keyTakeaways: [
        "`@property` y `@classmethod` dan APIs limpias sin getters ni constructores enrevesados.",
        "Prefiere composición a herencia profunda; usa ABC o Protocol para contratos.",
        "`@dataclass` elimina boilerplate; combina `frozen`, `slots` y `kw_only` según el caso.",
        "Usa `field(default_factory=list)` para valores mutables por defecto.",
        "Las dataclasses no validan en runtime: valida en `__post_init__` o con Pydantic.",
      ],
    },
    {
      slug: "python-idiomatico-comprehensions-generadores-typing",
      title: "Python idiomático: comprehensions, generadores y typing",
      summary:
        "Escribe código pythónico con comprehensions, procesa datos de forma perezosa con generadores y añade type hints que detectan errores.",
      skillId: "python",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Que un código funcione no significa que sea buen Python. La comunidad valora un estilo concreto, a menudo llamado **pythónico**, que aprovecha las herramientas del lenguaje para expresar ideas de forma directa. Esta lección cubre tres pilares de ese estilo.",
        },
        { type: "h2", text: "Comprehensions" },
        {
          type: "p",
          text: "Una **comprehension** construye una colección a partir de otra en una sola expresión, combinando transformación y filtro. Existen para listas, diccionarios y conjuntos.",
        },
        {
          type: "code",
          lang: "python",
          code: `precios = [12.5, 3.0, 40.0, 7.25]

# Lista: transformar y filtrar
caros_con_iva = [round(p * 1.21, 2) for p in precios if p > 5]

# Diccionario
usuarios = [("ana", 31), ("luis", 17), ("sara", 25)]
edades = {nombre: edad for nombre, edad in usuarios}

# Conjunto
dominios = {email.split("@")[1] for email in ["a@x.com", "b@y.com", "c@x.com"]}

# Funciones integradas que evitan bucles manuales
for i, precio in enumerate(precios, start=1):
    print(i, precio)

for nombre, precio in zip(["A", "B", "C", "D"], precios, strict=True):
    print(nombre, precio)`,
        },
        {
          type: "p",
          text: "Las comprehensions son más rápidas y claras que un bucle con `append`, pero tienen un límite: si necesitas varios `for` anidados y condiciones complejas, un bucle normal se lee mejor. La legibilidad manda. Combínalas con funciones integradas como `enumerate`, `zip`, `sum`, `any`, `all`, `min` y `max` para eliminar muchos bucles manuales.",
        },
        { type: "h2", text: "El protocolo de iteración" },
        {
          type: "p",
          text: "Un `for` funciona con cualquier **iterable**: un objeto cuyo método `__iter__` devuelve un **iterador**, que a su vez entrega valores con `__next__` y lanza `StopIteration` al terminar. Listas, diccionarios, archivos y rangos son iterables; `iter(x)` y `next(it)` exponen ese protocolo a mano. Entenderlo explica por qué un iterador se agota y por qué puedes escribir tus propias clases iterables.",
        },
        { type: "h2", text: "Generadores" },
        {
          type: "p",
          text: "Una comprehension de lista crea todos los elementos de golpe en memoria. Un **generador**, en cambio, produce los valores de uno en uno, solo cuando se piden. Esto se llama evaluación perezosa y permite procesar archivos enormes o secuencias infinitas con memoria constante.",
        },
        {
          type: "code",
          lang: "python",
          code: `from collections.abc import Iterator

def leer_errores(ruta: str) -> Iterator[str]:
    with open(ruta, encoding="utf-8") as f:
        for linea in f:                 # el archivo se lee línea a línea
            if "ERROR" in linea:
                yield linea.strip()

# Nada se lee hasta que se consume el generador
primeros = []
for error in leer_errores("app.log"):
    primeros.append(error)
    if len(primeros) == 5:
        break                           # deja de leer el archivo aquí

# Expresión generadora: paréntesis en lugar de corchetes
total_errores = sum(1 for _ in leer_errores("app.log"))`,
          caption: "yield convierte una función en un generador que produce valores bajo demanda.",
        },
        {
          type: "p",
          text: "Cada vez que el generador llega a `yield`, entrega un valor y se pausa, conservando su estado, hasta que se pide el siguiente. El bloque `with` garantiza que el archivo se cierra al terminar. El módulo `itertools` ofrece piezas listas para combinar generadores, como `islice`, `chain` o `batched`.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Un generador solo se puede recorrer una vez. Si intentas iterarlo de nuevo, estará vacío. Si necesitas los datos varias veces, conviértelo en lista o vuelve a llamar a la función.",
        },
        { type: "h2", text: "Type hints" },
        {
          type: "p",
          text: "Python es dinámico, pero admite **anotaciones de tipo** opcionales. El intérprete no las comprueba al ejecutar; las usan herramientas como mypy o Pyright, y los editores para autocompletar y avisarte de errores antes de ejecutar. En proyectos de equipo son prácticamente un estándar.",
        },
        {
          type: "code",
          lang: "python",
          code: `from dataclasses import dataclass
from typing import Protocol

@dataclass(frozen=True)
class Producto:
    nombre: str
    precio: float
    etiquetas: tuple[str, ...] = ()

def buscar(productos: list[Producto], nombre: str) -> Producto | None:
    return next((p for p in productos if p.nombre == nombre), None)

class Notificador(Protocol):
    def enviar(self, destino: str, mensaje: str) -> None: ...

def avisar(n: Notificador, email: str) -> None:
    n.enviar(email, "Tu pedido está en camino")`,
        },
        {
          type: "list",
          items: [
            "Usa los genéricos integrados: `list[int]`, `dict[str, float]`, `tuple[int, int]`.",
            "Expresa valores opcionales con `X | None` y compruébalos antes de usarlos.",
            "Las `dataclass` generan constructor, comparación y representación a partir de los campos anotados.",
            "`Protocol` describe una interfaz por su forma: cualquier clase con un método `enviar` compatible sirve, sin heredar de nada.",
            "Activa un chequeador de tipos en el editor y en la CI para que las anotaciones aporten valor real.",
          ],
        },
        {
          type: "p",
          text: "Completa el estilo con un formateador y linter como Ruff, y sigue la guía PEP 8 en lo que no automatice. El objetivo de todo esto es el mismo: que quien lea tu código, incluido tú dentro de seis meses, entienda la intención a la primera.",
        },
      ],
      keyTakeaways: [
        "Las comprehensions transforman y filtran colecciones en una expresión clara.",
        "`enumerate`, `zip`, `any` y `sum` eliminan muchos bucles manuales.",
        "Los generadores con `yield` producen valores bajo demanda y ahorran memoria.",
        "Los type hints no se comprueban en runtime: usa mypy o Pyright.",
        "`dataclass` y `Protocol` modelan datos e interfaces de forma concisa.",
      ],
    },
    {
      slug: "python-excepciones-y-context-managers",
      title: "Manejo de errores, excepciones y context managers",
      summary:
        "Gestiona errores como un profesional: try/except/else/finally, excepciones propias, encadenamiento, ExceptionGroup y gestores de contexto con with.",
      skillId: "python",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En Python los errores se señalan con **excepciones**, y el estilo idiomático es EAFP (*easier to ask forgiveness than permission*): intentar la operación y manejar el fallo, en lugar de comprobar todo de antemano. Bien usadas, las excepciones separan el camino feliz del manejo de errores; mal usadas, esconden bugs. La diferencia está en capturar solo lo que sabes manejar.",
        },
        { type: "h2", text: "La anatomía completa de try" },
        {
          type: "code",
          lang: "python",
          code: `import json
import logging

log = logging.getLogger(__name__)

def cargar_config(ruta: str) -> dict:
    try:
        f = open(ruta, encoding="utf-8")
    except FileNotFoundError:
        log.warning("No existe %s; uso la configuración por defecto", ruta)
        return {}
    else:
        # solo se ejecuta si el try no lanzó: el código aquí no queda "protegido"
        with f:
            return json.load(f)
    finally:
        log.debug("cargar_config terminó")   # se ejecuta siempre`,
        },
        {
          type: "list",
          items: [
            "`except TipoConcreto` captura solo ese tipo y sus subclases; ordena de lo más específico a lo más general.",
            "`else` contiene el código que depende de que el `try` haya ido bien, manteniendo el `try` mínimo.",
            "`finally` se ejecuta siempre, incluso con `return` o una excepción; úsalo para liberar recursos.",
            "`raise` sin argumentos, dentro de un `except`, relanza la excepción original con su traza intacta.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca escribas `except:` desnudo ni `except Exception: pass`. El primero captura incluso `KeyboardInterrupt` y `SystemExit`; ambos silencian bugs reales. Si de verdad debes capturar todo en un punto de entrada, registra el error con `log.exception(...)`, que incluye la traza.",
        },
        { type: "h2", text: "Excepciones propias y encadenamiento" },
        {
          type: "p",
          text: "Define una jerarquía de excepciones para tu dominio. Así quien te llama puede capturar `ErrorDePago` sin conocer los detalles internos, y tú puedes traducir errores de bajo nivel en errores con significado. Usa `raise ... from e` para encadenar: la traza mostrará la causa original, información crucial al depurar en producción.",
        },
        {
          type: "code",
          lang: "python",
          code: `class ErrorDePago(Exception):
    """Base de los errores del módulo de pagos."""

class TarjetaRechazada(ErrorDePago):
    def __init__(self, codigo: str) -> None:
        super().__init__(f"Tarjeta rechazada (código {codigo})")
        self.codigo = codigo

def cobrar(cliente, importe):
    try:
        respuesta = pasarela.cobrar(cliente.token, importe)
    except TimeoutError as e:
        raise ErrorDePago("La pasarela no respondió") from e
    if respuesta.estado == "rechazado":
        raise TarjetaRechazada(respuesta.codigo)
    return respuesta.id

try:
    cobrar(cliente, 49.90)
except TarjetaRechazada as e:
    e.add_note(f"cliente={cliente.id}")      # contexto extra en la traza (3.11+)
    raise`,
        },
        { type: "h2", text: "Varios errores a la vez: ExceptionGroup" },
        {
          type: "p",
          text: "Desde Python 3.11, un `ExceptionGroup` agrupa varias excepciones que ocurren a la vez, por ejemplo en tareas concurrentes de `asyncio.TaskGroup`. Se manejan con `except*`, que permite tratar cada tipo por separado: `except* ValueError as grupo:` recibe un subgrupo con todas las `ValueError`, y las demás siguen propagándose. Es especialmente útil al validar muchos campos y querer informar de todos los fallos, no solo del primero.",
        },
        { type: "h2", text: "Context managers: recursos que se liberan solos" },
        {
          type: "p",
          text: "La sentencia `with` garantiza que un recurso se libere aunque ocurra una excepción: archivos, conexiones, locks, transacciones. Un **gestor de contexto** implementa `__enter__` y `__exit__`; la forma más cómoda de crear uno es `contextlib.contextmanager` sobre un generador: lo que va antes del `yield` es la preparación y lo que va después, dentro de `finally`, la limpieza.",
        },
        {
          type: "code",
          lang: "python",
          code: `import sqlite3
import time
from contextlib import contextmanager, suppress
from pathlib import Path

@contextmanager
def transaccion(conn: sqlite3.Connection):
    try:
        yield conn.cursor()
        conn.commit()
    except Exception:
        conn.rollback()
        raise                            # no ocultes el error tras deshacer

@contextmanager
def cronometro(etiqueta: str):
    inicio = time.perf_counter()
    try:
        yield
    finally:
        print(f"{etiqueta}: {time.perf_counter() - inicio:.3f}s")

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE stock (sku TEXT PRIMARY KEY, uds INTEGER)")
with cronometro("carga"), transaccion(conn) as cur:
    cur.executemany("INSERT INTO stock VALUES (?, ?)", [("A1", 5), ("B2", 0)])

with suppress(FileNotFoundError):        # ignora explícitamente un error esperado
    Path("cache.tmp").unlink()`,
        },
        {
          type: "p",
          text: "`contextlib` incluye más piezas útiles: `suppress` ignora excepciones concretas de forma explícita, `ExitStack` gestiona un número variable de recursos y `closing` adapta objetos que solo tienen `close()`. Si escribes una clase que posee un recurso, dale `__enter__` y `__exit__` para que se pueda usar con `with`.",
        },
        { type: "h2", text: "Criterios para producción" },
        {
          type: "list",
          items: [
            "Falla pronto y con mensajes claros: valida las entradas en los bordes del sistema.",
            "Captura donde puedas hacer algo útil (reintentar, traducir, responder al usuario), no en cada función.",
            "No uses excepciones para el flujo normal en bucles calientes; son más caras que un `if`.",
            "Registra la traza completa una sola vez, en el nivel que decide qué hacer con el error.",
          ],
        },
      ],
      keyTakeaways: [
        "Captura excepciones concretas y mantén el bloque `try` lo más pequeño posible.",
        "Crea jerarquías de excepciones de dominio y encadénalas con `raise ... from e`.",
        "`ExceptionGroup` y `except*` manejan varios errores simultáneos.",
        "Usa `with` y `contextlib.contextmanager` para liberar recursos de forma garantizada.",
        "Nunca silencies errores con `except: pass`; registra con `log.exception`.",
      ],
    },
    {
      slug: "python-typing-avanzado-genericos-y-protocolos",
      title: "Typing avanzado: genéricos, protocolos y chequeo estático",
      summary:
        "Lleva tus type hints al siguiente nivel: genéricos con la sintaxis de 3.12, TypedDict, Literal, overload, narrowing con TypeIs y mypy o Pyright en CI.",
      skillId: "python",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Ya sabes anotar parámetros con `list[int]` o `str | None`. En bases de código grandes, el sistema de tipos de Python se convierte en una herramienta de diseño: documenta contratos, guía refactors y atrapa errores que ningún test cubre. Recuerda la regla de oro: **las anotaciones no se comprueban al ejecutar**. Su valor depende de que un chequeador como mypy o Pyright corra en tu editor y en la CI.",
        },
        { type: "h2", text: "Genéricos con la sintaxis moderna" },
        {
          type: "p",
          text: "Desde Python 3.12 puedes declarar parámetros de tipo directamente en funciones y clases con corchetes, sin crear `TypeVar` a mano, y definir alias con la sentencia `type`.",
        },
        {
          type: "code",
          lang: "python",
          code: `from collections.abc import Callable, Iterable, Sequence

type JSON = dict[str, JSON] | list[JSON] | str | int | float | bool | None
type Validador[T] = Callable[[T], bool]

def primero[T](items: Sequence[T], defecto: T) -> T:
    return items[0] if items else defecto

def agrupar[K, V](items: Iterable[V], clave: Callable[[V], K]) -> dict[K, list[V]]:
    out: dict[K, list[V]] = {}
    for it in items:
        out.setdefault(clave(it), []).append(it)
    return out

class Pagina[T]:
    def __init__(self, items: list[T], total: int) -> None:
        self.items = items
        self.total = total

# Límite (bound): T debe ser comparable con <
def maximo[T: (int, float)](a: T, b: T) -> T:
    return a if a > b else b

x = primero(["a", "b"], "z")     # el chequeador infiere str
p: Pagina[int] = Pagina([1, 2], total=40)`,
          caption: "T: (int, float) restringe T a esos tipos; T: Base lo acota a subclases de Base.",
        },
        { type: "h2", text: "Tipos que describen datos reales" },
        {
          type: "list",
          items: [
            "`Literal[\"asc\", \"desc\"]` restringe un parámetro a valores concretos; el chequeador rechaza `\"ascendente\"`.",
            "`TypedDict` describe la forma de un diccionario, ideal para JSON: claves obligatorias, `NotRequired[...]` para opcionales y `ReadOnly[...]` (3.13) para campos que no deben modificarse.",
            "`Final` marca constantes que no deben reasignarse y `@final` clases o métodos que no deben heredarse o sobrescribirse.",
            "`Self` (3.11) tipa métodos que devuelven la propia instancia, útil en APIs fluidas.",
            "`@override` (3.12) avisa si un método que crees que sobrescribe no existe en el padre, por ejemplo tras renombrarlo.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `from typing import Literal, NotRequired, TypedDict, TypeIs, overload

class UsuarioJSON(TypedDict):
    id: int
    email: str
    telefono: NotRequired[str]

Orden = Literal["asc", "desc"]

def listar(orden: Orden = "asc") -> list[UsuarioJSON]: ...

@overload
def parsear(valor: str) -> int: ...
@overload
def parsear(valor: bytes) -> bytes: ...
def parsear(valor: str | bytes) -> int | bytes:
    return int(valor) if isinstance(valor, str) else valor

def es_lista_de_str(v: list[object]) -> TypeIs[list[str]]:
    return all(isinstance(x, str) for x in v)

def procesar(v: list[object]) -> None:
    if es_lista_de_str(v):
        print(", ".join(v))        # aquí v es list[str] para el chequeador`,
        },
        { type: "h2", text: "Narrowing: cómo razona el chequeador" },
        {
          type: "p",
          text: "El chequeador estrecha (*narrowing*) el tipo de una variable según el flujo: tras `if x is None: return`, sabe que `x` ya no es `None`; tras `isinstance(x, str)`, que es `str`. Las funciones con `TypeIs` (3.13) o `TypeGuard` te permiten escribir tus propios estrechamientos. Con `match` y la función `typing.assert_never` puedes conseguir **exhaustividad**: si añades un nuevo valor a un `Literal` o un `Enum` y olvidas manejarlo, el chequeador lo marca.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Evita `Any` salvo en los bordes: contamina todo lo que toca y desactiva el chequeo en silencio. Si no conoces el tipo, `object` es más seguro porque obliga a estrechar antes de usarlo.",
        },
        { type: "h2", text: "Adoptar typing en un proyecto real" },
        {
          type: "list",
          items: [
            "Empieza por las funciones públicas y los modelos de datos; el resto se infiere bastante bien.",
            "Activa el modo estricto de forma gradual: `strict = true` en mypy para módulos nuevos y excepciones por módulo para el código heredado.",
            "Instala los stubs de librerías sin tipos (paquetes `types-...`) o marca su import como ignorado de forma explícita.",
            "Ejecuta el chequeador en CI junto a Ruff y pytest; un tipo roto debe bloquear el merge como un test roto.",
            "Para validar en runtime datos que vienen de fuera, usa Pydantic o `msgspec`, que reutilizan las mismas anotaciones.",
          ],
        },
        {
          type: "p",
          text: "Un apunte sobre evaluación: en Python 3.14, las anotaciones se evalúan de forma diferida (PEP 649), lo que permite referencias adelantadas sin comillas. En versiones anteriores puedes conseguir un efecto parecido con `from __future__ import annotations`, aunque ojo con librerías que inspeccionan anotaciones en runtime.",
        },
      ],
      keyTakeaways: [
        "Las anotaciones solo aportan valor con un chequeador (mypy o Pyright) en editor y CI.",
        "Usa la sintaxis de genéricos de 3.12 (`def f[T]`) y alias con `type`.",
        "`TypedDict`, `Literal` y `overload` describen datos y APIs con precisión.",
        "El narrowing con `isinstance`, `TypeIs` y `assert_never` da seguridad y exhaustividad.",
        "Evita `Any`; prefiere `object` y estrecha antes de usar.",
      ],
    },
    {
      slug: "python-asyncio-y-concurrencia",
      title: "Concurrencia en Python: asyncio, hilos, procesos y el GIL",
      summary:
        "Elige el modelo de concurrencia correcto: asyncio con TaskGroup y timeouts para E/S, hilos y procesos con concurrent.futures, y el GIL en 3.13+.",
      skillId: "python",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Antes de escribir una sola línea concurrente, clasifica tu problema. Si el programa pasa la mayor parte del tiempo **esperando** (red, disco, base de datos), es *I/O-bound* y se beneficia de asyncio o de hilos. Si pasa el tiempo **calculando** (procesar imágenes, parsear millones de filas), es *CPU-bound* y necesita varios procesos o código nativo. Elegir mal significa complejidad sin ganancia.",
        },
        { type: "h2", text: "El GIL y lo que cambia en 3.13+" },
        {
          type: "p",
          text: "CPython tiene un **Global Interpreter Lock** que permite que solo un hilo ejecute bytecode Python a la vez. Los hilos siguen siendo útiles para E/S, porque el GIL se libera mientras se espera, pero no aceleran cálculo puro. Python 3.13 introdujo una compilación experimental **free-threaded** (`python3.13t`) sin GIL, y en 3.14 pasó a estar soportada oficialmente, aunque sigue siendo opcional. Es un cambio enorme, pero todavía depende de que tus extensiones nativas sean compatibles; en producción, mide antes de asumir que la usas.",
        },
        { type: "h2", text: "asyncio: concurrencia cooperativa" },
        {
          type: "p",
          text: "Con asyncio, un único hilo ejecuta un **bucle de eventos** que alterna entre corrutinas. Una función `async def` devuelve una corrutina; `await` cede el control mientras espera una operación, y el bucle aprovecha para avanzar otras. Miles de conexiones concurrentes caben en un solo hilo con muy poca memoria.",
        },
        {
          type: "code",
          lang: "python",
          code: `import asyncio
import httpx   # cliente HTTP con soporte async

async def obtener_precio(cliente: httpx.AsyncClient, sku: str) -> tuple[str, float]:
    r = await cliente.get(f"https://api.ejemplo.com/precios/{sku}")
    r.raise_for_status()
    return sku, r.json()["precio"]

async def main(skus: list[str]) -> dict[str, float]:
    limite = asyncio.Semaphore(10)              # como mucho 10 peticiones a la vez

    async def con_limite(c, sku):
        async with limite:
            return await obtener_precio(c, sku)

    async with httpx.AsyncClient(timeout=5) as cliente:
        async with asyncio.timeout(30):         # plazo global para todo el lote
            async with asyncio.TaskGroup() as tg:
                tareas = [tg.create_task(con_limite(cliente, s)) for s in skus]
    return dict(t.result() for t in tareas)

if __name__ == "__main__":
    precios = asyncio.run(main(["A1", "B2", "C3"]))
    print(precios)`,
          caption: "TaskGroup cancela las tareas restantes si una falla y agrupa los errores en un ExceptionGroup.",
        },
        {
          type: "list",
          items: [
            "`asyncio.run()` crea el bucle, ejecuta la corrutina principal y lo cierra; llámalo una sola vez en el punto de entrada.",
            "`asyncio.TaskGroup` (3.11+) es la forma estructurada de lanzar tareas: espera a todas y no deja tareas huérfanas. Prefiérelo a `gather` en código nuevo.",
            "`asyncio.timeout()` pone plazos; sin timeouts, una dependencia lenta bloquea tu servicio entero.",
            "Un `Semaphore` limita la concurrencia para no saturar a la API de destino ni agotar conexiones.",
            "`asyncio.Queue` implementa productores y consumidores con contrapresión.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una llamada bloqueante dentro de una corrutina (`time.sleep`, `requests.get`, un cálculo largo, un driver de BD síncrono) congela el bucle y todas las demás tareas. Usa librerías async (`httpx`, `asyncpg`), `await asyncio.sleep` y, para código bloqueante inevitable, `await asyncio.to_thread(func, ...)`.",
        },
        { type: "h2", text: "Hilos y procesos con concurrent.futures" },
        {
          type: "p",
          text: "Cuando trabajas con librerías síncronas, `concurrent.futures` ofrece una interfaz común: `ThreadPoolExecutor` para E/S y `ProcessPoolExecutor` para CPU. Cada proceso tiene su propio intérprete y su propio GIL, así que el cálculo se reparte entre núcleos, a cambio de serializar (con `pickle`) los argumentos y resultados entre procesos.",
        },
        {
          type: "code",
          lang: "python",
          code: `from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor, as_completed
import hashlib
import urllib.request

def descargar(url: str) -> int:
    with urllib.request.urlopen(url, timeout=10) as r:
        return len(r.read())

def hash_costoso(datos: bytes) -> str:
    for _ in range(200_000):
        datos = hashlib.sha256(datos).digest()
    return datos.hex()

if __name__ == "__main__":                         # obligatorio con procesos en Windows/macOS
    urls = ["https://example.com"] * 5
    with ThreadPoolExecutor(max_workers=8) as pool:
        futuros = {pool.submit(descargar, u): u for u in urls}
        for f in as_completed(futuros):
            print(futuros[f], f.result())

    with ProcessPoolExecutor() as pool:            # un proceso por núcleo por defecto
        hashes = list(pool.map(hash_costoso, [b"a", b"b", b"c", b"d"]))`,
        },
        { type: "h2", text: "Estado compartido y cómo evitar problemas" },
        {
          type: "p",
          text: "Con hilos, el GIL no te protege de las condiciones de carrera: `contador += 1` no es atómico. Protege el estado compartido con `threading.Lock`, o mejor aún, evítalo: comunica los hilos con `queue.Queue` y diseña funciones que reciban datos y devuelvan resultados. En asyncio las carreras son menos frecuentes porque solo se cambia de tarea en cada `await`, pero siguen existiendo entre dos `await` que lean y escriban el mismo estado.",
        },
        {
          type: "list",
          items: [
            "Muchas peticiones de red con librerías async: **asyncio**.",
            "E/S con librerías síncronas o pocas tareas: **hilos**.",
            "Cálculo intensivo en Python puro: **procesos**, o mover el cuello de botella a NumPy, Polars o una extensión nativa.",
            "Trabajo que puede esperar minutos: una cola de tareas (Celery, RQ, Dramatiq) en lugar de concurrencia en el proceso web.",
          ],
        },
      ],
      keyTakeaways: [
        "Clasifica el trabajo: I/O-bound se beneficia de asyncio o hilos; CPU-bound, de procesos.",
        "El GIL limita los hilos para cálculo; la compilación free-threaded es opcional y requiere medir.",
        "Usa `TaskGroup`, `timeout` y `Semaphore` para concurrencia async estructurada y acotada.",
        "Nunca bloquees el bucle de eventos; usa `asyncio.to_thread` para código síncrono.",
        "Evita el estado compartido; si existe, protégelo con locks o comunícate con colas.",
      ],
    },
    {
      slug: "python-testing-con-pytest",
      title: "Testing profesional con pytest",
      summary:
        "Escribe tests mantenibles con pytest: asserts expresivos, fixtures, parametrize, tmp_path, monkeypatch, mocks, cobertura y organización del proyecto.",
      skillId: "python",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "pytest es el estándar de facto para testing en Python. Su atractivo es la simplicidad: un test es una función que empieza por `test_` y usa `assert` normal; cuando falla, pytest reescribe la aserción para mostrarte exactamente qué valores no coincidían. Sobre esa base, las **fixtures** y la **parametrización** te permiten construir suites grandes sin duplicar código.",
        },
        { type: "h2", text: "Estructura y primeros tests" },
        {
          type: "code",
          lang: "python",
          code: `# src/tienda/precios.py
from decimal import Decimal

def aplicar_cupon(total: Decimal, cupon: str) -> Decimal:
    descuentos = {"BIENVENIDA10": Decimal("0.10"), "VIP25": Decimal("0.25")}
    if cupon not in descuentos:
        raise ValueError(f"Cupón desconocido: {cupon}")
    return (total * (1 - descuentos[cupon])).quantize(Decimal("0.01"))

# tests/test_precios.py
import pytest
from decimal import Decimal
from tienda.precios import aplicar_cupon

@pytest.mark.parametrize(
    ("total", "cupon", "esperado"),
    [
        ("100.00", "BIENVENIDA10", "90.00"),
        ("80.00", "VIP25", "60.00"),
        ("0.00", "VIP25", "0.00"),
    ],
)
def test_aplicar_cupon(total, cupon, esperado):
    assert aplicar_cupon(Decimal(total), cupon) == Decimal(esperado)

def test_cupon_desconocido_lanza_error():
    with pytest.raises(ValueError, match="desconocido"):
        aplicar_cupon(Decimal("10"), "FALSO")`,
          caption: "parametrize genera un test por cada fila; pytest.raises verifica tipo y mensaje del error.",
        },
        {
          type: "p",
          text: "Con el layout `src/`, instala tu paquete en modo editable (`uv sync` o `pip install -e .`) para que los tests importen el código igual que lo haría un usuario. Configura pytest en `pyproject.toml` bajo `[tool.pytest.ini_options]`, por ejemplo con `testpaths = [\"tests\"]` y `addopts = \"-ra --strict-markers\"`.",
        },
        { type: "h2", text: "Fixtures: preparación reutilizable" },
        {
          type: "p",
          text: "Una fixture es una función decorada con `@pytest.fixture` que prepara algo que los tests piden por nombre como parámetro. Con `yield`, el código posterior se ejecuta como limpieza. El parámetro `scope` controla cuánto vive: `function` (por defecto), `module` o `session`. Las fixtures compartidas viven en `conftest.py`, que pytest descubre automáticamente.",
        },
        {
          type: "code",
          lang: "python",
          code: `# tests/conftest.py
import sqlite3
import pytest
from tienda.repositorio import RepositorioProductos

@pytest.fixture
def conexion():
    conn = sqlite3.connect(":memory:")
    conn.execute("CREATE TABLE productos (sku TEXT PRIMARY KEY, precio REAL)")
    yield conn
    conn.close()                       # limpieza tras cada test

@pytest.fixture
def repo(conexion):                    # las fixtures pueden depender de otras
    return RepositorioProductos(conexion)

# tests/test_repositorio.py
def test_guardar_y_buscar(repo):
    repo.guardar("A1", 9.99)
    assert repo.buscar("A1") == 9.99

def test_exporta_csv(repo, tmp_path):
    repo.guardar("A1", 9.99)
    destino = tmp_path / "productos.csv"     # directorio temporal único por test
    repo.exportar_csv(destino)
    assert destino.read_text(encoding="utf-8").splitlines()[1] == "A1,9.99"

def test_usa_api_key(monkeypatch):
    monkeypatch.setenv("API_KEY", "clave-de-prueba")   # se revierte al terminar
    from tienda.config import leer_api_key
    assert leer_api_key() == "clave-de-prueba"`,
        },
        { type: "h2", text: "Dobles de prueba: monkeypatch y mocks" },
        {
          type: "p",
          text: "`monkeypatch` reemplaza atributos, variables de entorno o entradas de diccionarios durante un test y lo deshace después. `unittest.mock` aporta `Mock`, `MagicMock` y `patch` para simular dependencias y verificar llamadas con `assert_called_once_with`. Úsalos en las fronteras: red, reloj, servicios externos. Si te encuentras parcheando media docena de cosas para probar una función, es una señal de diseño: inyecta las dependencias como parámetros y el test se vuelve trivial.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Parchea el nombre donde se **usa**, no donde se define. Si `tienda/pagos.py` hace `from httpx import post`, debes parchear `tienda.pagos.post`, no `httpx.post`.",
        },
        { type: "h2", text: "Qué testear y en qué proporción" },
        {
          type: "p",
          text: "Piensa en una pirámide: muchos tests **unitarios** rápidos sobre la lógica de dominio pura, una capa de tests de **integración** que usan una base de datos real (en un contenedor o SQLite en memoria) y unos pocos tests **end-to-end** de los flujos críticos. Los tests unitarios dan feedback en segundos; los de integración detectan lo que los mocks esconden, como una consulta SQL mal escrita o una migración rota.",
        },
        { type: "h2", text: "Ecosistema y buenas prácticas" },
        {
          type: "list",
          items: [
            "`pytest-cov` mide cobertura (`pytest --cov=tienda --cov-report=term-missing`); úsala para encontrar huecos, no como objetivo absoluto.",
            "`pytest-asyncio` o `anyio` permiten testear corrutinas con `async def test_...`.",
            "`pytest-xdist` reparte los tests entre núcleos con `-n auto`; exige tests independientes entre sí.",
            "Hypothesis genera entradas automáticamente (property-based testing) y encuentra casos borde que no imaginaste.",
            "Marca los tests lentos con `@pytest.mark.slow` y decláralos en la configuración para filtrarlos con `-m \"not slow\"`.",
          ],
        },
        {
          type: "p",
          text: "Un buen test sigue el patrón *Arrange, Act, Assert*, prueba comportamiento observable y no detalles internos, tiene un nombre que describe el caso y no depende del orden ni de otros tests. Ejecuta la suite completa en CI en cada pull request, junto al linter y al chequeador de tipos, para que los errores se detecten minutos después de introducirlos y no semanas más tarde en producción.",
        },
      ],
      keyTakeaways: [
        "pytest usa `assert` normal y muestra detalles claros de cada fallo.",
        "`parametrize` multiplica casos sin duplicar código; `pytest.raises` verifica errores.",
        "Las fixtures con `yield` preparan y limpian; compártelas en `conftest.py`.",
        "Usa `tmp_path` y `monkeypatch`, y parchea donde se usa, no donde se define.",
        "Corre tests, linter y tipos en CI en cada pull request.",
      ],
    },
    {
      slug: "python-rendimiento-y-seguridad-en-produccion",
      title: "Rendimiento y seguridad de Python en producción",
      summary:
        "Mide antes de optimizar con cProfile y timeit, elige estructuras eficientes y evita fallos de seguridad típicos: eval, pickle, shell y secretos.",
      skillId: "python",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Llevar Python a producción implica dos disciplinas que a menudo se descuidan: saber **dónde** se va el tiempo antes de tocar el código, y conocer las trampas de seguridad propias del lenguaje y su ecosistema. Ninguna de las dos se resuelve con intuición; ambas requieren medir, revisar y automatizar.",
        },
        { type: "h2", text: "Mide primero: profiling" },
        {
          type: "p",
          text: "La regla es simple: no optimices lo que no has medido. `timeit` compara microvariantes de una expresión, `cProfile` muestra qué funciones consumen tiempo en un programa completo y herramientas externas como `py-spy` o Scalene permiten perfilar procesos en ejecución sin modificar el código. Para el arranque lento de una CLI, `python -X importtime` revela qué imports pesan.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# ¿Qué funciones consumen más tiempo acumulado?
python -m cProfile -s cumulative scripts/generar_informe.py | head -n 25

# Comparar dos alternativas
python -m timeit -s "datos = list(range(10_000))" "sum(x * x for x in datos)"
python -m timeit -s "datos = list(range(10_000))" "sum([x * x for x in datos])"

# Perfilar un proceso en producción sin reiniciarlo
py-spy top --pid 4312`,
        },
        { type: "h2", text: "Optimizaciones que sí importan" },
        {
          type: "list",
          items: [
            "**El algoritmo y la estructura de datos** pesan más que cualquier truco: buscar en un `set` o `dict` es O(1) frente a O(n) en una lista.",
            "Evita concatenar strings en bucles; acumula en una lista y usa `''.join(partes)`.",
            "Usa funciones integradas y la biblioteca estándar (`sum`, `sorted`, `collections`, `itertools`): están implementadas en C.",
            "Memoriza cálculos repetidos con `functools.cache` y procesa flujos grandes con generadores para mantener la memoria acotada.",
            "En E/S, el cuello de botella suele estar en el número de viajes: agrupa consultas (evita el problema N+1), reutiliza conexiones y añade caché.",
            "Para cálculo numérico masivo, vectoriza con NumPy o Polars en lugar de bucles en Python.",
            "Actualiza de versión: cada versión reciente de CPython ha traído mejoras de rendimiento notables sin cambiar tu código.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `# Antes: O(n * m) y concatenación costosa
def informe_lento(pedidos, clientes_vip):
    salida = ""
    for p in pedidos:
        if p["cliente"] in clientes_vip:          # clientes_vip es una lista
            salida += f"{p['id']};{p['total']:.2f}\\n"
    return salida

# Después: búsqueda O(1) y join
def informe(pedidos, clientes_vip):
    vip = set(clientes_vip)
    return "".join(
        f"{p['id']};{p['total']:.2f}\\n" for p in pedidos if p["cliente"] in vip
    )`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Más rendimiento casi siempre significa más complejidad. Optimiza solo los puntos calientes que el profiler señala, deja un test que fije el comportamiento y un benchmark que justifique el cambio.",
        },
        { type: "h2", text: "Las trampas de seguridad de Python" },
        {
          type: "list",
          items: [
            "**`eval` y `exec`** con datos externos permiten ejecutar código arbitrario. Para literales usa `ast.literal_eval`; para datos, `json.loads`.",
            "**`pickle`** (y librerías basadas en él) ejecuta código al deserializar: nunca cargues pickles de origen no confiable. Usa JSON o formatos seguros.",
            "**`subprocess` con `shell=True`** y strings construidos con datos del usuario abre la puerta a inyección de comandos. Pasa una lista de argumentos: `subprocess.run([\"convert\", ruta, salida], check=True)`.",
            "**SQL** se construye siempre con parámetros (`cursor.execute(\"... WHERE id = ?\", (id,))`), nunca con f-strings.",
            "**YAML**: usa `yaml.safe_load`, no `yaml.load` sin loader seguro. Para XML no confiable, `defusedxml`.",
            "**Archivos comprimidos**: al extraer un tar, usa `extractall(filter=\"data\")` para impedir rutas como `../../etc/passwd`.",
            "**Aleatoriedad**: `random` no es criptográfico. Para tokens, contraseñas temporales o enlaces de reseteo usa `secrets.token_urlsafe()`.",
            "**Contraseñas**: nunca con `hashlib.sha256` a secas; usa un algoritmo lento con sal como Argon2 (`argon2-cffi`) o bcrypt.",
          ],
        },
        { type: "h2", text: "Dependencias y secretos" },
        {
          type: "p",
          text: "La mayor superficie de ataque de un proyecto Python suelen ser sus dependencias. Fija versiones con un lockfile, revisa vulnerabilidades conocidas con `pip-audit` en CI, activa alertas automáticas del repositorio y desconfía de paquetes con nombres casi idénticos a otros populares (*typosquatting*). Los secretos van en variables de entorno o en un gestor de secretos, nunca en el código ni en el repositorio; herramientas como Bandit y las reglas de seguridad de Ruff (`S`) detectan muchos de estos patrones automáticamente.",
        },
        {
          type: "p",
          text: "Cierra el ciclo con **observabilidad**: logs estructurados (JSON) con un identificador de petición, métricas de latencia y errores, y trazas distribuidas con OpenTelemetry. Sin datos de producción no sabrás qué optimizar ni detectarás un ataque. Y no registres nunca datos sensibles: contraseñas, tokens o números de tarjeta no deben llegar a los logs.",
        },
      ],
      keyTakeaways: [
        "Mide con `cProfile`, `timeit` o `py-spy` antes de optimizar.",
        "Las mayores ganancias vienen de algoritmos, estructuras de datos y menos viajes de E/S.",
        "Nunca uses `eval`, `pickle` o `shell=True` con datos no confiables.",
        "Usa `secrets` para tokens y Argon2 o bcrypt para contraseñas.",
        "Audita dependencias con `pip-audit` y mantén los secretos fuera del código.",
      ],
    },
  ],
};

export default track;
