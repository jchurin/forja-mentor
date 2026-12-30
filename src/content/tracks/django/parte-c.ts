import type { Lesson } from "../../types";

/** Django (formato guiado): lecciones 17–24. Ver docs/curriculum/django.md */
const lessons: Lesson[] = [
  {
    slug: "django-middleware",
    title: "Middleware: código alrededor de cada petición",
    summary: "Escribe un middleware propio, entiende el orden de ida y vuelta tipo cebolla, cuándo corta la cadena y por qué importa su lugar en MIDDLEWARE.",
    skillId: "django",
    level: "intermedio",
    minutes: 8,
    module: "Más allá de las páginas",
    objective: "escribir un middleware, predecir el orden de ida y vuelta y ubicarlo bien en `MIDDLEWARE`.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo quiere medir cuánto tarda cada página y agregar a cada respuesta un identificador para rastrear errores en los logs. Podrías copiar esas líneas en las 40 vistas, pero alguien se olvidará de una. Lo que necesitas es código que corra en **todas** las peticiones, sin tocar las vistas.",
      },
      {
        type: "term",
        term: "Middleware",
        definition: "una capa de código que envuelve a todas las vistas: ve cada petición antes de que llegue a la vista y cada respuesta antes de que salga.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cebolla, con tu vista en el centro. La petición atraviesa las capas de afuera hacia adentro; la respuesta sale de adentro hacia afuera, pasando por las mismas capas en orden inverso. Cada capa puede mirar, agregar algo o, si quiere, no dejar pasar.",
      },
      { type: "h2", text: "Tu primer middleware" },
      {
        type: "code",
        lang: "python",
        code: `# config/middleware.py
import time
import uuid
class RequestIdMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response          # el resto de la cadena; corre una vez al arrancar

    def __call__(self, request):
        request.id = uuid.uuid4().hex             # IDA: antes de la vista
        inicio = time.perf_counter()
        response = self.get_response(request)     # capas internas + vista
        ms = (time.perf_counter() - inicio) * 1000
        response["X-Request-ID"] = request.id     # VUELTA: después de la vista
        response["Server-Timing"] = f"app;dur={ms:.1f}"
        return response`,
        caption: "Lo que está antes de get_response corre de ida; lo que está después, de vuelta.",
      },
      {
        type: "p",
        text: "Un middleware es una clase que recibe `get_response`, que representa «todo lo que sigue»: las capas internas y la vista. En `__call__` haces lo de la ida, llamas a `get_response(request)` y haces lo de la vuelta con la respuesta. Para activarlo, agrega `\"config.middleware.RequestIdMiddleware\"` a la lista `MIDDLEWARE` de `settings.py`.",
      },
      {
        type: "diagram",
        caption: "Con MIDDLEWARE = [A, B, C], la ida es A → B → C, la vista responde y la vuelta es C → B → A.",
        layout: "flow",
        nodes: [
          { label: "A (ida)" },
          { label: "B (ida)" },
          { label: "C (ida)" },
          { label: "Vista", highlight: true },
          { label: "C → B → A", sub: "vuelta en orden inverso" },
        ],
      },
      {
        type: "check",
        question: "Con `MIDDLEWARE = [A, B, C]`, cada uno imprime «ida» antes de `get_response` y «vuelta» después. ¿En qué orden aparecen las vueltas?",
        options: ["A, B, C", "C, B, A", "En el orden en que terminen, al azar"],
        answer: 1,
        explanation: "C es la capa más cercana a la vista: es la última en recibir la petición y la primera en recibir la respuesta. Por eso la vuelta es en orden inverso: C, B, A.",
      },
      { type: "h2", text: "Cortar la cadena" },
      {
        type: "p",
        text: "Un middleware puede devolver una respuesta **sin** llamar a `get_response`. Por ejemplo, un limitador que ve demasiadas peticiones de la misma IP responde 429 directamente. En ese caso, ni las capas internas ni la vista se ejecutan, y la respuesta solo vuelve por las capas que ya se habían atravesado.",
      },
      {
        type: "p",
        text: "Si la vista lanza una excepción, Django busca en los middleware un método `process_exception(request, exception)`, también en orden inverso. El primero que devuelva una respuesta la usa; si ninguno lo hace, Django arma la página de error 500.",
      },
      {
        type: "try",
        prompt: "Con `MIDDLEWARE = [Seguridad, Limitador, Auth]`, el `Limitador` corta con 429. ¿Qué capas ejecutan su ida? ¿Y su vuelta? ¿Se ejecuta la vista?",
        answer: "Ida: `Seguridad` y `Limitador`, que corta ahí. `Auth` y la vista no se ejecutan. Vuelta: solo `Seguridad`, porque el `Limitador` respondió sin llamar a `get_response` y no tiene «después». La respuesta final es 429.",
      },
      { type: "h2", text: "El orden importa" },
      {
        type: "list",
        items: [
          "`SecurityMiddleware` va primero: redirige a HTTPS y agrega cabeceras de seguridad antes que nada.",
          "`SessionMiddleware` va antes de `AuthenticationMiddleware`, porque el usuario se obtiene de la sesión.",
          "Cualquier middleware tuyo que use `request.user` va **después** de `AuthenticationMiddleware`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "El middleware corre en **todas** las peticiones, incluidos los health checks y las páginas más visitadas. Una consulta a la base de datos o una llamada a otra API dentro de un middleware multiplica su costo por todo tu tráfico. Mantenlo rápido.",
      },
      {
        type: "check",
        question: "Escribiste un middleware que registra `request.user.email` en los logs y lo pusiste primero en la lista. Falla con «no tiene atributo user». ¿Por qué?",
        options: [
          "Porque los middleware no pueden leer `request` directamente: tienen que esperar a que la vista se lo pase.",
          "Porque `request.user` lo agrega `AuthenticationMiddleware`, que todavía no corrió: tu middleware va después de él.",
          "Porque `request.user` solo existe dentro de las vistas basadas en clases, y los middleware se comportan como vistas de función.",
        ],
        answer: 1,
        explanation: "Cada middleware ve el `request` tal como lo dejaron las capas anteriores. `request.user` aparece cuando pasa `AuthenticationMiddleware`; antes de él no existe.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El middleware reacciona a cada petición. A veces quieres reaccionar a otra cosa, como «se creó un usuario», o hacer algo lento sin que el cliente espere. Eso es lo próximo: señales y tareas en segundo plano.",
      },
    ],
    keyTakeaways: [
      "Un middleware envuelve a todas las vistas: código de ida antes de `get_response` y de vuelta después.",
      "La ida sigue el orden de `MIDDLEWARE`; la vuelta, el orden inverso.",
      "Si un middleware responde sin llamar a `get_response`, corta la cadena.",
      "El orden importa: lo que usa `request.user` va después de `AuthenticationMiddleware`.",
    ],
    practice: ["django-orden-middleware"],
  },
  {
    slug: "django-senales-y-tareas",
    title: "Señales, on_commit y tareas en segundo plano",
    summary: "Usa señales con criterio, ejecuta efectos solo cuando la transacción se confirma y saca el trabajo lento de la petición con tareas.",
    skillId: "django",
    level: "intermedio",
    minutes: 8,
    module: "Más allá de las páginas",
    objective: "decidir entre una señal y una llamada explícita y sacar el trabajo lento de la petición.",
    blocks: [
      {
        type: "p",
        text: "Cuando alguien crea su cuenta en la librería, quieres crearle un perfil y mandarle un correo de bienvenida. El correo tarda dos segundos en enviarse, y el cliente mira una pantalla en blanco mientras tanto. Peor: a veces el registro falla después de enviar el correo, y la persona recibe la bienvenida a una cuenta que no existe.",
      },
      { type: "h2", text: "Señales: avisar sin conocerse" },
      {
        type: "term",
        term: "Señal",
        definition: "un aviso que Django emite cuando pasa algo, como «se guardó un objeto», para que otras partes del código reaccionen sin que el emisor las conozca.",
      },
      {
        type: "code",
        lang: "python",
        code: `# cuentas/signals.py
from django.conf import settings
from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Perfil

@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def crear_perfil(sender, instance, created, **kwargs):
    if created:                                  # solo al crear, no al editar
        Perfil.objects.create(usuario=instance)

# cuentas/apps.py, dentro de CuentasConfig:
#     def ready(self):
#         from . import signals   # registra los receptores al arrancar`,
        caption: "post_save se emite después de cada save(); created dice si fue una fila nueva.",
      },
      {
        type: "list",
        items: [
          "Las señales se ejecutan en el mismo momento y dentro de la misma transacción: si el receptor falla, falla el `save()`.",
          "`queryset.update()` y `bulk_create` **no** emiten `post_save`.",
          "Quien lee `usuario.save()` no ve que también se crea un perfil: el flujo queda oculto.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Regla práctica: si el que emite y el que reacciona son tu propio código, llama a una función explícita como `registrar_usuario()`, que crea el usuario, el perfil y encola el correo a la vista de todos. Reserva las señales para reaccionar a modelos de apps que no controlas.",
      },
      {
        type: "check",
        question: "Un receptor de `post_save` en `Libro` borra la caché del catálogo. Un script actualiza precios con `Libro.objects.filter(...).update(precio=...)` y el catálogo sigue mostrando precios viejos. ¿Por qué?",
        options: [
          "Porque la caché no se puede borrar desde una señal: hay que hacerlo desde una vista o un comando.",
          "Porque `update()` cambia las filas directamente en la base y no emite `post_save`.",
          "Porque las señales solo se disparan cuando el cambio se hace desde el admin, no desde un script.",
        ],
        answer: 1,
        explanation: "`update()` hace un único `UPDATE` en SQL sin pasar por `save()` de cada objeto, así que no hay señal. Es una trampa frecuente: si dependes de señales, cualquier `update()` o `bulk_create` se las salta.",
      },
      { type: "h2", text: "Esperar a que se confirme: on_commit" },
      {
        type: "p",
        text: "Si mandas el correo dentro de la transacción y después algo falla, la cuenta se deshace pero el correo ya salió. `transaction.on_commit(funcion)` guarda la función y la ejecuta **solo si** la transacción se confirma. Si se deshace, la función nunca corre.",
      },
      { type: "h2", text: "Sacar el trabajo lento de la petición" },
      {
        type: "term",
        term: "Tarea en segundo plano",
        definition: "un trabajo que se anota en una cola y lo ejecuta otro proceso, llamado worker, mientras la página ya respondió al usuario.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un restaurante: el mozo toma tu pedido, lo deja en la cocina y vuelve enseguida a atender. No se queda parado al lado de la hornalla. La cocina es el worker y la comanda, la tarea.",
      },
      {
        type: "code",
        lang: "python",
        code: `# cuentas/tasks.py (Django 6.0 o superior)
from django.tasks import task

@task
def enviar_bienvenida(usuario_id):
    usuario = Usuario.objects.get(pk=usuario_id)   # recibe un id, no el objeto
    ...                                            # arma y envía el correo

# en registrar_usuario(), dentro de la transacción:
transaction.on_commit(lambda: enviar_bienvenida.enqueue(usuario.pk))`,
        caption: "Se encola solo si el registro se confirma; el correo se envía fuera de la petición.",
      },
      {
        type: "p",
        text: "Desde Django 6.0, `django.tasks` da una forma estándar de declarar y encolar tareas. Django no trae el worker: en producción configuras un backend que lo tenga, como el del paquete `django-tasks`. Muchos proyectos usan **Celery** con Redis, que existe hace años y funciona igual de fondo: decoras la función y la encolas con `.delay()`.",
      },
      {
        type: "try",
        prompt: "¿Por qué la tarea recibe `usuario_id` y no el objeto `usuario` completo? Piensa en qué pasa si la tarea se ejecuta un minuto después.",
        answer: "La tarea viaja por una cola y puede correr más tarde, en otro proceso. Un id es chico y fácil de guardar; con él la tarea vuelve a leer el usuario actualizado de la base. Un objeto entero quedaría como una foto vieja y algunos no se pueden guardar en la cola.",
      },
      {
        type: "check",
        question: "La página «Descargar factura en PDF» tarda 8 segundos en generar el archivo. ¿Qué mejora más la experiencia?",
        options: [
          "Generar el PDF en una señal `post_save` apenas se guarda la factura.",
          "Encolar una tarea que genere el PDF y avisar al usuario cuando esté listo.",
          "Aumentar a 60 segundos el tiempo de espera del servidor web.",
        ],
        answer: 1,
        explanation: "Una señal corre en la misma petición, así que el usuario seguiría esperando. Aumentar el tiempo de espera solo evita el error. Una tarea hace el trabajo en otro proceso y la página responde al instante.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora tus vistas devuelven páginas HTML. Una app móvil o un frontend en React necesita datos en JSON. En la próxima lección vas a construir una **API** con Django REST Framework.",
      },
    ],
    keyTakeaways: [
      "Las señales reaccionan a eventos sin acoplar código, pero ocultan el flujo y `update()` no las dispara.",
      "Si controlas ambos lados, prefiere una función de servicio explícita.",
      "`transaction.on_commit` ejecuta efectos externos solo si la transacción se confirma.",
      "El trabajo lento va a tareas en segundo plano (`django.tasks` o Celery), pasando ids.",
    ],
  },
  {
    slug: "django-drf-serializers-y-viewsets",
    title: "APIs con DRF: serializers, ViewSets y routers",
    summary: "Expón tus modelos como una API JSON con Django REST Framework: serializers que validan, ViewSets que resuelven el CRUD y routers que arman las URLs.",
    skillId: "django",
    level: "intermedio",
    minutes: 9,
    module: "Más allá de las páginas",
    objective: "exponer un recurso como API JSON con validación, en pocas líneas.",
    blocks: [
      {
        type: "p",
        text: "La librería lanza una app para celulares. La app no quiere páginas HTML: quiere pedir «dame los libros» y recibir datos en JSON, y mandar reseñas en JSON también. Podrías armarlo con `JsonResponse` a mano, pero tendrías que validar, convertir y documentar cada campo tú mismo en cada endpoint.",
      },
      {
        type: "term",
        term: "API",
        definition: "una puerta para que otros programas, como una app móvil, pidan y envíen datos a tu sistema, normalmente en formato JSON.",
      },
      {
        type: "p",
        text: "**Django REST Framework** (DRF) es la herramienta estándar para APIs en Django. Se instala con `pip install djangorestframework` y se agrega `\"rest_framework\"` a `INSTALLED_APPS`. Trae tres piezas que se encajan: serializers, ViewSets y routers.",
      },
      { type: "h2", text: "Serializers: el formulario de las APIs" },
      {
        type: "term",
        term: "Serializer",
        definition: "una clase que convierte objetos de Python en JSON para responder y, al revés, valida el JSON que llega antes de crear o actualizar un objeto.",
      },
      {
        type: "code",
        lang: "python",
        code: `from rest_framework import serializers
from .models import Libro

class LibroSerializer(serializers.ModelSerializer):
    autor = serializers.StringRelatedField(read_only=True)   # muestra el nombre

    class Meta:
        model = Libro
        fields = ["id", "titulo", "precio", "formato", "autor"]
        read_only_fields = ["id"]

    def validate_precio(self, valor):
        if valor <= 0:
            raise serializers.ValidationError("El precio debe ser mayor que cero.")
        return valor`,
        caption: "Se parece a un ModelForm: lista de campos explícita y validate_<campo> para reglas propias.",
      },
      {
        type: "p",
        text: "Si ya conoces los formularios, esto te resulta familiar. `ModelSerializer` toma los campos del modelo; `validate_<campo>` funciona como `clean_<campo>`, y `validate()` como `clean()`. Al recibir datos, `serializer.is_valid(raise_exception=True)` responde 400 con los errores por campo si algo está mal.",
      },
      {
        type: "check",
        question: "¿Por qué conviene escribir `fields = [...]` en el serializer en lugar de `fields = \"__all__\"`?",
        options: [
          "Porque `\"__all__\"` no funciona en DRF: solo existe en los `ModelForm` y el serializer lanza un error al arrancar.",
          "Porque con `\"__all__\"` un campo nuevo del modelo, como `costo_interno`, quedaría expuesto en la API y hasta editable.",
          "Porque las APIs de DRF solo pueden devolver una cantidad limitada de campos y `\"__all__\"` supera ese límite.",
        ],
        answer: 1,
        explanation: "Es la misma trampa de asignación masiva que en los ModelForm, más una filtración de datos: todo campo nuevo aparecería en las respuestas JSON. Con la lista explícita, decides campo por campo qué entra y qué sale.",
      },
      { type: "h2", text: "ViewSets y routers: el CRUD en pocas líneas" },
      {
        type: "code",
        lang: "python",
        code: `from rest_framework import viewsets
from rest_framework.routers import DefaultRouter

class LibroViewSet(viewsets.ModelViewSet):
    serializer_class = LibroSerializer

    def get_queryset(self):
        return Libro.objects.select_related("autor").order_by("titulo")

    def perform_create(self, serializer):
        serializer.save(cargado_por=self.request.user)   # el servidor pone el usuario

router = DefaultRouter()
router.register("libros", LibroViewSet, basename="libro")
# en config/urls.py: path("api/v1/", include(router.urls))`,
        caption: "Un ViewSet agrupa las operaciones de un recurso; el router arma sus URLs.",
      },
      {
        type: "compare",
        caption: "Lo que genera un ModelViewSet con el router",
        columns: ["Petición", "Qué hace"],
        rows: [
          { label: "Listar", values: ["`GET /api/v1/libros/`", "devuelve la lista"] },
          { label: "Crear", values: ["`POST /api/v1/libros/`", "valida y crea"] },
          { label: "Ver uno", values: ["`GET /api/v1/libros/7/`", "devuelve el libro 7"] },
          { label: "Editar", values: ["`PUT` o `PATCH /api/v1/libros/7/`", "reemplaza o cambia algunos campos"] },
          { label: "Borrar", values: ["`DELETE /api/v1/libros/7/`", "lo elimina"] },
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El ViewSet es la ventanilla de un recurso: atiende todos sus trámites. El router es el cartel en la entrada que indica qué trámite se hace en cada ventanilla, para que no tengas que pintar cada indicación a mano.",
      },
      {
        type: "p",
        text: "Fíjate en dos decisiones. `get_queryset` evita el N+1 con `select_related`, igual que en cualquier vista. `perform_create` asigna el usuario desde la sesión, nunca desde el JSON. Y si abres `/api/v1/libros/` en el navegador, DRF muestra una página navegable para probar la API sin herramientas extra.",
      },
      {
        type: "try",
        prompt: "Quieres que la API tenga, además, `POST /api/v1/libros/7/destacar/` para marcar un libro como destacado. Busca cómo se llama en DRF el decorador que agrega una acción propia a un ViewSet e intenta escribirla.",
        answer: "Es `@action(detail=True, methods=[\"post\"])` de `rest_framework.decorators`, sobre un método `def destacar(self, request, pk=None)`. Adentro: `libro = self.get_object()`, cambias el campo, guardas y devuelves `Response(self.get_serializer(libro).data)`. `detail=True` indica que la acción es sobre un libro concreto.",
      },
      {
        type: "check",
        question: "Una persona manda `POST /api/v1/libros/` con `{\"titulo\": \"X\", \"precio\": -5}`. ¿Qué responde la API?",
        options: [
          "201: el libro se crea con precio -5, porque el tipo del campo es correcto aunque el valor sea raro.",
          "400 con un error en `precio`, porque `validate_precio` lo rechaza.",
          "500, porque el precio negativo rompe la base de datos.",
        ],
        answer: 1,
        explanation: "El ViewSet llama a `is_valid(raise_exception=True)` antes de guardar. `validate_precio` lanza un `ValidationError` y DRF responde 400 con un JSON que dice qué campo falló y por qué. Nada se guarda.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API funciona, pero está abierta: cualquiera puede crear y borrar libros, y nada impide pedir un millón de filas de golpe. En la próxima lección la vas a cerrar con autenticación, permisos, paginación y límites.",
      },
    ],
    keyTakeaways: [
      "DRF es la herramienta estándar para APIs JSON en Django.",
      "Un serializer convierte a JSON y valida lo que entra; lista sus campos explícitamente.",
      "Un `ModelViewSet` resuelve el CRUD y un router genera sus URLs.",
      "Asigna el usuario en `perform_create` y evita el N+1 en `get_queryset`.",
    ],
  },
  {
    slug: "django-drf-permisos-y-paginacion",
    title: "Una API segura: autenticación, permisos, paginación y límites",
    summary: "Configura DRF para negar por defecto, no mostrar datos ajenos en listados, paginar respuestas y limitar intentos en endpoints sensibles.",
    skillId: "django",
    level: "avanzado",
    minutes: 9,
    module: "Más allá de las páginas",
    objective: "configurar una API DRF que niega por defecto, no filtra datos ajenos, pagina y limita abusos.",
    blocks: [
      {
        type: "p",
        text: "Tu API de pedidos ya responde. Un día alguien prueba `GET /api/v1/pedidos/` sin iniciar sesión y ve los pedidos de todos los clientes, con sus direcciones. Otro escribe un script que intenta mil contraseñas por minuto en el login. Ninguna de las dos cosas requiere ser un experto: basta con que la API no esté cerrada.",
      },
      { type: "h2", text: "Negar por defecto" },
      {
        type: "code",
        lang: "python",
        code: `# config/settings.py
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.SessionAuthentication",  # web en el mismo dominio
        "rest_framework.authentication.TokenAuthentication",    # app móvil
    ],
    "DEFAULT_PERMISSION_CLASSES": ["rest_framework.permissions.IsAuthenticated"],
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 25,
    "DEFAULT_THROTTLE_CLASSES": ["rest_framework.throttling.ScopedRateThrottle"],
    "DEFAULT_THROTTLE_RATES": {"login": "5/minute"},
}`,
        caption: "Reglas para toda la API: quién eres, qué hace falta para entrar, cuánto se devuelve y cuánto se permite.",
      },
      {
        type: "term",
        term: "Autenticación",
        definition: "averiguar quién hace la petición: por su sesión del navegador, un token o un JWT. No decide qué puede hacer; eso es la autorización.",
      },
      {
        type: "p",
        text: "Con `IsAuthenticated` como permiso por defecto, todo endpoint exige estar identificado, y abres a propósito lo público con `permission_classes = [AllowAny]`. La sesión sirve para una web en tu mismo dominio y exige CSRF, igual que los formularios. Para apps móviles se usan tokens: un código que la app manda en cada petición. Una variante muy usada es el JWT, un token firmado que el servidor verifica sin buscarlo en la base, con el paquete `djangorestframework-simplejwt`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`TokenAuthentication` guarda los tokens en una tabla propia. Para usarla, agrega `\"rest_framework.authtoken\"` a `INSTALLED_APPS` y corre `python manage.py migrate`; sin eso, la tabla no existe y el login con token falla.",
      },
      {
        type: "check",
        question: "Un compañero agrega un endpoint nuevo y se olvida de poner `permission_classes`. Con la configuración de arriba, ¿qué pasa si alguien lo llama sin iniciar sesión?",
        options: [
          "Lo puede usar cualquiera, porque el endpoint no declara permisos.",
          "Recibe 401 o 403, porque se aplica el permiso por defecto `IsAuthenticated`.",
          "El servidor falla al arrancar, porque DRF exige que cada endpoint declare su propio `permission_classes`.",
        ],
        answer: 1,
        explanation: "Esa es la ventaja de negar por defecto: olvidarse algo deja el endpoint cerrado, no abierto. DRF responde 401 o 403 según el método de autenticación configurado.",
      },
      { type: "h2", text: "Permisos por objeto y la trampa de los listados" },
      {
        type: "code",
        lang: "python",
        code: `from rest_framework import permissions, viewsets

class EsDueno(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.cliente_id == request.user.id

class PedidoViewSet(viewsets.ModelViewSet):
    serializer_class = PedidoSerializer
    permission_classes = [permissions.IsAuthenticated, EsDueno]

    def get_queryset(self):
        return Pedido.objects.filter(cliente=self.request.user)   # la defensa real`,
        caption: "has_object_permission revisa un pedido concreto; get_queryset decide qué pedidos existen para este usuario.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`has_object_permission` **no se ejecuta en los listados**: DRF solo la aplica cuando busca un objeto concreto con `get_object()`. Si `get_queryset` devolviera todos los pedidos, `GET /pedidos/` mostraría los de todos. Filtra siempre en `get_queryset`; el permiso por objeto es una segunda capa.",
      },
      {
        type: "check",
        question: "Un `ViewSet` tiene `queryset = Pedido.objects.all()` y un permiso `EsDueno` con `has_object_permission`. ¿Qué ve un cliente en `GET /api/v1/pedidos/`?",
        options: [
          "Solo sus pedidos, porque `EsDueno` descarta las filas ajenas.",
          "Los pedidos de todos, porque el permiso por objeto no se aplica al listado.",
          "Un error 403, porque no es dueño de todos los pedidos de la lista.",
        ],
        answer: 1,
        explanation: "En el listado, DRF no evalúa `has_object_permission` fila por fila. Esta confusión es una causa frecuente de fugas de datos. El arreglo es filtrar por `cliente=self.request.user` en `get_queryset`.",
      },
      { type: "h2", text: "Paginación y límites" },
      {
        type: "compare",
        caption: "Dos formas de paginar en DRF",
        columns: ["PageNumberPagination", "CursorPagination"],
        rows: [
          { label: "Cómo se pide", values: ["`?page=3`", "`?cursor=…`, un código que arma la API"] },
          { label: "Ventaja", values: ["Simple; permite saltar a cualquier página", "Rápida en tablas enormes y estable si entran filas nuevas"] },
          { label: "Costo", values: ["Cuenta todas las filas y se vuelve lenta con páginas altas", "Solo «siguiente» y «anterior»; exige un orden fijo"] },
        ],
      },
      {
        type: "term",
        term: "Throttling",
        definition: "limitar cuántas peticiones puede hacer un cliente en un período, para frenar abusos como probar miles de contraseñas.",
      },
      {
        type: "p",
        text: "Con `ScopedRateThrottle`, cada vista declara un `throttle_scope`; la vista de login pone `throttle_scope = \"login\"` y queda limitada a 5 intentos por minuto. Para contar bien entre varios servidores, el throttling usa la caché, así que en producción necesita una compartida como Redis, que vas a ver en la próxima lección.",
      },
      {
        type: "try",
        prompt: "Tu app móvil muestra un historial de movimientos infinito que se carga a medida que el usuario baja, y la tabla tiene millones de filas. ¿Qué paginación eliges y por qué?",
        answer: "`CursorPagination`. El usuario solo necesita «los siguientes», no saltar a la página 4.000, y el cursor evita contar millones de filas. Además, si entran movimientos nuevos mientras navega, no se repiten ni se saltan elementos.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Documenta tu API con OpenAPI usando `drf-spectacular`: genera una descripción de cada endpoint que el equipo móvil puede leer y probar. Y no cambies la forma de una respuesta ya publicada: las apps viejas siguen instaladas durante meses.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API es segura. Ahora, rápida: hay cálculos que se repiten miles de veces con el mismo resultado. En la próxima lección vas a guardarlos en una **caché** con Redis, sin mostrarle a un usuario los datos de otro.",
      },
    ],
    keyTakeaways: [
      "Pon `IsAuthenticated` como permiso por defecto y abre lo público con `AllowAny`.",
      "`has_object_permission` no filtra listados: restringe siempre en `get_queryset`.",
      "Pagina toda lista que crece; `CursorPagination` escala mejor en tablas enormes.",
      "Limita los endpoints sensibles como el login con throttling.",
    ],
  },
  {
    slug: "django-cache",
    title: "Caché con Redis sin servir datos ajenos",
    summary: "Configura Redis como caché, guarda vistas y cálculos costosos, invalídalos al cambiar los datos y evita mostrarle a un usuario la página de otro.",
    skillId: "django",
    level: "avanzado",
    minutes: 8,
    module: "Más allá de las páginas",
    objective: "cachear una vista o un cálculo costoso, invalidarlo y evitar mostrar la página de un usuario a otro.",
    blocks: [
      {
        type: "p",
        text: "La portada de la librería muestra «los 20 más vendidos del mes». Calcularlo recorre miles de pedidos y tarda 800 milisegundos. La portada se abre 50.000 veces por día y el resultado cambia, como mucho, unas pocas veces por hora. Estás haciendo el mismo cálculo una y otra vez.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "un lugar rápido donde guardas un resultado ya calculado para reutilizarlo, en lugar de calcularlo de nuevo cada vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el pizarrón de «menú del día» de un restaurante. En vez de que el mozo vaya a la cocina a preguntar cada vez, mira el pizarrón. Funciona mientras alguien lo actualice cuando cambia el menú; si nadie lo borra, anuncia platos que ya no hay.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Antes de cachear, mide. Muchas páginas lentas lo son por un N+1 o un índice faltante, y eso se arregla sin caché. La caché conviene cuando un resultado es caro de calcular y se lee muchas más veces de las que cambia.",
      },
      { type: "h2", text: "Configurar Redis" },
      {
        type: "code",
        lang: "python",
        code: `# config/settings.py — Django trae un backend para Redis
CACHES = {
    "default": {
        "BACKEND": "django.core.cache.backends.redis.RedisCache",
        "LOCATION": os.environ.get("REDIS_URL", "redis://127.0.0.1:6379/1"),
        "TIMEOUT": 300,   # segundos que dura cada valor, salvo que digas otra cosa
    }
}`,
        caption: "Una caché compartida por todos los procesos de tu app.",
      },
      {
        type: "p",
        text: "**Redis** es un programa que guarda datos en memoria y responde en microsegundos. Si no configuras nada, Django usa `LocMemCache`, que vive dentro de cada proceso: con cuatro procesos tendrías cuatro cachés distintas, cada una con su propia versión. Sirve para desarrollo; en producción usa una compartida.",
      },
      { type: "h2", text: "Cachear un cálculo" },
      {
        type: "code",
        lang: "python",
        code: `from django.core.cache import cache

CLAVE = "mas-vendidos:v1"

def mas_vendidos():
    return cache.get_or_set(
        CLAVE,
        lambda: list(Libro.objects.order_by("-ventas_mes").values("id", "titulo")[:20]),
        timeout=600,
    )

def invalidar_mas_vendidos():
    cache.delete(CLAVE)   # llamarla cuando cambian las ventas`,
        caption: "get_or_set devuelve lo guardado o calcula, guarda y devuelve.",
      },
      {
        type: "p",
        text: "La primera vez, `get_or_set` no encuentra la clave, ejecuta la función y guarda el resultado por 600 segundos; las siguientes lo devuelve al instante. Guarda datos simples, como listas de diccionarios, no objetos de modelos. Y fíjate en `v1` dentro de la clave: si cambias el formato, pasas a `v2` y los valores viejos se ignoran solos.",
      },
      {
        type: "check",
        question: "Un administrador cambia el título de un libro y la portada sigue mostrando el título viejo durante diez minutos. ¿Qué está pasando?",
        options: [
          "Redis está roto y no guarda los cambios nuevos: hay que reiniciarlo para que la portada vuelva a leer la base.",
          "El resultado sigue en la caché hasta que vence; hay que invalidarlo al cambiar los datos o aceptar ese retraso.",
          "El navegador del administrador guardó una copia de la página y la seguirá mostrando hasta que borre su historial.",
        ],
        answer: 1,
        explanation: "La caché devuelve lo que guardó hasta que vence o alguien lo borra. Tienes dos estrategias: borrar la clave cuando cambian los datos, o aceptar datos un poco viejos a cambio de simplicidad. Lo habitual es combinar ambas.",
      },
      { type: "h2", text: "Cachear una vista entera, con cuidado" },
      {
        type: "p",
        text: "El decorador `@cache_page(60 * 15)` guarda la respuesta completa de una vista durante 15 minutos, según la URL. Es ideal para páginas públicas iguales para todos, como la ficha de un libro. Para guardar solo una parte de una plantilla, como la barra lateral, existe la etiqueta `{% cache %}`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`@cache_page` en una página que muestra datos del usuario, como «Hola, Ana» o su carrito, puede guardar la página de Ana y mostrársela a Beto. Si la respuesta depende de quién la pide, no caches la vista entera: cachea solo las partes comunes o incluye el id del usuario en la clave.",
      },
      {
        type: "try",
        prompt: "La ficha de un libro tiene la información del libro (igual para todos) y un botón «En tu lista de deseos» que depende del usuario. ¿Qué cachearías y cómo?",
        answer: "No `@cache_page` sobre toda la vista, porque el botón cambia según el usuario. Cachearía la parte común: con `{% cache 900 ficha libro.pk %}` en la plantilla, o con `cache.get_or_set` en la vista para los datos del libro. El botón se calcula en cada petición.",
      },
      {
        type: "check",
        question: "Tu app corre en cuatro procesos con `LocMemCache`. Invalidas una clave al guardar un libro, pero algunos usuarios siguen viendo el dato viejo. ¿Por qué?",
        options: [
          "Porque `cache.delete` no funciona con `LocMemCache`: ese backend solo permite que las claves venzan por tiempo.",
          "Porque cada proceso tiene su propia caché: borraste la clave en uno solo y los otros tres siguen con la copia vieja.",
          "Porque las claves que tienen `:` en el nombre no se pueden borrar, y Django las deja hasta que vencen solas.",
        ],
        answer: 1,
        explanation: "`LocMemCache` vive en la memoria de cada proceso. El `delete` ocurre en el proceso que atendió el guardado. Con Redis, todos los procesos leen la misma caché y una sola invalidación alcanza.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya hace mucho: páginas, API, permisos, tareas y caché. ¿Cómo te aseguras de que un cambio de mañana no rompa nada de eso? Con **tests**, el primer tema del módulo de producción.",
      },
    ],
    keyTakeaways: [
      "La caché guarda resultados caros que se leen mucho más de lo que cambian; mide antes de usarla.",
      "En producción usa una caché compartida como Redis; `LocMemCache` es una por proceso.",
      "Invalida al cambiar los datos, usa un `timeout` como red de seguridad y versiona las claves.",
      "Nunca caches una página entera que depende del usuario.",
    ],
  },
  {
    slug: "django-tests",
    title: "Tests en Django",
    summary: "Escribe tests con TestCase y el cliente de pruebas: vistas, formularios y permisos, y protege el rendimiento con assertNumQueries.",
    skillId: "django",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests de vistas, formularios y permisos con el cliente de pruebas, y proteger el rendimiento con `assertNumQueries`.",
    blocks: [
      {
        type: "p",
        text: "Un compañero cambia el filtro de la lista de pedidos para agregar una búsqueda. Funciona, se despliega y al día siguiente un cliente avisa que ve pedidos de otras personas. Nadie lo probó, porque probar a mano los 40 casos de la app cada vez es imposible. Necesitas que la computadora los pruebe por ti.",
      },
      {
        type: "term",
        term: "Test",
        definition: "un pedacito de código que ejecuta otra parte de tu código y comprueba que el resultado sea el esperado. Si no lo es, avisa con un error.",
      },
      { type: "h2", text: "Cómo prueba Django" },
      {
        type: "p",
        text: "Al ejecutar `python manage.py test`, Django crea una base de datos de prueba vacía, corre tus tests y la borra al terminar. Con `TestCase`, cada test corre dentro de una transacción que se deshace al final: lo que crea un test no afecta al siguiente. Además, `self.client` simula un navegador que pide páginas sin levantar un servidor.",
      },
      {
        type: "code",
        lang: "python",
        code: `from django.test import TestCase
from django.urls import reverse
class PedidoTests(TestCase):
    @classmethod
    def setUpTestData(cls):                   # una sola vez por clase: más rápido
        cls.ana = Usuario.objects.create_user("ana", password="clave-larga-123")
        cls.beto = Usuario.objects.create_user("beto", password="clave-larga-123")
        cls.url = reverse("pedidos:detalle", args=[Pedido.objects.create(cliente=cls.ana).pk])

    def test_exige_login(self):
        self.assertEqual(self.client.get(self.url).status_code, 302)   # va al login

    def test_no_ve_pedido_ajeno(self):
        self.client.force_login(self.beto)        # entra sin pasar por el formulario
        self.assertEqual(self.client.get(self.url).status_code, 404)`,
        caption: "Dos tests que habrían frenado el error del compañero antes del despliegue.",
      },
      {
        type: "p",
        text: "`setUpTestData` crea los datos una vez para toda la clase. `force_login` inicia sesión sin pasar por el formulario ni calcular el hash de la contraseña, que es lento a propósito. `assertEqual` y `assertContains` comprueban la respuesta: el código de estado o un texto en el HTML.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Los tests son como la lista de control que repasa un piloto antes de despegar. No es que no sepa volar: es que revisar 40 cosas de memoria cada vez es la forma más segura de olvidarse una. La lista se repasa siempre igual, sin cansarse.",
      },
      {
        type: "check",
        question: "¿Qué test protege mejor contra el error del compañero que mostraba pedidos ajenos?",
        options: [
          "Uno que comprueba que la lista de pedidos responde 200 para un usuario logueado.",
          "Uno que inicia sesión como Beto y comprueba que **no** ve el pedido de Ana.",
          "Uno que comprueba que el modelo `Pedido` guarda bien la fecha y el cliente.",
        ],
        answer: 1,
        explanation: "Que la página responda 200 no dice nada sobre a quién le muestra qué. Los tests más valiosos prueban lo que alguien **no** puede hacer. Probar que Django guarda una fecha es probar Django, no tu código.",
      },
      { type: "h2", text: "Formularios y número de consultas" },
      {
        type: "code",
        lang: "python",
        code: `from django.test import SimpleTestCase

class ReservaFormTests(SimpleTestCase):       # sin base de datos: milisegundos
    def test_retiro_en_el_pasado_es_invalido(self):
        form = ReservaForm(data={"nombre": "Ana", "correo": "ana@mail.com",
                                 "cantidad": 1, "retiro": "2020-01-01"})
        self.assertFalse(form.is_valid())
        self.assertIn("retiro", form.errors)

# dentro de PedidoTests:
    def test_lista_sin_n_mas_uno(self):
        self.client.force_login(self.ana)
        with self.assertNumQueries(3):        # sesión, usuario y la lista con su JOIN
            self.client.get(reverse("pedidos:lista"))`,
        caption: "Los formularios se prueban sin HTTP; assertNumQueries falla si alguien reintroduce un N+1.",
      },
      {
        type: "p",
        text: "Un formulario se prueba creándolo con un diccionario y mirando `is_valid()` y `errors`: no necesitas peticiones. `assertNumQueries` cuenta las consultas dentro del bloque: si mañana alguien quita un `select_related`, el número sube y el test falla. Ajusta el número esperado a tu vista; lo que importa es que no crezca con la cantidad de filas.",
      },
      {
        type: "term",
        term: "CI (integración continua)",
        definition: "un servicio que corre tus tests y revisiones automáticamente cada vez que alguien sube cambios, antes de juntarlos con el código principal.",
      },
      {
        type: "list",
        items: [
          "Corre en CI `python manage.py test`, `python manage.py check` y `makemigrations --check`.",
          "Usa el mismo motor de base de datos que en producción: SQLite y PostgreSQL no se comportan igual.",
          "Simula las APIs externas, como pagos o correo, con `unittest.mock`; nunca las llames de verdad.",
          "Muchos equipos usan `pytest-django` y `factory_boy` para escribir tests más cortos.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe, en palabras, tres tests para la vista que deja editar una reseña. Piensa en el dueño, en otra persona y en alguien sin sesión.",
        answer: "1) Sin sesión, `POST` a editar redirige al login (302) y la reseña no cambia. 2) Con sesión de otro usuario, responde 404 y la reseña no cambia (verifícalo con `refresh_from_db()`). 3) Con sesión del dueño y datos válidos, redirige y el texto queda actualizado.",
      },
      {
        type: "check",
        question: "Tu suite de tests usa SQLite porque es más rápida; producción usa PostgreSQL. ¿Qué riesgo corres?",
        options: [
          "Ninguno: el ORM traduce cada consulta para que todos los motores se comporten exactamente igual.",
          "Que los tests pasen pero en producción falle algo que depende del motor, como búsquedas por mayúsculas o restricciones.",
          "Que los tests tarden más que en PostgreSQL, porque SQLite escribe en disco y es más lenta con muchas filas.",
        ],
        answer: 1,
        explanation: "El ORM unifica mucho, pero no todo: el orden de resultados, la comparación de textos, los tipos como `JSONField` y algunas restricciones cambian entre motores. Levantar PostgreSQL en CI cuesta poco y evita sorpresas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus tests te cubren. Antes de abrir la app a internet falta revisar la seguridad: qué te protege Django sin que hagas nada, cómo se rompe esa protección y qué settings cambian en producción.",
      },
    ],
    keyTakeaways: [
      "`TestCase` usa una base de prueba y deshace cada test; `setUpTestData` crea datos una vez por clase.",
      "`self.client` y `force_login` prueban vistas completas, incluido lo que alguien **no** puede hacer.",
      "Prueba formularios sin HTTP y protege el rendimiento con `assertNumQueries`.",
      "En CI corre tests, `check` y `makemigrations --check` contra el mismo motor de producción.",
    ],
  },
  {
    slug: "django-seguridad-en-produccion",
    title: "Seguridad: lo que Django protege y los settings de producción",
    summary: "Conoce las protecciones integradas de Django, cómo se rompen con csrf_exempt, |safe o SQL armado a mano, y deja settings que pasen check --deploy.",
    skillId: "django",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "explicar cómo se rompen las protecciones integradas y dejar unos settings que pasen `check --deploy`.",
    blocks: [
      {
        type: "p",
        text: "La app está lista para el público. En tu computadora tienes `DEBUG = True`, la clave secreta escrita en `settings.py` y todo funciona por HTTP. Si la subes así, el primer error le muestra a cualquiera tus settings y tus consultas, y la clave queda en el historial de Git para siempre.",
      },
      { type: "h2", text: "Lo que Django protege por ti" },
      {
        type: "compare",
        caption: "Las protecciones integradas y la forma típica de romperlas",
        columns: ["Te protege", "Se rompe con"],
        rows: [
          { label: "CSRF", values: ["El token en cada formulario POST", "`@csrf_exempt` por comodidad o cambiar datos con GET"] },
          { label: "XSS", values: ["El autoescape de las plantillas", "`|safe` o `mark_safe` con datos de usuarios"] },
          { label: "Inyección SQL", values: ["El ORM, que separa datos y SQL", "Armar SQL con f-strings en `raw()` o `cursor.execute()`"] },
          { label: "Clickjacking", values: ["La cabecera `X-Frame-Options: DENY`", "Quitar `XFrameOptionsMiddleware`"] },
        ],
      },
      {
        type: "term",
        term: "Inyección SQL",
        definition: "un ataque en el que alguien escribe un texto que termina formando parte de tu consulta SQL y le cambia el sentido, por ejemplo para ver o borrar datos ajenos.",
      },
      {
        type: "code",
        lang: "python",
        code: `# MAL: el texto del usuario se vuelve parte del SQL
Libro.objects.raw(f"SELECT * FROM catalogo_libro WHERE titulo = '{q}'")

# BIEN: el SQL y los datos viajan separados; el driver los escapa
Libro.objects.raw("SELECT * FROM catalogo_libro WHERE titulo = %s", [q])

# MEJOR: si el ORM lo puede hacer, usa el ORM
Libro.objects.filter(titulo=q)`,
        caption: "Si alguien escribe ' OR '1'='1 en el buscador, la primera consulta devuelve todos los libros.",
      },
      {
        type: "check",
        question: "Para un reporte, un compañero escribe `cursor.execute(f\"... WHERE cliente_id = {request.GET['id']}\")`. ¿Qué le dices?",
        options: [
          "Está bien, porque `id` es un número y un número no puede contener SQL, así que no hace falta tocar nada.",
          "Que pase el valor como parámetro: `cursor.execute(\"... WHERE cliente_id = %s\", [valor])`, porque el usuario controla ese texto.",
          "Que lo envuelva en `mark_safe` antes de usarlo, para que Django escape el valor y no se pueda inyectar SQL.",
        ],
        answer: 1,
        explanation: "Que esperes un número no significa que llegue un número: el usuario puede mandar cualquier texto en la URL. Con parámetros, el driver lo trata siempre como dato, nunca como SQL. `mark_safe` es para HTML y no tiene nada que ver.",
      },
      { type: "h2", text: "Los settings de producción" },
      {
        type: "code",
        lang: "python",
        code: `# config/settings/prod.py
import os
from .base import *  # noqa: F403

DEBUG = False
SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]          # nunca escrita en el código
ALLOWED_HOSTS = ["libreria.ejemplo.com"]
CSRF_TRUSTED_ORIGINS = ["https://libreria.ejemplo.com"]

SECURE_SSL_REDIRECT = True          # todo a HTTPS
SESSION_COOKIE_SECURE = True        # cookies solo por HTTPS
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 3600          # empieza bajo; súbelo cuando todo ande`,
        caption: "Un archivo de settings por entorno que hereda de base.py y cambia lo necesario.",
      },
      {
        type: "list",
        items: [
          "`DEBUG = False`: la página de error detallada muestra settings, variables y SQL a cualquiera.",
          "`SECRET_KEY` firma sesiones y enlaces de recuperación: si se filtra, se pueden falsificar.",
          "`ALLOWED_HOSTS` explícito, nunca `[\"*\"]`: evita ataques con una cabecera `Host` falsa.",
          "HSTS le pide al navegador usar siempre HTTPS; los navegadores lo recuerdan, por eso conviene empezar con un valor bajo.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Tus settings de desarrollo son como la puerta de tu casa cuando estás adentro: abierta, con la llave puesta. Los de producción son la misma puerta cuando sales: cerrada, con llave guardada en un lugar que solo tú conoces. Es la misma casa; cambia cómo la dejas.",
      },
      {
        type: "p",
        text: "Para saber si te falta algo, ejecuta `python manage.py check --deploy` con los settings de producción: lista lo que está mal configurado. Ponlo en CI para que un cambio no lo rompa. Desde Django 6.0 también puedes declarar una política de seguridad de contenido (CSP) con `SECURE_CSP`, que limita de dónde puede cargar scripts tu página.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si tu app corre detrás de un proxy o balanceador que maneja HTTPS, Django ve peticiones HTTP y `SECURE_SSL_REDIRECT` entra en un bucle de redirecciones. Se resuelve con `SECURE_PROXY_SSL_HEADER = (\"HTTP_X_FORWARDED_PROTO\", \"https\")`, pero solo si tu proxy siempre sobrescribe esa cabecera; si no, un atacante podría falsificarla.",
      },
      {
        type: "try",
        prompt: "Revisa este settings de producción y encuentra tres problemas: `DEBUG = True`, `SECRET_KEY = \"django-insecure-abc123\"`, `ALLOWED_HOSTS = [\"*\"]`.",
        answer: "1) `DEBUG` debe ser `False`. 2) La clave no puede estar escrita en el código: `SECRET_KEY = os.environ[\"DJANGO_SECRET_KEY\"]`, y como ya estuvo en Git, hay que generar una nueva. 3) `ALLOWED_HOSTS` tiene que listar tus dominios reales. Faltan además HTTPS, cookies seguras y HSTS.",
      },
      {
        type: "check",
        question: "Por accidente, la `SECRET_KEY` de producción se subió a un repositorio público. Ya la borraste del archivo. ¿Alcanza?",
        options: [
          "Sí: si ya no está en el archivo y subiste el cambio, nadie la puede usar ni encontrar en el repositorio.",
          "No: sigue en el historial de Git y en copias que otros hayan hecho. Hay que generar una clave nueva y reemplazarla.",
          "No: hay que borrar el repositorio público y crear uno nuevo; la clave puede seguir siendo la misma.",
        ],
        answer: 1,
        explanation: "Un secreto publicado está comprometido para siempre, aunque lo borres. Lo correcto es rotarlo: generar uno nuevo y configurarlo en el entorno. Cambiar la clave cierra las sesiones abiertas, algo aceptable frente al riesgo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los settings están listos. En la última lección vas a ver cómo se arma un despliegue real de Django, en qué orden van los pasos y cómo reconocer los errores más comunes por su síntoma.",
      },
    ],
    keyTakeaways: [
      "CSRF, autoescape y el ORM te protegen hasta que los apagas con `csrf_exempt`, `|safe` o SQL armado a mano.",
      "En producción: `DEBUG = False`, `SECRET_KEY` del entorno, `ALLOWED_HOSTS` explícito, HTTPS, cookies seguras y HSTS.",
      "`check --deploy` te dice qué falta; córrelo en CI.",
      "Un secreto que se publicó se rota, no alcanza con borrarlo.",
    ],
    practice: ["django-settings-produccion"],
  },
  {
    slug: "django-despliegue-y-errores-comunes",
    title: "Desplegar Django (y los errores más comunes)",
    summary: "Despliega Django con Gunicorn, estáticos y migraciones en el orden correcto, y diagnostica por su síntoma los fallos típicos de producción.",
    skillId: "django",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "desplegar con Gunicorn, estáticos y migraciones en el orden correcto, y diagnosticar los fallos típicos por su síntoma.",
    blocks: [
      {
        type: "p",
        text: "Llegó el día: la librería sale a internet. Subes el código al servidor, cambias a los settings de producción y… la página sale sin estilos, el admin da error 400 y el formulario de reseñas, 403. Nada de eso pasaba en tu computadora. Cada uno de esos síntomas tiene una causa conocida.",
      },
      { type: "h2", text: "Las piezas de un despliegue" },
      {
        type: "diagram",
        caption: "El proxy maneja HTTPS, Gunicorn ejecuta Django y los servicios de apoyo viven aparte.",
        layout: "flow",
        nodes: [
          { label: "Proxy / balanceador", sub: "HTTPS, dominio" },
          { label: "Gunicorn", sub: "varios procesos", highlight: true },
          { label: "Django", sub: "tu código" },
          { label: "PostgreSQL y Redis", sub: "datos y caché" },
        ],
      },
      {
        type: "term",
        term: "Servidor de aplicación",
        definition: "el programa que recibe las peticiones de verdad y se las pasa a Django, con varios procesos en paralelo. Gunicorn es el más usado; reemplaza a `runserver` en producción.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# en cada despliegue, en este orden:
python manage.py check --deploy --fail-level WARNING   # frena si falta algo de seguridad
python manage.py collectstatic --noinput               # junta CSS, JS e imágenes en STATIC_ROOT
python manage.py migrate --noinput                     # aplica migraciones, una sola vez
gunicorn config.wsgi --bind 0.0.0.0:8000 --workers 3   # arranca la app`,
        caption: "Verificar, juntar estáticos, migrar y recién ahí arrancar los procesos nuevos.",
      },
      {
        type: "p",
        text: "En producción Django no sirve los archivos estáticos (CSS, JS, imágenes). `collectstatic` los junta en la carpeta `STATIC_ROOT` y algo tiene que servirlos: lo más simple es **WhiteNoise**, un middleware que se agrega justo después de `SecurityMiddleware`; en sitios grandes se usa una CDN. Los archivos que suben los usuarios van a un almacenamiento de objetos como S3, no al disco del servidor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Gunicorn es como una caja de supermercado con varias cajeras: cada proceso atiende a un cliente por vez, y con tres procesos se atienden tres a la vez. El proxy es el guardia de la entrada, que revisa a cada persona y la manda a la caja.",
      },
      {
        type: "check",
        question: "Tu plataforma arranca tres copias de la app a la vez y cada una ejecuta `migrate` al iniciar. ¿Qué problema puede haber?",
        options: [
          "Ninguno: `migrate` toma un bloqueo en la base, así que siempre puede correr varias veces en paralelo sin riesgo.",
          "Tres procesos pueden intentar aplicar la misma migración a la vez y chocar; conviene migrar una sola vez antes de arrancarlas.",
          "Que cada copia cree su propia base de datos al migrar, y los usuarios vean datos distintos según la copia.",
        ],
        answer: 1,
        explanation: "`migrate` está pensado para correr una vez por despliegue. Varias copias a la vez pueden pisarse en medio de un cambio. Por eso se ejecuta como un paso separado, antes de arrancar la versión nueva, y las migraciones deben ser compatibles con el código anterior.",
      },
      { type: "h2", text: "Saber qué pasa en producción" },
      {
        type: "list",
        items: [
          "Escribe los logs a la salida estándar, idealmente en JSON con el id de petición de tu middleware.",
          "Conecta un servicio de errores como Sentry: te avisa de cada 500 con su traza.",
          "Expón un endpoint de salud barato, sin sesión, que compruebe la base de datos.",
          "Reutiliza conexiones a la base con `CONN_MAX_AGE` o el pool de conexiones de PostgreSQL.",
          "Haz copias de seguridad de la base y prueba restaurarlas de vez en cuando.",
        ],
      },
      { type: "h2", text: "Los errores más comunes, por su síntoma" },
      {
        type: "compare",
        caption: "Síntoma, causa y arreglo de los fallos típicos de un Django recién desplegado",
        columns: ["Causa probable", "Arreglo"],
        rows: [
          { label: "Error 400 «Bad Request» en todas las páginas", values: ["El dominio no está en `ALLOWED_HOSTS`", "Agregar el dominio exacto"] },
          { label: "Página sin estilos; CSS da 404", values: ["Con `DEBUG = False` Django no sirve estáticos", "`collectstatic` y WhiteNoise o una CDN"] },
          { label: "Bucle de redirecciones a HTTPS", values: ["Detrás de un proxy, Django cree que todo es HTTP", "`SECURE_PROXY_SSL_HEADER` con un proxy confiable"] },
          { label: "403 CSRF al enviar formularios", values: ["El origen HTTPS no es de confianza para Django", "`CSRF_TRUSTED_ORIGINS` y la cabecera del proxy"] },
          { label: "500 «no such column» tras desplegar", values: ["Faltó correr `migrate`", "Paso de migración en cada despliegue"] },
          { label: "Página lenta que antes volaba", values: ["Un N+1 con datos reales", "`select_related`, `prefetch_related` y `assertNumQueries`"] },
        ],
      },
      {
        type: "try",
        prompt: "Tras desplegar, el admin funciona pero se ve sin estilos y todo lo demás anda bien. Con la tabla, ¿qué revisas primero y por qué en tu computadora no pasaba?",
        answer: "Que `collectstatic` haya corrido y que WhiteNoise (o la CDN) esté configurado. En tu computadora, con `DEBUG = True`, `runserver` sirve los estáticos de cada app automáticamente; en producción, con `DEBUG = False`, nadie lo hace por ti.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Ante un error en producción, la tentación es poner `DEBUG = True` «un ratito» para ver la traza. No lo hagas: esa página se le muestra a cualquiera. Para eso están los logs y el servicio de errores.",
      },
      {
        type: "check",
        question: "Después de desplegar, cada página responde 400 y en tu computadora todo anda. ¿Qué revisas primero?",
        options: [
          "Que el formulario tenga `{% csrf_token %}` en cada página.",
          "Que el dominio con el que entras esté en `ALLOWED_HOSTS`.",
          "Que Redis esté corriendo en el servidor.",
        ],
        answer: 1,
        explanation: "Con `DEBUG = False`, Django responde 400 a cualquier petición cuyo `Host` no esté en `ALLOWED_HOSTS`. En tu computadora no pasaba porque, en modo desarrollo, `localhost` se acepta solo. Un problema de CSRF daría 403 y solo en formularios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: puedes construir, proteger, probar y desplegar una app Django. Para seguir, practica con los ejercicios de la ruta y profundiza en PostgreSQL, Redis y Docker, las piezas que más vas a encontrar junto a Django en un equipo real.",
      },
    ],
    keyTakeaways: [
      "En producción, un proxy maneja HTTPS y Gunicorn ejecuta Django con varios procesos.",
      "Cada despliegue: `check --deploy`, `collectstatic`, `migrate` una vez y recién ahí arrancar.",
      "Los estáticos los sirve WhiteNoise o una CDN; los archivos de usuarios van a almacenamiento de objetos.",
      "Diagnostica por síntoma: 400 es `ALLOWED_HOSTS`, sin estilos es estáticos, 403 en formularios es CSRF.",
    ],
  },
];

export default lessons;
