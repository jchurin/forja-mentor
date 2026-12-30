import type { Lesson } from "../../types";

/** Python: Programas de verdad y comienzo de Código profesional (lecciones 9–16). Ver docs/curriculum/python.md */
const lessons: Lesson[] = [
  {
    slug: "python-modulos-paquetes-y-pyproject",
    title: "Módulos, paquetes y pyproject.toml",
    summary: "Reparte tu programa en módulos y paquetes, impórtalos sin sorpresas y describe tu proyecto en pyproject.toml, el estándar actual.",
    skillId: "python",
    level: "principiante",
    minutes: 7,
    module: "Programas de verdad",
    objective: "repartir un programa en módulos, importarlos y describir el proyecto en `pyproject.toml`.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda empezó como un archivo de 50 líneas. Hoy tiene 900: precios, envíos, usuarios e informes, todo mezclado. Cuando una compañera quiere arreglar el cálculo del envío, tarda media hora en encontrarlo y, al tocarlo, rompe algo de los informes.",
      },
      {
        type: "term",
        term: "Módulo",
        definition: "un archivo `.py` cuyo código puedes usar desde otros archivos con `import`. El módulo `precios.py` se importa como `precios`.",
      },
      {
        type: "term",
        term: "Paquete",
        definition: "una carpeta que agrupa módulos relacionados, como `tienda/` con `precios.py` y `envios.py` adentro. Suele llevar un archivo `__init__.py`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una biblioteca: cada módulo es un libro sobre un tema y cada paquete, un estante que los agrupa. Para consultar algo vas al estante y al libro correctos, en lugar de buscar en una única pila de hojas sueltas.",
      },
      { type: "h2", text: "Importar código de otro archivo" },
      {
        type: "code",
        lang: "python",
        code: `# src/tienda/precios.py
IVA = 0.21

def con_iva(monto: float) -> float:
    return round(monto * (1 + IVA), 2)

if __name__ == "__main__":
    # solo corre si ejecutas este archivo directamente
    print(con_iva(100))

# src/tienda/informes.py
from tienda.precios import con_iva
import json                        # módulo de la biblioteca estándar`,
        caption: "Dos archivos del mismo paquete: informes.py usa una función de precios.py.",
      },
      {
        type: "p",
        text: "`import json` trae el módulo completo y lo usas como `json.loads(...)`. `from tienda.precios import con_iva` trae solo un nombre. Evita `from modulo import *`: mete muchos nombres sin que se vea de dónde salió cada uno. Cuando importas un módulo, Python ejecuta su código de arriba abajo una sola vez, aunque lo importes desde diez lugares.",
      },
      {
        type: "p",
        text: "El bloque `if __name__ == \"__main__\":` resuelve un problema concreto: quieres que el archivo funcione como programa y también como módulo. Ese bloque corre cuando ejecutas `python3 precios.py`, pero no cuando otro archivo hace `import`. Sin él, importar `precios` imprimiría el `print` cada vez.",
      },
      {
        type: "check",
        question: "Creas un archivo llamado `random.py` para probar números al azar, y dentro escribes `import random`. Falla con un error raro. ¿Qué pasó?",
        options: [
          "El módulo `random` no viene con Python: hay que instalarlo con `pip install random` antes de poder usarlo.",
          "Python encontró tu propio `random.py` antes que el de la biblioteca estándar y se importó a sí mismo.",
          "Los nombres de archivo no pueden tener letras minúsculas.",
        ],
        answer: 1,
        explanation: "Python busca primero en la carpeta de tu programa. Un archivo tuyo con el nombre de un módulo estándar lo «tapa». Nunca llames a tus archivos `random.py`, `json.py`, `email.py` o `test.py`.",
      },
      { type: "h2", text: "La forma de un proyecto real" },
      {
        type: "diagram",
        caption: "Estructura habitual: el código en src/, los tests en tests/ y la descripción del proyecto en pyproject.toml.",
        layout: "nested",
        root: {
          label: "tienda/ (el proyecto)",
          children: [
            { label: "pyproject.toml", sub: "nombre, versión, dependencias", highlight: true },
            { label: "src/tienda/", sub: "el paquete", children: [{ label: "precios.py" }, { label: "envios.py" }] },
            { label: "tests/", sub: "las pruebas automáticas" },
          ],
        },
      },
      {
        type: "term",
        term: "pyproject.toml",
        definition: "el archivo estándar que describe un proyecto Python: su nombre, versión, qué versión de Python necesita, de qué librerías depende y la configuración de sus herramientas.",
      },
      {
        type: "code",
        lang: "toml",
        code: `[project]
name = "tienda"
version = "0.1.0"
requires-python = ">=3.13"
dependencies = ["httpx>=0.27"]

[project.scripts]
tienda = "tienda.cli:main"     # crea el comando «tienda» al instalar

[dependency-groups]
dev = ["pytest", "ruff"]       # solo para desarrollar, no para producción`,
        caption: "Un pyproject.toml mínimo. Herramientas como uv lo crean y actualizan por ti.",
      },
      {
        type: "try",
        prompt: "Tu archivo de 900 líneas tiene funciones de precios, de envíos, de usuarios y de informes. ¿Cómo lo repartirías en módulos? ¿Qué módulo importaría a cuál?",
        answer: "Una propuesta: `tienda/precios.py`, `tienda/envios.py`, `tienda/usuarios.py` y `tienda/informes.py`. `informes` importa de `precios` y `envios`, porque los usa; `precios` no debería importar de `informes`. Si dos módulos se importan mutuamente, es señal de que algo está en el lugar equivocado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: dos módulos que se importan entre sí (`a` importa `b` y `b` importa `a`). Python da un `ImportError` confuso o un nombre que «no existe». La solución casi siempre es mover lo compartido a un tercer módulo que ambos importen.",
      },
      {
        type: "check",
        question: "Agregas `print(\"cargando precios\")` arriba de todo en `precios.py`. Tres módulos distintos hacen `import precios`. ¿Cuántas veces se imprime al iniciar el programa?",
        options: [
          "Tres, una por cada `import`, porque cada módulo que lo importa vuelve a ejecutar todo el archivo desde arriba.",
          "Una: el módulo se ejecuta la primera vez que se importa y después Python reutiliza el mismo módulo.",
          "Ninguna: el código suelto de un módulo importado nunca se ejecuta, solo se cargan sus funciones.",
        ],
        answer: 1,
        explanation: "Python guarda los módulos ya cargados y los reutiliza. Por eso el código de nivel superior de un módulo debería limitarse a definir cosas, no a hacer trabajo pesado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu proyecto ya tiene forma. Falta resolver cómo instalar librerías como `httpx` sin que choquen con las de otros proyectos de tu computadora, y cómo lograr que tu equipo instale exactamente las mismas versiones. Eso son los entornos virtuales.",
      },
    ],
    keyTakeaways: [
      "Cada archivo `.py` es un módulo; una carpeta de módulos es un paquete.",
      "El código bajo `if __name__ == \"__main__\":` solo corre al ejecutar el archivo directamente.",
      "No nombres tus archivos como módulos estándar (`random.py`, `json.py`).",
      "`pyproject.toml` describe el proyecto: nombre, versión de Python, dependencias y herramientas.",
    ],
  },
  {
    slug: "python-entornos-virtuales-y-uv",
    title: "Entornos virtuales y uv",
    summary: "Aísla las librerías de cada proyecto con entornos virtuales, gestiona dependencias con uv y comparte un lockfile para que todo el equipo instale lo mismo.",
    skillId: "python",
    level: "principiante",
    minutes: 7,
    module: "Programas de verdad",
    objective: "crear un proyecto con su propio entorno, instalar dependencias y dejar un lockfile para el equipo.",
    blocks: [
      {
        type: "p",
        text: "Tienes dos proyectos: uno viejo que necesita la versión 1 de una librería y uno nuevo que necesita la 2. Si las instalas en el Python de tu computadora, solo puede haber una. Además, cuando un compañero instala el proyecto, le baja versiones distintas a las tuyas y aparece el clásico «en mi máquina funciona».",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "una librería escrita por otras personas que tu proyecto necesita para funcionar, como `httpx` para hacer pedidos web. Se descargan de PyPI, el repositorio público de paquetes de Python.",
      },
      {
        type: "term",
        term: "Entorno virtual",
        definition: "una carpeta, normalmente `.venv`, con su propio Python y sus propias librerías, separada del resto de la computadora. Cada proyecto tiene el suyo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos restaurantes que comparten una única cocina: uno necesita el horno a 180 grados y el otro a 250. Siempre alguien sale perdiendo. Un entorno virtual le da a cada proyecto su propia cocina, con sus herramientas, sin pelearse con nadie.",
      },
      { type: "h2", text: "Las dos formas de trabajar" },
      {
        type: "code",
        lang: "bash",
        code: `# Con lo que trae Python: venv + pip
python3 -m venv .venv
source .venv/bin/activate        # en Windows: .venv\\Scripts\\activate
python -m pip install httpx

# Con uv: entorno, dependencias y lockfile en un paso
uv init tienda && cd tienda      # crea pyproject.toml
uv add httpx                     # instala y anota la dependencia
uv add --dev pytest              # dependencia solo para desarrollo
uv run python -m tienda          # ejecuta dentro del entorno
uv sync                          # deja el entorno igual al lockfile`,
        caption: "uv crea y usa el .venv del proyecto sin que tengas que activarlo.",
      },
      {
        type: "p",
        text: "`venv` viene con Python: crea la carpeta del entorno y, al **activarlo**, la terminal usa ese Python y ese `pip`. Funciona bien, pero tú tienes que anotar las dependencias. **uv** es una herramienta moderna y muy rápida que hace todo junto: crea el entorno, instala, actualiza `pyproject.toml` y genera el lockfile. Hoy es muy común en proyectos nuevos.",
      },
      {
        type: "check",
        question: "Instalaste `httpx` con `pip`, pero al ejecutar tu programa dice `ModuleNotFoundError: No module named 'httpx'`. ¿Qué es lo más probable?",
        options: [
          "Que `httpx` no exista en PyPI y `pip` haya instalado otro paquete con un nombre parecido.",
          "Que instalaste en un Python (por ejemplo, el del sistema) y ejecutas con otro (el del entorno, o al revés).",
          "Que hay que reiniciar la computadora después de instalar con `pip`, para que Python detecte los paquetes nuevos.",
        ],
        answer: 1,
        explanation: "Cada Python tiene sus propias librerías. Si el entorno no estaba activado al instalar, la librería quedó en otro lado. Con `uv add` y `uv run` este problema casi desaparece, porque siempre usan el entorno del proyecto.",
      },
      { type: "h2", text: "El lockfile: las mismas versiones para todos" },
      {
        type: "term",
        term: "Lockfile",
        definition: "un archivo, como `uv.lock`, que anota la versión exacta de cada dependencia instalada, incluidas las dependencias de tus dependencias. Permite reproducir el mismo entorno en otra máquina.",
      },
      {
        type: "p",
        text: "En `pyproject.toml` escribes rangos, como `httpx>=0.27`. El lockfile congela qué versión exacta se eligió. Cuando tu compañero clona el proyecto y corre `uv sync`, obtiene exactamente lo mismo que tú; el servidor de producción y la integración continua, también.",
      },
      {
        type: "compare",
        caption: "Qué se guarda en el repositorio y qué no",
        columns: ["Se versiona (va a Git)", "No se versiona"],
        rows: [
          { label: "Archivos", values: ["`pyproject.toml` y `uv.lock`", "La carpeta `.venv/`"] },
          { label: "Por qué", values: ["Describen el entorno y permiten recrearlo", "Pesa mucho y depende de cada sistema operativo"] },
          { label: "Qué hacer", values: ["Actualízalos junto con el código que los necesita", "Agrégala a `.gitignore`"] },
        ],
      },
      {
        type: "try",
        prompt: "Una compañera clona tu repositorio por primera vez. Escribe los comandos que tendría que correr, con uv, para tener el entorno listo y ejecutar los tests.",
        answer: "`uv sync` crea `.venv` e instala exactamente lo del `uv.lock`, incluidas las dependencias de desarrollo. Después, `uv run pytest`. Si el proyecto pide una versión de Python que no tiene, uv puede descargarla.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: instalar librerías con `sudo pip install` en el Python del sistema. Puedes romper herramientas del propio sistema operativo, que dependen de ese Python. Muchas distribuciones de Linux ya lo bloquean. Trabaja siempre dentro de un entorno virtual.",
      },
      {
        type: "check",
        question: "La integración continua instala dependencias sin lockfile y un lunes empieza a fallar, aunque nadie tocó el código. ¿Qué pasó probablemente?",
        options: [
          "Se publicó una versión nueva de alguna dependencia que cambió su comportamiento, y se instaló sola.",
          "El código se degrada con el tiempo si no se ejecuta, y algunas funciones dejan de andar solas.",
          "PyPI borra las versiones viejas de los paquetes cada semana, y el CI ya no encuentra la que usaba el proyecto.",
        ],
        answer: 0,
        explanation: "Sin lockfile, cada instalación elige la versión más nueva que cumple el rango. Una actualización de una dependencia puede romper tu proyecto. Con un lockfile versionado, las versiones solo cambian cuando tú decides actualizarlas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu proyecto ya se puede instalar igual en cualquier máquina. Ahora toca que no se caiga ante el primer dato inesperado: en la próxima lección vas a manejar errores con excepciones.",
      },
    ],
    keyTakeaways: [
      "Un entorno virtual aísla las librerías de cada proyecto en su propia carpeta `.venv`.",
      "uv crea el entorno, instala dependencias y mantiene `pyproject.toml` y el lockfile.",
      "Versiona `pyproject.toml` y `uv.lock`; nunca la carpeta `.venv`.",
      "Con `uv sync` cualquier persona o servidor recrea exactamente el mismo entorno.",
    ],
  },
  {
    slug: "python-errores-y-excepciones",
    title: "Errores y excepciones",
    summary: "Captura errores concretos con try, except, else y finally, lanza tus propias excepciones y evita los except genéricos que esconden bugs.",
    skillId: "python",
    level: "intermedio",
    minutes: 8,
    module: "Programas de verdad",
    objective: "capturar errores concretos con `try`, lanzar los tuyos y no esconder bugs con `except` genéricos.",
    blocks: [
      {
        type: "p",
        text: "Tu programa pide «¿cuántas unidades?» y alguien escribe «diez». `int(\"diez\")` falla, aparece un traceback y el programa se cierra en la cara del usuario. Podrías revisar cada caso posible antes de convertir, pero hay una forma mejor: intentar la operación y, si falla, reaccionar.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un aviso de que algo salió mal mientras el programa corría, como `ValueError` o `FileNotFoundError`. Si nadie la atiende, el programa se detiene y muestra el traceback.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una alarma de incendio en un edificio. Suena en el piso donde empezó el fuego y, si nadie la atiende ahí, el aviso sube piso por piso. Si llega arriba sin que nadie actúe, se evacúa todo el edificio. Una excepción sube por las funciones que se fueron llamando; si ninguna la atiende, el programa termina.",
      },
      { type: "h2", text: "try, except, else y finally" },
      {
        type: "code",
        lang: "python",
        code: `texto = input("¿Cuántas unidades? ")
try:
    cantidad = int(texto)
except ValueError:
    print(f"«{texto}» no es un número entero. Prueba de nuevo.")
else:
    print(f"Agregaste {cantidad} unidades")   # solo si no hubo error
finally:
    print("Fin del intento")                  # se ejecuta siempre`,
        caption: "En try va solo lo que puede fallar; else, lo que depende de que haya salido bien.",
      },
      {
        type: "p",
        text: "`try` envuelve la operación riesgosa. `except ValueError` atiende solo ese tipo de error; si ocurre otro, sigue subiendo. `else` corre únicamente si no hubo excepción, y `finally` corre siempre, haya error o no: sirve para liberar recursos. Mantén el `try` chico, con la línea que puede fallar y poco más.",
      },
      {
        type: "p",
        text: "A este estilo se le dice «es más fácil pedir perdón que permiso»: en lugar de comprobar todo antes, intentas y manejas el fallo. Es lo habitual en Python porque evita revisar cosas que pueden cambiar entre la comprobación y el uso, como un archivo que alguien borra en ese instante.",
      },
      {
        type: "check",
        question: "Un compañero escribe `try: procesar_pedido(p)` con `except: pass` para que «el programa no se caiga nunca». ¿Cuál es el problema?",
        options: [
          "Ninguno: es la forma recomendada de hacer programas robustos, porque ningún error llega al usuario.",
          "Que esconde cualquier error, incluso bugs reales y el Ctrl+C: el pedido falla en silencio y nadie se entera.",
          "Que `pass` no se puede usar dentro de `except`: hay que poner al menos un `print` o un `return`.",
        ],
        answer: 1,
        explanation: "Un `except` sin tipo atrapa todo, incluidos errores de programación, y `pass` los descarta. El programa sigue como si nada mientras los pedidos se pierden. Captura solo los errores que sabes manejar y registra los demás.",
      },
      { type: "h2", text: "Lanzar tus propios errores" },
      {
        type: "p",
        text: "Tus funciones también pueden avisar que algo está mal con `raise`. Si una función recibe una cantidad negativa, `raise ValueError(\"La cantidad debe ser positiva\")` detiene esa operación con un mensaje claro. Fallar pronto y con un buen mensaje es mucho mejor que seguir con datos inválidos y fallar diez funciones después.",
      },
      {
        type: "code",
        lang: "python",
        code: `class ErrorDePago(Exception):
    """Base de todos los errores de pagos."""

class TarjetaRechazada(ErrorDePago):
    pass

def cobrar(pasarela, monto: float) -> str:
    try:
        return pasarela.cobrar(monto)
    except TimeoutError as e:
        raise ErrorDePago("La pasarela no respondió") from e`,
        caption: "Una familia de errores propios: quien llama puede capturar ErrorDePago sin conocer los detalles.",
      },
      {
        type: "p",
        text: "Para crear una excepción propia, defines una clase que hereda de `Exception` (las clases las verás en detalle pronto); `pass` significa «no hay nada más que agregar». `except TimeoutError as e` guarda el error atrapado en la variable `e`. Con `raise ... from e` traduces un error técnico, como un timeout, a uno con significado para tu programa, y el traceback conserva la causa original. Cuando varias tareas fallan a la vez, Python las agrupa en un `ExceptionGroup`, que verás con la concurrencia.",
      },
      {
        type: "try",
        prompt: "Tienes `except Exception:` antes de `except ValueError:` en el mismo `try`. Un `int(\"abc\")` lanza `ValueError`. ¿Cuál de los dos bloques se ejecuta? ¿Cómo lo arreglas?",
        answer: "Se ejecuta `except Exception`, porque Python prueba los `except` en orden y `ValueError` es un tipo de `Exception`. El de `ValueError` nunca corre. Ordena de lo más específico a lo más general: primero `ValueError`, después, si hace falta, `Exception`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si de verdad necesitas atrapar cualquier error, por ejemplo en el punto de entrada de un servicio para que un pedido malo no tumbe a los demás, no lo silencies: regístralo con `log.exception(\"...\")`, que guarda el traceback completo, como verás en la lección de logging.",
      },
      {
        type: "check",
        question: "Tu función lee un archivo de configuración. Si no existe, quieres usar valores por defecto; si existe pero tiene un error de formato, quieres que el programa avise y se detenga. ¿Qué capturas?",
        options: [
          "`except Exception`, para cubrir ambos casos con el mismo bloque y usar los valores por defecto.",
          "Solo `except FileNotFoundError`, y dejas que el error de formato suba con su mensaje.",
          "Nada: es mejor que cualquier error detenga el programa.",
        ],
        answer: 1,
        explanation: "Captura lo que sabes resolver: si falta el archivo, hay un plan B. Un archivo mal escrito es un problema que alguien debe ver y arreglar, así que conviene que el error llegue con su traceback.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes que abrir un archivo puede fallar. En la próxima lección vas a leer y escribir archivos de verdad, con rutas que funcionan en cualquier sistema, `with` para cerrarlos siempre y JSON para guardar datos estructurados.",
      },
    ],
    keyTakeaways: [
      "Una excepción sube por las funciones hasta que alguna la atiende; si ninguna lo hace, el programa termina.",
      "Usa `try` chico, `except` con tipos concretos, `else` para el camino feliz y `finally` para limpiar.",
      "Nunca escribas `except: pass`; si atrapas todo, regístralo con `log.exception`.",
      "Lanza errores claros con `raise` y traduce errores técnicos con `raise ... from e`.",
    ],
  },
  {
    slug: "python-archivos-pathlib-y-with",
    title: "Archivos, rutas y JSON",
    summary: "Lee y escribe archivos de texto y JSON con pathlib y with, usa siempre UTF-8 y recorre datos anidados con una función recursiva.",
    skillId: "python",
    level: "intermedio",
    minutes: 8,
    module: "Programas de verdad",
    objective: "leer y escribir archivos de texto y JSON con `pathlib` y `with`, y recorrer datos anidados.",
    blocks: [
      {
        type: "p",
        text: "Tu lista de tareas funciona, pero al cerrar el programa se pierde todo. Necesitas guardarla en un archivo y leerla al volver a abrirlo. Y cuando se la pasas a una compañera con Windows, las rutas con `/` y las tildes de «limpiar el baño» se rompen.",
      },
      {
        type: "term",
        term: "Ruta",
        definition: "la dirección de un archivo dentro de las carpetas de la computadora, como `datos/tareas.json`. Windows usa `\\` para separar carpetas; macOS y Linux, `/`.",
      },
      {
        type: "term",
        term: "Codificación (encoding)",
        definition: "la regla para convertir letras en bytes al guardar texto. UTF-8 es el estándar: representa tildes, eñes y emojis sin problemas.",
      },
      { type: "h2", text: "Rutas que funcionan en cualquier sistema" },
      {
        type: "code",
        lang: "python",
        code: `import json
from pathlib import Path

archivo = Path("datos") / "tareas.json"      # / une partes de una ruta
archivo.parent.mkdir(exist_ok=True)          # crea la carpeta si falta

tareas = ["comprar pan", "limpiar el baño"]
archivo.write_text(json.dumps(tareas, ensure_ascii=False), encoding="utf-8")

leidas = json.loads(archivo.read_text(encoding="utf-8"))
print(leidas[1])                             # limpiar el baño
print(archivo.exists(), archivo.suffix)      # True .json`,
        caption: "Path arma la ruta correcta para cada sistema; json convierte entre texto y datos de Python.",
      },
      {
        type: "p",
        text: "`Path` representa una ruta como objeto, y el operador `/` une sus partes con el separador correcto para cada sistema. `write_text` y `read_text` guardan y leen un archivo entero. `json.dumps` convierte listas y diccionarios en texto JSON, y `json.loads` hace lo contrario; `ensure_ascii=False` deja las tildes legibles en el archivo.",
      },
      {
        type: "check",
        question: "Tu programa guarda nombres con tildes sin indicar `encoding`. En tu Mac funciona; en la computadora con Windows de un cliente, al leer, aparecen caracteres raros o un `UnicodeDecodeError`. ¿Por qué?",
        options: [
          "Porque Windows no admite tildes en los nombres guardados dentro de archivos de texto.",
          "Porque sin `encoding`, Python usa la codificación por defecto de cada sistema, que puede no ser UTF-8.",
          "Porque el formato JSON no permite tildes y Windows es más estricto que Mac al leerlo.",
        ],
        answer: 1,
        explanation: "La codificación por defecto depende del sistema y su configuración. Si escribes con una y lees con otra, el texto se rompe. Indicar `encoding=\"utf-8\"` hace que tu programa se comporte igual en todas partes.",
      },
      { type: "h2", text: "with: el archivo se cierra solo" },
      {
        type: "term",
        term: "Context manager",
        definition: "un objeto que se usa con `with` y garantiza una limpieza al terminar el bloque, haya error o no: cerrar un archivo, liberar una conexión.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una puerta con cierre automático: entras, haces lo tuyo y, cuando sales, se cierra sola, aunque salgas corriendo por una emergencia. `with` es esa puerta: al terminar el bloque, el archivo se cierra aunque haya ocurrido una excepción adentro.",
      },
      {
        type: "code",
        lang: "python",
        code: `import sys

with open("ventas.csv", encoding="utf-8") as f:
    for linea in f:                  # de a una línea: sirve para archivos enormes
        sucursal, monto = linea.strip().split(",")
        print(sucursal, int(monto))
# aquí el archivo ya está cerrado

entrada = sys.stdin.read()           # todo lo que llega por la entrada estándar`,
        caption: "Recorrer el archivo línea por línea no lo carga entero en memoria.",
      },
      {
        type: "p",
        text: "Para archivos grandes, recórrelos con `for linea in f` dentro de un `with`: Python lee de a una línea. Para CSV con comillas y comas dentro de los campos, usa el módulo `csv` en lugar de `split`. Y `sys.stdin.read()` lee todo lo que llega por la entrada estándar, como hacen los ejercicios de Forja.",
      },
      { type: "h2", text: "Recorrer datos anidados" },
      {
        type: "p",
        text: "Un JSON real suele tener diccionarios dentro de listas dentro de diccionarios, sin profundidad fija. Para recorrerlo entero se usa una función que se llama a sí misma con cada parte, llamada **función recursiva**: si el dato es un contenedor, procesa cada elemento; si no, es una «hoja» y termina ahí.",
      },
      {
        type: "code",
        lang: "python",
        code: `def contar_hojas(dato) -> int:
    if isinstance(dato, dict):
        return sum(contar_hojas(v) for v in dato.values())
    if isinstance(dato, list):
        return sum(contar_hojas(v) for v in dato)
    return 1        # número, texto, booleano o null: una hoja

pedido = {"id": 7, "cliente": {"nombre": "Ana"}, "items": [{"sku": "A1"}, {"sku": "B2"}]}
print(contar_hojas(pedido))   # 4`,
        caption: "isinstance pregunta el tipo de un valor; cada llamada se ocupa de un nivel.",
      },
      {
        type: "try",
        prompt: "Modifica mentalmente `contar_hojas` para que, en lugar de contar, devuelva una lista con todas las hojas. ¿Qué devolvería con el `pedido` del ejemplo?",
        answer: "En los dos primeros casos juntas las listas de cada elemento, por ejemplo con `[h for v in dato.values() for h in hojas(v)]`, y en el caso final devuelves `[dato]`. Con el pedido: `[7, 'Ana', 'A1', 'B2']`. Si además vas pasando la ruta de claves en cada llamada, puedes aplanar el JSON, como en el ejercicio de esta lección.",
      },
      {
        type: "check",
        question: "Dentro de un `with open(...) as f:` ocurre una excepción en la línea 3 del bloque. ¿Qué pasa con el archivo?",
        options: [
          "Queda abierto hasta que termine el programa, porque el error cortó el bloque antes del cierre.",
          "Se cierra igual: `with` garantiza la limpieza aunque el bloque termine por un error.",
          "Se borra, porque la escritura no terminó.",
        ],
        answer: 1,
        explanation: "Esa es la razón de ser de `with`: la limpieza ocurre siempre. La excepción sigue subiendo normalmente, pero el archivo ya quedó cerrado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes leer datos de archivos. Ahora, a sacarles provecho: contar las palabras más repetidas, agrupar ventas por región o buscar patrones en un texto, con las herramientas que Python trae de fábrica.",
      },
    ],
    keyTakeaways: [
      "Usa `pathlib.Path` y el operador `/` para armar rutas que funcionen en cualquier sistema.",
      "Indica siempre `encoding=\"utf-8\"` al leer y escribir texto.",
      "`with` cierra el archivo al terminar el bloque, aunque haya un error.",
      "`json.loads` y `json.dumps` convierten entre texto JSON y datos de Python; los datos anidados se recorren con recursión.",
    ],
    practice: ["python-aplanar-json"],
  },
  {
    slug: "python-collections-y-re",
    title: "Contar, agrupar y buscar: collections y re",
    summary: "Cuenta con Counter, agrupa con defaultdict, arma colas y cachés con deque y OrderedDict, y busca patrones en texto con expresiones regulares.",
    skillId: "python",
    level: "intermedio",
    minutes: 8,
    module: "Programas de verdad",
    objective: "contar, agrupar y buscar patrones en texto con `Counter`, `defaultdict`, `OrderedDict` y expresiones regulares.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda recibe cientos de reseñas y quieres saber qué palabras se repiten más. Con un diccionario a mano, tienes que inicializar cada clave, separar las palabras de los signos de puntuación y ordenar por cantidad. Son veinte líneas para algo que Python resuelve en tres.",
      },
      {
        type: "term",
        term: "Biblioteca estándar",
        definition: "el conjunto de módulos que viene con Python, sin instalar nada: `json`, `pathlib`, `collections`, `re`, `datetime` y muchos más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la caja de herramientas que viene con una casa nueva. Antes de comprar una herramienta especial, conviene revisar la caja: muchas veces ya está ahí, probada y lista. La biblioteca estándar es esa caja, y conocerla te ahorra escribir código y agregar dependencias.",
      },
      { type: "h2", text: "Contar y agrupar con collections" },
      {
        type: "code",
        lang: "python",
        code: `import re
from collections import Counter, defaultdict

resena = "Muy buena atención, muy rápido. ¡Muy recomendable!"
palabras = re.findall(r"[^\\W\\d_]+", resena.lower())   # solo letras
print(Counter(palabras).most_common(2))   # [('muy', 3), ('buena', 1)]

ventas = [("norte", 120), ("sur", 80), ("norte", 40)]
por_region = defaultdict(list)            # una clave nueva empieza como []
for region, monto in ventas:
    por_region[region].append(monto)
print(dict(por_region))                   # {'norte': [120, 40], 'sur': [80]}`,
        caption: "Counter cuenta; defaultdict crea el valor inicial de cada clave nueva.",
      },
      {
        type: "p",
        text: "`Counter` recibe cualquier colección y cuenta cuántas veces aparece cada elemento; `most_common(n)` devuelve los `n` más frecuentes, y a igual cantidad respeta el orden en que aparecieron. `defaultdict(list)` evita el clásico «si la clave no existe, créala»: la primera vez que usas una clave nueva, la inicializa con una lista vacía.",
      },
      {
        type: "check",
        question: "Quieres agrupar pedidos por cliente en un diccionario de listas. Con un `dict` común, `grupos[cliente].append(p)` falla la primera vez. ¿Qué error da y qué lo resuelve mejor?",
        options: [
          "`IndexError`, porque la lista no tiene posiciones; se resuelve con una lista en lugar de un diccionario.",
          "`KeyError`, porque la clave todavía no existe; `defaultdict(list)` la crea vacía automáticamente.",
          "`TypeError`; se resuelve convirtiendo el cliente en texto.",
        ],
        answer: 1,
        explanation: "Acceder a una clave inexistente da `KeyError`. Puedes resolverlo con `grupos.setdefault(cliente, []).append(p)`, pero `defaultdict(list)` lo hace solo y se lee mejor.",
      },
      { type: "h2", text: "Colas y cachés" },
      {
        type: "compare",
        caption: "Tres estructuras más de `collections`",
        columns: ["Para qué sirve", "Lo clave"],
        rows: [
          { label: "deque", values: ["Colas: lo primero que entra es lo primero que sale", "`append` y `popleft` son instantáneos; `list.pop(0)` se vuelve lento con listas grandes"] },
          { label: "OrderedDict", values: ["Diccionarios donde el orden se reacomoda", "`move_to_end(k)` pasa una clave al final; `popitem(last=False)` saca la primera"] },
          { label: "namedtuple", values: ["Tuplas con campos con nombre", "Hoy suele preferirse una dataclass, que verás pronto"] },
        ],
      },
      {
        type: "p",
        text: "`OrderedDict` es la pieza central de una **caché LRU**: un almacén con lugar limitado que, al llenarse, descarta lo que se usó hace más tiempo. Cada vez que usas una clave, la mueves al final con `move_to_end`; cuando falta lugar, sacas la del principio con `popitem(last=False)`, que es la menos usada.",
      },
      { type: "h2", text: "Buscar patrones con expresiones regulares" },
      {
        type: "term",
        term: "Expresión regular",
        definition: "un patrón que describe una forma de texto, como «uno o más dígitos» o «algo con forma de email», para buscarlo, validarlo o extraerlo.",
      },
      {
        type: "list",
        items: [
          "Escribe los patrones como texto crudo, `r\"\\d+\"`, para que las barras invertidas lleguen intactas.",
          "`re.findall(patron, texto)` devuelve todas las coincidencias en una lista.",
          "`re.fullmatch(patron, texto)` valida que el texto entero cumpla el patrón, no solo una parte.",
          "`\\d` es un dígito, `\\w` una letra, dígito o guion bajo, `+` «uno o más» y `[^...]` «cualquiera menos esto».",
        ],
      },
      {
        type: "try",
        prompt: "¿Qué patrón usarías para validar que un código de producto tenga tres letras mayúsculas, un guion y cuatro dígitos, como `ABC-1234`? ¿Por qué `fullmatch` y no `search`?",
        answer: "`re.fullmatch(r\"[A-Z]{3}-\\d{4}\", codigo)`. `{3}` significa «exactamente tres». `search` aceptaría `xxABC-12345yy`, porque encuentra el patrón en el medio; `fullmatch` exige que el texto completo tenga esa forma.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar expresiones regulares para todo. Para separar por comas alcanza con `split`, para JSON usa `json` y para HTML, una librería de HTML. Las regex son potentes pero difíciles de leer: úsalas cuando de verdad describes un patrón.",
      },
      {
        type: "check",
        question: "Procesas una cola de 100.000 tareas: siempre sacas la primera y agregas nuevas al final. Con una lista y `pop(0)`, el programa va cada vez más lento. ¿Qué usas?",
        options: [
          "Una lista ordenada con `sort()` antes de cada `pop(0)`, así la primera tarea siempre está lista.",
          "Un `deque`, con `append` para agregar y `popleft` para sacar: ambas operaciones son instantáneas.",
          "Un conjunto, porque agregar y sacar elementos de un `set` es más rápido y respeta el orden de llegada.",
        ],
        answer: 1,
        explanation: "`list.pop(0)` obliga a correr todos los elementos un lugar, y con listas grandes eso pesa. `deque` está hecho para sacar por adelante. Un conjunto no tiene orden, así que no sirve para una cola.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay dos herramientas de la biblioteca estándar que todo programa en producción necesita y que causan muchos dolores de cabeza si se usan mal: las fechas con zona horaria y los logs. Son el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`Counter` cuenta y `most_common` da los más frecuentes; `defaultdict` agrupa sin `KeyError`.",
      "`deque` es la cola correcta; `OrderedDict` con `move_to_end` y `popitem` arma una caché LRU.",
      "Usa expresiones regulares con texto crudo (`r\"...\"`) y `fullmatch` para validar.",
      "Antes de escribir o instalar algo, revisa si la biblioteca estándar ya lo resuelve.",
    ],
    practice: ["python-frecuencia-de-palabras", "python-cache-lru"],
  },
  {
    slug: "python-fechas-y-logging",
    title: "Fechas con zona horaria y logging",
    summary: "Guarda fechas en UTC, muéstralas en la zona del usuario con zoneinfo, y registra lo que hace tu programa con logging en lugar de print.",
    skillId: "python",
    level: "intermedio",
    minutes: 8,
    module: "Programas de verdad",
    objective: "guardar fechas en UTC, mostrarlas en la zona del usuario y registrar lo que hace tu programa con `logging`.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos funciona en tu computadora en Buenos Aires. La subes a un servidor que está en Estados Unidos y, de pronto, los clientes de Ciudad de México ven sus turnos corridos varias horas. Y cuando algo falla de madrugada, no tienes idea de qué pasó, porque tu programa solo usaba `print`.",
      },
      {
        type: "term",
        term: "UTC",
        definition: "la hora de referencia mundial, sin horario de verano. Cada zona horaria se expresa como una diferencia respecto de UTC; por ejemplo, Buenos Aires está tres horas por detrás.",
      },
      {
        type: "term",
        term: "Fecha con zona (aware)",
        definition: "una fecha y hora que sabe a qué zona horaria pertenece. Una fecha sin zona (naive) es ambigua: «las 10:00», pero ¿de dónde?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una tienda que vende en varios países: guarda todos los precios en una moneda base y los convierte a la moneda de cada cliente solo al mostrarlos. Con las fechas se hace igual: se guardan en UTC y se convierten a la zona del usuario recién al mostrarlas.",
      },
      { type: "h2", text: "Fechas que no se corren" },
      {
        type: "code",
        lang: "python",
        code: `from datetime import UTC, datetime, timedelta
from zoneinfo import ZoneInfo

ahora = datetime.now(UTC)                   # la hora actual, con zona UTC
turno = ahora + timedelta(days=1)
print(turno.isoformat())                    # p. ej. 2026-12-20T15:00:00+00:00

en_mexico = turno.astimezone(ZoneInfo("America/Mexico_City"))
print(en_mexico.strftime("%d/%m %H:%M"))    # para mostrarle al usuario

marca = datetime.fromisoformat("2026-05-01T10:00:00Z")
print(marca.tzinfo)                         # UTC: la fecha trae zona`,
        caption: "Se guarda en UTC; astimezone convierte a la zona del usuario solo para mostrar.",
      },
      {
        type: "p",
        text: "`datetime.now(UTC)` da la hora actual con zona. `timedelta` representa una duración que puedes sumar o restar. `ZoneInfo` conoce las reglas de cada zona, incluidos los horarios de verano. Para guardar o enviar fechas, usa el formato ISO 8601 con `isoformat()`, y para leerlas, `fromisoformat()`. En Windows, instala el paquete `tzdata` para que `zoneinfo` tenga los datos de las zonas.",
      },
      {
        type: "check",
        question: "Comparas una fecha sin zona, `datetime(2026, 5, 1, 10, 0)`, con otra que tiene zona UTC, y Python lanza `TypeError`. ¿Es un problema de Python?",
        options: [
          "Sí: debería convertirlas solas, asumiendo que la fecha sin zona está en la hora local de la computadora.",
          "No: es una ayuda. Python no sabe a qué zona pertenece la fecha sin zona, así que se niega a adivinar.",
          "Sí: las fechas no se pueden comparar en Python, ni siquiera cuando las dos tienen zona.",
        ],
        answer: 1,
        explanation: "Comparar «las 10:00 de algún lugar» con una hora UTC no tiene una respuesta correcta. El error te obliga a decidir la zona explícitamente, que es justo lo que evita los turnos corridos.",
      },
      { type: "h2", text: "logging: el diario de tu programa" },
      {
        type: "term",
        term: "Log",
        definition: "un registro con fecha de lo que hace un programa mientras corre: qué pedido procesó, qué falló y por qué. Es lo primero que se mira cuando algo sale mal en producción.",
      },
      {
        type: "code",
        lang: "python",
        code: `import logging

log = logging.getLogger(__name__)           # un logger por módulo

def reservar(turno_id: int) -> None:
    log.info("Reservando turno %s", turno_id)
    try:
        ...                                 # aquí iría la reserva real
    except Exception:
        log.exception("Falló la reserva del turno %s", turno_id)
        raise

if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s %(message)s")
    reservar(42)`,
        caption: "basicConfig se llama una sola vez, en el punto de entrada del programa.",
      },
      {
        type: "p",
        text: "Cada módulo pide su logger con `logging.getLogger(__name__)`, y el punto de entrada configura una vez cómo y dónde se escriben los mensajes. Los niveles, de menor a mayor gravedad, son `debug`, `info`, `warning`, `error` y `critical`: en producción sueles ver desde `info`. `log.exception` registra el error junto con su traceback completo.",
      },
      {
        type: "try",
        prompt: "Tu servicio procesa pagos. Para cada situación, ¿qué nivel usarías? a) Se procesó un pago. b) La pasarela tardó más de lo normal, pero respondió. c) Un pago falló por un error inesperado.",
        answer: "a) `info`: es el funcionamiento normal y sirve para reconstruir qué pasó. b) `warning`: no falló, pero conviene vigilarlo. c) `error`, o mejor `log.exception` dentro del `except`, para guardar también el traceback.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos errores típicos: armar el mensaje con f-strings (`log.info(f\"turno {id}\")`) en lugar de pasar los valores como argumentos (`log.info(\"turno %s\", id)`), y registrar datos sensibles. Contraseñas, tokens y números de tarjeta nunca deben llegar a los logs.",
      },
      {
        type: "check",
        question: "Tu app guarda la hora de cada pedido y tiene clientes en Lima, Bogotá y Madrid. ¿Cómo conviene guardarla en la base de datos?",
        options: [
          "En la hora local del servidor, sin zona, porque el servidor es siempre el mismo para todos.",
          "En UTC con zona, y convertirla a la zona de cada cliente solo al mostrarla.",
          "En la hora local de cada cliente, como texto.",
        ],
        answer: 1,
        explanation: "Guardar en UTC da un único punto de referencia: puedes ordenar y comparar pedidos de todos los países. La hora del servidor cambia si mueves el servidor, y el texto no se puede comparar ni convertir de forma confiable.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto ya escribes programas completos: leen datos, los procesan, manejan errores y dejan registro. El próximo paso es organizar mejor datos y comportamiento juntos, y para eso Python tiene las clases.",
      },
    ],
    keyTakeaways: [
      "Guarda y transmite fechas en UTC con zona; convierte con `ZoneInfo` solo al mostrar.",
      "Usa ISO 8601 (`isoformat` y `fromisoformat`) para intercambiar fechas.",
      "Usa `logging` con un logger por módulo y configúralo una vez en el punto de entrada.",
      "Registra errores con `log.exception` y nunca escribas datos sensibles en los logs.",
    ],
    practice: ["python-resumen-de-logs"],
  },
  {
    slug: "python-clases-y-objetos",
    title: "Clases y objetos",
    summary: "Junta datos y comportamiento en clases: atributos, métodos, propiedades, constructores alternativos y métodos especiales como __repr__.",
    skillId: "python",
    level: "intermedio",
    minutes: 8,
    module: "Código profesional",
    objective: "escribir una clase con atributos, métodos y una propiedad, y hacer que se imprima de forma útil.",
    blocks: [
      {
        type: "p",
        text: "Representas cuentas bancarias con diccionarios: `{\"titular\": \"Lucía\", \"saldo\": 1000}`. Las funciones para retirar y depositar están en otro archivo, y nada impide que alguien escriba `cuenta[\"saldo\"] = -5000` desde cualquier parte. Los datos y las reglas que los protegen viven separados.",
      },
      {
        type: "term",
        term: "Clase",
        definition: "un molde que define qué datos tiene un tipo de cosa y qué puede hacer. `Cuenta` define que toda cuenta tiene titular y saldo, y que se puede retirar dinero.",
      },
      {
        type: "term",
        term: "Instancia",
        definition: "un objeto concreto creado a partir de una clase. La cuenta de Lucía y la de Pedro son dos instancias de `Cuenta`, cada una con su propio saldo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el plano de una casa y las casas construidas con él. El plano dice cuántas habitaciones hay y dónde va la puerta; cada casa real tiene sus propios muebles y su propia familia. La clase es el plano y cada instancia, una casa.",
      },
      { type: "h2", text: "Tu primera clase" },
      {
        type: "code",
        lang: "python",
        code: `class Cuenta:
    def __init__(self, titular: str, saldo: float = 0) -> None:
        self.titular = titular
        self._saldo = saldo            # _ = «uso interno, no lo toques»
    @property
    def saldo(self) -> float:          # se lee como atributo: cuenta.saldo
        return self._saldo

    def retirar(self, monto: float) -> None:
        if monto > self._saldo:
            raise ValueError("Saldo insuficiente")
        self._saldo -= monto

    def __repr__(self) -> str:
        return f"Cuenta({self.titular!r}, saldo={self._saldo})"`,
        caption: "__init__ prepara cada instancia nueva; self es la instancia con la que se está trabajando.",
      },
      {
        type: "p",
        text: "`__init__` se ejecuta al crear cada instancia, con `Cuenta(\"Lucía\", 1000)`. `self` es la instancia concreta: `self.titular` es el titular de esa cuenta. `retirar` es un **método**, una función que pertenece a la clase. Se llama con `mi_cuenta.retirar(300)` y Python pasa `mi_cuenta` como `self` automáticamente.",
      },
      {
        type: "term",
        term: "Método",
        definition: "una función definida dentro de una clase, que trabaja con los datos de una instancia. Su primer parámetro es siempre `self`.",
      },
      {
        type: "p",
        text: "El guion bajo en `_saldo` es una convención: «esto es interno». Python no lo prohíbe, pero el equipo entiende que no se toca desde afuera. `@property` permite leer `cuenta.saldo` como si fuera un atributo, aunque por detrás corre un método; como no definimos cómo asignarlo, `cuenta.saldo = 5000` da error.",
      },
      {
        type: "check",
        question: "Escribes `def retirar(monto):` dentro de la clase, sin `self`, y al llamar `cuenta.retirar(100)` aparece `TypeError: takes 1 positional argument but 2 were given`. ¿Por qué dice 2?",
        options: [
          "Porque 100 cuenta como dos argumentos: Python lo separa en el número y su tipo.",
          "Porque Python pasa la instancia como primer argumento; el método debe recibirla en `self`.",
          "Porque los métodos no pueden recibir números sueltos: hay que pasar el monto como texto.",
        ],
        answer: 1,
        explanation: "`cuenta.retirar(100)` equivale a `Cuenta.retirar(cuenta, 100)`: dos argumentos. Por eso todo método normal empieza con `self`.",
      },
      { type: "h2", text: "Métodos especiales: tus clases como tipos nativos" },
      {
        type: "p",
        text: "Los métodos con doble guion bajo, como `__init__` o `__repr__`, se llaman **métodos especiales**. Python los usa por detrás cuando escribes operadores o funciones integradas. Si los defines, tus objetos se comportan como los tipos de Python. `__repr__` decide cómo se ve el objeto al imprimirlo o al depurar: sin él, verías algo como `<Cuenta object at 0x7f...>`.",
      },
      {
        type: "compare",
        caption: "Qué escribe quien usa tu clase y qué método llama Python",
        columns: ["Escribes", "Python llama"],
        rows: [
          { label: "Mostrar", values: ["`print(c)` o `repr(c)`", "`__str__` o `__repr__`"] },
          { label: "Comparar", values: ["`a == b`", "`__eq__`"] },
          { label: "Sumar", values: ["`a + b`", "`__add__`"] },
          { label: "Largo", values: ["`len(c)`", "`__len__`"] },
        ],
      },
      {
        type: "p",
        text: "Otra herramienta útil es `@classmethod`, para crear constructores alternativos: `Cuenta.desde_dict(datos)` recibe la clase como `cls` y devuelve `cls(datos[\"titular\"], datos[\"saldo\"])`. Es muy común para crear objetos a partir de lo que llega en un JSON.",
      },
      {
        type: "try",
        prompt: "Agrega a `Cuenta` un método `depositar(monto)` que rechace montos de cero o negativos con un `ValueError`. ¿Qué pasaría si, en lugar de usar el método, alguien hace `cuenta._saldo += 100`?",
        answer: "`def depositar(self, monto): if monto <= 0: raise ValueError(\"El monto debe ser positivo\")` y después `self._saldo += monto`. Si alguien toca `_saldo` directo, Python lo permite, pero se salta tu validación: por eso el guion bajo es una advertencia para el equipo y las revisiones de código lo vigilan.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de quien viene de otros lenguajes: escribir un `get_saldo()` y un `set_saldo()` para cada atributo. En Python se accede al atributo directamente y, si más adelante necesitas una regla, lo conviertes en `@property` sin cambiar el código de nadie.",
      },
      {
        type: "check",
        question: "Tienes `c1 = Cuenta(\"Ana\", 100)` y `c2 = Cuenta(\"Ana\", 100)`. Sin definir `__eq__`, ¿qué da `c1 == c2`?",
        options: [
          "`True`, porque tienen los mismos datos y Python compara atributo por atributo sin que se lo pidas.",
          "`False`: sin `__eq__`, Python compara si son el mismo objeto, y son dos instancias distintas.",
          "Un error, porque las clases no se pueden comparar con `==` si no definen `__eq__`.",
        ],
        answer: 1,
        explanation: "Por defecto, `==` entre instancias de tu clase se comporta como `is`. Para comparar por contenido tienes que definir `__eq__`… o usar una dataclass, que lo genera por ti, como verás en la próxima lección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Escribir `__init__`, `__repr__` y `__eq__` a mano para cada clase de datos es tedioso y fácil de equivocar. En la próxima lección vas a ver las dataclasses, que lo hacen por ti, y cómo combinar clases sin armar jerarquías imposibles de mantener.",
      },
    ],
    keyTakeaways: [
      "Una clase es un molde; cada instancia tiene sus propios datos.",
      "`__init__` prepara la instancia y `self` es la instancia con la que trabaja cada método.",
      "Usa `_nombre` para lo interno y `@property` en lugar de getters y setters.",
      "Los métodos especiales (`__repr__`, `__eq__`, `__add__`) integran tus clases con el lenguaje.",
    ],
  },
  {
    slug: "python-dataclasses-y-composicion",
    title: "Dataclasses y composición",
    summary: "Modela datos sin código repetitivo con @dataclass, frozen y default_factory, y decide entre herencia y composición para casos reales.",
    skillId: "python",
    level: "intermedio",
    minutes: 8,
    module: "Código profesional",
    objective: "modelar datos con `@dataclass` y decidir entre herencia y composición para un caso concreto.",
    blocks: [
      {
        type: "p",
        text: "Tu clase `Producto` tiene seis atributos. Para que sea útil escribes `__init__` con seis parámetros, seis líneas `self.x = x`, un `__repr__` y un `__eq__`. Mañana agregas un séptimo atributo y te olvidas de sumarlo en `__eq__`: dos productos distintos empiezan a parecer iguales.",
      },
      {
        type: "term",
        term: "Dataclass",
        definition: "una clase marcada con `@dataclass` a la que Python le escribe automáticamente `__init__`, `__repr__` y `__eq__` a partir de los campos que declares.",
      },
      { type: "h2", text: "Clases de datos en pocas líneas" },
      {
        type: "code",
        lang: "python",
        code: `from dataclasses import dataclass, field
from decimal import Decimal

@dataclass(frozen=True)
class Linea:
    producto: str
    cantidad: int
    precio: Decimal

@dataclass
class Pedido:
    cliente: str
    lineas: list[Linea] = field(default_factory=list)   # nunca lineas=[]
    def total(self) -> Decimal:
        return sum((l.precio * l.cantidad for l in self.lineas), Decimal(0))`,
        caption: "Cada campo se declara con su tipo; @dataclass escribe el resto.",
      },
      {
        type: "p",
        text: "Con eso ya puedes hacer `Linea(\"café\", 2, Decimal(\"5400\"))`, imprimirla de forma legible y compararla con `==` por contenido. `frozen=True` la vuelve inmutable: intentar cambiar un campo da error, y por eso también puede usarse como clave de diccionario. `field(default_factory=list)` crea una lista nueva para cada pedido, la misma idea que el `None` por defecto en funciones.",
      },
      {
        type: "list",
        items: [
          "`__post_init__` es un método que corre después del `__init__` generado: ideal para validar, por ejemplo, que la cantidad sea positiva.",
          "`kw_only=True` obliga a crear la instancia nombrando cada campo: más legible cuando hay muchos.",
          "`slots=True` hace que cada instancia ocupe menos memoria e impide agregar atributos inventados por error.",
          "`dataclasses.replace(linea, cantidad=3)` crea una copia con un campo cambiado, útil con objetos `frozen`.",
        ],
      },
      {
        type: "check",
        question: "Escribes `lineas: list[Linea] = []` en una dataclass. ¿Qué pasa?",
        options: [
          "Funciona, y cada pedido tiene su propia lista vacía, porque la dataclass la copia al crear cada instancia.",
          "Python da `ValueError` al definir la clase: no admite valores por defecto mutables y pide `default_factory`.",
          "Funciona, pero todos los pedidos comparten la misma lista sin avisar, igual que en una función.",
        ],
        answer: 1,
        explanation: "Las dataclasses detectan la trampa del valor por defecto mutable y la bloquean con un error. `field(default_factory=list)` crea una lista nueva para cada instancia.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Las dataclasses no validan tipos al ejecutar: `Linea(\"café\", \"dos\", 5)` se crea sin protestar. Para datos que llegan de afuera, como el JSON de una API, valida en `__post_init__` o usa una librería como Pydantic, que valida y convierte usando las mismas anotaciones.",
      },
      { type: "h2", text: "Herencia o composición" },
      {
        type: "term",
        term: "Herencia",
        definition: "crear una clase a partir de otra para reutilizar y especializar su comportamiento: `class CuentaAhorro(Cuenta)`. Expresa una relación «es un».",
      },
      {
        type: "term",
        term: "Composición",
        definition: "armar un objeto que contiene otros y les delega trabajo: un `Pedido` tiene `Linea`s. Expresa una relación «tiene un».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un auto: tiene un motor, unas ruedas y una radio. Si quieres otra radio, la cambias sin rediseñar el auto. Eso es composición. La herencia sería fabricar un «auto con radio nueva» como modelo distinto cada vez que cambias una pieza: funciona con pocas variantes y se vuelve inmanejable con muchas.",
      },
      {
        type: "compare",
        caption: "Cuándo usar cada una",
        columns: ["Herencia", "Composición"],
        rows: [
          { label: "Relación", values: ["«Es un»: una cuenta de ahorro es una cuenta", "«Tiene un»: un pedido tiene líneas"] },
          { label: "Cambiar una pieza", values: ["Obliga a tocar la jerarquía", "Reemplazas el objeto que contiene"] },
          { label: "Riesgo", values: ["Jerarquías profundas, difíciles de cambiar", "Algo más de código para delegar"] },
          { label: "En código de aplicación", values: ["Úsala con moderación", "Suele ser la opción por defecto"] },
        ],
      },
      {
        type: "p",
        text: "Cuando heredas, `super().__init__(...)` llama al constructor de la clase padre. Para definir un contrato que varias clases deben cumplir, puedes usar una clase base abstracta (`abc.ABC` con `@abstractmethod`), que impide crear instancias si falta un método, o un `Protocol`, que verás con los type hints.",
      },
      {
        type: "try",
        prompt: "Tu tienda avisa a los clientes por email y quiere sumar SMS y WhatsApp. Un compañero propone `PedidoConEmail`, `PedidoConSms` y `PedidoConWhatsapp`, heredando de `Pedido`. ¿Qué propondrías tú?",
        answer: "Composición: el `Pedido` (o el servicio que lo procesa) recibe un objeto `notificador` con un método `enviar(destino, mensaje)`. Hay un `NotificadorEmail`, un `NotificadorSms`, etc., y se elige cuál pasar. Sumar un canal nuevo no obliga a tocar `Pedido`, y combinar dos canales no requiere una clase `PedidoConEmailYSms`.",
      },
      {
        type: "check",
        question: "Modelas un `Rango` de fechas (inicio y fin) que se usa como clave en un diccionario de reservas y que nunca debería cambiar una vez creado. ¿Qué eliges?",
        options: [
          "Una dataclass con `frozen=True`: es inmutable y se puede usar como clave.",
          "Una dataclass normal, porque las dataclasses siempre se pueden usar como clave.",
          "Un diccionario con claves `\"inicio\"` y `\"fin\"`.",
        ],
        answer: 0,
        explanation: "Una dataclass `frozen` es inmutable y hashable, así que sirve como clave. Una dataclass normal define `__eq__` sin hash, así que no puede ser clave, y un diccionario tampoco, porque es mutable.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya modelas datos con clases. En la próxima lección vas a ver el otro gran pilar del diseño en Python: las funciones como valores, y cómo los decoradores agregan comportamiento a una función sin tocar su código.",
      },
    ],
    keyTakeaways: [
      "`@dataclass` genera `__init__`, `__repr__` y `__eq__` a partir de los campos declarados.",
      "`frozen=True` hace instancias inmutables; `field(default_factory=list)` evita compartir listas.",
      "Las dataclasses no validan tipos al ejecutar: valida en `__post_init__` o con Pydantic.",
      "Herencia para «es un», composición para «tiene un»; en aplicaciones, prefiere composición.",
    ],
  },
];

export default lessons;
