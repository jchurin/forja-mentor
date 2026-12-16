import type { Track } from "../types";

const track: Track = {
  slug: "django",
  title: "Django de cero a producción",
  description:
    "Construye aplicaciones web robustas con Django 5: modelos y ORM, vistas, formularios, admin, autenticación, Django REST Framework, testing, seguridad y despliegue.",
  kind: "tecnologia",
  icon: "🎸",
  skillIds: ["django"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "django-proyecto-apps-y-ciclo-de-peticion",
      title: "Proyecto, apps y el ciclo de una petición en Django",
      summary:
        "Entiende cómo se organiza un proyecto Django 5: proyecto vs. apps, settings, manage.py y el recorrido completo de una petición HTTP.",
      skillId: "django",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Django es un framework web de Python con filosofía de **baterías incluidas**: trae ORM, sistema de migraciones, plantillas, formularios, panel de administración, autenticación y protecciones de seguridad listas para usar. Esa completitud es su mayor ventaja: en un equipo, todos saben dónde vive cada cosa. En esta lección construyes el modelo mental que vas a usar el resto de la ruta.",
        },
        { type: "h2", text: "Proyecto y apps: dos niveles distintos" },
        {
          type: "p",
          text: "Un **proyecto** es la configuración global: settings, URLs raíz y los puntos de entrada WSGI/ASGI. Una **app** es un paquete de Python con una responsabilidad de negocio concreta (por ejemplo `pedidos`, `catalogo` o `cuentas`) que contiene sus modelos, vistas, URLs, plantillas, admin y tests. Un proyecto tiene muchas apps, y una app bien diseñada podría reutilizarse en otro proyecto.",
        },
        {
          type: "code",
          lang: "bash",
          code: `python -m venv .venv && source .venv/bin/activate
pip install "django>=5.2,<6"
django-admin startproject config .
python manage.py startapp catalogo
python manage.py runserver`,
          caption: "Llamar al proyecto `config` y crearlo en el directorio actual (con el punto) deja una estructura limpia.",
        },
        {
          type: "code",
          lang: "text",
          code: `.
├── manage.py
├── config/
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
└── catalogo/
    ├── admin.py
    ├── apps.py
    ├── migrations/
    ├── models.py
    ├── tests.py
    └── views.py`,
        },
        {
          type: "p",
          text: "Para que Django reconozca la app, agrégala a `INSTALLED_APPS` en `settings.py`. Hasta que no lo hagas, sus modelos no generan migraciones y sus plantillas no se encuentran. `manage.py` es un envoltorio de `django-admin` que ya conoce tu módulo de settings; lo usarás para migrar, crear superusuarios, abrir la shell y ejecutar tests.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Divide por dominio, no por tipo técnico. Una app `pedidos` con sus modelos, vistas y tests es mucho más mantenible que apps llamadas `models` o `utils`. Si una app crece demasiado o todo depende de todo, es señal de que mezcla responsabilidades.",
        },
        { type: "h2", text: "El patrón MTV" },
        {
          type: "p",
          text: "Django usa **Model–Template–View**. El **modelo** describe los datos y su lógica; la **vista** recibe una petición y decide qué responder; la **plantilla** genera el HTML. Lo que en MVC se llama controlador lo reparten Django mismo (el enrutador) y tus vistas. No te obsesiones con el nombre: lo importante es que la lógica de negocio viva cerca de los modelos o en servicios, no en las plantillas.",
        },
        { type: "h2", text: "El recorrido de una petición" },
        {
          type: "list",
          ordered: true,
          items: [
            "El servidor (Gunicorn, Uvicorn o `runserver` en desarrollo) recibe la petición y la entrega a Django vía WSGI o ASGI.",
            "Django construye un `HttpRequest` y lo pasa por la cadena de **middleware** en el orden de `MIDDLEWARE`.",
            "El **URLconf** (`ROOT_URLCONF`) compara la ruta con los patrones y elige una vista, extrayendo los parámetros.",
            "La vista usa el ORM, formularios o servicios y devuelve un `HttpResponse`, a menudo renderizando una plantilla.",
            "La respuesta vuelve a atravesar el middleware en orden inverso y sale hacia el cliente.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `# catalogo/views.py
from django.http import HttpRequest, HttpResponse

def saludo(request: HttpRequest) -> HttpResponse:
    nombre = request.GET.get("nombre", "mundo")
    return HttpResponse(f"Hola, {nombre}")

# config/urls.py
from django.contrib import admin
from django.urls import path
from catalogo.views import saludo

urlpatterns = [
    path("admin/", admin.site.urls),
    path("saludo/", saludo, name="saludo"),
]`,
          caption: "La vista más simple posible: una función que recibe un request y devuelve una respuesta.",
        },
        { type: "h2", text: "Settings: un archivo, muchos entornos" },
        {
          type: "p",
          text: "`settings.py` es un módulo de Python normal. Esa flexibilidad es peligrosa: nunca dejes secretos escritos en él. Lee `SECRET_KEY`, credenciales de base de datos y `DEBUG` desde variables de entorno (con `os.environ` o librerías como `django-environ`). Un patrón común es un paquete `config/settings/` con `base.py`, `dev.py` y `prod.py`, seleccionados con `DJANGO_SETTINGS_MODULE`.",
        },
        {
          type: "code",
          lang: "python",
          code: `import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
DEBUG = os.environ.get("DJANGO_DEBUG", "0") == "1"
ALLOWED_HOSTS = os.environ.get("DJANGO_ALLOWED_HOSTS", "").split(",")`,
        },
        {
          type: "p",
          text: "Sobre versiones: Django 5.2 es la versión LTS actual con soporte extendido, y requiere Python 3.10 o superior. Para proyectos nuevos de larga vida, una LTS es la apuesta segura; actualiza con frecuencia los parches de seguridad y revisa las notas de deprecación antes de saltar de versión mayor.",
        },
      ],
      keyTakeaways: [
        "Un proyecto contiene la configuración global; las apps encapsulan dominios de negocio y se registran en `INSTALLED_APPS`.",
        "Una petición pasa por middleware, URLconf, vista y de vuelta por el middleware en orden inverso.",
        "MTV separa datos (modelos), decisión (vistas) y presentación (plantillas).",
        "Los secretos y `DEBUG` se leen de variables de entorno, nunca se escriben en `settings.py`.",
      ],
    },
    {
      slug: "django-urls-y-vistas-fbv-cbv",
      title: "URLs y vistas: funciones, clases y vistas genéricas",
      summary:
        "Aprende el URLconf de Django con converters y namespaces, y cuándo usar vistas basadas en funciones o en clases genéricas.",
      skillId: "django",
      level: "principiante",
      minutes: 17,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "El enrutador de Django traduce una ruta como `/articulos/2026/hola-django/` en una llamada a una vista con argumentos ya convertidos. Dominar el URLconf y las dos formas de escribir vistas te permite organizar cualquier aplicación sin pelear con el framework.",
        },
        { type: "h2", text: "Patrones con path() y converters" },
        {
          type: "p",
          text: "La función `path()` recibe un patrón, una vista y un nombre. Los segmentos entre ángulos son **converters**: capturan un trozo de la ruta, lo validan y lo convierten al tipo correcto antes de llamar a la vista. Los predefinidos son `str` (cualquier texto sin `/`, el valor por defecto), `int` (dígitos, convertido a entero), `slug` (letras, números, guiones y guiones bajos), `uuid` y `path` (incluye barras).",
        },
        {
          type: "code",
          lang: "python",
          code: `# blog/urls.py
from django.urls import path
from . import views

app_name = "blog"

urlpatterns = [
    path("", views.ArticuloListView.as_view(), name="lista"),
    path("<int:anio>/", views.por_anio, name="por-anio"),
    path("<int:anio>/<slug:slug>/", views.detalle, name="detalle"),
    path("archivos/<path:ruta>", views.archivo, name="archivo"),
]

# config/urls.py
from django.urls import include, path

urlpatterns = [
    path("blog/", include("blog.urls")),
]`,
          caption: "`include()` delega un prefijo a otra app; `app_name` crea el namespace `blog`.",
        },
        {
          type: "p",
          text: "Django recorre `urlpatterns` en orden y usa **el primer patrón que coincide**. Si ninguno coincide responde 404. Por eso el orden importa: un patrón genérico como `<str:pagina>/` colocado antes de `contacto/` se tragaría esa ruta. Si un converter no valida (por ejemplo `abc` para `int`), simplemente ese patrón no coincide y se prueba el siguiente.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Nunca escribas URLs a mano. Usa `reverse(\"blog:detalle\", kwargs={\"anio\": 2026, \"slug\": \"hola\"})` en Python y `{% url 'blog:detalle' anio=2026 slug='hola' %}` en plantillas. Así puedes cambiar rutas sin romper enlaces.",
        },
        { type: "h2", text: "Vistas basadas en funciones (FBV)" },
        {
          type: "p",
          text: "Una FBV es explícita: lees de arriba abajo y ves todo lo que ocurre. Son ideales para lógica a medida o flujos que no encajan en un patrón CRUD. Los atajos `get_object_or_404` y `render` eliminan casi todo el código repetitivo, y decoradores como `require_http_methods` restringen los verbos permitidos.",
        },
        {
          type: "code",
          lang: "python",
          code: `from django.shortcuts import get_object_or_404, render
from django.views.decorators.http import require_GET
from .models import Articulo

@require_GET
def detalle(request, anio: int, slug: str):
    articulo = get_object_or_404(
        Articulo.objects.select_related("autor"),
        publicado__year=anio,
        slug=slug,
        estado=Articulo.Estado.PUBLICADO,
    )
    return render(request, "blog/detalle.html", {"articulo": articulo})`,
        },
        { type: "h2", text: "Vistas basadas en clases (CBV) y genéricas" },
        {
          type: "p",
          text: "Una CBV es una clase cuyo método `as_view()` produce la función que el URLconf necesita. Su valor real está en las **vistas genéricas**: `ListView`, `DetailView`, `CreateView`, `UpdateView`, `DeleteView` y `FormView` resuelven los casos CRUD con unos pocos atributos, y sobrescribes métodos puntuales como `get_queryset` o `get_context_data` para personalizar.",
        },
        {
          type: "code",
          lang: "python",
          code: `from django.views.generic import ListView
from .models import Articulo

class ArticuloListView(ListView):
    model = Articulo
    template_name = "blog/lista.html"
    context_object_name = "articulos"
    paginate_by = 20

    def get_queryset(self):
        qs = super().get_queryset().filter(estado=Articulo.Estado.PUBLICADO)
        if q := self.request.GET.get("q"):
            qs = qs.filter(titulo__icontains=q)
        return qs.select_related("autor").order_by("-publicado")`,
          caption: "Paginación, contexto y plantilla salen gratis; tú solo defines qué datos mostrar.",
        },
        {
          type: "p",
          text: "Las vistas genéricas buscan la plantilla por convención (`blog/articulo_list.html` para una `ListView` de `Articulo`) y exponen en el contexto objetos como `page_obj` e `is_paginated`. Declarar `template_name` y `context_object_name` explícitamente hace que el código sea más fácil de leer para quien llega nuevo al proyecto.",
        },
        {
          type: "p",
          text: "El costo de las CBV es la indirección: el comportamiento está repartido en mixins y hay que conocer el orden de resolución de métodos (MRO). Una regla práctica muy usada en equipos: usa genéricas cuando el caso encaja casi tal cual, y FBV cuando tendrías que sobrescribir tres o más métodos para forzar el encaje.",
        },
        { type: "h2", text: "Respuestas y vistas asíncronas" },
        {
          type: "list",
          items: [
            "`render` devuelve HTML; `JsonResponse` serializa un diccionario a JSON; `redirect` acepta un nombre de URL.",
            "Lanza `Http404` o `PermissionDenied` y Django devuelve la página de error adecuada.",
            "Desde Django 4.1 puedes definir vistas `async def` y el ORM ofrece métodos asíncronos como `aget`, `acount` y `async for` sobre QuerySets.",
            "Las vistas asíncronas solo aportan beneficios reales bajo un servidor ASGI y cuando esperas E/S externa, como llamadas HTTP a otros servicios.",
          ],
        },
        {
          type: "p",
          text: "Un error común es poner lógica de negocio dentro de la vista: cálculos de precios, reglas de envío o notificaciones. La vista debería coordinar (leer la petición, llamar a un servicio o método del modelo y elegir la respuesta). Esa disciplina hace que la lógica sea testeable sin peticiones HTTP.",
        },
      ],
      keyTakeaways: [
        "Django usa el primer patrón de `urlpatterns` que coincide; el orden importa.",
        "Los converters (`int`, `slug`, `uuid`, `path`, `str`) validan y convierten los parámetros de la ruta.",
        "Usa nombres de URL y `reverse` o `{% url %}` en lugar de rutas escritas a mano.",
        "Las vistas genéricas resuelven CRUD con poco código; las FBV son mejores para flujos a medida.",
      ],
    },
    {
      slug: "django-modelos-y-migraciones",
      title: "Modelos y migraciones: tu esquema como código",
      summary:
        "Define modelos Django con campos, restricciones e índices, y gestiona migraciones de forma segura en equipo y en producción.",
      skillId: "django",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Un **modelo** es una clase de Python que representa una tabla. Cada atributo de tipo campo es una columna, y cada instancia es una fila. A partir de tus modelos, Django genera **migraciones**: archivos versionados que describen cómo evolucionar el esquema de la base de datos. Juntos te dan un esquema revisable en code review y reproducible en cualquier entorno.",
        },
        { type: "h2", text: "Definir un modelo" },
        {
          type: "code",
          lang: "python",
          code: `from django.conf import settings
from django.db import models

class Articulo(models.Model):
    class Estado(models.TextChoices):
        BORRADOR = "borrador", "Borrador"
        PUBLICADO = "publicado", "Publicado"

    titulo = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200)
    cuerpo = models.TextField()
    estado = models.CharField(max_length=10, choices=Estado.choices, default=Estado.BORRADOR)
    autor = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="articulos"
    )
    publicado = models.DateTimeField(null=True, blank=True)
    creado = models.DateTimeField(auto_now_add=True)
    actualizado = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-publicado"]
        constraints = [
            models.UniqueConstraint(fields=["autor", "slug"], name="articulo_slug_unico_por_autor"),
        ]
        indexes = [models.Index(fields=["estado", "-publicado"])]

    def __str__(self) -> str:
        return self.titulo`,
          caption: "`TextChoices` documenta los valores válidos y da nombres legibles para formularios y admin.",
        },
        {
          type: "list",
          items: [
            "`null=True` afecta a la **base de datos** (la columna admite NULL); `blank=True` afecta a la **validación** (el formulario acepta vacío). Para textos, evita `null=True` y usa cadena vacía.",
            "Toda `ForeignKey` exige `on_delete`: `CASCADE` borra dependientes, `PROTECT` impide borrar, `SET_NULL` deja nulo y `RESTRICT` es un `PROTECT` más fino.",
            "`related_name` define el acceso inverso: `usuario.articulos.all()`.",
            "Django crea una clave primaria automática según `DEFAULT_AUTO_FIELD`; en proyectos nuevos es `BigAutoField`.",
            "`__str__` debe devolver algo legible: lo verás en el admin, en la shell y en los logs.",
            "Los métodos del modelo son un buen lugar para lógica de dominio pequeña, como `articulo.publicar()`; los managers propios (`Articulo.publicados.all()`) encapsulan consultas recurrentes.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si vas a usar un modelo de usuario personalizado, créalo **antes de la primera migración** y apunta `AUTH_USER_MODEL` a él. Cambiarlo con datos en producción es una de las migraciones más dolorosas de Django. Siempre referencia al usuario con `settings.AUTH_USER_MODEL` o `get_user_model()`.",
        },
        { type: "h2", text: "El flujo de migraciones" },
        {
          type: "code",
          lang: "bash",
          code: `python manage.py makemigrations catalogo   # genera 0002_....py a partir de los cambios
python manage.py sqlmigrate catalogo 0002   # muestra el SQL que se ejecutará
python manage.py migrate                    # aplica las migraciones pendientes
python manage.py showmigrations             # estado aplicado/pendiente`,
        },
        {
          type: "p",
          text: "`makemigrations` compara el estado de tus modelos con el estado que resulta de las migraciones existentes y genera las operaciones necesarias. Las migraciones se versionan en Git como cualquier otro código. Revísalas en el code review: un renombrado de campo puede detectarse como borrar y crear (perdiendo datos) si no confirmas la pregunta interactiva de renombrado.",
        },
        { type: "h2", text: "Migraciones de datos" },
        {
          type: "p",
          text: "Además de cambios de esquema, puedes escribir migraciones de datos con `RunPython`. Usa siempre `apps.get_model` en lugar de importar el modelo, porque necesitas la versión histórica del modelo en ese punto de la historia, no la actual.",
        },
        {
          type: "code",
          lang: "python",
          code: `from django.db import migrations
from django.utils.text import slugify

def rellenar_slugs(apps, schema_editor):
    Articulo = apps.get_model("blog", "Articulo")
    for art in Articulo.objects.filter(slug="").only("id", "titulo").iterator():
        art.slug = slugify(art.titulo)[:200]
        art.save(update_fields=["slug"])

class Migration(migrations.Migration):
    dependencies = [("blog", "0003_articulo_slug")]
    operations = [migrations.RunPython(rellenar_slugs, migrations.RunPython.noop)]`,
          caption: "El segundo argumento permite revertir la migración sin error.",
        },
        {
          type: "p",
          text: "Las migraciones de datos deben ser idempotentes y tolerar tablas grandes: procesa en lotes con `iterator()` y actualiza solo las columnas necesarias con `update_fields`. Si el proceso es muy largo, es mejor un comando de gestión que se ejecute aparte del despliegue.",
        },
        { type: "h2", text: "Migraciones seguras en producción" },
        {
          type: "list",
          items: [
            "Agregar una columna `NOT NULL` en una tabla grande: hazlo en pasos (columna nullable, rellenar, luego restringir) o con un `default` que tu motor aplique sin reescribir la tabla.",
            "Para borrar un campo, primero deja de usarlo en el código y despliega; en un segundo despliegue elimínalo. Así las instancias antiguas no fallan durante el despliegue.",
            "En PostgreSQL, crea índices en tablas grandes con `AddIndexConcurrently` (de `django.contrib.postgres.operations`) en una migración con `atomic = False`.",
            "Ejecuta `python manage.py makemigrations --check` en CI para detectar modelos modificados sin migración.",
          ],
        },
        {
          type: "p",
          text: "Cuando dos ramas crean migraciones en paralelo, Django detecta dos hojas y pide `makemigrations --merge`. Mejor aún: rebasea y regenera la tuya para mantener una historia lineal. Y evita editar migraciones que ya se aplicaron en otros entornos; crea una nueva.",
        },
      ],
      keyTakeaways: [
        "Los modelos son la fuente de verdad del esquema; las migraciones son su historial versionado.",
        "`null` es para la base de datos y `blank` para la validación; en textos prefiere cadena vacía.",
        "Define el usuario personalizado antes de la primera migración y referencia `settings.AUTH_USER_MODEL`.",
        "En producción, cambia el esquema en pasos compatibles y verifica `makemigrations --check` en CI.",
      ],
    },

    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "django-orm-consultas-y-relaciones",
      title: "El ORM a fondo: QuerySets, relaciones y el problema N+1",
      summary:
        "Domina los QuerySets perezosos de Django, lookups, Q y F, anotaciones, y elimina consultas N+1 con select_related y prefetch_related.",
      skillId: "django",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El ORM de Django es lo que más usarás a diario y también la fuente más común de problemas de rendimiento. La clave es entender que un **QuerySet es perezoso**: describe una consulta, pero no la ejecuta hasta que necesitas los datos.",
        },
        { type: "h2", text: "Pereza y evaluación" },
        {
          type: "p",
          text: "Encadenar `filter`, `exclude`, `order_by` o `annotate` devuelve un QuerySet nuevo sin tocar la base de datos. La consulta se ejecuta al **evaluar**: iterar, convertir con `list()`, usar `len()` o `bool()`, hacer slicing con paso, o llamar a métodos terminales como `count()`, `exists()`, `first()` o `get()`. Tras evaluarse, el QuerySet guarda sus resultados en caché, así que iterarlo de nuevo no repite la consulta.",
        },
        {
          type: "code",
          lang: "python",
          code: `qs = Articulo.objects.filter(estado="publicado")   # sin consulta
qs = qs.exclude(autor__is_active=False)              # sin consulta
qs = qs.order_by("-publicado")[:10]                  # sin consulta (LIMIT 10)

for a in qs:              # consulta 1: se evalúa y se cachea
    print(a.titulo)
for a in qs:              # sin consulta: usa la caché
    print(a.slug)

Articulo.objects.filter(estado="publicado").exists()  # SELECT ... LIMIT 1
Articulo.objects.count()                              # SELECT COUNT(*)`,
        },
        { type: "h2", text: "Lookups, Q y F" },
        {
          type: "list",
          items: [
            "Los **lookups** se escriben con doble guion bajo: `precio__gte=100`, `titulo__icontains=\"django\"`, `creado__year=2026`, `id__in=[1, 2, 3]`.",
            "Puedes cruzar relaciones en un filtro: `autor__perfil__pais=\"CL\"` genera los JOIN necesarios.",
            "Varios argumentos en un mismo `filter` se combinan con AND. Para OR o negación usa objetos `Q`: `Q(estado=\"publicado\") | Q(autor=usuario)`.",
            "Las expresiones `F` referencian columnas en la base de datos: `F(\"stock\") - 1` evita condiciones de carrera al actualizar.",
            "`exclude(a=1, b=2)` excluye las filas donde se cumplen **ambas** condiciones, es decir, `NOT (a=1 AND b=2)`.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `from django.db.models import Count, F, Q, Sum

# Actualización atómica en la base de datos, sin leer el valor en Python
Producto.objects.filter(pk=pk, stock__gt=0).update(stock=F("stock") - 1)

# Agregaciones y anotaciones
autores = (
    Usuario.objects
    .annotate(publicados=Count("articulos", filter=Q(articulos__estado="publicado")))
    .filter(publicados__gte=5)
    .order_by("-publicados")
)
total = Pedido.objects.filter(pagado=True).aggregate(ingresos=Sum("total"))["ingresos"]`,
        },
        { type: "h2", text: "Relaciones" },
        {
          type: "p",
          text: "`ForeignKey` modela muchos a uno, `OneToOneField` uno a uno (perfiles, extensiones) y `ManyToManyField` muchos a muchos, con una tabla intermedia automática o una propia vía `through=` cuando la relación tiene datos (fecha de inscripción, rol). Desde el otro lado se accede con el `related_name`, por ejemplo `etiqueta.articulos.all()`.",
        },
        { type: "h2", text: "El problema N+1" },
        {
          type: "p",
          text: "Si listas 50 artículos y en la plantilla muestras `articulo.autor.nombre`, Django hará 1 consulta para la lista y 50 más, una por autor. Es el famoso **N+1** y es el problema de rendimiento número uno en apps Django.",
        },
        {
          type: "p",
          text: "Lo traicionero del N+1 es que el código se ve inocente y funciona bien en desarrollo con diez filas. En producción, con miles de filas y una base de datos a varios milisegundos de distancia, la misma página pasa de 30 ms a varios segundos.",
        },
        {
          type: "p",
          text: "Para ver el SQL que genera un QuerySet usa `print(qs.query)` o `qs.explain()`, que muestra el plan de ejecución del motor.",
        },
        {
          type: "list",
          items: [
            "`select_related(\"autor\")` resuelve relaciones de un solo objeto (`ForeignKey`, `OneToOne`) con un **JOIN** en la misma consulta.",
            "`prefetch_related(\"etiquetas\")` resuelve relaciones de muchos objetos (`ManyToMany`, FK inversas) con **una consulta extra** por relación y une los resultados en Python.",
            "`Prefetch(\"comentarios\", queryset=Comentario.objects.filter(aprobado=True))` permite filtrar u ordenar lo que se precarga.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `from django.db.models import Prefetch

articulos = (
    Articulo.objects.filter(estado="publicado")
    .select_related("autor")
    .prefetch_related(
        "etiquetas",
        Prefetch("comentarios", queryset=Comentario.objects.filter(aprobado=True).select_related("usuario")),
    )
    .only("id", "titulo", "slug", "autor__username")
)
# Total: 3 consultas, sin importar cuántos artículos haya.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Instala `django-debug-toolbar` en desarrollo y usa `assertNumQueries` en tus tests. Detectar un N+1 al escribir la vista cuesta minutos; detectarlo en producción cuesta incidentes.",
        },
        { type: "h2", text: "Otras herramientas que conviene conocer" },
        {
          type: "list",
          items: [
            "`values()` y `values_list(\"id\", flat=True)` devuelven diccionarios o tuplas: más ligeros cuando no necesitas instancias.",
            "`iterator(chunk_size=2000)` recorre tablas grandes sin cargar todo en memoria.",
            "`bulk_create` y `bulk_update` insertan o actualizan miles de filas con pocas consultas (no llaman a `save()` ni emiten señales).",
            "`transaction.atomic()` agrupa operaciones; `select_for_update()` bloquea filas dentro de una transacción.",
            "`get_or_create` y `update_or_create` simplifican upserts, pero necesitan una restricción única para ser seguros ante concurrencia.",
          ],
        },
      ],
      keyTakeaways: [
        "Los QuerySets son perezosos: se ejecutan al evaluarse y cachean el resultado.",
        "Combina filtros con `Q` para OR y negaciones; usa `F` para operar en la base de datos sin condiciones de carrera.",
        "`select_related` usa JOIN para relaciones simples; `prefetch_related` usa consultas extra para relaciones múltiples.",
        "Vigila el N+1 con debug-toolbar y `assertNumQueries`.",
      ],
    },
    {
      slug: "django-plantillas-y-formularios",
      title: "Plantillas y formularios: HTML seguro y validación sólida",
      summary:
        "Usa herencia de plantillas, filtros y autoescape, y valida datos con Form y ModelForm: clean, errores y protección CSRF.",
      skillId: "django",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las plantillas de Django (DTL) están diseñadas para que la presentación no contenga lógica de negocio, y los formularios para que ningún dato llegue a tu base de datos sin validarse. Juntos cubren la mitad del trabajo de una app web tradicional.",
        },
        { type: "h2", text: "Herencia de plantillas" },
        {
          type: "code",
          lang: "html",
          code: `{# templates/base.html #}
<!doctype html>
<html lang="es">
<head><title>{% block titulo %}Mi sitio{% endblock %}</title></head>
<body>
  {% include "partials/menu.html" %}
  <main>{% block contenido %}{% endblock %}</main>
</body>
</html>

{# blog/templates/blog/lista.html #}
{% extends "base.html" %}
{% block titulo %}Artículos | {{ block.super }}{% endblock %}
{% block contenido %}
  {% for a in articulos %}
    <h2><a href="{% url 'blog:detalle' anio=a.publicado.year slug=a.slug %}">{{ a.titulo }}</a></h2>
    <p>{{ a.cuerpo|truncatewords:30 }} · {{ a.publicado|date:"d M Y" }}</p>
  {% empty %}
    <p>Aún no hay artículos.</p>
  {% endfor %}
{% endblock %}`,
          caption: "`extends` debe ser la primera etiqueta; `block.super` reutiliza el contenido del padre.",
        },
        {
          type: "p",
          text: "Las variables se escriben con dobles llaves, las etiquetas con `{% %}` y los filtros transforman valores con la barra vertical. Las plantillas pueden acceder a atributos y llamar métodos sin argumentos, pero no ejecutar código arbitrario: es una restricción deliberada. Si necesitas lógica, prepárala en la vista o crea un filtro o etiqueta propia en `templatetags/`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El **autoescape** está activo por defecto: `{{ comentario }}` convierte `<` en `&lt;` y te protege de XSS. Usar `|safe`, `mark_safe` o `{% autoescape off %}` con datos del usuario reabre la puerta a XSS. Reserva `safe` para HTML que tú generaste o que sanitizaste con una librería como `nh3`.",
        },
        { type: "h2", text: "Formularios: Form y ModelForm" },
        {
          type: "p",
          text: "Un `Form` declara campos con tipos y reglas. Al instanciarlo con `request.POST` y llamar a `is_valid()`, Django ejecuta la limpieza en este orden: `to_python` y validadores de cada campo, luego tus métodos `clean_<campo>()`, y al final `clean()` para validaciones que cruzan campos. Los datos válidos quedan en `cleaned_data` ya convertidos (enteros, fechas, objetos), y los errores en `form.errors`.",
        },
        {
          type: "code",
          lang: "python",
          code: `from django import forms
from .models import Reserva

class ReservaForm(forms.ModelForm):
    class Meta:
        model = Reserva
        fields = ["fecha_inicio", "fecha_fin", "personas", "correo"]
        widgets = {"fecha_inicio": forms.DateInput(attrs={"type": "date"})}

    def clean_personas(self):
        personas = self.cleaned_data["personas"]
        if personas > 8:
            raise forms.ValidationError("El máximo por reserva es 8 personas.")
        return personas

    def clean(self):
        datos = super().clean()
        ini, fin = datos.get("fecha_inicio"), datos.get("fecha_fin")
        if ini and fin and fin <= ini:
            self.add_error("fecha_fin", "Debe ser posterior a la fecha de inicio.")
        return datos`,
          caption: "En `clean()` usa `.get()`: un campo que falló antes no estará en `cleaned_data`.",
        },
        {
          type: "p",
          text: "`ModelForm` genera los campos a partir del modelo y su `save()` crea o actualiza la instancia. Declara siempre `fields` explícitamente; usar `exclude` o `\"__all__\"` puede exponer campos sensibles (como `es_admin`) que un atacante podría enviar en el POST. Esa vulnerabilidad se conoce como **mass assignment**.",
        },
        { type: "h2", text: "El patrón de vista con formulario" },
        {
          type: "code",
          lang: "python",
          code: `from django.contrib import messages
from django.shortcuts import redirect, render

def crear_reserva(request):
    if request.method == "POST":
        form = ReservaForm(request.POST)
        if form.is_valid():
            reserva = form.save(commit=False)
            reserva.usuario = request.user
            reserva.save()
            messages.success(request, "Reserva creada.")
            return redirect("reservas:detalle", pk=reserva.pk)   # Post/Redirect/Get
    else:
        form = ReservaForm()
    return render(request, "reservas/form.html", {"form": form})`,
        },
        {
          type: "list",
          items: [
            "Tras un POST exitoso redirige (**Post/Redirect/Get**) para que recargar la página no duplique la operación.",
            "`commit=False` te deja completar campos que no vienen del usuario antes de guardar.",
            "En la plantilla incluye `{% csrf_token %}` dentro de cada formulario POST; sin él, `CsrfViewMiddleware` responde 403.",
            "Renderiza campos con `{{ form.as_div }}` o campo por campo con `{{ form.correo.errors }}` para un control fino del diseño.",
            "La validación del navegador (`required`, `type=email`) mejora la experiencia, pero la validación real siempre es la del servidor.",
          ],
        },
        {
          type: "p",
          text: "Para varios formularios iguales, como líneas de un pedido, usa **formsets** e `inlineformset_factory`. Y si tus reglas también deben cumplirse fuera de formularios (por ejemplo en scripts), muévelas a `Model.clean()` o a restricciones de base de datos con `CheckConstraint`: la base de datos es tu última línea de defensa.",
        },
      ],
      keyTakeaways: [
        "La herencia de plantillas con `extends` y `block` evita duplicar el layout.",
        "El autoescape protege de XSS; `|safe` con datos del usuario lo desactiva.",
        "La validación sigue el orden campo, `clean_<campo>()` y `clean()`; los datos válidos quedan en `cleaned_data`.",
        "Declara `fields` explícitos en ModelForm, usa `{% csrf_token %}` y aplica Post/Redirect/Get.",
      ],
    },
    {
      slug: "django-admin-personalizado",
      title: "El admin de Django: un backoffice productivo y seguro",
      summary:
        "Personaliza el admin de Django con list_display, filtros, búsquedas, inlines y acciones, y evita sus trampas de rendimiento y seguridad.",
      skillId: "django",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El admin de Django es una interfaz CRUD generada a partir de tus modelos. Para equipos internos (soporte, operaciones, contenido) ahorra semanas de desarrollo. No está pensado como interfaz para tus clientes finales, pero bien configurado es un backoffice excelente.",
        },
        { type: "h2", text: "Registro y configuración básica" },
        {
          type: "code",
          lang: "python",
          code: `from django.contrib import admin
from .models import Pedido, LineaPedido

class LineaPedidoInline(admin.TabularInline):
    model = LineaPedido
    extra = 0
    autocomplete_fields = ["producto"]

@admin.register(Pedido)
class PedidoAdmin(admin.ModelAdmin):
    list_display = ["id", "cliente", "estado", "total", "creado"]
    list_filter = ["estado", ("creado", admin.DateFieldListFilter)]
    search_fields = ["id", "cliente__email", "cliente__last_name"]
    list_select_related = ["cliente"]
    date_hierarchy = "creado"
    readonly_fields = ["total", "creado"]
    inlines = [LineaPedidoInline]
    actions = ["marcar_enviado"]

    @admin.action(description="Marcar como enviados")
    def marcar_enviado(self, request, queryset):
        n = queryset.filter(estado="pagado").update(estado="enviado")
        self.message_user(request, f"{n} pedidos actualizados.")`,
          caption: "Un ModelAdmin completo: listado, filtros, búsqueda, edición en línea y una acción masiva.",
        },
        {
          type: "p",
          text: "Las acciones masivas se aplican sobre el queryset seleccionado; por eso en el ejemplo se filtra primero por estado pagado, para que una selección descuidada no marque como enviados pedidos que todavía no se cobraron.",
        },
        {
          type: "list",
          items: [
            "`list_display` define las columnas; puedes incluir métodos decorados con `@admin.display(description=..., ordering=...)`.",
            "`search_fields` genera búsquedas con `icontains`; usa prefijos como `=id` o `^email` para búsquedas exactas o por prefijo, mucho más baratas.",
            "`autocomplete_fields` y `raw_id_fields` evitan renderizar un `select` con cien mil opciones.",
            "`readonly_fields` muestra datos sin permitir editarlos, ideal para totales calculados y auditoría.",
            "`fieldsets` agrupa campos en secciones del formulario de edición.",
          ],
        },
        {
          type: "p",
          text: "Para crear el primer acceso ejecuta `python manage.py createsuperuser`. Luego, en lugar de dar superusuario a todo el equipo, crea grupos con permisos concretos y marca a esas personas con `is_staff`, que es lo que habilita el ingreso al admin. Un agente de soporte quizá solo necesite `view_pedido` y `change_pedido`, sin poder borrar nada.",
        },
        {
          type: "p",
          text: "También puedes ajustar formularios de edición sin tocar el modelo: `get_readonly_fields` permite que un campo sea editable al crear y de solo lectura después, `save_model` te deja registrar quién hizo el cambio (`obj.modificado_por = request.user`), y `formfield_for_foreignkey` limita las opciones de un desplegable según el usuario que está editando.",
        },
        { type: "h2", text: "Rendimiento en el admin" },
        {
          type: "p",
          text: "El admin sufre el mismo N+1 que cualquier vista. Si `list_display` muestra `cliente`, cada fila dispara una consulta salvo que declares `list_select_related`. Para columnas calculadas, sobrescribe `get_queryset` y añade anotaciones en lugar de contar en un método por fila.",
        },
        {
          type: "code",
          lang: "python",
          code: `from django.db.models import Count

@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    list_display = ["email", "num_pedidos"]
    show_full_result_count = False   # evita un COUNT(*) extra en tablas enormes

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(_num_pedidos=Count("pedidos"))

    @admin.display(description="Pedidos", ordering="_num_pedidos")
    def num_pedidos(self, obj):
        return obj._num_pedidos`,
        },
        { type: "h2", text: "Permisos y seguridad" },
        {
          type: "p",
          text: "El admin respeta los permisos del modelo: un usuario con `is_staff` solo ve lo que sus permisos `view`, `add`, `change` y `delete` le permiten. Puedes afinar con `has_change_permission`, `has_delete_permission` o filtrar `get_queryset` para que cada sede vea solo sus pedidos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El admin es un objetivo prioritario para atacantes. No lo dejes en `/admin/`: muévelo a una ruta poco obvia, exige 2FA (por ejemplo con `django-otp`), limita intentos de login, restringe por IP o VPN si puedes, y nunca des `is_superuser` por comodidad.",
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Las acciones masivas con `queryset.update()` no llaman a `save()` ni emiten señales; si tu lógica depende de ellas, itera o llama a un servicio.",
            "Registra cambios importantes: el admin ya guarda un `LogEntry` por acción, visible en el historial de cada objeto.",
            "Para lógicas de negocio complejas, crea vistas propias en lugar de forzar el admin con cientos de líneas de personalización.",
            "Personaliza el encabezado con `admin.site.site_header` para que el equipo sepa en qué entorno está, por ejemplo mostrando \"STAGING\".",
            "Prueba tus clases de admin: un test que abre la lista y el formulario de cambio con un superusuario detecta errores de configuración (campos renombrados, búsquedas inválidas) antes del despliegue.",
          ],
        },
        {
          type: "p",
          text: "Una buena regla: el admin es para que personas de confianza operen datos; si una pantalla requiere flujos de varios pasos, validaciones de negocio elaboradas o la usan clientes, es momento de construir una interfaz dedicada.",
        },
      ],
      keyTakeaways: [
        "El admin genera un CRUD completo; personalízalo con `list_display`, filtros, búsquedas, inlines y acciones.",
        "Usa `list_select_related`, anotaciones y `autocomplete_fields` para evitar consultas costosas.",
        "Respeta permisos por modelo y protege el admin con ruta no obvia, 2FA y límites de intentos.",
        "Las acciones con `update()` no ejecutan `save()` ni señales.",
      ],
    },
    {
      slug: "django-autenticacion-y-permisos",
      title: "Autenticación, usuarios personalizados y permisos",
      summary:
        "Configura un usuario personalizado, login y logout seguros, y controla el acceso con permisos, grupos, mixins y reglas por objeto.",
      skillId: "django",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "`django.contrib.auth` incluye usuarios, grupos, permisos, hashing de contraseñas con algoritmos modernos, sesiones y vistas de login, logout y recuperación de contraseña. Conocer bien sus piezas te evita reinventar (mal) la seguridad.",
        },
        { type: "h2", text: "Un usuario personalizado desde el primer día" },
        {
          type: "code",
          lang: "python",
          code: `# cuentas/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models

class Usuario(AbstractUser):
    email = models.EmailField(unique=True)
    telefono = models.CharField(max_length=20, blank=True)

# config/settings.py
AUTH_USER_MODEL = "cuentas.Usuario"`,
          caption: "Aunque hoy no necesites campos extra, tener tu propio modelo te da libertad mañana.",
        },
        {
          type: "p",
          text: "`AbstractUser` conserva todo lo de Django (username, permisos, `is_staff`) y te deja añadir campos. `AbstractBaseUser` con `PermissionsMixin` te da control total, por ejemplo para usar el email como identificador, a cambio de escribir tu propio manager. Las contraseñas se guardan con PBKDF2 por defecto; puedes priorizar Argon2 instalando `argon2-cffi` y poniéndolo primero en `PASSWORD_HASHERS`.",
        },
        { type: "h2", text: "Login, logout y sesiones" },
        {
          type: "list",
          items: [
            "Incluye `path(\"cuentas/\", include(\"django.contrib.auth.urls\"))` para obtener login, logout y reseteo de contraseña.",
            "Desde Django 5.0 el logout solo acepta POST: usa un formulario con `{% csrf_token %}`, nunca un enlace GET.",
            "`login()` rota el identificador de sesión para prevenir fijación de sesión; `logout()` vacía la sesión.",
            "Configura `AUTH_PASSWORD_VALIDATORS` para exigir longitud mínima y rechazar contraseñas comunes.",
          ],
        },
        {
          type: "p",
          text: "Por defecto la sesión se guarda en la base de datos y el navegador solo recibe una cookie con un identificador aleatorio. Mantén `SESSION_COOKIE_HTTPONLY` activo para que JavaScript no pueda leerla, y en producción `SESSION_COOKIE_SECURE`. Si necesitas \"recordarme\", ajusta la expiración con `request.session.set_expiry()` en lugar de alargar `SESSION_COOKIE_AGE` para todos. Para login social u OAuth, `django-allauth` es la opción más completa y mantenida, e incluye verificación de email y MFA.",
        },
        { type: "h2", text: "Proteger vistas" },
        {
          type: "code",
          lang: "python",
          code: `from django.contrib.auth.decorators import login_required, permission_required
from django.contrib.auth.mixins import LoginRequiredMixin, PermissionRequiredMixin
from django.views.generic import UpdateView

@login_required
def mi_perfil(request):
    ...

@permission_required("blog.publish_articulo", raise_exception=True)
def publicar(request, pk):
    ...

class EditarArticulo(LoginRequiredMixin, PermissionRequiredMixin, UpdateView):
    model = Articulo
    fields = ["titulo", "cuerpo"]
    permission_required = "blog.change_articulo"

    def get_queryset(self):
        # Regla por objeto: solo puedes editar tus propios artículos
        return super().get_queryset().filter(autor=self.request.user)`,
          caption: "Los mixins de acceso deben ir a la izquierda de la vista genérica.",
        },
        {
          type: "p",
          text: "Desde Django 5.1 existe `LoginRequiredMiddleware`, que exige sesión en todo el sitio y te obliga a marcar explícitamente las vistas públicas con `@login_not_required`. Es una postura de **denegar por defecto**, mucho más segura en aplicaciones internas.",
        },
        {
          type: "p",
          text: "Distingue bien 401/redirección de 403. Si el usuario no inició sesión, lo correcto es redirigirlo a `LOGIN_URL` (o responder 401 en una API). Si ya inició sesión pero no tiene permiso, responde 403 con `raise_exception=True`: redirigirlo al login otra vez crea un bucle confuso. Y valida el parámetro `next` tras el login con `url_has_allowed_host_and_scheme` para evitar redirecciones abiertas; las vistas integradas ya lo hacen por ti.",
        },
        { type: "h2", text: "Cómo funcionan los permisos" },
        {
          type: "p",
          text: "Por cada modelo, Django crea cuatro permisos: `add_`, `change_`, `delete_` y `view_`, con el formato `app_label.codename`, por ejemplo `blog.change_articulo`. Puedes declarar otros en `Meta.permissions`. Un usuario tiene un permiso si se le asignó directamente o pertenece a un **grupo** que lo tiene. `user.has_perm()` aplica además estas reglas:",
        },
        {
          type: "list",
          items: [
            "Un usuario **inactivo** (`is_active=False`) no tiene ningún permiso, aunque sea superusuario.",
            "Un **superusuario activo** tiene todos los permisos sin necesidad de asignarlos.",
            "`has_perms([...])` exige todos los permisos de la lista; `has_module_perms(\"blog\")` indica si tiene al menos uno de esa app.",
            "El usuario anónimo no tiene permisos con el backend por defecto.",
            "Los permisos se cachean en el objeto usuario durante la petición; si los cambias, vuelve a cargarlo de la base de datos.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Los permisos de modelo responden a \"¿puede editar artículos?\", no a \"¿puede editar **este** artículo?\". Para reglas por objeto filtra el queryset por propietario, o usa un backend como `django-guardian` o `django-rules`. Filtrar el queryset tiene un beneficio extra: el objeto ajeno da 404 y no revela que existe.",
        },
        {
          type: "p",
          text: "Organiza el acceso por **grupos con nombre de rol** (Editores, Soporte, Finanzas) en lugar de asignar permisos sueltos a personas. Crea esos grupos con una migración de datos o un comando de gestión para que sean reproducibles en todos los entornos, y revisa periódicamente quién tiene `is_staff` y `is_superuser`.",
        },
      ],
      keyTakeaways: [
        "Define `AUTH_USER_MODEL` con un modelo propio antes de la primera migración.",
        "Protege vistas con `login_required`, mixins o `LoginRequiredMiddleware` para denegar por defecto.",
        "Los usuarios inactivos no tienen permisos; los superusuarios activos los tienen todos.",
        "Los permisos de modelo no son por objeto: filtra querysets por propietario para eso.",
      ],
    },

    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "django-middleware-y-senales",
      title: "Middleware y señales: extender Django sin ensuciar vistas",
      summary:
        "Escribe middleware propio, entiende su orden de ejecución tipo cebolla y usa señales con criterio, sin acoplamientos ocultos.",
      skillId: "django",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El middleware y las señales son mecanismos para ejecutar código alrededor de eventos: el primero alrededor de cada petición y las segundas alrededor de eventos del framework o de tus modelos. Ambos son poderosos y ambos se abusan con facilidad.",
        },
        { type: "h2", text: "Middleware: el modelo de cebolla" },
        {
          type: "p",
          text: "Un middleware es un callable que recibe `get_response` (el resto de la cadena) y devuelve otro callable que procesa la petición. El código antes de llamar a `get_response(request)` se ejecuta de ida, en el orden de `MIDDLEWARE`; el código después se ejecuta de vuelta, en **orden inverso**. Si un middleware devuelve una respuesta sin llamar a `get_response`, corta la cadena: ni las capas internas ni la vista se ejecutan, y la respuesta solo atraviesa de vuelta las capas externas.",
        },
        {
          type: "code",
          lang: "python",
          code: `import time
import uuid
import logging

logger = logging.getLogger(__name__)

class RequestIdMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response   # se ejecuta una vez, al arrancar

    def __call__(self, request):
        request.id = request.headers.get("X-Request-ID") or uuid.uuid4().hex
        inicio = time.perf_counter()
        response = self.get_response(request)          # capas internas + vista
        ms = (time.perf_counter() - inicio) * 1000
        response["X-Request-ID"] = request.id
        logger.info("%s %s %s %.1fms", request.method, request.path, response.status_code, ms,
                    extra={"request_id": request.id})
        return response

    def process_exception(self, request, exception):
        logger.exception("Error no manejado", extra={"request_id": getattr(request, "id", None)})
        return None   # deja que Django genere la respuesta 500`,
          caption: "Un middleware de correlación: agrega un ID a cada petición y mide su duración.",
        },
        {
          type: "p",
          text: "Para activarlo, añade su ruta completa, por ejemplo `config.middleware.RequestIdMiddleware`, a la lista `MIDDLEWARE` en la posición adecuada.",
        },
        { type: "h2", text: "Por qué importa el orden" },
        {
          type: "list",
          items: [
            "`SecurityMiddleware` va primero: redirige a HTTPS y añade cabeceras antes que nada.",
            "`SessionMiddleware` debe ir antes de `AuthenticationMiddleware`, porque `request.user` se obtiene de la sesión.",
            "`CsrfViewMiddleware` va antes de cualquier middleware que asuma que la petición ya fue validada.",
            "Un middleware que use `request.user` debe ir **después** de `AuthenticationMiddleware`.",
            "`process_exception` se llama solo si la vista lanza una excepción, en orden inverso; el primero que devuelva una respuesta gana.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "El middleware se ejecuta en **todas** las peticiones, incluidos health checks y estáticos servidos por Django. Una consulta a base de datos o una llamada HTTP en un middleware multiplica su costo por el tráfico total. Mantenlo barato y sin estado compartido mutable entre peticiones.",
        },
        {
          type: "p",
          text: "Si tu app corre bajo ASGI, un middleware solo síncrono obliga a Django a cambiar de contexto en cada petición. Puedes declarar `sync_capable` y `async_capable` y escribir un `__call__` asíncrono cuando `get_response` sea una corrutina, o usar el decorador `sync_and_async_middleware`.",
        },
        { type: "h2", text: "Señales: notificaciones desacopladas" },
        {
          type: "p",
          text: "Las señales permiten que un emisor notifique a receptores sin conocerlos. Django emite `pre_save`, `post_save`, `pre_delete`, `post_delete`, `m2m_changed`, `request_finished` y otras. Son útiles cuando una app reutilizable necesita reaccionar a modelos de otra app que no controla.",
        },
        {
          type: "code",
          lang: "python",
          code: `# cuentas/signals.py
from django.conf import settings
from django.db import transaction
from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Perfil
from .tasks import enviar_bienvenida

@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def crear_perfil(sender, instance, created, **kwargs):
    if created:
        Perfil.objects.create(usuario=instance)
        # Encola el correo solo si la transacción se confirma
        transaction.on_commit(lambda: enviar_bienvenida.delay(instance.pk))

# cuentas/apps.py
from django.apps import AppConfig

class CuentasConfig(AppConfig):
    name = "cuentas"
    def ready(self):
        from . import signals  # noqa: F401  registra los receptores`,
        },
        {
          type: "list",
          items: [
            "Las señales se ejecutan **síncronamente** y dentro de la misma transacción: si el receptor falla, falla el `save()`.",
            "`queryset.update()`, `bulk_create` y borrados por SQL no disparan `post_save`.",
            "Usa `transaction.on_commit` para efectos externos (correos, colas), evitando enviar algo de una operación que luego se revierte.",
            "El abuso de señales crea **flujos invisibles**: quien lee `usuario.save()` no sabe que también se crean perfiles y se envían correos.",
          ],
        },
        {
          type: "p",
          text: "Regla práctica: si el emisor y el receptor están en tu propio código, llama a una función de servicio explícita (`registrar_usuario()`) en lugar de usar una señal. Reserva las señales para desacoplar apps de verdad independientes o para engancharte a eventos de Django y de terceros.",
        },
      ],
      keyTakeaways: [
        "El middleware se ejecuta de ida en el orden de `MIDDLEWARE` y de vuelta en orden inverso.",
        "Un middleware que responde sin llamar a `get_response` corta la cadena.",
        "Las señales son síncronas, comparten transacción y no se disparan con `update()` ni `bulk_create`.",
        "Prefiere servicios explícitos a señales cuando controlas ambos lados.",
      ],
    },
    {
      slug: "django-cache-y-rendimiento",
      title: "Caché y rendimiento: Redis, vistas cacheadas y trabajo en segundo plano",
      summary:
        "Acelera Django con el framework de caché, Redis, caché por vista y de fragmentos, invalidación correcta y tareas en segundo plano.",
      skillId: "django",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Antes de cachear, mide. La mayoría de las apps Django lentas lo son por consultas N+1, índices faltantes o trabajo pesado dentro de la petición. La caché es la herramienta correcta cuando un resultado es costoso de calcular y se lee muchas más veces de las que cambia.",
        },
        { type: "h2", text: "Configurar el backend" },
        {
          type: "code",
          lang: "python",
          code: `# settings.py — Django incluye un backend nativo de Redis desde la versión 4.0
CACHES = {
    "default": {
        "BACKEND": "django.core.cache.backends.redis.RedisCache",
        "LOCATION": os.environ.get("REDIS_URL", "redis://127.0.0.1:6379/1"),
        "KEY_PREFIX": "tienda",
        "TIMEOUT": 300,
    }
}`,
        },
        {
          type: "p",
          text: "`LocMemCache` sirve para desarrollo y tests, pero cada proceso tiene su propia memoria: con cuatro workers de Gunicorn tendrías cuatro cachés distintas e inconsistentes. En producción usa Redis o Memcached, compartidos por todos los procesos.",
        },
        {
          type: "p",
          text: "Redis también puede guardar las sesiones (`SESSION_ENGINE = \"django.contrib.sessions.backends.cache\"` o la variante `cached_db`, que además persiste en base de datos). Recuerda que una caché es volátil por definición: tu aplicación debe seguir funcionando, aunque más lenta, si Redis se reinicia y pierde todo su contenido.",
        },
        { type: "h2", text: "Los cuatro niveles de caché" },
        {
          type: "list",
          items: [
            "**Sitio completo**: `UpdateCacheMiddleware` y `FetchFromCacheMiddleware`. Útil solo para sitios casi estáticos y anónimos.",
            "**Por vista**: el decorador `@cache_page(60 * 15)` guarda la respuesta según la URL (y cabeceras `Vary`).",
            "**Fragmentos de plantilla**: `{% cache 600 barra_lateral request.user.id %}` cachea una parte costosa del HTML.",
            "**API de bajo nivel**: `cache.get`, `cache.set`, `cache.get_or_set` y `cache.delete` para cualquier valor serializable.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `from django.core.cache import cache
from django.db.models.signals import post_save
from django.dispatch import receiver

def clave_ranking(categoria_id: int) -> str:
    return f"ranking:v2:{categoria_id}"

def ranking_productos(categoria_id: int) -> list[dict]:
    return cache.get_or_set(
        clave_ranking(categoria_id),
        lambda: list(
            Producto.objects.filter(categoria_id=categoria_id, activo=True)
            .order_by("-ventas")
            .values("id", "nombre", "precio")[:20]
        ),
        timeout=600,
    )

@receiver(post_save, sender=Producto)
def invalidar_ranking(sender, instance, **kwargs):
    cache.delete(clave_ranking(instance.categoria_id))`,
          caption: "Cachea datos simples (diccionarios), no instancias de modelos, e invalida al escribir.",
        },
        {
          type: "p",
          text: "Observa que la invalidación del ejemplo depende de `post_save`: si alguien actualiza productos con `queryset.update()`, la señal no se dispara y el ranking queda viejo hasta que expire. Por eso conviene combinar invalidación explícita con un `timeout` razonable como red de seguridad. Mide la tasa de aciertos (hit ratio) de tu caché: si es baja, la caché solo añade latencia y complejidad.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`@cache_page` en una vista que muestra datos del usuario puede servir la página de una persona a otra. Si la respuesta depende del usuario, usa `vary_on_cookie`, incluye el ID del usuario en la clave o, mejor, cachea solo los fragmentos comunes.",
        },
        { type: "h2", text: "Invalidación y estampidas" },
        {
          type: "p",
          text: "Hay dos estrategias principales. Con **expiración por tiempo** aceptas datos algo viejos a cambio de simplicidad. Con **invalidación explícita** borras la clave al escribir, más fresco pero fácil de olvidar en algún camino de código. Un truco útil es versionar las claves (`v2` en el ejemplo): al cambiar el formato, subes la versión y las claves viejas expiran solas.",
        },
        {
          type: "p",
          text: "Cuando una clave muy popular expira, cientos de peticiones pueden recalcularla a la vez: es la **estampida**. Mitígala con expiraciones con algo de aleatoriedad, recalculando en segundo plano antes de que expire, o con un candado usando `cache.add()`, que solo escribe si la clave no existe y es atómico en Redis.",
        },
        { type: "h2", text: "Saca el trabajo pesado de la petición" },
        {
          type: "p",
          text: "Enviar correos, generar PDFs o llamar a APIs lentas no debería bloquear la respuesta. Usa una cola de tareas como **Celery** o **Dramatiq** con Redis o RabbitMQ como broker; Django 6.0 además incorpora un framework de tareas (`django.tasks`) con una interfaz estándar para definir y encolar trabajos. En cualquier caso, encola con `transaction.on_commit` y pasa IDs, no objetos, a las tareas.",
        },
        { type: "h2", text: "Otras palancas de rendimiento" },
        {
          type: "list",
          items: [
            "`CONN_MAX_AGE` y `CONN_HEALTH_CHECKS` reutilizan conexiones; en PostgreSQL con mucho tráfico, añade PgBouncer o el pool nativo de Django 5.1 con psycopg 3.",
            "Índices adecuados (revisa con `EXPLAIN ANALYZE`) suelen dar más que cualquier caché.",
            "`only()` y `defer()` evitan traer columnas grandes que no usas.",
            "`GZipMiddleware` o, mejor, compresión en el proxy inverso; y archivos estáticos con hash y caché larga.",
            "Pagina siempre los listados: nunca devuelvas todas las filas de una tabla que crece.",
          ],
        },
      ],
      keyTakeaways: [
        "Mide antes de cachear: N+1 e índices faltantes son la causa más común de lentitud.",
        "En producción usa una caché compartida como Redis; `LocMemCache` es por proceso.",
        "Cuida que las respuestas cacheadas no mezclen datos de distintos usuarios.",
        "Invalida al escribir o versiona claves, y mueve el trabajo pesado a tareas en segundo plano.",
      ],
    },
    {
      slug: "django-rest-framework-apis",
      title: "APIs con Django REST Framework",
      summary:
        "Construye APIs REST con DRF: serializers, ViewSets, routers, autenticación, permisos, paginación, filtrado y throttling.",
      skillId: "django",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Django REST Framework (DRF) es el estándar de facto para APIs en Django. Aporta serialización y validación, vistas orientadas a recursos, autenticación, permisos, paginación, throttling y una API navegable que acelera el desarrollo.",
        },
        { type: "h2", text: "Serializers: validación y representación" },
        {
          type: "p",
          text: "Un serializer hace dos trabajos: convierte instancias en datos JSON (salida) y valida datos entrantes para crear o actualizar instancias (entrada). Funciona como un formulario: campos con tipos, `validate_<campo>()` y `validate()` para reglas cruzadas.",
        },
        {
          type: "code",
          lang: "python",
          code: `from rest_framework import serializers
from .models import Articulo

class ArticuloSerializer(serializers.ModelSerializer):
    autor = serializers.StringRelatedField(read_only=True)
    num_comentarios = serializers.IntegerField(read_only=True)

    class Meta:
        model = Articulo
        fields = ["id", "titulo", "slug", "cuerpo", "estado", "autor", "num_comentarios", "publicado"]
        read_only_fields = ["slug", "publicado"]

    def validate_titulo(self, valor: str) -> str:
        if len(valor.strip()) < 5:
            raise serializers.ValidationError("El título debe tener al menos 5 caracteres.")
        return valor.strip()`,
          caption: "Igual que en ModelForm, lista los campos explícitamente para evitar mass assignment.",
        },
        {
          type: "p",
          text: "En la vista, el flujo de entrada siempre es el mismo: `serializer = ArticuloSerializer(data=request.data)`, luego `serializer.is_valid(raise_exception=True)`, que responde 400 con los errores por campo, y por último `serializer.save()`. Para salidas anidadas, como un artículo con sus etiquetas, puedes declarar un serializer dentro de otro; la escritura anidada, en cambio, requiere implementar `create` y `update` a mano, así que muchos equipos usan serializers distintos para leer y para escribir.",
        },
        { type: "h2", text: "ViewSets y routers" },
        {
          type: "code",
          lang: "python",
          code: `from django.db.models import Count
from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

class EsAutorOSoloLectura(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return request.method in permissions.SAFE_METHODS or obj.autor_id == request.user.id

class ArticuloViewSet(viewsets.ModelViewSet):
    serializer_class = ArticuloSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, EsAutorOSoloLectura]
    filterset_fields = ["estado"]
    search_fields = ["titulo"]
    ordering_fields = ["publicado"]

    def get_queryset(self):
        return (
            Articulo.objects.select_related("autor")
            .annotate(num_comentarios=Count("comentarios"))
            .order_by("-publicado")
        )

    def perform_create(self, serializer):
        serializer.save(autor=self.request.user)

    @action(detail=True, methods=["post"])
    def publicar(self, request, pk=None):
        articulo = self.get_object()   # aplica has_object_permission
        articulo.publicar()
        return Response(self.get_serializer(articulo).data)

# urls.py
from rest_framework.routers import DefaultRouter
router = DefaultRouter()
router.register("articulos", ArticuloViewSet, basename="articulo")
urlpatterns = router.urls`,
          caption: "Un ViewSet expone list, retrieve, create, update, partial_update y destroy, más acciones propias.",
        },
        {
          type: "p",
          text: "Fíjate en tres decisiones: `get_queryset` resuelve el N+1 con `select_related` y una anotación; `perform_create` asigna el autor desde el usuario autenticado, nunca desde el cuerpo de la petición; y el permiso por objeto se evalúa al llamar a `get_object()`. Si escribes una vista que obtiene objetos por su cuenta, debes llamar a `self.check_object_permissions(request, obj)` tú mismo.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`has_object_permission` **no se ejecuta en listados**: DRF solo la aplica a objetos individuales. Para que un usuario solo vea sus recursos en `list`, filtra en `get_queryset`. Confiar solo en permisos por objeto es una causa frecuente de fugas de datos (IDOR).",
        },
        { type: "h2", text: "Configuración global" },
        {
          type: "code",
          lang: "python",
          code: `REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.SessionAuthentication",
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": ["rest_framework.permissions.IsAuthenticated"],
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.CursorPagination",
    "PAGE_SIZE": 25,
    "DEFAULT_FILTER_BACKENDS": [
        "django_filters.rest_framework.DjangoFilterBackend",
        "rest_framework.filters.SearchFilter",
        "rest_framework.filters.OrderingFilter",
    ],
    "DEFAULT_THROTTLE_CLASSES": ["rest_framework.throttling.UserRateThrottle"],
    "DEFAULT_THROTTLE_RATES": {"user": "1000/hour"},
}`,
        },
        {
          type: "list",
          items: [
            "Pon `IsAuthenticated` como permiso por defecto y abre explícitamente lo público con `AllowAny`: denegar por defecto.",
            "`SessionAuthentication` exige CSRF en métodos no seguros; es ideal para un frontend en el mismo dominio. Para móviles o terceros usa tokens o JWT.",
            "`CursorPagination` es estable y eficiente en tablas grandes; `PageNumberPagination` es más simple pero hace `COUNT(*)` y sufre con offsets altos.",
            "`CursorPagination` requiere un campo de orden único y estable, por defecto `-created`; configura `ordering` según tu modelo.",
            "Documenta la API con OpenAPI usando `drf-spectacular`, y versiona con prefijos (`/api/v1/`) o cabeceras.",
          ],
        },
        {
          type: "p",
          text: "Si tu API es puramente JSON, sin admin ni plantillas, alternativas como **Django Ninja** (tipado con Pydantic) son populares. Aun así, DRF sigue siendo lo más común en ofertas de empleo y en proyectos existentes, así que dominarlo es una inversión segura.",
        },
        { type: "h2", text: "Errores comunes en APIs DRF" },
        {
          type: "list",
          items: [
            "Serializers con `SerializerMethodField` que consultan la base de datos por cada fila: es el N+1 disfrazado. Anota o precarga en `get_queryset`.",
            "Devolver todos los campos del usuario (incluido `email` o `is_staff`) en un serializer anidado pensado para mostrar solo el nombre.",
            "Olvidar el throttling en endpoints sensibles como login, registro o recuperación de contraseña; usa `ScopedRateThrottle` con límites más estrictos ahí.",
            "Cambiar la forma de una respuesta en una versión ya publicada: los clientes móviles antiguos pueden tardar meses en actualizarse.",
          ],
        },
      ],
      keyTakeaways: [
        "Los serializers validan entradas y representan salidas; lista sus campos explícitamente.",
        "Los ViewSets con routers generan endpoints CRUD; asigna datos sensibles en `perform_create`.",
        "`has_object_permission` no filtra listados: restringe siempre en `get_queryset`.",
        "Configura autenticación, permisos por defecto, paginación y throttling de forma global.",
      ],
    },

    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "django-testing",
      title: "Testing en Django: TestCase, cliente, factories y pytest",
      summary:
        "Escribe tests rápidos y confiables en Django: TestCase, el cliente de pruebas, factories, assertNumQueries, APIs con DRF y pytest-django.",
      skillId: "django",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Django facilita mucho los tests: crea una base de datos de prueba, envuelve cada test en una transacción que se revierte y trae un cliente HTTP simulado. El resultado son tests de integración rápidos que verifican vistas, ORM y plantillas juntos.",
        },
        { type: "h2", text: "Las clases de test" },
        {
          type: "list",
          items: [
            "`SimpleTestCase`: sin base de datos; para utilidades, formularios sin modelos y plantillas.",
            "`TestCase`: cada test corre en una transacción revertida al final. Es la opción por defecto y la más rápida.",
            "`TransactionTestCase`: vacía las tablas entre tests; necesaria si pruebas `on_commit` real o comportamiento transaccional. Más lenta.",
            "`LiveServerTestCase`: levanta un servidor real para tests de navegador con Playwright o Selenium.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `from django.test import TestCase
from django.urls import reverse
from cuentas.models import Usuario
from blog.models import Articulo

class DetalleArticuloTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        # Se ejecuta una sola vez por clase: mucho más rápido que setUp
        cls.autor = Usuario.objects.create_user("ana", email="ana@ejemplo.com", password="x-larga-123")
        cls.articulo = Articulo.objects.create(
            titulo="Hola Django", slug="hola-django", cuerpo="...", autor=cls.autor, estado="publicado"
        )

    def test_muestra_articulo_publicado(self):
        url = reverse("blog:detalle", kwargs={"pk": self.articulo.pk})
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, 200)
        self.assertContains(resp, "Hola Django")
        self.assertTemplateUsed(resp, "blog/detalle.html")

    def test_borrador_da_404(self):
        self.articulo.estado = "borrador"
        self.articulo.save()
        resp = self.client.get(reverse("blog:detalle", kwargs={"pk": self.articulo.pk}))
        self.assertEqual(resp.status_code, 404)

    def test_editar_exige_login(self):
        resp = self.client.post(reverse("blog:editar", kwargs={"pk": self.articulo.pk}), {"titulo": "X"})
        self.assertEqual(resp.status_code, 302)
        self.assertIn(reverse("login"), resp["Location"])`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`self.client.force_login(usuario)` evita pasar por el formulario de login y el hashing de contraseña, que es lento a propósito. Además, en settings de test configura `PASSWORD_HASHERS = [\"django.contrib.auth.hashers.MD5PasswordHasher\"]` para acelerar la creación de usuarios (solo en tests).",
        },
        { type: "h2", text: "Proteger el rendimiento con assertNumQueries" },
        {
          type: "code",
          lang: "python",
          code: `def test_lista_sin_n_mas_uno(self):
    for i in range(10):
        Articulo.objects.create(titulo=f"A{i}", slug=f"a{i}", cuerpo="", autor=self.autor, estado="publicado")
    self.client.force_login(self.autor)
    with self.assertNumQueries(4):   # sesión, usuario, COUNT de la paginación y listado con JOIN
        self.client.get(reverse("blog:lista"))`,
          caption: "Si alguien quita un `select_related`, este test falla antes de llegar a producción.",
        },
        {
          type: "p",
          text: "Los formularios y serializers merecen tests unitarios propios, sin pasar por HTTP: instancias el formulario con un diccionario de datos, llamas a `is_valid()` y verificas `form.errors`. Son tests de milisegundos que documentan cada regla de validación, incluidos los casos borde que nadie recuerda probar a mano, como fechas invertidas o campos con solo espacios.",
        },
        {
          type: "code",
          lang: "python",
          code: `from django.test import SimpleTestCase

class ReservaFormTests(SimpleTestCase):
    def test_fecha_fin_anterior_es_invalida(self):
        form = ReservaForm(data={"fecha_inicio": "2026-05-10", "fecha_fin": "2026-05-01",
                                 "personas": 2, "correo": "ana@ejemplo.com"})
        self.assertFalse(form.is_valid())
        self.assertIn("fecha_fin", form.errors)`,
        },
        { type: "h2", text: "Factories y pytest-django" },
        {
          type: "p",
          text: "Crear objetos a mano en cada test se vuelve ruidoso. **factory_boy** define fábricas con valores por defecto razonables, y solo especificas lo que importa en cada caso. Muchos equipos usan **pytest-django**, que permite tests como funciones simples, fixtures reutilizables y una salida de errores más clara.",
        },
        {
          type: "code",
          lang: "python",
          code: `# conftest.py / factories.py
import factory
import pytest
from rest_framework.test import APIClient

class UsuarioFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = "cuentas.Usuario"
    username = factory.Sequence(lambda n: f"user{n}")
    email = factory.LazyAttribute(lambda o: f"{o.username}@ejemplo.com")

@pytest.fixture
def api():
    return APIClient()

@pytest.mark.django_db
def test_no_puede_editar_articulo_ajeno(api):
    autor, intruso = UsuarioFactory(), UsuarioFactory()
    art = ArticuloFactory(autor=autor)
    api.force_authenticate(intruso)
    resp = api.patch(f"/api/v1/articulos/{art.pk}/", {"titulo": "hackeado"}, format="json")
    assert resp.status_code in (403, 404)
    art.refresh_from_db()
    assert art.titulo != "hackeado"`,
        },
        { type: "h2", text: "Qué testear y cómo organizarlo" },
        {
          type: "list",
          items: [
            "Prioriza reglas de negocio, permisos (quién **no** puede hacer algo) y validaciones de formularios y serializers.",
            "Simula servicios externos con `unittest.mock.patch` o `responses`; nunca llames a APIs reales en tests.",
            "Para `on_commit`, usa `self.captureOnCommitCallbacks(execute=True)` dentro de un `TestCase`.",
            "Ejecuta en CI `python manage.py check`, `makemigrations --check` y la suite con cobertura; paraleliza con `--parallel` o `pytest-xdist`.",
            "No testees Django en sí (que `CharField` guarde texto): testea tu código.",
          ],
        },
        {
          type: "p",
          text: "Una suite sana es rápida: si tarda más de unos minutos, los desarrolladores dejan de ejecutarla localmente. Revisa los tests más lentos con `pytest --durations=10`, evita dormir con `time.sleep` y congela el tiempo con `time-machine` o `freezegun` cuando pruebes lógica que depende de fechas.",
        },
        {
          type: "p",
          text: "Por último, prueba contra el mismo motor que usas en producción. SQLite en tests y PostgreSQL en producción esconden diferencias reales: orden de resultados, sensibilidad a mayúsculas, restricciones y tipos como `JSONField`. Con Docker o servicios de CI, levantar PostgreSQL para la suite cuesta segundos.",
        },
      ],
      keyTakeaways: [
        "`TestCase` revierte cada test en una transacción; `setUpTestData` crea datos una sola vez por clase.",
        "El cliente de pruebas y `force_login` permiten verificar vistas completas rápidamente.",
        "`assertNumQueries` protege contra regresiones de N+1.",
        "Factories y pytest-django reducen el ruido; prioriza permisos y reglas de negocio.",
      ],
    },
    {
      slug: "django-seguridad-y-despliegue",
      title: "Seguridad y despliegue de Django en producción",
      summary:
        "Protege tu app Django contra CSRF, XSS e inyección SQL, endurece settings con check --deploy y despliega con Gunicorn, estáticos y migraciones.",
      skillId: "django",
      level: "avanzado",
      minutes: 24,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Django es seguro por defecto en muchos frentes, pero esos defectos se pueden desactivar con una línea, y la configuración de producción no se ajusta sola. Esta lección es tu checklist antes de exponer una app a internet.",
        },
        { type: "h2", text: "Las protecciones integradas y cómo romperlas" },
        {
          type: "list",
          items: [
            "**CSRF**: `CsrfViewMiddleware` exige un token en POST, PUT, PATCH y DELETE. Se rompe con `@csrf_exempt` usado por comodidad o con vistas que cambian estado mediante GET.",
            "**XSS**: el autoescape de plantillas escapa todo. Se rompe con `|safe`, `mark_safe` y `format_html` mal usado con datos del usuario, o al insertar JSON en un `script` sin `json_script`.",
            "**Inyección SQL**: el ORM parametriza todas las consultas. Se rompe al usar `raw()`, `extra()` o `cursor.execute()` con f-strings.",
            "**Clickjacking**: `XFrameOptionsMiddleware` envía `X-Frame-Options: DENY` por defecto.",
            "**Contraseñas**: hashing con sal y algoritmos lentos; validadores de fortaleza configurables.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `from django.db import connection

# MAL: inyección SQL — el usuario controla el SQL
with connection.cursor() as c:
    c.execute(f"SELECT * FROM blog_articulo WHERE titulo = '{titulo}'")

# BIEN: parámetros separados, el driver los escapa
with connection.cursor() as c:
    c.execute("SELECT * FROM blog_articulo WHERE titulo = %s", [titulo])

# BIEN: raw() también acepta parámetros
Articulo.objects.raw("SELECT * FROM blog_articulo WHERE autor_id = %s", [autor_id])`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca despliegues con `DEBUG = True`. La página de error de depuración muestra settings, variables locales, consultas SQL y rutas del servidor a cualquiera que provoque un error. Es una de las fugas de información más comunes en apps Django expuestas.",
        },
        { type: "h2", text: "Checklist de settings de producción" },
        {
          type: "code",
          lang: "python",
          code: `# config/settings/prod.py
from .base import *  # noqa
import os

DEBUG = False
SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
ALLOWED_HOSTS = ["tienda.ejemplo.com"]
CSRF_TRUSTED_ORIGINS = ["https://tienda.ejemplo.com"]

SECURE_SSL_REDIRECT = True
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")  # solo detrás de un proxy confiable
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_REFERRER_POLICY = "strict-origin-when-cross-origin"

DATABASES["default"]["CONN_MAX_AGE"] = 60
STORAGES = {
    "default": {"BACKEND": "storages.backends.s3.S3Storage"},
    "staticfiles": {"BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage"},
}`,
          caption: "Ejecuta `python manage.py check --deploy` con estos settings: avisa de lo que falte.",
        },
        {
          type: "p",
          text: "`SECURE_PROXY_SSL_HEADER` merece atención especial: le dice a Django que confíe en la cabecera `X-Forwarded-Proto`. Configúralo solo si tu proxy la sobrescribe siempre; si no, un cliente podría enviarla falsificada y hacer creer a Django que la conexión es segura.",
        },
        {
          type: "p",
          text: "Empieza HSTS con un valor bajo (por ejemplo una hora) y súbelo cuando confirmes que todo funciona con HTTPS: los navegadores recordarán la política y no podrás volver atrás fácilmente. `ALLOWED_HOSTS` nunca debe ser `[\"*\"]`: protege contra ataques de cabecera `Host` usados, por ejemplo, para envenenar enlaces de recuperación de contraseña. Para una política de contenido (CSP), Django 6.0 trae soporte integrado; en 5.x usa `django-csp`.",
        },
        { type: "h2", text: "Arquitectura de despliegue típica" },
        {
          type: "list",
          ordered: true,
          items: [
            "Un proxy inverso o balanceador (Nginx, Caddy, el de tu nube) termina TLS y reenvía a la app.",
            "Gunicorn (WSGI) o Uvicorn/Gunicorn con workers ASGI ejecuta Django; una regla inicial es `2 × núcleos + 1` workers síncronos.",
            "Archivos estáticos: `collectstatic` en el build y WhiteNoise o un CDN para servirlos. Los archivos subidos por usuarios van a almacenamiento de objetos (S3, GCS).",
            "Migraciones como paso separado del despliegue, antes de arrancar la versión nueva, y compatibles con la versión anterior.",
            "Workers de tareas (Celery, Dramatiq) y Redis como procesos separados.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `python manage.py check --deploy --fail-level WARNING
python manage.py collectstatic --noinput
python manage.py migrate --noinput
gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 5 --timeout 30 --access-logfile -`,
        },
        { type: "h2", text: "Observabilidad y mantenimiento" },
        {
          type: "list",
          items: [
            "Configura `LOGGING` para emitir logs estructurados (JSON) a stdout e incluye un ID de petición.",
            "Integra un servicio de errores como Sentry y métricas o trazas con OpenTelemetry.",
            "Expón un endpoint de salud barato que no requiera sesión y compruebe la base de datos.",
            "Mantén dependencias al día con Dependabot o Renovate y audita con `pip-audit`; suscríbete a los anuncios de seguridad de Django.",
            "Haz copias de seguridad de la base de datos y prueba restaurarlas: una copia nunca restaurada no es una copia.",
          ],
        },
      ],
      keyTakeaways: [
        "CSRF, autoescape y el ORM parametrizado te protegen hasta que los desactivas con `csrf_exempt`, `|safe` o SQL formateado.",
        "En producción: `DEBUG = False`, `SECRET_KEY` por entorno, `ALLOWED_HOSTS` explícito, cookies seguras, HTTPS y HSTS.",
        "Ejecuta `check --deploy` en CI y separa migraciones, estáticos y servidor de aplicación.",
        "Logs estructurados, monitoreo de errores y copias de seguridad probadas son parte del despliegue.",
      ],
    },
  ],
};

export default track;
