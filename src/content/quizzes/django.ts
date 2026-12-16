import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "django-01",
    skillId: "django",
    difficulty: 1,
    prompt: "¿Qué diferencia hay entre un proyecto y una app en Django?",
    options: [
      "El proyecto contiene la configuración global y las apps encapsulan dominios con sus modelos, vistas y URLs",
      "No hay diferencia: son dos nombres para lo mismo",
      "Una app es un proyecto desplegado en producción",
      "El proyecto contiene los modelos y las apps solo las plantillas",
    ],
    answer: 0,
    explanation:
      "El proyecto agrupa settings, URLs raíz y entradas WSGI/ASGI; cada app es un paquete con una responsabilidad de negocio que se registra en `INSTALLED_APPS`.",
  },
  {
    id: "django-02",
    skillId: "django",
    difficulty: 1,
    prompt: "Creaste los modelos de una app nueva, pero `makemigrations` dice \"No changes detected\". ¿Cuál es la causa más probable?",
    options: [
      "Falta ejecutar `migrate` antes",
      "La base de datos no está creada",
      "La app no está en `INSTALLED_APPS`",
      "Los modelos necesitan un método `__str__`",
    ],
    answer: 2,
    explanation:
      "Django solo detecta modelos de apps registradas en `INSTALLED_APPS`; `makemigrations` no necesita que la base de datos exista ni que haya `__str__`.",
  },
  {
    id: "django-03",
    skillId: "django",
    difficulty: 1,
    prompt: "¿Qué valor recibe la vista para la ruta `pedidos/007/` con el patrón `path(\"pedidos/<int:pk>/\", ...)`?",
    options: ["El texto `\"007\"`", "El entero `7`", "Una respuesta 404 porque tiene ceros a la izquierda", "El entero `007` como octal"],
    answer: 1,
    explanation:
      "El converter `int` acepta dígitos y los convierte con `int()`, así que `007` llega como el entero 7.",
  },
  {
    id: "django-04",
    skillId: "django",
    difficulty: 1,
    prompt: "¿Para qué sirve `blank=True` en un campo de modelo?",
    options: [
      "Permite que la columna sea NULL en la base de datos",
      "Crea un índice sobre el campo",
      "Hace que el campo se oculte en el admin",
      "Permite que la validación de formularios acepte el campo vacío",
    ],
    answer: 3,
    explanation:
      "`blank` es una regla de validación; `null` es la que afecta a la columna de la base de datos.",
  },
  {
    id: "django-05",
    skillId: "django",
    difficulty: 1,
    prompt: "En una plantilla, `{{ comentario }}` contiene `<script>alert(1)</script>` escrito por un usuario. ¿Qué pasa por defecto?",
    options: [
      "Se muestra como texto porque el autoescape convierte los caracteres especiales en entidades HTML",
      "El script se ejecuta en el navegador",
      "Django lanza una excepción de seguridad",
      "El contenido se elimina silenciosamente",
    ],
    answer: 0,
    explanation:
      "El autoescape está activo por defecto y escapa `<`, `>`, `&` y comillas; solo `|safe` o `mark_safe` lo desactivan.",
  },
  {
    id: "django-06",
    skillId: "django",
    difficulty: 1,
    prompt: "¿Qué debes incluir dentro de un formulario HTML que envía POST a una vista Django protegida por `CsrfViewMiddleware`?",
    options: ["`{% load static %}`", "`{% csrf_token %}`", "Un campo oculto con el ID de sesión", "El atributo `novalidate`"],
    answer: 1,
    explanation:
      "Sin `{% csrf_token %}` la petición POST no lleva el token y el middleware responde 403.",
  },
  {
    id: "django-07",
    skillId: "django",
    difficulty: 1,
    prompt: "¿Qué hace `get_object_or_404(Articulo, pk=pk)`?",
    options: [
      "Devuelve `None` si el artículo no existe",
      "Crea el artículo si no existe",
      "Devuelve el artículo o lanza `Http404` si no existe",
      "Devuelve una lista con todos los artículos con ese pk",
    ],
    answer: 2,
    explanation:
      "Es un atajo para `get()` que convierte `DoesNotExist` en `Http404`, y Django responde con la página 404.",
  },
  {
    id: "django-08",
    skillId: "django",
    difficulty: 2,
    prompt: "¿Cuántas consultas SQL ejecuta este código: `qs = Articulo.objects.filter(estado=\"publicado\").order_by(\"-publicado\")`, luego `lista = list(qs)` y luego `total = len(qs)`?",
    options: ["Cero", "Dos", "Tres", "Una"],
    answer: 3,
    explanation:
      "Encadenar filtros no consulta; `list(qs)` evalúa y cachea los resultados, y `len(qs)` reutiliza esa caché.",
  },
  {
    id: "django-09",
    skillId: "django",
    difficulty: 2,
    prompt: "Listas pedidos y en la plantilla muestras `pedido.cliente.nombre` y todas las `pedido.lineas`. ¿Qué combinación evita el N+1?",
    options: [
      "`prefetch_related(\"cliente\", \"lineas\")` sin más",
      "`select_related(\"cliente\").prefetch_related(\"lineas\")`",
      "`select_related(\"lineas\").prefetch_related(\"cliente\")`",
      "`only(\"cliente\", \"lineas\")`",
    ],
    answer: 1,
    explanation:
      "`select_related` resuelve la FK `cliente` con un JOIN, y `prefetch_related` resuelve la relación inversa múltiple `lineas` con una consulta extra.",
  },
  {
    id: "django-10",
    skillId: "django",
    difficulty: 2,
    prompt: "¿Por qué `Producto.objects.filter(pk=pk).update(stock=F(\"stock\") - 1)` es mejor que leer el producto, restar en Python y llamar a `save()`?",
    options: [
      "La resta se hace en la base de datos en una sola sentencia, evitando condiciones de carrera entre peticiones",
      "Porque `save()` no funciona con enteros",
      "Porque `update()` además emite la señal `post_save`",
      "Porque `F()` cachea el valor durante la petición",
    ],
    answer: 0,
    explanation:
      "Con leer-modificar-guardar dos peticiones concurrentes pueden pisarse; `F()` genera `SET stock = stock - 1` y la base de datos lo aplica atómicamente. `update()` no emite `post_save`.",
  },
  {
    id: "django-11",
    skillId: "django",
    difficulty: 2,
    prompt: "En un `Form`, ¿en qué orden se ejecuta la validación al llamar a `is_valid()`?",
    options: [
      "`clean()`, luego `clean_<campo>()`, luego la validación de cada campo",
      "Solo se ejecuta `clean()`",
      "La validación de cada campo, luego `clean_<campo>()` de ese campo, y al final `clean()` del formulario",
      "En orden alfabético de los nombres de campo",
    ],
    answer: 2,
    explanation:
      "Cada campo se convierte y valida y luego pasa por su `clean_<campo>()`; `clean()` corre al final para reglas que cruzan campos.",
  },
  {
    id: "django-12",
    skillId: "django",
    difficulty: 2,
    prompt: "¿Qué riesgo tiene declarar `fields = \"__all__\"` en un `ModelForm` para que los usuarios editen su perfil?",
    options: [
      "Ninguno: Django filtra los campos sensibles automáticamente",
      "El formulario no valida los tipos de datos",
      "El formulario deja de mostrar errores",
      "Un atacante puede enviar campos que no ves en el HTML, como `is_staff`, y modificarlos (mass assignment)",
    ],
    answer: 3,
    explanation:
      "Todos los campos del modelo quedan editables aunque la plantilla no los muestre; lista siempre los campos permitidos.",
  },
  {
    id: "django-13",
    skillId: "django",
    difficulty: 2,
    prompt: "Un usuario tiene `is_superuser=True` pero `is_active=False`. ¿Qué devuelve `user.has_perm(\"blog.change_articulo\")` con el backend por defecto?",
    options: ["`False`", "`True`", "Lanza `PermissionDenied`", "Depende de los grupos del usuario"],
    answer: 0,
    explanation:
      "`ModelBackend` niega todos los permisos a usuarios inactivos, incluso si son superusuarios.",
  },
  {
    id: "django-14",
    skillId: "django",
    difficulty: 2,
    prompt: "Usas `queryset.update(estado=\"enviado\")` en una acción del admin y un receptor de `post_save` debería enviar un correo. ¿Qué ocurre?",
    options: [
      "Se envía un correo por cada fila actualizada",
      "No se envía ningún correo: `update()` ejecuta SQL directo sin llamar a `save()` ni emitir `post_save`",
      "Se envía un único correo para todo el lote",
      "Django lanza un error porque hay receptores registrados",
    ],
    answer: 1,
    explanation:
      "`update()`, `bulk_create` y `bulk_update` no llaman a `save()` ni emiten las señales de guardado.",
  },
  {
    id: "django-15",
    skillId: "django",
    difficulty: 2,
    prompt: "En DRF, ¿por qué conviene asignar el autor en `perform_create` con `serializer.save(autor=self.request.user)`?",
    options: [
      "Porque los serializers no admiten claves foráneas",
      "Porque así la respuesta es más rápida",
      "Porque el autor debe venir del usuario autenticado y no del cuerpo de la petición, que el cliente controla",
      "Porque `perform_create` desactiva la validación",
    ],
    answer: 2,
    explanation:
      "Si el autor viniera en el JSON, cualquiera podría crear recursos a nombre de otro; se toma del request autenticado.",
  },
  {
    id: "django-16",
    skillId: "django",
    difficulty: 3,
    prompt: "Con `MIDDLEWARE = [\"A\", \"B\", \"C\"]`, el middleware B devuelve una respuesta sin llamar a `get_response`. ¿Qué código se ejecuta?",
    options: [
      "La parte de ida de A, B y C, luego la vista",
      "La parte de ida de A y B, y luego la parte de vuelta de A; ni C ni la vista se ejecutan",
      "Solo B",
      "La vista y luego la parte de vuelta de C, B y A",
    ],
    answer: 1,
    explanation:
      "Las capas se recorren de ida en orden; si B corta, las internas no corren y la respuesta vuelve solo por las capas externas (A).",
  },
  {
    id: "django-17",
    skillId: "django",
    difficulty: 3,
    prompt: "¿Qué devuelve `Articulo.objects.exclude(estado=\"borrador\", autor_id=3)`?",
    options: [
      "Los artículos que no son borradores y además no son del autor 3",
      "Solo los borradores del autor 3",
      "Un error: `exclude` solo acepta un argumento",
      "Todos los artículos excepto los que son borradores **y** del autor 3 a la vez",
    ],
    answer: 3,
    explanation:
      "Los argumentos de `exclude` se combinan con AND dentro del NOT: `NOT (estado='borrador' AND autor_id=3)`.",
  },
  {
    id: "django-18",
    skillId: "django",
    difficulty: 3,
    prompt: "En un `ModelViewSet` de DRF con un permiso que implementa solo `has_object_permission` (\"solo el dueño\"), ¿qué pasa en `GET /api/articulos/`?",
    options: [
      "El listado devuelve los artículos de todos los usuarios, porque ese método no se evalúa en listados",
      "El listado devuelve solo los artículos del usuario",
      "DRF responde 403 a todos los usuarios",
      "DRF lanza un error de configuración",
    ],
    answer: 0,
    explanation:
      "`has_object_permission` se aplica en `get_object()`; para restringir listados hay que filtrar en `get_queryset`.",
  },
  {
    id: "django-19",
    skillId: "django",
    difficulty: 3,
    prompt: "Usas `@cache_page(600)` en el panel `/mi-cuenta/` que muestra el nombre y los pedidos del usuario autenticado. ¿Cuál es el problema?",
    options: [
      "Ninguno: `cache_page` siempre separa por usuario",
      "La caché solo funciona con usuarios anónimos y lanza un error",
      "Un usuario puede recibir la página cacheada de otro, salvo que la caché varíe por cookie o usuario",
      "La página se vuelve más lenta por serializar la sesión",
    ],
    answer: 2,
    explanation:
      "`cache_page` usa la URL y las cabeceras `Vary` como clave; si la respuesta depende del usuario hay que variar por cookie o cachear solo fragmentos comunes.",
  },
  {
    id: "django-20",
    skillId: "django",
    difficulty: 3,
    prompt: "Quieres encolar un correo de bienvenida al crear un usuario dentro de una transacción. ¿Qué es lo más correcto?",
    options: [
      "Encolar la tarea directamente en `post_save`",
      "Encolarla con `transaction.on_commit(...)` pasando el ID del usuario",
      "Enviar el correo de forma síncrona dentro del `save()`",
      "Encolar la tarea pasándole la instancia del modelo serializada con pickle",
    ],
    answer: 1,
    explanation:
      "`on_commit` garantiza que la tarea se encole solo si la transacción se confirma, y pasar IDs evita datos obsoletos y problemas de serialización.",
  },
  {
    id: "django-21",
    skillId: "django",
    difficulty: 3,
    prompt: "¿Cuál de estas consultas es vulnerable a inyección SQL?",
    options: [
      "`Articulo.objects.filter(titulo=titulo)`",
      "`cursor.execute(\"SELECT * FROM t WHERE titulo = %s\", [titulo])`",
      "`Articulo.objects.raw(\"SELECT * FROM t WHERE id = %s\", [pk])`",
      "`cursor.execute(f\"SELECT * FROM t WHERE titulo = '{titulo}'\")`",
    ],
    answer: 3,
    explanation:
      "Interpolar datos en el SQL con f-strings permite inyectar código; el ORM y los parámetros separados los escapan correctamente.",
  },
  {
    id: "django-22",
    skillId: "django",
    difficulty: 3,
    prompt: "Necesitas eliminar una columna usada por el código en una app con despliegues sin downtime. ¿Cuál es la estrategia correcta?",
    options: [
      "Primero desplegar código que deje de usar el campo y, en un despliegue posterior, aplicar la migración que lo elimina",
      "Eliminar el campo y aplicar la migración en el mismo despliegue antes de reiniciar",
      "Editar la migración inicial para quitar la columna",
      "Borrar la columna a mano en la base de datos y no generar migración",
    ],
    answer: 0,
    explanation:
      "Durante un despliegue conviven instancias viejas y nuevas; si la columna desaparece antes, el código antiguo falla al consultarla.",
  },
];

export default questions;
