import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) Paginación con validación de query ──
  {
    id: "fastapi-paginacion-skip-limit",
    skillId: "fastapi",
    kind: "io",
    language: "python",
    title: "Paginación skip/limit con validación de query",
    difficulty: 1,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "En FastAPI escribirías `skip: Annotated[int, Query(ge=0)] = 0` y `limit: Annotated[int, Query(ge=1, le=100)] = 10`, y el framework validaría la query por ti. Aquí vas a modelar esa validación y la paginación con la biblioteca estándar.",
      },
      { type: "h2", text: "Entrada" },
      {
        type: "list",
        items: [
          "Primera línea: `n`, el número de elementos. Siguen `n` líneas con el nombre de cada elemento (sin comas, puede tener unicode).",
          "Después, `m`, el número de peticiones, y `m` líneas con la forma `GET /items` o `GET /items?clave=valor&...`.",
        ],
      },
      { type: "h2", text: "Reglas" },
      {
        type: "list",
        items: [
          "`skip` vale 0 si no llega; `limit`, 10. Un valor es un entero válido si cumple `-?\\d+` completo (por ejemplo `007` es 7; `\"\"`, `abc` o `1.5` no lo son).",
          "Si una clave se repite, gana el **último** valor (como en Starlette). Las claves desconocidas se ignoran.",
          "`skip` debe ser `>= 0` y `limit` estar entre 1 y 100. Si algo falla, imprime `422` seguido de los nombres que fallan, en el orden `skip`, `limit`.",
          "Si todo es válido, imprime `200 total=<n> skip=<s> limit=<l> items=<nombres separados por comas o -> next=<s+l o ->`. `next` es `s+l` solo si `s+l < n`.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
ana
beto
caro
2
GET /items?skip=1&limit=1
GET /items?limit=0
Salida:
200 total=3 skip=1 limit=1 items=beto next=2
422 limit`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "`urllib.parse.urlsplit` y `parse_qsl(..., keep_blank_values=True)` hacen el trabajo pesado de leer la query string; convertir la lista a `dict` hace que gane el último valor.",
      },
    ],
    hints: [
      "Lee todas las líneas con `sys.stdin.read().split(\"\\n\")` porque los nombres pueden contener espacios.",
      "El slicing de listas de Python nunca falla por salirse de rango: `items[7:17]` devuelve `[]`.",
    ],
    starterCode: `import re
import sys
from urllib.parse import parse_qsl, urlsplit


def main():
    lines = sys.stdin.read().split("\\n")
    n = int(lines[0])
    items = lines[1:1 + n]
    m = int(lines[1 + n])
    for line in lines[2 + n:2 + n + m]:
        # tu código aquí: lee skip y limit de la query, valida y pagina
        pass


main()
`,
    solution: `import re
import sys
from urllib.parse import parse_qsl, urlsplit


def parse_int(raw):
    return int(raw) if re.fullmatch(r"-?\\d+", raw) else None


def main():
    lines = sys.stdin.read().split("\\n")
    n = int(lines[0])
    items = lines[1:1 + n]
    m = int(lines[1 + n])
    for line in lines[2 + n:2 + n + m]:
        _, target = line.split(" ", 1)
        params = dict(parse_qsl(urlsplit(target).query, keep_blank_values=True))
        errors = []
        skip = parse_int(params.get("skip", "0"))
        if skip is None or skip < 0:
            errors.append("skip")
        limit = parse_int(params.get("limit", "10"))
        if limit is None or not 1 <= limit <= 100:
            errors.append("limit")
        if errors:
            print("422 " + " ".join(errors))
            continue
        page = items[skip:skip + limit]
        nxt = str(skip + limit) if skip + limit < n else "-"
        print(f"200 total={n} skip={skip} limit={limit} items={','.join(page) or '-'} next={nxt}")


main()
`,
    tests: [
      { name: "ejemplo", input: "3\nana\nbeto\ncaro\n2\nGET /items?skip=1&limit=1\nGET /items?limit=0\n", expected: "200 total=3 skip=1 limit=1 items=beto next=2\n422 limit\n" },
      { name: "valores por defecto y última página", input: "5\nana\nbeto\ncaro\ndani\neva\n2\nGET /items\nGET /items?skip=4&limit=2\n", expected: "200 total=5 skip=0 limit=10 items=ana,beto,caro,dani,eva next=-\n200 total=5 skip=4 limit=2 items=eva next=-\n" },
    ],
    hiddenTests: [
      { name: "ambos inválidos", input: "2\na\nb\n2\nGET /items?skip=-1&limit=0\nGET /items?limit=&skip=abc\n", expected: "422 skip limit\n422 skip limit\n" },
      { name: "lista vacía", input: "0\n1\nGET /items\n", expected: "200 total=0 skip=0 limit=10 items=- next=-\n" },
      { name: "repetidos: gana el último", input: "3\nx\ny\nz\n2\nGET /items?limit=5&limit=101&foo=1\nGET /items?skip=2&limit=1&skip=0\n", expected: "422 limit\n200 total=3 skip=0 limit=1 items=x next=1\n" },
      { name: "unicode, ceros a la izquierda y fuera de rango", input: "3\nñandú\n東京\nzoë\n3\nGET /items?skip=007&limit=100\nGET /items?skip=0&limit=2\nGET /items?skip=1.5\n", expected: "200 total=3 skip=7 limit=100 items=- next=-\n200 total=3 skip=0 limit=2 items=ñandú,東京 next=2\n422 skip\n" },
      { name: "límite exacto", input: "4\na\nb\nc\nd\n2\nGET /items?skip=2&limit=2\nGET /items?skip=1&limit=2\n", expected: "200 total=4 skip=2 limit=2 items=c,d next=-\n200 total=4 skip=1 limit=2 items=b,c next=3\n" },
    ],
  },

  // ── 2) Enrutamiento con parámetros de ruta ──
  {
    id: "fastapi-enrutamiento-parametros-de-ruta",
    skillId: "fastapi",
    kind: "io",
    language: "python",
    title: "Enrutamiento y parámetros de ruta tipados",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Starlette recorre las rutas **en orden de declaración** y FastAPI valida los parámetros de ruta según las anotaciones de tipo de la función. Vas a modelar ese proceso: dado un conjunto de rutas y peticiones, decide qué ruta atiende cada petición y qué valores reciben sus parámetros.",
      },
      { type: "h2", text: "Entrada" },
      {
        type: "list",
        items: [
          "Primera línea: `n`. Siguen `n` rutas con la forma `MÉTODO /patrón [nombre:tipo ...]`, por ejemplo `GET /users/{user_id} user_id:int`. Los segmentos `{nombre}` son parámetros; sus tipos posibles son `int`, `bool` y `str` (por defecto, si no se anota).",
          "Después `m` y `m` peticiones `MÉTODO /ruta`. Las rutas no tienen barra final, salvo la raíz `/`.",
        ],
      },
      { type: "h2", text: "Reglas" },
      {
        type: "list",
        ordered: true,
        items: [
          "Un patrón encaja con una ruta si tienen el mismo número de segmentos, los segmentos fijos son idénticos y los parámetros no están vacíos. **No** se miran los tipos para encajar.",
          "Se elige la **primera** ruta (en orden) que encaje y tenga el mismo método. Si ninguna encaja con el método pero alguna encaja en la ruta, imprime `405`; si ninguna encaja, `404`.",
          "Convierte los parámetros: `int` acepta `-?\\d+` completo (se imprime normalizado: `007` → `7`); `bool` acepta, sin distinguir mayúsculas, `true 1 yes on t y` → `true` y `false 0 no off f n` → `false`; `str` acepta cualquier cosa tal cual.",
          "Si algún parámetro falla, imprime `422` seguido de los nombres que fallan en orden de aparición en la ruta.",
          "Si todo va bien, imprime `200 R<i>` (i = número de la ruta, desde 1) seguido de `nombre=valor` por cada parámetro en orden.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
GET /users/me
GET /users/{user_id} user_id:int
DELETE /users/{user_id} user_id:int
4
GET /users/me
GET /users/42
GET /users/abc
POST /users/42
Salida:
200 R1
200 R2 user_id=42
422 user_id
405`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Este es el motivo por el que hay que declarar `/users/me` antes que `/users/{user_id}`: si el orden se invierte, `GET /users/me` encaja en la ruta parametrizada y responde 422.",
      },
    ],
    hints: [
      "Divide las rutas con `path.strip(\"/\").split(\"/\")` y trata la raíz `/` como un único segmento vacío.",
      "Mientras recorres las rutas, recuerda si alguna encajó solo en la ruta para poder distinguir 405 de 404.",
    ],
    starterCode: `import sys


def main():
    lines = sys.stdin.read().split("\\n")
    n = int(lines[0])
    routes = lines[1:1 + n]
    m = int(lines[1 + n])
    requests = lines[2 + n:2 + n + m]
    # tu código aquí


main()
`,
    solution: `import re
import sys

TRUE = {"true", "1", "yes", "on", "t", "y"}
FALSE = {"false", "0", "no", "off", "f", "n"}


def convert(kind, raw):
    """Devuelve (ok, texto_normalizado)."""
    if kind == "int":
        return (True, str(int(raw))) if re.fullmatch(r"-?\\d+", raw) else (False, None)
    if kind == "bool":
        low = raw.lower()
        if low in TRUE:
            return True, "true"
        if low in FALSE:
            return True, "false"
        return False, None
    return True, raw


def split_path(path):
    return path.strip("/").split("/") if path != "/" else [""]


def match(pattern, segments):
    if len(pattern) != len(segments):
        return None
    params = []
    for pat, seg in zip(pattern, segments):
        if pat.startswith("{") and pat.endswith("}"):
            if seg == "":
                return None
            params.append((pat[1:-1], seg))
        elif pat != seg:
            return None
    return params


def main():
    lines = sys.stdin.read().split("\\n")
    n = int(lines[0])
    routes = []
    for i in range(1, n + 1):
        parts = lines[i].split()
        method, path, annotations = parts[0], parts[1], parts[2:]
        types = dict(a.split(":", 1) for a in annotations)
        routes.append((method, split_path(path), types))
    m = int(lines[n + 1])
    for line in lines[n + 2:n + 2 + m]:
        method, path = line.split()
        segments = split_path(path)
        chosen = None
        path_matched = False
        for idx, (r_method, pattern, types) in enumerate(routes, start=1):
            params = match(pattern, segments)
            if params is None:
                continue
            if r_method == method:
                chosen = (idx, params, types)
                break
            path_matched = True
        if chosen is None:
            print("405" if path_matched else "404")
            continue
        idx, params, types = chosen
        out, errors = [], []
        for name, raw in params:
            ok, value = convert(types.get(name, "str"), raw)
            if ok:
                out.append(f"{name}={value}")
            else:
                errors.append(name)
        if errors:
            print("422 " + " ".join(errors))
        else:
            print(" ".join([f"200 R{idx}"] + out))


main()
`,
    tests: [
      {
        name: "ejemplo",
        input: "3\nGET /users/me\nGET /users/{user_id} user_id:int\nDELETE /users/{user_id} user_id:int\n4\nGET /users/me\nGET /users/42\nGET /users/abc\nPOST /users/42\n",
        expected: "200 R1\n200 R2 user_id=42\n422 user_id\n405\n",
      },
      {
        name: "ruta inexistente",
        input: "1\nGET /items/{item_id} item_id:int\n2\nGET /orders\nGET /items/7/extra\n",
        expected: "404\n404\n",
      },
    ],
    hiddenTests: [
      {
        name: "orden incorrecto de rutas",
        input: "2\nGET /users/{user_id} user_id:int\nGET /users/me\n1\nGET /users/me\n",
        expected: "422 user_id\n",
      },
      {
        name: "raíz, booleanos y unicode",
        input: "2\nGET /\nGET /files/{name}/{v} v:bool\n5\nGET /\nGET /files/ñandú.txt/YES\nGET /files/a/maybe\nPUT /\nGET /files/a\n",
        expected: "200 R1\n200 R2 name=ñandú.txt v=true\n422 v\n405\n404\n",
      },
      {
        name: "varios parámetros enteros",
        input: "1\nGET /a/{x}/b/{y} x:int y:int\n3\nGET /a/007/b/-3\nGET /a/x/b/y\nGET /a/1/c/2\n",
        expected: "200 R1 x=7 y=-3\n422 x y\n404\n",
      },
      {
        name: "mismo patrón con distintos métodos",
        input: "3\nPOST /orders\nGET /orders/{id} id:int\nGET /orders\n3\nGET /orders\nPOST /orders\nPATCH /orders/1\n",
        expected: "200 R3\n200 R1\n405\n",
      },
      {
        name: "str por defecto y decimales no son int",
        input: "2\nGET /tags/{tag}\nGET /p/{n} n:int\n2\nGET /tags/Café-123\nGET /p/1.5\n",
        expected: "200 R1 tag=Café-123\n422 n\n",
      },
    ],
  },

  // ── 3) Validación estilo Pydantic ──
  {
    id: "fastapi-validacion-estilo-pydantic",
    skillId: "fastapi",
    kind: "io",
    language: "python",
    title: "Validación y coerción de tipos al estilo Pydantic",
    difficulty: 2,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Cuando FastAPI recibe un body JSON, Pydantic lo valida contra tu modelo en **modo laxo**: convierte `\"30\"` en `30`, aplica valores por defecto y reporta cada error con un `type` estable. Vas a implementar una versión simplificada de ese validador.",
      },
      { type: "h2", text: "Entrada" },
      {
        type: "list",
        items: [
          "Primera línea: `n`. Siguen `n` campos con la forma `nombre: tipo` o `nombre: tipo = default`. El tipo es `int`, `float`, `str` o `bool`, opcionalmente con `| None`. El default es un literal JSON (`10`, `\"x\"`, `true`, `null`).",
          "Última línea: un objeto JSON con el body.",
        ],
      },
      { type: "h2", text: "Reglas (en el orden de los campos)" },
      {
        type: "list",
        items: [
          "Campo ausente: si tiene default, se usa tal cual (los defaults no se validan); si no, error `missing`. Ojo: `str | None` sin default **sigue siendo obligatorio**, como en Pydantic v2.",
          "Valor `null`: válido (queda `null`) solo si el tipo incluye `| None`; si no, error `int_type`, `float_type`, `string_type` o `bool_type`.",
          "`int`: acepta enteros y floats sin parte decimal (`4.0` → `4`); float con decimales → `int_from_float`; string que cumple `-?\\d+` → entero, otro string → `int_parsing`; cualquier otra cosa (incluidos booleanos) → `int_type`.",
          "`float`: acepta enteros y floats (se guardan como float); string que cumple `-?\\d+(\\.\\d+)?` → float, otro string → `float_parsing`; booleanos u otros → `float_type`.",
          "`str`: solo strings; cualquier otra cosa → `string_type` (Pydantic v2 no convierte números a texto).",
          "`bool`: booleanos; números `0`/`1`; strings (sin distinguir mayúsculas) `true 1 yes on t y` / `false 0 no off f n`. Otros números o strings → `bool_parsing`; listas, objetos → `bool_type`.",
          "Las claves del body que no son campos se ignoran (`extra=\"ignore\"`).",
        ],
      },
      { type: "h2", text: "Salida" },
      {
        type: "p",
        text: "Si no hay errores: `OK` y en la siguiente línea el modelo como JSON con `json.dumps(resultado, ensure_ascii=False)`, con las claves en el orden de los campos. Si hay errores: `ERROR <cantidad>` y una línea `campo: tipo_de_error` por cada error, en el orden de los campos.",
      },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
name: str
age: int
active: bool = true
{"name": "Ana", "age": "30"}
Salida:
OK
{"name": "Ana", "age": 30, "active": true}`,
      },
      {
        type: "callout",
        tone: "info",
        text: "En Python `bool` es subclase de `int`: `isinstance(True, int)` es `True`. Comprueba los booleanos **antes** que los enteros.",
      },
    ],
    hints: [
      "Usa `json.loads` tanto para el body como para el default; un objeto centinela distingue 'sin default' de un default `null`.",
      "Escribe una función `coerce(tipo, valor)` que devuelva `(valor, None)` o `(None, tipo_de_error)`.",
    ],
    starterCode: `import json
import sys


def main():
    lines = sys.stdin.read().split("\\n")
    n = int(lines[0])
    fields = lines[1:1 + n]
    body = json.loads(lines[1 + n])
    # tu código aquí


main()
`,
    solution: `import json
import re
import sys

MISSING = object()
BOOL_STR = {"true": True, "1": True, "yes": True, "on": True, "t": True, "y": True,
            "false": False, "0": False, "no": False, "off": False, "f": False, "n": False}
INT_RE = re.compile(r"-?\\d+")
FLOAT_RE = re.compile(r"-?\\d+(\\.\\d+)?")


def coerce(kind, v):
    """Devuelve (valor, None) o (None, tipo_de_error)."""
    if kind == "int":
        if isinstance(v, bool):
            return None, "int_type"
        if isinstance(v, int):
            return v, None
        if isinstance(v, float):
            return (int(v), None) if v.is_integer() else (None, "int_from_float")
        if isinstance(v, str):
            return (int(v), None) if INT_RE.fullmatch(v) else (None, "int_parsing")
        return None, "int_type"
    if kind == "float":
        if isinstance(v, bool):
            return None, "float_type"
        if isinstance(v, (int, float)):
            return float(v), None
        if isinstance(v, str):
            return (float(v), None) if FLOAT_RE.fullmatch(v) else (None, "float_parsing")
        return None, "float_type"
    if kind == "str":
        return (v, None) if isinstance(v, str) else (None, "string_type")
    # bool
    if isinstance(v, bool):
        return v, None
    if isinstance(v, int) and not isinstance(v, bool):
        return (bool(v), None) if v in (0, 1) else (None, "bool_parsing")
    if isinstance(v, float):
        return (bool(v), None) if v in (0.0, 1.0) else (None, "bool_parsing")
    if isinstance(v, str):
        low = v.lower()
        return (BOOL_STR[low], None) if low in BOOL_STR else (None, "bool_parsing")
    return None, "bool_type"


def parse_field(line):
    name, rest = line.split(":", 1)
    default = MISSING
    if "=" in rest:
        rest, raw_default = rest.split("=", 1)
        default = json.loads(raw_default.strip())
    parts = [p.strip() for p in rest.split("|")]
    nullable = "None" in parts
    kind = next(p for p in parts if p != "None")
    return name.strip(), kind, nullable, default


def main():
    lines = sys.stdin.read().split("\\n")
    n = int(lines[0])
    fields = [parse_field(lines[i]) for i in range(1, n + 1)]
    body = json.loads(lines[n + 1])
    result, errors = {}, []
    for name, kind, nullable, default in fields:
        if name not in body:
            if default is MISSING:
                errors.append((name, "missing"))
            else:
                result[name] = default
            continue
        value = body[name]
        if value is None:
            if nullable:
                result[name] = None
            else:
                errors.append((name, {"int": "int_type", "float": "float_type",
                                      "str": "string_type", "bool": "bool_type"}[kind]))
            continue
        converted, err = coerce(kind, value)
        if err:
            errors.append((name, err))
        else:
            result[name] = converted
    if errors:
        print(f"ERROR {len(errors)}")
        for name, err in errors:
            print(f"{name}: {err}")
    else:
        print("OK")
        print(json.dumps(result, ensure_ascii=False))


main()
`,
    tests: [
      { name: "ejemplo", input: "3\nname: str\nage: int\nactive: bool = true\n{\"name\": \"Ana\", \"age\": \"30\"}\n", expected: "OK\n{\"name\": \"Ana\", \"age\": 30, \"active\": true}\n" },
      { name: "varios errores", input: "3\nname: str\nage: int\nscore: float\n{\"name\": 5, \"age\": 3.5, \"extra\": 1}\n", expected: "ERROR 3\nname: string_type\nage: int_from_float\nscore: missing\n" },
    ],
    hiddenTests: [
      { name: "opcional sin default sigue siendo obligatorio", input: "2\nnick: str | None\nbio: str | None = null\n{}\n", expected: "ERROR 1\nnick: missing\n" },
      { name: "booleanos laxos", input: "4\na: bool\nb: bool\nc: bool\nd: bool\n{\"a\": \"YES\", \"b\": 0, \"c\": 2, \"d\": []}\n", expected: "ERROR 2\nc: bool_parsing\nd: bool_type\n" },
      { name: "conversiones válidas y unicode", input: "4\nn: int\nf: float\ns: str = \"x\"\nt: int | None\n{\"n\": 4.0, \"f\": \"2\", \"t\": null, \"s\": \"ñandú 😀\"}\n", expected: "OK\n{\"n\": 4, \"f\": 2.0, \"s\": \"ñandú 😀\", \"t\": null}\n" },
      { name: "bool no es int y null no permitido", input: "4\nn: int\nm: int\nf: float\ng: float\n{\"n\": true, \"m\": \"1.0\", \"f\": \"abc\", \"g\": null}\n", expected: "ERROR 4\nn: int_type\nm: int_parsing\nf: float_parsing\ng: float_type\n" },
      { name: "defaults sin validar y extras ignorados", input: "3\nlimit: int = 10\ntags: str = null\nok: bool = false\n{\"other\": [1, 2]}\n", expected: "OK\n{\"limit\": 10, \"tags\": null, \"ok\": false}\n" },
    ],
  },

  // ── 4) Scopes de OAuth2 ──
  {
    id: "fastapi-scopes-oauth2",
    skillId: "fastapi",
    kind: "io",
    language: "python",
    title: "Autorización con scopes de OAuth2",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "En FastAPI, `Security(get_current_user, scopes=[...])` declara qué scopes exige un endpoint y la dependencia compara esos scopes con los del token. Vas a modelar esa decisión para una lista de peticiones.",
      },
      { type: "h2", text: "Entrada" },
      {
        type: "list",
        items: [
          "Primera línea: `t`. Siguen `t` tokens con la forma `nombre scopes exp`, donde `scopes` es una lista separada por comas o `-` si no tiene, y `exp` es un instante entero de expiración.",
          "Una línea con `now`, el instante actual.",
          "Una línea con `r` y `r` peticiones `token requeridos`, donde `token` es `-` si no se envió cabecera `Authorization` y `requeridos` es una lista separada por comas o `-`. Los scopes requeridos repetidos cuentan una sola vez.",
        ],
      },
      { type: "h2", text: "Reglas, en este orden" },
      {
        type: "list",
        ordered: true,
        items: [
          "Sin token → `401 Not authenticated` (el mensaje de `OAuth2PasswordBearer`).",
          "Token desconocido → `401 Could not validate credentials`.",
          "Token con `exp <= now` → `401 Token expired`.",
          "Un scope del token concede un scope requerido si son iguales, o si el del token termina en `:*` y el requerido empieza por el prefijo anterior al `*` y tiene algo más (`orders:*` concede `orders:read`, pero no `orders` ni `ordersx:read`).",
          "Si faltan scopes → `403 Not enough permissions: <faltantes separados por comas>` en el orden en que se requirieron.",
          "En otro caso → `200 OK`.",
        ],
      },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
tok_ana orders:read,orders:write 2000
tok_old - 900
1000
3
tok_ana orders:write
- orders:read
tok_old -
Salida:
200 OK
401 Not authenticated
401 Token expired`,
      },
      {
        type: "callout",
        tone: "info",
        text: "El tutorial oficial de FastAPI responde 401 cuando faltan scopes; aquí usamos 403, como recomienda la RFC 6750 para `insufficient_scope`: el usuario está autenticado pero no autorizado.",
      },
    ],
    hints: [
      "Deduplica preservando el orden con una lista auxiliar o `dict.fromkeys(...)`.",
      "Para el comodín, `s[:-1]` de `orders:*` es `orders:`; comprueba `startswith` y que el requerido sea más largo.",
    ],
    starterCode: `import sys


def main():
    lines = sys.stdin.read().split("\\n")
    t = int(lines[0])
    # tu código aquí: lee los tokens, now y las peticiones


main()
`,
    solution: `import sys


def parse_list(raw):
    if raw == "-":
        return []
    seen = []
    for s in raw.split(","):
        if s and s not in seen:
            seen.append(s)
    return seen


def grants(token_scopes, required):
    for s in token_scopes:
        if s == required:
            return True
        if s.endswith(":*") and required.startswith(s[:-1]) and len(required) > len(s) - 1:
            return True
    return False


def main():
    lines = sys.stdin.read().split("\\n")
    t = int(lines[0])
    tokens = {}
    for i in range(1, t + 1):
        name, scopes, exp = lines[i].split()
        tokens[name] = (parse_list(scopes), int(exp))
    now = int(lines[t + 1])
    r = int(lines[t + 2])
    for line in lines[t + 3:t + 3 + r]:
        token, required_raw = line.split()
        required = parse_list(required_raw)
        if token == "-":
            print("401 Not authenticated")
            continue
        if token not in tokens:
            print("401 Could not validate credentials")
            continue
        scopes, exp = tokens[token]
        if exp <= now:
            print("401 Token expired")
            continue
        missing = [s for s in required if not grants(scopes, s)]
        if missing:
            print("403 Not enough permissions: " + ",".join(missing))
        else:
            print("200 OK")


main()
`,
    tests: [
      {
        name: "ejemplo",
        input: "2\ntok_ana orders:read,orders:write 2000\ntok_old - 900\n1000\n3\ntok_ana orders:write\n- orders:read\ntok_old -\n",
        expected: "200 OK\n401 Not authenticated\n401 Token expired\n",
      },
      {
        name: "faltan scopes y token desconocido",
        input: "1\ntok_bob orders:read 1500\n1000\n2\ntok_bob orders:read,orders:write\ntok_xyz -\n",
        expected: "403 Not enough permissions: orders:write\n401 Could not validate credentials\n",
      },
    ],
    hiddenTests: [
      {
        name: "comodines y prefijos engañosos",
        input: "1\nadm orders:*,users:read 100\n50\n3\nadm orders:read,orders:refund\nadm orders\nadm ordersx:read,users:write,users:write\n",
        expected: "200 OK\n403 Not enough permissions: orders\n403 Not enough permissions: ordersx:read,users:write\n",
      },
      {
        name: "expira exactamente ahora",
        input: "1\nt1 a 50\n50\n2\nt1 -\nt1 a\n",
        expected: "401 Token expired\n401 Token expired\n",
      },
      {
        name: "sin scopes requeridos y repetidos",
        input: "1\nt1 users:read 100\n50\n2\nt1 -\nt1 users:read,users:read\n",
        expected: "200 OK\n200 OK\n",
      },
      {
        name: "sin token aunque no se requieran scopes",
        input: "1\nt1 - 100\n0\n2\n- -\nt1 admin\n",
        expected: "401 Not authenticated\n403 Not enough permissions: admin\n",
      },
      {
        name: "comodín en un nivel no concede otro dominio",
        input: "1\nt users:*,orders:read 10\n0\n2\nt orders:write,users:delete,orders:read\nt users:\n",
        expected: "403 Not enough permissions: orders:write\n403 Not enough permissions: users:\n",
      },
    ],
  },

  // ── 5) Grafo de dependencias ──
  {
    id: "fastapi-grafo-de-dependencias",
    skillId: "fastapi",
    kind: "io",
    language: "python",
    title: "Resolver el grafo de dependencias con caché y yield",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "Antes de llamar a un endpoint, FastAPI resuelve su grafo de dependencias: primero las subdependencias, cada dependencia **una vez por petición** (salvo `use_cache=False`) y, al terminar, ejecuta el código posterior al `yield` de las dependencias con `yield` en **orden inverso** (como una pila de context managers). Vas a simular ese proceso.",
      },
      { type: "h2", text: "Entrada" },
      {
        type: "list",
        items: [
          "Primera línea: `n`. Siguen `n` declaraciones `nombre: dep1 dep2 ...` (la lista puede estar vacía). Si el nombre termina en `*` (por ejemplo `get_db*`), es una dependencia con `yield`.",
          "Una referencia con prefijo `~` (por ejemplo `~get_db`) equivale a `Depends(get_db, use_cache=False)`.",
          "Última línea: `ENDPOINT ref1 ref2 ...` con las dependencias del endpoint (puede no tener ninguna).",
        ],
      },
      { type: "h2", text: "Reglas" },
      {
        type: "list",
        items: [
          "Resuelve las referencias del endpoint en orden, en profundidad: para ejecutar una dependencia, primero se resuelven sus referencias en orden y después se **ejecuta** ella.",
          "Con caché, si la dependencia ya se ejecutó en esta petición no se vuelve a ejecutar. Con `~` se ejecuta siempre de nuevo (sus subdependencias sí usan la caché según sus propias referencias).",
          "Si una referencia apunta a una dependencia que está en proceso de resolución, imprime `ERROR ciclo: a -> b -> a` (desde la primera aparición en la cadena actual hasta la repetición) y nada más.",
          "Si una referencia no está declarada, imprime `ERROR desconocida: <nombre>` y nada más. Solo importan las dependencias alcanzadas desde el endpoint; se reporta el primer error encontrado.",
          "Si no hay errores, imprime `setup: <ejecuciones en orden>` y `teardown: <dependencias con yield ejecutadas, en orden inverso>` (cada ejecución cuenta).",
        ],
      },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
4
get_settings:
get_db*: get_settings
get_user: get_db get_settings
audit: ~get_db
ENDPOINT get_user audit
Salida:
setup: get_settings get_db get_user get_db audit
teardown: get_db get_db`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Gracias a la caché, el endpoint y `get_current_user` comparten la misma sesión de base de datos. `use_cache=False` rompe ese reparto: úsalo solo cuando de verdad necesites una ejecución nueva.",
      },
    ],
    hints: [
      "Mantén una pila (lista) con los nombres en resolución para detectar ciclos y un conjunto con los ya ejecutados.",
      "Una excepción propia te permite abortar la recursión en cuanto aparece el primer error.",
      "Comprueba el ciclo antes que la caché: una dependencia en la pila todavía no se ha ejecutado.",
    ],
    starterCode: `import sys


def main():
    lines = sys.stdin.read().split("\\n")
    n = int(lines[0])
    declarations = lines[1:1 + n]
    endpoint = lines[1 + n].split()[1:]
    # tu código aquí


main()
`,
    solution: `import sys


class ResolutionError(Exception):
    pass


def main():
    lines = sys.stdin.read().split("\\n")
    n = int(lines[0])
    deps, has_yield = {}, set()
    for i in range(1, n + 1):
        head, _, rest = lines[i].partition(":")
        name = head.strip()
        if name.endswith("*"):
            name = name[:-1]
            has_yield.add(name)
        deps[name] = rest.split()
    endpoint = lines[n + 1].split()[1:]

    cache, setup, stack = set(), [], []

    def resolve(ref):
        use_cache = not ref.startswith("~")
        name = ref.lstrip("~")
        if name in stack:
            cycle = stack[stack.index(name):] + [name]
            raise ResolutionError("ERROR ciclo: " + " -> ".join(cycle))
        if name not in deps:
            raise ResolutionError("ERROR desconocida: " + name)
        if use_cache and name in cache:
            return
        stack.append(name)
        for sub in deps[name]:
            resolve(sub)
        stack.pop()
        setup.append(name)
        cache.add(name)

    try:
        for ref in endpoint:
            resolve(ref)
    except ResolutionError as exc:
        print(exc)
        return
    teardown = [name for name in reversed(setup) if name in has_yield]
    print("setup: " + " ".join(setup))
    print("teardown: " + " ".join(teardown))


main()
`,
    tests: [
      {
        name: "ejemplo",
        input: "4\nget_settings:\nget_db*: get_settings\nget_user: get_db get_settings\naudit: ~get_db\nENDPOINT get_user audit\n",
        expected: "setup: get_settings get_db get_user get_db audit\nteardown: get_db get_db\n",
      },
      {
        name: "ciclo",
        input: "3\na: b\nb: c\nc: a\nENDPOINT a\n",
        expected: "ERROR ciclo: a -> b -> c -> a\n",
      },
    ],
    hiddenTests: [
      {
        name: "dependencia desconocida",
        input: "2\na: b\nb: x\nENDPOINT a\n",
        expected: "ERROR desconocida: x\n",
      },
      {
        name: "endpoint sin dependencias e inalcanzables ignoradas",
        input: "1\nunused: nope\nENDPOINT\n",
        expected: "setup:\nteardown:\n",
      },
      {
        name: "ciclo que no empieza en la raíz",
        input: "4\nroot: a\na: b\nb: a\nok:\nENDPOINT ok root\n",
        expected: "ERROR ciclo: a -> b -> a\n",
      },
      {
        name: "use_cache=False con varias dependencias yield",
        input: "3\ndb*:\ncache*:\nsvc*: db cache\nENDPOINT svc ~svc db ~db\n",
        expected: "setup: db cache svc svc db\nteardown: db svc svc cache db\n",
      },
      {
        name: "autorreferencia sin caché",
        input: "1\nself: ~self\nENDPOINT self\n",
        expected: "ERROR ciclo: self -> self\n",
      },
    ],
  },
];

export default exercises;
