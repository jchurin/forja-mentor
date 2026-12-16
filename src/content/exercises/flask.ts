import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "flask-autoescape-de-plantillas",
    skillId: "flask",
    kind: "io",
    language: "python",
    title: "Un mini motor de plantillas con autoescape",
    difficulty: 1,
    minutes: 15,
    prompt: [
  {
    "type": "p",
    "text": "Jinja2, en las plantillas `.html` de Flask, escapa automáticamente cada `{{ variable }}` para evitar XSS. Vas a reproducir ese comportamiento. La primera línea de la entrada es la plantilla. Cada línea siguiente tiene la forma `clave=valor` (el valor es todo lo que sigue al primer `=` y puede contener espacios, `=` o HTML)."
  },
  {
    "type": "list",
    "items": [
      "Sustituye cada expresión `{{ nombre }}` por el valor de la variable. Los espacios dentro de las llaves son opcionales: `{{nombre}}` también vale.",
      "Una variable no definida se reemplaza por un string vacío, como hace Jinja2 por defecto.",
      "Filtros encadenables con `|`: `upper` y `lower` transforman el texto; `safe` marca el resultado como seguro y **no** se escapa. Ignora filtros desconocidos.",
      "Si no es `safe`, escapa el resultado: `&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`, `\"` → `&#34;` y `'` → `&#39;` (las mismas entidades que usa MarkupSafe).",
      "Imprime la plantilla renderizada en una sola línea; el texto fuera de las expresiones se copia tal cual."
    ]
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\n<p>{{ saludo }}, {{ nombre|upper }}</p>\nsaludo=Hola\nnombre=<b>ana</b>\nSalida:\n<p>Hola, &lt;B&gt;ANA&lt;/B&gt;</p>"
  },
  {
    "type": "callout",
    "tone": "info",
    "text": "Flask no está instalado en el entorno de ejecución: modelarás su lógica solo con la biblioteca estándar de Python."
  },
  {
    "type": "callout",
    "tone": "tip",
    "text": "`re.sub` acepta una función como reemplazo: recibe cada coincidencia y devuelve el texto que la sustituye."
  }
],
    hints: ["Un patrón como `\\{\\{\\s*(\\w+)((?:\\s*\\|\\s*\\w+)*)\\s*\\}\\}` captura el nombre y la cadena de filtros.", "Escapa `&` primero si usas `str.replace` en cadena, o recorre carácter a carácter con un diccionario."],
    starterCode: String.raw`import re
import sys


def render(plantilla: str, contexto: dict[str, str]) -> str:
    # tu código aquí
    return plantilla


def main() -> None:
    lineas = sys.stdin.read().split("\n")
    contexto: dict[str, str] = {}
    for linea in lineas[1:]:
        if "=" in linea:
            clave, valor = linea.split("=", 1)
            contexto[clave] = valor
    print(render(lineas[0], contexto))


main()
`,
    solution: String.raw`import re
import sys

ESCAPES = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&#34;", "'": "&#39;"}
EXPRESION = re.compile(r"\{\{\s*(\w+)((?:\s*\|\s*\w+)*)\s*\}\}")


def escapar(texto: str) -> str:
    return "".join(ESCAPES.get(c, c) for c in texto)


def render(plantilla: str, contexto: dict[str, str]) -> str:
    def sustituir(m: re.Match) -> str:
        valor = contexto.get(m.group(1), "")
        filtros = [f.strip() for f in m.group(2).split("|") if f.strip()]
        seguro = False
        for f in filtros:
            if f == "upper":
                valor = valor.upper()
            elif f == "lower":
                valor = valor.lower()
            elif f == "safe":
                seguro = True
        return valor if seguro else escapar(valor)

    return EXPRESION.sub(sustituir, plantilla)


def main() -> None:
    lineas = sys.stdin.read().split("\n")
    plantilla = lineas[0]
    contexto: dict[str, str] = {}
    for linea in lineas[1:]:
        if "=" in linea:
            clave, valor = linea.split("=", 1)
            contexto[clave] = valor
    print(render(plantilla, contexto))


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "<p>{{ saludo }}, {{ nombre|upper }}</p>\nsaludo=Hola\nnombre=<b>ana</b>\n",
    "expected": "<p>Hola, &lt;B&gt;ANA&lt;/B&gt;</p>\n"
  },
  {
    "name": "safe y sin definir",
    "input": "<div>{{ bio|safe }}[{{ falta }}]</div>\nbio=<i>dev</i>\n",
    "expected": "<div><i>dev</i>[]</div>\n"
  }
],
    hiddenTests: [
  {
    "name": "comillas y ampersand",
    "input": "<a title=\"{{ t }}\">x</a>\nt=Tom & \"Jerry\" 'ok'\n",
    "expected": "<a title=\"Tom &amp; &#34;Jerry&#34; &#39;ok&#39;\">x</a>\n"
  },
  {
    "name": "ataque script",
    "input": "{{c}}\nc=<script>alert(1)</script>\n",
    "expected": "&lt;script&gt;alert(1)&lt;/script&gt;\n"
  },
  {
    "name": "filtros encadenados y espacios",
    "input": "{{ n | lower | safe }} {{n|upper}}\nn=<B>Ñandú</B>\n",
    "expected": "<b>ñandú</b> &lt;B&gt;ÑANDÚ&lt;/B&gt;\n"
  },
  {
    "name": "valor con signo igual",
    "input": "{{ q }}\nq=a=b&c=d\n",
    "expected": "a=b&amp;c=d\n"
  },
  {
    "name": "sin expresiones",
    "input": "<h1>Hola & adiós</h1>\n",
    "expected": "<h1>Hola & adiós</h1>\n"
  }
],
  },
  {
    id: "flask-paginacion-de-api",
    skillId: "flask",
    kind: "io",
    language: "python",
    title: "Paginación para un endpoint JSON",
    difficulty: 2,
    minutes: 18,
    prompt: [
  {
    "type": "p",
    "text": "Un endpoint `GET /api/v1/pedidos` debe paginar sus resultados, como harías con `db.paginate` en Flask-SQLAlchemy. La primera línea trae los ids de los elementos ya ordenados, separados por espacios (puede estar vacía). La segunda línea es la query string de la petición, por ejemplo `page=2&per_page=3` (puede estar vacía)."
  },
  {
    "type": "list",
    "items": [
      "Lee `page` (por defecto 1) y `per_page` (por defecto 10) como haría `request.args.get(\"page\", 1, type=int)`: si el valor no es un entero válido, usa el valor por defecto. Si una clave se repite, vale la **primera** aparición.",
      "Fuerza `page` a un mínimo de 1 y `per_page` al rango 1–50.",
      "`pages` es el número total de páginas (0 si no hay elementos). Una página fuera de rango devuelve `items` vacío.",
      "`prev` es `page - 1` si `page > 1`, si no `null`; `next` es `page + 1` si `page < pages`, si no `null`.",
      "Imprime el resultado con `json.dumps(respuesta)` (separadores por defecto) y exactamente estas claves en este orden: `items`, `meta` (`page`, `per_page`, `total`, `pages`) y `links` (`prev`, `next`)."
    ]
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\n1 2 3 4 5 6 7\npage=2&per_page=3\nSalida:\n{\"items\": [4, 5, 6], \"meta\": {\"page\": 2, \"per_page\": 3, \"total\": 7, \"pages\": 3}, \"links\": {\"prev\": 1, \"next\": 3}}"
  },
  {
    "type": "callout",
    "tone": "info",
    "text": "Flask no está instalado en el entorno de ejecución: modelarás su lógica solo con la biblioteca estándar de Python."
  },
  {
    "type": "callout",
    "tone": "warning",
    "text": "Limitar `per_page` no es opcional en una API real: sin un máximo, un cliente puede pedir un millón de filas y tumbar tu base de datos."
  }
],
    hints: ["`urllib.parse.parse_qsl(qs, keep_blank_values=True)` devuelve pares clave-valor en orden.", "`math.ceil(total / per_page)` calcula el número de páginas."],
    starterCode: String.raw`import json
import sys
from urllib.parse import parse_qsl


def main() -> None:
    lineas = sys.stdin.read().split("\n")
    items = [int(x) for x in lineas[0].split()]
    # tu código aquí
    print(json.dumps({"items": items}))


main()
`,
    solution: String.raw`import json
import math
import sys
from urllib.parse import parse_qsl


def entero(params: dict[str, str], clave: str, defecto: int) -> int:
    try:
        return int(params[clave])
    except (KeyError, ValueError):
        return defecto


def main() -> None:
    lineas = sys.stdin.read().split("\n")
    items = [int(x) for x in lineas[0].split()]
    params: dict[str, str] = {}
    for clave, valor in parse_qsl(lineas[1] if len(lineas) > 1 else "", keep_blank_values=True):
        params.setdefault(clave, valor)          # como MultiDict.get: gana el primero
    page = max(entero(params, "page", 1), 1)
    per_page = min(max(entero(params, "per_page", 10), 1), 50)
    total = len(items)
    pages = math.ceil(total / per_page)
    inicio = (page - 1) * per_page
    respuesta = {
        "items": items[inicio:inicio + per_page],
        "meta": {"page": page, "per_page": per_page, "total": total, "pages": pages},
        "links": {
            "prev": page - 1 if page > 1 else None,
            "next": page + 1 if page < pages else None,
        },
    }
    print(json.dumps(respuesta))


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "1 2 3 4 5 6 7\npage=2&per_page=3\n",
    "expected": "{\"items\": [4, 5, 6], \"meta\": {\"page\": 2, \"per_page\": 3, \"total\": 7, \"pages\": 3}, \"links\": {\"prev\": 1, \"next\": 3}}\n"
  },
  {
    "name": "valores por defecto",
    "input": "10 20 30\n\n",
    "expected": "{\"items\": [10, 20, 30], \"meta\": {\"page\": 1, \"per_page\": 10, \"total\": 3, \"pages\": 1}, \"links\": {\"prev\": null, \"next\": null}}\n"
  }
],
    hiddenTests: [
  {
    "name": "sin elementos",
    "input": "\npage=1\n",
    "expected": "{\"items\": [], \"meta\": {\"page\": 1, \"per_page\": 10, \"total\": 0, \"pages\": 0}, \"links\": {\"prev\": null, \"next\": null}}\n"
  },
  {
    "name": "página fuera de rango",
    "input": "1 2 3\npage=5&per_page=2\n",
    "expected": "{\"items\": [], \"meta\": {\"page\": 5, \"per_page\": 2, \"total\": 3, \"pages\": 2}, \"links\": {\"prev\": 4, \"next\": null}}\n"
  },
  {
    "name": "valores inválidos y límites",
    "input": "1 2 3 4 5\npage=-3&per_page=abc\n",
    "expected": "{\"items\": [1, 2, 3, 4, 5], \"meta\": {\"page\": 1, \"per_page\": 10, \"total\": 5, \"pages\": 1}, \"links\": {\"prev\": null, \"next\": null}}\n"
  },
  {
    "name": "per_page excesivo y repetidos",
    "input": "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118 119 120\nper_page=500&page=3&page=1\n",
    "expected": "{\"items\": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120], \"meta\": {\"page\": 3, \"per_page\": 50, \"total\": 120, \"pages\": 3}, \"links\": {\"prev\": 2, \"next\": null}}\n"
  },
  {
    "name": "per_page cero y última página",
    "input": "5 6 7 8\npage=4&per_page=0\n",
    "expected": "{\"items\": [8], \"meta\": {\"page\": 4, \"per_page\": 1, \"total\": 4, \"pages\": 4}, \"links\": {\"prev\": 3, \"next\": null}}\n"
  }
],
  },
  {
    id: "flask-validar-cuerpo-json",
    skillId: "flask",
    kind: "io",
    language: "python",
    title: "Validar el cuerpo JSON de un registro",
    difficulty: 2,
    minutes: 22,
    prompt: [
  {
    "type": "p",
    "text": "Estás escribiendo la validación de `POST /api/v1/usuarios`, que en Flask leería `request.get_json(silent=True)`. La entrada es el cuerpo de la petición (texto). Valida y responde:"
  },
  {
    "type": "list",
    "items": [
      "Si el texto no es JSON válido, imprime `400 cuerpo JSON inválido`. Si es JSON pero no un objeto, imprime `400 se esperaba un objeto`.",
      "`email` (obligatorio): string con exactamente una `@`, sin espacios internos tras quitar los de los extremos, con parte local no vacía y un dominio con al menos un punto y sin partes vacías (`a@b.co` vale, `a@b.` o `a@.co` no). Error: `formato inválido`.",
      "`nombre` (obligatorio): string de 1 a 50 caracteres tras quitar espacios de los extremos. Error: `debe tener entre 1 y 50 caracteres`.",
      "`edad` (obligatorio): entero (los booleanos **no** cuentan) entre 13 y 120. Errores: `debe ser un entero` o `debe estar entre 13 y 120`.",
      "`rol` (opcional, por defecto `lector`): `lector` o `editor`. Error: `debe ser lector o editor`.",
      "Un campo obligatorio ausente da `es obligatorio`. Cualquier otra clave da `campo no permitido`.",
      "Con errores, imprime `422` y luego una línea `campo: mensaje` por error, ordenadas por campo. Sin errores, imprime `201` y luego el objeto limpio (`email` sin espacios y en minúsculas, `nombre` sin espacios en los extremos, `edad`, `rol`) con `json.dumps(obj, ensure_ascii=False, sort_keys=True)`."
    ]
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\n{\"email\": \" Ana@Ejemplo.COM \", \"nombre\": \" Ana \", \"edad\": 30}\nSalida:\n201\n{\"edad\": 30, \"email\": \"ana@ejemplo.com\", \"nombre\": \"Ana\", \"rol\": \"lector\"}"
  },
  {
    "type": "callout",
    "tone": "info",
    "text": "Flask no está instalado en el entorno de ejecución: modelarás su lógica solo con la biblioteca estándar de Python."
  },
  {
    "type": "callout",
    "tone": "tip",
    "text": "Reúne todos los errores en un diccionario antes de responder: el cliente podrá corregirlos de una sola vez."
  }
],
    hints: ["Recuerda que `isinstance(True, int)` es `True` en Python.", "Distingue \"la clave no está\" (`\"edad\" not in datos`) de \"la clave tiene un valor inválido\"."],
    starterCode: String.raw`import json
import sys


def main() -> None:
    cuerpo = sys.stdin.read()
    datos = json.loads(cuerpo)
    # tu código aquí
    print("201")


main()
`,
    solution: String.raw`import json
import sys

PERMITIDOS = {"email", "nombre", "edad", "rol"}
ROLES = ("lector", "editor")


def email_valido(valor: object) -> bool:
    if not isinstance(valor, str):
        return False
    valor = valor.strip()
    if valor.count("@") != 1 or any(c.isspace() for c in valor):
        return False
    usuario, dominio = valor.split("@")
    partes = dominio.split(".")
    return bool(usuario) and len(partes) >= 2 and all(partes)


def validar(datos: dict) -> tuple[dict[str, str], dict]:
    errores: dict[str, str] = {}
    for clave in datos:
        if clave not in PERMITIDOS:
            errores[clave] = "campo no permitido"

    if "email" not in datos:
        errores["email"] = "es obligatorio"
    elif not email_valido(datos["email"]):
        errores["email"] = "formato inválido"

    nombre = datos.get("nombre")
    if "nombre" not in datos:
        errores["nombre"] = "es obligatorio"
    elif not isinstance(nombre, str) or not 1 <= len(nombre.strip()) <= 50:
        errores["nombre"] = "debe tener entre 1 y 50 caracteres"

    edad = datos.get("edad")
    if "edad" not in datos:
        errores["edad"] = "es obligatorio"
    elif not isinstance(edad, int) or isinstance(edad, bool):
        errores["edad"] = "debe ser un entero"
    elif not 13 <= edad <= 120:
        errores["edad"] = "debe estar entre 13 y 120"

    rol = datos.get("rol", "lector")
    if rol not in ROLES:
        errores["rol"] = "debe ser lector o editor"

    if errores:
        return errores, {}
    limpio = {
        "email": datos["email"].strip().lower(),
        "nombre": nombre.strip(),
        "edad": edad,
        "rol": rol,
    }
    return {}, limpio


def main() -> None:
    cuerpo = sys.stdin.read()
    try:
        datos = json.loads(cuerpo)
    except json.JSONDecodeError:
        print("400 cuerpo JSON inválido")
        return
    if not isinstance(datos, dict):
        print("400 se esperaba un objeto")
        return
    errores, limpio = validar(datos)
    if errores:
        print("422")
        for campo in sorted(errores):
            print(f"{campo}: {errores[campo]}")
    else:
        print("201")
        print(json.dumps(limpio, ensure_ascii=False, sort_keys=True))


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "{\"email\": \" Ana@Ejemplo.COM \", \"nombre\": \" Ana \", \"edad\": 30}\n",
    "expected": "201\n{\"edad\": 30, \"email\": \"ana@ejemplo.com\", \"nombre\": \"Ana\", \"rol\": \"lector\"}\n"
  },
  {
    "name": "varios errores",
    "input": "{\"email\": \"x\", \"edad\": true, \"rol\": \"admin\", \"extra\": 1}\n",
    "expected": "422\nedad: debe ser un entero\nemail: formato inválido\nextra: campo no permitido\nnombre: es obligatorio\nrol: debe ser lector o editor\n"
  }
],
    hiddenTests: [
  {
    "name": "json roto",
    "input": "{\"email\": \"a@b.co\",\n",
    "expected": "400 cuerpo JSON inválido\n"
  },
  {
    "name": "no es objeto",
    "input": "[1, 2, 3]\n",
    "expected": "400 se esperaba un objeto\n"
  },
  {
    "name": "objeto vacío",
    "input": "{}\n",
    "expected": "422\nedad: es obligatorio\nemail: es obligatorio\nnombre: es obligatorio\n"
  },
  {
    "name": "límites y unicode",
    "input": "{\"email\": \"ñu@dominio.es\", \"nombre\": \"ññññññññññññññññññññññññññññññññññññññññññññññññññ\", \"edad\": 120, \"rol\": \"editor\"}\n",
    "expected": "201\n{\"edad\": 120, \"email\": \"ñu@dominio.es\", \"nombre\": \"ññññññññññññññññññññññññññññññññññññññññññññññññññ\", \"rol\": \"editor\"}\n"
  },
  {
    "name": "casos borde de formato",
    "input": "{\"email\": \"a@b.\", \"nombre\": \"   \", \"edad\": 12.5, \"rol\": null}\n",
    "expected": "422\nedad: debe ser un entero\nemail: formato inválido\nnombre: debe tener entre 1 y 50 caracteres\nrol: debe ser lector o editor\n"
  }
],
  },
  {
    id: "flask-enrutador-con-conversores",
    skillId: "flask",
    kind: "io",
    language: "python",
    title: "Un enrutador con conversores al estilo Werkzeug",
    difficulty: 2,
    minutes: 25,
    prompt: [
  {
    "type": "p",
    "text": "Flask delega el enrutamiento en Werkzeug: cada regla como `/productos/<int:id>` se compila a una expresión regular y, al llegar una petición, se busca la regla que encaja. Vas a implementar una versión simplificada."
  },
  {
    "type": "p",
    "text": "La primera línea trae `n`. Las `n` líneas siguientes son reglas `METODOS PATRON ENDPOINT`, donde `METODOS` es una lista separada por comas (`GET,POST`). Después viene `m` y `m` peticiones `METODO RUTA`. Para cada petición imprime:"
  },
  {
    "type": "list",
    "items": [
      "`200 endpoint args` con la primera regla (en orden de declaración) cuyo patrón encaja con la ruta completa **y** admite el método. `args` es un objeto JSON (`json.dumps(args, ensure_ascii=False)`) con las variables en el orden del patrón.",
      "`405` si la ruta encaja con alguna regla pero ninguna de ellas admite el método.",
      "`404` si ninguna regla encaja con la ruta."
    ]
  },
  {
    "type": "p",
    "text": "Conversores: `<nombre>` o `<string:nombre>` captura uno o más caracteres sin `/`; `<int:nombre>` captura uno o más dígitos y se convierte a entero; `<path:nombre>` captura uno o más caracteres cualesquiera, incluidas barras. El resto del patrón se compara literalmente."
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\n3\nGET /productos/<int:id> ver\nPOST /productos crear\nGET /docs/<path:ruta> docs\n4\nGET /productos/42\nGET /productos\nGET /docs/a/b.md\nGET /nada\nSalida:\n200 ver {\"id\": 42}\n405\n200 docs {\"ruta\": \"a/b.md\"}\n404"
  },
  {
    "type": "callout",
    "tone": "info",
    "text": "Flask no está instalado en el entorno de ejecución: modelarás su lógica solo con la biblioteca estándar de Python."
  },
  {
    "type": "callout",
    "tone": "info",
    "text": "El Werkzeug real ordena las reglas por especificidad en lugar de por orden de declaración, y añade `HEAD` y `OPTIONS` automáticamente; aquí lo simplificamos."
  }
],
    hints: ["Construye el regex recorriendo las variables con `re.finditer(r\"<(?:(\\w+):)?(\\w+)>\", patron)` y aplica `re.escape` a los trozos literales.", "Usa grupos con nombre `(?P<id>[0-9]+)` y `fullmatch` para exigir que encaje toda la ruta."],
    starterCode: String.raw`import json
import re
import sys


def main() -> None:
    lineas = [l for l in sys.stdin.read().splitlines() if l.strip()]
    n = int(lineas[0])
    reglas = [linea.split() for linea in lineas[1:1 + n]]
    m = int(lineas[1 + n])
    for linea in lineas[2 + n:2 + n + m]:
        metodo, ruta = linea.split()
        # tu código aquí
        print("404")


main()
`,
    solution: String.raw`import json
import re
import sys

CONVERSORES = {"string": "[^/]+", "int": "[0-9]+", "path": ".+"}
VARIABLE = re.compile(r"<(?:(\w+):)?(\w+)>")


def compilar(patron: str) -> tuple[re.Pattern, dict[str, str]]:
    regex, tipos, pos = "", {}, 0
    for m in VARIABLE.finditer(patron):
        conversor = m.group(1) or "string"
        nombre = m.group(2)
        regex += re.escape(patron[pos:m.start()]) + f"(?P<{nombre}>{CONVERSORES[conversor]})"
        tipos[nombre] = conversor
        pos = m.end()
    regex += re.escape(patron[pos:])
    return re.compile(regex), tipos


def main() -> None:
    lineas = [l for l in sys.stdin.read().splitlines() if l.strip()]
    n = int(lineas[0])
    reglas = []
    for linea in lineas[1:1 + n]:
        metodos, patron, endpoint = linea.split()
        regex, tipos = compilar(patron)
        reglas.append((set(metodos.split(",")), regex, tipos, endpoint))
    m = int(lineas[1 + n])
    for linea in lineas[2 + n:2 + n + m]:
        metodo, ruta = linea.split()
        coincide_ruta = False
        for metodos, regex, tipos, endpoint in reglas:
            encaje = regex.fullmatch(ruta)
            if encaje is None:
                continue
            coincide_ruta = True
            if metodo in metodos:
                args = {k: int(v) if tipos[k] == "int" else v for k, v in encaje.groupdict().items()}
                print(f"200 {endpoint} {json.dumps(args, ensure_ascii=False)}")
                break
        else:
            print("405" if coincide_ruta else "404")


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "3\nGET /productos/<int:id> ver\nPOST /productos crear\nGET /docs/<path:ruta> docs\n4\nGET /productos/42\nGET /productos\nGET /docs/a/b.md\nGET /nada\n",
    "expected": "200 ver {\"id\": 42}\n405\n200 docs {\"ruta\": \"a/b.md\"}\n404\n"
  },
  {
    "name": "varias variables",
    "input": "1\nGET /usuarios/<nombre>/pedidos/<int:pid> pedido\n2\nGET /usuarios/ana/pedidos/7\nGET /usuarios/ana/pedidos/x\n",
    "expected": "200 pedido {\"nombre\": \"ana\", \"pid\": 7}\n404\n"
  }
],
    hiddenTests: [
  {
    "name": "orden de declaración",
    "input": "2\nGET /items/<int:id> por_id\nGET /items/<slug> por_slug\n3\nGET /items/10\nGET /items/diez\nDELETE /items/10\n",
    "expected": "200 por_id {\"id\": 10}\n200 por_slug {\"slug\": \"diez\"}\n405\n"
  },
  {
    "name": "métodos y 405",
    "input": "2\nGET,POST /pedidos lista\nDELETE /pedidos/<int:id> borrar\n4\nPOST /pedidos\nPUT /pedidos\nDELETE /pedidos/3\nGET /pedidos/3\n",
    "expected": "200 lista {}\n405\n200 borrar {\"id\": 3}\n405\n"
  },
  {
    "name": "literales con punto y unicode",
    "input": "2\nGET /facturas/<int:id>.pdf pdf\nGET /tags/<string:t> tag\n3\nGET /facturas/15.pdf\nGET /facturas/15xpdf\nGET /tags/ñandú\n",
    "expected": "200 pdf {\"id\": 15}\n404\n200 tag {\"t\": \"ñandú\"}\n"
  },
  {
    "name": "string no admite barras",
    "input": "1\nGET /a/<x> a\n3\nGET /a/b/c\nGET /a/\nGET /a/b\n",
    "expected": "404\n404\n200 a {\"x\": \"b\"}\n"
  },
  {
    "name": "path con sufijo y vacío",
    "input": "1\nGET /static/<path:archivo>/raw raw\n2\nGET /static/css/app.css/raw\nGET /static//raw\n",
    "expected": "200 raw {\"archivo\": \"css/app.css\"}\n404\n"
  }
],
  },
  {
    id: "flask-registro-de-blueprints-y-url-for",
    skillId: "flask",
    kind: "io",
    language: "python",
    title: "Registro de blueprints y url_for",
    difficulty: 3,
    minutes: 30,
    prompt: [
  {
    "type": "p",
    "text": "Vas a modelar cómo Flask registra blueprints y construye URLs con `url_for`. La entrada es una secuencia de comandos, uno por línea (ignora las vacías):"
  },
  {
    "type": "list",
    "items": [
      "`BP nombre prefijo`: define un blueprint con un `url_prefix` (`-` significa sin prefijo).",
      "`ROUTE destino regla endpoint`: añade una regla. `destino` es `app` o el nombre de un blueprint definido; si no existe, imprime `ERROR destino no existe`.",
      "`REGISTER nombre [prefijo]`: registra el blueprint en la app. El prefijo opcional sustituye al del blueprint (`-` = sin prefijo). Si no existe, imprime `ERROR nombre no existe`; si ya estaba registrado, `ERROR nombre ya registrado`.",
      "`URL_FOR endpoint clave=valor ...`: imprime la URL o `BuildError`."
    ]
  },
  {
    "type": "h2",
    "text": "Reglas de url_for"
  },
  {
    "type": "list",
    "items": [
      "Los endpoints de la app son su nombre (`inicio`); los de un blueprint, `blueprint.vista` (`admin.panel`). Solo se pueden construir los de blueprints **registrados**, con las rutas que tengan en el momento del `URL_FOR`.",
      "La URL de una regla de blueprint es `prefijo.rstrip(\"/\") + regla`.",
      "Las variables (`<nombre>`, `<string:nombre>`, `<int:nombre>`, `<path:nombre>`) se rellenan con los valores dados. Si falta alguna, o un valor de `int` no son solo dígitos, es `BuildError`.",
      "Codifica cada valor con `urllib.parse.quote(valor, safe=\"\")`, salvo los de `path`, que usan `safe=\"/\"`.",
      "Los valores sobrantes se añaden como query string ordenados por clave: `\"?\" + urlencode(sorted(sobrantes.items()))`."
    ]
  },
  {
    "type": "h2",
    "text": "Ejemplo"
  },
  {
    "type": "code",
    "lang": "text",
    "code": "Entrada:\nBP admin /admin\nROUTE admin / panel\nROUTE admin /usuarios/<int:id> usuario\nREGISTER admin\nURL_FOR admin.panel\nURL_FOR admin.usuario id=7 tab=perfil\nURL_FOR admin.usuario id=x\nSalida:\n/admin/\n/admin/usuarios/7?tab=perfil\nBuildError"
  },
  {
    "type": "callout",
    "tone": "info",
    "text": "Flask no está instalado en el entorno de ejecución: modelarás su lógica solo con la biblioteca estándar de Python."
  },
  {
    "type": "callout",
    "tone": "tip",
    "text": "Separa responsabilidades como lo hace Flask: una clase para el blueprint (que solo guarda rutas), otra para la app (registro y construcción) y una función que construya la URL a partir de una regla."
  }
],
    hints: ["Guarda el prefijo efectivo en el momento del `REGISTER`, no en el del `BP`.", "Copia el diccionario de valores y ve quitando los que consumes: lo que quede va a la query string."],
    starterCode: String.raw`import re
import sys
from urllib.parse import quote, urlencode


def main() -> None:
    for linea in sys.stdin.read().splitlines():
        partes = linea.split()
        if not partes:
            continue
        cmd, args = partes[0], partes[1:]
        if cmd == "URL_FOR":
            print("BuildError")  # tu código aquí
        # BP, ROUTE y REGISTER


main()
`,
    solution: String.raw`import re
import sys
from urllib.parse import quote, urlencode

VARIABLE = re.compile(r"<(?:(\w+):)?(\w+)>")


class ErrorDeConstruccion(Exception):
    pass


class Blueprint:
    def __init__(self, nombre: str, prefijo: str) -> None:
        self.nombre = nombre
        self.prefijo = prefijo
        self.rutas: dict[str, str] = {}


class App:
    def __init__(self) -> None:
        self.rutas: dict[str, str] = {}
        self.blueprints: dict[str, Blueprint] = {}
        self.registrados: dict[str, str] = {}      # nombre -> prefijo efectivo

    def construir(self, regla: str, valores: dict[str, str]) -> str:
        pendientes = dict(valores)
        partes, pos = [], 0
        for m in VARIABLE.finditer(regla):
            conversor, nombre = m.group(1) or "string", m.group(2)
            if nombre not in pendientes:
                raise ErrorDeConstruccion(nombre)
            valor = pendientes.pop(nombre)
            if conversor == "int" and not re.fullmatch(r"[0-9]+", valor):
                raise ErrorDeConstruccion(nombre)
            partes.append(regla[pos:m.start()])
            partes.append(quote(valor, safe="/" if conversor == "path" else ""))
            pos = m.end()
        partes.append(regla[pos:])
        url = "".join(partes)
        if pendientes:
            url += "?" + urlencode(sorted(pendientes.items()))
        return url

    def url_for(self, endpoint: str, valores: dict[str, str]) -> str:
        if "." in endpoint:
            bp_nombre, vista = endpoint.split(".", 1)
            if bp_nombre not in self.registrados or vista not in self.blueprints[bp_nombre].rutas:
                raise ErrorDeConstruccion(endpoint)
            prefijo = self.registrados[bp_nombre]
            regla = prefijo.rstrip("/") + self.blueprints[bp_nombre].rutas[vista]
        else:
            if endpoint not in self.rutas:
                raise ErrorDeConstruccion(endpoint)
            regla = self.rutas[endpoint]
        return self.construir(regla, valores)


def main() -> None:
    app = App()
    for linea in sys.stdin.read().splitlines():
        partes = linea.split()
        if not partes:
            continue
        cmd, args = partes[0], partes[1:]
        if cmd == "BP":
            app.blueprints[args[0]] = Blueprint(args[0], "" if args[1] == "-" else args[1])
        elif cmd == "ROUTE":
            destino, regla, endpoint = args
            if destino == "app":
                app.rutas[endpoint] = regla
            elif destino in app.blueprints:
                app.blueprints[destino].rutas[endpoint] = regla
            else:
                print(f"ERROR {destino} no existe")
        elif cmd == "REGISTER":
            nombre = args[0]
            if nombre not in app.blueprints:
                print(f"ERROR {nombre} no existe")
            elif nombre in app.registrados:
                print(f"ERROR {nombre} ya registrado")
            else:
                prefijo = args[1] if len(args) > 1 else app.blueprints[nombre].prefijo
                app.registrados[nombre] = "" if prefijo == "-" else prefijo
        elif cmd == "URL_FOR":
            valores = dict(a.split("=", 1) for a in args[1:])
            try:
                print(app.url_for(args[0], valores))
            except ErrorDeConstruccion:
                print("BuildError")


main()
`,
    tests: [
  {
    "name": "ejemplo",
    "input": "BP admin /admin\nROUTE admin / panel\nROUTE admin /usuarios/<int:id> usuario\nREGISTER admin\nURL_FOR admin.panel\nURL_FOR admin.usuario id=7 tab=perfil\nURL_FOR admin.usuario id=x\n",
    "expected": "/admin/\n/admin/usuarios/7?tab=perfil\nBuildError\n"
  },
  {
    "name": "app y sin registrar",
    "input": "ROUTE app / inicio\nBP blog /blog\nROUTE blog /<slug> post\nURL_FOR inicio\nURL_FOR blog.post slug=hola\nREGISTER blog\nURL_FOR blog.post slug=hola\n",
    "expected": "/\nBuildError\n/blog/hola\n"
  }
],
    hiddenTests: [
  {
    "name": "errores de registro",
    "input": "BP api /api\nREGISTER api\nREGISTER api\nREGISTER fantasma\nROUTE fantasma /x x\n",
    "expected": "ERROR api ya registrado\nERROR fantasma no existe\nERROR fantasma no existe\n"
  },
  {
    "name": "prefijo sustituido y barra final",
    "input": "BP api /api/\nROUTE api /pedidos/<int:id> pedido\nREGISTER api /v2\nURL_FOR api.pedido id=10\nURL_FOR api.pedido\n",
    "expected": "/v2/pedidos/10\nBuildError\n"
  },
  {
    "name": "codificación unicode y path",
    "input": "BP docs -\nROUTE docs /docs/<path:ruta> ver\nROUTE app /buscar/<q> buscar\nREGISTER docs\nURL_FOR docs.ver ruta=guía/intro-rápida.md\nURL_FOR docs.ver ruta=a/b\nURL_FOR buscar q=ñandú&más z=2 a=1\n",
    "expected": "/docs/gu%C3%ADa/intro-r%C3%A1pida.md\n/docs/a/b\n/buscar/%C3%B1and%C3%BA%26m%C3%A1s?a=1&z=2\n"
  },
  {
    "name": "ruta añadida tras registrar y endpoint inexistente",
    "input": "BP tienda /tienda\nREGISTER tienda -\nROUTE tienda /carrito carrito\nURL_FOR tienda.carrito\nURL_FOR tienda.pago\nURL_FOR carrito\n",
    "expected": "/carrito\nBuildError\nBuildError\n"
  }
],
  },
];

export default exercises;
