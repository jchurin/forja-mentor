import type { Track } from "../types";

const track: Track = {
  slug: "flask",
  title: "Flask de cero a producción",
  description:
    "Construye aplicaciones y APIs con Flask 3: app factory, rutas, Jinja2, blueprints, SQLAlchemy, autenticación, testing, seguridad y despliegue con Gunicorn.",
  kind: "tecnologia",
  icon: "🧪",
  skillIds: ["flask"],
  lessons: [
    {
      slug: "flask-primeros-pasos-y-app-factory",
      title: "Primeros pasos con Flask y el patrón app factory",
      summary:
        "Entiende qué es Flask, instálalo con uv, crea tu primera app y estructúrala desde el día uno con el patrón application factory.",
      skillId: "flask",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Flask es un **microframework** web para Python. \"Micro\" no significa que sirva solo para proyectos pequeños, sino que su núcleo es mínimo: enrutamiento, manejo de peticiones y respuestas, plantillas con Jinja2 y una CLI. Todo lo demás (base de datos, formularios, autenticación) llega mediante extensiones que eliges tú. Esa libertad es su mayor virtud y también su mayor responsabilidad: tú decides la arquitectura.",
        },
        { type: "h2", text: "Las piezas que hay debajo" },
        {
          type: "list",
          items: [
            "**Werkzeug**: la librería WSGI que parsea peticiones HTTP, construye respuestas y resuelve las rutas.",
            "**Jinja2**: el motor de plantillas, con escape automático de HTML.",
            "**Click**: la base de la CLI `flask` (servidor de desarrollo, shell, comandos propios).",
            "**WSGI**: el estándar que conecta tu app con servidores como Gunicorn. Una app Flask es, en el fondo, un callable WSGI.",
          ],
        },
        { type: "h2", text: "Instalación y primera app" },
        {
          type: "code",
          lang: "bash",
          code: `uv init tienda && cd tienda
uv add flask          # Flask 3.x, con Werkzeug, Jinja2 y Click
uv add --dev pytest`,
        },
        {
          type: "code",
          lang: "python",
          code: `# app.py
from flask import Flask

app = Flask(__name__)

@app.get("/")
def inicio():
    return "Hola desde Flask"

@app.get("/salud")
def salud():
    return {"estado": "ok"}     # un dict se convierte en JSON automáticamente`,
          caption: "Mínimo funcional: una instancia de Flask y funciones de vista asociadas a rutas.",
        },
        {
          type: "p",
          text: "Lanza el servidor de desarrollo con `uv run flask --app app run --debug`. El modo debug activa la recarga automática al guardar y un depurador interactivo en el navegador cuando hay errores. El argumento `__name__` le dice a Flask dónde está tu módulo para encontrar las carpetas `templates/` y `static/`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El depurador de Werkzeug permite ejecutar código Python arbitrario desde el navegador. Jamás actives `--debug` en un servidor accesible desde fuera, y nunca uses `flask run` en producción: es un servidor de desarrollo.",
        },
        { type: "h2", text: "El viaje de una petición" },
        {
          type: "p",
          text: "Cuando llega `GET /salud`, el servidor WSGI llama a tu app con el entorno de la petición. Flask crea los **contextos** de aplicación y de petición, busca en el mapa de URLs qué vista corresponde, ejecuta los hooks `before_request`, llama a la vista, convierte su valor de retorno en una respuesta, ejecuta los hooks `after_request` y, al final, los `teardown`. Tener este recorrido en mente te ayudará a decidir dónde colocar cada pieza de lógica: autenticación antes, cabeceras después, liberar recursos al final.",
        },
        { type: "h2", text: "Por qué una application factory" },
        {
          type: "p",
          text: "Crear `app` como variable global funciona en un ejemplo, pero en un proyecto real causa problemas: no puedes crear varias instancias con configuraciones distintas (una para tests, otra para producción), las extensiones se acoplan al módulo y aparecen imports circulares. La solución recomendada por la documentación de Flask es una **application factory**: una función `create_app()` que construye, configura y devuelve la aplicación.",
        },
        {
          type: "code",
          lang: "python",
          code: `# src/tienda/__init__.py
from flask import Flask

def create_app(config: dict | None = None) -> Flask:
    app = Flask(__name__, instance_relative_config=True)
    app.config.from_mapping(
        SECRET_KEY="dev",                    # se sobrescribe en producción
        DATABASE_URL="sqlite:///tienda.db",
    )
    app.config.from_prefixed_env()           # FLASK_SECRET_KEY, FLASK_DATABASE_URL...
    if config:
        app.config.update(config)            # útil en los tests

    from . import catalogo, auth             # imports dentro: evita ciclos
    app.register_blueprint(catalogo.bp)
    app.register_blueprint(auth.bp)

    @app.get("/salud")
    def salud():
        return {"estado": "ok"}

    return app`,
        },
        {
          type: "p",
          text: "Ahora el comando es `flask --app tienda run --debug`: Flask detecta automáticamente una función llamada `create_app` o `make_app` en el módulo. Los tests podrán llamar a `create_app({\"TESTING\": True})` y obtener una app aislada, y Gunicorn podrá arrancar la app en producción con su propia configuración.",
        },
        { type: "h2", text: "Una estructura de proyecto sensata" },
        {
          type: "code",
          lang: "text",
          code: `tienda/
├── pyproject.toml
├── src/tienda/
│   ├── __init__.py        # create_app()
│   ├── extensiones.py     # db, migrate, login_manager (sin app)
│   ├── modelos.py
│   ├── catalogo/          # un blueprint por área funcional
│   ├── auth/
│   ├── templates/
│   └── static/
├── instance/              # config local y secretos: fuera de git
└── tests/`,
        },
        {
          type: "p",
          text: "Con esta base, cada lección siguiente añade una pieza: rutas y peticiones, plantillas, blueprints, configuración, base de datos, autenticación, APIs, testing y despliegue. Si mantienes la factory limpia y cada área en su blueprint, el proyecto escalará sin dolor.",
        },
      ],
      keyTakeaways: [
        "Flask es un núcleo mínimo sobre Werkzeug, Jinja2 y Click; el resto llega con extensiones.",
        "Usa `flask --app ... run --debug` solo en desarrollo; nunca expongas el depurador.",
        "La application factory `create_app()` permite configuraciones distintas y evita imports circulares.",
        "Organiza el proyecto en blueprints y mantén `instance/` fuera del control de versiones.",
      ],
    },
    {
      slug: "flask-rutas-request-y-response",
      title: "Rutas, peticiones y respuestas en Flask",
      summary:
        "Define rutas con conversores y métodos HTTP, lee datos de request, construye respuestas, redirige con url_for y devuelve códigos de estado correctos.",
      skillId: "flask",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "El trabajo central de una app web es transformar una **petición** HTTP en una **respuesta**. En Flask, el mapa de URLs asocia patrones de ruta a funciones de vista; la vista lee lo que necesite del objeto `request` y devuelve algo que Flask convierte en respuesta. Dominar estas tres piezas es dominar el 80 % del framework.",
        },
        { type: "h2", text: "Rutas, conversores y métodos" },
        {
          type: "code",
          lang: "python",
          code: `from flask import Flask, abort, redirect, request, url_for

app = Flask(__name__)

@app.get("/productos/<int:producto_id>")
def ver_producto(producto_id: int):
    producto = buscar(producto_id)
    if producto is None:
        abort(404)
    return {"id": producto.id, "nombre": producto.nombre}

@app.get("/docs/<path:ruta>")          # path acepta barras: /docs/guia/intro
def documento(ruta: str):
    return f"Documento: {ruta}"

@app.route("/contacto", methods=["GET", "POST"])
def contacto():
    if request.method == "POST":
        email = request.form.get("email", "").strip()
        if not email:
            return {"error": "email requerido"}, 400
        guardar_mensaje(email, request.form.get("mensaje", ""))
        return redirect(url_for("gracias"))   # patrón Post/Redirect/Get
    return "formulario"

@app.get("/gracias")
def gracias():
    return "¡Gracias por escribirnos!"`,
        },
        {
          type: "list",
          items: [
            "Conversores de Werkzeug: `string` (por defecto, sin `/`), `int`, `float`, `path` (admite `/`), `uuid` y `any(a, b)`.",
            "Si la URL no encaja con el conversor (`/productos/abc` con `int`), Flask responde 404 sin llamar a tu vista.",
            "`@app.get`, `@app.post`, `@app.put`, `@app.delete` y `@app.patch` son atajos de `route(..., methods=[...])`. Un método no permitido devuelve 405.",
            "Una ruta definida con barra final (`/tienda/`) redirige `/tienda` a `/tienda/`; sin barra final, `/tienda/` da 404.",
          ],
        },
        { type: "h2", text: "url_for: nunca escribas URLs a mano" },
        {
          type: "p",
          text: "`url_for(\"ver_producto\", producto_id=7)` genera `/productos/7` a partir del nombre del **endpoint**, que por defecto es el nombre de la función. Si mañana cambias el patrón de la URL, todos los enlaces se actualizan solos. Los argumentos que no forman parte de la ruta se añaden como query string, y `_external=True` genera la URL absoluta, útil en emails.",
        },
        { type: "h2", text: "El objeto request" },
        {
          type: "list",
          items: [
            "`request.args`: parámetros de la query string (`?page=2`). `request.args.get(\"page\", 1, type=int)` convierte y usa el valor por defecto si falla.",
            "`request.form`: campos de un formulario HTML enviado por POST.",
            "`request.get_json()`: cuerpo JSON. Lanza 415 si el `Content-Type` no es JSON; con `silent=True` devuelve `None` en su lugar.",
            "`request.files`: archivos subidos, como objetos `FileStorage`.",
            "`request.headers`, `request.cookies`, `request.method`, `request.path` y `request.remote_addr`.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "`request` parece una variable global, pero es un **proxy de contexto**: apunta a la petición que atiende el hilo o la tarea actual. Por eso solo existe durante una petición; fuera de ella obtendrás `RuntimeError: Working outside of request context`.",
        },
        {
          type: "code",
          lang: "python",
          code: `from pathlib import Path
from werkzeug.utils import secure_filename

PERMITIDAS = {".png", ".jpg", ".pdf"}

@app.post("/adjuntos")
def subir_adjunto():
    archivo = request.files.get("archivo")
    if archivo is None or not archivo.filename:
        return {"error": "falta el archivo"}, 400
    nombre = secure_filename(archivo.filename)          # "../../etc/passwd" -> "etc_passwd"
    if Path(nombre).suffix.lower() not in PERMITIDAS:
        return {"error": "tipo no permitido"}, 415
    archivo.save(Path(app.instance_path) / "adjuntos" / nombre)
    return {"nombre": nombre}, 201`,
          caption: "Nunca uses el nombre de archivo que envía el cliente sin sanearlo.",
        },
        { type: "h2", text: "Qué puede devolver una vista" },
        {
          type: "p",
          text: "Flask convierte el valor de retorno en una respuesta: un `str` se envía como HTML; un `dict` o una `list` se serializan a JSON; una tupla `(cuerpo, estado)` o `(cuerpo, estado, cabeceras)` fija el código y las cabeceras; y un objeto `Response` se usa tal cual. Para casos más finos, `make_response` te da el objeto para modificarlo antes de devolverlo.",
        },
        {
          type: "code",
          lang: "python",
          code: `from flask import make_response, send_file

@app.post("/api/pedidos")
def crear_pedido():
    datos = request.get_json(silent=True) or {}
    pedido = registrar_pedido(datos)
    return {"id": pedido.id}, 201, {"Location": url_for("ver_pedido", pedido_id=pedido.id)}

@app.get("/preferencias/tema/<any(claro, oscuro):tema>")
def cambiar_tema(tema: str):
    resp = make_response(redirect(url_for("inicio")))
    resp.set_cookie("tema", tema, max_age=60 * 60 * 24 * 365, samesite="Lax")
    return resp

@app.get("/facturas/<int:factura_id>.pdf")
def descargar_factura(factura_id: int):
    ruta = generar_pdf(factura_id)
    return send_file(ruta, mimetype="application/pdf", as_attachment=True)`,
        },
        {
          type: "p",
          text: "Usa los códigos de estado con intención: 201 al crear con su cabecera `Location`, 204 sin contenido, 400 para datos inválidos, 401 si falta autenticación, 403 si no hay permiso, 404 si el recurso no existe y 409 ante conflictos. Un cliente de tu API, o tú mismo depurando a las tres de la mañana, te lo agradecerá.",
        },
      ],
      keyTakeaways: [
        "Los conversores (`int`, `path`, `uuid`...) validan y convierten segmentos de la URL.",
        "Genera URLs con `url_for` a partir del endpoint, nunca a mano.",
        "Lee datos con `request.args`, `request.form` y `request.get_json()`.",
        "Las vistas pueden devolver str, dict, tuplas con estado y cabeceras, o un `Response`.",
        "Aplica el patrón Post/Redirect/Get tras procesar formularios.",
      ],
    },
    {
      slug: "flask-plantillas-jinja2-y-autoescape",
      title: "Plantillas con Jinja2: herencia, filtros y autoescape",
      summary:
        "Renderiza HTML con Jinja2: herencia de plantillas, bloques, filtros, macros, archivos estáticos y cómo el autoescape te protege del XSS.",
      skillId: "flask",
      level: "principiante",
      minutes: 17,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Aunque muchas apps Flask sirven solo JSON, renderizar HTML en el servidor sigue siendo una opción excelente para paneles internos, sitios de contenido o aplicaciones con htmx. Flask integra **Jinja2**, un motor de plantillas rápido y expresivo. La función `render_template` busca el archivo en la carpeta `templates/` y le pasa las variables que indiques.",
        },
        { type: "h2", text: "Sintaxis básica" },
        {
          type: "list",
          items: [
            "`{{ expresion }}` imprime un valor (escapado automáticamente).",
            "`{% sentencia %}` controla el flujo: `if`, `for`, `block`, `extends`, `include`, `macro`.",
            "`{# comentario #}` no aparece en el HTML generado.",
            "Filtros con `|`: `{{ nombre|title }}`, `{{ precio|round(2) }}`, `{{ lista|length }}`, `{{ valor|default(\"—\") }}`.",
          ],
        },
        { type: "h2", text: "Herencia de plantillas" },
        {
          type: "p",
          text: "La herencia evita repetir la estructura común. Una plantilla base define el esqueleto y **bloques** que las plantillas hijas rellenan con `{% extends %}`.",
        },
        {
          type: "code",
          lang: "html",
          code: `{# templates/base.html #}
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>{% block titulo %}Tienda{% endblock %}</title>
  <link rel="stylesheet" href="{{ url_for('static', filename='css/app.css') }}">
</head>
<body>
  {% with mensajes = get_flashed_messages(with_categories=true) %}
    {% for categoria, mensaje in mensajes %}
      <p class="alerta {{ categoria }}">{{ mensaje }}</p>
    {% endfor %}
  {% endwith %}
  <main>{% block contenido %}{% endblock %}</main>
</body>
</html>

{# templates/catalogo/lista.html #}
{% extends "base.html" %}
{% block titulo %}Catálogo · {{ super() }}{% endblock %}
{% block contenido %}
  <h1>{{ categoria|title }}</h1>
  {% for p in productos %}
    <article>
      <a href="{{ url_for('catalogo.detalle', producto_id=p.id) }}">{{ p.nombre }}</a>
      <span>{{ "%.2f"|format(p.precio) }} €</span>
    </article>
  {% else %}
    <p>No hay productos en esta categoría.</p>
  {% endfor %}
{% endblock %}`,
        },
        {
          type: "code",
          lang: "python",
          code: `from flask import flash, render_template

@bp.get("/categoria/<slug>")
def lista(slug: str):
    productos = repositorio.por_categoria(slug)
    if not productos:
        flash("Esta categoría todavía está vacía", "info")
    return render_template("catalogo/lista.html", categoria=slug, productos=productos)`,
        },
        {
          type: "p",
          text: "El `{% else %}` de un `for` se ejecuta cuando la secuencia está vacía, y `super()` incluye el contenido del bloque padre. Dentro de las plantillas tienes disponibles `url_for`, `request`, `session`, `g`, `config` y `get_flashed_messages` sin pasarlos explícitamente. Los mensajes **flash** se guardan en la sesión y se muestran en la siguiente petición, ideal tras un redirect.",
        },
        { type: "h2", text: "Autoescape: tu defensa contra XSS" },
        {
          type: "p",
          text: "Si un usuario guarda como nombre `<script>robarCookies()</script>` y lo imprimes tal cual, ejecutarás su código en el navegador de otros usuarios: un **XSS**. Flask activa el **autoescape** en las plantillas `.html`, `.htm`, `.xml`, `.xhtml` y `.svg`, de modo que `{{ nombre }}` convierte `<` en `&lt;`, `>` en `&gt;`, `&` en `&amp;` y las comillas en entidades. Tú no tienes que hacer nada para estar protegido en el caso normal.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El filtro `|safe` y `markupsafe.Markup` desactivan el escape. Úsalos solo con HTML que generas tú o que has sanitizado con una librería como `nh3`. El autoescape tampoco protege dentro de atributos sin comillas, en `href` con `javascript:` ni dentro de bloques `<script>`: para pasar datos a JavaScript usa el filtro `|tojson`.",
        },
        { type: "h2", text: "Archivos estáticos" },
        {
          type: "p",
          text: "Flask sirve la carpeta `static/` en la ruta `/static/`, y `url_for('static', filename='css/app.css')` genera el enlace correcto aunque cambies el prefijo. En desarrollo es cómodo; en producción, deja que el proxy inverso o una CDN sirvan los estáticos con cabeceras de caché largas y nombres con hash de contenido (`app.3f9a1c.css`), para que cada despliegue invalide la caché automáticamente.",
        },
        { type: "h2", text: "Macros, includes y filtros propios" },
        {
          type: "p",
          text: "Las **macros** son funciones de plantilla para fragmentos reutilizables (un campo de formulario, una tarjeta de producto) y se importan con `{% from \"macros.html\" import campo %}`. `{% include %}` inserta otra plantilla con el contexto actual. Puedes registrar filtros propios en Python:",
        },
        {
          type: "code",
          lang: "python",
          code: `from datetime import datetime
from zoneinfo import ZoneInfo

def create_app():
    app = Flask(__name__)

    @app.template_filter("fecha_local")
    def fecha_local(valor: datetime, zona: str = "America/Bogota") -> str:
        return valor.astimezone(ZoneInfo(zona)).strftime("%d/%m/%Y %H:%M")

    @app.context_processor
    def inyectar_globales():
        return {"anio_actual": datetime.now().year}   # disponible en todas las plantillas

    return app`,
        },
        {
          type: "p",
          text: "Mantén la lógica fuera de las plantillas: calcula en la vista o en el dominio y deja que la plantilla solo presente. Una plantilla con consultas, cálculos de impuestos o condicionales anidados en cinco niveles es difícil de testear y propensa a errores.",
        },
      ],
      keyTakeaways: [
        "`render_template` busca en `templates/` y pasa variables a Jinja2.",
        "La herencia con `extends` y `block` elimina la duplicación de estructura.",
        "El autoescape protege contra XSS por defecto; `|safe` lo desactiva bajo tu responsabilidad.",
        "Usa `|tojson` para pasar datos a JavaScript y `url_for('static', ...)` para estáticos.",
        "Macros, filtros y `context_processor` mantienen las plantillas limpias.",
      ],
    },
    {
      slug: "flask-blueprints-y-estructura-de-proyecto",
      title: "Blueprints: organiza una app Flask que crece",
      summary:
        "Divide tu aplicación en blueprints con prefijos, plantillas y hooks propios, entiende los endpoints con espacio de nombres y evita imports circulares.",
      skillId: "flask",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Cuando una app supera unas pocas rutas, meterlo todo en un archivo se vuelve inmanejable. Un **blueprint** es un conjunto de rutas, plantillas, archivos estáticos y hooks que se define de forma independiente y se **registra** en la aplicación. No es una mini-app: no funciona solo, sino que describe operaciones que se aplican a la app al registrarlo. Es la unidad natural para organizar un proyecto por áreas funcionales: catálogo, autenticación, administración, API.",
        },
        { type: "h2", text: "Definir y registrar un blueprint" },
        {
          type: "code",
          lang: "python",
          code: `# src/tienda/catalogo/__init__.py
from flask import Blueprint, render_template
from ..modelos import Producto
from ..extensiones import db

bp = Blueprint("catalogo", __name__, url_prefix="/catalogo", template_folder="templates")

@bp.get("/")
def indice():
    productos = db.session.scalars(db.select(Producto).order_by(Producto.nombre)).all()
    return render_template("catalogo/indice.html", productos=productos)

@bp.get("/<int:producto_id>")
def detalle(producto_id: int):
    producto = db.get_or_404(Producto, producto_id)
    return render_template("catalogo/detalle.html", producto=producto)

# src/tienda/__init__.py (dentro de create_app)
from .catalogo import bp as catalogo_bp
from .api import bp as api_bp
app.register_blueprint(catalogo_bp)
app.register_blueprint(api_bp, url_prefix="/api/v1")   # el prefijo puede fijarse al registrar`,
        },
        {
          type: "list",
          items: [
            "El primer argumento es el **nombre** del blueprint y forma el espacio de nombres de sus endpoints: la vista `detalle` es el endpoint `catalogo.detalle`.",
            "`url_for(\"catalogo.detalle\", producto_id=3)` genera `/catalogo/3`. Dentro del mismo blueprint basta con `url_for(\".detalle\", ...)`.",
            "`url_prefix` se puede indicar al crear el blueprint o al registrarlo; el del registro tiene prioridad.",
            "Un mismo blueprint puede registrarse dos veces con distinto `name` y prefijo, por ejemplo para versionar una API.",
          ],
        },
        { type: "h2", text: "Hooks y manejadores por blueprint" },
        {
          type: "p",
          text: "Los blueprints pueden tener sus propios hooks: `@bp.before_request` se ejecuta solo para las rutas del blueprint, lo que es ideal para exigir autenticación en todo un área de administración. `@bp.errorhandler` maneja errores lanzados desde sus vistas, mientras que `@bp.app_errorhandler` registra un manejador global para toda la app. Lo mismo con `app_context_processor` y `app_template_filter`.",
        },
        {
          type: "code",
          lang: "python",
          code: `# src/tienda/admin/__init__.py
from flask import Blueprint, abort
from flask_login import current_user

bp = Blueprint("admin", __name__, url_prefix="/admin")

@bp.before_request
def solo_administradores():
    if not current_user.is_authenticated or not current_user.es_admin:
        abort(403)       # se aplica a TODAS las rutas de este blueprint

@bp.get("/")
def panel():
    return "Panel de administración"`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si un blueprint usa `template_folder`, sus plantillas comparten espacio con las de la app y la app tiene prioridad. Coloca las plantillas en una subcarpeta con el nombre del blueprint (`templates/catalogo/indice.html`) para evitar choques de nombres.",
        },
        { type: "h2", text: "Blueprints anidados y API versionada" },
        {
          type: "p",
          text: "Desde Flask 2.0 un blueprint puede registrar a otros con `parent.register_blueprint(hijo)`. Los endpoints se encadenan (`api.pedidos.listar`) y los prefijos se suman. Es útil para agrupar una API: un blueprint `api` con prefijo `/api/v1`, hooks comunes de autenticación por token y manejadores de error que siempre responden JSON, y blueprints hijos para cada recurso.",
        },
        {
          type: "code",
          lang: "python",
          code: `# src/tienda/api/__init__.py
from flask import Blueprint
from .pedidos import bp as pedidos_bp      # Blueprint("pedidos", __name__, url_prefix="/pedidos")
from .productos import bp as productos_bp

bp = Blueprint("api", __name__, url_prefix="/api/v1")
bp.register_blueprint(pedidos_bp)
bp.register_blueprint(productos_bp)

@bp.before_request
def exigir_token():
    ...   # se aplica también a los blueprints hijos

# url_for("api.pedidos.listar") -> /api/v1/pedidos/`,
        },
        { type: "h2", text: "Evitar imports circulares" },
        {
          type: "p",
          text: "El problema clásico es que `modelos.py` importa `db` desde `__init__.py`, que a su vez importa los blueprints, que importan los modelos. La solución estándar tiene dos partes: crea las extensiones **sin app** en un módulo propio (`extensiones.py`, con `db = SQLAlchemy()`) y vincúlalas dentro de la factory con `db.init_app(app)`; e importa los blueprints **dentro** de `create_app`. Así ningún módulo necesita la aplicación concreta para importarse, y para acceder a ella en tiempo de ejecución usas `current_app`.",
        },
        {
          type: "list",
          items: [
            "Organiza por funcionalidad (catálogo, pedidos, auth) mejor que por tipo de archivo (todas las vistas juntas, todos los modelos juntos).",
            "Mantén las vistas delgadas: validan, llaman a un servicio o al dominio y responden. La lógica de negocio no debería depender de Flask.",
            "Da a cada blueprint un nombre corto y estable: forma parte de todos sus endpoints y de cada `url_for`.",
          ],
        },
        {
          type: "p",
          text: "Una señal de que tu división en blueprints es buena: puedes explicar qué hace cada uno en una frase, y borrar uno entero (con su plantilla y sus tests) no rompe a los demás. Si dos blueprints se importan mutuamente todo el tiempo, probablemente pertenecen al mismo área o necesitan un módulo de servicios compartido.",
        },
      ],
      keyTakeaways: [
        "Un blueprint agrupa rutas, plantillas y hooks y se registra en la app con un prefijo.",
        "Los endpoints quedan con espacio de nombres: `catalogo.detalle`, o `.detalle` dentro del blueprint.",
        "`before_request` en un blueprint aplica reglas a toda un área, como el panel de administración.",
        "Crea las extensiones sin app e importa los blueprints dentro de la factory para evitar ciclos.",
      ],
    },
    {
      slug: "flask-configuracion-y-entornos",
      title: "Configuración y entornos en Flask",
      summary:
        "Configura Flask por entorno con from_mapping, from_object y from_prefixed_env, carpeta instance, secretos fuera del código y validación al arrancar.",
      skillId: "flask",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La misma aplicación debe comportarse distinto en tu portátil, en la CI y en producción: otra base de datos, otro nivel de logs, cookies seguras o no. La regla de los **doce factores** lo resume: el código es el mismo y la configuración cambia con el entorno, preferentemente a través de variables de entorno. Flask guarda la configuración en `app.config`, un diccionario con métodos para cargarla desde varias fuentes.",
        },
        { type: "h2", text: "Fuentes de configuración" },
        {
          type: "list",
          items: [
            "`app.config.from_mapping(...)` o `app.config.update(...)`: valores directos, útiles para valores por defecto y tests.",
            "`app.config.from_object(\"tienda.config.Produccion\")`: carga los atributos en MAYÚSCULAS de una clase o módulo.",
            "`app.config.from_pyfile(\"config.py\", silent=True)`: lee un archivo Python, normalmente en la carpeta `instance/`.",
            "`app.config.from_prefixed_env()`: lee todas las variables que empiezan por `FLASK_` (`FLASK_SECRET_KEY` se convierte en `SECRET_KEY`) e intenta interpretar su valor como JSON, así que `FLASK_DEBUG=true` llega como booleano.",
            "`app.config.from_file(\"config.toml\", load=tomllib.load, text=False)`: carga JSON, TOML u otro formato con la función que le pases.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `# src/tienda/config.py
class Base:
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Lax"
    MAX_CONTENT_LENGTH = 5 * 1024 * 1024      # rechaza cuerpos de más de 5 MB (413)

class Desarrollo(Base):
    SQLALCHEMY_DATABASE_URI = "sqlite:///dev.db"

class Produccion(Base):
    SESSION_COOKIE_SECURE = True               # cookies solo por HTTPS
    PREFERRED_URL_SCHEME = "https"

# src/tienda/__init__.py
import os
from flask import Flask

def create_app(overrides: dict | None = None) -> Flask:
    app = Flask(__name__, instance_relative_config=True)
    entorno = os.environ.get("APP_ENV", "desarrollo")
    clase = "Produccion" if entorno == "produccion" else "Desarrollo"
    app.config.from_object(f"tienda.config.{clase}")
    app.config.from_pyfile("config.py", silent=True)   # instance/config.py, opcional
    app.config.from_prefixed_env()                     # variables FLASK_* ganan
    if overrides:
        app.config.update(overrides)

    if not app.config.get("SECRET_KEY") and not app.testing:
        raise RuntimeError("Falta FLASK_SECRET_KEY: la app no arranca sin ella")
    return app`,
          caption: "Orden de carga: valores base, archivo de instancia, entorno y, al final, overrides de tests.",
        },
        {
          type: "p",
          text: "El **orden** importa: cada fuente sobrescribe a la anterior. Un esquema habitual es valores por defecto en una clase, ajustes locales en `instance/config.py` y, por encima de todo, las variables de entorno que inyecta tu plataforma de despliegue. Validar al arrancar, como en el ejemplo con `SECRET_KEY`, convierte un error silencioso en producción en un fallo inmediato y evidente.",
        },
        { type: "h2", text: "La carpeta instance" },
        {
          type: "p",
          text: "Con `instance_relative_config=True`, las rutas relativas de `from_pyfile` se resuelven contra la carpeta `instance/`, que vive fuera del paquete y no se versiona. `app.instance_path` te da su ruta absoluta; es un buen lugar para la base SQLite de desarrollo o archivos subidos en local. En contenedores, sin embargo, prefiere variables de entorno: el sistema de archivos suele ser efímero.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca subas `SECRET_KEY`, contraseñas de base de datos ni claves de API al repositorio. Genera la clave con `python -c \"import secrets; print(secrets.token_hex(32))\"` y entrégala por variables de entorno o un gestor de secretos. Si una clave se filtra, rótala: con `SECRET_KEY_FALLBACKS` (Flask 3.1) las sesiones firmadas con la clave anterior siguen siendo válidas durante la transición.",
        },
        { type: "h2", text: "Claves de configuración que conviene conocer" },
        {
          type: "list",
          items: [
            "`SECRET_KEY`: firma la cookie de sesión y los tokens de extensiones como Flask-WTF.",
            "`TESTING`: propaga las excepciones en lugar de convertirlas en 500, para que los tests las vean.",
            "`SESSION_COOKIE_SECURE`, `SESSION_COOKIE_HTTPONLY`, `SESSION_COOKIE_SAMESITE` y `PERMANENT_SESSION_LIFETIME`: seguridad y duración de la sesión.",
            "`MAX_CONTENT_LENGTH`: tamaño máximo del cuerpo de la petición; protege frente a subidas gigantes.",
            "`SERVER_NAME`: dominio de la app, necesario para generar URLs externas fuera de una petición.",
            "Las extensiones leen sus propias claves con prefijo: `SQLALCHEMY_DATABASE_URI`, `WTF_CSRF_TIME_LIMIT`, etc.",
          ],
        },
        { type: "h2", text: "Configuración en los tests" },
        {
          type: "p",
          text: "Gracias a la factory, cada test puede construir su propia app con valores concretos: `create_app({\"TESTING\": True, \"SQLALCHEMY_DATABASE_URI\": \"sqlite:///:memory:\"})`. Así nunca tocas la base de datos de desarrollo por accidente y puedes probar comportamientos que dependen de la configuración, como que la app se niegue a arrancar sin `SECRET_KEY` o que las cookies lleven el atributo `Secure` en producción.",
        },
        {
          type: "p",
          text: "En el código, lee la configuración con `current_app.config[\"CLAVE\"]` en lugar de importar variables globales: así cada instancia de la app, incluidas las de los tests, usa su propia configuración. Y si la configuración crece mucho, centraliza su lectura en un único lugar y valídala con tipos, por ejemplo con `pydantic-settings`.",
        },
      ],
      keyTakeaways: [
        "El código no cambia entre entornos; la configuración sí, idealmente por variables de entorno.",
        "Carga en capas: clase base, `instance/config.py`, `from_prefixed_env()` y overrides de tests.",
        "Valida la configuración crítica al arrancar y falla pronto si falta.",
        "Los secretos nunca van en el repositorio; rota claves con `SECRET_KEY_FALLBACKS`.",
        "Accede a la configuración con `current_app.config` para respetar cada instancia.",
      ],
    },
    {
      slug: "flask-sqlalchemy-y-migraciones",
      title: "Bases de datos con Flask-SQLAlchemy y Flask-Migrate",
      summary:
        "Modela datos con Flask-SQLAlchemy y el estilo de SQLAlchemy 2.0, consulta con select, gestiona la sesión y versiona el esquema con Flask-Migrate.",
      skillId: "flask",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Flask no incluye capa de datos, y la combinación más extendida es **Flask-SQLAlchemy** (integra SQLAlchemy con el ciclo de vida de la app) junto a **Flask-Migrate** (integra Alembic para migraciones). Las versiones actuales usan el estilo de **SQLAlchemy 2.0**: modelos tipados con `Mapped` y consultas con `select()`. Si ves tutoriales con `Model.query.filter_by(...)`, es la API heredada: funciona, pero no la uses en código nuevo.",
        },
        { type: "h2", text: "Extensiones y modelos" },
        {
          type: "code",
          lang: "python",
          code: `# src/tienda/extensiones.py
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import DeclarativeBase

class Base(DeclarativeBase):
    pass

db = SQLAlchemy(model_class=Base)
migrate = Migrate()

# src/tienda/modelos.py
from datetime import UTC, datetime
from decimal import Decimal
from sqlalchemy import ForeignKey, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .extensiones import db

class Categoria(db.Model):
    id: Mapped[int] = mapped_column(primary_key=True)
    nombre: Mapped[str] = mapped_column(String(80), unique=True)
    productos: Mapped[list["Producto"]] = relationship(back_populates="categoria")

class Producto(db.Model):
    id: Mapped[int] = mapped_column(primary_key=True)
    nombre: Mapped[str] = mapped_column(String(120), index=True)
    precio: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    descripcion: Mapped[str | None]                       # nullable por ser opcional
    creado: Mapped[datetime] = mapped_column(default=lambda: datetime.now(UTC))
    categoria_id: Mapped[int] = mapped_column(ForeignKey("categoria.id"))
    categoria: Mapped[Categoria] = relationship(back_populates="productos")

# src/tienda/__init__.py (dentro de create_app)
from .extensiones import db, migrate
db.init_app(app)
migrate.init_app(app, db)`,
          caption: "Mapped[str | None] hace la columna nullable; Mapped[str], NOT NULL.",
        },
        { type: "h2", text: "Consultas y la sesión" },
        {
          type: "p",
          text: "Flask-SQLAlchemy crea una **sesión** por petición en `db.session` y la cierra al terminar (en el teardown del contexto de la app). La sesión es una unidad de trabajo: acumulas cambios con `add` o `delete` y los confirmas juntos con `commit`. Si algo falla, `rollback` deshace todo lo pendiente.",
        },
        {
          type: "code",
          lang: "python",
          code: `from flask import request
from sqlalchemy.orm import selectinload

@bp.get("/productos")
def listar():
    q = request.args.get("q", "")
    consulta = (
        db.select(Producto)
        .where(Producto.nombre.ilike(f"%{q}%"))          # parametrizado: sin inyección SQL
        .options(selectinload(Producto.categoria))       # evita el problema N+1
        .order_by(Producto.nombre)
    )
    pagina = db.paginate(consulta, page=request.args.get("page", 1, type=int), per_page=20)
    return {
        "items": [{"id": p.id, "nombre": p.nombre, "categoria": p.categoria.nombre} for p in pagina.items],
        "total": pagina.total,
        "paginas": pagina.pages,
    }

@bp.post("/productos")
def crear():
    datos = request.get_json()
    producto = Producto(nombre=datos["nombre"], precio=datos["precio"], categoria_id=datos["categoria_id"])
    db.session.add(producto)
    db.session.commit()
    return {"id": producto.id}, 201

@bp.delete("/productos/<int:producto_id>")
def borrar(producto_id: int):
    producto = db.get_or_404(Producto, producto_id)
    db.session.delete(producto)
    db.session.commit()
    return "", 204`,
        },
        {
          type: "list",
          items: [
            "`db.session.scalars(db.select(M).where(...)).all()` devuelve una lista de objetos; `.first()` el primero o `None`.",
            "`db.get_or_404(M, id)` y `db.first_or_404(select)` responden 404 automáticamente.",
            "`db.paginate(select, page=..., per_page=...)` devuelve un objeto con `items`, `total`, `pages`, `has_next`...",
            "Las relaciones cargan de forma perezosa por defecto: acceder a `p.categoria` en un bucle lanza una consulta por fila. Usa `selectinload` o `joinedload`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca construyas SQL con f-strings ni con `text(f\"... {valor}\")`. Las expresiones de SQLAlchemy y los parámetros enlazados (`text(\"... WHERE id = :id\").bindparams(id=valor)`) escapan los valores por ti.",
        },
        { type: "h2", text: "Transacciones y errores de integridad" },
        {
          type: "code",
          lang: "python",
          code: `from sqlalchemy.exc import IntegrityError

@bp.post("/categorias")
def crear_categoria():
    categoria = Categoria(nombre=request.get_json()["nombre"])
    db.session.add(categoria)
    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()                 # deja la sesión utilizable de nuevo
        return {"error": "la categoría ya existe"}, 409
    return {"id": categoria.id}, 201`,
          caption: "Deja que la restricción unique de la base de datos sea la fuente de verdad, no una consulta previa.",
        },
        {
          type: "p",
          text: "Comprobar primero si existe y luego insertar tiene una condición de carrera: dos peticiones simultáneas pueden pasar la comprobación. La restricción en la base de datos es la única garantía real; captura `IntegrityError`, haz `rollback` y traduce el error a un 409.",
        },
        { type: "h2", text: "Migraciones con Flask-Migrate" },
        {
          type: "p",
          text: "`db.create_all()` crea tablas que no existen, pero nunca modifica las existentes. En cuanto tengas datos reales necesitas **migraciones**: scripts versionados que llevan el esquema de una versión a otra. Flask-Migrate añade el grupo de comandos `flask db`.",
        },
        {
          type: "code",
          lang: "bash",
          code: `flask --app tienda db init                         # una vez: crea la carpeta migrations/
flask --app tienda db migrate -m "añade descripcion a producto"
# revisa el archivo generado en migrations/versions/ antes de aplicarlo
flask --app tienda db upgrade                      # aplica las migraciones pendientes
flask --app tienda db downgrade                    # revierte la última`,
        },
        {
          type: "p",
          text: "Alembic detecta automáticamente columnas y tablas nuevas o eliminadas, pero no todo: renombrar una columna lo interpreta como borrar y crear, perdiendo datos. Por eso **revisa siempre** el script generado, versiónalo junto al código y ejecuta `flask db upgrade` como paso del despliegue. En tablas grandes, separa los cambios destructivos en varias migraciones (añadir columna nueva, copiar datos, desplegar código, borrar la antigua) para no bloquear la base en producción.",
        },
      ],
      keyTakeaways: [
        "Usa el estilo de SQLAlchemy 2.0: `Mapped`, `mapped_column` y `db.select()`.",
        "`db.session` es una unidad de trabajo por petición: `add`, `commit` y `rollback`.",
        "Evita el N+1 con `selectinload` y pagina con `db.paginate`.",
        "Nunca construyas SQL con f-strings; deja que SQLAlchemy enlace los parámetros.",
        "Versiona el esquema con `flask db migrate` y revisa cada migración antes de `upgrade`.",
      ],
    },
    {
      slug: "flask-sesiones-y-autenticacion-con-flask-login",
      title: "Sesiones y autenticación con Flask-Login",
      summary:
        "Entiende la sesión firmada de Flask, guarda contraseñas con hash seguro e implementa login, logout y rutas protegidas con Flask-Login.",
      skillId: "flask",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "HTTP no tiene memoria: cada petición llega sola. Para saber que dos peticiones vienen del mismo usuario, Flask ofrece `session`, un diccionario que persiste entre peticiones. Por defecto, Flask guarda la sesión **en una cookie firmada** con `SECRET_KEY`: el navegador la almacena y la envía en cada petición, y Flask verifica la firma para detectar cualquier manipulación.",
        },
        { type: "h2", text: "Cómo funciona la sesión de Flask" },
        {
          type: "list",
          items: [
            "La cookie está **firmada, no cifrada**: cualquiera puede decodificarla y leer su contenido, pero no modificarlo sin la clave. Nunca guardes en ella datos sensibles.",
            "Su tamaño está limitado (unos 4 KB en la práctica); guarda identificadores, no objetos grandes.",
            "Con `session.permanent = True` dura `PERMANENT_SESSION_LIFETIME` (31 días por defecto); si no, hasta cerrar el navegador.",
            "Para sesiones en el servidor (Redis, base de datos) existe la extensión Flask-Session; permiten invalidar sesiones desde el backend.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si alguien obtiene tu `SECRET_KEY`, puede fabricar cookies de sesión válidas y suplantar a cualquier usuario, incluido un administrador. Trátala como la contraseña más importante del sistema.",
        },
        { type: "h2", text: "Contraseñas: hash, nunca texto plano" },
        {
          type: "p",
          text: "Werkzeug incluye `generate_password_hash` y `check_password_hash`, que usan por defecto un algoritmo lento con sal (scrypt en versiones actuales). Alternativas robustas son Argon2 o bcrypt con sus librerías. Lo que nunca debes hacer es guardar la contraseña en texto plano ni con un hash rápido como SHA-256 sin más.",
        },
        { type: "h2", text: "Flask-Login paso a paso" },
        {
          type: "p",
          text: "**Flask-Login** gestiona el ciclo de autenticación: recordar qué usuario está en la sesión, cargarlo en cada petición, proteger vistas y la opción \"recordarme\". No se ocupa de cómo verificas las credenciales ni de los permisos: eso lo decides tú.",
        },
        {
          type: "code",
          lang: "python",
          code: `# extensiones.py
from flask_login import LoginManager
login_manager = LoginManager()
login_manager.login_view = "auth.login"          # adónde redirigir si no hay sesión
login_manager.session_protection = "strong"

# modelos.py
from flask_login import UserMixin
from werkzeug.security import check_password_hash, generate_password_hash

class Usuario(UserMixin, db.Model):
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True)
    hash_clave: Mapped[str] = mapped_column(String(255))

    def fijar_clave(self, clave: str) -> None:
        self.hash_clave = generate_password_hash(clave)

    def verificar_clave(self, clave: str) -> bool:
        return check_password_hash(self.hash_clave, clave)

@login_manager.user_loader
def cargar_usuario(user_id: str) -> Usuario | None:
    return db.session.get(Usuario, int(user_id))   # se llama en cada petición`,
        },
        {
          type: "code",
          lang: "python",
          code: `# auth/__init__.py
from urllib.parse import urlsplit
from flask import Blueprint, flash, redirect, render_template, request, url_for
from flask_login import current_user, login_required, login_user, logout_user

bp = Blueprint("auth", __name__, url_prefix="/auth")

@bp.route("/login", methods=["GET", "POST"])
def login():
    if current_user.is_authenticated:
        return redirect(url_for("catalogo.indice"))
    if request.method == "POST":
        email = request.form.get("email", "").strip().lower()
        usuario = db.session.scalar(db.select(Usuario).where(Usuario.email == email))
        if usuario is None or not usuario.verificar_clave(request.form.get("clave", "")):
            flash("Email o contraseña incorrectos", "error")   # mismo mensaje en ambos casos
            return render_template("auth/login.html"), 401
        login_user(usuario, remember=bool(request.form.get("recordarme")))
        destino = request.args.get("next", "")
        if not destino.startswith("/") or urlsplit(destino).netloc or "\\\\" in destino:
            destino = url_for("catalogo.indice")               # evita open redirect
        return redirect(destino)
    return render_template("auth/login.html")

@bp.post("/logout")
@login_required
def logout():
    logout_user()
    return redirect(url_for("auth.login"))

@bp.get("/perfil")
@login_required
def perfil():
    return render_template("auth/perfil.html", usuario=current_user)`,
          caption: "login_required redirige a login_view y añade ?next= con la página pedida.",
        },
        {
          type: "p",
          text: "Fíjate en tres detalles de seguridad. Primero, el mensaje de error es idéntico si el email no existe o la contraseña es incorrecta, para no revelar qué cuentas existen. Segundo, el parámetro `next` se valida para que solo apunte a rutas internas: de lo contrario, un atacante podría usar tu login para redirigir a una web de phishing (*open redirect*). Tercero, el logout es un `POST`, protegido con CSRF, para que una imagen en otra web no pueda cerrar la sesión de tus usuarios.",
        },
        { type: "h2", text: "Más allá del login" },
        {
          type: "list",
          items: [
            "Limita los intentos de login por IP y por cuenta con Flask-Limiter para frenar ataques de fuerza bruta.",
            "Para permisos, añade roles al modelo y un decorador propio (`@requiere_rol(\"admin\")`) que lance 403.",
            "Para APIs consumidas por otros servicios, usa tokens (API keys o JWT de vida corta) en la cabecera `Authorization` en lugar de cookies de sesión.",
            "Considera delegar la identidad en un proveedor OIDC (Google, Entra ID, Keycloak) con Authlib cuando el proyecto lo justifique.",
          ],
        },
      ],
      keyTakeaways: [
        "La sesión de Flask es una cookie firmada, no cifrada: no guardes secretos en ella.",
        "Guarda contraseñas con hash lento y con sal (`generate_password_hash`, Argon2 o bcrypt).",
        "Flask-Login aporta `user_loader`, `login_user`, `login_required` y `current_user`.",
        "Valida el parámetro `next` para evitar open redirects y usa mensajes de error genéricos.",
        "Haz el logout por POST y limita los intentos de login.",
      ],
    },
    {
      slug: "flask-apis-rest-json",
      title: "APIs REST con Flask: JSON, validación y paginación",
      summary:
        "Diseña APIs REST con Flask: recursos y verbos, validación de entrada, errores JSON consistentes, paginación, autenticación por token y CORS.",
      skillId: "flask",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Flask es una base excelente para APIs JSON: devolver un `dict` ya produce JSON, y la ligereza del framework encaja con servicios pequeños y especializados. Pero una API profesional necesita más que serializar diccionarios: contratos claros, validación estricta, errores consistentes, paginación y autenticación. Esta lección arma esas piezas con Flask puro y te indica qué extensiones las automatizan.",
        },
        { type: "h2", text: "Recursos, verbos y códigos" },
        {
          type: "list",
          items: [
            "Nombra recursos en plural y con sustantivos: `/api/v1/pedidos`, `/api/v1/pedidos/42`.",
            "`GET` lee (seguro e idempotente), `POST` crea, `PUT` reemplaza, `PATCH` modifica parcialmente y `DELETE` elimina.",
            "Responde 201 con `Location` al crear, 204 al borrar, 400 o 422 ante datos inválidos, 404 si no existe y 409 en conflictos.",
            "Versiona desde el principio (`/api/v1`) con un blueprint por versión.",
          ],
        },
        { type: "h2", text: "Validar la entrada" },
        {
          type: "p",
          text: "Nunca confíes en el cuerpo de la petición. Valida tipos, rangos y campos obligatorios en el borde, antes de tocar la base de datos, y devuelve **todos** los errores a la vez para que el cliente pueda corregirlos de una sola pasada. Para APIs grandes, Pydantic o marshmallow describen los esquemas de forma declarativa; aquí ves el mecanismo con Python puro.",
        },
        {
          type: "code",
          lang: "python",
          code: `from flask import Blueprint, request, url_for
from werkzeug.exceptions import HTTPException

bp = Blueprint("api", __name__, url_prefix="/api/v1")

class ErrorValidacion(Exception):
    def __init__(self, errores: dict[str, str]) -> None:
        super().__init__("Datos inválidos")
        self.errores = errores

def validar_pedido(datos: object) -> dict:
    if not isinstance(datos, dict):
        raise ErrorValidacion({"_": "se esperaba un objeto JSON"})
    errores: dict[str, str] = {}
    cliente_id = datos.get("cliente_id")
    if not isinstance(cliente_id, int) or isinstance(cliente_id, bool) or cliente_id <= 0:
        errores["cliente_id"] = "debe ser un entero positivo"
    lineas = datos.get("lineas")
    if not isinstance(lineas, list) or not lineas:
        errores["lineas"] = "debe ser una lista no vacía"
    if errores:
        raise ErrorValidacion(errores)
    return {"cliente_id": cliente_id, "lineas": lineas}

@bp.errorhandler(ErrorValidacion)
def manejar_validacion(e: ErrorValidacion):
    return {"error": "validacion", "detalles": e.errores}, 422

@bp.errorhandler(HTTPException)
def manejar_http(e: HTTPException):
    return {"error": e.name, "mensaje": e.description}, e.code   # abort(404), 415... lanzados en vistas de la API

@bp.post("/pedidos")
def crear_pedido():
    datos = validar_pedido(request.get_json(silent=True))
    pedido = servicio_pedidos.crear(**datos)
    return pedido.a_dict(), 201, {"Location": url_for(".ver_pedido", pedido_id=pedido.id)}`,
          caption: "Un formato de error único para toda la API simplifica enormemente a los clientes.",
        },
        {
          type: "callout",
          tone: "info",
          text: "En Python, `True` es una instancia de `int`. Si validas con `isinstance(x, int)`, un JSON con `\"cliente_id\": true` pasaría. Exclúyelo explícitamente o usa una librería de validación que lo haga por ti.",
        },
        { type: "h2", text: "Paginación" },
        {
          type: "p",
          text: "Ningún endpoint de listado debería devolver tablas completas. La **paginación por offset** (`?page=3&per_page=20`) es sencilla y permite saltar a cualquier página; limita siempre `per_page` a un máximo. Para colecciones enormes o que cambian mucho, la **paginación por cursor** (`?after=1234`) es más eficiente y estable, porque la consulta usa un índice en lugar de saltar miles de filas.",
        },
        {
          type: "code",
          lang: "python",
          code: `@bp.get("/pedidos")
def listar_pedidos():
    page = max(request.args.get("page", 1, type=int), 1)
    per_page = min(max(request.args.get("per_page", 20, type=int), 1), 100)
    consulta = db.select(Pedido).order_by(Pedido.id.desc())
    pagina = db.paginate(consulta, page=page, per_page=per_page, error_out=False)
    return {
        "items": [p.a_dict() for p in pagina.items],
        "meta": {"page": page, "per_page": per_page, "total": pagina.total, "pages": pagina.pages},
        "links": {
            "next": url_for(".listar_pedidos", page=page + 1, per_page=per_page) if pagina.has_next else None,
            "prev": url_for(".listar_pedidos", page=page - 1, per_page=per_page) if pagina.has_prev else None,
        },
    }`,
        },
        { type: "h2", text: "Autenticación, CORS y documentación" },
        {
          type: "list",
          items: [
            "**Tokens**: lee `request.headers.get(\"Authorization\")`, espera `Bearer <token>` y valídalo en un `before_request` del blueprint. Guarda en la base solo el hash de las API keys y compara con `hmac.compare_digest`.",
            "**CORS**: si un frontend en otro dominio consume tu API, configura Flask-CORS con una lista explícita de orígenes; nunca `*` junto con credenciales.",
            "**Límites**: protege endpoints costosos con Flask-Limiter (por IP o por token).",
            "**Documentación**: extensiones como flask-smorest o APIFlask generan OpenAPI a partir de los esquemas, con validación incluida.",
            "**Errores de enrutamiento**: un 404 o 405 que ocurre antes de llegar a una vista no pasa por los manejadores del blueprint. Regístralos con `app.errorhandler` y responde JSON si `request.path` empieza por `/api/`.",
            "**Idempotencia**: para `POST` críticos como pagos, acepta una cabecera `Idempotency-Key` para que los reintentos no dupliquen operaciones.",
          ],
        },
        {
          type: "p",
          text: "Por último, decide pronto si tu API necesita ser asíncrona. Flask admite vistas `async def` (con el extra `flask[async]`), pero cada petición sigue ocupando un worker: no obtienes la concurrencia masiva de un framework ASGI. Si tu servicio hace sobre todo llamadas a otras APIs con miles de conexiones simultáneas, valora Quart (la versión ASGI de Flask) o FastAPI.",
        },
      ],
      keyTakeaways: [
        "Diseña recursos en plural, usa los verbos HTTP con su semántica y versiona la API.",
        "Valida en el borde y devuelve todos los errores en un formato JSON único.",
        "Registra `errorhandler(HTTPException)` para que la API nunca responda HTML.",
        "Pagina siempre y limita `per_page`; considera cursores para colecciones grandes.",
        "Autentica con tokens, configura CORS explícitamente y limita la tasa de peticiones.",
      ],
    },
    {
      slug: "flask-contextos-hooks-y-manejo-de-errores",
      title: "Contextos, hooks y manejo de errores en Flask",
      summary:
        "Entiende el contexto de aplicación y de petición, current_app y g, los hooks before y after_request, teardown y los manejadores de errores globales.",
      skillId: "flask",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Hay una pregunta que todo desarrollador de Flask se hace tarde o temprano: ¿cómo es posible que `request` sea \"global\" y, aun así, cada petición vea la suya? La respuesta son los **contextos**. Entenderlos explica errores como `Working outside of application context`, te permite escribir código reutilizable fuera de las vistas y es la base para usar bien los hooks y los manejadores de errores.",
        },
        { type: "h2", text: "Contexto de aplicación y de petición" },
        {
          type: "list",
          items: [
            "El **contexto de aplicación** expone `current_app` (la app que atiende) y `g` (un espacio de almacenamiento para la duración del contexto).",
            "El **contexto de petición** expone `request` y `session`. Al empezar una petición, Flask empuja ambos contextos; al terminar, los retira.",
            "Estos objetos son **proxies** basados en `contextvars`: cada hilo o tarea ve su propio valor, por eso son seguros con varios workers e hilos.",
            "Fuera de una petición (un script, un comando CLI, un test) creas el contexto a mano con `with app.app_context():`.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `import sqlite3
from flask import current_app, g

def obtener_db() -> sqlite3.Connection:
    """Una conexión por contexto, creada solo si se necesita."""
    if "db" not in g:
        g.db = sqlite3.connect(current_app.config["DATABASE"])
        g.db.row_factory = sqlite3.Row
    return g.db

def cerrar_db(exc: BaseException | None = None) -> None:
    db = g.pop("db", None)
    if db is not None:
        db.close()

def init_app(app):
    app.teardown_appcontext(cerrar_db)   # se ejecuta siempre al cerrar el contexto

# Uso fuera de una petición, p. ej. en un script de mantenimiento
from tienda import create_app
app = create_app()
with app.app_context():
    print(obtener_db().execute("SELECT COUNT(*) FROM producto").fetchone()[0])`,
          caption: "Patrón clásico: recurso perezoso en g y liberación en teardown_appcontext.",
        },
        {
          type: "callout",
          tone: "info",
          text: "`g` no persiste entre peticiones: vive lo que dura el contexto de aplicación, que en una petición normal es exactamente la petición. Para datos entre peticiones del mismo usuario usa `session`; para datos compartidos, una caché o la base de datos.",
        },
        { type: "h2", text: "Hooks del ciclo de vida" },
        {
          type: "list",
          items: [
            "`before_request`: se ejecuta antes de la vista. Si devuelve un valor distinto de `None`, ese valor es la respuesta y la vista no se llama; útil para autenticación o modo mantenimiento.",
            "`after_request`: recibe la respuesta y debe devolverla (modificada o no). No lo uses para limpieza obligatoria: si una función `after_request` lanza una excepción, las siguientes no se ejecutan.",
            "`teardown_request` y `teardown_appcontext`: se ejecutan siempre, con la excepción como argumento si la hubo. No deben fallar ni modificar la respuesta.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `import logging
import time
import uuid
from flask import g, request

log = logging.getLogger("tienda.http")

def registrar_hooks(app):
    @app.before_request
    def iniciar_traza():
        g.inicio = time.perf_counter()
        g.request_id = request.headers.get("X-Request-ID") or uuid.uuid4().hex

    @app.after_request
    def cabeceras_y_log(resp):
        resp.headers["X-Request-ID"] = g.request_id
        resp.headers.setdefault("X-Content-Type-Options", "nosniff")
        ms = (time.perf_counter() - g.inicio) * 1000
        log.info("%s %s %s %.1fms id=%s", request.method, request.path, resp.status_code, ms, g.request_id)
        return resp`,
        },
        { type: "h2", text: "Manejadores de errores" },
        {
          type: "p",
          text: "`@app.errorhandler(codigo_o_excepcion)` registra una función que convierte un error en respuesta. Puedes registrar códigos HTTP (`404`), excepciones de Werkzeug (`NotFound`), tu jerarquía de excepciones de dominio o `Exception` como último recurso. Flask elige el manejador más específico según la jerarquía de clases. Con `abort(403)` o lanzando `Forbidden()` disparas los errores HTTP desde cualquier punto.",
        },
        {
          type: "code",
          lang: "python",
          code: `from flask import render_template, request
from werkzeug.exceptions import HTTPException

class StockInsuficiente(Exception):
    pass

def registrar_errores(app):
    @app.errorhandler(StockInsuficiente)
    def sin_stock(e):
        return {"error": "stock_insuficiente", "mensaje": str(e)}, 409

    @app.errorhandler(HTTPException)
    def http(e: HTTPException):
        if request.path.startswith("/api/"):
            return {"error": e.name, "mensaje": e.description}, e.code
        return render_template("error.html", error=e), e.code

    @app.errorhandler(Exception)
    def inesperado(e: Exception):
        if isinstance(e, HTTPException):
            return e
        app.logger.exception("Error no controlado")      # traza completa en logs
        return {"error": "interno", "mensaje": "Algo salió mal"}, 500`,
        },
        {
          type: "p",
          text: "El manejador genérico nunca debe devolver la traza ni el mensaje interno al cliente: filtra información de tu sistema a un posible atacante. Regístrala en los logs, envíala a un servicio de errores como Sentry y responde con un mensaje neutro. En modo `TESTING`, Flask propaga las excepciones para que los tests las vean, siempre que no las captures con un manejador de `Exception`.",
        },
        { type: "h2", text: "Señales" },
        {
          type: "p",
          text: "Flask emite **señales** (con la librería blinker) en momentos clave: `request_started`, `request_finished`, `got_request_exception`, `template_rendered`. Permiten suscribirse a eventos sin modificar el código que los emite, y son especialmente útiles en tests (por ejemplo, para capturar qué plantilla se renderizó) y en integraciones de observabilidad.",
        },
      ],
      keyTakeaways: [
        "`current_app`, `g`, `request` y `session` son proxies de contexto, seguros entre hilos.",
        "Fuera de una petición, crea el contexto con `with app.app_context():`.",
        "Usa `g` para recursos por petición y `teardown_appcontext` para liberarlos.",
        "`before_request` puede cortar la petición; `after_request` debe devolver la respuesta.",
        "Registra manejadores por excepción y nunca expongas trazas al cliente.",
      ],
    },
    {
      slug: "flask-testing-con-pytest-y-test-client",
      title: "Testing de aplicaciones Flask con pytest y el test client",
      summary:
        "Prueba tu app Flask con pytest: fixtures con la app factory, test client, sesiones, base de datos aislada, CLI runner y tests de autenticación.",
      skillId: "flask",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Flask facilita mucho el testing gracias a dos piezas: la **application factory**, que te permite crear una app nueva y aislada para cada test, y el **test client** de Werkzeug, que simula peticiones HTTP sin levantar ningún servidor. Los tests resultantes son rápidos, deterministas y prueban la app de punta a punta: rutas, validación, base de datos y respuestas.",
        },
        { type: "h2", text: "Fixtures base en conftest.py" },
        {
          type: "code",
          lang: "python",
          code: `# tests/conftest.py
import pytest
from tienda import create_app
from tienda.extensiones import db
from tienda.modelos import Usuario

@pytest.fixture
def app():
    app = create_app({
        "TESTING": True,
        "SECRET_KEY": "test",
        "SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:",
        "WTF_CSRF_ENABLED": False,       # simplifica los formularios en tests
    })
    with app.app_context():
        db.create_all()
        usuario = Usuario(email="ana@example.com")
        usuario.fijar_clave("clave-segura-123")
        db.session.add(usuario)
        db.session.commit()
        yield app
        db.session.remove()
        db.drop_all()

@pytest.fixture
def client(app):
    return app.test_client()

@pytest.fixture
def runner(app):
    return app.test_cli_runner()`,
          caption: "Cada test recibe una app y una base de datos nuevas: nada se filtra entre tests.",
        },
        {
          type: "p",
          text: "`TESTING=True` hace que las excepciones se propaguen al test en lugar de convertirse en un 500 genérico, de modo que verás la traza real. Con SQLite en memoria los tests vuelan, pero si usas funciones específicas de PostgreSQL (JSONB, `ON CONFLICT`, búsquedas de texto), ejecuta al menos la suite de integración contra un PostgreSQL real, por ejemplo con un contenedor en la CI.",
        },
        { type: "h2", text: "Probar rutas y APIs" },
        {
          type: "code",
          lang: "python",
          code: `# tests/test_api.py
def test_salud(client):
    resp = client.get("/salud")
    assert resp.status_code == 200
    assert resp.json == {"estado": "ok"}

def test_crear_pedido_valida_campos(client):
    resp = client.post("/api/v1/pedidos", json={"cliente_id": "x", "lineas": []})
    assert resp.status_code == 422
    assert set(resp.json["detalles"]) == {"cliente_id", "lineas"}

def test_crear_pedido_devuelve_location(client):
    resp = client.post("/api/v1/pedidos", json={"cliente_id": 1, "lineas": [{"sku": "A1", "cantidad": 2}]})
    assert resp.status_code == 201
    assert resp.headers["Location"].startswith("/api/v1/pedidos/")

def test_ruta_inexistente_responde_json(client):
    resp = client.get("/api/v1/no-existe")
    assert resp.status_code == 404
    assert resp.is_json`,
        },
        {
          type: "list",
          items: [
            "`client.get/post/put/delete(...)` aceptan `json=`, `data=` (formularios), `query_string=`, `headers=` y `follow_redirects=True`.",
            "La respuesta expone `status_code`, `headers`, `json`, `text` y `data` (bytes).",
            "`with client:` mantiene el contexto de la última petición abierto, para inspeccionar `request` o `session` tras la llamada.",
            "`client.session_transaction()` permite preparar o leer la sesión directamente.",
          ],
        },
        { type: "h2", text: "Autenticación y sesión" },
        {
          type: "code",
          lang: "python",
          code: `# tests/test_auth.py
from flask import session

def login(client, email="ana@example.com", clave="clave-segura-123"):
    return client.post("/auth/login", data={"email": email, "clave": clave})

def test_login_correcto_redirige(client):
    resp = login(client)
    assert resp.status_code == 302
    with client:
        client.get("/auth/perfil")
        assert session["_user_id"] == "1"       # clave que usa Flask-Login

def test_login_incorrecto(client):
    resp = login(client, clave="mala")
    assert resp.status_code == 401
    assert "incorrectos" in resp.text

def test_perfil_requiere_login(client):
    resp = client.get("/auth/perfil")
    assert resp.status_code == 302
    assert "/auth/login" in resp.headers["Location"]

def test_redireccion_externa_bloqueada(client):
    resp = client.post("/auth/login?next=https://phishing.example", data={"email": "ana@example.com", "clave": "clave-segura-123"})
    assert "phishing" not in resp.headers["Location"]`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Escribe tests para tus controles de seguridad: que las rutas protegidas exijan login, que un usuario no pueda leer pedidos ajenos (IDOR) y que el parámetro `next` no permita redirecciones externas. Son los tests que más valor aportan y los que antes se rompen en un refactor.",
        },
        { type: "h2", text: "Aislar la base de datos entre tests" },
        {
          type: "p",
          text: "Crear y destruir el esquema en cada test es simple y fiable con SQLite en memoria. Con un PostgreSQL real resulta lento, y la alternativa habitual es crear el esquema una vez por sesión de tests y envolver cada test en una transacción que se deshace al terminar. Elijas lo que elijas, la regla es la misma: ningún test debe depender de datos que dejó otro, y la suite debe pasar en cualquier orden, también en paralelo con `pytest-xdist`.",
        },
        { type: "h2", text: "Parametrizar reglas de acceso" },
        {
          type: "code",
          lang: "python",
          code: `import pytest

@pytest.mark.parametrize(
    ("metodo", "ruta"),
    [("get", "/auth/perfil"), ("get", "/admin/"), ("post", "/auth/logout")],
)
def test_rutas_protegidas_sin_sesion(client, metodo, ruta):
    resp = getattr(client, metodo)(ruta)
    assert resp.status_code in (302, 401, 403)`,
          caption: "Una sola función cubre todas las rutas protegidas; añadir una nueva es añadir una fila.",
        },
        { type: "h2", text: "Comandos CLI y otras piezas" },
        {
          type: "p",
          text: "Si defines comandos con `@app.cli.command()`, pruébalos con `runner.invoke(args=[\"cargar-datos\", \"--dry-run\"])` y revisa `result.output` y `result.exit_code`. Para servicios externos (pasarela de pagos, email) inyecta un cliente falso en `app.extensions` o en la configuración, o parchea con `monkeypatch`. Y mide la cobertura con `pytest --cov=tienda`, prestando atención a las ramas de error: suelen ser las menos probadas y las más delicadas.",
        },
        {
          type: "p",
          text: "Por último, añade una prueba de humo del despliegue: tras arrancar el contenedor en la CI, una petición a `/salud` que verifique 200. Cuesta minutos configurarla y detecta errores de configuración, dependencias faltantes o migraciones rotas antes de que lleguen a producción.",
        },
      ],
      keyTakeaways: [
        "La app factory permite una app y una base de datos nuevas por test.",
        "`app.test_client()` simula peticiones sin servidor; usa `json=` y revisa `resp.json`.",
        "`TESTING=True` propaga las excepciones para ver la traza real.",
        "Prueba explícitamente login, permisos y redirecciones: son controles de seguridad.",
        "Usa `test_cli_runner()` para comandos y una prueba de humo en la CI.",
      ],
    },
    {
      slug: "flask-seguridad-y-despliegue-con-gunicorn",
      title: "Seguridad y despliegue de Flask con Gunicorn",
      summary:
        "Protege tu app Flask con CSRF, cookies seguras, cabeceras y SECRET_KEY robusta, y despliégala con Gunicorn detrás de un proxy inverso.",
      skillId: "flask",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Flask te da libertad, y eso incluye la libertad de olvidar protecciones que otros frameworks activan por defecto. Antes de publicar, recorre una lista concreta: CSRF, cookies, cabeceras, secretos, validación, dependencias y un servidor de producción bien configurado. Esta lección reúne esa lista y la convierte en código.",
        },
        { type: "h2", text: "CSRF: peticiones que el usuario no quiso hacer" },
        {
          type: "p",
          text: "En un ataque **CSRF**, una web maliciosa hace que el navegador de tu usuario envíe un formulario a tu app; como el navegador adjunta la cookie de sesión, la petición parece legítima. Flask no protege contra CSRF por sí solo. La solución estándar es **Flask-WTF**: `CSRFProtect` exige un token secreto en cada petición que modifica estado (`POST`, `PUT`, `PATCH`, `DELETE`).",
        },
        {
          type: "code",
          lang: "python",
          code: `# extensiones.py
from flask_wtf.csrf import CSRFProtect
csrf = CSRFProtect()

# create_app()
csrf.init_app(app)

# API autenticada por token (sin cookies): se puede eximir del CSRF
from .api import bp as api_bp
csrf.exempt(api_bp)`,
        },
        {
          type: "code",
          lang: "html",
          code: `<form method="post" action="{{ url_for('auth.logout') }}">
  <input type="hidden" name="csrf_token" value="{{ csrf_token() }}">
  <button type="submit">Cerrar sesión</button>
</form>

{# Para fetch/htmx: expón el token y envíalo en la cabecera X-CSRFToken #}
<meta name="csrf-token" content="{{ csrf_token() }}">`,
        },
        {
          type: "p",
          text: "Solo exime del CSRF las rutas que **no** usan cookies para autenticarse, como una API que exige `Authorization: Bearer`. La cookie con `SameSite=Lax` añade una segunda capa, porque el navegador no la envía en POST entre sitios, pero no sustituye al token.",
        },
        { type: "h2", text: "Sesiones, cookies y SECRET_KEY" },
        {
          type: "list",
          items: [
            "`SECRET_KEY` larga y aleatoria (`secrets.token_hex(32)`), distinta por entorno y fuera del repositorio.",
            "`SESSION_COOKIE_SECURE=True`: la cookie solo viaja por HTTPS.",
            "`SESSION_COOKIE_HTTPONLY=True` (por defecto): JavaScript no puede leerla, lo que limita el daño de un XSS.",
            "`SESSION_COOKIE_SAMESITE=\"Lax\"` y una `PERMANENT_SESSION_LIFETIME` razonable.",
            "Llama a `session.clear()` al cerrar sesión y también justo antes de `login_user`, para no arrastrar datos de una sesión anterior.",
          ],
        },
        { type: "h2", text: "Cabeceras y otras defensas" },
        {
          type: "p",
          text: "Añade cabeceras de seguridad en un `after_request` o con la extensión Flask-Talisman: `Content-Security-Policy` para restringir de dónde se cargan scripts, `Strict-Transport-Security` para forzar HTTPS, `X-Content-Type-Options: nosniff` y `frame-ancestors` en la CSP para impedir clickjacking. Limita el tamaño de las peticiones con `MAX_CONTENT_LENGTH`, sanea los nombres de archivos subidos con `werkzeug.utils.secure_filename` y sírvelos con `send_from_directory`, que impide salir de la carpeta indicada.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca despliegues con `debug=True` ni con `flask run`. El depurador interactivo permite ejecutar código en tu servidor, y el servidor de desarrollo no está diseñado para tráfico real ni para resistir ataques.",
        },
        { type: "h2", text: "Gunicorn: el servidor WSGI de producción" },
        {
          type: "p",
          text: "**Gunicorn** es el servidor WSGI más usado para Flask en Linux. Arranca un proceso maestro que gestiona varios **workers**, cada uno ejecutando tu app. Puede invocar directamente tu factory con la sintaxis `\"tienda:create_app()\"`.",
        },
        {
          type: "code",
          lang: "bash",
          code: `uv add gunicorn

# 4 workers síncronos, timeout de 30 s, logs a stdout
gunicorn "tienda:create_app()" \\
  --bind 0.0.0.0:8000 \\
  --workers 4 \\
  --timeout 30 \\
  --access-logfile - \\
  --max-requests 1000 --max-requests-jitter 100`,
          caption: "max-requests recicla workers periódicamente para contener fugas de memoria.",
        },
        {
          type: "list",
          items: [
            "Punto de partida para workers síncronos: `2 × núcleos + 1`, y ajusta midiendo latencia y memoria.",
            "Para cargas con mucha E/S, prueba `--worker-class gthread --threads 4`; asegúrate de que tu código es seguro entre hilos.",
            "Pon delante un **proxy inverso** (Nginx, Caddy o el balanceador de tu nube) que termine TLS, sirva estáticos y amortigüe clientes lentos.",
            "Detrás de un proxy, envuelve la app con `ProxyFix` de Werkzeug para que `request.remote_addr`, el esquema y el host reflejen al cliente real.",
            "Ejecuta `flask db upgrade` como paso del despliegue, antes de arrancar los nuevos workers.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `from werkzeug.middleware.proxy_fix import ProxyFix

def create_app():
    app = Flask(__name__)
    # ...configuración, extensiones y blueprints...
    if app.config.get("DETRAS_DE_PROXY"):
        # confía en exactamente 1 proxy: el nuestro
        app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)
    return app`,
        },
        {
          type: "p",
          text: "En contenedores, usa una imagen slim con un usuario no root, instala dependencias desde el lockfile y define un endpoint `/salud` para los health checks del orquestador. Envía logs a stdout en formato estructurado, captura errores con Sentry o similar y audita dependencias con `pip-audit` en la CI. La seguridad no es un paso final: es una lista que repasas en cada release.",
        },
      ],
      keyTakeaways: [
        "Activa `CSRFProtect` de Flask-WTF y exime solo APIs autenticadas por token.",
        "Cookies con `Secure`, `HttpOnly` y `SameSite`, y una `SECRET_KEY` robusta fuera del repo.",
        "Añade cabeceras de seguridad (CSP, HSTS, nosniff) y limita `MAX_CONTENT_LENGTH`.",
        "Despliega con Gunicorn detrás de un proxy inverso y configura `ProxyFix` con el número exacto de proxies.",
        "Nunca uses `debug=True` ni `flask run` en producción.",
      ],
    },
  ],
};

export default track;
