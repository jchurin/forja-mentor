import type { Lesson } from "../../types";

/** Flask (formato guiado): lecciones 1–8. Ver docs/curriculum/flask.md */
const lessons: Lesson[] = [
  {
    slug: "flask-que-es-flask",
    title: "Qué es Flask y tu primera app",
    summary: "Entiende qué problema resuelve Flask, instálalo y levanta tu primera app web en Python con una ruta que responde texto y JSON.",
    skillId: "flask",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué resuelve Flask y levantar una app con una ruta en modo de desarrollo.",
    blocks: [
      {
        type: "p",
        text: "Escribiste en Python un programa que calcula el precio de envío de una tienda online. Funciona en tu terminal, pero ahora quieres que lo use la web de la tienda: el navegador pide «¿cuánto cuesta enviar a Córdoba?» y tu programa responde. Para eso tu código tiene que entender pedidos web y contestarlos.",
      },
      {
        type: "p",
        text: "Hacerlo a mano implica leer el texto crudo que manda el navegador, adivinar qué dirección pidió y armar una respuesta con el formato exacto que espera. Es mucho trabajo repetitivo que no tiene nada que ver con calcular envíos.",
      },
      {
        type: "term",
        term: "Framework web",
        definition: "un conjunto de herramientas ya armadas que se encarga de recibir pedidos web y enviar respuestas, para que tú escribas solo la lógica de tu app.",
      },
      { type: "h2", text: "Flask: un framework pequeño a propósito" },
      {
        type: "p",
        text: "**Flask** es uno de los frameworks web más usados de Python. Se lo llama «microframework» porque su núcleo es mínimo: recibir pedidos, decidir qué función los atiende, responder y generar HTML con plantillas. Lo demás, como base de datos o login, lo agregas con **extensiones** que eliges tú.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cocina de alquiler para emprendedores. Te dan horno, fogones y refrigerador; los ingredientes y las recetas los traes tú. Flask es esa cocina: lo básico ya funciona, y tú decides qué más sumar. Otros frameworks, como Django, se parecen más a un restaurante completo con menú incluido.",
      },
      {
        type: "check",
        question: "Tu equipo necesita una API pequeña que solo responda tres consultas en JSON. ¿Por qué Flask es una buena opción?",
        options: [
          "Porque Flask solo sirve para proyectos pequeños y no se puede usar en apps grandes.",
          "Porque su núcleo mínimo te deja empezar rápido y agregar solo las piezas que necesites.",
          "Porque Flask incluye base de datos, login y panel de administración desde el inicio.",
        ],
        answer: 1,
        explanation: "«Micro» se refiere al núcleo, no al tamaño del proyecto: hay apps Flask enormes. La ventaja es que no cargas con piezas que no usas. Flask no trae base de datos ni login: se agregan con extensiones.",
      },
      { type: "h2", text: "Tu primera app" },
      {
        type: "p",
        text: "En una carpeta nueva ejecuta `uv init envios` y luego `uv add flask` (si usas `pip`, crea un entorno virtual e instala `flask`). Después crea este archivo:",
      },
      {
        type: "code",
        lang: "python",
        code: `# app.py
from flask import Flask

app = Flask(__name__)  # crea la aplicación

@app.get("/")
def inicio():
    return "Hola desde Flask"

@app.get("/envio")
def envio():
    return {"destino": "Córdoba", "precio": 3500}  # un dict se responde como JSON`,
        caption: "Una aplicación y dos rutas: una responde texto y otra JSON.",
      },
      {
        type: "p",
        text: "Línea por línea: `Flask(__name__)` crea tu aplicación; `__name__` le dice dónde está tu archivo para encontrar después las plantillas. `@app.get(\"/\")` es un **decorador**: le avisa a Flask que, cuando alguien pida `GET /`, ejecute la función de abajo. Lo que la función devuelve es la respuesta.",
      },
      {
        type: "term",
        term: "Función de vista",
        definition: "la función de Python que atiende una dirección de tu app y devuelve lo que verá quien la pidió. En Flask se la llama simplemente «vista».",
      },
      {
        type: "p",
        text: "Arranca la app con `uv run flask --app app run --debug` y abre `http://127.0.0.1:5000/envio` en el navegador. Verás el JSON. Con `--debug`, Flask recarga la app cada vez que guardas un cambio y muestra los errores con detalle.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico y peligroso: dejar `--debug` encendido en un servidor público. La página de errores del modo debug permite ejecutar código Python en tu servidor desde el navegador. Además, `flask run` es un servidor de desarrollo: en producción vas a usar Gunicorn, como verás al final de la ruta.",
      },
      {
        type: "try",
        prompt: "Agrega una ruta `GET /salud` que responda `{\"estado\": \"ok\"}`. ¿Qué tienes que escribir y qué ves al abrirla?",
        answer: "Una función con el decorador `@app.get(\"/salud\")` que devuelva `{\"estado\": \"ok\"}`. Al guardar, el modo debug recarga la app sola y, al abrir `/salud`, el navegador muestra el JSON. Esa ruta es la que después usan los servidores para saber si tu app está viva.",
      },
      {
        type: "check",
        question: "Abres `http://127.0.0.1:5000/precios` y ves «Not Found». Tu archivo solo tiene las rutas `/` y `/envio`. ¿Qué pasó?",
        options: [
          "Flask no arrancó bien: hay que reiniciar el servidor para que lea las rutas nuevas.",
          "Ninguna vista atiende `/precios`, así que Flask responde 404 automáticamente.",
          "Falta instalar una extensión de Flask para poder crear rutas que no sean `/`.",
        ],
        answer: 1,
        explanation: "Flask solo conoce las direcciones que registraste con un decorador. Si nadie atiende la dirección pedida, responde 404 «Not Found» sin que tengas que escribir nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una app que responde. En la próxima lección vas a ver cómo se eligen las rutas según la dirección y el tipo de pedido, y por qué Flask a veces responde 405 en lugar de 404.",
      },
    ],
    keyTakeaways: [
      "Flask es un framework web de Python con un núcleo mínimo; lo demás se suma con extensiones.",
      "Un decorador como `@app.get(\"/ruta\")` asocia una dirección con una función de vista.",
      "Una vista que devuelve un `dict` responde JSON; si devuelve un `str`, responde texto o HTML.",
      "`flask run --debug` es solo para desarrollo: nunca en un servidor público.",
    ],
  },
  {
    slug: "flask-rutas-y-metodos",
    title: "Rutas y métodos HTTP",
    summary: "Asocia direcciones y métodos HTTP a funciones de vista en Flask y aprende cuándo responde 404, cuándo 405 y qué pasa con la barra final.",
    skillId: "flask",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "asociar URLs y métodos a funciones de vista y predecir cuándo Flask responde 404 o 405.",
    blocks: [
      {
        type: "p",
        text: "La tienda ahora necesita dos cosas sobre los productos: mostrar la lista y agregar uno nuevo. Las dos usan la misma dirección, `/productos`. ¿Cómo sabe tu app si el navegador quiere ver o quiere crear?",
      },
      {
        type: "term",
        term: "Método HTTP",
        definition: "la palabra que acompaña a cada pedido web e indica la intención: `GET` para leer, `POST` para crear, `PUT` o `PATCH` para modificar y `DELETE` para borrar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la ventanilla de un banco. La ventanilla es la dirección (`/productos`) y el método es el trámite que pides: consultar saldo o depositar. La misma ventanilla atiende trámites distintos, y algunos trámites no se hacen en ciertas ventanillas.",
      },
      { type: "h2", text: "Una vista por método" },
      {
        type: "p",
        text: "Flask tiene atajos para cada método: `@app.get`, `@app.post`, `@app.put`, `@app.patch` y `@app.delete`. Puedes registrar varias vistas para la misma dirección, una por método:",
      },
      {
        type: "code",
        lang: "python",
        code: `from flask import Flask

app = Flask(__name__)
productos = [{"id": 1, "nombre": "Yerba 1 kg"}]

@app.get("/productos")
def listar_productos():
    return productos           # una lista también se responde como JSON

@app.post("/productos")
def crear_producto():
    nuevo = {"id": len(productos) + 1, "nombre": "Producto nuevo"}
    productos.append(nuevo)
    return nuevo, 201          # 201 significa «creado»`,
        caption: "Misma dirección, dos métodos, dos vistas distintas.",
      },
      {
        type: "p",
        text: "Cuando llega un pedido, Flask mira primero la dirección y después el método. Si la dirección existe pero el método no, responde **405 Method Not Allowed**. Si la dirección no existe, responde **404 Not Found**. Esa diferencia te ayuda a depurar: un 405 te dice que la dirección está bien escrita.",
      },
      {
        type: "diagram",
        caption: "Cómo decide Flask qué vista atiende un pedido: primero la dirección, después el método.",
        layout: "flow",
        nodes: [
          { label: "Llega el pedido", sub: "POST /productos" },
          { label: "¿Existe la dirección?", sub: "si no: 404" },
          { label: "¿Acepta ese método?", sub: "si no: 405" },
          { label: "Ejecuta la vista", sub: "crear_producto()", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Tu app solo tiene `@app.get(\"/productos\")`. Un compañero envía `DELETE /productos`. ¿Qué responde Flask?",
        options: [
          "404, porque no hay una vista para borrar.",
          "405, porque la dirección existe pero no acepta `DELETE`.",
          "200, porque ejecuta la vista `GET` por defecto.",
        ],
        answer: 1,
        explanation: "La dirección `/productos` existe, así que no es un 404. Lo que falta es una vista para ese método: Flask responde 405 e incluye la cabecera `Allow` con los métodos aceptados.",
      },
      { type: "h2", text: "Varias formas de escribir lo mismo" },
      {
        type: "p",
        text: "En código más antiguo vas a ver `@app.route(\"/contacto\", methods=[\"GET\", \"POST\"])`: una sola vista para dos métodos, que pregunta adentro con `request.method` cuál llegó. Funciona igual, pero separar una vista por método suele leerse mejor.",
      },
      {
        type: "compare",
        caption: "Dos estilos para registrar rutas",
        columns: ["`@app.get` / `@app.post`", "`@app.route(..., methods=[...])`"],
        rows: [
          { label: "Vistas", values: ["Una por método", "Una para varios métodos"] },
          { label: "Dentro de la vista", values: ["Sin `if` por método", "`if request.method == \"POST\"`"] },
          { label: "Dónde lo verás", values: ["Código nuevo", "Tutoriales y proyectos antiguos"] },
        ],
      },
      { type: "h2", text: "La barra final importa" },
      {
        type: "p",
        text: "Flask trata distinto `/tienda` y `/tienda/`. Si registras la ruta **con** barra final y alguien pide sin barra, Flask lo redirige a la versión con barra. Si la registras **sin** barra y alguien pide con barra, responde 404. Elige un estilo y úsalo en toda la app.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: dos vistas con el mismo nombre de función. Flask usa el nombre de la función para identificar cada ruta, así que al arrancar lanza un error como «View function mapping is overwriting an existing endpoint». Dale a cada vista un nombre propio.",
      },
      {
        type: "try",
        prompt: "Diseña las rutas para un carrito de compras: ver el carrito, agregar un producto y vaciarlo. ¿Qué método y qué dirección usarías para cada una?",
        answer: "Una opción razonable: `GET /carrito` para verlo, `POST /carrito/items` para agregar un producto y `DELETE /carrito` para vaciarlo. Lo importante es que el método exprese la intención: leer no debería cambiar nada.",
      },
      {
        type: "check",
        question: "Registraste `@app.get(\"/ofertas\")`. ¿Qué pasa si alguien abre `/ofertas/`, con barra final?",
        options: [
          "Flask lo redirige a `/ofertas`, porque siempre normaliza la barra final de las direcciones.",
          "Flask responde 404, porque la ruta fue registrada sin barra final.",
          "Flask responde 405, porque `/ofertas/` existe pero con otro método.",
        ],
        answer: 1,
        explanation: "Solo las rutas registradas con barra final redirigen al pedirlas sin ella. Al revés no: `/ofertas/` no coincide con `/ofertas` y el resultado es 404.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora las direcciones son fijas. Pero una tienda tiene miles de productos y no vas a escribir una ruta para cada uno. En la próxima lección vas a capturar partes de la dirección, como el número de producto, con conversores.",
      },
    ],
    keyTakeaways: [
      "El método HTTP expresa la intención del pedido: leer, crear, modificar o borrar.",
      "Puedes registrar una vista distinta por método para la misma dirección.",
      "Dirección inexistente: 404. Dirección existente con método no aceptado: 405.",
      "`/tienda` y `/tienda/` no son lo mismo: elige un estilo y sé consistente.",
    ],
  },
  {
    slug: "flask-parametros-y-conversores",
    title: "Parámetros en la URL y conversores",
    summary: "Captura partes de la URL en Flask con conversores como int, path y uuid, y responde 404 con abort cuando el recurso pedido no existe.",
    skillId: "flask",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "capturar partes de la URL con conversores como `int` y `path` y responder 404 cuando el recurso no existe.",
    blocks: [
      {
        type: "p",
        text: "Cada producto de la tienda tiene su página: `/productos/1`, `/productos/2`, `/productos/350`. Escribir una ruta por producto es imposible. Necesitas una sola ruta que diga «aquí va un número» y que le pase ese número a tu vista.",
      },
      {
        type: "term",
        term: "Variable de ruta",
        definition: "una parte de la dirección escrita entre `< >` que Flask captura y le pasa a tu vista como argumento, por ejemplo el `7` de `/productos/7`.",
      },
      {
        type: "term",
        term: "Conversor",
        definition: "la indicación de qué tipo de valor acepta una variable de ruta, como `int` para enteros. Flask valida y convierte el valor antes de llamar a tu vista.",
      },
      { type: "h2", text: "Capturar y convertir" },
      {
        type: "code",
        lang: "python",
        code: `from flask import Flask, abort

app = Flask(__name__)
PRODUCTOS = {1: "Yerba 1 kg", 2: "Dulce de leche"}

@app.get("/productos/<int:producto_id>")
def ver_producto(producto_id: int):     # ya llega como int
    nombre = PRODUCTOS.get(producto_id)
    if nombre is None:
        abort(404)                      # corta aquí y responde 404
    return {"id": producto_id, "nombre": nombre}`,
        caption: "`<int:producto_id>` captura un entero y lo pasa como argumento con ese nombre.",
      },
      {
        type: "p",
        text: "El nombre entre `< >` tiene que coincidir con el parámetro de la función. Con `int`, si alguien pide `/productos/abc`, Flask responde 404 **sin llamar a tu vista**: la dirección no encaja con la regla. Y si el número es válido pero no existe ese producto, eres tú quien decide responder 404 con `abort(404)`.",
      },
      {
        type: "check",
        question: "Tienes la ruta `/productos/<int:producto_id>`. ¿Qué pasa cuando alguien pide `/productos/abc`?",
        options: [
          "La vista recibe `\"abc\"` como texto y falla al buscarlo en el diccionario de productos.",
          "Flask responde 404 sin ejecutar la vista, porque `abc` no es un entero.",
          "Flask convierte `abc` en `0` y busca el producto 0.",
        ],
        answer: 1,
        explanation: "El conversor `int` forma parte de la regla: si el segmento no son dígitos, la dirección no coincide con ninguna ruta y Flask responde 404 antes de llegar a tu código.",
      },
      { type: "h2", text: "Los conversores disponibles" },
      {
        type: "compare",
        caption: "Conversores de Flask y qué aceptan",
        columns: ["Acepta", "Ejemplo"],
        rows: [
          { label: "`string` (por defecto)", values: ["Cualquier texto sin `/`", "`/usuarios/<nombre>` → `ana`"] },
          { label: "`int`", values: ["Enteros positivos", "`/pedidos/<int:id>` → `42`"] },
          { label: "`float`", values: ["Números con decimales", "`/peso/<float:kg>` → `1.5`"] },
          { label: "`path`", values: ["Texto que puede incluir `/`", "`/docs/<path:ruta>` → `guia/intro`"] },
          { label: "`uuid`", values: ["Identificadores UUID", "`/facturas/<uuid:id>`"] },
        ],
      },
      {
        type: "p",
        text: "Si no indicas conversor, se usa `string`, que acepta cualquier texto menos la barra. Por eso `/docs/<ruta>` no atiende `/docs/guia/intro`: para capturar varias partes con barras necesitas `path`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un conversor es como el campo de un formulario en papel que dice «solo números». Quien recibe el formulario no lo procesa si en ese casillero escribiste letras. Flask hace lo mismo: rechaza la dirección antes de pasarla a tu vista.",
      },
      {
        type: "try",
        prompt: "Escribe la regla de una ruta para ver los archivos de ayuda de la tienda, como `/ayuda/envios/internacionales`, y otra para ver un pedido por su número.",
        answer: "Para la ayuda: `@app.get(\"/ayuda/<path:tema>\")`, porque el tema tiene barras. Para el pedido: `@app.get(\"/pedidos/<int:pedido_id>\")`, así un texto como `/pedidos/hola` da 404 automáticamente.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Que una variable sea `int` no significa que el usuario pueda verla. Si `/pedidos/42` es de otra persona, tu vista igual debe comprobar que el pedido pertenece al usuario actual. El conversor valida el formato, no los permisos.",
      },
      {
        type: "check",
        question: "Quieres una ruta para `/categorias/limpieza/hogar`, donde «limpieza/hogar» es la categoría completa. ¿Qué regla funciona?",
        options: [
          "`/categorias/<categoria>`",
          "`/categorias/<path:categoria>`",
          "`/categorias/<int:categoria>`",
        ],
        answer: 1,
        explanation: "`string`, el conversor por defecto, se detiene en la primera barra, así que `<categoria>` no coincide con «limpieza/hogar». `path` acepta barras. `int` solo acepta dígitos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La dirección es solo una parte del pedido. También pueden llegar filtros como `?orden=precio`, formularios o JSON. En la próxima lección vas a leer todo eso con el objeto `request`. Para practicar cómo encaja cada regla, prueba el ejercicio de un enrutador con conversores.",
      },
    ],
    keyTakeaways: [
      "Las variables de ruta `<nombre>` capturan partes de la dirección y llegan como argumentos.",
      "Un conversor como `int` valida y convierte: si no encaja, Flask responde 404 sin llamar a la vista.",
      "Usa `path` cuando el valor puede tener barras.",
      "`abort(404)` corta la vista cuando el recurso no existe; los permisos se comprueban aparte.",
    ],
    practice: ["flask-enrutador-con-conversores"],
  },
  {
    slug: "flask-leer-la-peticion",
    title: "Leer la petición: request",
    summary: "Lee query strings, formularios, JSON, cabeceras y archivos con el objeto request de Flask sin que un dato faltante tumbe tu vista.",
    skillId: "flask",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer query strings, formularios, JSON y cabeceras de una petición sin que un dato faltante tumbe tu vista.",
    blocks: [
      {
        type: "p",
        text: "En el buscador de la tienda alguien escribe «yerba» y elige ordenar por precio. La app móvil, en cambio, manda los datos de un pedido nuevo en JSON. Tu vista necesita leer esos datos, que no vienen en la dirección sino en otras partes del pedido.",
      },
      {
        type: "term",
        term: "Query string",
        definition: "la parte de la dirección que va después del `?`, con pares `clave=valor` separados por `&`, como `?q=yerba&orden=precio`. Se usa para filtros y opciones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un pedido web como un sobre. La dirección escrita afuera es la URL; las notas al pie, la query string; el contenido de adentro, el cuerpo (un formulario o JSON); y los sellos del correo, las cabeceras. El objeto `request` te deja mirar cada parte.",
      },
      { type: "h2", text: "Las partes de la petición" },
      {
        type: "list",
        items: [
          "`request.args`: la query string. `request.args.get(\"q\", \"\")` devuelve el valor o el texto por defecto.",
          "`request.form`: los campos de un formulario HTML enviado por `POST`.",
          "`request.get_json()`: el cuerpo en JSON, convertido a diccionarios y listas de Python.",
          "`request.headers` y `request.files`: las cabeceras y los archivos subidos.",
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `from flask import Flask, request

app = Flask(__name__)

@app.get("/buscar")
def buscar():
    texto = request.args.get("q", "").strip()
    pagina = request.args.get("pagina", 1, type=int)  # si no es número: 1
    return {"buscaste": texto, "pagina": pagina}

@app.post("/pedidos")
def crear_pedido():
    datos = request.get_json(silent=True)   # None si no es JSON válido
    if not isinstance(datos, dict):
        return {"error": "se esperaba un objeto JSON"}, 400
    return {"recibido": datos}, 201`,
        caption: "Lee siempre con valores por defecto: el cliente puede no enviar lo que esperas.",
      },
      {
        type: "p",
        text: "Fíjate en `type=int`: si alguien escribe `?pagina=dos`, en lugar de fallar usa el valor por defecto. Y `get_json(silent=True)` devuelve `None` si el cuerpo no es JSON, en vez de cortar la petición con un error. Así decides tú qué responder.",
      },
      {
        type: "check",
        question: "Tu vista hace `request.args[\"orden\"]` y alguien abre `/buscar?q=yerba`, sin `orden`. ¿Qué pasa?",
        options: [
          "`orden` vale `None` y la vista sigue con el orden que traiga la base.",
          "Flask responde un error 400 porque falta una clave obligatoria.",
          "Flask elige un orden por defecto según la vista.",
        ],
        answer: 1,
        explanation: "Leer con corchetes una clave que no existe lanza un error que Flask convierte en 400 Bad Request. Si el dato es opcional, usa `.get(\"orden\", \"relevancia\")` con un valor por defecto.",
      },
      { type: "h2", text: "Formularios y archivos" },
      {
        type: "p",
        text: "Un formulario HTML con `method=\"post\"` llega en `request.form`. Si incluye un campo de archivo, el archivo llega en `request.files`. El nombre que trae ese archivo lo eligió el usuario, y nunca debes usarlo tal cual para guardarlo.",
      },
      {
        type: "code",
        lang: "python",
        code: `from werkzeug.utils import secure_filename

@app.post("/comprobantes")
def subir_comprobante():
    archivo = request.files.get("archivo")
    if archivo is None or not archivo.filename:
        return {"error": "falta el archivo"}, 400
    nombre = secure_filename(archivo.filename)  # "../../etc/x" -> "etc_x"
    archivo.save(f"/srv/comprobantes/{nombre}")
    return {"guardado": nombre}, 201`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un nombre como `../../config.py` haría que el archivo se guarde fuera de la carpeta prevista. `secure_filename` quita esas partes peligrosas. Además, limita el tamaño de las subidas con la configuración `MAX_CONTENT_LENGTH` y revisa la extensión del archivo.",
      },
      { type: "h2", text: "¿Por qué request parece global?" },
      {
        type: "p",
        text: "Importas `request` una sola vez, pero tu app atiende a muchas personas a la vez. El truco es que `request` es un **proxy**: un intermediario que siempre apunta a la petición que se está atendiendo en ese momento. Por eso solo funciona dentro de una vista; fuera de una petición, Flask lanza «Working outside of request context».",
      },
      {
        type: "try",
        prompt: "La app móvil envía `{\"producto_id\": 5, \"cantidad\": 2}` a `POST /carrito`. Escribe mentalmente las líneas para leer la cantidad con un valor por defecto de 1.",
        answer: "Primero `datos = request.get_json(silent=True) or {}` y luego `cantidad = datos.get(\"cantidad\", 1)`. Más adelante vas a validar además que sea un entero positivo, porque el cliente podría mandar `\"dos\"` o `-3`.",
      },
      {
        type: "check",
        question: "Un formulario HTML de contacto se envía por `POST`. ¿Dónde encuentras el campo `email`?",
        options: ["`request.args`", "`request.form`", "`request.get_json()`"],
        answer: 1,
        explanation: "Los formularios HTML viajan en el cuerpo con formato de formulario, y Flask los pone en `request.form`. `request.args` es la query string, y `get_json()` solo sirve si el cuerpo es JSON.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer lo que llega. Falta lo otro: responder bien. En la próxima lección vas a elegir códigos de estado, fijar cabeceras y redirigir con `url_for` sin escribir direcciones a mano.",
      },
    ],
    keyTakeaways: [
      "`request.args` es la query string, `request.form` el formulario y `request.get_json()` el JSON.",
      "Lee con `.get()` y valores por defecto; `type=int` convierte sin romper la vista.",
      "Nunca guardes un archivo con el nombre que mandó el usuario: usa `secure_filename`.",
      "`request` apunta siempre a la petición actual y solo existe mientras se atiende una.",
    ],
  },
  {
    slug: "flask-respuestas-y-redirecciones",
    title: "Responder bien: códigos, JSON y url_for",
    summary: "Devuelve el código de estado correcto en Flask, fija cabeceras y cookies, y redirige con url_for sin escribir URLs a mano.",
    skillId: "flask",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "devolver el código de estado correcto, fijar cabeceras y redirigir con `url_for` sin escribir URLs a mano.",
    blocks: [
      {
        type: "p",
        text: "La app móvil de la tienda crea un pedido y tu API responde siempre con código 200, incluso cuando faltan datos. La app no distingue el éxito del error y muestra «¡Pedido creado!» a quien no compró nada. Responder bien no es solo mandar datos: es mandar la señal correcta.",
      },
      {
        type: "term",
        term: "Código de estado",
        definition: "un número de tres cifras que acompaña cada respuesta e indica cómo salió el pedido: los 2xx son éxito, los 4xx errores del cliente y los 5xx errores del servidor.",
      },
      { type: "h2", text: "Qué puede devolver una vista" },
      {
        type: "list",
        items: [
          "Un `str`: se envía como HTML con código 200.",
          "Un `dict` o una `list`: se convierte a JSON.",
          "Una tupla `(cuerpo, código)` o `(cuerpo, código, cabeceras)`: fija el código y las cabeceras.",
          "Un objeto respuesta, como el que crean `redirect` o `make_response`: se envía tal cual.",
        ],
      },
      {
        type: "compare",
        caption: "Los códigos que más vas a usar",
        columns: ["Significa", "Cuándo"],
        rows: [
          { label: "200", values: ["Todo bien", "Leer datos con éxito"] },
          { label: "201", values: ["Creado", "Después de un `POST` que crea algo"] },
          { label: "204", values: ["Sin contenido", "Borrar con éxito, sin nada que devolver"] },
          { label: "400 / 422", values: ["Datos mal enviados", "Falta un campo o tiene un formato inválido"] },
          { label: "401 / 403", values: ["Sin identificarse / sin permiso", "No inició sesión / no puede hacer eso"] },
          { label: "404", values: ["No existe", "El recurso pedido no está"] },
        ],
      },
      {
        type: "check",
        question: "Un cliente pide borrar el producto 8 y se borra bien. ¿Qué respuesta es la más adecuada?",
        options: [
          "`return {\"ok\": True}, 201`",
          "`return \"\", 204`",
          "`return \"\", 404`",
        ],
        answer: 1,
        explanation: "201 es para cuando se crea algo, y 404 diría que no existe. Un borrado exitoso sin nada que devolver es justo el caso de 204 «sin contenido».",
      },
      { type: "h2", text: "url_for: nunca escribas direcciones a mano" },
      {
        type: "p",
        text: "Si escribes `\"/productos/7\"` en diez lugares y un día cambias la ruta a `/catalogo/7`, tienes diez enlaces rotos. `url_for` construye la dirección a partir del nombre de la vista. Ese nombre se llama **endpoint**, y por defecto es el nombre de la función.",
      },
      {
        type: "term",
        term: "Endpoint",
        definition: "el nombre interno con el que Flask identifica cada ruta. Por defecto coincide con el nombre de la función de vista, por ejemplo `ver_producto`.",
      },
      {
        type: "code",
        lang: "python",
        code: `from flask import Flask, redirect, url_for

app = Flask(__name__)

@app.get("/productos/<int:producto_id>")
def ver_producto(producto_id: int):
    return {"id": producto_id}

@app.post("/productos")
def crear_producto():
    nuevo_id = 7  # aquí lo guardarías en la base de datos
    ubicacion = url_for("ver_producto", producto_id=nuevo_id)  # "/productos/7"
    return {"id": nuevo_id}, 201, {"Location": ubicacion}

@app.get("/viejo-catalogo")
def viejo_catalogo():
    return redirect(url_for("ver_producto", producto_id=1))  # código 302`,
        caption: "`url_for` recibe el endpoint y los valores de las variables de ruta.",
      },
      {
        type: "p",
        text: "Al crear, la cabecera `Location` le dice al cliente dónde está lo nuevo. `redirect` responde con un código 302 que le pide al navegador ir a otra dirección. Si a `url_for` le pasas valores que no son variables de la ruta, como `orden=\"precio\"`, los agrega como query string.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`url_for` es como buscar a alguien en la agenda por su nombre en lugar de recordar su número. Si la persona cambia de número, actualizas la agenda una vez y todas tus llamadas siguen funcionando.",
      },
      {
        type: "try",
        prompt: "¿Qué dirección genera `url_for(\"ver_producto\", producto_id=3, color=\"rojo\")` con la ruta de arriba?",
        answer: "Genera `/productos/3?color=rojo`. `producto_id` rellena la variable de la ruta, y `color`, que no es parte de la regla, se agrega como query string.",
      },
      { type: "h2", text: "Cabeceras y cookies con make_response" },
      {
        type: "p",
        text: "Cuando necesitas modificar la respuesta antes de enviarla, por ejemplo para guardar una cookie con el tema claro u oscuro, `make_response` te da el objeto respuesta. Con `resp.set_cookie(\"tema\", \"oscuro\", samesite=\"Lax\")` lo guardas en el navegador y después devuelves `resp`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: devolver 200 con `{\"error\": \"...\"}` en el cuerpo. Muchos clientes, monitores y librerías solo miran el código para saber si algo falló. Si es un error, el código tiene que decirlo.",
      },
      {
        type: "check",
        question: "Cambias la ruta `/productos/<int:producto_id>` por `/catalogo/<int:producto_id>`, pero la función sigue llamándose `ver_producto`. ¿Qué pasa con los enlaces hechos con `url_for(\"ver_producto\", ...)`?",
        options: [
          "Se rompen todos y hay que cambiarlos uno por uno.",
          "Siguen funcionando y ahora generan `/catalogo/...`.",
          "Flask lanza un error porque el endpoint cambió.",
        ],
        answer: 1,
        explanation: "`url_for` busca la regla por el endpoint, no por la dirección. Como el endpoint sigue siendo `ver_producto`, todos los enlaces se actualizan solos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora respondiste texto y JSON. Las páginas web de verdad necesitan HTML con datos adentro. En el próximo módulo vas a generarlas con plantillas Jinja2.",
      },
    ],
    keyTakeaways: [
      "Una vista puede devolver texto, un `dict`, una tupla con código y cabeceras, o una respuesta.",
      "El código de estado es la señal principal: 201 al crear, 204 al borrar, 4xx ante errores del cliente.",
      "`url_for(\"endpoint\", ...)` construye direcciones a partir del nombre de la vista.",
      "`redirect` manda al navegador a otra dirección; `make_response` permite fijar cookies y cabeceras.",
    ],
  },
  {
    slug: "flask-plantillas-jinja2",
    title: "Plantillas Jinja2 y herencia",
    summary: "Genera páginas HTML con render_template y Jinja2: variables, condicionales, bucles y herencia con extends y block para no repetir el esqueleto.",
    skillId: "flask",
    level: "principiante",
    minutes: 8,
    module: "Páginas HTML con Jinja2",
    objective: "renderizar HTML con `render_template`, recorrer listas y reutilizar un esqueleto con `extends` y `block`.",
    blocks: [
      {
        type: "p",
        text: "La tienda quiere una página de catálogo que muestre cada producto con su precio. Podrías armar el HTML pegando textos en Python, pero con veinte etiquetas y un bucle se vuelve ilegible, y un diseñador no podría tocarlo sin romper tu código.",
      },
      {
        type: "term",
        term: "Plantilla",
        definition: "un archivo HTML con huecos marcados donde van los datos. El programa rellena esos huecos y obtiene la página final para cada visita.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una carta modelo de un banco: «Estimado {{ nombre }}, su saldo es {{ saldo }}». La carta es siempre la misma y solo cambian los huecos. Flask usa **Jinja2**, un motor de plantillas, para rellenar esos huecos con tus datos.",
      },
      { type: "h2", text: "Tu primera plantilla" },
      {
        type: "p",
        text: "Flask busca las plantillas en una carpeta llamada `templates`, al lado de tu app. Desde la vista llamas a `render_template` con el nombre del archivo y los datos que quieres usar adentro:",
      },
      {
        type: "code",
        lang: "python",
        code: `from flask import Flask, render_template

app = Flask(__name__)

@app.get("/catalogo")
def catalogo():
    productos = [
        {"nombre": "Yerba 1 kg", "precio": 4500},
        {"nombre": "Dulce de leche", "precio": 2800},
    ]
    return render_template("catalogo.html", productos=productos)`,
      },
      {
        type: "code",
        lang: "html",
        code: `{# templates/catalogo.html #}
<h1>Catálogo</h1>
{% for p in productos %}
  <p>{{ p.nombre }}: $ {{ p.precio }}</p>
{% else %}
  <p>No hay productos todavía.</p>
{% endfor %}`,
        caption: "`{{ }}` imprime un valor; `{% %}` controla el flujo; `{# #}` es un comentario.",
      },
      {
        type: "p",
        text: "Jinja2 tiene dos marcas principales. `{{ expresión }}` imprime un valor, y `{% instrucción %}` controla el flujo con `if`, `for` y otras. El `{% else %}` dentro de un `for` se muestra cuando la lista está vacía. Con `p.nombre` lees la clave de un diccionario o el atributo de un objeto.",
      },
      {
        type: "check",
        question: "En la plantilla escribes `{% p.nombre %}` en lugar de `{{ p.nombre }}`. ¿Qué pasa?",
        options: [
          "Se imprime el nombre igual: `{% %}` y `{{ }}` son equivalentes y Jinja2 acepta cualquiera de los dos.",
          "Jinja2 da un error, porque `{% %}` espera una instrucción como `for` o `if`, no un valor para imprimir.",
          "Se imprime el texto `p.nombre` literal, porque Jinja2 no reconoce la etiqueta y la deja como está.",
        ],
        answer: 1,
        explanation: "`{{ }}` es para imprimir y `{% %}` para instrucciones. Mezclarlos es un error muy común al empezar, y Jinja2 lo señala con un error de sintaxis.",
      },
      { type: "h2", text: "Herencia: el esqueleto se escribe una vez" },
      {
        type: "p",
        text: "Todas las páginas comparten la cabecera, el menú y el pie. Copiarlos en cada plantilla es una invitación a que queden distintos. La solución es la **herencia**: una plantilla base define el esqueleto con huecos con nombre, y cada página rellena solo sus huecos.",
      },
      {
        type: "term",
        term: "Bloque",
        definition: "un hueco con nombre en una plantilla base, marcado con `{% block nombre %}`, que cada plantilla hija puede rellenar con su propio contenido.",
      },
      {
        type: "code",
        lang: "html",
        code: `{# templates/base.html #}
<!doctype html>
<html lang="es">
<head>
  <title>{% block titulo %}Mi tienda{% endblock %}</title>
  <link rel="stylesheet" href="{{ url_for('static', filename='app.css') }}">
</head>
<body>{% block contenido %}{% endblock %}</body>
</html>

{# templates/catalogo.html #}
{% extends "base.html" %}
{% block titulo %}Catálogo{% endblock %}
{% block contenido %}<h1>Catálogo</h1>{% endblock %}`,
        caption: "La hija declara de quién hereda y rellena solo los bloques que le importan.",
      },
      {
        type: "diagram",
        caption: "La plantilla base pone el esqueleto; cada página hija rellena sus bloques.",
        layout: "nested",
        root: {
          label: "base.html",
          sub: "cabecera, CSS y pie comunes",
          children: [
            { label: "block titulo", sub: "catalogo.html: «Catálogo»", highlight: true },
            { label: "block contenido", sub: "catalogo.html: la lista", highlight: true },
          ],
        },
      },
      {
        type: "check",
        question: "Tu `base.html` tiene `{% block contenido %}{% endblock %}`, pero `ofertas.html` hereda de ella y no define ese bloque. ¿Qué se ve en la zona de contenido?",
        options: [
          "Un error de plantilla: toda hija debe rellenar todos los bloques que define la base.",
          "Lo que la base tenga dentro del bloque; en este caso, nada.",
          "El contenido de la última página visitada.",
        ],
        answer: 1,
        explanation: "Rellenar un bloque es opcional. Si la hija no lo define, se usa el contenido por defecto de la base, como pasa con «Mi tienda» en el bloque `titulo`. Aquí la base lo dejó vacío.",
      },
      {
        type: "p",
        text: "Los archivos estáticos, como CSS, imágenes o JavaScript, van en la carpeta `static`. Flask los sirve en `/static/...` y `url_for('static', filename='app.css')` genera la dirección correcta. Dentro de las plantillas ya tienes disponibles `url_for`, `request` y `session` sin pasarlos.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Deja la lógica fuera de las plantillas. Si te encuentras calculando impuestos o haciendo consultas dentro de un `{% %}`, muévelo a la vista y pasa el resultado listo. Las plantillas solo presentan.",
      },
      {
        type: "try",
        prompt: "Quieres una página «Mis pedidos» que use el esqueleto común. ¿Qué escribes en la primera línea de `pedidos.html` y qué bloques rellenas?",
        answer: "La primera línea es `{% extends \"base.html\" %}`. Luego rellenas `{% block titulo %}Mis pedidos{% endblock %}` y `{% block contenido %}...{% endblock %}` con la lista de pedidos. La cabecera y el CSS llegan solos desde la base.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Imprimir datos del usuario en HTML tiene un riesgo enorme: ¿qué pasa si alguien se llama `<script>...</script>`? En la próxima lección vas a ver los filtros de Jinja2 y el autoescape, que te protege de ese ataque.",
      },
    ],
    keyTakeaways: [
      "`render_template(\"archivo.html\", dato=valor)` rellena una plantilla de la carpeta `templates`.",
      "`{{ }}` imprime valores y `{% %}` controla el flujo con `for`, `if` y otras instrucciones.",
      "La herencia con `extends` y `block` evita repetir el esqueleto en cada página.",
      "Los estáticos van en `static` y se enlazan con `url_for('static', filename=...)`.",
    ],
  },
  {
    slug: "flask-filtros-y-autoescape",
    title: "Filtros y autoescape: tu defensa contra XSS",
    summary: "Transforma valores con filtros de Jinja2, entiende cómo el autoescape de Flask evita el XSS y cuándo |safe o un script te dejan expuesto.",
    skillId: "flask",
    level: "principiante",
    minutes: 8,
    module: "Páginas HTML con Jinja2",
    objective: "transformar valores con filtros y explicar por qué el autoescape te protege y cuándo `|safe` te expone.",
    blocks: [
      {
        type: "p",
        text: "La tienda deja que los clientes escriban reseñas. Un día alguien publica como reseña `<script>` con código que roba la sesión de quien la lee. Si tu página imprime ese texto tal cual, el navegador de cada visitante ejecuta el código del atacante.",
      },
      {
        type: "term",
        term: "XSS (cross-site scripting)",
        definition: "un ataque en el que alguien logra que tu página muestre código JavaScript suyo, que luego se ejecuta en el navegador de otros usuarios.",
      },
      {
        type: "term",
        term: "Escapar",
        definition: "reemplazar los caracteres especiales del HTML, como `<` y `>`, por códigos que el navegador muestra como texto en lugar de interpretarlos como etiquetas.",
      },
      { type: "h2", text: "El autoescape trabaja por ti" },
      {
        type: "p",
        text: "En las plantillas `.html`, Flask activa el **autoescape**: cada `{{ valor }}` se escapa antes de imprimirse. Así `<script>` se convierte en `&lt;script&gt;` y el navegador lo muestra como texto. No tienes que hacer nada para estar protegido en el caso normal.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un vidrio en una ventanilla de atención: el cliente puede mostrarte cualquier papel, pero no puede meter la mano del otro lado. El autoescape deja ver el texto del usuario sin permitirle tocar la estructura de tu página.",
      },
      {
        type: "diagram",
        caption: "Lo que escribe el usuario pasa por el autoescape antes de llegar al HTML.",
        layout: "flow",
        nodes: [
          { label: "Reseña del usuario", sub: "<script>robar()</script>" },
          { label: "{{ resena }}", sub: "autoescape activo", highlight: true },
          { label: "HTML enviado", sub: "&lt;script&gt;robar()…" },
          { label: "Navegador", sub: "lo muestra como texto" },
        ],
      },
      {
        type: "check",
        question: "Un usuario se registra con el nombre `<b>Ana</b>` y lo muestras con `{{ nombre }}` en una plantilla `.html`. ¿Qué ve el resto?",
        options: [
          "«Ana» en negrita, porque el navegador interpreta la etiqueta `<b>`.",
          "El texto `<b>Ana</b>` literal, con los signos visibles.",
          "Un error de Jinja2, que no acepta signos `<` en las variables.",
        ],
        answer: 1,
        explanation: "El autoescape convierte `<` y `>` en entidades, así que el navegador muestra los signos como texto. Nadie puede inyectar etiquetas, ni inofensivas como `<b>` ni peligrosas como `<script>`.",
      },
      { type: "h2", text: "Filtros: transformar antes de mostrar" },
      {
        type: "p",
        text: "Un **filtro** transforma un valor y se escribe con una barra vertical: `{{ nombre|upper }}` lo pasa a mayúsculas. Los filtros se pueden encadenar, y se aplican de izquierda a derecha.",
      },
      {
        type: "code",
        lang: "html",
        code: `<h2>{{ producto.nombre|title }}</h2>
<p>{{ producto.descripcion|default("Sin descripción") }}</p>
<p>{{ "%.2f"|format(producto.precio) }}</p>
<p>{{ resenas|length }} reseñas</p>
<p>{{ comentario|trim|truncate(80) }}</p>`,
        caption: "`title`, `default`, `format`, `length`, `trim` y `truncate` son filtros incluidos en Jinja2.",
      },
      {
        type: "p",
        text: "También puedes crear filtros propios en Python con el decorador `@app.template_filter(\"pesos\")`. Por ejemplo, uno que reciba `4500` y devuelva `$ 4.500`. Así el formato de precios vive en un solo lugar.",
      },
      { type: "h2", text: "Cuándo te quedas sin protección" },
      {
        type: "p",
        text: "El filtro `|safe` le dice a Jinja2 «confía en este texto, no lo escapes». Úsalo solo con HTML que generaste tú, nunca con algo que escribió un usuario. Si necesitas permitir algo de formato en reseñas, limpia primero el HTML con una librería como `nh3`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El autoescape protege el contenido de las etiquetas, pero no todo. Dentro de un `<script>` o en un `href` que empiece con `javascript:` puede no alcanzar. Para pasar datos a JavaScript usa `{{ datos|tojson }}`, que genera JSON seguro para ese lugar.",
      },
      {
        type: "try",
        prompt: "Tu plantilla tiene `{{ resena.texto|safe }}` para que los saltos de línea se vean bien. ¿Qué riesgo hay y cómo lo arreglarías?",
        answer: "Cualquier cliente podría publicar un `<script>` y se ejecutaría para todos. Quita `|safe`: deja que el autoescape actúe y resuelve los saltos de línea con CSS (`white-space: pre-line`) o limpiando el HTML con `nh3` en el servidor antes de marcarlo como seguro.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos es razonable usar `|safe`?",
        options: [
          "Para mostrar la biografía que escribe cada usuario en su perfil, así se ven sus negritas y enlaces.",
          "Para mostrar un fragmento de HTML que genera tu propio código a partir de datos ya escapados.",
          "Para mostrar el texto de búsqueda que vino en `?q=`, que el navegador ya escapó al enviarlo.",
        ],
        answer: 1,
        explanation: "`|safe` solo es razonable con HTML que controlas por completo. La biografía y la búsqueda vienen de usuarios: marcarlas como seguras abre la puerta a XSS.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya muestras datos con seguridad. Ahora toca recibirlos desde la página: en la próxima lección vas a procesar formularios y avisar al usuario con mensajes flash. Para fijar lo que viste aquí, prueba el ejercicio de un mini motor de plantillas con autoescape.",
      },
    ],
    keyTakeaways: [
      "En plantillas `.html`, Flask escapa cada `{{ valor }}` y así evita el XSS.",
      "Los filtros transforman valores con `|` y se pueden encadenar.",
      "`|safe` desactiva el escape: úsalo solo con HTML que controlas.",
      "Para pasar datos a JavaScript usa `|tojson`.",
    ],
    practice: ["flask-autoescape-de-plantillas"],
  },
  {
    slug: "flask-formularios-y-mensajes-flash",
    title: "Formularios, Post/Redirect/Get y mensajes flash",
    summary: "Procesa formularios HTML en Flask, valida lo que llega, redirige después de guardar y avisa al usuario con mensajes flash.",
    skillId: "flask",
    level: "principiante",
    minutes: 8,
    module: "Páginas HTML con Jinja2",
    objective: "procesar un formulario, validar lo que llega y avisar al usuario con un mensaje flash tras redirigir.",
    blocks: [
      {
        type: "p",
        text: "La tienda tiene un formulario de contacto. Alguien lo envía, ve «¡Gracias!» y aprieta F5. El navegador pregunta «¿reenviar el formulario?», la persona dice que sí y te llega el mismo mensaje dos veces. En una compra, eso sería un cobro doble.",
      },
      {
        type: "term",
        term: "Post/Redirect/Get",
        definition: "un patrón que consiste en procesar el formulario recibido por `POST` y responder con una redirección a una página `GET`, para que recargar no reenvíe el formulario.",
      },
      {
        type: "diagram",
        caption: "Después de guardar, la redirección deja al navegador en una página GET que se puede recargar sin riesgo.",
        layout: "flow",
        nodes: [
          { label: "GET /contacto", sub: "muestra el formulario" },
          { label: "POST /contacto", sub: "valida y guarda", highlight: true },
          { label: "302 redirect", sub: "a /contacto" },
          { label: "GET /contacto", sub: "con mensaje «¡Gracias!»" },
        ],
      },
      { type: "h2", text: "Procesar el formulario" },
      {
        type: "code",
        lang: "python",
        code: `from flask import Flask, flash, redirect, render_template, request, url_for

app = Flask(__name__)
app.config["SECRET_KEY"] = "cambia-esto"  # flash lo necesita (ver lección de configuración)

@app.get("/contacto")
def contacto():
    return render_template("contacto.html")

@app.post("/contacto")
def enviar_contacto():
    email = request.form.get("email", "").strip()
    if "@" not in email:
        flash("Revisa tu email", "error")
        return render_template("contacto.html", email=email), 422
    guardar_mensaje(email, request.form.get("mensaje", ""))
    flash("¡Gracias! Te responderemos pronto.", "ok")
    return redirect(url_for("contacto"))`,
        caption: "Si hay errores, se vuelve a mostrar el formulario; si sale bien, se redirige.",
      },
      {
        type: "p",
        text: "Cuando los datos están mal, no redirigimos: volvemos a mostrar el formulario con lo que la persona ya escribió, para que no tenga que empezar de cero, y con código 422. Cuando todo sale bien, guardamos y redirigimos. Esa redirección es la parte «Redirect» del patrón.",
      },
      {
        type: "check",
        question: "Después de un `POST` exitoso que crea un pedido, tu vista hace `return render_template(\"gracias.html\")`. ¿Qué problema aparece?",
        options: [
          "Ninguno: es la forma recomendada, porque el usuario ve la confirmación sin un pedido extra.",
          "Si el usuario recarga la página, el navegador reenvía el `POST` y puede crear el pedido de nuevo.",
          "La plantilla no se puede mostrar después de un `POST`: Flask exige redirigir y da un error 500.",
        ],
        answer: 1,
        explanation: "La última petición del navegador sigue siendo el `POST`, así que recargar lo repite. Redirigir a una página `GET` hace que recargar sea inofensivo.",
      },
      { type: "h2", text: "Mensajes flash: avisar después de redirigir" },
      {
        type: "p",
        text: "El problema de redirigir es que la página nueva no sabe qué pasó antes. Los **mensajes flash** lo resuelven: `flash(\"texto\", \"categoría\")` guarda un mensaje que se muestra en la siguiente página y después desaparece.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un mensaje flash es como un papelito que te deja el recepcionista: «Pasó el cartero». Lo lees cuando entras a la oficina y lo tiras. No queda pegado para siempre en la puerta.",
      },
      {
        type: "code",
        lang: "html",
        code: `{# en base.html, para que aparezca en todas las páginas #}
{% for categoria, mensaje in get_flashed_messages(with_categories=true) %}
  <p class="aviso {{ categoria }}">{{ mensaje }}</p>
{% endfor %}`,
      },
      {
        type: "p",
        text: "Los mensajes se guardan en la sesión del usuario, que Flask firma con `SECRET_KEY`. Por eso, sin una clave secreta configurada, `flash` falla. Vas a ver cómo configurarla bien en la lección de configuración.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Validar en el navegador con `required` o `type=\"email\"` es cómodo para el usuario, pero no es seguridad: cualquiera puede enviar un `POST` sin pasar por tu formulario. Valida siempre de nuevo en la vista.",
      },
      {
        type: "try",
        prompt: "Un formulario de registro pide nombre y edad. ¿Qué tres comprobaciones harías en la vista antes de guardar?",
        answer: "Que el nombre no esté vacío después de quitar espacios, que la edad sea un número (con un `try` sobre `int(...)`) y que esté en un rango razonable, como 13 a 120. Si algo falla, vuelve a mostrar el formulario con los datos escritos y un mensaje claro.",
      },
      {
        type: "check",
        question: "Agregaste `flash(\"Producto guardado\")` antes de redirigir, pero el mensaje nunca aparece. ¿Qué es lo más probable?",
        options: [
          "Los mensajes flash solo funcionan en respuestas JSON, no al redirigir a una página.",
          "La plantilla de destino no llama a `get_flashed_messages()` para mostrarlos.",
          "Hay que llamar a `flash` después del `redirect`, para que el mensaje viaje a la página nueva.",
        ],
        answer: 1,
        explanation: "`flash` solo guarda el mensaje; alguien tiene que mostrarlo. Lo habitual es recorrer `get_flashed_messages()` en la plantilla base. Después de `return redirect(...)` la vista ya terminó, así que `flash` va antes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya tiene páginas, formularios y una API pequeña, todo en un archivo. Así no escala. En el próximo módulo vas a organizarla como un proyecto real, empezando por la application factory.",
      },
    ],
    keyTakeaways: [
      "Post/Redirect/Get: tras un `POST` exitoso, redirige a una página `GET`.",
      "Si los datos son inválidos, vuelve a mostrar el formulario con lo escrito y un código 4xx.",
      "`flash` guarda un aviso para la siguiente página; se muestra con `get_flashed_messages()`.",
      "La validación del navegador ayuda al usuario, pero la del servidor es la que protege.",
    ],
  },
];

export default lessons;
