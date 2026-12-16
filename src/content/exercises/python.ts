import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "python-frecuencia-de-palabras",
    skillId: "python",
    kind: "io",
    language: "python",
    title: "Las palabras más frecuentes",
    difficulty: 1,
    minutes: 12,
    prompt: [
  {
    "type": "p",
    "text": "Vas a construir el núcleo de un analizador de texto. La primera línea contiene un entero `k`. El resto de la entrada (una o varias líneas) es texto libre. Imprime las `k` palabras más frecuentes, una por línea, con el formato `palabra cantidad`."
  },
  {
    "type": "list",
    "items": [
      "Una **palabra** es una secuencia máxima de letras (incluidas letras con tilde y la `ñ`); los dígitos, signos y el guion bajo separan palabras.",
      "Compara sin distinguir mayúsculas: convierte todo a minúsculas.",
      "Ordena por cantidad descendente y, a igual cantidad, alfabéticamente según el orden por defecto de los strings de Python (`sorted`).",
      "Si hay menos de `k` palabras distintas, imprime todas. Si no hay ninguna o `k` es 0, imprime `(vacío)`."
    ]
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\n3\nEl gato y el perro. ¡El GATO duerme!\nSalida:\nel 3\ngato 2\nduerme 1"
  },
  {
    "type": "callout",
    "tone": "tip",
    "text": "`collections.Counter` y una expresión regular como `[^\\W\\d_]+` (letras Unicode) resuelven la mayor parte del trabajo."
  }
],
    hints: ["Usa `sorted(conteo.items(), key=lambda kv: (-kv[1], kv[0]))` para ordenar por dos criterios.", "Separa la primera línea con `split(\"\\n\", 1)`."],
    starterCode: String.raw`import sys


def main() -> None:
    datos = sys.stdin.read()
    # tu código aquí


main()
`,
    solution: String.raw`import re
import sys
from collections import Counter


def main() -> None:
    lineas = sys.stdin.read().split("\n", 1)
    k = int(lineas[0].strip() or 0)
    texto = lineas[1] if len(lineas) > 1 else ""
    palabras = re.findall(r"[^\W\d_]+", texto.lower())
    if not palabras or k <= 0:
        print("(vacío)")
        return
    conteo = Counter(palabras)
    orden = sorted(conteo.items(), key=lambda kv: (-kv[1], kv[0]))
    for palabra, n in orden[:k]:
        print(palabra, n)


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "3\nEl gato y el perro. ¡El GATO duerme!\n",
    "expected": "el 3\ngato 2\nduerme 1\n"
  },
  {
    "name": "varias líneas",
    "input": "2\nuno dos tres\ndos tres\ntres\n",
    "expected": "tres 3\ndos 2\n"
  }
],
    hiddenTests: [
  {
    "name": "unicode y dígitos",
    "input": "3\nÑandú ñandú, canción42canción año_año\n",
    "expected": "año 2\ncanción 2\nñandú 2\n"
  },
  {
    "name": "k mayor que palabras",
    "input": "10\nhola hola mundo\n",
    "expected": "hola 2\nmundo 1\n"
  },
  {
    "name": "sin palabras",
    "input": "5\n123 456 !!! ___\n",
    "expected": "(vacío)\n"
  },
  {
    "name": "k cero",
    "input": "0\nalgo de texto\n",
    "expected": "(vacío)\n"
  },
  {
    "name": "empates alfabéticos",
    "input": "3\nzeta beta alfa beta zeta alfa gama\n",
    "expected": "alfa 2\nbeta 2\nzeta 2\n"
  }
],
  },
  {
    id: "python-aplanar-json",
    skillId: "python",
    kind: "io",
    language: "python",
    title: "Aplanar un documento JSON",
    difficulty: 2,
    minutes: 18,
    prompt: [
  {
    "type": "p",
    "text": "Muchos sistemas (variables de entorno, logs, hojas de cálculo) necesitan datos planos. Recibes por stdin un documento JSON cuya raíz es un objeto, posiblemente en varias líneas. Imprime cada valor **hoja** en una línea con el formato `ruta=valor`."
  },
  {
    "type": "list",
    "items": [
      "La ruta une las claves con `.`; los elementos de una lista usan su índice (empezando en 0) como segmento.",
      "Una hoja es cualquier valor que no sea un objeto o lista **no vacíos**: números, strings, booleanos, `null`, `{}` y `[]`.",
      "El valor se imprime serializado como JSON con `json.dumps(valor, ensure_ascii=False)`, así los strings llevan comillas y `true`/`null` se ven como en JSON.",
      "Respeta el orden en que aparecen las claves en el documento.",
      "Si la raíz es un objeto vacío, imprime `(vacío)`."
    ]
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\n{\"app\": {\"debug\": false, \"puertos\": [80, 443]}, \"nombre\": \"forja\"}\nSalida:\napp.debug=false\napp.puertos.0=80\napp.puertos.1=443\nnombre=\"forja\""
  },
  {
    "type": "callout",
    "tone": "info",
    "text": "`json.loads` conserva el orden de las claves porque los diccionarios de Python mantienen el orden de inserción."
  }
],
    hints: ["Escribe una función recursiva `aplanar(valor, ruta, salida)`.", "Distingue con `isinstance(valor, dict)` y `isinstance(valor, list)`, y trata aparte los contenedores vacíos."],
    starterCode: String.raw`import json
import sys


def main() -> None:
    datos = json.loads(sys.stdin.read())
    # tu código aquí: recorre datos e imprime ruta=valor


main()
`,
    solution: String.raw`import json
import sys


def aplanar(valor, ruta, salida):
    if isinstance(valor, dict) and valor:
        for clave, v in valor.items():
            aplanar(v, f"{ruta}.{clave}" if ruta else clave, salida)
    elif isinstance(valor, list) and valor:
        for i, v in enumerate(valor):
            aplanar(v, f"{ruta}.{i}" if ruta else str(i), salida)
    else:
        salida.append(f"{ruta}={json.dumps(valor, ensure_ascii=False)}")


def main() -> None:
    datos = json.loads(sys.stdin.read())
    salida: list[str] = []
    if datos:
        aplanar(datos, "", salida)
    print("\n".join(salida) if salida else "(vacío)")


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "{\"app\": {\"debug\": false, \"puertos\": [80, 443]}, \"nombre\": \"forja\"}\n",
    "expected": "app.debug=false\napp.puertos.0=80\napp.puertos.1=443\nnombre=\"forja\"\n"
  },
  {
    "name": "plano",
    "input": "{\"a\": 1, \"b\": \"dos\", \"c\": null}\n",
    "expected": "a=1\nb=\"dos\"\nc=null\n"
  }
],
    hiddenTests: [
  {
    "name": "vacío",
    "input": "{}\n",
    "expected": "(vacío)\n"
  },
  {
    "name": "contenedores vacíos y unicode",
    "input": "{\"x\": {}, \"y\": [], \"z\": {\"ñandú\": \"árbol\"}}\n",
    "expected": "x={}\ny=[]\nz.ñandú=\"árbol\"\n"
  },
  {
    "name": "listas anidadas",
    "input": "{\"m\": [[1, 2], [3, {\"k\": [true]}]]}\n",
    "expected": "m.0.0=1\nm.0.1=2\nm.1.0=3\nm.1.1.k.0=true\n"
  },
  {
    "name": "varias líneas y decimales",
    "input": "{\n  \"precio\": 19.5,\n  \"tags\": [\"a\", \"b\"],\n  \"meta\": {\"v\": -3}\n}\n",
    "expected": "precio=19.5\ntags.0=\"a\"\ntags.1=\"b\"\nmeta.v=-3\n"
  }
],
  },
  {
    id: "python-fusionar-intervalos",
    skillId: "python",
    kind: "io",
    language: "python",
    title: "Fusionar franjas horarias",
    difficulty: 2,
    minutes: 15,
    prompt: [
  {
    "type": "p",
    "text": "Un sistema de reservas guarda franjas ocupadas como intervalos de minutos. La primera línea trae `n`; cada una de las `n` líneas siguientes, dos enteros `a b`. Fusiona los intervalos que se solapan o se tocan (`[1, 3]` y `[3, 5]` forman `[1, 5]`) e imprime los resultados ordenados por inicio, uno por línea como `inicio fin`."
  },
  {
    "type": "list",
    "items": [
      "Si un intervalo viene invertido (`a > b`), normalízalo a `min max`.",
      "Los valores pueden ser negativos.",
      "Si `n` es 0, imprime `ninguno`."
    ]
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\n4\n1 3\n2 6\n8 10\n10 12\nSalida:\n1 6\n8 12"
  },
  {
    "type": "callout",
    "tone": "tip",
    "text": "Ordena primero por inicio: así solo tienes que comparar cada intervalo con el último fusionado."
  }
],
    hints: ["Tras ordenar, si `inicio <= fin_del_último`, extiende el último con `max`."],
    starterCode: String.raw`import sys


def main() -> None:
    datos = sys.stdin.read()
    # tu código aquí


main()
`,
    solution: String.raw`import sys


def main() -> None:
    datos = sys.stdin.read().split()
    n = int(datos[0])
    pares = [(int(datos[1 + 2 * i]), int(datos[2 + 2 * i])) for i in range(n)]
    intervalos = sorted((min(a, b), max(a, b)) for a, b in pares)
    fusionados: list[list[int]] = []
    for ini, fin in intervalos:
        if fusionados and ini <= fusionados[-1][1]:
            fusionados[-1][1] = max(fusionados[-1][1], fin)
        else:
            fusionados.append([ini, fin])
    if not fusionados:
        print("ninguno")
    for ini, fin in fusionados:
        print(ini, fin)


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "4\n1 3\n2 6\n8 10\n10 12\n",
    "expected": "1 6\n8 12\n"
  },
  {
    "name": "sin solapes",
    "input": "3\n5 6\n1 2\n3 4\n",
    "expected": "1 2\n3 4\n5 6\n"
  }
],
    hiddenTests: [
  {
    "name": "vacío",
    "input": "0\n",
    "expected": "ninguno\n"
  },
  {
    "name": "invertidos y negativos",
    "input": "3\n4 -2\n-5 -3\n10 7\n",
    "expected": "-5 -3\n-2 4\n7 10\n"
  },
  {
    "name": "contenido dentro de otro",
    "input": "3\n1 100\n20 30\n50 60\n",
    "expected": "1 100\n"
  },
  {
    "name": "repetidos",
    "input": "3\n2 2\n2 2\n2 3\n",
    "expected": "2 3\n"
  },
  {
    "name": "grandes",
    "input": "2\n1000000000 2000000000\n1500000000 2500000000\n",
    "expected": "1000000000 2500000000\n"
  }
],
  },
  {
    id: "python-cache-lru",
    skillId: "python",
    kind: "io",
    language: "python",
    title: "Una caché LRU con OrderedDict",
    difficulty: 3,
    minutes: 25,
    prompt: [
  {
    "type": "p",
    "text": "Implementa una caché **LRU** (*least recently used*): cuando se llena, expulsa la clave usada hace más tiempo. Es lo que hace `functools.lru_cache` por dentro. La primera línea trae la capacidad `c`. Cada línea siguiente es un comando:"
  },
  {
    "type": "list",
    "items": [
      "`PUT clave valor`: guarda o actualiza el valor y marca la clave como la más reciente. Si se supera la capacidad, expulsa la menos reciente e imprime `EXPULSADA clave`.",
      "`GET clave`: imprime el valor y marca la clave como la más reciente; si no existe, imprime `MISS`.",
      "Al terminar, imprime `CACHE: ` seguido de las claves de la **más reciente a la menos reciente** separadas por espacios, o `CACHE: (vacía)`.",
      "Con capacidad 0 no se guarda nada y `PUT` no imprime nada. Ignora líneas vacías."
    ]
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\n2\nPUT a 1\nPUT b 2\nGET a\nPUT c 3\nGET b\nGET c\nSalida:\n1\nEXPULSADA b\nMISS\n3\nCACHE: c a"
  },
  {
    "type": "callout",
    "tone": "warning",
    "text": "Actualizar una clave existente también la convierte en la más reciente, y nunca provoca una expulsión."
  }
],
    hints: ["`OrderedDict.move_to_end(clave)` y `popitem(last=False)` hacen casi todo el trabajo.", "Encapsula la lógica en una clase `CacheLRU` con métodos `get` y `put`."],
    starterCode: String.raw`import sys
from collections import OrderedDict


class CacheLRU:
    def __init__(self, capacidad: int) -> None:
        self.capacidad = capacidad
        self.datos: OrderedDict[str, str] = OrderedDict()

    def get(self, clave: str) -> str | None:
        return None  # tu código aquí

    def put(self, clave: str, valor: str) -> str | None:
        return None  # tu código aquí: devuelve la clave expulsada, si la hay


def main() -> None:
    lineas = sys.stdin.read().splitlines()
    cache = CacheLRU(int(lineas[0]))
    # procesa los comandos


main()
`,
    solution: String.raw`import sys
from collections import OrderedDict


class CacheLRU:
    def __init__(self, capacidad: int) -> None:
        self.capacidad = capacidad
        self.datos: OrderedDict[str, str] = OrderedDict()

    def get(self, clave: str) -> str | None:
        if clave not in self.datos:
            return None
        self.datos.move_to_end(clave)
        return self.datos[clave]

    def put(self, clave: str, valor: str) -> str | None:
        """Guarda el valor y devuelve la clave expulsada, si la hay."""
        if self.capacidad <= 0:
            return None
        if clave in self.datos:
            self.datos.move_to_end(clave)
            self.datos[clave] = valor
            return None
        self.datos[clave] = valor
        if len(self.datos) > self.capacidad:
            expulsada, _ = self.datos.popitem(last=False)
            return expulsada
        return None


def main() -> None:
    lineas = sys.stdin.read().splitlines()
    cache = CacheLRU(int(lineas[0]))
    for linea in lineas[1:]:
        partes = linea.split()
        if not partes:
            continue
        if partes[0] == "GET":
            valor = cache.get(partes[1])
            print(valor if valor is not None else "MISS")
        elif partes[0] == "PUT":
            expulsada = cache.put(partes[1], partes[2])
            if expulsada is not None:
                print(f"EXPULSADA {expulsada}")
    claves = list(reversed(cache.datos))
    print("CACHE: " + (" ".join(claves) if claves else "(vacía)"))


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "2\nPUT a 1\nPUT b 2\nGET a\nPUT c 3\nGET b\nGET c\n",
    "expected": "1\nEXPULSADA b\nMISS\n3\nCACHE: c a\n"
  },
  {
    "name": "actualizar no expulsa",
    "input": "2\nPUT x 1\nPUT y 2\nPUT x 9\nGET x\nPUT z 3\n",
    "expected": "9\nEXPULSADA y\nCACHE: z x\n"
  }
],
    hiddenTests: [
  {
    "name": "capacidad cero",
    "input": "0\nPUT a 1\nGET a\n",
    "expected": "MISS\nCACHE: (vacía)\n"
  },
  {
    "name": "capacidad uno",
    "input": "1\nPUT a 1\nPUT b 2\nGET a\nGET b\nPUT b 3\nGET b\n",
    "expected": "EXPULSADA a\nMISS\n2\n3\nCACHE: b\n"
  },
  {
    "name": "sin comandos",
    "input": "3\n",
    "expected": "CACHE: (vacía)\n"
  },
  {
    "name": "get refresca orden",
    "input": "3\nPUT a 1\nPUT b 2\nPUT c 3\nGET a\nGET b\nPUT d 4\nPUT e 5\nGET a\n",
    "expected": "1\n2\nEXPULSADA c\nEXPULSADA a\nMISS\nCACHE: e d b\n"
  },
  {
    "name": "unicode y líneas vacías",
    "input": "2\nPUT ñu ü\n\nGET ñu\nPUT café 1\nPUT té 2\n",
    "expected": "ü\nEXPULSADA ñu\nCACHE: té café\n"
  }
],
  },
  {
    id: "python-resumen-de-logs",
    skillId: "python",
    kind: "io",
    language: "python",
    title: "Resumen de logs por servicio",
    difficulty: 2,
    minutes: 20,
    prompt: [
  {
    "type": "p",
    "text": "Tu equipo quiere un resumen rápido de los logs de varios microservicios. Cada línea de la entrada tiene cuatro campos separados por espacios: `marca NIVEL servicio latencia`, por ejemplo `2026-05-01T10:00:00Z INFO pagos 120ms`."
  },
  {
    "type": "list",
    "items": [
      "Una línea es **válida** si tiene exactamente 4 campos, el nivel es `DEBUG`, `INFO`, `WARNING` o `ERROR`, la latencia es un entero seguido de `ms` (como `85ms`) y la marca es una fecha ISO 8601 que `datetime.fromisoformat` acepta **con zona horaria** (las fechas sin zona son inválidas).",
      "Ignora las líneas en blanco; cualquier otra línea no válida cuenta como inválida.",
      "Para cada servicio, en orden alfabético, imprime `servicio total=N errores=E media=X.XXms max=Mms`, con la media de latencia con dos decimales y `errores` contando las líneas de nivel `ERROR`.",
      "Al final imprime siempre `invalidas=K`."
    ]
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\n2026-05-01T10:00:00Z INFO pagos 120ms\n2026-05-01T10:00:01Z ERROR pagos 300ms\n2026-05-01T10:00:02+02:00 INFO auth 15ms\n2026-05-01T10:00:03 INFO auth 15ms\nSalida:\nauth total=1 errores=0 media=15.00ms max=15ms\npagos total=2 errores=1 media=210.00ms max=300ms\ninvalidas=1"
  },
  {
    "type": "callout",
    "tone": "tip",
    "text": "Separa el parseo en una función que devuelva una tupla o `None`; el bucle principal queda limpio y es fácil de testear."
  }
],
    hints: ["`re.fullmatch(r\"(\\d+)ms\", campo)` valida y extrae la latencia a la vez.", "`datetime.fromisoformat` lanza `ValueError` con fechas inválidas, y su `tzinfo` es `None` si no traen zona."],
    starterCode: String.raw`import sys
from datetime import datetime


def main() -> None:
    for linea in sys.stdin.read().splitlines():
        partes = linea.split()
        # tu código aquí
    print("invalidas=0")


main()
`,
    solution: String.raw`import re
import sys
from collections import defaultdict
from dataclasses import dataclass, field
from datetime import datetime

NIVELES = {"DEBUG", "INFO", "WARNING", "ERROR"}
LATENCIA = re.compile(r"(\d+)ms")


@dataclass
class Resumen:
    total: int = 0
    errores: int = 0
    latencias: list[int] = field(default_factory=list)


def parsear(linea: str) -> tuple[str, str, int] | None:
    partes = linea.split()
    if len(partes) != 4:
        return None
    marca, nivel, servicio, latencia = partes
    if nivel not in NIVELES:
        return None
    m = LATENCIA.fullmatch(latencia)
    if m is None:
        return None
    try:
        fecha = datetime.fromisoformat(marca)
    except ValueError:
        return None
    if fecha.tzinfo is None:
        return None
    return nivel, servicio, int(m.group(1))


def main() -> None:
    resumenes: defaultdict[str, Resumen] = defaultdict(Resumen)
    invalidas = 0
    for linea in sys.stdin.read().splitlines():
        if not linea.strip():
            continue
        registro = parsear(linea)
        if registro is None:
            invalidas += 1
            continue
        nivel, servicio, ms = registro
        r = resumenes[servicio]
        r.total += 1
        r.errores += nivel == "ERROR"
        r.latencias.append(ms)
    for servicio in sorted(resumenes):
        r = resumenes[servicio]
        media = sum(r.latencias) / len(r.latencias)
        print(f"{servicio} total={r.total} errores={r.errores} media={media:.2f}ms max={max(r.latencias)}ms")
    print(f"invalidas={invalidas}")


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "2026-05-01T10:00:00Z INFO pagos 120ms\n2026-05-01T10:00:01Z ERROR pagos 300ms\n2026-05-01T10:00:02+02:00 INFO auth 15ms\n2026-05-01T10:00:03 INFO auth 15ms\n",
    "expected": "auth total=1 errores=0 media=15.00ms max=15ms\npagos total=2 errores=1 media=210.00ms max=300ms\ninvalidas=1\n"
  },
  {
    "name": "todo válido",
    "input": "2026-01-01T00:00:00Z DEBUG api 10ms\n2026-01-01T00:00:01Z WARNING api 21ms\n",
    "expected": "api total=2 errores=0 media=15.50ms max=21ms\ninvalidas=0\n"
  }
],
    hiddenTests: [
  {
    "name": "entrada vacía",
    "input": "\n",
    "expected": "invalidas=0\n"
  },
  {
    "name": "todas inválidas",
    "input": "hola mundo\n2026-13-01T00:00:00Z INFO api 5ms\n2026-01-01T00:00:00Z FATAL api 5ms\n2026-01-01T00:00:00Z INFO api 5s\n2026-01-01T00:00:00Z INFO api -5ms\n",
    "expected": "invalidas=5\n"
  },
  {
    "name": "campos de más",
    "input": "2026-01-01T00:00:00Z INFO api 5ms extra\n2026-01-01T00:00:00Z ERROR api 7ms\n\n",
    "expected": "api total=1 errores=1 media=7.00ms max=7ms\ninvalidas=1\n"
  },
  {
    "name": "media con decimales",
    "input": "2026-01-01T00:00:00Z INFO b 1ms\n2026-01-01T00:00:00Z INFO b 2ms\n2026-01-01T00:00:00Z ERROR b 2ms\n2026-01-01T00:00:00Z ERROR a 0ms\n",
    "expected": "a total=1 errores=1 media=0.00ms max=0ms\nb total=3 errores=1 media=1.67ms max=2ms\ninvalidas=0\n"
  }
],
  },
];

export default exercises;
