import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    "id": "flask-01",
    "skillId": "flask",
    "difficulty": 1,
    "prompt": "¿Qué hace `@app.get(\"/salud\")` sobre una función de vista?",
    "options": [
      "Ejecuta la función una vez al arrancar la app",
      "Registra la función para responder a peticiones GET en `/salud`",
      "Crea un blueprint llamado `salud`",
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
      "Flask lanza un TypeError",
      "Se renderiza como HTML con `repr`",
      "Flask lo serializa a JSON con `Content-Type: application/json`",
      "Se guarda en la sesión"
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
      "Para generar la URL del endpoint a partir de su nombre y argumentos",
      "Para redirigir al usuario",
      "Para registrar una nueva ruta",
      "Para validar que el producto existe"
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
      "Porque no soporta JSON",
      "Porque desactiva las plantillas",
      "Porque solo funciona en Windows",
      "Porque es un servidor de desarrollo y el depurador permite ejecutar código arbitrario"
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
      "Hace la app más rápida en producción",
      "Permite crear instancias con configuraciones distintas y evita imports circulares",
      "Elimina la necesidad de blueprints",
      "Activa el modo debug automáticamente"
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
      "Es una cookie firmada con `SECRET_KEY`: el cliente puede leerla, pero no modificarla sin invalidar la firma",
      "Se guarda cifrada en el servidor",
      "Es una cookie cifrada que nadie puede leer",
      "Se almacena en la base de datos configurada"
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
      "Carga un archivo `.env` del disco",
      "Lee las variables de entorno que empiezan por `FLASK_` y las guarda sin el prefijo",
      "Exporta la configuración como variables de entorno",
      "Borra la configuración que no tenga prefijo"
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
      "Lanza una excepción `PermissionError`",
      "Muestra la vista igualmente con `current_user = None`",
      "Redirige a `login_manager.login_view` (o responde 401 si no está configurado)",
      "Cierra la aplicación"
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
      "Se ejecuta el script: Jinja2 no escapa por defecto",
      "Se muestra escapado como texto, porque Flask activa el autoescape en plantillas `.html`",
      "Flask lanza un error de seguridad",
      "El nombre se elimina del HTML"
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
      "Porque `HttpOnly` cifra la cookie pero no la firma",
      "Porque `HttpOnly` impide el login",
      "Porque el CSRF solo afecta a APIs con tokens",
      "Porque el navegador adjunta la cookie a peticiones que otra web le hace enviar, y `HttpOnly` solo impide leerla desde JavaScript"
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
      "Desactivar Nginx",
      "Envolver la app con `ProxyFix(app.wsgi_app, x_for=1, x_proto=1)`, confiando exactamente en un proxy",
      "Activar `DEBUG=True`"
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
      "Open redirect: un atacante puede enviar enlaces a tu login que acaban en su web de phishing",
      "Inyección SQL",
      "XSS almacenado",
      "Denegación de servicio"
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
      "Persiste entre todas las peticiones del mismo usuario",
      "Es global a todo el proceso y compartido entre hilos",
      "Se guarda en la cookie de sesión",
      "Vive mientras dura el contexto de aplicación, que en una petición normal es esa petición"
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
      "Aumentando el número de workers de Gunicorn",
      "Cargando la relación de antemano con `selectinload(Pedido.cliente)` o `joinedload`",
      "Llamando a `db.session.commit()` dentro del bucle",
      "Usando `db.create_all()` antes de la consulta"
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
      "Porque los blueprints no admiten manejadores de error",
      "Porque el 404 solo se maneja en modo debug",
      "Porque el 404 de enrutamiento ocurre antes de saber qué blueprint atiende; hay que registrarlo con `app.errorhandler`",
      "Porque falta llamar a `abort(404)` en `create_app`"
    ],
    "answer": 2,
    "explanation": "Los manejadores de blueprint solo ven errores lanzados desde sus vistas; los 404/405 de enrutamiento van al manejador de la app."
  },
];

export default questions;
