import type { Lesson } from "../../types";

/** Flask (formato guiado): lecciones 9–16. Ver docs/curriculum/flask.md */
const lessons: Lesson[] = [
  {
    slug: "flask-app-factory",
    title: "La application factory: create_app()",
    summary: "Estructura un proyecto Flask con una función create_app() y extensiones sin app, para tener configuraciones distintas y evitar imports circulares.",
    skillId: "flask",
    level: "intermedio",
    minutes: 8,
    module: "Organizar una app que crece",
    objective: "estructurar un proyecto con `create_app()` y extensiones sin app, evitando imports circulares.",
    blocks: [
      {
        type: "p",
        text: "Tu `app.py` ya tiene cuarenta rutas. Quieres escribir tests, pero cada test usaría la misma app con la misma base de datos que usas para desarrollar. Y cuando separas el código en varios archivos, aparece un error raro: «cannot import name 'app' from partially initialized module».",
      },
      {
        type: "p",
        text: "Los dos problemas tienen la misma raíz: la app es una variable global que se crea apenas alguien importa el archivo. No puedes tener dos versiones de ella, y cualquier archivo que la necesite queda atado a ese módulo.",
      },
      {
        type: "term",
        term: "Application factory",
        definition: "una función, por convención `create_app()`, que construye, configura y devuelve una app nueva cada vez que la llamas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una app global es un único pastel hecho de antemano: todos comen del mismo. La factory es la receta: cada vez que la sigues sale un pastel nuevo, y puedes hacer uno sin azúcar para los tests y otro completo para producción.",
      },
      { type: "h2", text: "La factory por dentro" },
      {
        type: "code",
        lang: "python",
        code: `# src/tienda/__init__.py
from flask import Flask

def create_app(config: dict | None = None) -> Flask:
    app = Flask(__name__)
    app.config.from_mapping(SECRET_KEY="dev")   # valores por defecto
    if config:
        app.config.update(config)               # p. ej. {"TESTING": True}

    from .extensiones import db                 # imports adentro: sin ciclos
    db.init_app(app)

    from . import catalogo
    app.register_blueprint(catalogo.bp)
    return app`,
        caption: "Cada llamada a `create_app()` devuelve una app nueva con su propia configuración.",
      },
      {
        type: "p",
        text: "Con la factory, el comando para arrancar es `flask --app tienda run --debug`. Flask busca en el paquete `tienda` una función llamada `create_app` y la llama por ti. Un test, en cambio, puede llamar `create_app({\"TESTING\": True})` y obtener una app aislada.",
      },
      {
        type: "check",
        question: "¿Cuál es la principal ventaja de la factory para los tests?",
        options: [
          "Que los tests corren más rápido, porque Flask cachea la app creada por la factory y la reutiliza.",
          "Que cada test puede crear su propia app con una configuración distinta, como una base de datos de prueba.",
          "Que ya no hace falta escribir tests de las rutas, porque la factory las verifica al registrarlas.",
        ],
        answer: 1,
        explanation: "La factory no hace nada mágico con la velocidad: te deja crear apps nuevas a pedido. Así cada test usa su configuración y no toca los datos de desarrollo.",
      },
      { type: "h2", text: "Extensiones sin app" },
      {
        type: "p",
        text: "Las extensiones, como la de base de datos, necesitan una app. Si las creas con `SQLAlchemy(app)`, vuelves a depender de la variable global. El patrón es crearlas **vacías** en su propio archivo y conectarlas dentro de la factory con `init_app`.",
      },
      {
        type: "term",
        term: "Import circular",
        definition: "cuando el archivo A importa al B y el B importa al A. Python se encuentra con uno de los dos a medio cargar y lanza un error.",
      },
      {
        type: "code",
        lang: "python",
        code: `# src/tienda/extensiones.py: no importa ningún otro archivo de la app
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()      # todavía no sabe a qué app pertenece

# src/tienda/modelos.py importa db desde aquí, no desde __init__.py
# create_app() hace db.init_app(app) para conectarlos`,
      },
      {
        type: "diagram",
        caption: "Las flechas van en una sola dirección: nadie importa la app, así que no hay ciclos.",
        layout: "flow",
        nodes: [
          { label: "extensiones.py", sub: "db = SQLAlchemy()" },
          { label: "modelos.py", sub: "importa db" },
          { label: "catalogo/", sub: "importa modelos y db" },
          { label: "create_app()", sub: "init_app y registra todo", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Si una vista necesita la app, por ejemplo para leer la configuración, no la importa: usa `current_app`, que apunta a la app que está atendiendo la petición. Lo verás con detalle en la lección de contextos.",
      },
      {
        type: "list",
        items: [
          "`src/tienda/__init__.py`: la factory `create_app()`.",
          "`extensiones.py`: las extensiones creadas sin app.",
          "`modelos.py`: las tablas de la base de datos.",
          "Una carpeta por área (`catalogo/`, `auth/`) y `tests/` aparte.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `from tienda import app` en un archivo nuevo, por costumbre. Con la factory ya no existe una variable `app` en el paquete. Usa `current_app` dentro de las vistas, o recibe la app como argumento en funciones de registro.",
      },
      {
        type: "try",
        prompt: "Tu `modelos.py` hace `from tienda import db`, y `tienda/__init__.py` importa `modelos` al principio. Al arrancar aparece un import circular. ¿Cómo lo arreglas?",
        answer: "Mueve `db = SQLAlchemy()` a `extensiones.py`, haz que `modelos.py` lo importe desde ahí, y deja que `__init__.py` importe los módulos dentro de `create_app()`. Así `modelos.py` ya no depende del paquete que lo está importando.",
      },
      {
        type: "check",
        question: "¿Por qué los blueprints se importan dentro de `create_app()` y no al principio del archivo?",
        options: [
          "Porque Python no permite imports al principio de `__init__.py` cuando el archivo define una función.",
          "Para que el paquete se pueda importar sin cargar todavía módulos que, a su vez, importan cosas del paquete.",
          "Porque así Flask los registra más rápido: los imports dentro de funciones se cachean y la app arranca en menos tiempo.",
        ],
        answer: 1,
        explanation: "Importar dentro de la función retrasa la carga hasta que la factory se ejecuta, cuando todo el paquete ya está listo. Eso corta el ciclo que provocaría un import al inicio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La factory registra blueprints, pero todavía no viste qué son. En la próxima lección vas a dividir la app en áreas, como catálogo y administración, cada una con sus rutas.",
      },
    ],
    keyTakeaways: [
      "`create_app()` construye una app nueva por llamada: una para tests, otra para producción.",
      "`flask --app paquete run` encuentra y llama la factory automáticamente.",
      "Crea las extensiones sin app en un archivo propio y conéctalas con `init_app`.",
      "Importa los blueprints dentro de la factory y usa `current_app` en lugar de importar la app.",
    ],
  },
  {
    slug: "flask-blueprints",
    title: "Blueprints: dividir la app por áreas",
    summary: "Reparte las rutas de Flask en blueprints con prefijo, construye sus URLs con url_for y protege un área completa con before_request.",
    skillId: "flask",
    level: "intermedio",
    minutes: 9,
    module: "Organizar una app que crece",
    objective: "repartir rutas en blueprints con prefijo, construir sus URLs con `url_for` y proteger un área completa.",
    blocks: [
      {
        type: "p",
        text: "En tu tienda trabajan tres personas: una en el catálogo, otra en el panel de administración y otra en la API para la app móvil. Si todo vive en un archivo, se pisan los cambios todo el tiempo y nadie sabe qué rutas son de quién.",
      },
      {
        type: "term",
        term: "Blueprint",
        definition: "un grupo de rutas, plantillas y reglas de Flask que se define por separado y se registra en la app, normalmente con un prefijo de dirección como `/admin`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un blueprint es como un departamento de un centro comercial. Cada local arma su vidriera por su cuenta, y el centro comercial le asigna un piso y un número. El local no funciona sin el edificio, pero se puede diseñar sin pensar en los demás.",
      },
      { type: "h2", text: "Definir y registrar" },
      {
        type: "code",
        lang: "python",
        code: `# src/tienda/catalogo/__init__.py
from flask import Blueprint, render_template, url_for

bp = Blueprint("catalogo", __name__, url_prefix="/catalogo")

@bp.get("/")
def indice():
    return render_template("catalogo/indice.html")

@bp.get("/<int:producto_id>")
def detalle(producto_id: int):
    volver = url_for(".indice")          # el punto = este mismo blueprint
    return {"id": producto_id, "volver": volver}

# dentro de create_app():  app.register_blueprint(bp)`,
        caption: "Las rutas se declaran sobre `bp` en lugar de `app`.",
      },
      {
        type: "p",
        text: "El primer argumento, `\"catalogo\"`, es el nombre del blueprint, y pasa a formar parte del endpoint de cada vista: `detalle` se convierte en `catalogo.detalle`. El `url_prefix` se suma delante de cada ruta, así que `/<int:producto_id>` termina siendo `/catalogo/7`.",
      },
      {
        type: "compare",
        caption: "Cómo se construyen las URLs de un blueprint",
        columns: ["Endpoint", "Dirección generada"],
        rows: [
          { label: "`url_for(\"catalogo.indice\")`", values: ["`catalogo.indice`", "`/catalogo/`"] },
          { label: "`url_for(\"catalogo.detalle\", producto_id=7)`", values: ["`catalogo.detalle`", "`/catalogo/7`"] },
          { label: "`url_for(\".detalle\", producto_id=7)` dentro del blueprint", values: ["`catalogo.detalle`", "`/catalogo/7`"] },
        ],
      },
      {
        type: "check",
        question: "Moviste la vista `detalle` de la app a un blueprint llamado `catalogo`. Ahora `url_for(\"detalle\", producto_id=3)` falla con `BuildError`. ¿Por qué?",
        options: [
          "Porque los blueprints no admiten variables de ruta.",
          "Porque el endpoint ahora es `catalogo.detalle`, no `detalle`.",
          "Porque hay que reiniciar Flask para que encuentre la vista.",
        ],
        answer: 1,
        explanation: "Dentro de un blueprint, el endpoint lleva su nombre delante. Usa `url_for(\"catalogo.detalle\", ...)` desde cualquier lugar, o `url_for(\".detalle\", ...)` desde el mismo blueprint.",
      },
      { type: "h2", text: "Reglas para un área completa" },
      {
        type: "p",
        text: "Los blueprints también tienen sus propios **hooks**: funciones que se ejecutan antes o después de cada vista del grupo. Con `@bp.before_request` puedes exigir que quien entre al panel sea administrador, una sola vez, para todas sus rutas.",
      },
      {
        type: "code",
        lang: "python",
        code: `from flask import Blueprint, abort, session

bp = Blueprint("admin", __name__, url_prefix="/admin")

@bp.before_request
def solo_administradores():
    if not session.get("es_admin"):
        abort(403)          # vale para TODAS las rutas de /admin

@bp.get("/")
def panel():
    return "Panel de administración"`,
        caption: "Más adelante reemplazarás `session.get` por el usuario de Flask-Login.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El `before_request` de un blueprint solo protege sus rutas. Si alguien agrega una vista de administración directamente en la app o en otro blueprint, queda sin protección. Mantén todas las rutas sensibles dentro del blueprint protegido y escribe un test que lo compruebe.",
      },
      {
        type: "p",
        text: "El prefijo también se puede fijar al registrar: `app.register_blueprint(api_bp, url_prefix=\"/api/v1\")`. Y un blueprint puede registrar a otros, por ejemplo uno `api` que agrupa `pedidos` y `productos`. Sus endpoints se encadenan como `api.pedidos.listar`.",
      },
      {
        type: "try",
        prompt: "Organiza la tienda en blueprints: catálogo público, carrito, login y administración. ¿Qué nombre y qué prefijo le darías a cada uno?",
        answer: "Una opción: `catalogo` en `/catalogo`, `carrito` en `/carrito`, `auth` en `/auth` y `admin` en `/admin`. Lo importante es que cada uno se explique en una frase y que borrar uno no rompa a los demás.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Guarda las plantillas de cada blueprint en una subcarpeta con su nombre, como `templates/catalogo/indice.html`. Todas las plantillas comparten un mismo espacio, y así dos `indice.html` no chocan.",
      },
      {
        type: "check",
        question: "El blueprint `api` se registra con `url_prefix=\"/api/v1\"` y tiene la ruta `/pedidos`. ¿Qué dirección atiende?",
        options: ["`/pedidos`", "`/api/v1/pedidos`", "`/api/pedidos/v1`"],
        answer: 1,
        explanation: "El prefijo se pone delante de cada ruta del blueprint. Por eso es fácil versionar una API: el mismo código bajo `/api/v1`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya está organizada. Falta que se comporte distinto en tu compu y en producción sin cambiar el código. En la próxima lección vas a configurarla por entorno y a manejar secretos. Si quieres practicar los endpoints con nombre, prueba el ejercicio de registro de blueprints y `url_for`.",
      },
    ],
    keyTakeaways: [
      "Un blueprint agrupa rutas de un área y se registra en la app con un prefijo.",
      "Los endpoints llevan el nombre del blueprint: `catalogo.detalle`, o `.detalle` desde adentro.",
      "`@bp.before_request` aplica una regla a todas las rutas del blueprint.",
      "Un buen blueprint se explica en una frase y se puede quitar sin romper a los demás.",
    ],
    practice: ["flask-registro-de-blueprints-y-url-for"],
  },
  {
    slug: "flask-configuracion-y-secretos",
    title: "Configuración por entorno y secretos",
    summary: "Carga la configuración de Flask en capas, léela desde variables de entorno y mantén SECRET_KEY y contraseñas fuera del repositorio.",
    skillId: "flask",
    level: "intermedio",
    minutes: 8,
    module: "Organizar una app que crece",
    objective: "cargar la configuración en capas, leer variables de entorno y mantener `SECRET_KEY` fuera del repositorio.",
    blocks: [
      {
        type: "p",
        text: "En tu compu la tienda usa una base SQLite. En producción usa PostgreSQL, con otra contraseña y cookies que solo viajan por HTTPS. Si cambias esos valores en el código antes de cada despliegue, tarde o temprano subes la contraseña de producción al repositorio.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor con nombre que el sistema operativo o la plataforma de despliegue le entrega a tu programa al arrancar, como `DATABASE_URL`, sin que esté escrito en el código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El código es como un electrodoméstico y la configuración, como el enchufe. La misma licuadora funciona en cualquier casa; lo que cambia es dónde la conectas. No fabricas una licuadora distinta para cada cocina.",
      },
      { type: "h2", text: "app.config y sus fuentes" },
      {
        type: "p",
        text: "Flask guarda la configuración en `app.config`, un diccionario con métodos para cargarla desde varias fuentes. Cada fuente sobrescribe a la anterior, así que el **orden** importa:",
      },
      {
        type: "code",
        lang: "python",
        code: `from flask import Flask

class Base:
    SESSION_COOKIE_SAMESITE = "Lax"
    MAX_CONTENT_LENGTH = 5 * 1024 * 1024   # cuerpos de más de 5 MB: error 413

def create_app(overrides: dict | None = None) -> Flask:
    app = Flask(__name__)
    app.config.from_object(Base)            # 1. valores por defecto
    app.config.from_prefixed_env()          # 2. variables FLASK_*
    if overrides:
        app.config.update(overrides)        # 3. ajustes de los tests
    if not app.config.get("SECRET_KEY"):
        raise RuntimeError("Falta FLASK_SECRET_KEY")
    return app`,
        caption: "Valores base, luego el entorno y, al final, lo que pidan los tests.",
      },
      {
        type: "p",
        text: "`from_prefixed_env()` lee todas las variables que empiezan con `FLASK_` y les quita el prefijo: `FLASK_SECRET_KEY` se convierte en `SECRET_KEY`. Además intenta interpretar el valor como JSON, así que `FLASK_TESTING=true` llega como booleano y `FLASK_MAX_CONTENT_LENGTH=1000` como número.",
      },
      {
        type: "check",
        question: "Tu clase `Base` define `MAX_CONTENT_LENGTH` en 5 MB y en el servidor existe `FLASK_MAX_CONTENT_LENGTH=1048576`. Con el código de arriba, ¿qué valor usa la app?",
        options: [
          "5 MB, porque el valor escrito en la clase del código siempre tiene prioridad sobre el entorno.",
          "1048576 (1 MB), porque `from_prefixed_env()` se carga después y sobrescribe.",
          "Da un error al arrancar, porque el valor está definido dos veces.",
        ],
        answer: 1,
        explanation: "Cada fuente pisa a la anterior. Como el entorno se lee después de la clase, gana el entorno. Ese es justamente el objetivo: el código trae valores razonables y cada servidor ajusta los suyos.",
      },
      { type: "h2", text: "La clave secreta" },
      {
        type: "term",
        term: "SECRET_KEY",
        definition: "una clave larga y aleatoria que Flask usa para firmar la cookie de sesión y otros datos, para detectar si alguien los modificó.",
      },
      {
        type: "p",
        text: "Genérala con `python -c \"import secrets; print(secrets.token_hex(32))\"`, usa una distinta por entorno y entrégala por variable de entorno o con el gestor de secretos de tu plataforma. Para rotarla de forma planificada, Flask 3.1 admite `SECRET_KEY_FALLBACKS`: las sesiones firmadas con la clave anterior siguen valiendo durante el cambio. Si se filtra, en cambio, reemplázala sin dejar la vieja como respaldo: se cierran todas las sesiones, y es lo correcto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con la `SECRET_KEY` en la mano, un atacante puede fabricar cookies de sesión válidas y entrar como cualquier usuario. Nunca la subas al repositorio, ni siquiera «por ahora». Agrega `.env` e `instance/` a `.gitignore`.",
      },
      {
        type: "p",
        text: "La validación del final de la factory es importante: si en producción falta la clave, la app no arranca y lo ves al instante. Es mucho mejor que arrancar con una clave vacía o con `\"dev\"` y descubrirlo meses después.",
      },
      { type: "h2", text: "Leer la configuración desde el código" },
      {
        type: "p",
        text: "Dentro de una vista, lee los valores con `current_app.config[\"CLAVE\"]`. Así cada app, incluidas las de los tests, usa su propia configuración. Las extensiones leen sus claves con prefijo propio, como `SQLALCHEMY_DATABASE_URI`.",
      },
      {
        type: "try",
        prompt: "La tienda usa una clave de la pasarela de pagos. ¿Dónde la guardarías, cómo la leerías y qué pasa si falta en producción?",
        answer: "Como variable de entorno `FLASK_PAGOS_API_KEY`, cargada con `from_prefixed_env()`, y leída con `current_app.config[\"PAGOS_API_KEY\"]`. En la factory, comprueba que exista (salvo en tests) y lanza un error al arrancar si falta.",
      },
      {
        type: "check",
        question: "¿Cuál de estas opciones es la más segura para la contraseña de la base de producción?",
        options: [
          "Escribirla en `config.py` y subirla a un repositorio privado.",
          "Guardarla como variable de entorno o secreto en la plataforma de despliegue.",
          "Escribirla en un comentario dentro de `create_app()`.",
        ],
        answer: 1,
        explanation: "Un repositorio privado lo leen muchas personas y herramientas, y su historial guarda todo para siempre. Los secretos viven en la plataforma y llegan al programa al arrancar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Usaste `current_app` sin saber bien qué es. En la próxima lección vas a entender los contextos de Flask, el objeto `g` y los hooks que se ejecutan en cada petición.",
      },
    ],
    keyTakeaways: [
      "El código es el mismo en todos los entornos; la configuración cambia, idealmente por variables de entorno.",
      "Carga en capas: valores base, `from_prefixed_env()` y ajustes de tests; cada una pisa a la anterior.",
      "`SECRET_KEY` larga, aleatoria y fuera del repositorio; si se filtra, rótala.",
      "Valida la configuración crítica al arrancar y lee valores con `current_app.config`.",
    ],
  },
  {
    slug: "flask-contextos-y-hooks",
    title: "Contextos, g y hooks del ciclo de vida",
    summary: "Entiende el contexto de aplicación y de petición en Flask, usa current_app y g, y ejecuta código antes y después de cada petición con hooks.",
    skillId: "flask",
    level: "intermedio",
    minutes: 9,
    module: "Organizar una app que crece",
    objective: "explicar el contexto de aplicación y de petición, usar `current_app` y `g`, y engancharte antes y después de cada petición.",
    blocks: [
      {
        type: "p",
        text: "Escribes un script para cargar productos desde un Excel y usas la base de datos de la app. Al correrlo, Flask responde «Working outside of application context». En la vista funcionaba, en el script no. ¿Qué cambió?",
      },
      {
        type: "p",
        text: "Objetos como `request`, `session` y `current_app` parecen globales, pero dependen de qué está pasando en ese momento. Flask los prepara al empezar cada petición y los retira al terminar. Fuera de ese momento, no hay nada a qué apuntar.",
      },
      {
        type: "term",
        term: "Contexto",
        definition: "el estado temporal que Flask prepara mientras trabaja: qué app está activa (contexto de aplicación) y qué petición se atiende (contexto de petición).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un médico de guardia. Mientras atiende a un paciente, «el paciente» tiene sentido: es quien está en el consultorio. Entre consultas, la pregunta «¿qué le duele al paciente?» no tiene respuesta. `request` es «el paciente actual».",
      },
      { type: "h2", text: "Los objetos de contexto" },
      {
        type: "compare",
        caption: "Qué guarda cada objeto y cuánto dura",
        columns: ["Qué es", "Cuánto dura"],
        rows: [
          { label: "`current_app`", values: ["La app que está trabajando", "El contexto de aplicación"] },
          { label: "`g`", values: ["Una bolsa para datos de esta petición", "El contexto de aplicación (una petición)"] },
          { label: "`request`", values: ["La petición que se atiende", "Esa petición"] },
          { label: "`session`", values: ["Los datos del usuario entre peticiones", "Lo que dure su cookie"] },
        ],
      },
      {
        type: "p",
        text: "Durante una petición, Flask activa los dos contextos solo. En un script, un test o una tarea programada no hay petición, así que activas el contexto de aplicación a mano con `with app.app_context():`.",
      },
      {
        type: "code",
        lang: "python",
        code: `# scripts/cargar_productos.py
from tienda import create_app
from tienda.extensiones import db

app = create_app()
with app.app_context():          # ahora current_app y db funcionan
    db.create_all()
    print("Tablas listas")`,
      },
      {
        type: "check",
        question: "Guardas el usuario en `g.usuario` en una petición. En la siguiente petición del mismo usuario, ¿sigue ahí?",
        options: [
          "Sí: `g` es un objeto global de la app y lo que guardas ahí dura mientras el servidor esté encendido.",
          "No: `g` se vacía al terminar cada petición. Para recordar algo entre peticiones se usa `session` o la base.",
          "Sí, pero solo si el usuario inició sesión, porque `g` se guarda junto con la cookie de sesión.",
        ],
        answer: 1,
        explanation: "`g` vive lo que dura el contexto de aplicación, que en una petición normal es esa petición. Sirve para compartir datos entre funciones durante un mismo pedido.",
      },
      { type: "h2", text: "Hooks: antes, después y siempre" },
      {
        type: "term",
        term: "Hook",
        definition: "una función que registras para que Flask la ejecute en un momento fijo del ciclo de cada petición, como antes de la vista o después de crear la respuesta.",
      },
      {
        type: "diagram",
        caption: "El recorrido de cada petición y dónde se engancha cada hook.",
        layout: "flow",
        nodes: [
          { label: "before_request", sub: "puede cortar y responder" },
          { label: "La vista", sub: "tu función", highlight: true },
          { label: "after_request", sub: "recibe y devuelve la respuesta" },
          { label: "teardown", sub: "siempre: libera recursos" },
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `import time
import uuid
from flask import g, request

def registrar_hooks(app):
    @app.before_request
    def empezar():
        g.inicio = time.perf_counter()
        g.request_id = request.headers.get("X-Request-ID") or uuid.uuid4().hex

    @app.after_request
    def terminar(resp):
        ms = (time.perf_counter() - g.inicio) * 1000
        resp.headers["X-Request-ID"] = g.request_id
        app.logger.info("%s %s %s %.0fms", request.method, request.path, resp.status_code, ms)
        return resp        # obligatorio devolverla`,
        caption: "Un identificador por petición y un registro de cuánto tardó cada una.",
      },
      {
        type: "p",
        text: "Si `before_request` devuelve algo distinto de `None`, eso se envía como respuesta y la vista no se ejecuta: así funciona un modo mantenimiento. `after_request` recibe la respuesta y debe devolverla. Y `teardown_appcontext` se ejecuta siempre, haya error o no, por eso es el lugar para cerrar conexiones.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: olvidar el `return resp` en un `after_request`. Flask necesita la respuesta de vuelta y la petición termina en error. Tampoco pongas limpieza importante en `after_request`: si una de esas funciones lanza una excepción, las siguientes ya no se ejecutan. Para eso está `teardown`.",
      },
      {
        type: "try",
        prompt: "Quieres poner la tienda en mantenimiento durante una migración, respondiendo 503 a todo menos a `/salud`. ¿Con qué hook lo harías y qué devolverías?",
        answer: "Con `@app.before_request`: si `current_app.config[\"MANTENIMIENTO\"]` es verdadero y `request.path != \"/salud\"`, devuelve `({\"error\": \"en mantenimiento\"}, 503)`. Al devolver algo, Flask no llama a la vista.",
      },
      {
        type: "check",
        question: "Abres una conexión a un servicio externo en `before_request` y la cierras en un `after_request`. A veces otro `after_request` registrado antes lanza una excepción y las conexiones se acumulan. ¿Dónde conviene cerrarla?",
        options: [
          "En otro `before_request`, al comienzo de la petición siguiente.",
          "En `teardown_appcontext`, que se ejecuta siempre, aunque haya habido un error.",
          "Dentro de la vista, antes de cada `return`.",
        ],
        answer: 1,
        explanation: "Si una función `after_request` falla, las que siguen no se ejecutan, y la tuya puede ser una de ellas. `teardown_appcontext` se ejecuta al cerrar el contexto pase lo que pase, y recibe la excepción como argumento si la hubo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces la estructura de una app Flask de equipo. En el próximo módulo vas a guardar datos de verdad en una base de datos con Flask-SQLAlchemy.",
      },
    ],
    keyTakeaways: [
      "`request`, `session`, `current_app` y `g` apuntan a lo que Flask está atendiendo en ese momento.",
      "Fuera de una petición, activa el contexto con `with app.app_context():`.",
      "`g` dura una petición; para recordar algo entre peticiones usa `session` o la base.",
      "`before_request` puede cortar, `after_request` debe devolver la respuesta y `teardown` se ejecuta siempre.",
    ],
  },
  {
    slug: "flask-sqlalchemy-modelos",
    title: "Modelos con Flask-SQLAlchemy",
    summary: "Define tablas como clases de Python con Flask-SQLAlchemy y el estilo tipado de SQLAlchemy 2.0, conéctalas a la app y crea las tablas.",
    skillId: "flask",
    level: "intermedio",
    minutes: 8,
    module: "Datos y usuarios",
    objective: "definir modelos tipados con `Mapped`, conectarlos a la app y crear las tablas.",
    blocks: [
      {
        type: "p",
        text: "Hasta ahora los productos vivían en una lista de Python. Cada vez que reinicias la app, desaparecen los que agregaste. Necesitas una base de datos, pero escribir SQL a mano para cada operación, y convertir cada fila en un diccionario, es lento y fácil de equivocar.",
      },
      {
        type: "term",
        term: "ORM",
        definition: "una librería que traduce entre clases de tu lenguaje y tablas de la base de datos: cada clase es una tabla y cada objeto, una fila.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un ORM es como un traductor en una reunión. Tú hablas Python («dame los productos baratos») y él lo dice en SQL a la base de datos. Ayuda mucho, pero conviene saber algo del otro idioma: a veces traduce de forma poco eficiente si no le explicas bien.",
      },
      { type: "h2", text: "SQLAlchemy y su extensión para Flask" },
      {
        type: "p",
        text: "**SQLAlchemy** es el ORM más usado de Python. **Flask-SQLAlchemy** lo integra con Flask: lee la dirección de la base desde la configuración y abre y cierra la conexión en cada petición. Se instala con `uv add flask-sqlalchemy`.",
      },
      {
        type: "code",
        lang: "python",
        code: `# src/tienda/extensiones.py
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import DeclarativeBase

class Base(DeclarativeBase):
    pass

db = SQLAlchemy(model_class=Base)

# en create_app():
#   app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///tienda.db"
#   db.init_app(app)`,
      },
      { type: "h2", text: "Un modelo es una tabla" },
      {
        type: "term",
        term: "Modelo",
        definition: "una clase de Python que representa una tabla. Sus atributos son las columnas y cada objeto de la clase es una fila.",
      },
      {
        type: "code",
        lang: "python",
        code: `# src/tienda/modelos.py
from decimal import Decimal
from sqlalchemy import ForeignKey, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .extensiones import db

class Categoria(db.Model):
    id: Mapped[int] = mapped_column(primary_key=True)
    nombre: Mapped[str] = mapped_column(String(80), unique=True)

class Producto(db.Model):
    id: Mapped[int] = mapped_column(primary_key=True)
    nombre: Mapped[str] = mapped_column(String(120))
    precio: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    descripcion: Mapped[str | None]                  # puede quedar vacía
    categoria_id: Mapped[int] = mapped_column(ForeignKey("categoria.id"))
    categoria: Mapped[Categoria] = relationship()`,
        caption: "Estilo de SQLAlchemy 2.0: cada columna declara su tipo con `Mapped`.",
      },
      {
        type: "p",
        text: "`Mapped[int]` dice que la columna guarda enteros y que es obligatoria. `Mapped[str | None]` la hace opcional: puede quedar vacía (`NULL` en la base). `primary_key=True` marca el identificador único de cada fila, y `ForeignKey` conecta cada producto con su categoría.",
      },
      {
        type: "check",
        question: "Agregas `stock: Mapped[int]` al modelo `Producto` y creas un producto sin indicar el stock. ¿Qué pasa al guardarlo?",
        options: [
          "Se guarda con stock 0, porque SQLAlchemy completa los campos `int` que faltan con el valor por defecto del tipo.",
          "La base rechaza la fila, porque `Mapped[int]` sin `None` significa columna obligatoria.",
          "Se guarda con el stock vacío sin ningún error, y falla recién cuando lo lees.",
        ],
        answer: 1,
        explanation: "Sin `| None`, la columna se crea como `NOT NULL`. Si quieres un valor por defecto, decláralo: `mapped_column(default=0)`.",
      },
      {
        type: "p",
        text: "`relationship()` no crea una columna: te deja escribir `producto.categoria.nombre` y que SQLAlchemy busque la categoría por ti. El nombre de cada tabla se deriva del nombre de la clase: `Producto` usa la tabla `producto`.",
      },
      { type: "h2", text: "Crear las tablas" },
      {
        type: "p",
        text: "Para empezar rápido, `db.create_all()` crea las tablas que todavía no existen. Se llama dentro de un contexto de aplicación, por ejemplo en un comando propio o en un script.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`create_all()` nunca modifica tablas que ya existen. Si agregas una columna a un modelo, la tabla vieja queda igual y aparecen errores como «no such column». Para cambiar el esquema de una base con datos se usan migraciones, que verás en dos lecciones.",
      },
      {
        type: "try",
        prompt: "Diseña un modelo `Resena` para las reseñas de productos: quién la escribió, qué producto, una puntuación y un texto opcional. ¿Qué columnas y tipos usarías?",
        answer: "Algo así: `id: Mapped[int]` con `primary_key=True`; `producto_id: Mapped[int]` con `ForeignKey(\"producto.id\")`; `autor_id: Mapped[int]` con `ForeignKey(\"usuario.id\")`; `puntuacion: Mapped[int]`; y `texto: Mapped[str | None]`, opcional.",
      },
      {
        type: "check",
        question: "En un tutorial ves `Producto.query.filter_by(nombre=\"Yerba\")`. ¿Qué significa para tu código nuevo?",
        options: [
          "Que es la única forma de consultar con Flask-SQLAlchemy, y `db.select` solo existe en SQLAlchemy puro.",
          "Que es la API antigua: funciona, pero en código nuevo se usa `db.select(...)` con `db.session`.",
          "Que ese tutorial usa otro ORM distinto de SQLAlchemy, aunque los nombres se parezcan.",
        ],
        answer: 1,
        explanation: "`Model.query` es la forma heredada de Flask-SQLAlchemy. El estilo de SQLAlchemy 2.0, con `select`, es el recomendado hoy y es el que vas a usar en la próxima lección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes tablas. Ahora toca usarlas: en la próxima lección vas a consultar, crear, modificar y borrar filas, y a entender qué es la sesión de la base de datos.",
      },
    ],
    keyTakeaways: [
      "Un ORM traduce entre clases de Python y tablas; Flask-SQLAlchemy integra SQLAlchemy con Flask.",
      "Crea `db` sin app y conéctalo con `db.init_app(app)` en la factory.",
      "`Mapped[tipo]` es obligatoria y `Mapped[tipo | None]` es opcional.",
      "`create_all()` crea tablas nuevas pero nunca modifica las existentes.",
    ],
  },
  {
    slug: "flask-consultas-y-transacciones",
    title: "Consultas, la sesión y transacciones",
    summary: "Consulta con select, guarda con commit, deshaz con rollback, traduce errores de integridad a 409 y evita el problema N+1 en Flask-SQLAlchemy.",
    skillId: "flask",
    level: "intermedio",
    minutes: 9,
    module: "Datos y usuarios",
    objective: "consultar con `select`, guardar con `commit`, deshacer con `rollback` y evitar el problema N+1.",
    blocks: [
      {
        type: "p",
        text: "Un cliente compra tres productos. Tu código descuenta el stock del primero, guarda el pedido… y falla al descontar el segundo. Si cada cambio se guardó por separado, quedó un pedido a medias y un stock que no cuadra. Necesitas que todo se guarde junto o nada.",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de cambios en la base de datos que se confirman todos juntos o se deshacen todos juntos, sin estados intermedios.",
      },
      {
        type: "term",
        term: "Sesión de base de datos",
        definition: "en SQLAlchemy, el objeto `db.session`, que acumula los cambios de una petición hasta que los confirmas con `commit` o los descartas con `rollback`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La sesión es como un carrito de compras. Vas agregando y quitando cosas (`add`, `delete`), pero nada se cobra hasta que pasas por la caja (`commit`). Si te arrepientes, vacías el carrito (`rollback`) y es como si nunca hubieras entrado.",
      },
      { type: "h2", text: "Leer y escribir" },
      {
        type: "code",
        lang: "python",
        code: `from flask import request
from .extensiones import db
from .modelos import Producto

@bp.get("/productos")
def listar():
    q = request.args.get("q", "")
    consulta = db.select(Producto).where(Producto.nombre.ilike(f"%{q}%")).order_by(Producto.nombre)
    productos = db.session.scalars(consulta).all()
    return [{"id": p.id, "nombre": p.nombre} for p in productos]

@bp.post("/productos")
def crear():
    datos = request.get_json()
    producto = Producto(nombre=datos["nombre"], precio=datos["precio"], categoria_id=datos["categoria_id"])
    db.session.add(producto)
    db.session.commit()          # recién aquí se escribe en la base
    return {"id": producto.id}, 201`,
        caption: "En la vista de crear falta validar los datos: lo harás en el módulo de APIs.",
      },
      {
        type: "list",
        items: [
          "`db.select(Modelo).where(...)` arma la consulta y `db.session.scalars(...).all()` la ejecuta. `ilike` busca texto sin distinguir mayúsculas; `%` significa «cualquier cosa».",
          "`db.get_or_404(Producto, id)` busca por identificador y responde 404 si no existe.",
          "Para modificar, cambia el atributo (`producto.precio = 5000`) y haz `commit`.",
          "Para borrar, `db.session.delete(producto)` y después `commit`.",
        ],
      },
      {
        type: "check",
        question: "Haces `db.session.add(producto)` pero olvidas el `commit`. La petición termina sin errores. ¿Está el producto en la base?",
        options: [
          "Sí, `add` ya lo guarda; el `commit` solo hace falta si después lo vas a modificar.",
          "No: al terminar la petición la sesión se cierra y lo pendiente se descarta.",
          "Sí, Flask hace `commit` automático al final de cada petición.",
        ],
        answer: 1,
        explanation: "`add` solo lo pone en el carrito. Flask-SQLAlchemy cierra la sesión al final de la petición sin confirmar nada: si no hiciste `commit`, el cambio se pierde.",
      },
      { type: "h2", text: "Cuando algo falla: rollback" },
      {
        type: "code",
        lang: "python",
        code: `from sqlalchemy.exc import IntegrityError

@bp.post("/categorias")
def crear_categoria():
    db.session.add(Categoria(nombre=request.get_json()["nombre"]))
    try:
        db.session.commit()
    except IntegrityError:          # p. ej., el nombre ya existe (unique)
        db.session.rollback()       # deja la sesión lista para usarse otra vez
        return {"error": "la categoría ya existe"}, 409
    return {"ok": True}, 201`,
        caption: "La restricción `unique` de la base es la que garantiza que no haya duplicados.",
      },
      {
        type: "p",
        text: "¿Por qué no consultar primero si la categoría existe? Porque dos peticiones simultáneas pueden pasar esa comprobación a la vez y ambas insertarían. La restricción de la base es la única garantía real: deja que falle, haz `rollback` y responde 409 «conflicto».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca armes SQL pegando texto del usuario, como `text(f\"... WHERE nombre = '{q}'\")`. Eso permite inyección SQL: el usuario escribe código SQL que tu base ejecuta. Las consultas con `select` y `where` envían los valores aparte, como parámetros. El `f\"%{q}%\"` de arriba es seguro porque es solo un valor dentro de `ilike`.",
      },
      { type: "h2", text: "El problema N+1" },
      {
        type: "p",
        text: "Listas 50 productos y, para cada uno, muestras `p.categoria.nombre`. SQLAlchemy carga cada categoría cuando la pides, así que hace 1 consulta para la lista y 50 más, una por producto. Con pocos datos no se nota; con miles, la página tarda segundos.",
      },
      {
        type: "try",
        prompt: "¿Cómo le pedirías a SQLAlchemy que traiga las categorías de todos los productos de una vez? Pista: existe una opción llamada `selectinload`.",
        answer: "Agrega la opción a la consulta: `db.select(Producto).options(selectinload(Producto.categoria))`, con `from sqlalchemy.orm import selectinload`. SQLAlchemy hace 2 consultas en total en lugar de 51, sin importar cuántos productos haya.",
      },
      {
        type: "check",
        question: "Una página muestra 100 pedidos con el nombre del cliente de cada uno, y en los logs ves 101 consultas. ¿Qué está pasando?",
        options: [
          "La base de datos está caída y la app reintenta cada consulta hasta que responde.",
          "Es el problema N+1: se carga cada cliente por separado. Conviene cargar la relación junto con la lista.",
          "Es normal: cada fila siempre necesita su propia consulta, y 101 consultas es lo esperado para mostrar 100 pedidos con cliente.",
        ],
        answer: 1,
        explanation: "Una consulta para la lista más una por fila es el patrón N+1. Con `selectinload` o `joinedload` se reduce a una o dos consultas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya guarda datos. Pero el día que agregues una columna a un modelo, `create_all()` no te va a ayudar. En la próxima lección vas a cambiar el esquema con migraciones, sin perder los datos que ya tienes.",
      },
    ],
    keyTakeaways: [
      "`db.session` acumula cambios; `commit` los confirma juntos y `rollback` los descarta.",
      "Consulta con `db.select(...)` y `db.session.scalars(...)`; usa `db.get_or_404` para buscar por id.",
      "Deja que las restricciones de la base detecten duplicados y traduce `IntegrityError` a 409.",
      "Evita el N+1 cargando relaciones con `selectinload`; nunca armes SQL pegando texto del usuario.",
    ],
  },
  {
    slug: "flask-migraciones",
    title: "Migraciones con Flask-Migrate",
    summary: "Cambia el esquema de una base con datos reales usando Flask-Migrate: generar, revisar, aplicar y revertir migraciones sin perder información.",
    skillId: "flask",
    level: "intermedio",
    minutes: 7,
    module: "Datos y usuarios",
    objective: "cambiar el esquema de una base con datos reales generando, revisando y aplicando migraciones.",
    blocks: [
      {
        type: "p",
        text: "La tienda ya tiene 3.000 productos en producción y ahora quieres agregar la columna `stock`. Borrar la base y recrearla no es opción. Tampoco quieres entrar al servidor a escribir SQL a mano, sin dejar registro, y repetirlo después en la compu de cada compañero.",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un script versionado que lleva el esquema de la base de una versión a la siguiente (por ejemplo, agrega una columna) y sabe cómo deshacer ese cambio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las migraciones son como el historial de cambios de un plano de una casa: «v1: casa de dos ambientes», «v2: se agrega un baño». Cualquier obra, en cualquier ciudad, puede llegar al plano actual aplicando los cambios en orden.",
      },
      { type: "h2", text: "Flask-Migrate y Alembic" },
      {
        type: "p",
        text: "**Alembic** es la herramienta de migraciones de SQLAlchemy. **Flask-Migrate** la integra con Flask y agrega los comandos `flask db`. Se instala con `uv add flask-migrate` y se conecta en la factory como cualquier extensión:",
      },
      {
        type: "code",
        lang: "python",
        code: `# extensiones.py
from flask_migrate import Migrate
migrate = Migrate()

# create_app()
db.init_app(app)
migrate.init_app(app, db)`,
      },
      {
        type: "code",
        lang: "bash",
        code: `flask --app tienda db init                       # una sola vez: crea migrations/
flask --app tienda db migrate -m "agrega stock"   # compara modelos y base, genera el script
# revisa el archivo nuevo en migrations/versions/
flask --app tienda db upgrade                    # aplica lo pendiente
flask --app tienda db downgrade                  # deshace la última`,
        caption: "Generar, revisar, aplicar. Y si hace falta, revertir.",
      },
      {
        type: "diagram",
        caption: "El ciclo de un cambio de esquema: cada paso deja registro en el repositorio.",
        layout: "flow",
        nodes: [
          { label: "Cambias el modelo", sub: "agregas stock" },
          { label: "db migrate", sub: "genera el script" },
          { label: "Revisas el script", sub: "¿hace lo que quieres?", highlight: true },
          { label: "db upgrade", sub: "en tu compu y en producción" },
        ],
      },
      {
        type: "check",
        question: "Ejecutaste `flask db migrate` después de agregar `stock`. ¿La columna ya existe en la base?",
        options: [
          "Sí: `migrate` modifica la base directamente y además guarda el script como historial del cambio.",
          "No: `migrate` solo genera el script. La columna aparece al ejecutar `flask db upgrade`.",
          "Sí, pero solo en la base de producción; en tu compu hay que ejecutar `db.create_all()`.",
        ],
        answer: 1,
        explanation: "Son dos pasos a propósito: `migrate` escribe el script y `upgrade` lo aplica. En el medio está tu revisión.",
      },
      { type: "h2", text: "Revisa siempre el script" },
      {
        type: "p",
        text: "Alembic compara tus modelos con la base y adivina qué cambió. Detecta bien columnas y tablas nuevas o eliminadas, pero no todo. Si **renombras** una columna, lo interpreta como «borrar una y crear otra»: al aplicarlo, pierdes los datos de esa columna.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Agregar una columna obligatoria a una tabla con filas falla: las filas viejas no tienen valor. Dale un valor por defecto en la base (`server_default=\"0\"`) o hazlo en dos pasos: primero opcional, completas los datos y luego la haces obligatoria.",
      },
      {
        type: "p",
        text: "Guarda la carpeta `migrations/` en el repositorio junto con el código. Así cada compañero y cada servidor aplican exactamente los mismos cambios en el mismo orden. En el despliegue, `flask db upgrade` se ejecuta antes de arrancar la versión nueva de la app.",
      },
      {
        type: "try",
        prompt: "Quieres renombrar la columna `descripcion` a `detalle` sin perder datos. ¿Qué harías con el script que genera `flask db migrate`?",
        answer: "Lo editarías: en lugar de `drop_column` y `add_column`, usarías `op.alter_column(\"producto\", \"descripcion\", new_column_name=\"detalle\")` en `upgrade`, y lo inverso en `downgrade`. Después lo pruebas en una copia de la base antes de producción.",
      },
      {
        type: "check",
        question: "Un compañero bajó tus cambios del repositorio, incluido un modelo con una columna nueva, y su app da «no such column». ¿Qué le falta?",
        options: [
          "Ejecutar `flask db init` de nuevo, para que su base registre las migraciones nuevas.",
          "Ejecutar `flask db upgrade` para aplicar la migración que subiste.",
          "Borrar su base y llamar a `db.create_all()` para crearla con el modelo nuevo.",
        ],
        answer: 1,
        explanation: "La migración ya está en el repositorio; solo falta aplicarla en su base con `upgrade`. `init` se hace una sola vez por proyecto, y borrar la base haría perder sus datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con la base lista, ya puedes guardar usuarios. Antes del login, hay dos ideas clave: qué guarda la cookie de sesión de Flask y cómo se guardan las contraseñas para que nadie pueda leerlas.",
      },
    ],
    keyTakeaways: [
      "Una migración es un cambio de esquema versionado que se puede aplicar y revertir.",
      "`flask db migrate` genera el script y `flask db upgrade` lo aplica: entre los dos, revisas.",
      "Alembic no detecta todo: un renombre parece un borrado, y se editan los scripts a mano.",
      "Las migraciones van en el repositorio y `upgrade` es un paso de cada despliegue.",
    ],
  },
  {
    slug: "flask-sesion-y-contrasenas",
    title: "La sesión firmada y contraseñas con hash",
    summary: "Entiende qué guarda la cookie de sesión de Flask, por qué está firmada y no cifrada, y cómo guardar contraseñas con un hash lento y con sal.",
    skillId: "flask",
    level: "intermedio",
    minutes: 8,
    module: "Datos y usuarios",
    objective: "explicar qué guarda la cookie de sesión de Flask y guardar contraseñas con un hash lento y con sal.",
    blocks: [
      {
        type: "p",
        text: "Un usuario inicia sesión y en la siguiente página tu app ya no sabe quién es: cada pedido web llega solo, sin memoria del anterior. Además, tienes que guardar su contraseña de forma que, si un día alguien roba la base de datos, no pueda leerla.",
      },
      {
        type: "term",
        term: "Cookie",
        definition: "un dato pequeño que tu app le pide guardar al navegador, y que el navegador le devuelve automáticamente en cada pedido siguiente a tu app.",
      },
      { type: "h2", text: "La sesión de Flask" },
      {
        type: "p",
        text: "`session` es un diccionario que persiste entre pedidos del mismo navegador. Por defecto, Flask lo guarda **dentro de una cookie firmada** con tu `SECRET_KEY`. En cada pedido, verifica la firma: si alguien cambió un solo carácter, la sesión se descarta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La cookie de sesión es como una carta con el sello de lacre de tu empresa. Cualquiera que la tenga puede leerla, porque el sobre es transparente. Lo que nadie puede hacer es cambiar el contenido sin romper el sello, porque solo tú tienes el sello.",
      },
      {
        type: "code",
        lang: "python",
        code: `from flask import session

@app.post("/carrito/<int:producto_id>")
def agregar_al_carrito(producto_id: int):
    carrito = session.get("carrito", [])
    carrito.append(producto_id)
    session["carrito"] = carrito     # reasignar avisa a Flask que cambió
    return {"items": len(carrito)}`,
        caption: "Guarda identificadores pequeños, no objetos completos.",
      },
      {
        type: "check",
        question: "Un compañero propone guardar en la sesión el número de tarjeta del usuario «porque la cookie está firmada». ¿Qué le respondes?",
        options: [
          "Está bien: la firma de la cookie impide que alguien la abra y lea su contenido.",
          "No: firmada no es cifrada. Cualquiera con la cookie puede decodificarla y leer su contenido.",
          "Está bien si la `SECRET_KEY` es larga, porque con una clave larga nadie puede descifrar el contenido de la cookie.",
        ],
        answer: 1,
        explanation: "La firma solo impide modificarla. El contenido viaja legible para quien tenga la cookie. Nunca guardes datos sensibles en la sesión; guarda un identificador y busca lo demás en la base.",
      },
      {
        type: "list",
        items: [
          "La cookie tiene un tamaño limitado, de unos pocos kilobytes: guarda identificadores.",
          "Con `session.permanent = True` dura lo que indique `PERMANENT_SESSION_LIFETIME`; si no, hasta cerrar el navegador.",
          "Para poder cerrar sesiones desde el servidor existe la extensión Flask-Session, que guarda los datos en Redis o una base.",
        ],
      },
      { type: "h2", text: "Contraseñas: nunca en texto plano" },
      {
        type: "term",
        term: "Hash de contraseña",
        definition: "el resultado de pasar la contraseña por una función de un solo sentido: se puede verificar si una contraseña coincide, pero no se puede recuperar la original.",
      },
      {
        type: "p",
        text: "Si guardas las contraseñas tal cual y te roban la base, el atacante tiene la clave de cada usuario, que muchos repiten en su banco y su correo. Con un hash solo tiene resultados que no se pueden revertir. Pero no cualquier hash sirve: tiene que ser **lento** y usar **sal**.",
      },
      {
        type: "term",
        term: "Sal",
        definition: "un valor aleatorio distinto para cada usuario que se mezcla con la contraseña antes de calcular el hash, para que dos contraseñas iguales den resultados distintos.",
      },
      {
        type: "code",
        lang: "python",
        code: `from werkzeug.security import check_password_hash, generate_password_hash

hash_guardado = generate_password_hash("mate-con-azucar-2026")
# algo como "scrypt:32768:8:1$Xy7...$9f3a...": algoritmo, sal y hash juntos

check_password_hash(hash_guardado, "mate-con-azucar-2026")  # True
check_password_hash(hash_guardado, "otra-cosa")             # False`,
        caption: "Werkzeug, que viene con Flask, usa un algoritmo lento con sal por defecto.",
      },
      {
        type: "compare",
        caption: "Formas de guardar contraseñas",
        columns: ["Si te roban la base", "¿Sirve?"],
        rows: [
          { label: "Texto plano", values: ["El atacante lee todas", "Nunca"] },
          { label: "Hash rápido (SHA-256 solo)", values: ["Prueba millones por segundo", "No"] },
          { label: "Hash lento con sal (scrypt, Argon2, bcrypt)", values: ["Cada intento le cuesta mucho", "Sí"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: comparar contraseñas con `==` o «cifrarlas» para poder recuperarlas. Si tu sistema puede mostrarle al usuario su contraseña, está mal diseñado. Para «olvidé mi contraseña», se envía un enlace temporal para crear una nueva.",
      },
      {
        type: "try",
        prompt: "Dos usuarios eligen la misma contraseña, «hola1234». ¿Sus hashes guardados son iguales? ¿Por qué importa?",
        answer: "No: cada uno tiene una sal distinta, así que los hashes son diferentes. Importa porque, si fueran iguales, al descubrir la contraseña de uno el atacante sabría la de todos los que la comparten, y podría usar tablas precalculadas.",
      },
      {
        type: "check",
        question: "Se filtra la base de datos de la tienda. Las contraseñas estaban guardadas con `generate_password_hash`. ¿Qué es lo correcto?",
        options: [
          "Nada: con `generate_password_hash`, las contraseñas quedan a salvo para siempre, sean fuertes o débiles.",
          "Avisar a los usuarios y pedirles que cambien la contraseña: el hash lento da tiempo, pero las débiles se pueden adivinar probando.",
          "Descifrar los hashes con la `SECRET_KEY` de la app para ver exactamente qué contraseñas se filtraron y avisar solo a esos usuarios.",
        ],
        answer: 1,
        explanation: "Un hash lento con sal hace muy caro adivinar, pero no imposible: «123456» cae rápido igual. Los hashes no se pueden descifrar; por eso se avisa y se fuerza el cambio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes las dos piezas: una sesión que recuerda al usuario y contraseñas bien guardadas. En la próxima lección las unes con Flask-Login para tener login, logout y rutas protegidas.",
      },
    ],
    keyTakeaways: [
      "La sesión de Flask vive en una cookie firmada con `SECRET_KEY`: nadie la puede modificar, pero sí leer.",
      "Guarda en la sesión solo identificadores pequeños, nunca datos sensibles.",
      "Las contraseñas se guardan con un hash lento y con sal, como `generate_password_hash`.",
      "Verifica con `check_password_hash`; una contraseña nunca debería poder recuperarse.",
    ],
  },
];

export default lessons;
