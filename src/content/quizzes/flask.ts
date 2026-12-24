import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    "id": "flask-01",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué hace `@app.get(\"/salud\")` sobre una función de vista?",
    "options": [
      "Ejecuta la función una vez al arrancar la app",
      "Registra la función para atender peticiones GET en `/salud`",
      "Crea un blueprint llamado `salud` con esa vista",
      "Define un hook que se ejecuta antes de cada petición"
    ],
    "answer": 1,
    "explanation": "Es un atajo de `@app.route(\"/salud\", methods=[\"GET\"])` que asocia la URL y el método a la vista."
  },
  {
    "id": "flask-02",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué ocurre si una vista de Flask devuelve un `dict`?",
    "options": [
      "Flask lanza un `TypeError` porque espera `str`",
      "Se renderiza como HTML con `repr`",
      "Lo serializa a JSON (`application/json`)",
      "Se guarda en la sesión del usuario"
    ],
    "answer": 2,
    "explanation": "Desde Flask 1.1 un `dict` (y desde 2.2 una `list`) se convierte automáticamente en una respuesta JSON."
  },
  {
    "id": "flask-03",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Para qué sirve `url_for(\"catalogo.detalle\", producto_id=3)`?",
    "options": [
      "Para generar la URL del endpoint a partir de su nombre",
      "Para redirigir al usuario a la página del producto",
      "Para registrar una nueva ruta en el blueprint `catalogo`",
      "Para validar que el producto existe antes de enlazarlo"
    ],
    "answer": 0,
    "explanation": "`url_for` construye URLs a partir de endpoints, de modo que cambiar un patrón de ruta no rompe los enlaces."
  },
  {
    "id": "flask-04",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Por qué no debes usar `flask run --debug` en producción?",
    "options": [
      "Porque no soporta respuestas JSON ni cabeceras personalizadas en las vistas",
      "Porque desactiva la caché de plantillas y las recompila en cada petición",
      "Porque solo funciona en Windows y los servidores usan Linux",
      "Porque es un servidor de desarrollo y su depurador permite ejecutar código remoto"
    ],
    "answer": 3,
    "explanation": "El depurador interactivo de Werkzeug es una puerta de ejecución remota; en producción se usa un servidor WSGI como Gunicorn."
  },
  {
    "id": "flask-05",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "En Jinja2, ¿qué sintaxis imprime el valor de una variable?",
    "options": [
      "`{% nombre %}`",
      "`{{ nombre }}`",
      "`{# nombre #}`",
      "`${nombre}`"
    ],
    "answer": 1,
    "explanation": "`{{ }}` imprime expresiones (con autoescape), `{% %}` controla el flujo y `{# #}` son comentarios."
  },
  {
    "id": "flask-06",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué extensión se usa habitualmente para gestionar migraciones de esquema en Flask?",
    "options": [
      "Flask-Login",
      "Flask-WTF",
      "Flask-Migrate",
      "Flask-CORS"
    ],
    "answer": 2,
    "explanation": "Flask-Migrate integra Alembic y añade los comandos `flask db migrate` y `flask db upgrade`."
  },
  {
    "id": "flask-07",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué objeto usas para leer los parámetros de la query string, como `?page=2`?",
    "options": [
      "`request.args`",
      "`request.form`",
      "`session`",
      "`g`"
    ],
    "answer": 0,
    "explanation": "`request.args` contiene la query string; `request.args.get(\"page\", 1, type=int)` convierte y aplica un valor por defecto."
  },
  {
    "id": "flask-08",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "¿Cuál es la principal ventaja del patrón application factory (`create_app`)?",
    "options": [
      "Hace la app más rápida en producción al precargar las rutas al importar",
      "Permite crear instancias con configuraciones distintas y evita imports circulares",
      "Elimina la necesidad de blueprints porque registra todas las vistas sola",
      "Activa el modo debug automáticamente cuando detecta un entorno de pruebas"
    ],
    "answer": 1,
    "explanation": "Una función que construye la app permite configuraciones de test o producción aisladas y vincular extensiones con `init_app`."
  },
  {
    "id": "flask-09",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Con la ruta `@app.get(\"/archivos/<path:ruta>\")`, ¿qué recibe la vista al pedir `/archivos/docs/guia.pdf`?",
    "options": [
      "Un 404, porque la ruta tiene barras",
      "`ruta = \"docs\"`",
      "`ruta = \"guia.pdf\"`",
      "`ruta = \"docs/guia.pdf\"`"
    ],
    "answer": 3,
    "explanation": "El conversor `path` acepta barras, a diferencia de `string`, que es el conversor por defecto."
  },
  {
    "id": "flask-10",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Un blueprint se crea con `Blueprint(\"auth\", __name__, url_prefix=\"/auth\")` y tiene la vista `login`. ¿Cuál es su endpoint?",
    "options": [
      "`login`",
      "`/auth/login`",
      "`auth.login`",
      "`auth_login`"
    ],
    "answer": 2,
    "explanation": "Los endpoints de un blueprint llevan su nombre como espacio de nombres; dentro del blueprint también vale `.login`."
  },
  {
    "id": "flask-11",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "¿Qué afirmación sobre la sesión por defecto de Flask es correcta?",
    "options": [
      "Es una cookie firmada con `SECRET_KEY`: se puede leer, pero no modificar",
      "Se guarda cifrada en el servidor y la cookie solo lleva un identificador",
      "Es una cookie cifrada con `SECRET_KEY` que nadie puede leer ni modificar",
      "Se almacena en la base de datos configurada en `SQLALCHEMY_DATABASE_URI`"
    ],
    "answer": 0,
    "explanation": "La sesión se serializa y firma en una cookie; no guardes en ella datos sensibles porque su contenido es legible."
  },
  {
    "id": "flask-12",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "¿Qué hace `app.config.from_prefixed_env()`?",
    "options": [
      "Carga un archivo `.env` del disco con las variables del proyecto",
      "Carga en la config las variables de entorno `FLASK_*`, quitándoles el prefijo",
      "Exporta la configuración actual como variables de entorno del proceso",
      "Borra de la configuración las claves que no tengan el prefijo `FLASK_`"
    ],
    "answer": 1,
    "explanation": "`FLASK_SECRET_KEY` pasa a `SECRET_KEY`, e intenta interpretar los valores como JSON."
  },
  {
    "id": "flask-13",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "En Flask-SQLAlchemy con el estilo de SQLAlchemy 2.0, ¿cómo obtienes un producto por id o un 404?",
    "options": [
      "`Producto.find(id)`",
      "`db.session.query_404(id)`",
      "`Producto.get(id) or abort()`",
      "`db.get_or_404(Producto, id)`"
    ],
    "answer": 3,
    "explanation": "`db.get_or_404` busca por clave primaria y responde 404 si no existe."
  },
  {
    "id": "flask-14",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "¿Qué hace `@login_required` de Flask-Login si el usuario no ha iniciado sesión?",
    "options": [
      "Lanza una excepción `PermissionError` que debes capturar con `errorhandler`",
      "Muestra la vista igualmente con `current_user = None`",
      "Redirige a `login_manager.login_view` (o responde 401 si no hay)",
      "Cierra la sesión y responde 500"
    ],
    "answer": 2,
    "explanation": "Redirige a la vista de login con el parámetro `next`; sin `login_view` configurado responde 401."
  },
  {
    "id": "flask-15",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "En un test con `client = app.test_client()`, ¿cómo envías un cuerpo JSON en un POST?",
    "options": [
      "`client.post(\"/api\", json={\"a\": 1})`",
      "`client.post(\"/api\", body=json.dumps(...))`",
      "`client.json(\"/api\", {\"a\": 1})`",
      "`client.post(\"/api\").json = {\"a\": 1}`"
    ],
    "answer": 0,
    "explanation": "El parámetro `json=` serializa el objeto y fija el `Content-Type` adecuado; la respuesta expone `resp.json`."
  },
  {
    "id": "flask-16",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Un usuario guarda como nombre `<script>alert(1)</script>` y lo muestras con `{{ usuario.nombre }}` en `perfil.html`. ¿Qué ocurre?",
    "options": [
      "Se ejecuta el script: Jinja2 no escapa por defecto si no usas `|e`",
      "Se muestra como texto: Flask activa el autoescape en plantillas `.html`",
      "Flask lanza un error de seguridad al renderizar la plantilla",
      "El nombre se elimina del HTML y queda la etiqueta vacía"
    ],
    "answer": 1,
    "explanation": "El autoescape convierte `<` y `>` en entidades; solo `|safe` o `Markup` lo desactivarían."
  },
  {
    "id": "flask-17",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "¿Por qué la protección CSRF es necesaria aunque uses cookies de sesión `HttpOnly`?",
    "options": [
      "Porque `HttpOnly` cifra la cookie pero no la firma, y un atacante puede alterarla en tránsito",
      "Porque `HttpOnly` impide el login en navegadores antiguos y hay que compensarlo con un token",
      "Porque el CSRF solo afecta a APIs con tokens y `HttpOnly` no cubre las cabeceras `Authorization`",
      "Porque el navegador adjunta la cookie a peticiones forzadas desde otra web; `HttpOnly` solo impide leerla"
    ],
    "answer": 3,
    "explanation": "CSRF explota que el navegador envía la cookie automáticamente; se mitiga con tokens CSRF (Flask-WTF) y `SameSite`."
  },
  {
    "id": "flask-18",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Tu app corre en Gunicorn detrás de Nginx y `request.remote_addr` siempre es `127.0.0.1`. ¿Cuál es la solución correcta?",
    "options": [
      "Leer `X-Forwarded-For` directamente y confiar en el primer valor",
      "Quitar Nginx y exponer Gunicorn directamente en el puerto 80",
      "Envolver la app con `ProxyFix(app.wsgi_app, x_for=1, x_proto=1)`",
      "Activar `DEBUG=True` para que Werkzeug muestre la IP real"
    ],
    "answer": 2,
    "explanation": "`ProxyFix` usa las cabeceras del proxy de confianza; confiar ciegamente en `X-Forwarded-For` permite falsificar la IP."
  },
  {
    "id": "flask-19",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Tras un login, rediriges a `request.args[\"next\"]` sin validarlo. ¿Qué vulnerabilidad introduces?",
    "options": [
      "Open redirect: tu login puede acabar en una web de phishing",
      "Inyección SQL a través del parámetro `next` de la URL",
      "XSS almacenado en la sesión del usuario que inicia sesión",
      "Denegación de servicio por redirecciones en bucle infinito"
    ],
    "answer": 0,
    "explanation": "Valida que `next` sea una ruta relativa interna (sin esquema ni host) antes de redirigir."
  },
  {
    "id": "flask-20",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Tienes `@app.after_request` que usa `g.inicio`, fijado en `@app.before_request`. ¿Dónde vive `g`?",
    "options": [
      "Persiste entre todas las peticiones del mismo usuario, como la sesión",
      "Es global a todo el proceso y se comparte entre los hilos del worker",
      "Se guarda en la cookie de sesión",
      "En el contexto de aplicación, que en una petición normal dura esa petición"
    ],
    "answer": 3,
    "explanation": "`g` es un espacio por contexto; para datos entre peticiones usa la sesión, una caché o la base de datos."
  },
  {
    "id": "flask-21",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "En una lista de pedidos accedes a `pedido.cliente.nombre` para cada uno de 100 pedidos y ves 101 consultas. ¿Cómo lo corriges?",
    "options": [
      "Aumentando el número de workers de Gunicorn para paralelizar consultas",
      "Cargando de antemano la relación con `selectinload` o `joinedload` en la consulta",
      "Llamando a `db.session.commit()` dentro del bucle para vaciar la sesión",
      "Usando `db.create_all()` antes de la consulta para crear los índices"
    ],
    "answer": 1,
    "explanation": "Es el problema N+1 de la carga perezosa; las opciones de carga anticipada lo reducen a una o dos consultas."
  },
  {
    "id": "flask-22",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Registras `@api_bp.errorhandler(404)` en el blueprint de la API, pero `GET /api/v1/no-existe` sigue devolviendo HTML. ¿Por qué?",
    "options": [
      "Porque los blueprints no admiten manejadores de error para códigos HTTP estándar",
      "Porque el 404 solo se maneja con `errorhandler` en modo debug, no en producción",
      "Porque el 404 de enrutamiento ocurre antes de elegir blueprint; va en `app.errorhandler`",
      "Porque falta llamar a `abort(404)` en `create_app` para activar el manejador del blueprint"
    ],
    "answer": 2,
    "explanation": "Los manejadores de blueprint solo ven errores lanzados desde sus vistas; los 404/405 de enrutamiento van al manejador de la app."
  },
  {
    "id": "flask-23",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Por qué se dice que Flask es un «microframework»?",
    "options": [
      "Porque solo sirve para apps pequeñas de una única ruta",
      "Porque su núcleo es mínimo y lo demás son extensiones",
      "Porque no puede generar HTML, solo JSON",
      "Porque corre solo en servidores con poca memoria y CPU"
    ],
    "answer": 1,
    "explanation": "El núcleo de Flask resuelve rutas, peticiones, respuestas y plantillas; base de datos, login y demás llegan como extensiones que eliges tú."
  },
  {
    "id": "flask-24",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "Una ruta está registrada solo con `@app.post(\"/pedidos\")`. ¿Qué responde Flask a un `GET /pedidos`?",
    "options": [
      "`404 Not Found`",
      "`405 Method Not Allowed`",
      "`200` con el cuerpo vacío",
      "`302` hacia la misma URL con POST"
    ],
    "answer": 1,
    "explanation": "La URL existe pero no acepta ese método, así que Flask responde 405 e incluye la cabecera `Allow` con los métodos válidos."
  },
  {
    "id": "flask-25",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "Con la ruta `@app.get(\"/productos/<int:producto_id>\")`, ¿qué pasa al pedir `/productos/abc`?",
    "options": [
      "La vista recibe `producto_id = \"abc\"` como texto plano",
      "La vista recibe `producto_id = 0`",
      "Flask responde 404: la URL no coincide con la ruta",
      "Flask lanza un `ValueError` y responde 500"
    ],
    "answer": 2,
    "explanation": "El conversor `int` forma parte del patrón: si el segmento no es un entero, la ruta no coincide y el resultado es un 404."
  },
  {
    "id": "flask-26",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "Un formulario HTML con `method=\"post\"` envía el campo `email`. ¿Dónde lo lees en la vista?",
    "options": [
      "`request.args[\"email\"]`",
      "`request.form[\"email\"]`",
      "`request.json[\"email\"]`",
      "`request.values.email()`"
    ],
    "answer": 1,
    "explanation": "Los campos de un formulario enviado por POST llegan en `request.form`; `request.args` es solo la query string."
  },
  {
    "id": "flask-27",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Dónde llega un archivo subido con `<input type=\"file\" name=\"foto\">` en un formulario `multipart/form-data`?",
    "options": [
      "En `request.form[\"foto\"]`",
      "En `request.data[\"foto\"]` como bytes",
      "En `request.args[\"foto\"]`",
      "En `request.files[\"foto\"]`"
    ],
    "answer": 3,
    "explanation": "Flask separa los archivos del resto de los campos: los textos van a `request.form` y los archivos a `request.files`, como objetos `FileStorage`."
  },
  {
    "id": "flask-28",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué código de estado envía por defecto `return redirect(url_for(\"inicio\"))`?",
    "options": [
      "`200 OK`",
      "`301 Moved Permanently`",
      "`302 Found`",
      "`307 Temporary Redirect`"
    ],
    "answer": 2,
    "explanation": "`redirect` usa 302 salvo que le pases otro código, por ejemplo `redirect(url, code=301)`."
  },
  {
    "id": "flask-29",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "En Jinja2, ¿qué hace `{% extends \"base.html\" %}` al inicio de una plantilla?",
    "options": [
      "Copia `base.html` al final de la página actual",
      "Importa las variables de Python definidas en `base.html`",
      "Hereda el esqueleto de `base.html` y sobrescribe sus bloques",
      "Incluye `base.html` solo si existe en disco"
    ],
    "answer": 2,
    "explanation": "La herencia permite escribir el esqueleto una vez; la plantilla hija solo redefine los `{% block %}` que necesita."
  },
  {
    "id": "flask-30",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué muestra `{{ usuario.apodo|default(\"Anónimo\") }}` si `apodo` no está definido?",
    "options": [
      "Un texto vacío",
      "La palabra `None`",
      "Un error `UndefinedError`",
      "El texto `Anónimo`"
    ],
    "answer": 3,
    "explanation": "El filtro `default` devuelve el valor alternativo cuando la variable no está definida."
  },
  {
    "id": "flask-31",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Para qué sirve `flash(\"Pedido guardado\")` en Flask?",
    "options": [
      "Para imprimir un mensaje en la consola del servidor",
      "Para guardar un aviso que se mostrará en la próxima petición",
      "Para enviar una notificación push al navegador del usuario",
      "Para registrar el mensaje en el log de errores"
    ],
    "answer": 1,
    "explanation": "El mensaje se guarda en la sesión y se lee con `get_flashed_messages()`, típicamente en la página a la que rediriges."
  },
  {
    "id": "flask-32",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué es lo correcto con la `SECRET_KEY` de una app Flask en producción?",
    "options": [
      "Que sea una palabra fácil de recordar para el equipo",
      "Larga, aleatoria y leída desde una variable de entorno",
      "Que esté escrita en `config.py` dentro del repositorio",
      "Que sea la misma en desarrollo, en pruebas y en producción"
    ],
    "answer": 1,
    "explanation": "La clave firma la sesión: si alguien la conoce puede fabricar cookies válidas, así que debe ser impredecible y quedar fuera del código."
  },
  {
    "id": "flask-33",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué decorador ejecuta una función antes de cada petición de la app?",
    "options": [
      "`@app.before_request`",
      "`@app.after_request`",
      "`@app.teardown_request`",
      "`@app.context_processor`"
    ],
    "answer": 0,
    "explanation": "`before_request` corre antes de la vista; si devuelve una respuesta, la vista ya no se ejecuta."
  },
  {
    "id": "flask-34",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "En Flask-SQLAlchemy, ¿qué representa una clase que hereda de `db.Model`?",
    "options": [
      "Una conexión abierta a la base de datos",
      "Una consulta guardada que se ejecuta al importarla",
      "Una tabla, donde cada instancia es una fila",
      "Un formulario HTML ligado a la base"
    ],
    "answer": 2,
    "explanation": "El modelo describe las columnas de una tabla y cada objeto creado a partir de él corresponde a una fila."
  },
  {
    "id": "flask-35",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Cómo debes guardar las contraseñas de los usuarios?",
    "options": [
      "Cifradas con la `SECRET_KEY` de la app",
      "En texto plano en una tabla aparte",
      "Como hash con `generate_password_hash`",
      "Codificadas en Base64 en la sesión"
    ],
    "answer": 2,
    "explanation": "Un hash lento y con sal no se puede revertir; para verificar se usa `check_password_hash` con la contraseña que llega."
  },
  {
    "id": "flask-36",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "En Flask-Login, ¿para qué sirve la función decorada con `@login_manager.user_loader`?",
    "options": [
      "Para validar el formulario de login",
      "Para crear la tabla de usuarios al arrancar",
      "Para redirigir al usuario a la portada tras cerrar sesión",
      "Para obtener el usuario a partir del id de la sesión"
    ],
    "answer": 3,
    "explanation": "En cada petición Flask-Login toma el id de la sesión y llama a esa función para obtener `current_user`."
  },
  {
    "id": "flask-37",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "Un cliente envía a tu API un JSON al que le falta un campo obligatorio. ¿Qué respuesta conviene?",
    "options": [
      "`200` con un campo `error` en el cuerpo",
      "`400` con el detalle de cada error",
      "`500` porque la vista no pudo continuar",
      "`404` porque falta un dato del recurso"
    ],
    "answer": 1,
    "explanation": "El error es del cliente: un 4xx con los errores concretos le permite corregir la petición; 200 oculta el fallo y 500 culpa al servidor."
  },
  {
    "id": "flask-38",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué es CORS?",
    "options": [
      "Un método estándar para autenticar APIs con tokens firmados",
      "Una regla del navegador sobre qué orígenes leen respuestas",
      "Un firewall del servidor que bloquea las IP de otros países",
      "Un formato para cifrar las cookies de sesión"
    ],
    "answer": 1,
    "explanation": "CORS decide si JavaScript de otro origen puede leer la respuesta; no impide que `curl` u otro servidor llamen a tu API."
  },
  {
    "id": "flask-39",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Registras `@app.get(\"/contacto\")` (sin barra final). ¿Qué pasa al pedir `/contacto/`?",
    "options": [
      "Redirige a `/contacto`",
      "Atiende la misma vista sin cambios",
      "Responde 404",
      "Responde 405"
    ],
    "answer": 2,
    "explanation": "Sin barra final en la regla, la URL con barra no coincide; solo la regla `\"/contacto/\"` redirige la versión sin barra hacia la que la tiene."
  },
  {
    "id": "flask-40",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "`datos = request.get_json(silent=True)` y el cliente envía un cuerpo que no es JSON válido. ¿Qué vale `datos`?",
    "options": [
      "Un diccionario vacío `{}`",
      "`None`",
      "El cuerpo como texto",
      "Se lanza un error 400 igual"
    ],
    "answer": 1,
    "explanation": "Con `silent=True` los fallos de parseo no lanzan error y el método devuelve `None`, así que debes comprobarlo antes de usarlo."
  },
  {
    "id": "flask-41",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "¿Qué envía `return {\"id\": 7}, 201, {\"Location\": \"/pedidos/7\"}` desde una vista?",
    "options": [
      "JSON con estado 201 y la cabecera `Location`",
      "Una tupla serializada como una lista JSON de tres elementos",
      "JSON con estado 200 y el 201 en el cuerpo",
      "Una redirección 201 hacia `/pedidos/7`"
    ],
    "answer": 0,
    "explanation": "Una vista puede devolver la tupla (cuerpo, estado, cabeceras); Flask arma la respuesta con esas tres partes."
  },
  {
    "id": "flask-42",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Quieres guardar el tema elegido por el usuario en una cookie. ¿Qué código lo hace?",
    "options": [
      "`request.cookies[\"tema\"] = \"oscuro\"` antes de devolver el HTML",
      "`session.set_cookie(\"tema\", \"oscuro\")` en la vista",
      "`return html, {\"cookie\": \"tema=oscuro\"}`",
      "`make_response(html)` y luego `.set_cookie(\"tema\", \"oscuro\")`"
    ],
    "answer": 3,
    "explanation": "`request.cookies` es de solo lectura; para escribir una cookie necesitas el objeto respuesta, que obtienes con `make_response`."
  },
  {
    "id": "flask-43",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "La vista `buscar` está en la ruta `/buscar`. ¿Qué devuelve `url_for(\"buscar\", q=\"sillas\", page=2)`?",
    "options": [
      "`/buscar?q=sillas&page=2`",
      "`/buscar/sillas/2`",
      "Un `BuildError` por argumentos de más",
      "`/buscar` sin parámetros"
    ],
    "answer": 0,
    "explanation": "Los argumentos que no forman parte del patrón de la ruta se agregan como query string."
  },
  {
    "id": "flask-44",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "¿Qué muestra esta plantilla si `productos` es una lista vacía?\n`{% for p in productos %}<li>{{ p.nombre }}</li>{% else %}<p>Sin productos</p>{% endfor %}`",
    "options": [
      "Nada, porque el bucle no itera",
      "Un `<li>` vacío",
      "Un error porque `for` no admite `else`",
      "`<p>Sin productos</p>`"
    ],
    "answer": 3,
    "explanation": "En Jinja2 el bloque `else` de un `for` se ejecuta cuando la secuencia está vacía."
  },
  {
    "id": "flask-45",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "¿Cuándo es aceptable mostrar un campo con `{{ articulo.cuerpo|safe }}`?",
    "options": [
      "Cuando el campo viene de un formulario con validación de largo",
      "Siempre que la página requiera login",
      "Cuando el usuario marcó la casilla de HTML",
      "Cuando ese HTML lo generaste o saneaste tú antes de guardarlo"
    ],
    "answer": 3,
    "explanation": "`safe` desactiva el autoescape para ese valor; solo es seguro si el contenido ya está libre de HTML malicioso."
  },
  {
    "id": "flask-46",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Tras procesar un POST de formulario válido, ¿por qué conviene `redirect` en lugar de `render_template`?",
    "options": [
      "Porque `render_template` no funciona después de un POST",
      "Para que el navegador guarde el formulario en caché",
      "Porque los mensajes flash solo se ven con un 200",
      "Para que un F5 no vuelva a enviar el formulario"
    ],
    "answer": 3,
    "explanation": "Es el patrón Post/Redirect/Get: la página final se pide con GET y un F5 ya no repite la compra o el alta."
  },
  {
    "id": "flask-47",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "En una app con factory, ¿por qué se crea `db = SQLAlchemy()` en `extensions.py` y se llama `db.init_app(app)` dentro de `create_app`?",
    "options": [
      "Porque `SQLAlchemy(app)` está prohibido desde Flask 2",
      "Para que la conexión a la base se abra apenas se importa el módulo",
      "Para que cada vista cree su propia instancia de `db`",
      "Para que la extensión exista sin app y se ligue a cada una"
    ],
    "answer": 3,
    "explanation": "Separar creación e inicialización evita importaciones circulares y permite crear varias apps (por ejemplo, una por test) con la misma extensión."
  },
  {
    "id": "flask-48",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Todas las vistas del área de administración deben exigir sesión. ¿Cuál es la forma más limpia de hacerlo?",
    "options": [
      "Un `@app.before_request` que mire si la URL tiene `admin`",
      "Copiar la comprobación al inicio de cada vista",
      "Un `@admin_bp.before_request` que compruebe la sesión",
      "Un `@admin_bp.after_request` que borre la respuesta"
    ],
    "answer": 2,
    "explanation": "Un hook de blueprint solo corre para sus vistas, así que la regla queda en un único lugar y no afecta al resto de la app."
  },
  {
    "id": "flask-49",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Un blueprint necesita leer el valor de configuración `TAMANO_PAGINA`. ¿Cómo lo haces dentro de una vista?",
    "options": [
      "`from app import app` y `app.config[\"TAMANO_PAGINA\"]`",
      "`os.environ[\"TAMANO_PAGINA\"]` directamente",
      "`request.config[\"TAMANO_PAGINA\"]`",
      "`current_app.config[\"TAMANO_PAGINA\"]`"
    ],
    "answer": 3,
    "explanation": "`current_app` apunta a la app que atiende la petición, sin importar el objeto de la factory ni crear importaciones circulares."
  },
  {
    "id": "flask-50",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Un script `cargar_datos.py` llama a `db.session.add(...)` y falla con `RuntimeError: Working outside of application context`. ¿Qué cambio lo arregla?",
    "options": [
      "Llamar a `db.create_all()` al inicio del script",
      "Ejecutarlo con `flask run` en lugar de `python`",
      "Envolver el código en `with app.app_context():`",
      "Pasar `app` como argumento a `db.session.add`"
    ],
    "answer": 2,
    "explanation": "Fuera de una petición no hay contexto de aplicación; `app_context()` lo crea para que `db` sepa qué app y configuración usar."
  },
  {
    "id": "flask-51",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Al hacer `db.session.commit()` salta un `IntegrityError` por un email duplicado. ¿Qué debes hacer antes de seguir usando la sesión?",
    "options": [
      "Llamar a `db.session.rollback()`",
      "Llamar otra vez a `db.session.commit()`",
      "Crear un nuevo objeto `SQLAlchemy()`",
      "Nada, la sesión se limpia sola"
    ],
    "answer": 0,
    "explanation": "Tras un fallo en el commit la transacción queda inválida; `rollback()` la descarta y deja la sesión lista para usarse otra vez."
  },
  {
    "id": "flask-52",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Agregaste un campo `telefono` a un modelo. ¿Cuál es la secuencia correcta con Flask-Migrate?",
    "options": [
      "`flask db migrate`, revisar el script y `flask db upgrade`",
      "`flask db upgrade` y luego `flask db migrate` para registrarlo",
      "`db.create_all()` en producción para sumar la columna",
      "`flask db init` de nuevo y luego `flask db upgrade`"
    ],
    "answer": 0,
    "explanation": "`migrate` genera el script comparando modelos y base, conviene revisarlo, y `upgrade` lo aplica."
  },
  {
    "id": "flask-53",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Este código no guarda el producto en el carrito entre peticiones. ¿Por qué?\n`session[\"carrito\"].append(producto_id)`",
    "options": [
      "La sesión de Flask no admite listas, solo textos y números",
      "Falta llamar a `session.commit()` al final",
      "`append` borra la sesión porque cambia su tamaño",
      "Flask no ve la mutación; falta `session.modified = True`"
    ],
    "answer": 3,
    "explanation": "La sesión solo se marca como modificada si asignas una clave; al mutar un objeto interno debes indicarlo con `session.modified = True` o reasignar la lista."
  },
  {
    "id": "flask-54",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "En la plantilla base quieres mostrar el enlace «Salir» solo a usuarios con sesión iniciada. ¿Qué condición usas?",
    "options": [
      "`{% if current_user.is_authenticated %}`",
      "`{% if session.user %}`",
      "`{% if current_user %}`",
      "`{% if request.user.is_logged_in() == True %}`"
    ],
    "answer": 0,
    "explanation": "Sin sesión, `current_user` es un usuario anónimo que existe (y es verdadero), por eso hay que preguntar por `is_authenticated`."
  },
  {
    "id": "flask-55",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "¿Qué problema tiene esta línea de un endpoint paginado?\n`per_page = request.args.get(\"per_page\", 20, type=int)`",
    "options": [
      "Falta un tope: el cliente puede pedir `per_page=1000000`",
      "`type=int` lanza un error 500 si el valor no es un número válido",
      "`get` no acepta un valor por defecto numérico",
      "La paginación debe leerse de `request.form`"
    ],
    "answer": 0,
    "explanation": "Sin tope un cliente puede pedir millones de filas de una vez; se acota con algo como `min(per_page, 100)`."
  },
  {
    "id": "flask-56",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "En un test, ¿qué hace `client.post(\"/login\", data={...}, follow_redirects=True)`?",
    "options": [
      "Sigue las redirecciones y devuelve la página final",
      "Falla si la vista responde con una redirección",
      "Envía el formulario dos veces para probar duplicados",
      "Devuelve solo la cabecera `Location` de la redirección"
    ],
    "answer": 0,
    "explanation": "Con `follow_redirects=True` el cliente de test pide la URL de destino, así puedes comprobar el contenido de la página final."
  },
  {
    "id": "flask-57",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "¿Qué logras con `SESSION_COOKIE_SECURE = True`?",
    "options": [
      "Que el JavaScript de la página no pueda leer la cookie de sesión",
      "Que la cookie se cifre con la `SECRET_KEY`",
      "Que la cookie no se envíe desde otros sitios",
      "Que la cookie de sesión viaje solo por HTTPS"
    ],
    "answer": 3,
    "explanation": "`Secure` restringe la cookie a HTTPS; `HttpOnly` la oculta a JavaScript y `SameSite` limita los envíos entre sitios."
  },
  {
    "id": "flask-58",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Agregas una columna a un modelo, despliegas y ves `no such column` en producción, aunque el arranque ejecuta `db.create_all()`. ¿Por qué?",
    "options": [
      "`create_all` crea tablas nuevas, pero no altera las existentes",
      "`create_all` solo funciona con SQLite",
      "Las columnas nuevas se crean recién con el primer INSERT que llega",
      "Falta reiniciar la base de datos con `db.drop_all()`"
    ],
    "answer": 0,
    "explanation": "Para cambiar tablas existentes sin perder datos necesitas una migración con Flask-Migrate."
  },
  {
    "id": "flask-59",
    "skillId": "flask",
    "difficulty": 2,
    "prompt": "Dentro de una vista del blueprint `auth` escribes `url_for(\"login\")` y obtienes `BuildError`. ¿Cuál es la causa?",
    "options": [
      "El endpoint real se llama `auth.login`",
      "Falta registrar la ruta con `methods=[\"GET\"]`",
      "`url_for` no funciona dentro de blueprints",
      "La vista `login` debe llamarse `login_view`"
    ],
    "answer": 0,
    "explanation": "Las vistas de un blueprint se registran con el prefijo de su nombre; usa `\"auth.login\"` o `\".login\"` dentro del mismo blueprint."
  },
  {
    "id": "flask-60",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Renombras la columna `nombre` a `nombre_completo` y `flask db migrate` genera un `drop_column` y un `add_column`. ¿Qué haces antes de `upgrade`?",
    "options": [
      "Cambiarlo por `op.alter_column(..., new_column_name=...)`",
      "Aplicarlo tal cual: Alembic copia los datos de una columna a la otra",
      "Ejecutar `db.create_all()` después del upgrade",
      "Borrar la carpeta `migrations` y regenerarla"
    ],
    "answer": 0,
    "explanation": "Autogenerate no detecta renombres; aplicado así borraría la columna con sus datos, por eso el script se revisa y se corrige."
  },
  {
    "id": "flask-61",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Una API pagina con `?page=N` ordenando por fecha descendente. Mientras un cliente recorre páginas se insertan pedidos nuevos y ve repetidos. ¿Qué solución lo evita?",
    "options": [
      "Subir `per_page` para que haya menos páginas",
      "Paginar por cursor, desde el último elemento visto",
      "Ordenar de forma aleatoria en cada página",
      "Cachear la primera página durante una hora para todos"
    ],
    "answer": 1,
    "explanation": "Con offset, cada fila nueva corre las demás una posición; un cursor se ancla al último elemento visto y no depende de la posición."
  },
  {
    "id": "flask-62",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Guardas un contador de visitas en una variable global y corres Gunicorn con `-w 4`. El contador da números distintos según el pedido. ¿Por qué?",
    "options": [
      "Cada worker es un proceso con su propia copia",
      "Gunicorn reinicia la variable en cada petición",
      "Flask borra las globales al terminar `after_request`",
      "Las variables globales están prohibidas en Flask"
    ],
    "answer": 0,
    "explanation": "Los workers no comparten memoria; el estado compartido debe vivir en una base de datos o en algo como Redis."
  },
  {
    "id": "flask-63",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Tu frontend en otro dominio envía cookies (`credentials: \"include\"`) y la API responde `Access-Control-Allow-Origin: *`. ¿Qué pasa?",
    "options": [
      "Funciona, porque `*` incluye a todos los orígenes posibles",
      "El servidor rechaza la petición con un 403",
      "El navegador la bloquea: con credenciales no vale `*`",
      "La cookie se envía pero se borra al llegar"
    ],
    "answer": 2,
    "explanation": "La especificación de CORS no permite el comodín cuando hay credenciales; hay que responder con el origen concreto y `Access-Control-Allow-Credentials: true`."
  },
  {
    "id": "flask-64",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Al crear un pedido haces `commit()` tras guardar el pedido y otro `commit()` por cada línea. Si falla la tercera línea, queda un pedido a medias. ¿Qué cambio es el correcto?",
    "options": [
      "Agregar un `time.sleep` entre cada línea",
      "Un único `commit()` al final y `rollback()` si algo falla",
      "Hacer `flush()` en lugar de `commit()` al final de cada línea",
      "Borrar el pedido a mano en un job nocturno"
    ],
    "answer": 1,
    "explanation": "Un solo commit hace que pedido y líneas se guarden juntos o no se guarde nada, que es lo que espera el negocio."
  },
  {
    "id": "flask-65",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Configuraste `app.secret_key = os.urandom(32)` en `create_app`. Con 4 workers de Gunicorn los usuarios pierden la sesión al azar. ¿Por qué?",
    "options": [
      "`os.urandom` produce claves demasiado cortas",
      "Gunicorn no admite sesiones con cookies",
      "La sesión expira por diseño cada vez que el usuario cambia de worker",
      "Cada worker tiene su propia clave y rechaza las cookies ajenas"
    ],
    "answer": 3,
    "explanation": "La sesión se firma con la clave; si cada proceso tiene la suya, una cookie solo es válida en el worker que la creó. La clave debe ser fija y venir de la configuración."
  },
  {
    "id": "flask-66",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Tu login responde «Ese email no está registrado» o «Contraseña incorrecta» según el caso. ¿Qué riesgo introduce?",
    "options": [
      "Ninguno, porque la contraseña sigue hasheada",
      "Permite averiguar qué emails tienen cuenta",
      "Que el navegador guarde la contraseña en texto plano",
      "Que el token CSRF deje de ser válido"
    ],
    "answer": 1,
    "explanation": "Mensajes distintos permiten enumerar usuarios; responder siempre «Email o contraseña incorrectos» evita filtrar esa información."
  },
  {
    "id": "flask-67",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Los tests pasan uno por uno, pero fallan al correr juntos porque comparten el mismo archivo SQLite con datos de tests anteriores. ¿Qué cambio es el adecuado?",
    "options": [
      "Que una fixture cree una base limpia para cada test",
      "Ejecutar los tests siempre en el mismo orden",
      "Agregar `time.sleep(1)` entre tests",
      "Usar una sola base compartida de staging para todos los tests"
    ],
    "answer": 0,
    "explanation": "Cada test debe empezar con un estado conocido; una base nueva (o en memoria) por test elimina la dependencia del orden."
  },
  {
    "id": "flask-68",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Una vista que genera un informe tarda 45 s y los logs muestran `WORKER TIMEOUT` de Gunicorn. ¿Cuál es la solución más sólida?",
    "options": [
      "Subir `--timeout` a 600 y aumentar los workers",
      "Cambiar Gunicorn por `flask run` en producción",
      "Reintentar la petición desde el navegador hasta que funcione",
      "Generar el informe en una tarea en segundo plano"
    ],
    "answer": 3,
    "explanation": "El timeout por defecto es de 30 s; subirlo deja workers bloqueados mucho tiempo, mientras que una cola libera la petición al instante."
  },
  {
    "id": "flask-69",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "La plantilla tiene `<a href=\"{{ perfil.web }}\">Mi web</a>` y un usuario guarda `javascript:alert(1)`. ¿Qué ocurre?",
    "options": [
      "El autoescape convierte cualquier texto del usuario en inofensivo",
      "Jinja2 elimina el prefijo `javascript:` solo",
      "El autoescape no lo evita; hay que validar el esquema",
      "El navegador bloquea los enlaces de ese tipo"
    ],
    "answer": 2,
    "explanation": "El autoescape escapa caracteres como `<` o `\"`, pero esa URL no los tiene; el esquema `javascript:` se ejecuta al hacer clic."
  },
  {
    "id": "flask-70",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Tu API se autentica solo con `Authorization: Bearer` y no usa cookies. ¿Necesita protección CSRF?",
    "options": [
      "Sí, toda petición POST necesita un token CSRF",
      "Sí, porque el token Bearer viaja dentro de una cookie",
      "No, porque las API JSON no pueden recibir POST",
      "No: el navegador no adjunta esa cabecera solo"
    ],
    "answer": 3,
    "explanation": "CSRF explota credenciales que el navegador envía automáticamente, como las cookies; una cabecera que pone tu código no se envía desde un sitio ajeno."
  },
  {
    "id": "flask-71",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Alguien subió el archivo `.env` con la `SECRET_KEY` y la clave de la base a un repositorio público. ¿Qué haces primero?",
    "options": [
      "Borrar el archivo con un nuevo commit",
      "Hacer el repositorio privado y seguir usando las mismas claves",
      "Rotar la clave y las credenciales expuestas",
      "Agregar `.env` al `.gitignore` y listo"
    ],
    "answer": 2,
    "explanation": "El secreto ya quedó expuesto en el historial y pudo copiarse; solo cambiarlo lo invalida."
  },
  {
    "id": "flask-72",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Un usuario cambia su contraseña porque sospecha de un robo, pero la sesión abierta en otro equipo sigue activa. ¿Por qué pasa con la sesión por defecto de Flask?",
    "options": [
      "Es una cookie firmada que el servidor no puede revocar",
      "Flask guarda las sesiones en memoria y no las limpia",
      "La cookie se renueva sola mientras el navegador esté abierto",
      "Flask-Login no puede cerrar sesiones de ningún modo"
    ],
    "answer": 0,
    "explanation": "Una cookie firmada sigue siendo válida hasta que vence; para revocar sesiones hay que guardar algo en el servidor, como una versión de credenciales que se compare en cada petición."
  },
  {
    "id": "flask-73",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Registras `@app.errorhandler(Exception)` para devolver `{\"error\": \"interno\"}` con 500. Ahora un 404 también llega como 500. ¿Qué cambio lo arregla?",
    "options": [
      "Registrar el manejador con `@app.after_request`",
      "Quitar `abort(404)` de las vistas",
      "Devolver tal cual los errores `HTTPException`",
      "Cambiar `Exception` por `BaseException`"
    ],
    "answer": 2,
    "explanation": "Las excepciones HTTP de Werkzeug también heredan de `Exception`, así que el manejador las atrapa; hay que dejarlas pasar con su código."
  },
  {
    "id": "flask-74",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Agregas a `Usuario` una columna `pais` con `nullable=False` y sin valor por defecto. La migración falla en producción. ¿Qué estrategia es la correcta?",
    "options": [
      "Borrar la tabla y recrearla vacía",
      "Crearla con `server_default`, rellenar y luego restringir",
      "Quitar `nullable=False` del modelo para siempre y validar en la vista",
      "Ejecutar la migración de nuevo hasta que pase"
    ],
    "answer": 1,
    "explanation": "Las filas existentes no tienen valor para la columna nueva; un default o un relleno previo permite agregar la restricción sin romper datos."
  },
  {
    "id": "flask-75",
    "skillId": "flask",
    "difficulty": 3,
    "prompt": "Gunicorn corre con workers síncronos expuesto directo a Internet, y usuarios con conexiones lentas dejan la app sin capacidad. ¿Qué cambio de arquitectura ayuda?",
    "options": [
      "Ejecutar `flask run --with-threads` en su lugar",
      "Poner Nginx delante para absorber a los clientes lentos",
      "Reducir el número de workers a uno",
      "Desactivar keep-alive en los navegadores de todos los usuarios"
    ],
    "answer": 1,
    "explanation": "Un proxy inverso absorbe las conexiones lentas y entrega a Gunicorn peticiones completas, así cada worker queda ocupado poco tiempo."
  },
];

export default questions;
