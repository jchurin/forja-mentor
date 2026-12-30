import type { Lesson } from "../../types";

/** Flask (formato guiado): lecciones 17–24. Ver docs/curriculum/flask.md */
const lessons: Lesson[] = [
  {
    slug: "flask-login",
    title: "Login y rutas protegidas con Flask-Login",
    summary: "Implementa login, logout y rutas protegidas con Flask-Login, con mensajes de error genéricos y sin abrir redirecciones a sitios externos.",
    skillId: "flask",
    level: "intermedio",
    minutes: 9,
    module: "Datos y usuarios",
    objective: "implementar login, logout y rutas protegidas con Flask-Login sin abrir redirecciones a sitios externos.",
    blocks: [
      {
        type: "p",
        text: "La tienda necesita que cada cliente vea solo sus pedidos. Para eso hay que verificar su contraseña, recordar quién es en cada página, impedir que alguien sin sesión entre a «Mis pedidos» y permitir cerrar sesión. Todo eso a mano es mucho código repetido y fácil de equivocar.",
      },
      {
        type: "term",
        term: "Autenticación",
        definition: "comprobar quién es alguien, por ejemplo con email y contraseña. Es distinto de la autorización, que decide qué puede hacer esa persona.",
      },
      {
        type: "p",
        text: "**Flask-Login** se encarga del ciclo de la sesión: guarda el identificador del usuario en la sesión, lo carga en cada pedido y protege vistas. Lo que no hace es verificar contraseñas ni decidir permisos: eso lo escribes tú. Se instala con `uv add flask-login`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Flask-Login es como el sistema de pulseras de un recital. En la entrada, tú controlas la entrada de cada persona (la contraseña). Flask-Login le pone la pulsera y, en cada zona, el guardia solo mira la pulsera, sin volver a pedir la entrada.",
      },
      { type: "h2", text: "Las piezas" },
      {
        type: "code",
        lang: "python",
        code: `# extensiones.py
from flask_login import LoginManager
login_manager = LoginManager()
login_manager.login_view = "auth.login"   # adónde mandar a quien no inició sesión

# modelos.py
from flask_login import UserMixin

class Usuario(UserMixin, db.Model):       # UserMixin aporta is_authenticated y más
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True)
    hash_clave: Mapped[str] = mapped_column(String(255))

@login_manager.user_loader
def cargar_usuario(user_id: str) -> Usuario | None:
    return db.session.get(Usuario, int(user_id))   # se llama en cada pedido`,
        caption: "`user_loader` le dice a Flask-Login cómo encontrar al usuario a partir del id guardado en la sesión.",
      },
      {
        type: "list",
        items: [
          "`login_user(usuario)`: inicia la sesión de ese usuario.",
          "`logout_user()`: la cierra.",
          "`@login_required`: protege una vista; sin sesión, redirige a `login_view`.",
          "`current_user`: el usuario del pedido actual, disponible en vistas y plantillas.",
        ],
      },
      { type: "h2", text: "La vista de login" },
      {
        type: "code",
        lang: "python",
        code: `@bp.post("/login")
def login():
    email = request.form.get("email", "").strip().lower()
    usuario = db.session.scalar(db.select(Usuario).where(Usuario.email == email))
    if usuario is None or not check_password_hash(usuario.hash_clave, request.form.get("clave", "")):
        flash("Email o contraseña incorrectos", "error")      # mismo mensaje siempre
        return render_template("auth/login.html"), 401
    login_user(usuario)
    destino = request.args.get("next", "")
    if not es_ruta_interna(destino):
        destino = url_for("catalogo.indice")
    return redirect(destino)`,
      },
      {
        type: "p",
        text: "Fíjate en el mensaje: es el mismo si el email no existe o si la contraseña está mal. Si dijeras «ese email no está registrado», cualquiera podría averiguar quién tiene cuenta en tu tienda. Y al fallar, el código es 401, no 200.",
      },
      {
        type: "check",
        question: "¿Por qué el mensaje de error es igual para «email inexistente» y «contraseña incorrecta»?",
        options: [
          "Para escribir menos código y mantener una sola plantilla de error en el login.",
          "Para no revelar qué emails tienen cuenta, algo que un atacante podría aprovechar.",
          "Porque Flask-Login no puede distinguir los dos casos: solo sabe si el login falló.",
        ],
        answer: 1,
        explanation: "Un mensaje distinto le permitiría a un atacante probar emails hasta armar una lista de clientes reales, y luego atacar solo esas cuentas. El mensaje genérico no regala esa información.",
      },
      { type: "h2", text: "El parámetro next y el open redirect" },
      {
        type: "p",
        text: "Cuando `@login_required` te manda al login, agrega `?next=/mis-pedidos` para volver después adonde ibas. Pero alguien puede enviar un enlace a tu login con `?next=https://sitio-falso.example`. Si redirigieras sin mirar, tu tienda llevaría al usuario a un sitio de phishing.",
      },
      {
        type: "term",
        term: "Open redirect",
        definition: "una falla en la que tu app redirige a cualquier dirección que le pasen, y un atacante la usa para que un enlace a tu sitio termine en uno suyo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Acepta en `next` solo rutas internas: que empiecen con `/`, que no empiecen con `//` y que no tengan dominio (`urlsplit(destino).netloc` vacío). Si no cumple, redirige a una página fija. Y haz el logout con `POST`, no con un enlace `GET`, para que otra web no pueda cerrar la sesión de tus usuarios.",
      },
      {
        type: "try",
        prompt: "¿Cuáles de estos valores de `next` aceptarías? `/mis-pedidos`, `https://otro.example`, `//otro.example/x`, `/carrito?paso=2`.",
        answer: "Solo `/mis-pedidos` y `/carrito?paso=2`. `https://otro.example` tiene dominio, y `//otro.example/x` también: el navegador lo interpreta como «mismo protocolo, otro dominio». Ambos irían fuera de tu sitio.",
      },
      {
        type: "check",
        question: "La vista `mis_pedidos` tiene `@login_required`. ¿Eso alcanza para que un cliente no vea pedidos de otro en `/pedidos/<int:id>`?",
        options: [
          "Sí: `@login_required` revisa la sesión y además que el pedido pertenezca al usuario que lo pide.",
          "No: solo comprueba que haya sesión. Además hay que verificar que el pedido pertenezca a `current_user`.",
          "Sí, si el id del pedido es un número grande y difícil de adivinar para otros clientes.",
        ],
        answer: 1,
        explanation: "Eso es autorización, y Flask-Login no la hace. Compara `pedido.cliente_id` con `current_user.id` y responde 404 o 403 si no coinciden. Olvidarlo es uno de los fallos de seguridad más comunes en APIs.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu tienda tiene usuarios y páginas protegidas. En el próximo módulo vas a construir la API JSON que usa la app móvil, empezando por validar bien lo que llega.",
      },
    ],
    keyTakeaways: [
      "Flask-Login maneja la sesión del usuario: `user_loader`, `login_user`, `logout_user`, `login_required` y `current_user`.",
      "Verificar la contraseña y decidir permisos sigue siendo tu trabajo.",
      "Usa el mismo mensaje de error para email y contraseña, y responde 401 al fallar.",
      "Acepta en `next` solo rutas internas y haz el logout por `POST`.",
    ],
  },
  {
    slug: "flask-api-validacion-y-errores",
    title: "Una API JSON: validar la entrada y responder errores",
    summary: "Valida el cuerpo JSON de una API Flask en el borde, devuelve todos los errores en un 422 y registra manejadores para que la API nunca responda HTML.",
    skillId: "flask",
    level: "intermedio",
    minutes: 9,
    module: "APIs JSON",
    objective: "validar el cuerpo de una petición, devolver todos los errores en un 422 y hacer que la API nunca responda HTML.",
    blocks: [
      {
        type: "p",
        text: "La app móvil registra usuarios contra tu API. Un día alguien envía `\"edad\": \"treinta\"` y tu vista revienta con un error 500 y una página HTML que la app no sabe mostrar. Otro envía un email vacío y se guarda igual. La API confió en lo que le llegó.",
      },
      {
        type: "term",
        term: "Validar en el borde",
        definition: "comprobar los datos apenas entran a tu app, antes de usarlos o guardarlos, para que el resto del código trabaje solo con datos correctos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la recepción de un laboratorio de análisis. Revisan que la orden tenga nombre, documento y firma antes de aceptar la muestra. Si falta algo, te lo dicen todo junto en la ventanilla, no después de procesar la mitad.",
      },
      { type: "h2", text: "Validar y reunir todos los errores" },
      {
        type: "code",
        lang: "python",
        code: `class ErrorValidacion(Exception):
    def __init__(self, errores: dict[str, str]):
        self.errores = errores

def validar_registro(datos: object) -> dict:
    if not isinstance(datos, dict):
        raise ErrorValidacion({"_": "se esperaba un objeto JSON"})
    errores = {}
    edad = datos.get("edad")
    if not isinstance(edad, int) or isinstance(edad, bool):
        errores["edad"] = "debe ser un entero"
    elif not 13 <= edad <= 120:
        errores["edad"] = "debe estar entre 13 y 120"
    if not str(datos.get("nombre", "")).strip():
        errores["nombre"] = "es obligatorio"
    if errores:
        raise ErrorValidacion(errores)
    return {"edad": edad, "nombre": datos["nombre"].strip()}`,
        caption: "Se revisan todos los campos y se devuelven todos los errores juntos.",
      },
      {
        type: "p",
        text: "La función reúne los errores en un diccionario y, si hay alguno, lanza una excepción propia. Así el cliente puede corregir todo de una vez. Además devuelve solo los campos que esperabas: si alguien envía `\"es_admin\": true`, ese campo no llega a la base.",
      },
      {
        type: "callout",
        tone: "info",
        text: "En Python, `True` y `False` son instancias de `int`. Por eso `isinstance(True, int)` da `True`, y un JSON con `\"edad\": true` pasaría la validación. Hay que excluir `bool` explícitamente, como en el código de arriba.",
      },
      {
        type: "check",
        question: "Un cliente envía `{\"nombre\": \"\", \"edad\": \"veinte\"}`. ¿Qué debería responder la API?",
        options: [
          "Un 422 que diga solo «nombre: es obligatorio», el primer error.",
          "Un 422 con los dos errores: nombre y edad.",
          "Un 200, porque el cuerpo es JSON válido.",
        ],
        answer: 1,
        explanation: "El JSON se puede leer, pero los datos no cumplen las reglas: eso es un 422. Devolver todos los errores evita que el cliente tenga que adivinar en varios intentos.",
      },
      { type: "h2", text: "Manejadores de errores: siempre JSON" },
      {
        type: "term",
        term: "Manejador de errores",
        definition: "una función registrada con `@errorhandler` que Flask ejecuta cuando ocurre cierto error, para convertirlo en una respuesta.",
      },
      {
        type: "code",
        lang: "python",
        code: `from werkzeug.exceptions import HTTPException

@bp.errorhandler(ErrorValidacion)
def manejar_validacion(e: ErrorValidacion):
    return {"error": "validacion", "detalles": e.errores}, 422

@bp.errorhandler(HTTPException)               # abort(404), 405, 415...
def manejar_http(e: HTTPException):
    return {"error": e.name, "mensaje": e.description}, e.code

@bp.post("/usuarios")
def registrar():
    datos = validar_registro(request.get_json(silent=True))
    return crear_usuario(**datos), 201`,
        caption: "La vista queda corta: validar, crear y responder.",
      },
      {
        type: "p",
        text: "Sin estos manejadores, Flask responde los errores con páginas HTML. Con ellos, toda la API habla el mismo formato: un campo `error` estable que el cliente puede leer con un `if`, y detalles para mostrarle a la persona.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un manejador para errores inesperados (`Exception`) nunca debe devolver la traza ni el mensaje interno: le mostraría a un atacante cómo está hecho tu sistema. Regístrala con `app.logger.exception(...)` y responde un neutro `{\"error\": \"interno\"}` con 500.",
      },
      {
        type: "try",
        prompt: "Un 404 por una dirección inexistente, como `/api/v1/nada`, sigue llegando en HTML aunque el blueprint tiene su manejador. ¿Por qué? ¿Cómo lo arreglarías?",
        answer: "Porque esa dirección no pertenece a ninguna ruta del blueprint: el error ocurre antes de saber a qué blueprint va. Registra el manejador en la app con `@app.errorhandler(404)` y, si `request.path` empieza con `/api/`, responde JSON; si no, la página HTML normal.",
      },
      {
        type: "check",
        question: "¿Cuál es la ventaja de lanzar `ErrorValidacion` y manejarla con `@bp.errorhandler`, en lugar de devolver el error desde cada vista?",
        options: [
          "Que Flask valida los datos automáticamente con la excepción antes de entrar a la vista.",
          "Que el formato del error se define en un solo lugar y todas las vistas responden igual.",
          "Que las excepciones hacen que la API responda más rápido que un `return` normal.",
        ],
        answer: 1,
        explanation: "Centralizar el manejo da un contrato único para toda la API. Si mañana cambias el formato, lo cambias en un lugar. Para APIs grandes, librerías como Pydantic o APIFlask hacen esta validación de forma declarativa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Practica lo que viste con el ejercicio de validar el cuerpo JSON de un registro. En la próxima lección vas a resolver otro problema típico de las APIs: listados que no pueden devolver la tabla entera.",
      },
    ],
    keyTakeaways: [
      "Valida los datos apenas entran y devuelve todos los errores juntos con un 422.",
      "Devuelve solo los campos esperados: así nadie se cuela un `es_admin`.",
      "`isinstance(True, int)` es `True`: excluye los booleanos al validar enteros.",
      "Con `errorhandler`, la API responde siempre JSON y nunca expone trazas internas.",
    ],
    practice: ["flask-validar-cuerpo-json"],
  },
  {
    slug: "flask-api-paginacion",
    title: "Paginar listados",
    summary: "Pagina un listado de una API Flask con page y per_page acotados, devuelve metadatos y enlaces, y elige entre paginación por offset y por cursor.",
    skillId: "flask",
    level: "intermedio",
    minutes: 8,
    module: "APIs JSON",
    objective: "paginar un listado con `page` y `per_page` acotados y elegir entre offset y cursor.",
    blocks: [
      {
        type: "p",
        text: "El endpoint `GET /api/v1/pedidos` devuelve todos los pedidos. Con 50 funcionaba. Hoy hay 400.000: la respuesta tarda diez segundos, la app móvil se queda sin memoria y la base sufre cada vez que alguien abre la pantalla.",
      },
      {
        type: "term",
        term: "Paginación",
        definition: "dividir un listado largo en partes, llamadas páginas, y devolver solo una por pedido, con datos para pedir la siguiente.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un buscador web: no te muestra los dos millones de resultados juntos, sino diez por página, con botones «anterior» y «siguiente». Tú decides si sigues, y el buscador no trabaja de más.",
      },
      { type: "h2", text: "Offset: page y per_page" },
      {
        type: "p",
        text: "La forma más común usa dos parámetros: `page` (qué página) y `per_page` (cuántos elementos por página). Flask-SQLAlchemy trae `db.paginate`, que hace la cuenta y la consulta por ti:",
      },
      {
        type: "code",
        lang: "python",
        code: `@bp.get("/pedidos")
def listar_pedidos():
    page = max(request.args.get("page", 1, type=int), 1)
    per_page = min(max(request.args.get("per_page", 10, type=int), 1), 50)
    consulta = db.select(Pedido).order_by(Pedido.id.desc())
    pagina = db.paginate(consulta, page=page, per_page=per_page, error_out=False)
    return {
        "items": [p.a_dict() for p in pagina.items],
        "meta": {"page": page, "per_page": per_page, "total": pagina.total, "pages": pagina.pages},
        "links": {"prev": page - 1 if pagina.has_prev else None,
                  "next": page + 1 if pagina.has_next else None},
    }`,
        caption: "`error_out=False` devuelve una página vacía en lugar de un 404 si `page` se pasa del final.",
      },
      {
        type: "p",
        text: "Las dos primeras líneas son clave. `type=int` evita que `?page=abc` rompa la vista, y los `max` y `min` fuerzan valores razonables: página mínima 1 y entre 1 y 50 elementos. El `order_by` también importa: sin un orden fijo, la base puede devolver filas en distinto orden y una página repetiría elementos de otra.",
      },
      {
        type: "check",
        question: "Un cliente pide `?per_page=1000000`. Con el código de arriba, ¿qué pasa?",
        options: [
          "La API devuelve un millón de pedidos.",
          "`per_page` se limita a 50 y la API devuelve como máximo 50.",
          "La API responde 400, porque el número supera el máximo que acepta `int()`.",
        ],
        answer: 1,
        explanation: "`min(..., 50)` pone un techo. Sin ese límite, cualquiera podría tumbar tu base con un solo pedido. Responder 400 también sería válido, pero acotar es más amable con los clientes.",
      },
      {
        type: "try",
        prompt: "Hay 7 pedidos y un cliente pide `?page=3&per_page=3`. ¿Qué elementos recibe y qué valen `pages`, `prev` y `next`?",
        answer: "Recibe solo el séptimo elemento: la página 1 tiene del 1 al 3, la 2 del 4 al 6 y la 3 el 7. `pages` es 3, `prev` es 2 y `next` es `null`, porque no hay página 4.",
      },
      { type: "h2", text: "Cuando el offset no alcanza: cursores" },
      {
        type: "term",
        term: "Paginación por cursor",
        definition: "en lugar de un número de página, el cliente envía el último elemento que vio, por ejemplo `?despues_de=1234`, y la API devuelve los siguientes.",
      },
      {
        type: "p",
        text: "Para llegar a la página 5.000, la base tiene que recorrer y descartar todas las filas anteriores, y eso se vuelve lento. Además, si mientras navegas se agregan pedidos, los elementos se corren y ves uno repetido. Con un cursor, la consulta es `WHERE id < 1234 ORDER BY id DESC LIMIT 20`, que usa un índice y es rápida en cualquier punto.",
      },
      {
        type: "compare",
        caption: "Offset frente a cursor",
        columns: ["Offset (`page`)", "Cursor (`despues_de`)"],
        rows: [
          { label: "Saltar a la página 37", values: ["Sí", "No: solo avanzar"] },
          { label: "Rendimiento muy adentro de la lista", values: ["Empeora", "Se mantiene"] },
          { label: "Si llegan datos nuevos", values: ["Puede repetir o saltear elementos", "Estable"] },
          { label: "Ideal para", values: ["Paneles con número de página", "Feeds e historiales largos"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: calcular el total con `len()` sobre todos los registros cargados en memoria. Eso trae la tabla entera, justo lo que querías evitar. `db.paginate` hace un `COUNT` en la base; en tablas enormes, incluso el `COUNT` cuesta, y a veces conviene no devolver el total.",
      },
      {
        type: "check",
        question: "Estás haciendo el historial de movimientos de una billetera virtual, que se recorre con «cargar más» y recibe movimientos nuevos todo el tiempo. ¿Qué paginación eliges?",
        options: [
          "Offset, porque permite saltar a cualquier página y es lo más simple de implementar.",
          "Cursor, porque es estable cuando llegan datos nuevos y rápido en listas largas.",
          "Ninguna: devolver todo el historial de una vez y paginar en el cliente.",
        ],
        answer: 1,
        explanation: "«Cargar más» solo avanza, así que no necesitas saltar páginas. Y con movimientos nuevos llegando, el offset repetiría elementos. El cursor es la opción natural.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Practica estas reglas con el ejercicio de paginación para un endpoint JSON. En la próxima lección vas a proteger la API: la app móvil no usa cookies, sino tokens, y un frontend en otro dominio necesita permisos de CORS.",
      },
    ],
    keyTakeaways: [
      "Todo listado de una API se pagina: nunca devuelvas la tabla completa.",
      "Lee `page` y `per_page` con `type=int` y acótalos a un rango, con un máximo.",
      "Ordena siempre por un criterio fijo para que las páginas no se mezclen.",
      "El cursor es más rápido y estable en listas largas; el offset permite saltar páginas.",
    ],
    practice: ["flask-paginacion-de-api"],
  },
  {
    slug: "flask-api-tokens-y-cors",
    title: "Autenticar una API con tokens y configurar CORS",
    summary: "Protege una API Flask con tokens Bearer guardados como hash, limita los intentos y permite con CORS solo los orígenes que corresponden.",
    skillId: "flask",
    level: "avanzado",
    minutes: 8,
    module: "APIs JSON",
    objective: "proteger una API con tokens Bearer guardados como hash y permitir solo los orígenes que corresponden.",
    blocks: [
      {
        type: "p",
        text: "Un comercio asociado quiere consultar el stock de tu tienda desde su sistema. No hay navegador ni formulario de login: es un programa hablando con tu API. Y tu nuevo panel en React, publicado en otro dominio, recibe un error de CORS en cada pedido. Dos problemas distintos de acceso.",
      },
      {
        type: "term",
        term: "Token Bearer",
        definition: "una clave larga y aleatoria que el cliente envía en la cabecera `Authorization: Bearer <token>` para identificarse en cada pedido, sin cookies.",
      },
      { type: "h2", text: "Tokens: verificar en cada pedido" },
      {
        type: "code",
        lang: "python",
        code: `import hashlib
from flask import abort, g, request

def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()

@bp.before_request
def exigir_token():
    tipo, _, token = request.headers.get("Authorization", "").partition(" ")
    if tipo != "Bearer" or not token:
        abort(401)
    cliente = db.session.scalar(db.select(ClienteApi).where(ClienteApi.hash_token == hash_token(token)))
    if cliente is None or not cliente.activo:
        abort(401)
    g.cliente_api = cliente           # disponible para las vistas de este pedido`,
        caption: "El token se crea con `secrets.token_urlsafe(32)` y se le muestra al cliente una sola vez.",
      },
      {
        type: "p",
        text: "En la base guardas solo el hash del token, igual que con las contraseñas: si se filtra la tabla, nadie puede usar esos tokens. Al recibir un pedido, calculas el hash de lo que llegó y lo buscas. Y como el hook está en el blueprint de la API, protege todas sus rutas.",
      },
      {
        type: "check",
        question: "Para las contraseñas usaste un hash lento con sal, y aquí SHA-256, que es rápido. ¿Por qué está bien en este caso?",
        options: [
          "No está bien: los tokens también necesitan un hash lento con sal, porque un atacante con la base robada podría probarlos de a millones.",
          "Porque el token lo genera tu sistema con 32 bytes aleatorios: es imposible adivinarlo probando, aunque cada intento sea rápido.",
          "Porque SHA-256 se puede revertir, y así la API recupera el token original cuando necesita compararlo.",
        ],
        answer: 1,
        explanation: "El hash lento protege contraseñas débiles que eligen personas. Un token aleatorio largo no tiene esa debilidad, y el hash rápido permite buscarlo en cada pedido sin demora. SHA-256 no se puede revertir.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Agrega un límite de pedidos por token o por IP con Flask-Limiter, sobre todo en el login y en endpoints costosos. Frena a quien prueba miles de claves hasta acertar (un ataque de fuerza bruta) y a un cliente con un error que pide lo mismo mil veces por segundo.",
      },
      { type: "h2", text: "CORS: quién puede llamarte desde un navegador" },
      {
        type: "term",
        term: "Origen",
        definition: "la combinación de protocolo, dominio y puerto de una página web, como `https://panel.mitienda.com`. Dos direcciones con algo distinto son orígenes distintos.",
      },
      {
        type: "term",
        term: "CORS",
        definition: "un mecanismo del navegador por el que tu API indica qué otros orígenes pueden leer sus respuestas desde JavaScript.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio con portero. Por defecto, el portero (el navegador) no deja que una página de otro edificio lea tus respuestas. CORS es la lista de invitados que tu API le da al portero. Ojo: el portero solo existe en navegadores. Un programa como `curl` entra sin pasar por él.",
      },
      {
        type: "code",
        lang: "python",
        code: `from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    CORS(app, resources={r"/api/*": {"origins": ["https://panel.mitienda.com"]}})
    return app`,
        caption: "Una lista exacta de orígenes, solo para las rutas de la API.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "CORS no es autenticación. No impide que otro servidor llame a tu API; solo controla qué páginas web pueden leer la respuesta desde el navegador. Y nunca combines `origins=\"*\"` con credenciales (cookies): le darías a cualquier sitio acceso a las sesiones de tus usuarios.",
      },
      {
        type: "try",
        prompt: "Tu panel en `https://panel.mitienda.com` funciona, pero en desarrollo, en `http://localhost:5173`, aparece un error de CORS. ¿Qué cambias sin abrir la API a todo el mundo?",
        answer: "Agregas `http://localhost:5173` a la lista de orígenes solo en la configuración de desarrollo, por ejemplo leyéndola de una variable `FLASK_CORS_ORIGINS`. En producción la lista sigue teniendo únicamente el dominio real.",
      },
      {
        type: "check",
        question: "Configuraste CORS con un solo origen permitido. ¿Puede un script en un servidor ajeno leer `/api/v1/stock` sin token?",
        options: [
          "No: CORS bloquea cualquier pedido que no venga del origen permitido, sea de un navegador o de un script.",
          "Sí, si la API no exige token: CORS solo lo aplican los navegadores. Por eso hace falta autenticación.",
          "No, porque Flask rechaza los pedidos que no vienen de un navegador por su cabecera `User-Agent`.",
        ],
        answer: 1,
        explanation: "CORS protege a los usuarios de un navegador, no a tu API. Para decidir quién puede usar la API necesitas autenticación, como el token Bearer.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya hace mucho. ¿Cómo sabes que sigue funcionando después de cada cambio? En el próximo módulo, el de producción, vas a escribir tests con pytest y el test client de Flask.",
      },
    ],
    keyTakeaways: [
      "Las APIs entre programas se autentican con tokens en `Authorization: Bearer`.",
      "Guarda solo el hash del token y verifícalo en un `before_request` del blueprint.",
      "CORS dice qué orígenes pueden leer tu API desde un navegador; no reemplaza la autenticación.",
      "Usa una lista exacta de orígenes y limita los pedidos con Flask-Limiter.",
    ],
  },
  {
    slug: "flask-testing-con-pytest",
    title: "Probar la app con pytest y el test client",
    summary: "Escribe tests para Flask con pytest: fixtures con la app factory, el test client, base de datos aislada y pruebas de rutas protegidas.",
    skillId: "flask",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir fixtures con la factory y tests HTTP que cubran respuestas, errores y rutas protegidas.",
    blocks: [
      {
        type: "p",
        text: "Cambiaste la validación de pedidos y, sin darte cuenta, rompiste el login. Lo descubre un cliente un sábado a la noche. Probar todo a mano en el navegador después de cada cambio es imposible. Necesitas que una computadora lo haga por ti en segundos.",
      },
      {
        type: "term",
        term: "Test client",
        definition: "un objeto de Flask que simula pedidos HTTP a tu app sin levantar un servidor ni abrir un navegador, y te devuelve la respuesta para revisarla.",
      },
      {
        type: "term",
        term: "Fixture",
        definition: "en pytest, una función que prepara algo que los tests necesitan, como una app o una base de datos, y lo limpia al terminar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El test client es como un simulador de vuelo: haces despegar y aterrizar la app mil veces sin riesgo. No reemplaza del todo el vuelo real, pero detecta casi todos los errores antes de subir pasajeros.",
      },
      { type: "h2", text: "Las fixtures base" },
      {
        type: "code",
        lang: "python",
        code: `# tests/conftest.py
import pytest
from tienda import create_app
from tienda.extensiones import db

@pytest.fixture
def app():
    app = create_app({"TESTING": True, "SECRET_KEY": "test",
                      "SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:"})
    with app.app_context():
        db.create_all()
        yield app                 # aquí corre el test
        db.drop_all()

@pytest.fixture
def client(app):
    return app.test_client()`,
        caption: "Cada test recibe una app y una base nuevas: nada se filtra de un test a otro.",
      },
      {
        type: "p",
        text: "Aquí la factory paga lo que costó: cada test crea su propia app con una base en memoria. `TESTING=True` hace que, si algo falla dentro de la app, veas la excepción real en lugar de un 500 genérico. Un test que pide la fixture `client` como argumento la recibe lista.",
      },
      {
        type: "check",
        question: "Un test crea un usuario y el siguiente test falla porque «el email ya existe». Con las fixtures de arriba, ¿qué es lo más probable?",
        options: [
          "Que pytest corre los tests en paralelo siempre y dos tests crean el mismo usuario a la vez.",
          "Que algún test usa otra base, compartida, en lugar de la fixture `app` que se crea y se destruye en cada test.",
          "Que SQLite en memoria guarda los datos entre tests hasta que se termina toda la ejecución de pytest y se libera la memoria.",
        ],
        answer: 1,
        explanation: "Con la fixture, cada test tiene su base nueva. Si los datos se cruzan, algo está usando otra base o una fixture con alcance más largo. Los tests deben pasar en cualquier orden.",
      },
      { type: "h2", text: "Probar rutas" },
      {
        type: "code",
        lang: "python",
        code: `# tests/test_api.py
def test_salud(client):
    resp = client.get("/salud")
    assert resp.status_code == 200
    assert resp.json == {"estado": "ok"}

def test_registro_invalido_devuelve_todos_los_errores(client):
    resp = client.post("/api/v1/usuarios", json={"nombre": "", "edad": "x"})
    assert resp.status_code == 422
    assert set(resp.json["detalles"]) == {"nombre", "edad"}

def test_mis_pedidos_requiere_login(client):
    resp = client.get("/mis-pedidos")
    assert resp.status_code == 302
    assert "/auth/login" in resp.headers["Location"]`,
      },
      {
        type: "p",
        text: "`client.get` y `client.post` aceptan `json=` para enviar JSON, `data=` para formularios y `headers=` para cabeceras. La respuesta tiene `status_code`, `headers`, `json` y `text`. Fíjate en el último test: comprueba un control de seguridad, no una función visible.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los tests que más valen son los de seguridad: que una ruta protegida exija login, que un cliente no vea pedidos de otro y que `next` no redirija afuera. Son los primeros que se rompen en un cambio grande y los que más daño hacen si fallan en producción.",
      },
      {
        type: "try",
        prompt: "Escribe mentalmente un test que verifique que un usuario con sesión no puede ver el pedido de otro cliente. ¿Qué pasos tiene?",
        answer: "Crear dos usuarios y un pedido del segundo; iniciar sesión como el primero con `client.post(\"/auth/login\", data={...})`; pedir `client.get(f\"/pedidos/{pedido.id}\")`; y comprobar que el código es 404 o 403, nunca 200.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "SQLite en memoria es rápido, pero no es PostgreSQL. Si usas funciones propias de tu base de producción, corre al menos parte de los tests contra una base igual, por ejemplo en un contenedor dentro de la integración continua. Si no, un test puede pasar aquí y fallar en producción.",
      },
      {
        type: "check",
        question: "¿Qué ventaja tiene el test client frente a levantar la app y probar con el navegador?",
        options: [
          "Prueba también el diseño visual de las páginas, porque renderiza el HTML y el CSS como lo haría un navegador real.",
          "Simula pedidos sin servidor, en milisegundos, y se puede repetir automáticamente en cada cambio.",
          "Reemplaza la necesidad de tener una base de datos, porque simula las consultas en memoria.",
        ],
        answer: 1,
        explanation: "El test client es rápido y automático: cientos de tests corren en segundos con `pytest`. No mira el diseño visual; para eso existen pruebas de punta a punta en un navegador.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests que te avisan si algo se rompe, toca endurecer la app antes de publicarla. En la próxima lección vas a activar la protección CSRF, configurar cookies seguras y agregar cabeceras de seguridad.",
      },
    ],
    keyTakeaways: [
      "La factory permite crear una app y una base nuevas en cada test.",
      "`app.test_client()` simula pedidos: usa `json=`, `data=` y revisa `status_code` y `json`.",
      "`TESTING=True` muestra la excepción real en lugar de un 500 genérico.",
      "Prueba explícitamente los controles de seguridad: login, permisos y redirecciones.",
    ],
  },
  {
    slug: "flask-seguridad-csrf-y-cabeceras",
    title: "Seguridad: CSRF, cookies y cabeceras",
    summary: "Activa la protección CSRF con Flask-WTF, endurece las cookies de sesión y agrega cabeceras de seguridad a cada respuesta de tu app Flask.",
    skillId: "flask",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "activar la protección CSRF, endurecer las cookies y añadir cabeceras de seguridad a cada respuesta.",
    blocks: [
      {
        type: "p",
        text: "Un cliente de tu tienda, con la sesión abierta, entra a un foro. Ese foro tiene un formulario oculto que envía un `POST` a `tienda.com/cuenta/email` con el email del atacante. El navegador adjunta la cookie de sesión, tu app cree que el pedido es legítimo y cambia el email de la cuenta.",
      },
      {
        type: "term",
        term: "CSRF",
        definition: "un ataque en el que otra web hace que el navegador de tu usuario envíe pedidos a tu app, aprovechando que el navegador adjunta su cookie de sesión.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como si alguien dejara en tu buzón un cheque ya completado a su nombre, esperando que lo firmes sin mirar. El token CSRF es un código secreto impreso solo en tus chequeras: un cheque sin ese código se rechaza, aunque tenga tu firma.",
      },
      { type: "h2", text: "El token CSRF" },
      {
        type: "p",
        text: "Flask no protege contra CSRF por sí solo. La solución estándar es la extensión **Flask-WTF**, con `CSRFProtect`: exige un token secreto en cada `POST`, `PUT`, `PATCH` y `DELETE`. Tus formularios lo incluyen; el formulario de otro sitio no puede conocerlo.",
      },
      {
        type: "code",
        lang: "python",
        code: `# extensiones.py
from flask_wtf.csrf import CSRFProtect
csrf = CSRFProtect()

# create_app()
csrf.init_app(app)
csrf.exempt(api_bp)   # la API usa tokens Bearer, no cookies`,
      },
      {
        type: "code",
        lang: "html",
        code: `<form method="post" action="{{ url_for('cuenta.cambiar_email') }}">
  <input type="hidden" name="csrf_token" value="{{ csrf_token() }}">
  <input name="email" type="email">
  <button>Guardar</button>
</form>`,
        caption: "Con `fetch`, envía el token en la cabecera `X-CSRFToken`.",
      },
      {
        type: "check",
        question: "¿Por qué está bien eximir del CSRF al blueprint de la API que usa tokens Bearer?",
        options: [
          "Porque las APIs nunca pueden ser atacadas desde un navegador: solo las páginas HTML con formularios.",
          "Porque el CSRF depende de que el navegador adjunte una cookie sola, y el token Bearer no se adjunta automáticamente.",
          "Porque CORS ya bloquea todos los pedidos que llegan desde otros sitios, con o sin cookies de sesión.",
        ],
        answer: 1,
        explanation: "El navegador envía cookies solas, pero no inventa cabeceras `Authorization`. Si la API no usa cookies para autenticar, no hay nada que aprovechar. Si la API sí usa la cookie de sesión, no la eximas.",
      },
      { type: "h2", text: "Cookies endurecidas" },
      {
        type: "list",
        items: [
          "`SESSION_COOKIE_SECURE = True`: la cookie solo viaja por HTTPS.",
          "`SESSION_COOKIE_HTTPONLY = True` (ya viene así): JavaScript no puede leerla, lo que limita el daño de un XSS.",
          "`SESSION_COOKIE_SAMESITE = \"Lax\"`: el navegador no la envía en `POST` desde otros sitios; es una segunda capa contra CSRF.",
          "Una duración razonable con `PERMANENT_SESSION_LIFETIME`, según qué tan sensible sea la app.",
        ],
      },
      {
        type: "term",
        term: "Cabeceras de seguridad",
        definition: "instrucciones que tu app agrega a cada respuesta para pedirle al navegador protecciones extra, como usar siempre HTTPS o no cargar scripts de otros sitios.",
      },
      {
        type: "code",
        lang: "python",
        code: `@app.after_request
def cabeceras_de_seguridad(resp):
    resp.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    resp.headers["X-Content-Type-Options"] = "nosniff"
    resp.headers["Content-Security-Policy"] = "default-src 'self'; frame-ancestors 'none'"
    return resp`,
        caption: "La extensión Flask-Talisman configura estas cabeceras con opciones listas.",
      },
      {
        type: "p",
        text: "`Strict-Transport-Security` le pide al navegador usar siempre HTTPS con tu dominio. `nosniff` evita que adivine el tipo de un archivo. `Content-Security-Policy` limita de dónde se cargan scripts e impide que otra web meta tu tienda en un marco invisible para engañar clics.",
      },
      {
        type: "compare",
        caption: "Cada defensa frente a su ataque",
        columns: ["Ataque", "Defensa en Flask"],
        rows: [
          { label: "Formulario de otro sitio", values: ["CSRF", "`CSRFProtect` y `SameSite`"] },
          { label: "Script inyectado", values: ["XSS", "Autoescape, `HttpOnly` y CSP"] },
          { label: "Conexión espiada", values: ["Robo de cookie", "HTTPS, `Secure` y HSTS"] },
          { label: "Tu sitio en un marco oculto", values: ["Clickjacking", "`frame-ancestors 'none'`"] },
        ],
      },
      {
        type: "check",
        question: "Ya tienes autoescape en todas las plantillas. ¿Para qué sumar además una `Content-Security-Policy`?",
        options: [
          "Para nada: el autoescape ya cubre todos los casos posibles de XSS, incluido `|safe`, así que la CSP solo agrega cabeceras de más.",
          "Como segunda capa: si un día se cuela un XSS, por ejemplo por un `|safe` mal usado, la CSP puede impedir que se ejecute.",
          "Porque la CSP reemplaza al token CSRF y protege los formularios de los envíos que llegan desde otros sitios.",
        ],
        answer: 1,
        explanation: "La seguridad se arma en capas. El autoescape evita la mayoría de los XSS, y la CSP limita el daño cuando alguna defensa falla. No tiene relación con el CSRF.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una CSP demasiado estricta puede romper tu propio sitio: scripts en línea, fuentes externas o analíticas dejan de cargar. Pruébala primero con `Content-Security-Policy-Report-Only`, que avisa sin bloquear, y ajústala antes de aplicarla.",
      },
      {
        type: "try",
        prompt: "Revisa la lista de esta lección y la de lecciones anteriores. ¿Qué cinco puntos comprobarías antes de publicar la tienda?",
        answer: "Por ejemplo: `CSRFProtect` activo; cookies con `Secure`, `HttpOnly` y `SameSite`; `SECRET_KEY` larga y fuera del repositorio; cabeceras de seguridad en cada respuesta; y modo debug apagado. También suman `MAX_CONTENT_LENGTH`, `secure_filename` y `pip-audit` para dependencias vulnerables.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La app está lista para salir al mundo. En la próxima lección vas a desplegarla con Gunicorn detrás de un proxy, el modo correcto de servir Flask en producción.",
      },
    ],
    keyTakeaways: [
      "CSRF aprovecha la cookie de sesión: actívalo con `CSRFProtect` y exime solo APIs con tokens.",
      "Cookies con `Secure`, `HttpOnly` y `SameSite=Lax`.",
      "Agrega cabeceras de seguridad (HSTS, nosniff, CSP) en un `after_request` o con Flask-Talisman.",
      "Prueba la CSP en modo de solo reporte antes de aplicarla.",
    ],
  },
  {
    slug: "flask-despliegue-con-gunicorn",
    title: "Desplegar con Gunicorn detrás de un proxy",
    summary: "Arranca Flask en producción con Gunicorn, elige workers y timeouts, configura ProxyFix detrás de un proxy y ordena los pasos de cada despliegue.",
    skillId: "flask",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "arrancar la app con Gunicorn, elegir workers, configurar `ProxyFix` y ordenar los pasos de un despliegue.",
    blocks: [
      {
        type: "p",
        text: "Subiste la tienda a un servidor y la arrancaste con `flask run`. La consola misma te advierte: «This is a development server. Do not use it in a production deployment». El día de ofertas, con cientos de clientes a la vez, la tienda se arrastra.",
      },
      {
        type: "term",
        term: "WSGI",
        definition: "el estándar de Python que define cómo un servidor web le pasa los pedidos a una app como Flask. Cualquier servidor WSGI puede ejecutar cualquier app WSGI.",
      },
      {
        type: "term",
        term: "Worker",
        definition: "cada uno de los procesos que ejecutan una copia de tu app en paralelo. Con cuatro workers, se atienden cuatro pedidos a la vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`flask run` es una cocina de casa: perfecta para probar recetas. Gunicorn es la cocina de un restaurante: un jefe (el proceso maestro) reparte los pedidos entre varios cocineros (los workers) y, si uno se descompone, lo reemplaza.",
      },
      { type: "h2", text: "Arrancar con Gunicorn" },
      {
        type: "code",
        lang: "bash",
        code: `uv add gunicorn

gunicorn "tienda:create_app()" \\
  --bind 0.0.0.0:8000 \\
  --workers 4 \\
  --timeout 30 \\
  --access-logfile -`,
        caption: "Gunicorn puede llamar a la factory directamente; `-` envía los logs a la salida estándar.",
      },
      {
        type: "p",
        text: "Gunicorn es el servidor WSGI más usado para Flask en Linux. `--workers` fija cuántos procesos atienden pedidos. Su documentación sugiere empezar con `2 × núcleos + 1` y ajustar midiendo memoria y tiempos de respuesta. `--timeout` reinicia un worker que tarda demasiado en responder.",
      },
      {
        type: "check",
        question: "Tu servidor tiene 2 núcleos y arrancas Gunicorn con 1 worker síncrono. Un pedido tarda 3 segundos en generar un informe. ¿Qué les pasa a los demás clientes durante esos 3 segundos?",
        options: [
          "Nada: Flask atiende a todos a la vez automáticamente, porque cada pedido abre su propio hilo.",
          "Esperan: el único worker está ocupado. Con más workers, otros pedidos se atenderían en paralelo.",
          "Reciben un error 404 hasta que el worker termine el informe y vuelva a estar libre.",
        ],
        answer: 1,
        explanation: "Cada worker síncrono atiende un pedido a la vez. Por eso se usan varios. Y las tareas largas, como un informe, conviene sacarlas del pedido y mandarlas a una cola de tareas en segundo plano.",
      },
      { type: "h2", text: "Detrás de un proxy" },
      {
        type: "term",
        term: "Proxy inverso",
        definition: "un servidor que recibe el tráfico de internet antes que tu app, por ejemplo Nginx, Caddy o el balanceador de tu nube, y se lo reenvía.",
      },
      {
        type: "p",
        text: "Delante de Gunicorn suele ir un proxy inverso que maneja HTTPS, sirve los archivos estáticos y aguanta clientes lentos. Pero entonces, para tu app, todos los pedidos vienen del proxy: `request.remote_addr` muestra la IP del proxy y `url_for(..., _external=True)` genera direcciones `http` en lugar de `https`.",
      },
      {
        type: "code",
        lang: "python",
        code: `from werkzeug.middleware.proxy_fix import ProxyFix

def create_app():
    app = Flask(__name__)
    # ... configuración, extensiones y blueprints ...
    if app.config.get("DETRAS_DE_PROXY"):
        # confía en exactamente UN proxy: el nuestro
        app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)
    return app`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`ProxyFix` lee cabeceras como `X-Forwarded-For`, que cualquiera puede inventar. Configúralo con el número exacto de proxies que tienes. Si confías en más de los reales, un atacante puede falsificar su IP y saltarse, por ejemplo, el límite de intentos de login.",
      },
      { type: "h2", text: "Los pasos de un despliegue" },
      {
        type: "diagram",
        caption: "El orden importa: la base se actualiza antes de que arranque el código que la necesita.",
        layout: "flow",
        nodes: [
          { label: "Tests en la CI", sub: "pytest pasa" },
          { label: "Construir imagen", sub: "dependencias del lockfile" },
          { label: "flask db upgrade", sub: "migraciones pendientes", highlight: true },
          { label: "Arrancar Gunicorn", sub: "con la versión nueva" },
          { label: "Health check", sub: "/salud responde 200" },
        ],
      },
      {
        type: "list",
        items: [
          "Configuración y secretos por variables de entorno, con `debug` apagado.",
          "En contenedores, una imagen liviana que corre con un usuario sin privilegios de administrador.",
          "Logs a la salida estándar y un servicio de errores como Sentry.",
          "Un endpoint `/salud` para que la plataforma sepa si la app está viva.",
        ],
      },
      {
        type: "try",
        prompt: "Tu plataforma corta los pedidos que tardan más de 60 segundos, y Gunicorn tiene `--timeout 30`. Un endpoint tarda 45. ¿Qué ve el cliente y qué harías?",
        answer: "Gunicorn reinicia el worker a los 30 segundos y el cliente recibe un error, aunque la plataforma aguantaría 60. Más que subir el timeout, conviene hacer rápido ese endpoint o pasar el trabajo a una tarea en segundo plano y responder enseguida con un 202 («aceptado, en proceso»).",
      },
      {
        type: "callout",
        tone: "info",
        text: "Flask acepta vistas `async def` instalando `flask[async]`, pero cada pedido sigue ocupando un worker. Si tu servicio necesita miles de conexiones simultáneas esperando a otras APIs, un framework ASGI como FastAPI o Quart encaja mejor.",
      },
      {
        type: "check",
        question: "Después de configurar `ProxyFix`, ¿qué debería mostrar `request.remote_addr` en un pedido real?",
        options: [
          "La IP del proxy inverso, porque es quien le entrega el pedido a Gunicorn.",
          "La IP del cliente que hizo el pedido, tomada de la cabecera que agrega tu proxy.",
          "Siempre `127.0.0.1`, porque Gunicorn y el proxy inverso corren en la misma máquina del servidor.",
        ],
        answer: 1,
        explanation: "Sin `ProxyFix`, verías la IP del proxy. Con él, Flask confía en la cabecera `X-Forwarded-For` que agregó tu proxy y muestra la del cliente. Por eso es clave indicar cuántos proxies hay.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu tienda está en producción. Para cerrar la ruta, vas a repasar los errores más comunes de las apps Flask, organizados por el síntoma que ves, para reconocerlos rápido.",
      },
    ],
    keyTakeaways: [
      "En producción, Flask corre en un servidor WSGI como Gunicorn, nunca con `flask run`.",
      "Empieza con `2 × núcleos + 1` workers y ajusta midiendo; saca las tareas largas del pedido.",
      "Detrás de un proxy, usa `ProxyFix` con el número exacto de proxies.",
      "Cada despliegue: tests, imagen, `flask db upgrade`, arranque y health check.",
    ],
  },
  {
    slug: "flask-errores-comunes",
    title: "Los errores más comunes (y cómo detectarlos)",
    summary: "Diagnostica los fallos típicos de una app Flask a partir de su síntoma: contextos, imports circulares, sesiones, N+1, BuildError y más.",
    skillId: "flask",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "diagnosticar los fallos típicos de una app Flask a partir de su síntoma, antes de que lleguen a producción.",
    blocks: [
      {
        type: "p",
        text: "Es tu primera semana en un equipo que mantiene una app Flask. Llega un aviso: «la página de pedidos tarda ocho segundos» y otro: «el login dejó de funcionar en producción, pero en local funciona». Lo más valioso en ese momento es reconocer el síntoma y saber dónde mirar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un médico que escucha «me duele aquí» y ya piensa en tres causas posibles. No adivina: tiene un mapa de síntomas frecuentes. Esta lección es tu mapa para Flask.",
      },
      {
        type: "term",
        term: "Traza (traceback)",
        definition: "el listado que muestra Python cuando ocurre un error, con la cadena de funciones que se estaban ejecutando. La última línea dice qué error fue.",
      },
      { type: "h2", text: "Errores al arrancar o al importar" },
      {
        type: "compare",
        caption: "El síntoma y su causa más probable",
        columns: ["Causa probable", "Qué hacer"],
        rows: [
          { label: "«Working outside of application context»", values: ["Usas `db` o `current_app` en un script o test", "Envuélvelo en `with app.app_context():`"] },
          { label: "«partially initialized module»", values: ["Import circular", "Extensiones en su archivo; imports dentro de `create_app()`"] },
          { label: "«overwriting an existing endpoint»", values: ["Dos vistas con el mismo nombre", "Renombra una de las funciones"] },
          { label: "`BuildError` en `url_for`", values: ["Endpoint mal escrito o sin el nombre del blueprint", "Usa `blueprint.vista` o `.vista`"] },
        ],
      },
      {
        type: "check",
        question: "Un test hace `db.session.add(...)` fuera de cualquier petición y falla con «Working outside of application context». ¿Cuál es la solución?",
        options: [
          "Instalar de nuevo Flask-SQLAlchemy, porque la extensión quedó registrada en otra app.",
          "Ejecutar ese código dentro de `with app.app_context():`, o usar una fixture que lo haga.",
          "Importar `app` directamente desde el paquete, así `db` la encuentra sin contexto.",
        ],
        answer: 1,
        explanation: "`db` necesita saber a qué app pertenece, y eso lo da el contexto de aplicación. En las vistas existe solo; en scripts y tests lo activas tú.",
      },
      { type: "h2", text: "Errores que aparecen en producción" },
      {
        type: "list",
        items: [
          "**El login se pierde en producción**: falta `SECRET_KEY` o cambia entre reinicios o entre servidores. Todos los servidores deben usar la misma clave fija.",
          "**La sesión no se guarda**: `SESSION_COOKIE_SECURE=True` en un entorno que se prueba sin HTTPS. El navegador descarta la cookie.",
          "**Todos los usuarios tienen la misma IP**: falta `ProxyFix` detrás del proxy.",
          "**«no such column»**: se cambió un modelo pero no se ejecutó `flask db upgrade`.",
        ],
      },
      {
        type: "p",
        text: "Un clásico: alguien usó `os.urandom(24)` como `SECRET_KEY` dentro de la factory. Cada worker de Gunicorn genera su propia clave al arrancar. Un pedido lo atiende el worker 1, el siguiente el worker 2, que no reconoce la firma: el usuario parece desconectarse al azar.",
      },
      {
        type: "code",
        lang: "python",
        code: `import os

def create_app():
    app = Flask(__name__)
    # MAL: cada worker genera una clave distinta al arrancar
    # app.config["SECRET_KEY"] = os.urandom(24)

    # BIEN: la misma clave para todos, leída del entorno
    app.config["SECRET_KEY"] = os.environ["FLASK_SECRET_KEY"]
    return app`,
        caption: "Si falta la variable, `os.environ[...]` falla al arrancar: mejor que fallar en silencio.",
      },
      {
        type: "check",
        question: "En producción, los usuarios dicen que «a veces» se les cierra la sesión sola. En local, con un solo proceso, nunca pasa. ¿Qué revisas primero?",
        options: [
          "Que la base de datos tenga índices, porque las consultas lentas hacen que la sesión venza antes de tiempo.",
          "Que todos los workers y servidores compartan la misma `SECRET_KEY`, leída de la configuración y no generada al arrancar.",
          "Que las plantillas usen herencia, porque una página sin la base no envía la cookie de sesión al navegador.",
        ],
        answer: 1,
        explanation: "«A veces» y «solo con varios procesos» apuntan a algo distinto entre workers. Una clave generada al arrancar es distinta en cada uno, y la cookie firmada por uno no vale en otro.",
      },
      { type: "h2", text: "Errores de rendimiento" },
      {
        type: "p",
        text: "Una página lenta casi nunca es culpa de Flask. Las causas típicas son el problema N+1 (una consulta por fila), listados sin paginar, una consulta sin índice o un pedido que espera a una API externa sin timeout. Antes de cambiar nada, mide: cuenta las consultas en los logs y registra cuánto tarda cada pedido con un hook.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error frecuente al apurarse: «arreglar» un problema subiendo el `--timeout` de Gunicorn o agregando workers sin medir. Eso esconde el síntoma, consume más memoria y el problema vuelve con más tráfico. Busca primero qué está lento.",
      },
      {
        type: "try",
        prompt: "La página «Mis pedidos» tarda ocho segundos y los logs muestran 300 consultas por pedido. ¿Cuál es tu hipótesis y cómo la confirmas?",
        answer: "Hipótesis: problema N+1, porque se cargan las relaciones de cada pedido una por una. Lo confirmas mirando si las consultas se repiten con distintos ids. Lo arreglas con `selectinload` y paginando la lista, y agregas un test que cuente las consultas para que no vuelva.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Antes de cada lanzamiento, repasa la lista corta: debug apagado, `SECRET_KEY` fija y secreta, migraciones aplicadas, CSRF activo, `ProxyFix` correcto, listados paginados y tests en verde.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes construir, organizar, proteger, probar y desplegar una app Flask como en un equipo real. Un buen paso siguiente es profundizar en PostgreSQL, Docker o testing, o comparar con FastAPI para servicios asíncronos.",
      },
    ],
    keyTakeaways: [
      "«Outside of application context»: activa el contexto con `app.app_context()` en scripts y tests.",
      "Sesiones que se pierden en producción suelen ser una `SECRET_KEY` distinta entre workers.",
      "Detrás de un proxy, IPs iguales y enlaces `http` en lugar de `https` apuntan a `ProxyFix`.",
      "En rendimiento, mide antes de cambiar: N+1, falta de paginación e índices son los sospechosos habituales.",
    ],
  },
];

export default lessons;
