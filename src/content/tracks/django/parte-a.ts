import type { Lesson } from "../../types";

/** Django (formato guiado): lecciones 1–8. Ver docs/curriculum/django.md */
const lessons: Lesson[] = [
  {
    slug: "django-que-es-django",
    title: "Qué es Django y tu primer proyecto",
    summary: "Entiende qué problema resuelve Django, por qué se dice que trae «baterías incluidas» y levanta tu primer proyecto en minutos.",
    skillId: "django",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué resuelve Django frente a escribir todo a mano y levantar un proyecto nuevo en tu computadora.",
    blocks: [
      {
        type: "p",
        text: "Quieres hacer la web de una librería de barrio: un catálogo de libros, un buscador, usuarios que inician sesión y un panel para que el dueño cargue los precios. Con Python puro tendrías que leer cada pedido del navegador, armar el HTML a mano, escribir el SQL, guardar contraseñas de forma segura y construir el panel desde cero.",
      },
      {
        type: "p",
        text: "Todo eso es trabajo repetido: cada web con usuarios y datos necesita lo mismo. Hacerlo a mano lleva semanas y es fácil dejar agujeros de seguridad, como guardar contraseñas sin protección.",
      },
      {
        type: "term",
        term: "Framework web",
        definition: "un conjunto de herramientas ya armadas que resuelve las partes repetitivas de una aplicación web, para que tú escribas solo lo propio de tu proyecto.",
      },
      { type: "h2", text: "Django: baterías incluidas" },
      {
        type: "p",
        text: "**Django** es el framework web más usado de Python. Su lema es «baterías incluidas»: trae de fábrica casi todo lo que una app web necesita. Lo usan desde startups hasta sitios con millones de visitas, y en un equipo todos saben dónde vive cada cosa porque Django lo decide por ti.",
      },
      {
        type: "list",
        items: [
          "Una forma de hablar con la base de datos usando clases de Python en lugar de SQL.",
          "Plantillas para generar HTML con datos.",
          "Formularios que validan lo que escribe el usuario.",
          "Usuarios, contraseñas, sesiones y permisos.",
          "Un panel de administración generado automáticamente.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en mudarte a un departamento amueblado frente a uno vacío. En el vacío eliges cada mueble, pero tardas semanas en poder dormir ahí. El amueblado ya trae cama, cocina y heladera: te instalas el primer día y cambias solo lo que no te gusta. Django es el departamento amueblado; otros frameworks como Flask se parecen más al vacío.",
      },
      {
        type: "check",
        question: "Tu equipo tiene que hacer en un mes una app interna con usuarios, permisos, formularios y un panel para cargar datos. ¿Por qué Django encaja bien?",
        options: [
          "Porque es el único framework de Python que puede conectarse a una base de datos, y esta app necesita guardar datos.",
          "Porque ya trae usuarios, formularios y panel de administración, y el equipo solo escribe lo propio de la app.",
          "Porque con Django no hace falta saber Python: el panel y los formularios se arman desde una interfaz visual sin código.",
        ],
        answer: 1,
        explanation: "Cualquier framework puede conectarse a una base de datos. La ventaja de Django es que trae resueltas las piezas que este proyecto necesita, así que el mes se gasta en la lógica del negocio y no en reinventarlas.",
      },
      { type: "h2", text: "Tu primer proyecto" },
      {
        type: "p",
        text: "Django es una librería de Python, así que se instala con `pip` dentro de un entorno virtual. En una carpeta nueva ejecuta estos comandos (en Windows, el entorno se activa con `.venv\\Scripts\\activate`):",
      },
      {
        type: "code",
        lang: "bash",
        code: `python -m venv .venv            # crea un entorno aislado para el proyecto
source .venv/bin/activate        # lo activa
pip install django               # instala la versión estable actual
django-admin startproject config .   # crea el proyecto en esta carpeta
python manage.py runserver       # arranca el servidor de desarrollo`,
        caption: "Cinco comandos: entorno, instalación, proyecto y servidor.",
      },
      {
        type: "p",
        text: "`startproject config .` crea un proyecto llamado `config` en la carpeta actual (eso indica el punto final). Llamarlo `config` es una costumbre muy extendida: deja claro que esa carpeta guarda la configuración. `runserver` arranca un servidor de prueba en `http://127.0.0.1:8000`; si lo abres, verás la página de bienvenida de Django.",
      },
      {
        type: "diagram",
        caption: "Lo que crea startproject: manage.py para dar órdenes y la carpeta config con la configuración global.",
        layout: "nested",
        root: {
          label: "Tu carpeta",
          children: [
            { label: "manage.py", sub: "das órdenes a tu proyecto", highlight: true },
            {
              label: "config/",
              sub: "configuración global",
              children: [
                { label: "settings.py", sub: "ajustes del proyecto", highlight: true },
                { label: "urls.py", sub: "las direcciones del sitio" },
                { label: "wsgi.py / asgi.py", sub: "entrada para el servidor real" },
              ],
            },
          ],
        },
      },
      {
        type: "term",
        term: "manage.py",
        definition: "el archivo con el que le das órdenes a tu proyecto: arrancar el servidor, crear tablas, abrir una consola o correr tests.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`runserver` es solo para tu computadora: es lento y no está pensado para recibir tráfico real ni ataques. Al final de la ruta vas a ver cómo se sirve Django en producción.",
      },
      {
        type: "try",
        prompt: "Con el servidor corriendo, abre `http://127.0.0.1:8000/hola/` en el navegador. ¿Qué ves y por qué?",
        answer: "Una página amarilla que dice «Page not found (404)» y lista las direcciones que Django conoce. Todavía no le dijiste a Django qué hacer con `/hola/`. Esa página detallada aparece porque estás en modo desarrollo (`DEBUG = True`); en producción nunca debe mostrarse.",
      },
      {
        type: "p",
        text: "Sobre versiones: a fines de 2026 la versión estable es Django 6.1, que pide Python 3.12 o superior. Django 5.2 es la versión de soporte extendido (LTS), elegida por muchas empresas. Lo que aprendas en esta ruta sirve para ambas.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Ya funciona con `runserver`, dejémoslo así en el servidor de la empresa». ¿Qué le respondes?",
        options: [
          "Que está bien, porque `runserver` es el servidor oficial de Django y ya viene preparado para cualquier cantidad de usuarios.",
          "Que `runserver` es solo para desarrollo; en producción se usa un servidor preparado para tráfico real.",
          "Que hay que reinstalar Django en modo producción con otro comando de `pip`, y recién después `runserver` sirve para tráfico real.",
        ],
        answer: 1,
        explanation: "`runserver` está pensado para tu computadora: recarga el código al guardar y muestra errores detallados. Para usuarios reales se usa un servidor como Gunicorn, que verás en la última lección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes un proyecto vacío. En la próxima lección vas a crear tu primera **app** dentro de él, escribir una vista que responde y seguir el camino completo de un pedido, desde el navegador hasta tu código y de vuelta.",
      },
    ],
    keyTakeaways: [
      "Django es un framework web de Python con «baterías incluidas»: base de datos, plantillas, formularios, usuarios y panel de administración.",
      "Se instala con `pip` en un entorno virtual y `startproject` crea la configuración global.",
      "`manage.py` es tu forma de dar órdenes al proyecto.",
      "`runserver` es solo para desarrollo, nunca para usuarios reales.",
    ],
  },
  {
    slug: "django-apps-y-primera-vista",
    title: "Apps, vistas y el recorrido de una petición",
    summary: "Crea tu primera app de Django, escribe una vista, conéctala a una URL y sigue el camino de una petición desde el navegador hasta tu código.",
    skillId: "django",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear una app, escribir tu primera vista, conectarla a una URL y describir el camino de una petición.",
    blocks: [
      {
        type: "p",
        text: "Tu librería va a tener un catálogo de libros, pedidos y cuentas de usuario. Si pones todo en un mismo archivo, en unos meses nadie va a encontrar nada. Django te propone dividir el proyecto en piezas con una responsabilidad clara cada una.",
      },
      {
        type: "term",
        term: "App",
        definition: "una carpeta de Python dentro del proyecto que agrupa todo lo de una parte del negocio: sus datos, sus páginas y sus tests. Por ejemplo, `catalogo` o `pedidos`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un supermercado. El proyecto es el edificio con sus reglas generales: horario, cajas, seguridad. Cada app es una sección: verdulería, carnicería, panadería. Cada sección tiene sus productos y su personal, pero todas comparten el mismo edificio.",
      },
      { type: "h2", text: "Crear una app y registrarla" },
      {
        type: "p",
        text: "Ejecuta `python manage.py startapp catalogo`. Django crea la carpeta `catalogo/` con archivos como `models.py` (los datos), `views.py` (lo que responde a cada pedido), `admin.py` y `tests.py`. Después, abre `config/settings.py` y agrega `\"catalogo\"` a la lista `INSTALLED_APPS`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: crear la app y olvidarse de `INSTALLED_APPS`. Mientras no la registres, Django no crea sus tablas ni encuentra sus plantillas, y los errores que aparecen no dicen claramente por qué.",
      },
      {
        type: "p",
        text: "Divide por partes del negocio, no por tipo de archivo. Una app `pedidos` con sus datos, vistas y tests se mantiene mucho mejor que apps llamadas `modelos` o `utilidades`.",
      },
      { type: "h2", text: "Tu primera vista" },
      {
        type: "term",
        term: "Vista",
        definition: "una función de Python que recibe el pedido del navegador y devuelve la respuesta: una página, un JSON o una redirección.",
      },
      {
        type: "code",
        lang: "python",
        code: `# catalogo/views.py
from django.http import HttpResponse
def bienvenida(request):
    nombre = request.GET.get("nombre", "lector")   # lee ?nombre= de la URL
    return HttpResponse(f"Hola, {nombre}. Bienvenido a la librería.")

# config/urls.py
from django.contrib import admin
from django.urls import path
from catalogo import views
urlpatterns = [
    path("admin/", admin.site.urls),
    path("hola/", views.bienvenida, name="bienvenida"),
]`,
        caption: "Una vista y la línea que la conecta a la dirección /hola/.",
      },
      {
        type: "p",
        text: "La vista recibe `request`, un objeto con todo lo que mandó el navegador: la dirección, el método y los datos. `request.GET.get(\"nombre\", \"lector\")` lee el parámetro `?nombre=` de la URL, con un valor por defecto. La vista siempre devuelve una respuesta; acá, un `HttpResponse` con texto.",
      },
      {
        type: "p",
        text: "En `config/urls.py`, la lista `urlpatterns` dice qué vista atiende cada dirección. `path(\"hola/\", views.bienvenida, name=\"bienvenida\")` significa: cuando pidan `/hola/`, ejecuta `bienvenida`. El `name` sirve para referirse a esa dirección desde otras partes del código; lo vas a usar en la próxima lección.",
      },
      {
        type: "check",
        question: "Abres `http://127.0.0.1:8000/hola/?nombre=Lucía`. ¿Qué responde la vista?",
        options: [
          "«Hola, lector. Bienvenido a la librería.», porque el valor por defecto siempre gana.",
          "«Hola, Lucía. Bienvenido a la librería.»",
          "Un error 404, porque `?nombre=Lucía` no está en `urlpatterns`.",
        ],
        answer: 1,
        explanation: "Lo que va después de `?` no forma parte de la ruta que compara `urlpatterns`: se lee aparte con `request.GET`. Como el parámetro viene, se usa «Lucía»; el valor por defecto solo aparece si falta.",
      },
      { type: "h2", text: "El recorrido de una petición" },
      {
        type: "p",
        text: "Cada vez que alguien abre una página de tu sitio, el pedido sigue siempre el mismo camino. Conocerlo te ayuda a saber dónde buscar cuando algo falla.",
      },
      {
        type: "diagram",
        caption: "El camino de ida y vuelta: Django arma el request, busca la URL, ejecuta tu vista y devuelve la respuesta.",
        layout: "flow",
        nodes: [
          { label: "Navegador", sub: "pide /hola/" },
          { label: "Servidor", sub: "runserver o Gunicorn" },
          { label: "Middleware", sub: "capas comunes a todo" },
          { label: "urls.py", sub: "elige la vista" },
          { label: "Tu vista", sub: "arma la respuesta", highlight: true },
        ],
      },
      {
        type: "p",
        text: "El servidor recibe el pedido y se lo pasa a Django, que crea el objeto `request`. Antes de llegar a tu vista pasa por el **middleware**, unas capas que se aplican a todas las páginas, como las sesiones o la seguridad. Después, `urls.py` elige la vista. La respuesta vuelve por el mismo camino hasta el navegador.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Django organiza el código en **modelos** (los datos), **plantillas** (el HTML) y **vistas** (la lógica que une ambos). Por eso a veces leerás que sigue el patrón MTV: Model, Template, View.",
      },
      {
        type: "try",
        prompt: "Agrega a tu proyecto una vista `contacto` que responda «Escríbenos a hola@libreria.com» en la dirección `/contacto/`. ¿Qué dos archivos tienes que tocar?",
        answer: "`catalogo/views.py`, donde defines `def contacto(request): return HttpResponse(\"Escríbenos a hola@libreria.com\")`, y `config/urls.py`, donde agregas `path(\"contacto/\", views.contacto, name=\"contacto\")` a `urlpatterns`.",
      },
      {
        type: "check",
        question: "Creaste la app `pedidos`, escribiste sus vistas y conectaste las URLs, pero al crear sus tablas Django dice que no hay cambios. ¿Qué es lo primero que revisas?",
        options: [
          "Que el servidor esté corriendo con `runserver`.",
          "Que `pedidos` esté en `INSTALLED_APPS`.",
          "Que la vista devuelva un `HttpResponse`.",
        ],
        answer: 1,
        explanation: "Django solo mira los datos de las apps registradas en `INSTALLED_APPS`. Si falta ahí, para Django la app no existe, aunque sus vistas respondan porque las importaste a mano.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu vista responde siempre lo mismo. Las páginas reales dependen de la dirección: `/libros/42/` muestra un libro y `/libros/43/`, otro. En la próxima lección vas a capturar datos de la URL y a generar enlaces sin escribirlos a mano.",
      },
    ],
    keyTakeaways: [
      "Un proyecto se divide en apps, una por parte del negocio, registradas en `INSTALLED_APPS`.",
      "Una vista es una función que recibe `request` y devuelve una respuesta.",
      "`urlpatterns` conecta cada dirección con su vista; lo que va después de `?` se lee con `request.GET`.",
      "Cada petición pasa por el servidor, el middleware, las URLs y tu vista, y vuelve por el mismo camino.",
    ],
  },
  {
    slug: "django-urls-con-parametros",
    title: "URLs con parámetros, nombres y reverse",
    summary: "Captura datos de la URL con converters como int y slug, entiende por qué el orden de los patrones importa y genera enlaces por nombre.",
    skillId: "django",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "capturar datos de la URL con converters, predecir qué patrón atiende cada ruta y generar enlaces por nombre.",
    blocks: [
      {
        type: "p",
        text: "Tu librería tiene 3.000 libros y cada uno necesita su página. No vas a escribir 3.000 rutas: quieres una sola regla que diga «`/libros/` seguido de un número muestra ese libro». Y cuando cambies la dirección, no quieres revisar a mano cada enlace del sitio.",
      },
      { type: "h2", text: "Capturar partes de la URL" },
      {
        type: "term",
        term: "Converter",
        definition: "la parte entre `< >` de un patrón de URL: captura un trozo de la dirección, comprueba que tenga el formato esperado y lo convierte al tipo correcto.",
      },
      {
        type: "code",
        lang: "python",
        code: `# catalogo/urls.py
from django.urls import path
from . import views

app_name = "catalogo"   # agrupa los nombres: "catalogo:detalle"

urlpatterns = [
    path("", views.lista, name="lista"),
    path("libros/<int:pk>/", views.detalle, name="detalle"),
    path("autores/<slug:slug>/", views.autor, name="autor"),
]

# en la vista, el valor llega como argumento ya convertido:
# def detalle(request, pk): ...   -> pk es un int, no un texto`,
        caption: "Un archivo de URLs propio de la app, con dos rutas que capturan datos.",
      },
      {
        type: "p",
        text: "`<int:pk>` acepta solo dígitos y entrega a la vista un número entero llamado `pk`. Si alguien pide `/libros/abc/`, ese patrón no coincide. Para que estas rutas funcionen, el proyecto las incluye con `path(\"catalogo/\", include(\"catalogo.urls\"))` en `config/urls.py`: todo lo que empiece con `catalogo/` se busca en el archivo de la app.",
      },
      {
        type: "compare",
        caption: "Los converters que vienen con Django",
        columns: ["Acepta", "Ejemplo que coincide"],
        rows: [
          { label: "`str` (por defecto)", values: ["cualquier texto sin `/`", "`hola-mundo`"] },
          { label: "`int`", values: ["solo dígitos; llega como entero", "`42` (y `007` llega como 7)"] },
          { label: "`slug`", values: ["letras, números, `-` y `_`", "`gabriel-garcia-marquez`"] },
          { label: "`uuid`", values: ["un identificador UUID en minúsculas", "`3f2a…-…`"] },
          { label: "`path`", values: ["cualquier texto, incluso con `/`", "`docs/2026/informe.pdf`"] },
        ],
      },
      {
        type: "term",
        term: "Slug",
        definition: "una versión de un texto apta para URLs: minúsculas, sin acentos ni espacios, con guiones. «Cien años de soledad» se vuelve `cien-anos-de-soledad`.",
      },
      {
        type: "check",
        question: "Con las rutas del ejemplo, alguien pide `/catalogo/libros/12a/`. ¿Qué pasa?",
        options: [
          "La vista `detalle` recibe `pk = 12`, porque el converter `int` toma los dígitos del principio e ignora la «a».",
          "El patrón `libros/<int:pk>/` no coincide, Django prueba los siguientes y, si ninguno coincide, responde 404.",
          "Django lanza un error 500, porque el converter `int` intenta convertir «12a» a número y la conversión falla dentro de la vista.",
        ],
        answer: 1,
        explanation: "Un converter no «arregla» la entrada: si el trozo no tiene el formato, el patrón simplemente no coincide. Django sigue con los demás patrones y, si ninguno sirve, responde 404. Tu vista nunca recibe un `pk` inválido.",
      },
      { type: "h2", text: "El primero que coincide gana" },
      {
        type: "p",
        text: "Django recorre `urlpatterns` de arriba abajo y usa **el primer patrón que coincide completo**. Por eso el orden importa. Si pones `path(\"<str:pagina>/\", ...)` antes de `path(\"contacto/\", ...)`, la ruta genérica se traga `/contacto/` y la página de contacto nunca se muestra.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la fila de ventanillas de un banco donde cada una tiene un cartel. Recorres de izquierda a derecha y te quedas en la primera cuyo cartel describe tu trámite. Si la primera ventanilla dice «cualquier trámite», nadie llega nunca a la ventanilla de «préstamos».",
      },
      {
        type: "try",
        prompt: "Tienes, en este orden: `path(\"<str:seccion>/\", ...)`, `path(\"ayuda/\", ...)` y `path(\"libros/<int:pk>/\", ...)`. ¿Qué patrón atiende `/ayuda/`? ¿Y `/libros/5/`? ¿Cómo lo arreglas?",
        answer: "`/ayuda/` lo atiende el primero (`<str:seccion>` acepta «ayuda»), así que la vista de ayuda nunca se ejecuta. `/libros/5/` lo atiende el tercero, porque `str` no acepta la barra del medio. Se arregla poniendo las rutas fijas como `ayuda/` antes de la genérica.",
      },
      { type: "h2", text: "Enlaces por nombre, nunca a mano" },
      {
        type: "p",
        text: "Si escribes `href=\"/catalogo/libros/42/\"` en veinte lugares y mañana el prefijo cambia a `/tienda/`, tienes veinte enlaces rotos. Por eso cada ruta tiene un `name`. En Python usas `reverse()` y en las plantillas la etiqueta `{% url %}`: Django arma la dirección a partir del nombre y los parámetros.",
      },
      {
        type: "code",
        lang: "python",
        code: `from django.shortcuts import redirect
from django.urls import reverse

reverse("catalogo:detalle", kwargs={"pk": 42})   # "/catalogo/libros/42/"
redirect("catalogo:lista")                       # respuesta que redirige a la lista

# en una plantilla:
# <a href="{% url 'catalogo:detalle' pk=libro.pk %}">{{ libro.titulo }}</a>`,
        caption: "El nombre de la ruta es estable; la dirección puede cambiar sin romper enlaces.",
      },
      {
        type: "check",
        question: "Tu equipo decide mover el catálogo de `/catalogo/` a `/tienda/`. ¿Qué tienes que cambiar si todos los enlaces usan `reverse` y `{% url %}`?",
        options: [
          "Todos los enlaces del sitio, uno por uno, porque `reverse` guarda la dirección completa al momento de crear el enlace.",
          "Solo el prefijo en `config/urls.py`: los enlaces se generan con la dirección nueva.",
          "Nada: Django detecta el cambio de prefijo y redirige solo las direcciones viejas a las nuevas.",
        ],
        answer: 1,
        explanation: "Como los enlaces se calculan a partir del nombre, basta con cambiar el `path(\"catalogo/\", include(...))`. Ojo: Django no redirige las direcciones viejas; si otros sitios las enlazan, tendrías que agregar esa redirección tú.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué vista atiende cada dirección. Pero responder con un texto plano no alcanza: quieres páginas HTML con el título del libro, su precio y un diseño común. Para eso están las plantillas.",
      },
    ],
    keyTakeaways: [
      "Los converters (`int`, `slug`, `str`, `uuid`, `path`) capturan trozos de la URL, los validan y los convierten.",
      "Si un converter no acepta el trozo, ese patrón no coincide y Django prueba el siguiente.",
      "Gana el primer patrón que coincide: pon las rutas fijas antes que las genéricas.",
      "Genera enlaces con `reverse()` y `{% url %}` a partir del nombre de la ruta.",
    ],
    practice: ["django-urlconf-converters"],
  },
  {
    slug: "django-plantillas",
    title: "Plantillas: HTML con datos",
    summary: "Genera páginas HTML con datos usando plantillas de Django: variables, etiquetas, filtros, herencia de un layout común y autoescape.",
    skillId: "django",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "renderizar una plantilla con datos, reutilizar un layout con herencia y explicar por qué el autoescape te protege.",
    blocks: [
      {
        type: "p",
        text: "La página de un libro necesita su título, el autor, el precio y, alrededor, el menú y el pie que comparten todas las páginas. Armar ese HTML con texto concatenado dentro de la vista es ilegible y peligroso. Mejor tener un archivo HTML con huecos que Django completa.",
      },
      {
        type: "term",
        term: "Plantilla",
        definition: "un archivo HTML con huecos marcados, como `{{ libro.titulo }}`, que Django rellena con datos antes de enviarlo al navegador.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario de constancia impreso: el texto fijo ya está y quedan espacios en blanco para el nombre y la fecha. La vista junta los datos; la plantilla es la hoja con los espacios.",
      },
      { type: "h2", text: "Renderizar una plantilla" },
      {
        type: "code",
        lang: "python",
        code: `# catalogo/views.py
from django.shortcuts import render

def detalle(request, pk):
    libro = {"titulo": "Rayuela", "autor": "Julio Cortázar", "precio": 18500}
    return render(request, "catalogo/detalle.html", {"libro": libro})`,
        caption: "render junta la plantilla con un diccionario de datos llamado contexto.",
      },
      {
        type: "p",
        text: "`render` busca el archivo `catalogo/detalle.html` y lo completa con el diccionario, llamado **contexto**. Por convención la plantilla va en `catalogo/templates/catalogo/detalle.html`: repetir el nombre de la app en la carpeta evita choques entre apps con plantillas del mismo nombre. En la lección de modelos, `libro` va a venir de la base de datos.",
      },
      {
        type: "code",
        lang: "html",
        code: `{# catalogo/templates/catalogo/detalle.html #}
<h1>{{ libro.titulo }}</h1>
<p>de {{ libro.autor|upper }}</p>
{% if libro.precio > 20000 %}
  <p>Envío gratis</p>
{% endif %}
<p>Precio: $ {{ libro.precio }}</p>`,
        caption: "Variables con {{ }}, etiquetas con {% %} y filtros con la barra |.",
      },
      {
        type: "list",
        items: [
          "`{{ variable }}` muestra un valor; con punto accedes a claves y atributos: `libro.titulo`.",
          "`{% etiqueta %}` controla la lógica: `if`, `for`, `url`, `block`…",
          "Un filtro transforma un valor con `|`: `upper`, `date:\"d/m/Y\"`, `truncatewords:30`, `default:\"—\"`.",
        ],
      },
      {
        type: "check",
        question: "En la vista pasaste `{\"libros\": lista_de_libros}`. ¿Qué escribes en la plantilla para mostrar el título de cada uno?",
        options: [
          "`{{ for libro in libros }} {{ libro.titulo }} {{ endfor }}`",
          "`{% for libro in libros %} {{ libro.titulo }} {% endfor %}`",
          "`{% libros.titulo %}`",
        ],
        answer: 1,
        explanation: "La lógica (como el `for`) va con `{% %}` y lo que se muestra va con `{{ }}`. La etiqueta `for` se cierra con `{% endfor %}`. Además admite `{% empty %}` para mostrar algo si la lista está vacía.",
      },
      { type: "h2", text: "Un layout común con herencia" },
      {
        type: "p",
        text: "Todas tus páginas comparten la cabecera y el menú. En vez de copiarlos, creas una plantilla base con **bloques**: huecos con nombre que cada página hija rellena. La hija empieza con `{% extends %}` y solo define lo que cambia.",
      },
      {
        type: "code",
        lang: "html",
        code: `{# templates/base.html #}
<html lang="es">
<body>
  <nav>Librería del Barrio</nav>
  <main>{% block contenido %}{% endblock %}</main>
</body>
</html>

{# catalogo/templates/catalogo/detalle.html #}
{% extends "base.html" %}
{% block contenido %}
  <h1>{{ libro.titulo }}</h1>
{% endblock %}`,
        caption: "La hija hereda todo el HTML de base.html y reemplaza solo el bloque contenido.",
      },
      {
        type: "diagram",
        caption: "base.html pone el marco; cada página rellena sus bloques.",
        layout: "nested",
        root: {
          label: "base.html",
          sub: "menú, estilos, pie",
          children: [
            { label: "block contenido", sub: "lo rellena cada página", highlight: true },
            { label: "block titulo", sub: "opcional, con valor por defecto" },
          ],
        },
      },
      {
        type: "p",
        text: "Para que Django encuentre `templates/base.html` en la raíz del proyecto, agrega `BASE_DIR / \"templates\"` a la lista `\"DIRS\"` de la configuración `TEMPLATES` en `settings.py`. `{% extends %}` tiene que ser la primera etiqueta de la plantilla hija.",
      },
      { type: "h2", text: "El autoescape te protege" },
      {
        type: "p",
        text: "Imagina que un usuario deja una reseña con el texto `<script>robarCookies()</script>`. Si tu página lo mostrara tal cual, el navegador de cada visitante ejecutaría ese código. Django lo evita solo: al mostrar `{{ resena.texto }}` convierte `<` y `>` en símbolos inofensivos y el visitante ve el texto, no lo ejecuta.",
      },
      {
        type: "term",
        term: "XSS",
        definition: "un ataque en el que alguien logra que tu página muestre código JavaScript suyo, que se ejecuta en el navegador de otros usuarios.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El filtro `|safe` y la función `mark_safe` apagan esa protección. Úsalos solo con HTML que generaste tú, nunca con algo que escribió un usuario. Es una de las formas más comunes de abrir un XSS en Django.",
      },
      {
        type: "check",
        question: "Un compañero quiere que las reseñas permitan negritas y escribe `{{ resena.texto|safe }}`. ¿Qué problema crea?",
        options: [
          "Ninguno: `safe` revisa que el HTML sea seguro, quita las etiquetas peligrosas y recién después lo muestra.",
          "Cualquier usuario podría meter un `<script>` en su reseña y se ejecutaría en el navegador de quien la lea.",
          "Las reseñas perderían las negritas, porque `safe` borra todas las etiquetas HTML y muestra solo el texto plano que escribió el usuario.",
        ],
        answer: 1,
        explanation: "`safe` no revisa nada: le dice a Django «confía en este texto». Con datos de usuarios eso abre un XSS. Si necesitas permitir algo de formato, limpia el HTML con una librería como `nh3` antes de marcarlo como seguro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora el libro era un diccionario escrito en la vista. En el próximo módulo vas a guardar los libros en una base de datos de verdad, definiéndolos como clases de Python con los **modelos**.",
      },
    ],
    keyTakeaways: [
      "`render` junta una plantilla con un contexto y devuelve la página HTML.",
      "`{{ }}` muestra valores, `{% %}` controla la lógica y `|` aplica filtros.",
      "La herencia con `extends` y `block` evita copiar el layout en cada página.",
      "El autoescape bloquea el XSS; `|safe` con datos de usuarios lo vuelve a abrir.",
    ],
  },
  {
    slug: "django-modelos",
    title: "Modelos: tus tablas como clases",
    summary: "Define tus datos como clases de Python: campos, opciones, null frente a blank y la clave primaria que Django agrega sola.",
    skillId: "django",
    level: "principiante",
    minutes: 8,
    module: "Tus datos con el ORM",
    objective: "definir un modelo con los campos adecuados y decidir entre `null` y `blank`.",
    blocks: [
      {
        type: "p",
        text: "Los libros de tu librería tienen que guardarse en algún lado: si reinicias el servidor, no pueden desaparecer. Eso es trabajo de una base de datos. Pero escribir SQL a mano para cada operación es lento, y cambiar de motor de base de datos te obligaría a reescribirlo.",
      },
      {
        type: "term",
        term: "ORM",
        definition: "una capa que traduce entre clases de Python y tablas de una base de datos: tú trabajas con objetos y el ORM escribe el SQL por ti.",
      },
      {
        type: "term",
        term: "Modelo",
        definition: "una clase de Python que describe una tabla: cada atributo es una columna y cada objeto de la clase es una fila.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una planilla de cálculo. El modelo es la fila de títulos que define las columnas y qué se puede escribir en cada una («Título: texto», «Precio: número»). Cada libro guardado es una fila de la planilla.",
      },
      { type: "h2", text: "Tu primer modelo" },
      {
        type: "code",
        lang: "python",
        code: `# catalogo/models.py
from django.db import models
class Libro(models.Model):
    class Formato(models.TextChoices):
        PAPEL = "papel", "Papel"
        DIGITAL = "digital", "Digital"
    titulo = models.CharField(max_length=200)
    sinopsis = models.TextField(blank=True)
    precio = models.DecimalField(max_digits=10, decimal_places=2)
    formato = models.CharField(max_length=10, choices=Formato.choices, default=Formato.PAPEL)
    publicado = models.DateField(null=True, blank=True)
    creado = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titulo`,
        caption: "Una clase, seis columnas y una forma legible de mostrar cada libro.",
      },
      {
        type: "list",
        items: [
          "`CharField` guarda textos cortos y exige `max_length`; `TextField`, textos largos.",
          "`DecimalField` es para dinero: a diferencia de `FloatField`, no redondea centavos.",
          "`TextChoices` limita los valores posibles y les da un nombre legible para formularios y el admin.",
          "`auto_now_add=True` guarda la fecha de creación sola; `auto_now=True` la actualiza en cada guardado.",
        ],
      },
      {
        type: "p",
        text: "No declaraste un `id`: Django agrega solo una clave primaria numérica que se incrementa. Desde Django 6.0 es un `BigAutoField` por defecto, con espacio para miles de millones de filas. Y `__str__` define cómo se ve un libro en el admin, en la consola y en los mensajes de error: devuelve algo legible.",
      },
      {
        type: "check",
        question: "Vas a guardar el precio de cada libro, por ejemplo 18500,50. ¿Qué campo eliges?",
        options: [
          "`FloatField`, porque acepta decimales y es el tipo numérico más rápido.",
          "`DecimalField(max_digits=10, decimal_places=2)`, porque guarda el valor exacto.",
          "`CharField`, para guardar el precio con el signo `$` y los separadores.",
        ],
        answer: 1,
        explanation: "Los `float` se guardan de forma aproximada y, al sumar muchos, aparecen centavos de más o de menos. Para dinero se usa `DecimalField`. Guardarlo como texto impide ordenar y sumar precios.",
      },
      { type: "h2", text: "null y blank: dos preguntas distintas" },
      {
        type: "p",
        text: "Estos dos parámetros confunden a casi todos al principio, porque los dos hablan de «vacío». La clave es que responden preguntas diferentes, en lugares diferentes.",
      },
      {
        type: "compare",
        caption: "Qué controla cada uno",
        columns: ["null=True", "blank=True"],
        rows: [
          { label: "Dónde actúa", values: ["En la base de datos", "En la validación de formularios y del admin"] },
          { label: "Qué permite", values: ["Guardar la columna como NULL (sin valor)", "Dejar el campo vacío al completar un formulario"] },
          { label: "Uso típico", values: ["Fechas o números opcionales", "Cualquier campo opcional"] },
          { label: "En textos", values: ["Evítalo: usa cadena vacía", "Úsalo solo, sin `null`"] },
        ],
      },
      {
        type: "p",
        text: "Para textos opcionales como `sinopsis`, usa solo `blank=True`: «sin sinopsis» se guarda como texto vacío. Si además pusieras `null=True`, tendrías dos formas de decir «nada» (vacío y NULL) y tus búsquedas tendrían que contemplar ambas. Para una fecha opcional como `publicado` necesitas los dos: no existe una «fecha vacía».",
      },
      {
        type: "try",
        prompt: "Agrega al modelo `Libro` un campo `isbn` opcional (texto de hasta 13 caracteres) y un campo `paginas` opcional (número entero). ¿Qué parámetros lleva cada uno?",
        answer: "`isbn = models.CharField(max_length=13, blank=True)`: un texto opcional se guarda vacío, sin `null`. `paginas = models.PositiveIntegerField(null=True, blank=True)`: un número opcional necesita `null` en la base y `blank` en el formulario.",
      },
      {
        type: "check",
        question: "Un formulario no te deja guardar un libro sin fecha de publicación, aunque el campo tiene `null=True`. ¿Qué falta?",
        options: [
          "Nada en el modelo: es un error de Django que se arregla en la vista.",
          "`blank=True`, porque la validación del formulario mira `blank`, no `null`.",
          "Poner `default=None` en el campo del formulario.",
        ],
        answer: 1,
        explanation: "`null` solo le dice a la base de datos que acepte NULL. El formulario y el admin preguntan por `blank` para decidir si el campo es obligatorio. Para una fecha opcional, van los dos.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los modelos son buenos lugares para la lógica pequeña de tus datos: un método `libro.tiene_descuento()` se lee mejor y se prueba más fácil que la misma cuenta repetida en tres vistas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Escribiste la clase, pero la tabla todavía no existe en la base de datos. En la próxima lección vas a crearla con las **migraciones**, el historial que mantiene la base de datos al día con tus modelos.",
      },
    ],
    keyTakeaways: [
      "Un modelo es una clase cuyos campos son columnas; cada objeto es una fila.",
      "Elige el campo por el tipo de dato: `CharField`, `TextField`, `DecimalField` para dinero, `DateField`…",
      "`null` es para la base de datos y `blank` para la validación; en textos usa solo `blank`.",
      "Django agrega una clave primaria automática y `__str__` hace legible cada objeto.",
    ],
  },
  {
    slug: "django-migraciones",
    title: "Migraciones: el historial de tu base de datos",
    summary: "Crea y aplica migraciones, revisa el SQL que generan, resuelve conflictos de equipo y cambia el esquema sin romper producción.",
    skillId: "django",
    level: "principiante",
    minutes: 8,
    module: "Tus datos con el ORM",
    objective: "generar, revisar y aplicar migraciones, y resolver los conflictos típicos de un equipo.",
    blocks: [
      {
        type: "p",
        text: "Agregaste el campo `isbn` a tu modelo. En tu computadora, la tabla tiene que cambiar; en la de tu compañera, también; y en el servidor de producción, que ya tiene 3.000 libros, igual, sin perder ninguno. ¿Cómo se aseguran de que todas las bases de datos queden iguales?",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un archivo de Python, generado por Django, que describe un cambio en la estructura de la base de datos: crear una tabla, agregar una columna, borrar un índice.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el historial de cambios de una receta compartida: «v1: receta original», «v2: agregar sal», «v3: cambiar harina por avena». Cualquiera que tenga la v1 puede aplicar los cambios en orden y llegar a la misma receta final.",
      },
      { type: "h2", text: "El ciclo de dos pasos" },
      {
        type: "code",
        lang: "bash",
        code: `python manage.py makemigrations catalogo   # 1. compara modelos y genera 0002_libro_isbn.py
python manage.py sqlmigrate catalogo 0002   # (opcional) muestra el SQL que se va a ejecutar
python manage.py migrate                    # 2. aplica en la base las migraciones pendientes
python manage.py showmigrations             # lista cuáles están aplicadas [X] y cuáles no [ ]`,
        caption: "makemigrations escribe el archivo; migrate lo ejecuta en la base de datos.",
      },
      {
        type: "diagram",
        caption: "Los modelos cambian, makemigrations escribe el archivo, Git lo comparte y migrate lo aplica en cada base.",
        layout: "flow",
        nodes: [
          { label: "Cambias models.py" },
          { label: "makemigrations", sub: "genera 0002_….py", highlight: true },
          { label: "Git", sub: "se revisa y se comparte" },
          { label: "migrate", sub: "en cada base de datos", highlight: true },
        ],
      },
      {
        type: "p",
        text: "`makemigrations` no toca la base de datos: compara tus modelos con la historia de migraciones y escribe un archivo nuevo en `catalogo/migrations/`. `migrate` sí la cambia: aplica en orden las que faltan y anota cuáles ya aplicó en una tabla propia, `django_migrations`. La primera vez, `migrate` crea también las tablas de usuarios, sesiones y admin.",
      },
      {
        type: "check",
        question: "Agregas un campo al modelo, ejecutas `migrate` y Django dice «No migrations to apply». ¿Qué pasó?",
        options: [
          "La base de datos ya tenía esa columna por casualidad, así que `migrate` decidió que no hacía falta crearla.",
          "Te faltó `makemigrations`: sin el archivo de migración, `migrate` no tiene nada nuevo que aplicar.",
          "Hay que reiniciar `runserver` para que `migrate` lea el `models.py` actualizado y detecte el campo nuevo.",
        ],
        answer: 1,
        explanation: "`migrate` solo aplica archivos de migración existentes. El cambio en `models.py` se convierte en un archivo recién al ejecutar `makemigrations`.",
      },
      { type: "h2", text: "Las migraciones son código del equipo" },
      {
        type: "list",
        items: [
          "Se suben a Git junto con el cambio del modelo y se revisan en el code review.",
          "Nunca edites una migración ya aplicada en otros entornos: crea una nueva.",
          "Si renombras un campo, Django pregunta «¿lo renombraste?». Si respondes que no, lo borra y crea otro: pierdes los datos.",
          "En CI, `makemigrations --check` falla si alguien cambió un modelo sin generar su migración.",
        ],
      },
      {
        type: "p",
        text: "Cuando dos personas crean migraciones en ramas distintas, al juntarlas Django detecta dos «últimas» migraciones y se niega a seguir. La salida rápida es `makemigrations --merge`, que crea una migración que une ambas. Muchos equipos prefieren borrar su migración local aún no compartida y regenerarla sobre la rama actualizada.",
      },
      {
        type: "try",
        prompt: "Tu compañera y tú crean `0003_...` en ramas distintas. Al hacer merge, `migrate` dice «Conflicting migrations detected». ¿Qué dos caminos tienes?",
        answer: "Uno: `python manage.py makemigrations --merge`, que genera una migración que depende de ambas. Otro, si tu migración todavía no se aplicó en ningún entorno compartido: borrarla, actualizar tu rama y volver a ejecutar `makemigrations` para que quede una historia lineal.",
      },
      { type: "h2", text: "Cambiar datos, no solo estructura" },
      {
        type: "p",
        text: "A veces necesitas rellenar datos: por ejemplo, generar el `slug` de los 3.000 libros viejos. Para eso hay migraciones de datos con `RunPython`. La regla clave: dentro de la migración, obtén el modelo con `apps.get_model` y no lo importes, porque necesitas el modelo tal como era en ese punto de la historia.",
      },
      {
        type: "code",
        lang: "python",
        code: `from django.db import migrations
from django.utils.text import slugify

def rellenar_slugs(apps, schema_editor):
    Libro = apps.get_model("catalogo", "Libro")   # versión histórica del modelo
    for libro in Libro.objects.filter(slug="").iterator():
        libro.slug = slugify(libro.titulo)
        libro.save(update_fields=["slug"])

class Migration(migrations.Migration):
    dependencies = [("catalogo", "0003_libro_slug")]
    operations = [migrations.RunPython(rellenar_slugs, migrations.RunPython.noop)]`,
        caption: "El segundo argumento permite deshacer la migración sin error.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En producción, cambia el esquema en pasos compatibles. Para borrar un campo, primero despliega código que ya no lo usa y, en un segundo despliegue, bórralo. Para agregar un campo obligatorio a una tabla grande, agrégalo opcional, rellénalo y después hazlo obligatorio.",
      },
      {
        type: "check",
        question: "Quieres eliminar la columna `isbn`, que hoy usa una vista. ¿Cuál es el orden seguro en producción?",
        options: [
          "Borrar el campo del modelo, generar la migración y desplegar todo junto, así el código y la base cambian a la vez.",
          "Primero desplegar el código sin usar `isbn`; después, en otro despliegue, borrar el campo con su migración.",
          "Borrar la columna a mano con SQL en producción y dejar el modelo como está, para no generar una migración.",
        ],
        answer: 1,
        explanation: "Durante un despliegue conviven por un rato servidores con el código viejo y el nuevo. Si borras la columna primero, el código viejo que todavía la usa falla. En dos pasos, nadie la está usando cuando desaparece.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu tabla existe y está al día. Ahora toca lo que más vas a usar en tu día a día con Django: pedirle datos a la base con los **QuerySets**, y entender cuándo una consulta se ejecuta de verdad.",
      },
    ],
    keyTakeaways: [
      "`makemigrations` escribe el archivo de cambio; `migrate` lo aplica en la base de datos.",
      "Las migraciones se versionan en Git, se revisan y no se editan una vez aplicadas.",
      "Las migraciones de datos usan `RunPython` y `apps.get_model`, nunca un import del modelo.",
      "En producción, cambia el esquema en pasos compatibles con el código que está corriendo.",
    ],
  },
  {
    slug: "django-querysets",
    title: "Consultar con QuerySets",
    summary: "Crea, lee, filtra, excluye y ordena datos con el ORM de Django, usa lookups como gte e icontains y descubre cuándo se ejecuta una consulta.",
    skillId: "django",
    level: "principiante",
    minutes: 9,
    module: "Tus datos con el ORM",
    objective: "filtrar, excluir y ordenar con lookups, y predecir cuándo un QuerySet toca la base de datos.",
    blocks: [
      {
        type: "p",
        text: "El dueño de la librería te pide una página con «los libros en papel de menos de $20.000, del más barato al más caro». En SQL sería un `SELECT` con `WHERE` y `ORDER BY`. Con Django lo escribes en Python y el ORM arma el SQL.",
      },
      {
        type: "term",
        term: "QuerySet",
        definition: "un objeto que describe una consulta a la base de datos: qué tabla, qué filtros, qué orden. Se encadena paso a paso y devuelve los resultados recién cuando los necesitas.",
      },
      { type: "h2", text: "Crear, leer y filtrar" },
      {
        type: "code",
        lang: "python",
        code: `from catalogo.models import Libro

Libro.objects.create(titulo="Rayuela", slug="rayuela", precio=18500)

libro = Libro.objects.get(slug="rayuela")      # exactamente uno, o error
baratos = (
    Libro.objects
    .filter(formato="papel", precio__lt=20000)   # AND entre condiciones
    .exclude(titulo__icontains="manual")
    .order_by("precio")                          # "-precio" = de mayor a menor
)
baratos.count()   # cuántos hay
baratos.first()   # el primero, o None`,
        caption: "objects es la puerta de entrada a la tabla; cada método devuelve un QuerySet nuevo.",
      },
      {
        type: "p",
        text: "`Libro.objects` es el punto de partida de toda consulta. `get` trae un solo objeto y lanza un error si no hay ninguno o si hay más de uno; en una vista, `get_object_or_404` convierte el «no existe» en una página 404. `filter` y `exclude` devuelven QuerySets que puedes seguir encadenando.",
      },
      {
        type: "term",
        term: "Lookup",
        definition: "el sufijo con doble guion bajo que indica cómo comparar un campo: `precio__lt=20000` significa «precio menor que 20.000».",
      },
      {
        type: "compare",
        caption: "Los lookups que más vas a usar",
        columns: ["Significa", "Ejemplo"],
        rows: [
          { label: "`exact` (por defecto)", values: ["igual a", "`formato=\"papel\"`"] },
          { label: "`gt`, `gte`, `lt`, `lte`", values: ["mayor, mayor o igual, menor, menor o igual", "`precio__gte=10000`"] },
          { label: "`in`", values: ["está en una lista", "`id__in=[1, 2, 3]`"] },
          { label: "`icontains`", values: ["contiene, sin distinguir mayúsculas", "`titulo__icontains=\"amor\"`"] },
          { label: "`year`, `month`", values: ["parte de una fecha", "`publicado__year=2026`"] },
        ],
      },
      {
        type: "check",
        question: "¿Qué devuelve `Libro.objects.filter(formato=\"papel\").exclude(precio__gt=30000, titulo__icontains=\"edición\")`?",
        options: [
          "Los libros en papel que no cuestan más de 30.000 y que tampoco tienen «edición» en el título: basta con cumplir una condición para quedar afuera.",
          "Los libros en papel, salvo los que cuestan más de 30.000 **y a la vez** tienen «edición» en el título.",
          "Los libros que no son de papel.",
        ],
        answer: 1,
        explanation: "Varias condiciones en un mismo `exclude` se combinan con AND antes de negarse: se quita solo lo que cumple **todas**. Es `NOT (a AND b)`. Si quieres quitar lo que cumpla cualquiera, encadena dos `exclude` separados.",
      },
      { type: "h2", text: "Los QuerySets son perezosos" },
      {
        type: "p",
        text: "Encadenar `filter`, `exclude` y `order_by` **no** consulta la base de datos: solo va armando la descripción. La consulta se ejecuta cuando necesitas los datos: al recorrer el QuerySet con `for`, convertirlo con `list()`, preguntar `len()` o `if qs:`, o llamar a `count()`, `exists()`, `first()` o `get()`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como anotar un pedido en un restaurante. El mozo va escribiendo «una pizza, sin cebolla, bien cocida» y la cocina todavía no hace nada. Recién cuando entrega la comanda se cocina todo junto. Y si después pides «agrégale aceitunas», se arma una comanda nueva: el pedido anterior no cambia.",
      },
      {
        type: "code",
        lang: "python",
        code: `qs = Libro.objects.filter(formato="papel")   # sin consulta
qs = qs.order_by("titulo")[:10]              # sin consulta (LIMIT 10)

for libro in qs:          # consulta 1: trae los 10 y los guarda
    print(libro.titulo)
for libro in qs:          # sin consulta: reutiliza lo que ya trajo
    print(libro.precio)

Libro.objects.filter(precio__lt=5000).exists()   # SELECT ... LIMIT 1`,
        caption: "Armar la consulta es gratis; evaluarla es lo que cuesta.",
      },
      {
        type: "p",
        text: "Dos detalles más que confunden al principio. Si encadenas varios `order_by`, solo vale **el último**. Y para saber si hay resultados, `exists()` es más barato que traer todo, porque solo pide una fila.",
      },
      {
        type: "try",
        prompt: "Abre la consola con `python manage.py shell` y escribe `qs = Libro.objects.filter(precio__lt=20000)` y luego `print(qs.query)`. ¿Qué ves? ¿Se ejecutó la consulta?",
        answer: "Ves el SQL que Django armó, con `WHERE ... \"precio\" < 20000`. Imprimir `qs.query` muestra la consulta pero no la ejecuta: recién se ejecuta al recorrer `qs` o al pedir sus datos. Es una buena forma de entender qué hace el ORM.",
      },
      {
        type: "check",
        question: "¿Cuántas consultas hace este código? `qs = Libro.objects.filter(formato=\"digital\")`, luego `qs = qs.order_by(\"precio\")` y al final `print(len(qs))`.",
        options: [
          "Tres: una por línea, porque cada método va a la base por separado.",
          "Una: las dos primeras solo arman la consulta y `len()` la ejecuta.",
          "Ninguna: `len()` cuenta en Python sin ir a la base de datos.",
        ],
        answer: 1,
        explanation: "`filter` y `order_by` no consultan nada. `len()` necesita los resultados, así que ejecuta la consulta una vez. Si solo querías el número, `qs.count()` hace un `COUNT` en la base y no trae las filas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus libros están solos en su tabla. En una librería real cada libro tiene un autor, una editorial y varias categorías. En la próxima lección vas a conectar modelos con **relaciones** y a consultar a través de ellas.",
      },
    ],
    keyTakeaways: [
      "`Modelo.objects` es la puerta de entrada; `filter`, `exclude` y `order_by` devuelven QuerySets nuevos.",
      "Los lookups (`gte`, `in`, `icontains`…) indican cómo comparar; varias condiciones en un `filter` se unen con AND.",
      "`exclude(a, b)` quita solo lo que cumple ambas: `NOT (a AND b)`.",
      "Los QuerySets son perezosos: consultan al evaluarse y guardan el resultado.",
    ],
    practice: ["django-queryset-perezoso"],
  },
  {
    slug: "django-relaciones",
    title: "Relaciones entre modelos",
    summary: "Conecta modelos con ForeignKey, ManyToManyField y OneToOneField, elige qué pasa al borrar con on_delete y consulta a través de relaciones.",
    skillId: "django",
    level: "principiante",
    minutes: 8,
    module: "Tus datos con el ORM",
    objective: "modelar relaciones uno a muchos y muchos a muchos, elegir `on_delete` y navegar en ambos sentidos.",
    blocks: [
      {
        type: "p",
        text: "Gabriel García Márquez escribió muchos libros. Si guardas su nombre como texto en cada libro, cuando corrijas una tilde tendrás que cambiarlo en veinte filas, y alguna va a quedar mal escrita. Lo correcto es tener una tabla de autores y que cada libro **apunte** a su autor.",
      },
      {
        type: "term",
        term: "Clave foránea (ForeignKey)",
        definition: "una columna que guarda el identificador de una fila de otra tabla. «Este libro es del autor número 7».",
      },
      { type: "h2", text: "Uno a muchos: ForeignKey" },
      {
        type: "code",
        lang: "python",
        code: `class Autor(models.Model):
    nombre = models.CharField(max_length=120)

class Categoria(models.Model):
    nombre = models.CharField(max_length=60, unique=True)

class Libro(models.Model):
    titulo = models.CharField(max_length=200)
    autor = models.ForeignKey(Autor, on_delete=models.PROTECT, related_name="libros")
    categorias = models.ManyToManyField(Categoria, related_name="libros", blank=True)`,
        caption: "Cada libro tiene un autor; un libro puede estar en varias categorías y cada categoría tiene muchos libros.",
      },
      {
        type: "p",
        text: "`ForeignKey` crea una columna `autor_id` en la tabla de libros. Desde un libro, `libro.autor` te da el objeto `Autor`. Desde el autor, el `related_name` define el camino inverso: `autor.libros.all()` te da todos sus libros. Si no pones `related_name`, Django usa `libro_set`, menos legible.",
      },
      {
        type: "diagram",
        caption: "Un autor tiene muchos libros; libros y categorías se conectan por una tabla intermedia que Django crea sola.",
        layout: "flow",
        nodes: [
          { label: "Autor", sub: "1" },
          { label: "Libro", sub: "muchos, con autor_id", highlight: true },
          { label: "Tabla intermedia", sub: "libro_id + categoria_id" },
          { label: "Categoría", sub: "muchas" },
        ],
      },
      { type: "h2", text: "Qué pasa al borrar: on_delete" },
      {
        type: "p",
        text: "Toda `ForeignKey` exige decidir qué pasa con los libros si se borra su autor. No hay valor por defecto a propósito: es una decisión de negocio.",
      },
      {
        type: "compare",
        caption: "Las opciones de on_delete más usadas",
        columns: ["Qué hace", "Cuándo"],
        rows: [
          { label: "`CASCADE`", values: ["borra también los libros", "datos que no tienen sentido solos: las líneas de un pedido"] },
          { label: "`PROTECT`", values: ["impide borrar el autor mientras tenga libros", "datos valiosos: autores, clientes"] },
          { label: "`SET_NULL`", values: ["deja el libro sin autor (necesita `null=True`)", "relaciones opcionales: el vendedor que atendió"] },
        ],
      },
      {
        type: "check",
        question: "En tu tienda, cada `Pedido` apunta a un `Cliente`. Por ley, debes conservar los pedidos durante años. ¿Qué `on_delete` eliges?",
        options: [
          "`CASCADE`, para que al borrar un cliente no queden pedidos sueltos.",
          "`PROTECT`, para que no se pueda borrar un cliente que tiene pedidos.",
          "Ninguno: `on_delete` es opcional y, si no lo pones, Django conserva los pedidos aunque borres al cliente.",
        ],
        answer: 1,
        explanation: "Con `CASCADE`, borrar un cliente borraría años de pedidos sin aviso. `PROTECT` lanza un error y obliga a decidir qué hacer antes de borrar. `on_delete` no es opcional: Django no te deja crear la `ForeignKey` sin él.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`CASCADE` es como tirar una carpeta a la basura con todos sus papeles adentro. `PROTECT` es la carpeta que no se deja tirar mientras tenga papeles. `SET_NULL` saca los papeles, les quita la etiqueta y los deja sueltos en el escritorio.",
      },
      { type: "h2", text: "Muchos a muchos y uno a uno" },
      {
        type: "p",
        text: "Con `ManyToManyField`, Django crea una tabla intermedia que guarda los pares libro–categoría. Se usa con `libro.categorias.add(novela)`, `libro.categorias.all()` y, del otro lado, `novela.libros.all()`. Si la relación tiene datos propios, como la fecha en que alguien se inscribió a un curso, crea tu propio modelo intermedio y pásalo con `through=`.",
      },
      {
        type: "p",
        text: "`OneToOneField` es una `ForeignKey` que no se repite: cada fila tiene como mucho una pareja. Se usa para extender algo sin tocarlo, como un `Perfil` con la dirección de envío de cada usuario.",
      },
      { type: "h2", text: "Consultar a través de relaciones" },
      {
        type: "term",
        term: "JOIN",
        definition: "la operación de SQL que une filas de dos tablas relacionadas en un solo resultado, por ejemplo cada libro junto con los datos de su autor.",
      },
      {
        type: "code",
        lang: "python",
        code: `# libros de autores cuyo nombre contiene "márquez" (genera el JOIN solo)
Libro.objects.filter(autor__nombre__icontains="márquez")

# autores que tienen al menos un libro de la categoría Poesía
Autor.objects.filter(libros__categorias__nombre="Poesía").distinct()

autor = Autor.objects.get(pk=7)
autor.libros.filter(titulo__startswith="C")   # sus libros que empiezan con C`,
        caption: "El doble guion bajo cruza relaciones; Django arma los JOIN.",
      },
      {
        type: "p",
        text: "El `distinct()` del segundo ejemplo evita que un autor aparezca repetido si tiene varios libros de poesía: al cruzar una relación de muchos, cada coincidencia es una fila.",
      },
      {
        type: "try",
        prompt: "Escribe la consulta para obtener los libros de la categoría «Infantil» que cuestan menos de 10.000, ordenados por título.",
        answer: "`Libro.objects.filter(categorias__nombre=\"Infantil\", precio__lt=10000).order_by(\"titulo\")`. El doble guion bajo cruza la relación muchos a muchos y Django arma los JOIN con la tabla intermedia.",
      },
      {
        type: "check",
        question: "Tienes `autor = models.ForeignKey(Autor, ..., related_name=\"libros\")` en `Libro`. ¿Cómo obtienes todos los libros de un autor?",
        options: ["`autor.libro_set.all()`", "`autor.libros.all()`", "`Libro.autor.all()`"],
        answer: 1,
        explanation: "El `related_name` define el nombre del camino inverso: `autor.libros`. `libro_set` sería el nombre por defecto si no hubieras puesto `related_name`. `Libro.autor` es la definición del campo, no una consulta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes filtrar y cruzar tablas. En la próxima lección vas a escribir condiciones con «o», actualizar el stock sin que dos compras se pisen y calcular totales directamente en la base de datos.",
      },
    ],
    keyTakeaways: [
      "`ForeignKey` modela uno a muchos; `ManyToManyField`, muchos a muchos; `OneToOneField`, uno a uno.",
      "`on_delete` es una decisión de negocio: `CASCADE`, `PROTECT` o `SET_NULL`.",
      "`related_name` define el camino inverso, como `autor.libros.all()`.",
      "El doble guion bajo cruza relaciones en los filtros y Django genera los JOIN.",
    ],
  },
];

export default lessons;
