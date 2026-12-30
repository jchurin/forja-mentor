import type { Lesson } from "../../types";

/** Django (formato guiado): lecciones 9–16. Ver docs/curriculum/django.md */
const lessons: Lesson[] = [
  {
    slug: "django-q-f-y-agregaciones",
    title: "Q, F, agregaciones y transacciones",
    summary: "Escribe condiciones con OR usando Q, actualiza stock sin carreras con F, cuenta y suma en la base de datos y agrupa cambios con transaction.atomic.",
    skillId: "django",
    level: "intermedio",
    minutes: 9,
    module: "Tus datos con el ORM",
    objective: "escribir condiciones con OR, actualizar sin condiciones de carrera, contar y sumar en la base de datos y agrupar cambios en una transacción.",
    blocks: [
      {
        type: "p",
        text: "Es el día de ofertas en la librería. Quedan 3 ejemplares de un libro y, en el mismo segundo, entran cinco compras. Si cada compra lee «quedan 3», resta uno en Python y guarda «2», terminas vendiendo cinco libros que no tienes. Además, el dueño quiere saber cuánto vendió hoy, y traer miles de pedidos a Python para sumarlos es lentísimo.",
      },
      { type: "h2", text: "Condiciones con «o»: Q" },
      {
        type: "p",
        text: "Los argumentos de `filter` siempre se unen con AND. Para decir «los libros de poesía **o** los que cuestan menos de 5.000» necesitas objetos `Q`, que se combinan con `|` (o), `&` (y) y `~` (no).",
      },
      {
        type: "code",
        lang: "python",
        code: `from django.db.models import Q

Libro.objects.filter(Q(categorias__nombre="Poesía") | Q(precio__lt=5000))

# no digitales y, además, con stock
Libro.objects.filter(~Q(formato="digital"), stock__gt=0)`,
        caption: "Q envuelve una condición para poder combinarla con |, & y ~.",
      },
      {
        type: "check",
        question: "Un buscador debe encontrar libros cuyo título **o** cuyo autor contenga lo que escribió el usuario. ¿Qué filtro usas?",
        options: [
          "`filter(titulo__icontains=q, autor__nombre__icontains=q)`",
          "`filter(Q(titulo__icontains=q) | Q(autor__nombre__icontains=q))`",
          "`filter(titulo__icontains=q).filter(autor__nombre__icontains=q)`",
        ],
        answer: 1,
        explanation: "La primera y la tercera exigen que se cumplan **las dos** condiciones a la vez (AND): un libro con «amor» en el título pero no en el autor quedaría afuera. Para un OR necesitas `Q` combinado con `|`.",
      },
      { type: "h2", text: "Operar en la base de datos: F" },
      {
        type: "term",
        term: "Condición de carrera",
        definition: "un error que aparece cuando dos operaciones simultáneas leen el mismo dato, lo cambian por separado y una pisa el resultado de la otra.",
      },
      {
        type: "p",
        text: "Una expresión `F(\"stock\")` significa «el valor de la columna stock, tal como está en la base de datos en ese momento». Con ella le pides a la base que haga la resta, en una sola operación, en lugar de leer el número en Python y volver a guardarlo.",
      },
      {
        type: "code",
        lang: "python",
        code: `from django.db.models import F

vendidos = (
    Libro.objects
    .filter(pk=libro_id, stock__gt=0)      # solo si queda alguno
    .update(stock=F("stock") - 1)          # UPDATE ... SET stock = stock - 1
)
if vendidos == 0:
    raise SinStock("Ya no quedan ejemplares.")`,
        caption: "update devuelve cuántas filas cambió: 0 significa que no había stock.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la diferencia entre dos cajeros que miran el mismo cuaderno, cuentan cada uno por su lado y escriben encima, y un contador automático en la puerta que suma o resta de a uno. El contador nunca se confunde, aunque entren dos personas a la vez.",
      },
      { type: "h2", text: "Contar y sumar: aggregate y annotate" },
      {
        type: "list",
        items: [
          "`aggregate` calcula un resultado para todo el QuerySet y devuelve un diccionario: el total vendido hoy.",
          "`annotate` agrega un valor calculado **a cada fila**: cuántos libros tiene cada autor.",
          "Las funciones son `Count`, `Sum`, `Avg`, `Min` y `Max`, y el cálculo lo hace la base de datos.",
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `from django.db.models import Count, Sum

Pedido.objects.filter(creado__date=hoy).aggregate(total=Sum("importe"))
# {"total": Decimal("385000.00")}

autores = Autor.objects.annotate(cantidad=Count("libros")).filter(cantidad__gte=5)
for a in autores:
    print(a.nombre, a.cantidad)   # el número ya viene calculado`,
        caption: "La base de datos cuenta y suma; Python solo recibe el resultado.",
      },
      {
        type: "try",
        prompt: "Escribe la consulta que devuelve las categorías ordenadas de la que tiene más libros a la que tiene menos.",
        answer: "`Categoria.objects.annotate(cantidad=Count(\"libros\")).order_by(\"-cantidad\")`. `annotate` agrega a cada categoría el número de libros y `order_by` puede usar ese valor calculado.",
      },
      { type: "h2", text: "Todo o nada: transacciones" },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de cambios en la base de datos que se aplica completo o no se aplica: si algo falla en el medio, todo vuelve atrás.",
      },
      {
        type: "code",
        lang: "python",
        code: `from django.db import transaction

@transaction.atomic
def confirmar_compra(usuario, libro_id):
    pedido = Pedido.objects.create(cliente=usuario)
    vendidos = Libro.objects.filter(pk=libro_id, stock__gt=0).update(stock=F("stock") - 1)
    if vendidos == 0:
        raise SinStock()   # la excepción deshace también el pedido creado
    LineaPedido.objects.create(pedido=pedido, libro_id=libro_id)`,
        caption: "Si se lanza una excepción dentro de atomic, ningún cambio queda guardado.",
      },
      {
        type: "p",
        text: "Sin la transacción, al quedarse sin stock quedaría guardado un pedido vacío. Con `atomic`, la excepción deshace el pedido. Si necesitas leer una fila y decidir antes de cambiarla, `select_for_update()` dentro de `atomic` la bloquea hasta terminar, para que nadie más la toque mientras tanto.",
      },
      {
        type: "check",
        question: "¿Por qué este código vende de más en un día de ofertas? `libro = Libro.objects.get(pk=1)`, `libro.stock -= 1`, `libro.save()`.",
        options: [
          "Porque `save()` no guarda cambios en campos numéricos si no le pasas `update_fields` con el nombre del campo.",
          "Porque dos compras simultáneas pueden leer el mismo stock y cada una guarda su propia resta, pisándose.",
          "Porque `get` trae una copia vieja del libro desde la caché de Django y la resta se hace sobre ese valor desactualizado.",
        ],
        answer: 1,
        explanation: "Leer, restar en Python y guardar son tres pasos separados. Si dos compras leen «3» a la vez, ambas guardan «2». Con `update(stock=F(\"stock\") - 1)` la resta ocurre en la base en un solo paso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribes consultas potentes. Pero hay un error de rendimiento que se cuela en casi todos los proyectos Django sin que nadie lo note: el **N+1**. En la próxima lección vas a aprender a verlo y a resolverlo.",
      },
    ],
    keyTakeaways: [
      "`Q` permite combinar condiciones con `|` (o), `&` (y) y `~` (no).",
      "`F` opera con el valor de la columna en la base y evita condiciones de carrera.",
      "`aggregate` da un resultado para todo el conjunto; `annotate`, un valor por fila.",
      "`transaction.atomic` aplica todos los cambios o ninguno.",
    ],
  },
  {
    slug: "django-n-mas-uno",
    title: "El problema N+1: select_related y prefetch_related",
    summary: "Detecta el error de rendimiento más común de Django y resuélvelo con select_related para relaciones simples y prefetch_related para las múltiples.",
    skillId: "django",
    level: "intermedio",
    minutes: 8,
    module: "Tus datos con el ORM",
    objective: "detectar un N+1 y resolverlo con la precarga adecuada para cada tipo de relación.",
    blocks: [
      {
        type: "p",
        text: "La página del catálogo muestra 50 libros con el nombre de su autor. En tu computadora carga al instante. En producción, con la base de datos en otro servidor, tarda tres segundos. El código se ve inocente: `for libro in libros: print(libro.autor.nombre)`. ¿Qué está pasando?",
      },
      {
        type: "term",
        term: "N+1",
        definition: "un problema de rendimiento en el que haces 1 consulta para traer una lista de N cosas y después N consultas más, una por cada cosa, para traer sus datos relacionados.",
      },
      { type: "h2", text: "Cómo aparece" },
      {
        type: "p",
        text: "`Libro.objects.all()` trae los libros, pero no sus autores. Cuando accedes a `libro.autor`, Django se da cuenta de que no lo tiene y hace una consulta para ese autor. En un `for` de 50 libros son 1 + 50 consultas. Cada una tarda poco, pero sumadas, y con la base de datos lejos, se notan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ir al supermercado con una lista de 50 productos y volver a casa después de comprar cada uno. Cada viaje es corto, pero son 50 viajes. Lo sensato es llevar la lista completa y traer todo junto.",
      },
      {
        type: "compare",
        caption: "Las dos herramientas para precargar relaciones",
        columns: ["select_related", "prefetch_related"],
        rows: [
          { label: "Para qué relaciones", values: ["De un solo objeto: `ForeignKey`, `OneToOne`", "De muchos objetos: `ManyToMany` y relaciones inversas"] },
          { label: "Cómo lo hace", values: ["Un JOIN en la misma consulta", "Una consulta extra por relación y une en Python"] },
          { label: "Ejemplo", values: ["`libro.autor`", "`libro.categorias.all()`, `autor.libros.all()`"] },
        ],
      },
      { type: "h2", text: "La solución" },
      {
        type: "code",
        lang: "python",
        code: `from django.db.models import Prefetch

libros = (
    Libro.objects
    .select_related("autor")                 # JOIN: cada libro trae su autor
    .prefetch_related(
        "categorias",                        # 1 consulta para todas las categorías
        Prefetch("resenas", queryset=Resena.objects.filter(aprobada=True)),
    )
)
# Total: 3 consultas, haya 50 libros o 5.000.`,
        caption: "El número de consultas deja de depender de cuántos libros haya.",
      },
      {
        type: "p",
        text: "`select_related(\"autor\")` hace un JOIN y cada libro llega con su autor ya cargado. `prefetch_related(\"categorias\")` hace una consulta más que trae las categorías de todos los libros juntos y Django las reparte. `Prefetch` te deja filtrar lo que precargas: acá, solo las reseñas aprobadas.",
      },
      {
        type: "check",
        question: "Una página lista pedidos y muestra el nombre del cliente de cada uno (`pedido.cliente.nombre`, una `ForeignKey`). ¿Qué agregas a la consulta?",
        options: [
          "`prefetch_related(\"cliente\")`, porque `select_related` solo funciona con relaciones de muchos a muchos.",
          "`select_related(\"cliente\")`, porque cada pedido tiene un solo cliente.",
          "Nada: Django ya trae las relaciones por defecto cuando accedes a `pedido.cliente` en la plantilla.",
        ],
        answer: 1,
        explanation: "Para una `ForeignKey` (un solo objeto relacionado) lo natural es `select_related`, que lo resuelve con un JOIN en la misma consulta. `prefetch_related` también funcionaría, pero con una consulta extra. Django no precarga nada si no se lo pides.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El N+1 también se esconde en las plantillas y en el admin: un `{{ libro.autor.nombre }}` dentro de un `{% for %}` es exactamente el mismo problema. La consulta se arregla en la vista, aunque el síntoma aparezca en el HTML.",
      },
      { type: "h2", text: "Cómo detectarlo antes que tus usuarios" },
      {
        type: "list",
        items: [
          "En desarrollo, `django-debug-toolbar` muestra cuántas consultas hizo cada página y cuáles se repiten.",
          "En tus tests, `assertNumQueries` falla si una vista hace más consultas de las esperadas; lo verás en la lección de tests.",
          "Si ves la misma consulta repetida con distintos `id`, es casi seguro un N+1.",
        ],
      },
      {
        type: "p",
        text: "Desde Django 6.1 también existe `fetch_mode(models.FETCH_PEERS)`: al acceder a la relación de un objeto, Django la trae de una vez para todos los objetos del mismo QuerySet. Es una buena red de seguridad, pero no reemplaza decidir la precarga en la vista, que deja claro qué datos usa cada página.",
      },
      {
        type: "try",
        prompt: "Esta vista arma una lista de autores y, para cada uno, muestra cuántos libros tiene con `autor.libros.count()`. ¿Cuántas consultas hace con 100 autores? ¿Cómo la mejorarías?",
        answer: "1 consulta para los autores y 100 más, un `COUNT` por autor: 101. Se mejora con `Autor.objects.annotate(cantidad=Count(\"libros\"))` y usando `autor.cantidad` en la plantilla: una sola consulta, con el conteo hecho por la base.",
      },
      {
        type: "check",
        question: "Agregaste `.prefetch_related(\"categorias\")` y en la plantilla usas `libro.categorias.filter(destacada=True)`. Siguen apareciendo muchas consultas. ¿Por qué?",
        options: [
          "Porque `prefetch_related` no funciona con relaciones muchos a muchos: solo precarga `ForeignKey` y hay que usar `select_related`.",
          "Porque `.filter()` arma una consulta nueva y no usa lo precargado; para filtrar lo precargado se usa `Prefetch` con un queryset.",
          "Porque las plantillas siempre vuelven a consultar la base de datos, aunque la vista ya haya precargado las categorías.",
        ],
        answer: 1,
        explanation: "Lo precargado sirve para `.all()`. Un `.filter()` encima pide otra consulta por cada libro. La solución es `Prefetch(\"categorias\", queryset=Categoria.objects.filter(destacada=True))` en la vista.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer datos de forma eficiente. Ahora toca el otro lado: recibir datos de los usuarios sin dejar entrar basura. En el próximo módulo empiezas con los **formularios** y la validación.",
      },
    ],
    keyTakeaways: [
      "El N+1 es una consulta para la lista y otra por cada elemento al acceder a una relación.",
      "`select_related` resuelve relaciones de un objeto con un JOIN.",
      "`prefetch_related` resuelve relaciones de muchos objetos con una consulta extra; `Prefetch` permite filtrarlas.",
      "Detéctalo con `django-debug-toolbar` y protégelo con `assertNumQueries`.",
    ],
  },
  {
    slug: "django-formularios-y-validacion",
    title: "Formularios y validación",
    summary: "Declara un formulario de Django, valida campo por campo y entre campos con clean, y lee los datos limpios de cleaned_data y los errores.",
    skillId: "django",
    level: "intermedio",
    minutes: 9,
    module: "Formularios, admin y usuarios",
    objective: "declarar un formulario, validar campo por campo y entre campos, y leer `cleaned_data` y los errores.",
    blocks: [
      {
        type: "p",
        text: "La librería ofrece reservar un libro para retirarlo en el local. La gente escribe su correo con espacios, pone «-3» en la cantidad, deja vacío el nombre o elige retirar antes de la fecha de hoy. Si guardas lo que llega tal cual, tu base de datos se llena de basura. Necesitas revisar todo antes.",
      },
      {
        type: "term",
        term: "Validación",
        definition: "revisar que los datos que manda un usuario tengan el formato y los valores permitidos antes de usarlos o guardarlos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un formulario de Django es como la mesa de entrada de una oficina pública. Revisa cada casilla, te devuelve la planilla marcando en rojo lo que falta y solo pasa adentro lo que está completo y en orden. Lo que entra, además, ya viene prolijo: fechas como fechas, números como números.",
      },
      { type: "h2", text: "Declarar un formulario" },
      {
        type: "code",
        lang: "python",
        code: `# catalogo/forms.py
from django import forms

class ReservaForm(forms.Form):
    nombre = forms.CharField(max_length=80)
    correo = forms.EmailField()
    cantidad = forms.IntegerField(min_value=1, max_value=5)
    retiro = forms.DateField(widget=forms.DateInput(attrs={"type": "date"}))
    comentario = forms.CharField(required=False, widget=forms.Textarea)`,
        caption: "Cada campo declara su tipo y sus reglas; todos son obligatorios salvo que digas required=False.",
      },
      {
        type: "p",
        text: "Cada campo sabe convertir y validar: `EmailField` revisa el formato del correo, `IntegerField` convierte el texto en número y verifica el mínimo y el máximo, y `CharField` quita los espacios del principio y del final. El **widget** decide cómo se dibuja el campo en el HTML, por ejemplo un selector de fecha.",
      },
      { type: "h2", text: "is_valid, cleaned_data y errors" },
      {
        type: "code",
        lang: "python",
        code: `form = ReservaForm(data={"nombre": "  Ana ", "correo": "ana@", "cantidad": "2", "retiro": "2026-12-20"})
form.is_valid()          # False: ejecuta toda la validación
form.errors["correo"]    # ["Introduzca una dirección de correo electrónico válida."]
form.cleaned_data        # {"nombre": "Ana", "cantidad": 2, "retiro": date(2026, 12, 20), ...}`,
        caption: "En una vista, data es request.POST; los campos válidos quedan limpios aunque otros fallen.",
      },
      {
        type: "p",
        text: "`is_valid()` ejecuta todas las reglas. Los valores que pasaron quedan en `cleaned_data` ya convertidos: «2» se volvió el número 2 y la fecha es un objeto `date`. Los que fallaron no aparecen ahí; su mensaje está en `form.errors`. Los mensajes salen en español si el proyecto tiene `LANGUAGE_CODE = \"es\"`.",
      },
      {
        type: "check",
        question: "Un usuario manda `cantidad = \"  7 \"` en el formulario de arriba. ¿Qué pasa?",
        options: [
          "Se guarda 7 en `cleaned_data`, porque los espacios se quitan al limpiar el campo.",
          "Falla con un error porque 7 supera el máximo de 5, y `cantidad` no aparece en `cleaned_data`.",
          "Falla porque «  7 » es un texto y no un número entero.",
        ],
        answer: 1,
        explanation: "El campo primero convierte el texto en el número 7 (los espacios no molestan) y después revisa sus reglas: 7 supera `max_value=5`. Por eso queda en `form.errors` y no en `cleaned_data`.",
      },
      { type: "h2", text: "Tus propias reglas: clean_campo y clean" },
      {
        type: "list",
        ordered: true,
        items: [
          "Primero, cada campo en el orden declarado: su tipo y sus reglas, y después tu método `clean_<campo>()` si existe.",
          "Al final, el método `clean()` del formulario, para reglas que comparan varios campos.",
          "Un campo que ya falló no se valida más: guarda un solo error, el primero.",
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `from django.utils import timezone

class ReservaForm(forms.Form):
    ...
    def clean_retiro(self):
        retiro = self.cleaned_data["retiro"]
        if retiro < timezone.localdate():
            raise forms.ValidationError("La fecha de retiro no puede ser pasada.")
        return retiro                       # siempre devuelve el valor limpio

    def clean(self):
        datos = super().clean()
        if datos.get("cantidad", 0) > 3 and not datos.get("comentario"):
            self.add_error("comentario", "Cuéntanos para qué necesitas más de 3.")
        return datos`,
        caption: "clean_retiro mira un campo; clean cruza dos. En clean usa .get(): un campo que falló no está.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: olvidarse el `return` en `clean_<campo>()`. Si no devuelves el valor, el campo queda como `None` en `cleaned_data` y lo guardas vacío sin ningún aviso.",
      },
      {
        type: "try",
        prompt: "Agrega una regla al formulario: el correo no puede ser de un dominio desechable como `@mailinator.com`. ¿En qué método va y qué devuelve?",
        answer: "En `clean_correo(self)`: lee `correo = self.cleaned_data[\"correo\"]`, si `correo.endswith(\"@mailinator.com\")` lanza `forms.ValidationError(\"Usa un correo personal.\")` y, si no, `return correo`. Va en `clean_correo` porque solo mira un campo.",
      },
      {
        type: "check",
        question: "Quieres validar que `fecha_hasta` sea posterior a `fecha_desde`. ¿Dónde va la regla?",
        options: [
          "En `clean_fecha_hasta`, leyendo `self.cleaned_data[\"fecha_desde\"]` con corchetes, porque ahí ya están todos los campos limpios.",
          "En `clean()`, usando `.get()` para los dos campos, porque compara dos valores y alguno pudo haber fallado antes.",
          "En la plantilla, con un `{% if %}` que compare las dos fechas y muestre un mensaje de error si están al revés.",
        ],
        answer: 1,
        explanation: "Las reglas que cruzan campos van en `clean()`, que se ejecuta después de todos los campos. Con `.get()` evitas un error si una de las fechas no pasó su propia validación. La plantilla solo muestra: nunca valida.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya validas los datos. Falta usarlos en una vista real y guardarlos en un modelo sin repetir cada campo, sin dejar entrar campos que no corresponden y sin que recargar la página duplique la reserva.",
      },
    ],
    keyTakeaways: [
      "Un `Form` declara campos con tipo y reglas; todos son obligatorios salvo `required=False`.",
      "`is_valid()` valida todo; los datos convertidos quedan en `cleaned_data` y los errores, en `form.errors`.",
      "Orden: cada campo con su `clean_<campo>()`, y al final `clean()` para reglas entre campos.",
      "`clean_<campo>()` siempre devuelve el valor; en `clean()` lee con `.get()`.",
    ],
    practice: ["django-validacion-formulario"],
  },
  {
    slug: "django-modelform-y-csrf",
    title: "ModelForm, CSRF y el patrón Post/Redirect/Get",
    summary: "Guarda datos con un ModelForm sin asignación masiva, protege cada POST con csrf_token y redirige después de guardar para no duplicar.",
    skillId: "django",
    level: "intermedio",
    minutes: 8,
    module: "Formularios, admin y usuarios",
    objective: "guardar datos desde un ModelForm sin asignación masiva, con CSRF y redirección tras el POST.",
    blocks: [
      {
        type: "p",
        text: "Para que los clientes dejen reseñas, ya tienes el modelo `Resena` con texto, puntaje, libro y usuario. Escribir un formulario que repita cada campo del modelo es trabajo doble. Y hay tres trampas esperándote: alguien que manda campos de más, una web ajena que envía el formulario por tu usuario y la recarga que publica la reseña dos veces.",
      },
      {
        type: "term",
        term: "ModelForm",
        definition: "un formulario que Django genera a partir de un modelo: toma sus campos y reglas, y con `save()` crea o actualiza la fila.",
      },
      { type: "h2", text: "Un formulario a partir del modelo" },
      {
        type: "code",
        lang: "python",
        code: `from django import forms
from .models import Resena

class ResenaForm(forms.ModelForm):
    class Meta:
        model = Resena
        fields = ["texto", "puntaje"]   # lista explícita: nada más entra`,
        caption: "El ModelForm toma tipo, longitud y opciones de cada campo del modelo.",
      },
      {
        type: "term",
        term: "Asignación masiva",
        definition: "un ataque en el que alguien agrega al formulario campos que no deberían poder cambiarse, como `aprobada=True` o `es_admin=True`, y el sistema los guarda.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Declara siempre `fields` con la lista exacta. Con `fields = \"__all__\"` o con `exclude`, cada campo que se agregue mañana al modelo, como `aprobada`, pasa a ser editable por cualquiera que sepa mandarlo en el POST.",
      },
      { type: "h2", text: "El patrón de la vista con formulario" },
      {
        type: "code",
        lang: "python",
        code: `from django.contrib import messages
from django.shortcuts import get_object_or_404, redirect, render

def nueva_resena(request, pk):
    libro = get_object_or_404(Libro, pk=pk)
    form = ResenaForm(request.POST or None)      # vacío en GET, con datos en POST
    if request.method == "POST" and form.is_valid():
        resena = form.save(commit=False)         # todavía no la guarda
        resena.libro = libro                     # datos que NO vienen del usuario
        resena.usuario = request.user
        resena.save()
        messages.success(request, "¡Gracias por tu reseña!")
        return redirect("catalogo:detalle", pk=libro.pk)
    return render(request, "catalogo/resena_form.html", {"form": form, "libro": libro})`,
        caption: "GET muestra el formulario vacío; POST valida, guarda y redirige; si hay errores, vuelve a mostrarlo.",
      },
      {
        type: "p",
        text: "La vista tiene tres caminos. Con GET, `request.POST or None` crea un formulario vacío. Con POST lo llena con los datos enviados: si es válido guarda y redirige; si no, cae al `render` final con el formulario y sus errores, y el usuario ve qué corregir sin perder lo que escribió. `commit=False` te deja completar el libro y el usuario, que salen del servidor y no del usuario.",
      },
      {
        type: "check",
        question: "¿Por qué el usuario de la reseña se asigna con `resena.usuario = request.user` y no se pone `usuario` en `fields`?",
        options: [
          "Porque `ModelForm` no puede manejar campos `ForeignKey` y daría un error al dibujar el formulario.",
          "Porque si estuviera en `fields`, cualquiera podría mandar el id de otra persona y publicar a su nombre.",
          "Porque `request.user` solo se puede asignar después de `save(commit=False)` y no está disponible dentro de `fields`.",
        ],
        answer: 1,
        explanation: "Todo lo que está en `fields` lo controla quien envía el formulario. Quién es el autor lo sabe el servidor por la sesión, así que se asigna en la vista. Es la misma idea que evita la asignación masiva.",
      },
      { type: "h2", text: "Redirigir después de guardar" },
      {
        type: "diagram",
        caption: "Post/Redirect/Get: después de guardar, el navegador termina en una página pedida con GET, que se puede recargar sin riesgo.",
        layout: "flow",
        nodes: [
          { label: "POST /resena/", sub: "envía el formulario" },
          { label: "Guarda", sub: "si es válido" },
          { label: "302 redirect", sub: "a la página del libro", highlight: true },
          { label: "GET /libros/7/", sub: "recargar es seguro" },
        ],
      },
      {
        type: "p",
        text: "Si respondieras al POST con una página directamente, al recargar el navegador preguntaría «¿reenviar el formulario?» y la reseña se publicaría dos veces. Redirigiendo, la última petición es un GET inofensivo. `messages.success` guarda un aviso que se muestra en la página siguiente.",
      },
      { type: "h2", text: "CSRF: que nadie envíe formularios por ti" },
      {
        type: "term",
        term: "CSRF",
        definition: "un ataque en el que una web ajena hace que tu navegador envíe un formulario a otro sitio donde ya iniciaste sesión, sin que te des cuenta.",
      },
      {
        type: "code",
        lang: "html",
        code: `<form method="post">
  {% csrf_token %}
  {{ form }}
  <button type="submit">Publicar reseña</button>
</form>`,
        caption: "csrf_token agrega un campo oculto con un valor secreto que una web ajena no puede conocer.",
      },
      {
        type: "p",
        text: "Django revisa en cada POST, PUT, PATCH y DELETE que venga ese valor secreto. Si falta, responde 403 y no ejecuta la vista. `{{ form }}` dibuja todos los campos con sus etiquetas y errores; si necesitas otro diseño, puedes dibujarlos uno por uno con `{{ form.texto }}` y `{{ form.texto.errors }}`.",
      },
      {
        type: "try",
        prompt: "Un compañero recibe «403 Forbidden: CSRF verification failed» al enviar un formulario nuevo y propone agregar `@csrf_exempt` a la vista. ¿Qué le recomiendas revisar antes?",
        answer: "Que el `<form method=\"post\">` tenga `{% csrf_token %}` adentro y que la plantilla se renderice con `render(request, ...)`, que es lo que da acceso al token. `@csrf_exempt` apagaría la protección para esa vista y la dejaría abierta a ataques CSRF.",
      },
      {
        type: "check",
        question: "Un enlace `<a href=\"/resenas/9/borrar/\">Borrar</a>` borra la reseña con un GET. ¿Qué problema tiene?",
        options: [
          "Ninguno, mientras la vista exija iniciar sesión con `@login_required`: solo el autor logueado puede llegar a esa dirección.",
          "Los GET no llevan protección CSRF: otra web podría hacer que tu navegador visite esa dirección y borre la reseña.",
          "Que los enlaces `<a>` no pueden apuntar a vistas de Django que modifican datos, así que la página dará un error 405.",
        ],
        answer: 1,
        explanation: "Django solo exige el token CSRF en métodos que cambian datos, como POST. Por eso las acciones que modifican algo deben ir en un formulario POST con `{% csrf_token %}`, nunca en un enlace GET.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Escribiste a mano una vista de listado, una de detalle y una de formulario. Son tan comunes que Django trae versiones ya hechas. En la próxima lección vas a conocer las **vistas genéricas** y cuándo conviene usarlas.",
      },
    ],
    keyTakeaways: [
      "Un `ModelForm` genera el formulario desde el modelo y guarda con `save()`.",
      "Declara `fields` explícitos y asigna en la vista lo que no viene del usuario, con `commit=False`.",
      "Después de un POST exitoso, redirige (Post/Redirect/Get) para no duplicar.",
      "Todo formulario POST lleva `{% csrf_token %}`; nunca cambies datos con un GET.",
    ],
  },
  {
    slug: "django-vistas-genericas",
    title: "Vistas basadas en clases y vistas genéricas",
    summary: "Resuelve listados, detalles y formularios con ListView, DetailView y CreateView, y decide cuándo una vista de función es más clara.",
    skillId: "django",
    level: "intermedio",
    minutes: 8,
    module: "Formularios, admin y usuarios",
    objective: "resolver un listado y un detalle con vistas genéricas y decidir cuándo conviene una función.",
    blocks: [
      {
        type: "p",
        text: "Tu proyecto ya tiene veinte vistas y casi todas hacen lo mismo: «trae la lista de algo, pagínala y muéstrala» o «busca uno por su id o responde 404». Copiar ese código en cada app es aburrido y cada copia tiene su pequeño error distinto.",
      },
      {
        type: "term",
        term: "Vista basada en clase",
        definition: "una vista escrita como clase en lugar de función. Hereda un comportamiento ya armado y tú cambias solo los atributos o métodos que necesitas.",
      },
      {
        type: "term",
        term: "Vista genérica",
        definition: "una vista basada en clase que Django ya trae resuelta para un caso típico: listar, mostrar uno, crear, editar o borrar.",
      },
      { type: "h2", text: "Listar y mostrar en pocas líneas" },
      {
        type: "code",
        lang: "python",
        code: `from django.views.generic import DetailView, ListView
from .models import Libro
class LibroListView(ListView):
    model = Libro
    template_name = "catalogo/lista.html"
    context_object_name = "libros"
    paginate_by = 20

    def get_queryset(self):
        qs = super().get_queryset().select_related("autor").order_by("titulo")
        if q := self.request.GET.get("q"):
            qs = qs.filter(titulo__icontains=q)
        return qs
class LibroDetailView(DetailView):
    model = Libro          # busca por pk de la URL y responde 404 si no existe`,
        caption: "La paginación, el 404 y el render vienen hechos; tú defines qué datos mostrar.",
      },
      {
        type: "p",
        text: "En las URLs se conectan con `as_view()`: `path(\"libros/\", LibroListView.as_view(), name=\"lista\")`. `ListView` pagina de a 20 y pone en la plantilla la lista `libros` y un objeto `page_obj` con el número de página. Sobrescribes `get_queryset` para decidir qué filas mostrar, y acá aprovechas para evitar el N+1 con `select_related`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una vista genérica es como un formulario preimpreso de la oficina: ya trae los casilleros de siempre y tú llenas solo los que cambian. Si tu trámite no se parece al del formulario, lo vas a llenar de tachones y notas al margen: ahí conviene escribir la carta de cero.",
      },
      {
        type: "check",
        question: "La lista de libros debe mostrar solo los que tienen stock. ¿Qué método de `ListView` sobrescribes?",
        options: [
          "`get_context_data`, para agregar al contexto los libros con stock y dejar que la plantilla oculte el resto.",
          "`get_queryset`, devolviendo los libros filtrados con `stock__gt=0`.",
          "`as_view`, para cambiar cómo se conecta la URL.",
        ],
        answer: 1,
        explanation: "`get_queryset` decide qué filas maneja la vista, y la paginación trabaja sobre ellas. `get_context_data` sirve para agregar datos extra a la plantilla, como la lista de categorías del menú.",
      },
      { type: "h2", text: "Formularios con CreateView" },
      {
        type: "code",
        lang: "python",
        code: `from django.urls import reverse_lazy
from django.views.generic import CreateView

class AutorCreateView(CreateView):
    model = Autor
    fields = ["nombre", "biografia"]
    success_url = reverse_lazy("catalogo:autores")   # a dónde redirige al guardar`,
        caption: "Muestra el formulario, valida, guarda y redirige: el patrón de la lección anterior en cuatro líneas.",
      },
      {
        type: "p",
        text: "`CreateView` arma un ModelForm con esos `fields`, hace el Post/Redirect/Get y muestra los errores. Si necesitas completar datos del servidor, como el usuario, sobrescribes `form_valid(self, form)`, asignas `form.instance.usuario = self.request.user` y llamas a `super().form_valid(form)`. `UpdateView` y `DeleteView` funcionan igual para editar y borrar.",
      },
      {
        type: "compare",
        caption: "¿Función o clase genérica?",
        columns: ["Vista de función", "Vista genérica"],
        rows: [
          { label: "Se lee", values: ["De arriba abajo, todo a la vista", "Repartida entre la clase y sus padres"] },
          { label: "Ideal para", values: ["Flujos a medida: un checkout, un webhook", "Listados, detalles y formularios típicos"] },
          { label: "Señal de que no encaja", values: ["Copias el mismo código en muchas vistas", "Sobrescribes tres o más métodos para forzarla"] },
        ],
      },
      {
        type: "try",
        prompt: "Necesitas una página que, en un mismo POST, cobre con una pasarela de pago, descuente stock, cree el pedido y mande un correo. ¿Función o vista genérica? ¿Por qué?",
        answer: "Una función. No es un caso típico de crear o editar un modelo: tiene varios pasos propios y forzarla en una `CreateView` obligaría a sobrescribir muchos métodos. Una función que llama a un servicio como `confirmar_compra()` se lee de arriba abajo y se prueba fácil.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Las vistas genéricas buscan la plantilla por convención (`catalogo/libro_list.html` para una `ListView` de `Libro`). Declarar `template_name` y `context_object_name` hace el código más fácil de seguir para quien llega nuevo.",
      },
      {
        type: "check",
        question: "En una `CreateView` de reseñas, ¿dónde asignas `request.user` como autor?",
        options: [
          "Agregando `usuario` a `fields`, para que el formulario lo complete con la sesión actual.",
          "En `form_valid`, con `form.instance.usuario = self.request.user` antes de llamar a `super()`.",
          "En la plantilla, con un campo oculto que lleve el id del usuario logueado.",
        ],
        answer: 1,
        explanation: "Igual que con `commit=False`, el autor lo pone el servidor. Ponerlo en `fields` o en un campo oculto permitiría que el usuario lo cambie y publique a nombre de otro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El dueño de la librería necesita cargar libros, corregir precios y revisar pedidos, pero no quiere esperar a que programes cada pantalla. Django le tiene un regalo: el **admin**, un panel completo generado a partir de tus modelos.",
      },
    ],
    keyTakeaways: [
      "Las vistas genéricas (`ListView`, `DetailView`, `CreateView`…) resuelven los casos típicos con pocas líneas.",
      "Se conectan con `as_view()` y se personalizan con atributos y métodos como `get_queryset` o `form_valid`.",
      "Usa una genérica si el caso encaja casi tal cual; usa una función para flujos a medida.",
      "Los datos del servidor, como el usuario, se asignan en `form_valid`, nunca en `fields`.",
    ],
  },
  {
    slug: "django-admin",
    title: "El admin: un backoffice en minutos",
    summary: "Configura el admin de Django con columnas, búsqueda, filtros y acciones masivas, sin N+1 y con acceso solo para quien lo necesita.",
    skillId: "django",
    level: "intermedio",
    minutes: 8,
    module: "Formularios, admin y usuarios",
    objective: "configurar el admin con columnas, búsqueda, filtros y acciones, sin N+1 y con acceso restringido.",
    blocks: [
      {
        type: "p",
        text: "El dueño de la librería quiere cargar los libros nuevos, el equipo de atención necesita buscar pedidos por correo del cliente y alguien tiene que marcar los envíos. Programar cada una de esas pantallas te llevaría semanas. Django ya trae un panel que las genera a partir de tus modelos.",
      },
      {
        type: "term",
        term: "Admin",
        definition: "un panel de administración que Django genera solo a partir de tus modelos, para que personas de confianza busquen, creen, editen y borren datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El admin es la trastienda de un negocio: el personal entra a reponer y ordenar mercadería, pero los clientes nunca la ven. Tus clientes usan las páginas que programas; el equipo usa el admin.",
      },
      { type: "h2", text: "Registrar y personalizar un modelo" },
      {
        type: "code",
        lang: "python",
        code: `from django.contrib import admin
from .models import Pedido

@admin.register(Pedido)
class PedidoAdmin(admin.ModelAdmin):
    list_display = ["id", "cliente", "estado", "total", "creado"]
    list_filter = ["estado", "creado"]
    search_fields = ["=id", "cliente__email"]
    list_select_related = ["cliente"]          # evita un N+1 en la lista
    readonly_fields = ["total", "creado"]
    actions = ["marcar_enviados"]
    @admin.action(description="Marcar como enviados")
    def marcar_enviados(self, request, queryset):
        n = queryset.filter(estado="pagado").update(estado="enviado")
        self.message_user(request, f"{n} pedidos marcados como enviados.")`,
        caption: "Columnas, filtros laterales, buscador, campos de solo lectura y una acción masiva.",
      },
      {
        type: "list",
        items: [
          "`list_display` elige las columnas del listado; `list_filter` agrega filtros a un costado.",
          "`search_fields` arma el buscador; `=id` busca el número exacto, más rápido que «contiene».",
          "`readonly_fields` muestra datos sin dejar editarlos, ideal para totales calculados.",
          "`actions` aplica una operación a todas las filas que marques en la lista.",
        ],
      },
      {
        type: "p",
        text: "Para entrar por primera vez, ejecuta `python manage.py createsuperuser` y abre `/admin/`. Fíjate en la acción: filtra primero por `estado=\"pagado\"` para que una selección descuidada no marque como enviados pedidos que todavía no se cobraron.",
      },
      {
        type: "check",
        question: "La lista de pedidos del admin tarda mucho y muestra la columna `cliente`. ¿Qué agregas primero?",
        options: [
          "`list_per_page = 10`, para mostrar menos filas por página y que cada consulta tarde menos.",
          "`list_select_related = [\"cliente\"]`, para traer los clientes en la misma consulta.",
          "`readonly_fields = [\"cliente\"]`, para que el admin no tenga que cargar el selector de clientes.",
        ],
        answer: 1,
        explanation: "El admin sufre el mismo N+1 que cualquier vista: cada fila consulta su cliente. `list_select_related` hace un JOIN y resuelve todo en una consulta. Mostrar menos filas solo achica el problema.",
      },
      { type: "h2", text: "Los detalles que cuestan caro" },
      {
        type: "p",
        text: "Si un pedido tiene un campo `producto` y hay cien mil productos, el formulario de edición dibuja un desplegable con cien mil opciones y se cuelga. `autocomplete_fields = [\"producto\"]` lo cambia por un buscador; para que funcione, el admin de `Producto` necesita `search_fields`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las acciones con `queryset.update()` no llaman a `save()` de cada objeto ni disparan señales. Si al enviar un pedido tienes que mandar un correo o recalcular algo, recorre los objetos o llama a tu función de servicio desde la acción.",
      },
      { type: "h2", text: "Quién entra al admin" },
      {
        type: "compare",
        caption: "Los tres interruptores de un usuario",
        columns: ["Qué permite", "A quién darlo"],
        rows: [
          { label: "`is_staff`", values: ["Entrar al admin; ve solo lo que sus permisos permiten", "Al equipo interno que lo necesita"] },
          { label: "`is_superuser`", values: ["Todos los permisos, sin asignarlos", "A muy pocas personas"] },
          { label: "`is_active`", values: ["Si está en falso, no puede iniciar sesión", "Se apaga en vez de borrar a alguien que se fue"] },
        ],
      },
      {
        type: "p",
        text: "En lugar de hacer superusuario a todo el equipo, crea grupos con permisos concretos: el grupo «Atención» puede ver y cambiar pedidos, pero no borrarlos. Lo vas a ver en detalle en la lección de permisos.",
      },
      {
        type: "try",
        prompt: "El admin está en `/admin/`, todo el equipo es superusuario y nadie usa segundo factor. Propón tres cambios para protegerlo.",
        answer: "Por ejemplo: mover el admin a una ruta poco obvia en `urls.py`; quitar `is_superuser` y dar `is_staff` con grupos de permisos mínimos; exigir segundo factor (con un paquete como `django-otp` o `django-allauth`) y limitar intentos de login. Si se puede, restringirlo a la red de la empresa.",
      },
      {
        type: "check",
        question: "El equipo quiere una pantalla para que **los clientes** sigan sus pedidos y cambien su dirección. ¿Usas el admin?",
        options: [
          "Sí: ya tiene formularios, búsqueda y filtros; solo hay que darles `is_staff`.",
          "No: el admin es para personas de confianza; para clientes se construyen vistas propias.",
          "Sí, pero dándoles `is_superuser` para que vean todos sus pedidos.",
        ],
        answer: 1,
        explanation: "El admin está pensado como herramienta interna: muestra mucho y asume buena fe. Para clientes se programan vistas con permisos por dueño y un diseño a medida. Dar superusuario a un cliente le abriría toda la base.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El admin depende de saber quién es cada persona. En la próxima lección vas a configurar los **usuarios** de tu proyecto desde el día uno, con login, logout y páginas que exigen sesión.",
      },
    ],
    keyTakeaways: [
      "El admin genera un panel interno a partir de tus modelos con `@admin.register`.",
      "`list_display`, `list_filter`, `search_fields` y `actions` lo vuelven un backoffice útil.",
      "Evita consultas caras con `list_select_related` y `autocomplete_fields`.",
      "`is_staff` abre el admin; da `is_superuser` a muy pocos y protege la ruta.",
    ],
  },
  {
    slug: "django-usuarios-y-login",
    title: "Usuarios, login y sesiones",
    summary: "Crea un modelo de usuario propio antes de la primera migración, agrega login y logout con las vistas de Django y exige sesión en tus páginas.",
    skillId: "django",
    level: "intermedio",
    minutes: 9,
    module: "Formularios, admin y usuarios",
    objective: "crear un usuario personalizado desde el día uno, agregar login y logout y exigir sesión en las vistas.",
    blocks: [
      {
        type: "p",
        text: "Los clientes de la librería quieren ver sus pedidos y guardar libros favoritos. Para eso tienen que crear una cuenta e iniciar sesión. Guardar contraseñas de forma segura, recordar quién es cada visitante entre página y página y cerrar la sesión bien son cosas fáciles de hacer mal. Django ya las trae resueltas.",
      },
      {
        type: "term",
        term: "Sesión",
        definition: "la forma en que el sitio recuerda que ya iniciaste sesión: el navegador guarda una cookie con un identificador aleatorio y el servidor guarda a quién corresponde.",
      },
      { type: "h2", text: "Un usuario propio desde el día uno" },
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
        caption: "Hereda todo lo del usuario de Django y te deja agregar campos cuando quieras.",
      },
      {
        type: "p",
        text: "`AbstractUser` trae nombre de usuario, contraseña, permisos e `is_staff`. Aunque hoy no necesites campos extra, crear tu propio modelo te da libertad mañana. En el resto del código, nunca importes el modelo directamente: refiérete a él con `settings.AUTH_USER_MODEL` en las `ForeignKey` y con `get_user_model()` en el resto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Define `AUTH_USER_MODEL` **antes de la primera migración**. Cambiarlo cuando ya hay usuarios y datos en producción es una de las migraciones más dolorosas de Django. Por eso se recomienda hacerlo en todo proyecto nuevo, aunque el modelo quede vacío.",
      },
      {
        type: "check",
        question: "Empiezas un proyecto nuevo y todavía no sabes si vas a necesitar campos extra en el usuario. ¿Qué haces?",
        options: [
          "Uso el usuario que trae Django y, si hace falta agregar campos, lo cambio más adelante con una migración.",
          "Creo un modelo `Usuario(AbstractUser)` vacío y apunto `AUTH_USER_MODEL` a él antes de migrar.",
          "Creo una tabla aparte con los usuarios y sus contraseñas, para no depender del modelo de Django.",
        ],
        answer: 1,
        explanation: "Cambiar el modelo de usuario después de la primera migración es muy costoso. Crear uno propio vacío al principio no cuesta nada y te permite agregar campos con una migración normal cuando los necesites.",
      },
      { type: "h2", text: "Login y logout ya hechos" },
      {
        type: "code",
        lang: "python",
        code: `# config/urls.py
urlpatterns = [
    path("cuentas/", include("django.contrib.auth.urls")),   # login, logout, cambio y reseteo de contraseña
    # ...
]

# config/settings.py
LOGIN_URL = "login"              # a dónde mandar a quien no inició sesión
LOGIN_REDIRECT_URL = "inicio"    # a dónde ir después de entrar`,
        caption: "Una línea de URLs te da las vistas de login, logout y recuperación de contraseña.",
      },
      {
        type: "p",
        text: "Las vistas ya existen; tú solo creas la plantilla `registration/login.html` con el formulario. Al iniciar sesión, Django cambia el identificador de la sesión para que nadie pueda reutilizar uno viejo. Las contraseñas nunca se guardan tal cual: se guardan como un **hash**, una huella que no se puede revertir.",
      },
      {
        type: "term",
        term: "Hash de contraseña",
        definition: "el resultado de pasar la contraseña por una función lenta a propósito, de un solo sentido. Para comprobarla se repite el cálculo y se comparan los resultados.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Desde Django 5.0, el logout solo acepta POST. Ponlo en un formulario con `{% csrf_token %}` y un botón «Salir»; un enlace GET ya no funciona, justamente para que una web ajena no pueda cerrar tu sesión.",
      },
      { type: "h2", text: "Exigir sesión en las vistas" },
      {
        type: "code",
        lang: "python",
        code: `from django.contrib.auth.decorators import login_required
from django.contrib.auth.mixins import LoginRequiredMixin

@login_required
def mis_pedidos(request):
    pedidos = request.user.pedidos.order_by("-creado")   # solo los suyos
    return render(request, "pedidos/mios.html", {"pedidos": pedidos})

class FavoritosView(LoginRequiredMixin, ListView):      # el mixin va a la izquierda
    ...`,
        caption: "Quien no inició sesión es redirigido a LOGIN_URL y vuelve después de entrar.",
      },
      {
        type: "p",
        text: "`request.user` es el usuario actual, o un usuario anónimo si nadie inició sesión; `request.user.is_authenticated` te dice cuál. En apps internas puedes invertir la lógica con `LoginRequiredMiddleware` (desde Django 5.1): todas las vistas exigen sesión y marcas las públicas con `@login_not_required`. Así, olvidarte un decorador no deja nada expuesto.",
      },
      {
        type: "try",
        prompt: "Tu app interna tiene 40 vistas y solo el login y una página de estado son públicas. ¿Qué enfoque eliges y por qué?",
        answer: "`LoginRequiredMiddleware` en `MIDDLEWARE` y `@login_not_required` en las dos vistas públicas. Es «negar por defecto»: si mañana alguien agrega una vista y se olvida de protegerla, igual exige sesión. Con 40 decoradores, basta un olvido para exponer datos.",
      },
      {
        type: "check",
        question: "Un usuario que no inició sesión abre `/mis-pedidos/`, protegida con `@login_required`. ¿Qué pasa?",
        options: [
          "Ve una lista vacía, porque un anónimo no tiene pedidos.",
          "Es redirigido al login y, después de entrar, vuelve a `/mis-pedidos/`.",
          "Recibe un error 500, porque `request.user` no existe sin sesión.",
        ],
        answer: 1,
        explanation: "`login_required` redirige a `LOGIN_URL` agregando `?next=/mis-pedidos/`. Tras el login, Django lo devuelve a esa página. `request.user` siempre existe: si no hay sesión, es un usuario anónimo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Saber **quién** es alguien no alcanza: también tienes que decidir **qué** puede hacer. En la próxima lección vas a usar permisos y grupos, y a impedir que un usuario edite lo que no es suyo.",
      },
    ],
    keyTakeaways: [
      "Crea un usuario propio con `AbstractUser` y `AUTH_USER_MODEL` antes de la primera migración.",
      "`django.contrib.auth.urls` trae login, logout y recuperación de contraseña; el logout es solo por POST.",
      "Las contraseñas se guardan como hash, nunca tal cual.",
      "Exige sesión con `@login_required`, `LoginRequiredMixin` o, para negar por defecto, `LoginRequiredMiddleware`.",
    ],
  },
  {
    slug: "django-permisos-y-grupos",
    title: "Permisos, grupos y reglas por dueño",
    summary: "Predice qué responde has_perm, organiza el acceso con grupos por rol y evita que un usuario edite o vea datos de otro.",
    skillId: "django",
    level: "intermedio",
    minutes: 8,
    module: "Formularios, admin y usuarios",
    objective: "predecir qué responde `has_perm`, organizar el acceso por grupos y evitar que alguien edite datos ajenos.",
    blocks: [
      {
        type: "p",
        text: "En la librería, el equipo de atención puede corregir pedidos pero no borrarlos, los editores cargan libros y cada cliente edita solo sus propias reseñas. Si todos pueden todo, un error o una cuenta robada se vuelve un desastre. Necesitas reglas claras de quién puede hacer qué.",
      },
      {
        type: "term",
        term: "Permiso",
        definition: "una autorización con nombre para hacer algo con un tipo de dato, como `catalogo.change_libro`: «puede cambiar libros».",
      },
      { type: "h2", text: "Los permisos que Django crea solo" },
      {
        type: "p",
        text: "Por cada modelo, Django crea cuatro permisos: `add_`, `change_`, `delete_` y `view_`, con el formato `app.accion_modelo`, por ejemplo `pedidos.delete_pedido`. Puedes declarar otros en el `Meta` del modelo, como `permissions = [(\"publicar_libro\", \"Puede publicar libros\")]`.",
      },
      {
        type: "term",
        term: "Grupo",
        definition: "un conjunto de permisos con nombre de rol, como «Editores» o «Atención». Un usuario del grupo tiene todos sus permisos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las llaves de un edificio. En vez de entregar a cada empleado un manojo distinto, armas llaveros por puesto: «limpieza», «mantenimiento», «gerencia». Cuando alguien cambia de puesto, le cambias el llavero, no cada llave.",
      },
      { type: "h2", text: "Cómo decide has_perm" },
      {
        type: "list",
        ordered: true,
        items: [
          "Si el usuario está inactivo (`is_active=False`), no tiene ningún permiso, aunque sea superusuario.",
          "Si es superusuario y está activo, tiene todos los permisos.",
          "Si no, tiene los permisos asignados a él más los de sus grupos.",
          "El usuario anónimo no tiene permisos.",
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `user.has_perm("pedidos.change_pedido")                    # uno
user.has_perms(["pedidos.view_pedido", "pedidos.change_pedido"])   # todos a la vez
user.has_module_perms("pedidos")    # ¿tiene al menos un permiso de la app pedidos?`,
        caption: "has_perms exige todos los de la lista; has_module_perms, al menos uno de esa app.",
      },
      {
        type: "check",
        question: "Marta era superusuaria y dejó la empresa, así que le pusieron `is_active=False`. ¿Qué responde `marta.has_perm(\"pedidos.view_pedido\")`?",
        options: [
          "`True`, porque los superusuarios tienen todos los permisos aunque la cuenta esté desactivada.",
          "`False`, porque un usuario inactivo no tiene ningún permiso.",
          "Depende de los grupos a los que pertenezca.",
        ],
        answer: 1,
        explanation: "La regla de inactivo va primero: un usuario con `is_active=False` no tiene permisos, sea superusuario o esté en grupos. Por eso desactivar es la forma correcta de quitarle el acceso a alguien sin borrar su historial.",
      },
      { type: "h2", text: "Proteger vistas con permisos" },
      {
        type: "code",
        lang: "python",
        code: `from django.contrib.auth.decorators import permission_required
from django.contrib.auth.mixins import PermissionRequiredMixin

@permission_required("catalogo.publicar_libro", raise_exception=True)
def publicar(request, pk):
    ...

class EditarResena(LoginRequiredMixin, UpdateView):
    model = Resena
    fields = ["texto", "puntaje"]

    def get_queryset(self):
        return Resena.objects.filter(usuario=self.request.user)   # solo las suyas`,
        caption: "Permiso por tipo de dato con el decorador; regla por dueño filtrando el queryset.",
      },
      {
        type: "p",
        text: "`raise_exception=True` responde 403 a quien ya inició sesión pero no tiene el permiso. Sin eso, Django lo manda al login otra vez y entra en un bucle confuso. Para clases existe `PermissionRequiredMixin` con el atributo `permission_required`.",
      },
      { type: "h2", text: "La regla que los permisos no cubren" },
      {
        type: "p",
        text: "Un permiso responde «¿puede editar reseñas?», no «¿puede editar **esta** reseña?». Si solo revisas `change_resena`, cualquier cliente con ese permiso podría editar la reseña de otro cambiando el número en la URL. La solución más simple es filtrar el queryset por dueño, como en `EditarResena`: la reseña ajena da 404 y ni siquiera revela que existe.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Este agujero tiene nombre: **IDOR**, acceder a datos ajenos cambiando un identificador. Es uno de los fallos de seguridad más comunes en apps reales. Cada vez que una vista busca un objeto por id, pregúntate: «¿y si el id es de otra persona?».",
      },
      {
        type: "try",
        prompt: "La vista `detalle_pedido(request, pk)` hace `get_object_or_404(Pedido, pk=pk)` y exige login. ¿Qué problema tiene y cómo lo arreglas en una línea?",
        answer: "Cualquier cliente con sesión puede ver el pedido de otro cambiando el `pk`. Se arregla buscando dentro de sus pedidos: `get_object_or_404(Pedido, pk=pk, cliente=request.user)`. El pedido ajeno da 404.",
      },
      {
        type: "check",
        question: "Ana está en el grupo «Atención», que tiene `pedidos.view_pedido` y `pedidos.change_pedido`. ¿Qué responde `ana.has_perms([\"pedidos.change_pedido\", \"pedidos.delete_pedido\"])`?",
        options: [
          "`True`, porque tiene uno de los dos.",
          "`False`, porque `has_perms` exige todos y no tiene `delete_pedido`.",
          "Error, porque los permisos que vienen de un grupo no cuentan para `has_perms` y hay que asignarlos directo.",
        ],
        answer: 1,
        explanation: "Los permisos de sus grupos sí cuentan, pero `has_perms` exige **todos** los de la lista. Como le falta `delete_pedido`, responde `False`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya controlas quién entra y qué puede hacer. En el próximo módulo vas a ir más allá de las páginas: código que corre alrededor de cada petición con el **middleware**, tareas en segundo plano y APIs.",
      },
    ],
    keyTakeaways: [
      "Django crea permisos `add`, `change`, `delete` y `view` por modelo, con formato `app.accion_modelo`.",
      "Un usuario inactivo no tiene permisos; un superusuario activo los tiene todos.",
      "Organiza el acceso con grupos por rol y responde 403 con `raise_exception=True`.",
      "Los permisos no son por objeto: filtra el queryset por dueño para evitar IDOR.",
    ],
    practice: ["django-permisos-has-perm"],
  },
];

export default lessons;
