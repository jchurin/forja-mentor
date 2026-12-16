import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "django-permisos-has-perm",
    skillId: "django",
    kind: "io",
    language: "python",
    title: "¿Tiene permiso? Modela has_perm de Django",
    difficulty: 1,
    minutes: 15,
    prompt: [
      { type: "p", text: "Vas a reproducir las reglas de `ModelBackend.has_perm()`. Cada línea de la entrada es un comando: `GRUPO`, `USUARIO`, `CHECK` o `MODULO`. Procésalas en orden e imprime `sí` o `no` por cada `CHECK` y cada `MODULO`." },
      { type: "list", items: [
        "`GRUPO nombre perm1 perm2 ...` define un grupo con sus permisos (formato `app.codename`, puede no tener ninguno).",
        "`USUARIO nombre [inactivo] [superuser] [grupos=g1,g2] [perms=p1,p2]` define un usuario. Sin `inactivo` está activo.",
        "`CHECK usuario p1,p2,...` equivale a `has_perms([...])`: `sí` solo si tiene **todos** los permisos.",
        "`MODULO usuario app` equivale a `has_module_perms(app)`: `sí` si tiene al menos un permiso cuyo app (lo que va antes del punto) sea exactamente `app`.",
      ] },
      { type: "h2", text: "Reglas" },
      { type: "list", items: [
        "Un usuario inactivo no tiene ningún permiso, aunque sea superusuario.",
        "Un superusuario activo tiene todos los permisos (y todos los módulos).",
        "Los permisos efectivos son los directos más los de sus grupos; los grupos que no existen se ignoran.",
        "Un usuario que no fue definido es anónimo: siempre `no`.",
      ] },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
GRUPO editores blog.add_post blog.change_post
USUARIO ana superuser
USUARIO beto grupos=editores perms=blog.view_post
CHECK ana blog.delete_post
CHECK beto blog.change_post
CHECK beto blog.delete_post
Salida:
sí
sí
no` },
      { type: "callout", tone: "info", text: "En Django real, los permisos de grupo y de usuario se cachean en el objeto durante la petición; aquí basta con calcularlos en cada consulta." },
    ],
    hints: ["Guarda los grupos en un diccionario `nombre -> set(permisos)` y une conjuntos con `|`.", "Para `MODULO`, compara `perm.split(\".\", 1)[0] == app`; no uses `startswith`, porque `blogs.x` no pertenece a `blog`."],
    starterCode: String.raw`import sys


def main():
    grupos = {}
    usuarios = {}
    for linea in sys.stdin.read().splitlines():
        partes = linea.split()
        if not partes:
            continue
        # tu código aquí: procesa GRUPO, USUARIO, CHECK y MODULO


main()
`,
    solution: String.raw`import sys


def main():
    grupos = {}
    usuarios = {}
    salida = []
    for linea in sys.stdin.read().splitlines():
        partes = linea.split()
        if not partes:
            continue
        cmd = partes[0]
        if cmd == "GRUPO":
            grupos[partes[1]] = set(partes[2:])
        elif cmd == "USUARIO":
            u = {"activo": True, "super": False, "grupos": [], "perms": set()}
            for token in partes[2:]:
                if token == "inactivo":
                    u["activo"] = False
                elif token == "superuser":
                    u["super"] = True
                elif token.startswith("grupos="):
                    u["grupos"] = [g for g in token[7:].split(",") if g]
                elif token.startswith("perms="):
                    u["perms"] = {p for p in token[6:].split(",") if p}
            usuarios[partes[1]] = u
        elif cmd in ("CHECK", "MODULO"):
            u = usuarios.get(partes[1])
            ok = False
            if u is not None and u["activo"]:
                if u["super"]:
                    ok = True
                else:
                    efectivos = set(u["perms"])
                    for g in u["grupos"]:
                        efectivos |= grupos.get(g, set())
                    if cmd == "CHECK":
                        requeridos = [p for p in partes[2].split(",") if p]
                        ok = all(p in efectivos for p in requeridos)
                    else:
                        app = partes[2]
                        ok = any(p.split(".", 1)[0] == app for p in efectivos)
            salida.append("sí" if ok else "no")
    print("\n".join(salida))


main()
`,
    tests: [
      { name: "ejemplo con superusuario, inactivo y anónimo", input: "GRUPO editores blog.add_post blog.change_post\nUSUARIO ana superuser\nUSUARIO beto grupos=editores perms=blog.view_post\nUSUARIO caro inactivo superuser\nCHECK ana blog.delete_post\nCHECK beto blog.change_post\nCHECK beto blog.delete_post\nCHECK caro blog.view_post\nCHECK nadie blog.view_post\n", expected: "sí\nsí\nno\nno\nno\n" },
      { name: "varios permisos y módulos", input: "GRUPO soporte tienda.view_pedido tienda.change_pedido\nUSUARIO lu grupos=soporte perms=tienda.view_cliente\nCHECK lu tienda.view_pedido,tienda.view_cliente\nCHECK lu tienda.view_pedido,tienda.delete_pedido\nMODULO lu tienda\nMODULO lu blog\n", expected: "sí\nno\nsí\nno\n" },
    ],
    hiddenTests: [
      { name: "inactivo con permisos directos", input: "USUARIO x inactivo perms=a.b\nUSUARIO y perms=a.b\nCHECK x a.b\nMODULO x a\nCHECK y a.b\n", expected: "no\nno\nsí\n" },
      { name: "grupo inexistente y prefijo de app", input: "GRUPO editores blog.add_post\nUSUARIO z grupos=fantasma perms=blogs.view_x\nUSUARIO w grupos=fantasma,editores\nMODULO z blog\nMODULO z blogs\nCHECK z blog.add_post\nCHECK w blog.add_post\n", expected: "no\nsí\nno\nsí\n" },
      { name: "superusuario activo y usuario desconocido", input: "USUARIO root superuser\nMODULO root cualquiera\nCHECK root a.x,b.y\nCHECK desconocido a.b\nMODULO desconocido a\n", expected: "sí\nsí\nno\nno\n" },
      { name: "unión de varios grupos y grupo vacío", input: "GRUPO g1 app.a\nGRUPO g2 app.b\nGRUPO vacio\nUSUARIO u grupos=g1,g2\nUSUARIO v grupos=vacio\nCHECK u app.a,app.b\nCHECK u app.a,app.c\nMODULO v app\n", expected: "sí\nno\nno\n" },
    ],
  },
  {
    id: "django-urlconf-converters",
    skillId: "django",
    kind: "io",
    language: "python",
    title: "Resolver URLs con converters como el URLconf",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "Implementa un resolvedor de URLs al estilo de `django.urls.path()`. Recibes una lista de patrones en orden y varias rutas; para cada ruta imprime el nombre del **primer** patrón que coincide completo y sus parámetros, o `404` si ninguno coincide." },
      { type: "h2", text: "Entrada" },
      { type: "list", items: [
        "Una línea con `n`, y `n` líneas `nombre patron`. El patrón se escribe como en Django, sin barra inicial; si la línea solo tiene el nombre, el patrón es la cadena vacía (la raíz).",
        "Una línea con `q`, y `q` rutas que empiezan con `/`. Quita esa barra inicial antes de comparar, como hace Django.",
      ] },
      { type: "h2", text: "Converters" },
      { type: "list", items: [
        "`<int:x>`: uno o más dígitos 0–9; el valor se imprime como entero (`007` → `7`).",
        "`<str:x>` o `<x>` (por defecto): uno o más caracteres que no sean `/`.",
        "`<slug:x>`: uno o más caracteres ASCII entre letras, dígitos, `-` y `_`.",
        "`<uuid:x>`: formato `8-4-4-4-12` con dígitos y letras `a`–`f` **minúsculas**.",
        "`<path:x>`: uno o más caracteres cualesquiera, incluida `/`.",
      ] },
      { type: "p", text: "El resto del patrón es texto literal. Salida por ruta: `nombre clave=valor ...` con los parámetros en el orden del patrón, o `404`." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
3
inicio
detalle articulos/<int:anio>/<slug:slug>/
cualquiera <str:pagina>/
3
/
/articulos/2026/hola-django/
/articulos/abc/hola/
Salida:
inicio
detalle anio=2026 slug=hola-django
404` },
      { type: "callout", tone: "tip", text: "Así funciona Django por dentro: cada `path()` se traduce a una expresión regular a partir de los converters. Si un converter no valida, ese patrón no coincide y se prueba el siguiente." },
    ],
    hints: ["Recorre el patrón buscando `<tipo:nombre>` con una regex y construye otra regex con `re.escape` para el texto literal.", "Usa `fullmatch`: el patrón debe cubrir la ruta completa."],
    starterCode: String.raw`import sys


def main():
    lineas = sys.stdin.read().splitlines()
    n = int(lineas[0])
    patrones = [linea.split() for linea in lineas[1:1 + n]]
    q = int(lineas[1 + n])
    for ruta in lineas[2 + n:2 + n + q]:
        # tu código aquí: busca el primer patrón que coincida
        print("404")


main()
`,
    solution: String.raw`import re
import sys

CONVERTERS = {
    "int": r"[0-9]+",
    "str": r"[^/]+",
    "slug": r"[-a-zA-Z0-9_]+",
    "uuid": r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    "path": r".+",
}

TOKEN = re.compile(r"<(?:(\w+):)?(\w+)>")


def compilar(patron):
    regex = ""
    tipos = []
    pos = 0
    for m in TOKEN.finditer(patron):
        regex += re.escape(patron[pos:m.start()])
        conv = m.group(1) or "str"
        tipos.append((m.group(2), conv))
        regex += "(" + CONVERTERS[conv] + ")"
        pos = m.end()
    regex += re.escape(patron[pos:])
    return re.compile(regex), tipos


def main():
    lineas = sys.stdin.read().splitlines()
    n = int(lineas[0])
    rutas = []
    for linea in lineas[1:1 + n]:
        partes = linea.split()
        nombre = partes[0]
        patron = partes[1] if len(partes) > 1 else ""
        rutas.append((nombre, *compilar(patron)))
    q = int(lineas[1 + n])
    for ruta in lineas[2 + n:2 + n + q]:
        ruta = ruta.strip()
        if ruta.startswith("/"):
            ruta = ruta[1:]
        respuesta = "404"
        for nombre, regex, tipos in rutas:
            m = regex.fullmatch(ruta)
            if m:
                partes = [nombre]
                for (clave, conv), valor in zip(tipos, m.groups()):
                    partes.append(f"{clave}={int(valor) if conv == 'int' else valor}")
                respuesta = " ".join(partes)
                break
        print(respuesta)


main()
`,
    tests: [
      { name: "ejemplo con raíz, int y slug", input: "4\ninicio\nlista articulos/\ndetalle articulos/<int:anio>/<slug:slug>/\ncualquiera <str:pagina>/\n5\n/\n/articulos/\n/articulos/2026/hola-django/\n/articulos/abc/hola/\n/contacto/\n", expected: "inicio\nlista\ndetalle anio=2026 slug=hola-django\n404\ncualquiera pagina=contacto\n" },
      { name: "uuid, path y ceros a la izquierda", input: "3\narchivo archivos/<path:ruta>\npedido pedidos/<uuid:id>/\nusuario usuarios/<int:pk>/\n4\n/archivos/docs/2026/informe.pdf\n/pedidos/123e4567-e89b-12d3-a456-426614174000/\n/usuarios/007/\n/usuarios/-1/\n", expected: "archivo ruta=docs/2026/informe.pdf\npedido id=123e4567-e89b-12d3-a456-426614174000\nusuario pk=7\n404\n" },
    ],
    hiddenTests: [
      { name: "el orden de los patrones importa", input: "2\ncualquiera <str:pagina>/\ncontacto contacto/\n2\n/contacto/\n/contacto\n", expected: "cualquiera pagina=contacto\n404\n" },
      { name: "uuid en mayúsculas y slug no ASCII", input: "3\npedido pedidos/<uuid:id>/\ntema temas/<slug:tema>/\ntexto textos/<str:t>/\n4\n/pedidos/123E4567-E89B-12D3-A456-426614174000/\n/temas/canción/\n/textos/canción/\n/temas/mi_tema-2/\n", expected: "404\n404\ntexto t=canción\ntema tema=mi_tema-2\n" },
      { name: "converter por defecto y coincidencia completa", input: "1\nperfil <usuario>/perfil/\n4\n/\n/ana/perfil/\n/ana/perfil/extra/\n/ana/beto/perfil/\n", expected: "404\nperfil usuario=ana\n404\n404\n" },
      { name: "path en medio y varios int en un segmento", input: "2\ndescarga media/<path:ruta>/descargar\nrango rango/<int:desde>-<int:hasta>/\n4\n/media/a/b/c/descargar\n/media//descargar\n/rango/10-20/\n/rango/0010-5/\n", expected: "descarga ruta=a/b/c\n404\nrango desde=10 hasta=20\nrango desde=10 hasta=5\n" },
    ],
  },
  {
    id: "django-validacion-formulario",
    skillId: "django",
    kind: "io",
    language: "python",
    title: "Validación de formularios: cleaned_data y errores",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "Modela la validación de un `forms.Form`. Primero recibes la declaración de los campos y luego los datos enviados (como `request.POST`). Valida cada campo, en el orden declarado, y reporta el resultado." },
      { type: "h2", text: "Entrada" },
      { type: "list", items: [
        "Una línea con `n` y `n` líneas `nombre tipo required|optional [min=N] [max=N]`. Tipos: `char` (min y max son longitudes), `int` (min y max son valores) y `email`.",
        "Después, hasta el final, líneas `campo=valor`. Separa solo en el **primer** `=`. Los campos no declarados se ignoran; los que faltan valen cadena vacía.",
      ] },
      { type: "h2", text: "Reglas (un único error por campo, el primero que falle)" },
      { type: "list", ordered: true, items: [
        "Quita los espacios al inicio y al final (como `strip=True`). Si queda vacío: si es `required`, error `Este campo es obligatorio.`; si es `optional`, el valor limpio es `None`.",
        "`char`: `Mínimo N caracteres (tiene M).` o `Máximo N caracteres (tiene M).` (cuenta caracteres, no bytes).",
        "`int`: debe ser `[+-]?` seguido de dígitos; si no, `Introduce un número entero.`. Luego `Debe ser mayor o igual que N.` o `Debe ser menor o igual que N.`.",
        "`email`: exactamente una `@`, sin espacios, con texto antes y un dominio que contenga un punto con texto a ambos lados; si no, `Introduce un correo válido.`.",
      ] },
      { type: "p", text: "Si no hay errores imprime `OK` y una línea `campo=valor` por campo con el valor limpio (los enteros sin signo `+` ni ceros extra). Si hay errores imprime `ERRORES` y una línea `campo: mensaje` por cada campo con error." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
3
nombre char required max=5
edad int optional min=18
correo email required
nombre=Bartolomé
edad=17
Salida:
ERRORES
nombre: Máximo 5 caracteres (tiene 9).
edad: Debe ser mayor o igual que 18.
correo: Este campo es obligatorio.` },
      { type: "callout", tone: "info", text: "En Django, los valores válidos quedan en `form.cleaned_data` ya convertidos y los errores en `form.errors`. Un campo con error no aparece en `cleaned_data`, por eso en `clean()` se usa `.get()`." },
    ],
    hints: ["Escribe una función `limpiar(campo, valor)` que devuelva `(valor_limpio, error)`.", "`str.partition(\"=\")` separa en el primer `=` y conserva el resto del valor."],
    starterCode: String.raw`import sys


def main():
    lineas = sys.stdin.read().splitlines()
    n = int(lineas[0])
    campos = [linea.split() for linea in lineas[1:1 + n]]
    datos = {}
    for linea in lineas[1 + n:]:
        # tu código aquí: llena datos y valida cada campo
        pass
    print("OK")


main()
`,
    solution: String.raw`import re
import sys

EMAIL = re.compile(r"[^@\s]+@[^@\s]+\.[^@\s]+")
ENTERO = re.compile(r"[+-]?[0-9]+")


def limpiar(campo, valor):
    """Devuelve (valor_limpio, None) o (None, mensaje_de_error)."""
    tipo, requerido, reglas = campo["tipo"], campo["requerido"], campo["reglas"]
    valor = valor.strip()
    if valor == "":
        if requerido:
            return None, "Este campo es obligatorio."
        return None, None
    if tipo == "char":
        largo = len(valor)
        if "min" in reglas and largo < reglas["min"]:
            return None, f"Mínimo {reglas['min']} caracteres (tiene {largo})."
        if "max" in reglas and largo > reglas["max"]:
            return None, f"Máximo {reglas['max']} caracteres (tiene {largo})."
        return valor, None
    if tipo == "int":
        if not ENTERO.fullmatch(valor):
            return None, "Introduce un número entero."
        numero = int(valor)
        if "min" in reglas and numero < reglas["min"]:
            return None, f"Debe ser mayor o igual que {reglas['min']}."
        if "max" in reglas and numero > reglas["max"]:
            return None, f"Debe ser menor o igual que {reglas['max']}."
        return numero, None
    if not EMAIL.fullmatch(valor):
        return None, "Introduce un correo válido."
    return valor, None


def main():
    lineas = sys.stdin.read().splitlines()
    n = int(lineas[0])
    campos = []
    for linea in lineas[1:1 + n]:
        partes = linea.split()
        reglas = {}
        for token in partes[3:]:
            clave, _, numero = token.partition("=")
            reglas[clave] = int(numero)
        campos.append({"nombre": partes[0], "tipo": partes[1],
                       "requerido": partes[2] == "required", "reglas": reglas})
    datos = {}
    for linea in lineas[1 + n:]:
        if "=" in linea:
            clave, _, valor = linea.partition("=")
            datos[clave.strip()] = valor
    limpios, errores = [], []
    for campo in campos:
        valor, error = limpiar(campo, datos.get(campo["nombre"], ""))
        if error:
            errores.append(f"{campo['nombre']}: {error}")
        else:
            limpios.append(f"{campo['nombre']}={valor}")
    if errores:
        print("ERRORES")
        print("\n".join(errores))
    else:
        print("OK")
        print("\n".join(limpios))


main()
`,
    tests: [
      { name: "datos válidos con espacios", input: "3\nnombre char required max=20\nedad int optional min=18 max=120\ncorreo email required\nnombre=  Ana Pérez \nedad=34\ncorreo=Ana@Ejemplo.com\n", expected: "OK\nnombre=Ana Pérez\nedad=34\ncorreo=Ana@Ejemplo.com\n" },
      { name: "varios errores", input: "3\nnombre char required max=5\nedad int optional min=18\ncorreo email required\nnombre=Bartolomé\nedad=17\n", expected: "ERRORES\nnombre: Máximo 5 caracteres (tiene 9).\nedad: Debe ser mayor o igual que 18.\ncorreo: Este campo es obligatorio.\n" },
    ],
    hiddenTests: [
      { name: "solo espacios es vacío y opcional vacío no falla", input: "3\nnombre char required\napodo char optional max=10\nedad int optional\nnombre=   \napodo=\n", expected: "ERRORES\nnombre: Este campo es obligatorio.\n" },
      { name: "opcionales vacíos quedan en None", input: "3\nnombre char required\napodo char optional max=10\nedad int optional min=0\nnombre=Luz\napodo=  \n", expected: "OK\nnombre=Luz\napodo=None\nedad=None\n" },
      { name: "enteros inválidos, negativos y con signo", input: "4\na int required\nb int required min=-5 max=5\nc int required\nd int required max=10\na=12abc\nb=-7\nc=+8\nd=3.0\n", expected: "ERRORES\na: Introduce un número entero.\nb: Debe ser mayor o igual que -5.\nd: Introduce un número entero.\n" },
      { name: "correos inválidos", input: "3\ncorreo1 email required\ncorreo2 email required\ncorreo3 email optional\ncorreo1=ana@@x.com\ncorreo2=sin-arroba.com\ncorreo3=luis@dominio\n", expected: "ERRORES\ncorreo1: Introduce un correo válido.\ncorreo2: Introduce un correo válido.\ncorreo3: Introduce un correo válido.\n" },
      { name: "valor con signos igual, unicode y campos extra", input: "3\nclave char required min=8\nciudad char required max=6\nusuario char required min=3\nclave=a=b=c=d1\nciudad=Bogotá\nextra=ignorar\nusuario=ab\n", expected: "ERRORES\nusuario: Mínimo 3 caracteres (tiene 2).\n" },
    ],
  },
  {
    id: "django-orden-middleware",
    skillId: "django",
    kind: "io",
    language: "python",
    title: "La cebolla del middleware",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "Simula cómo Django ejecuta la lista `MIDDLEWARE` alrededor de una vista. Cada middleware ejecuta su parte de ida en orden, la vista responde y la respuesta vuelve en orden inverso. Algunos middleware cortan la cadena y otros manejan excepciones con `process_exception`." },
      { type: "h2", text: "Entrada" },
      { type: "list", items: [
        "Una línea con `n` y `n` líneas `Nombre [corta=CODIGO] [exc=CODIGO]`, en el orden de `MIDDLEWARE`.",
        "Una última línea: `ok` (la vista responde 200) o `error` (la vista lanza una excepción).",
      ] },
      { type: "h2", text: "Salida" },
      { type: "list", ordered: true, items: [
        "Por cada middleware en orden imprime `→ Nombre`. Si tiene `corta=C`, imprime `Nombre responde C` y no sigue hacia adentro (ni él ni los internos ejecutan su parte de vuelta).",
        "Si se llega a la vista: con `ok` imprime `vista 200`. Con `error` imprime `vista lanza excepción` y recorre los middleware en **orden inverso** buscando `exc=C`: el primero imprime `Nombre.process_exception → C`. Si ninguno, imprime `excepción sin manejar → 500`.",
        "Vuelta: por cada middleware que completó su ida (sin cortar), en orden inverso, `← Nombre (CODIGO)`.",
        "Al final, `respuesta CODIGO`.",
      ] },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
3
Security exc=503
RateLimit corta=429
Auth
ok
Salida:
→ Security
→ RateLimit
RateLimit responde 429
← Security (429)
respuesta 429` },
      { type: "callout", tone: "warning", text: "Por esto importa el orden: un middleware que corta (rate limit, mantenimiento) antes de `AuthenticationMiddleware` responde sin que `request.user` exista." },
    ],
    hints: ["Guarda en una lista los middleware que completaron su ida; la vuelta es esa lista invertida.", "La búsqueda de `process_exception` también va de adentro hacia afuera."],
    starterCode: String.raw`import sys


def main():
    lineas = [l.strip() for l in sys.stdin.read().splitlines() if l.strip()]
    n = int(lineas[0])
    capas = [linea.split() for linea in lineas[1:1 + n]]
    modo = lineas[1 + n]
    # tu código aquí
    print("respuesta 200")


main()
`,
    solution: String.raw`import sys


def main():
    lineas = [l.strip() for l in sys.stdin.read().splitlines() if l.strip()]
    n = int(lineas[0])
    capas = []
    for linea in lineas[1:1 + n]:
        partes = linea.split()
        capa = {"nombre": partes[0], "corta": None, "exc": None}
        for token in partes[1:]:
            clave, _, codigo = token.partition("=")
            capa[clave] = int(codigo)
        capas.append(capa)
    modo = lineas[1 + n]

    salida = []
    ejecutadas = []
    estado = None
    for capa in capas:
        salida.append(f"→ {capa['nombre']}")
        if capa["corta"] is not None:
            estado = capa["corta"]
            salida.append(f"{capa['nombre']} responde {estado}")
            break
        ejecutadas.append(capa)
    if estado is None:
        if modo == "ok":
            estado = 200
            salida.append("vista 200")
        else:
            salida.append("vista lanza excepción")
            for capa in reversed(ejecutadas):
                if capa["exc"] is not None:
                    estado = capa["exc"]
                    salida.append(f"{capa['nombre']}.process_exception → {estado}")
                    break
            if estado is None:
                estado = 500
                salida.append("excepción sin manejar → 500")
    for capa in reversed(ejecutadas):
        salida.append(f"← {capa['nombre']} ({estado})")
    salida.append(f"respuesta {estado}")
    print("\n".join(salida))


main()
`,
    tests: [
      { name: "cadena completa", input: "3\nSecurity\nSession\nAuth\nok\n", expected: "→ Security\n→ Session\n→ Auth\nvista 200\n← Auth (200)\n← Session (200)\n← Security (200)\nrespuesta 200\n" },
      { name: "un middleware corta", input: "3\nSecurity exc=503\nRateLimit corta=429\nAuth\nok\n", expected: "→ Security\n→ RateLimit\nRateLimit responde 429\n← Security (429)\nrespuesta 429\n" },
    ],
    hiddenTests: [
      { name: "process_exception más interno gana", input: "3\nSentry exc=500\nAuth\nApi exc=400\nerror\n", expected: "→ Sentry\n→ Auth\n→ Api\nvista lanza excepción\nApi.process_exception → 400\n← Api (400)\n← Auth (400)\n← Sentry (400)\nrespuesta 400\n" },
      { name: "sin middleware y con error", input: "0\nerror\n", expected: "vista lanza excepción\nexcepción sin manejar → 500\nrespuesta 500\n" },
      { name: "sin middleware y ok", input: "0\nok\n", expected: "vista 200\nrespuesta 200\n" },
      { name: "excepción sin manejar atraviesa todo", input: "2\nA\nB\nerror\n", expected: "→ A\n→ B\nvista lanza excepción\nexcepción sin manejar → 500\n← B (500)\n← A (500)\nrespuesta 500\n" },
      { name: "corta el primero aunque la vista falle", input: "3\nMantenimiento corta=503 exc=500\nB exc=400\nC\nerror\n", expected: "→ Mantenimiento\nMantenimiento responde 503\nrespuesta 503\n" },
    ],
  },
  {
    id: "django-queryset-perezoso",
    skillId: "django",
    kind: "io",
    language: "python",
    title: "Un QuerySet perezoso: filter, exclude y order_by",
    difficulty: 3,
    minutes: 35,
    prompt: [
      { type: "p", text: "Construye un mini QuerySet sobre una tabla de personas con columnas `id`, `nombre`, `edad` y `ciudad`. Las operaciones se **acumulan** sin ejecutarse y solo se evalúan al final, como en el ORM de Django." },
      { type: "h2", text: "Entrada" },
      { type: "list", items: [
        "Una línea con `n` y `n` filas `id nombre edad ciudad` (`id` y `edad` son enteros; el resto, texto sin espacios).",
        "Una línea con `m` y `m` operaciones: `filter cond1 cond2 ...`, `exclude cond1 cond2 ...` u `order_by campo1 campo2 ...` (puede no tener campos).",
      ] },
      { type: "h2", text: "Semántica (la de Django)" },
      { type: "list", items: [
        "Una condición es `campo=valor` o `campo__lookup=valor`. Lookups: `exact` (por defecto), `gt`, `gte`, `lt`, `lte`, `in` (valores separados por comas) e `icontains` (sin distinguir mayúsculas, también con acentos).",
        "Varias condiciones en un mismo `filter` se combinan con AND. Filtros sucesivos también se acumulan con AND.",
        "`exclude a b` elimina las filas que cumplen **todas** sus condiciones: `NOT (a AND b)`.",
        "Solo cuenta el **último** `order_by`, esté donde esté en la cadena; `-campo` es descendente; los empates conservan el orden previo. Un `order_by` sin campos deja el orden original de la entrada. Si no hay `order_by`, se usa el orden de entrada.",
        "Los números se comparan como números; los textos, como texto.",
      ] },
      { type: "p", text: "Imprime una línea `id nombre` por fila del resultado, o `sin resultados` si queda vacío." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
5
1 ana 31 lima
2 beto 25 quito
3 caro 40 lima
4 dani 31 bogota
5 eva 31 lima
3
filter edad__gte=30
exclude ciudad=bogota
order_by -edad nombre
Salida:
3 caro
1 ana
5 eva` },
      { type: "callout", tone: "tip", text: "Modela la pereza de verdad: que `filter`, `exclude` y `order_by` devuelvan un objeto nuevo con una operación más, y que solo `evaluar()` recorra las filas. Es exactamente por qué en Django encadenar filtros no toca la base de datos." },
    ],
    hints: ["Para ordenar por varios campos con dirección mixta, ordena de forma estable por cada campo empezando por el último.", "Convierte el valor de la condición al tipo de la columna antes de comparar (`int` para `id` y `edad`)."],
    starterCode: String.raw`import sys

CAMPOS = ("id", "nombre", "edad", "ciudad")


def main():
    lineas = sys.stdin.read().splitlines()
    n = int(lineas[0])
    filas = [dict(zip(CAMPOS, l.split())) for l in lineas[1:1 + n]]
    m = int(lineas[1 + n])
    operaciones = [l.split() for l in lineas[2 + n:2 + n + m]]
    # tu código aquí: acumula las operaciones y evalúa al final
    for f in filas:
        print(f["id"], f["nombre"])


main()
`,
    solution: String.raw`import sys

CAMPOS = ("id", "nombre", "edad", "ciudad")
NUMERICOS = {"id", "edad"}


class QuerySet:
    """Modelo mínimo de un QuerySet perezoso: cada método devuelve una copia
    con una operación más; nada se evalúa hasta llamar a evaluar()."""

    def __init__(self, filas, ops=()):
        self._filas = filas
        self._ops = tuple(ops)

    def _con(self, op):
        return QuerySet(self._filas, self._ops + (op,))

    def filter(self, conds):
        return self._con(("filter", conds))

    def exclude(self, conds):
        return self._con(("exclude", conds))

    def order_by(self, campos):
        return self._con(("order_by", campos))

    def evaluar(self):
        filas = list(self._filas)
        orden = None
        for tipo, arg in self._ops:
            if tipo == "filter":
                filas = [f for f in filas if all(cumple(f, c) for c in arg)]
            elif tipo == "exclude":
                filas = [f for f in filas if not all(cumple(f, c) for c in arg)]
            else:
                orden = arg  # el último order_by reemplaza a los anteriores
        if orden:
            for campo in reversed(orden):
                desc = campo.startswith("-")
                nombre = campo.lstrip("-")
                filas.sort(key=lambda f: f[nombre], reverse=desc)
        return filas


def convertir(campo, texto):
    return int(texto) if campo in NUMERICOS else texto


def parsear_condicion(token):
    clave, _, valor = token.partition("=")
    campo, _, lookup = clave.partition("__")
    lookup = lookup or "exact"
    if lookup == "in":
        valor = [convertir(campo, v) for v in valor.split(",")]
    elif lookup != "icontains":
        valor = convertir(campo, valor)
    return campo, lookup, valor


def cumple(fila, cond):
    campo, lookup, valor = cond
    actual = fila[campo]
    if lookup == "exact":
        return actual == valor
    if lookup == "gt":
        return actual > valor
    if lookup == "gte":
        return actual >= valor
    if lookup == "lt":
        return actual < valor
    if lookup == "lte":
        return actual <= valor
    if lookup == "in":
        return actual in valor
    if lookup == "icontains":
        return valor.casefold() in str(actual).casefold()
    raise ValueError(lookup)


def main():
    lineas = sys.stdin.read().splitlines()
    n = int(lineas[0])
    filas = []
    for linea in lineas[1:1 + n]:
        partes = linea.split()
        filas.append({c: convertir(c, v) for c, v in zip(CAMPOS, partes)})
    m = int(lineas[1 + n])
    qs = QuerySet(filas)
    for linea in lineas[2 + n:2 + n + m]:
        partes = linea.split()
        if partes[0] == "order_by":
            qs = qs.order_by(partes[1:])
        else:
            conds = [parsear_condicion(t) for t in partes[1:]]
            qs = qs.filter(conds) if partes[0] == "filter" else qs.exclude(conds)
    resultado = qs.evaluar()
    if not resultado:
        print("sin resultados")
    for f in resultado:
        print(f"{f['id']} {f['nombre']}")


main()
`,
    tests: [
      { name: "ejemplo", input: "5\n1 ana 31 lima\n2 beto 25 quito\n3 caro 40 lima\n4 dani 31 bogota\n5 eva 31 lima\n3\nfilter edad__gte=30\nexclude ciudad=bogota\norder_by -edad nombre\n", expected: "3 caro\n1 ana\n5 eva\n" },
      { name: "exclude con dos condiciones es NOT (a AND b)", input: "5\n1 ana 31 lima\n2 beto 25 quito\n3 caro 40 lima\n4 dani 31 bogota\n5 eva 31 lima\n1\nexclude ciudad=lima edad=31\n", expected: "2 beto\n3 caro\n4 dani\n" },
    ],
    hiddenTests: [
      { name: "solo cuenta el último order_by", input: "5\n1 ana 31 lima\n2 beto 25 quito\n3 caro 40 lima\n4 dani 31 bogota\n5 eva 31 lima\n3\norder_by nombre\nfilter ciudad__in=lima,quito\norder_by -id\n", expected: "5 eva\n3 caro\n2 beto\n1 ana\n" },
      { name: "icontains con acentos y mayúsculas", input: "3\n1 Íñigo 20 león\n2 ana 22 LEÓN\n3 noé 30 lima\n1\nfilter ciudad__icontains=leó\n", expected: "1 Íñigo\n2 ana\n" },
      { name: "sin resultados", input: "5\n1 ana 31 lima\n2 beto 25 quito\n3 caro 40 lima\n4 dani 31 bogota\n5 eva 31 lima\n1\nfilter edad__lt=0\n", expected: "sin resultados\n" },
      { name: "filtros encadenados y exclude con in", input: "5\n1 ana 31 lima\n2 beto 25 quito\n3 caro 40 lima\n4 dani 31 bogota\n5 eva 31 lima\n3\nfilter edad__gt=25\nfilter edad__lte=31\nexclude id__in=1\n", expected: "4 dani\n5 eva\n" },
      { name: "order_by vacío limpia el orden", input: "5\n1 ana 31 lima\n2 beto 25 quito\n3 caro 40 lima\n4 dani 31 bogota\n5 eva 31 lima\n3\norder_by -edad\nfilter ciudad=lima\norder_by\n", expected: "1 ana\n3 caro\n5 eva\n" },
    ],
  },
  {
    id: "django-settings-produccion",
    skillId: "django",
    kind: "config",
    language: "text",
    title: "Endurece los settings de producción",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "Te pasan el `settings.py` de producción de un compañero. Reescríbelo para que pase `python manage.py check --deploy`. Escribe una asignación por línea, en sintaxis de Python." },
      { type: "list", items: [
        "`DEBUG` desactivado.",
        "`SECRET_KEY` leída de una variable de entorno (`os.environ[...]`, `os.environ.get(...)` u `os.getenv(...)`), nunca escrita como texto.",
        "`ALLOWED_HOSTS` con al menos un dominio concreto y sin comodín `*`.",
        "Redirección a HTTPS con `SECURE_SSL_REDIRECT`.",
        "Cookies de sesión y CSRF solo por HTTPS.",
        "HSTS activado con `SECURE_HSTS_SECONDS` mayor que cero (puedes usar una expresión como `60 * 60`).",
      ] },
      { type: "callout", tone: "warning", text: "`DEBUG = True` en producción expone settings, variables locales y SQL en cada página de error. Es una de las fugas más comunes en apps Django." },
    ],
    hints: ["`check --deploy` revisa justamente `DEBUG`, `SECRET_KEY`, `ALLOWED_HOSTS`, `SECURE_SSL_REDIRECT`, `SESSION_COOKIE_SECURE`, `CSRF_COOKIE_SECURE` y `SECURE_HSTS_SECONDS`."],
    starterCode: `import os

DEBUG = True
SECRET_KEY = "django-insecure-cambia-esto-123"
ALLOWED_HOSTS = ["*"]
`,
    solution: `import os

DEBUG = False
SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
ALLOWED_HOSTS = ["tienda.ejemplo.com"]
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 60 * 60 * 24 * 365
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
`,
    checks: [
      {
        name: "DEBUG está desactivado",
        test: ({ lines }) => {
          const defs = lines.filter((l) => /^DEBUG\s*=/.test(l));
          if (defs.length === 0) return "Define `DEBUG = False` explícitamente.";
          return /^DEBUG\s*=\s*False\b/.test(defs[defs.length - 1]!) ? true : "La última asignación de `DEBUG` debe ser `False`.";
        },
      },
      {
        name: "SECRET_KEY viene del entorno",
        test: ({ lines }) => {
          const defs = lines.filter((l) => /^SECRET_KEY\s*=/.test(l));
          if (defs.length === 0) return "Define `SECRET_KEY` leyéndola de una variable de entorno.";
          const v = defs[defs.length - 1]!.replace(/^SECRET_KEY\s*=\s*/, "");
          if (/^["']/.test(v)) return "No escribas la clave como texto: usa `os.environ[\"DJANGO_SECRET_KEY\"]`.";
          return /os\.environ|os\.getenv|env\(/.test(v) ? true : "Lee `SECRET_KEY` con `os.environ[...]` u `os.getenv(...)`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "ALLOWED_HOSTS concreto y sin comodín",
        test: ({ lines }) => {
          const defs = lines.filter((l) => /^ALLOWED_HOSTS\s*=/.test(l));
          if (defs.length === 0) return "Define `ALLOWED_HOSTS` con tus dominios.";
          const v = defs[defs.length - 1]!;
          if (/["']\*["']/.test(v)) return "Quita el comodín `*` de `ALLOWED_HOSTS`.";
          return /["'][^"'\s*]+["']/.test(v) || /os\.environ|os\.getenv|env\(/.test(v)
            ? true
            : "`ALLOWED_HOSTS` debe incluir al menos un dominio, p.ej. `[\"tienda.ejemplo.com\"]`.";
        },
      },
      {
        name: "redirección a HTTPS",
        test: ({ lines }) => lines.some((l) => /^SECURE_SSL_REDIRECT\s*=\s*True\b/.test(l)) || "Agrega `SECURE_SSL_REDIRECT = True`.",
      },
      {
        name: "cookies seguras",
        test: ({ lines }) => {
          const s = lines.some((l) => /^SESSION_COOKIE_SECURE\s*=\s*True\b/.test(l));
          const c = lines.some((l) => /^CSRF_COOKIE_SECURE\s*=\s*True\b/.test(l));
          return s && c ? true : "Activa `SESSION_COOKIE_SECURE = True` y `CSRF_COOKIE_SECURE = True`.";
        },
      },
      {
        name: "HSTS activado",
        test: ({ lines }) => {
          const d = lines.find((l) => /^SECURE_HSTS_SECONDS\s*=/.test(l));
          if (!d) return "Agrega `SECURE_HSTS_SECONDS` con un valor positivo.";
          const expr = d.replace(/^SECURE_HSTS_SECONDS\s*=\s*/, "").replace(/#.*$/, "").trim();
          if (!/^[\d_]+(\s*\*\s*[\d_]+)*$/.test(expr)) return "Usa un número entero (o un producto de enteros) en `SECURE_HSTS_SECONDS`.";
          const valor = expr.split("*").reduce((acc, n) => acc * Number(n.replace(/_/g, "").trim()), 1);
          return valor > 0 ? true : "`SECURE_HSTS_SECONDS` debe ser mayor que cero.";
        },
      },
    ],
  },
];

export default exercises;
