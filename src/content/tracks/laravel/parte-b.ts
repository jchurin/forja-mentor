import type { Lesson } from "../../types";

/** Laravel (formato guiado): lecciones 9–16. Plan: docs/curriculum/laravel.md */
const lessons: Lesson[] = [
  {
    slug: "laravel-colecciones",
    title: "Colecciones: transformar resultados sin bucles",
    summary: "Encadena filter, map, groupBy y sortBy sobre colecciones de Laravel y decide qué conviene hacer en SQL y qué en PHP.",
    skillId: "laravel",
    level: "intermedio",
    minutes: 7,
    module: "Datos con Eloquent",
    objective: "encadenar `filter`, `map`, `groupBy` y `sortBy` y decidir qué hacer en SQL y qué en la colección.",
    blocks: [
      {
        type: "p",
        text: "Tienes los pedidos del mes y quieres un resumen: cuántos pedidos hubo por ciudad y el promedio gastado, sin contar los cancelados. Con `foreach` son quince líneas, tres arrays auxiliares y algún `if` anidado. Con colecciones, cuatro métodos encadenados que se leen casi como una frase.",
      },
      {
        type: "term",
        term: "Colección",
        definition: "un objeto de Laravel que envuelve una lista y te da métodos para filtrarla, transformarla y agruparla. Eloquent devuelve colecciones, y `collect($array)` crea una desde cualquier array.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una línea de producción: la bandeja de galletas pasa por una estación que descarta las quemadas, otra que las decora y otra que las separa por sabor. Cada método de la colección es una estación, y cada una entrega una bandeja nueva a la siguiente.",
      },
      { type: "h2", text: "Encadenar transformaciones" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$resumen = Pedido::whereMonth('created_at', now()->month)->get()
    ->reject(fn (Pedido $p) => $p->estado === 'cancelado')
    ->groupBy('ciudad')
    ->map(fn ($pedidos, $ciudad) => [
        'ciudad'   => $ciudad,
        'cantidad' => $pedidos->count(),
        'promedio' => round($pedidos->avg('total') / 100, 1),
    ])
    ->sortBy('ciudad')
    ->values();`,
      },
      {
        type: "list",
        items: [
          "`reject` descarta los que cumplen la condición; `filter` es lo contrario: se queda con ellos.",
          "`groupBy('ciudad')` arma una colección de grupos, una por ciudad, con la ciudad como clave.",
          "`map` transforma cada elemento; aquí, cada grupo en un resumen.",
          "`sortBy` ordena y `values()` renumera las claves desde 0.",
        ],
      },
      {
        type: "p",
        text: "Ninguno de estos métodos cambia la colección original: cada uno devuelve una nueva. Por eso puedes encadenarlos sin miedo a romper datos que usas en otro lado.",
      },
      {
        type: "check",
        question: "Tienes `$pasteles` con 10 elementos y ejecutas `$baratos = $pasteles->filter(fn ($p) => $p->precio < 100000);`. ¿Cuántos elementos tiene `$pasteles` después?",
        options: [
          "Los mismos 10: `filter` devuelve una colección nueva.",
          "Solo los baratos, porque `filter` modifica la lista.",
          "Ninguno, porque los elementos se movieron a `$baratos`.",
        ],
        answer: 0,
        explanation: "Las colecciones no se modifican al encadenar métodos: cada uno devuelve una nueva. La original queda intacta.",
      },
      { type: "h2", text: "Más herramientas del día a día" },
      {
        type: "compare",
        caption: "Métodos de colección que vas a usar seguido",
        columns: ["Método", "Qué hace"],
        rows: [
          { label: "Sacar un campo", values: ["`pluck('nombre')`", "Lista solo con ese campo de cada elemento"] },
          { label: "Indexar", values: ["`keyBy('id')`", "Usa ese campo como clave para buscar rápido"] },
          { label: "Sumar y promediar", values: ["`sum('total')` y `avg('total')`", "Calculan sobre un campo"] },
          { label: "Buscar", values: ["`first(fn ...)` y `contains(...)`", "El primero que cumple o si alguno cumple"] },
          { label: "Partir", values: ["`chunk(3)`", "Grupos de a 3, por ejemplo para filas de una grilla"] },
        ],
      },
      {
        type: "try",
        prompt: "De una colección de clientes con `nombre` y `edad`, quieres los nombres de los mayores de edad, ordenados alfabéticamente, separados por coma. Escribe la cadena de métodos.",
        answer: "`$clientes->filter(fn ($c) => $c->edad >= 18)->sortBy('nombre')->pluck('nombre')->implode(', ');` Primero filtras, después ordenas, sacas solo el nombre y lo unes en un texto.",
      },
      { type: "h2", text: "¿En SQL o en la colección?" },
      {
        type: "p",
        text: "Una colección trabaja con datos que ya están en la memoria de PHP. Si traes 100.000 pedidos para quedarte con 20, pagaste el viaje de los 100.000. La regla: lo que reduce muchas filas (filtrar, contar, sumar, paginar) va en la consulta; las colecciones, para dar forma a lo que ya trajiste.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `Pedido::all()->where('estado', 'pagado')->count()`. Parece una consulta, pero trae todos los pedidos y filtra en PHP. Lo correcto es `Pedido::where('estado', 'pagado')->count()`: la base cuenta y devuelve un solo número.",
      },
      {
        type: "check",
        question: "Necesitas el total vendido de todo el año, con 500.000 pedidos. ¿Qué escribes?",
        options: [
          "`Pedido::whereYear('created_at', 2026)->get()->sum('total')`.",
          "`Pedido::whereYear('created_at', 2026)->sum('total')`.",
          "`collect(Pedido::all())->sum('total')`.",
        ],
        answer: 1,
        explanation: "Sin `get()`, `sum` es parte de la consulta: la base suma y devuelve un número. Con `get()` primero, traes medio millón de filas a PHP para sumarlas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora cada consulta mira una sola tabla. Pero un pedido tiene un cliente, y un pastel tiene etiquetas. En la próxima lección conectas modelos entre sí con relaciones.",
      },
    ],
    keyTakeaways: [
      "Eloquent devuelve colecciones; `collect()` crea una desde cualquier array.",
      "`filter`, `map`, `groupBy` y `sortBy` se encadenan y devuelven colecciones nuevas.",
      "Filtrar, contar y sumar muchas filas va en la consulta, no en la colección.",
      "Usa las colecciones para dar forma a datos que ya trajiste.",
    ],
    practice: ["laravel-pipeline-de-colecciones"],
  },
  {
    slug: "laravel-relaciones-eloquent",
    title: "Relaciones: clientes, pedidos y etiquetas",
    summary: "Declara relaciones belongsTo, hasMany y belongsToMany en Eloquent, navega entre modelos y crea registros a través de una relación.",
    skillId: "laravel",
    level: "intermedio",
    minutes: 9,
    module: "Datos con Eloquent",
    objective: "declarar `belongsTo`, `hasMany` y `belongsToMany`, y crear registros a través de una relación.",
    blocks: [
      {
        type: "p",
        text: "En la página de un pedido quieres mostrar el nombre del cliente. El pedido guarda `cliente_id = 12`. Podrías buscar a mano `Cliente::find($pedido->cliente_id)` cada vez, pero lo natural sería escribir `$pedido->cliente->nombre`. Eso es lo que te dan las relaciones.",
      },
      {
        type: "term",
        term: "Relación",
        definition: "un método del modelo que le dice a Eloquent cómo se conectan dos tablas, para que puedas navegar de una fila a las filas relacionadas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una libreta de direcciones. El pedido tiene anotado «cliente: número 12», y la relación es saber en qué libreta buscar ese número. Tú preguntas por el cliente y Eloquent hace la búsqueda.",
      },
      { type: "h2", text: "Uno a muchos: el lado de cada tabla" },
      {
        type: "code",
        lang: "php",
        code: `<?php
class Cliente extends Model
{
    public function pedidos(): HasMany
    {
        return $this->hasMany(Pedido::class);       // pedidos.cliente_id
    }
}
class Pedido extends Model
{
    public function cliente(): BelongsTo
    {
        return $this->belongsTo(Cliente::class);    // esta tabla tiene cliente_id
    }
}`,
      },
      {
        type: "p",
        text: "Un cliente tiene muchos pedidos (`hasMany`) y cada pedido pertenece a un cliente (`belongsTo`). La pista para no confundirlas: `belongsTo` va en el modelo cuya tabla tiene la columna `cliente_id`. Laravel deduce el nombre de esa columna del nombre del método más `_id`.",
      },
      {
        type: "diagram",
        caption: "La clave foránea vive en la tabla de pedidos: por eso Pedido «pertenece a» Cliente.",
        layout: "nested",
        root: {
          label: "Cliente #12",
          sub: "hasMany: pedidos()",
          children: [
            { label: "Pedido #301", sub: "cliente_id = 12", highlight: true },
            { label: "Pedido #305", sub: "cliente_id = 12", highlight: true },
            { label: "Pedido #340", sub: "cliente_id = 12", highlight: true },
          ],
        },
      },
      {
        type: "check",
        question: "La tabla `resenas` tiene una columna `pastel_id`. ¿Qué relación declaras en el modelo `Resena`?",
        options: [
          "`hasMany(Pastel::class)`.",
          "`belongsTo(Pastel::class)`.",
          "`hasOne(Pastel::class)`.",
        ],
        answer: 1,
        explanation: "La tabla que tiene la columna `pastel_id` es la que «pertenece a». En el otro lado, `Pastel` declara `hasMany(Resena::class)`.",
      },
      { type: "h2", text: "Propiedad o método: dos formas de usarla" },
      {
        type: "p",
        text: "`$cliente->pedidos`, sin paréntesis, ejecuta la consulta y te da la colección de pedidos. `$cliente->pedidos()`, con paréntesis, te da la consulta todavía abierta, para seguir agregando condiciones: `$cliente->pedidos()->where('estado', 'pagado')->count()`.",
      },
      {
        type: "p",
        text: "Las relaciones también sirven para escribir. `$cliente->pedidos()->create([...])` crea un pedido con el `cliente_id` ya puesto. Es más cómodo y más seguro: el id no viene de un formulario que alguien podría manipular.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "En un controlador, crea a través del usuario que inició sesión: `$request->user()->pedidos()->create($datos)`. Así es imposible crear un pedido a nombre de otra persona.",
      },
      { type: "h2", text: "Muchos a muchos: pasteles y etiquetas" },
      {
        type: "p",
        text: "Un pastel puede tener varias etiquetas («sin gluten», «vegano») y cada etiqueta, muchos pasteles. Ninguna de las dos tablas puede guardar el id de la otra, así que se usa una tabla intermedia.",
      },
      {
        type: "term",
        term: "Tabla pivote",
        definition: "una tabla intermedia que solo guarda pares de ids, como `etiqueta_id` y `pastel_id`, para unir dos tablas en una relación de muchos a muchos.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// En Pastel: tabla pivote etiqueta_pastel (nombres en orden alfabético)
public function etiquetas(): BelongsToMany
{
    return $this->belongsToMany(Etiqueta::class);
}

$pastel->etiquetas()->attach($veganoId);    // agrega una
$pastel->etiquetas()->detach($veganoId);    // quita una
$pastel->etiquetas()->sync([1, 4]);         // deja exactamente esas`,
      },
      {
        type: "try",
        prompt: "En el formulario de edición, el usuario marca las etiquetas 2 y 5 y desmarca la 1, que el pastel tenía. ¿Qué método usas para guardar y por qué?",
        answer: "`$pastel->etiquetas()->sync([2, 5]);` `sync` deja en la tabla pivote exactamente esos ids: agrega los que faltan y quita los que sobran, como la 1. Con `attach` tendrías que calcular a mano qué quitar.",
      },
      {
        type: "check",
        question: "Quieres saber cuántos pedidos pagados tiene un cliente sin traerlos todos. ¿Qué escribes?",
        options: [
          "`$cliente->pedidos->where('estado', 'pagado')->count()`.",
          "`$cliente->pedidos()->where('estado', 'pagado')->count()`.",
          "`Pedido::all()->count()`.",
        ],
        answer: 1,
        explanation: "Con paréntesis la condición y el conteo van en la consulta: la base devuelve un número. Sin paréntesis, primero cargas todos los pedidos del cliente y después filtras en PHP.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las relaciones tienen una trampa famosa: en un listado de 50 pedidos, mostrar el cliente de cada uno puede disparar 51 consultas. En la próxima lección la ves, la mides y la corriges.",
      },
    ],
    keyTakeaways: [
      "`belongsTo` va en el modelo cuya tabla tiene la clave foránea; el otro lado usa `hasMany`.",
      "`$modelo->relacion` trae los datos; `$modelo->relacion()` deja la consulta abierta.",
      "Crear a través de la relación pone la clave foránea por ti y evita manipulaciones.",
      "Muchos a muchos usa una tabla pivote; `sync` deja exactamente los ids que le pasas.",
    ],
  },
  {
    slug: "laravel-n-mas-1-y-eager-loading",
    title: "El problema N+1 y la carga anticipada",
    summary: "Por qué un listado con relaciones puede disparar cientos de consultas, cómo corregirlo con with() y cómo hacer que tus tests lo detecten.",
    skillId: "laravel",
    level: "intermedio",
    minutes: 8,
    module: "Datos con Eloquent",
    objective: "detectar un N+1, corregirlo con `with()` y hacer que tus tests lo atrapen antes que producción.",
    blocks: [
      {
        type: "p",
        text: "La página de pedidos muestra 50 filas con el nombre del cliente. En tu computadora carga al instante. En producción, con la base en otro servidor, tarda dos segundos. Abres el panel de depuración y ves 51 consultas para una sola página.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ir al supermercado una vez por cada ingrediente de la receta: harina, viaje; huevos, otro viaje; azúcar, otro más. Cada viaje es corto, pero sumados te llevan la tarde. Lo sensato es llevar la lista completa y hacer un solo viaje.",
      },
      {
        type: "term",
        term: "Problema N+1",
        definition: "cuando haces 1 consulta para traer una lista y después 1 consulta más por cada elemento para traer su relación: N+1 consultas donde bastaban 2.",
      },
      { type: "h2", text: "Cómo aparece" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// MAL: 1 consulta para los pedidos + 1 por cada pedido
$pedidos = Pedido::latest()->take(50)->get();
foreach ($pedidos as $pedido) {
    echo $pedido->cliente->nombre;    // consulta aquí, 50 veces
}

// BIEN: 2 consultas en total
$pedidos = Pedido::with('cliente')->latest()->take(50)->get();
// SELECT * FROM pedidos ORDER BY created_at DESC LIMIT 50
// SELECT * FROM clientes WHERE id IN (3, 8, 15, ...)`,
        caption: "with() junta todas las búsquedas de clientes en una sola consulta con WHERE IN.",
      },
      {
        type: "p",
        text: "Por defecto, Eloquent carga una relación recién cuando la usas. Dentro de un bucle, eso significa una consulta por vuelta. `with('cliente')` le avisa de antemano: junta los `cliente_id` de los 50 pedidos, trae a todos los clientes de una vez y los reparte.",
      },
      {
        type: "term",
        term: "Carga anticipada (eager loading)",
        definition: "pedirle a Eloquent que traiga una relación junto con la lista, en una consulta extra para todos, en lugar de una por elemento. Se hace con `with()`.",
      },
      {
        type: "check",
        question: "Muestras 200 pasteles con el nombre de su categoría, sin `with()`. Varios pasteles comparten categoría. ¿Cuántas consultas se ejecutan?",
        options: [
          "2, porque Laravel se da cuenta de que las categorías se repiten y las reutiliza.",
          "201: una para los pasteles y una por cada pastel al pedir su categoría.",
          "Una sola, porque Laravel une las tablas automáticamente.",
        ],
        answer: 1,
        explanation: "Sin `with()`, cada acceso a `$pastel->categoria` es una consulta, aunque la categoría se repita. Con `with('categoria')` serían 2.",
      },
      { type: "h2", text: "Más formas de cargar" },
      {
        type: "list",
        items: [
          "Varias y anidadas: `with(['cliente', 'items.pastel'])` trae los clientes, los ítems y el pastel de cada ítem.",
          "Solo algunas columnas: `with('cliente:id,nombre')`; incluye siempre el `id`.",
          "Contar sin cargar: `withCount('pedidos')` agrega `pedidos_count` a cada cliente.",
          "Después de traer la lista: `$pedidos->load('cliente')`.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Regla práctica: si una vista o un bucle usa una relación, esa relación tiene que aparecer en el `with()` de la consulta que armó la lista.",
      },
      { type: "h2", text: "Que tus tests lo atrapen" },
      {
        type: "p",
        text: "Los N+1 no fallan: solo hacen la app lenta, y por eso pasan inadvertidos. Laravel puede convertirlos en un error visible en desarrollo y en los tests, sin afectar producción.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// app/Providers/AppServiceProvider.php
public function boot(): void
{
    // Fuera de producción: error si una relación se carga sin with()
    Model::preventLazyLoading(! $this->app->isProduction());
}`,
      },
      {
        type: "p",
        text: "Con esto, acceder a una relación no cargada en un bucle lanza una excepción en tu computadora y en los tests. Lo corriges antes de desplegar. Para ver cuántas consultas hace cada página, instala en local una barra de depuración como Laravel Debugbar o Telescope.",
      },
      {
        type: "try",
        prompt: "Una página lista clientes y, para cada uno, muestra cuántos pedidos tiene y el nombre de su ciudad (relación `ciudad`). Escribe la consulta sin N+1.",
        answer: "`Cliente::with('ciudad')->withCount('pedidos')->paginate(20);` La ciudad llega con carga anticipada y el conteo, como `pedidos_count`, sin traer los pedidos. En la vista usas `$cliente->ciudad->nombre` y `$cliente->pedidos_count`.",
      },
      {
        type: "check",
        question: "Activaste `preventLazyLoading` y un test falla con `LazyLoadingViolationException` en la vista de pedidos. ¿Qué haces?",
        options: [
          "Desactivas `preventLazyLoading`, porque es una opción de desarrollo que solo rompe los tests.",
          "Agregas la relación que pide la vista al `with()` de la consulta del controlador.",
          "Cambias el test para que no visite esa página.",
        ],
        answer: 1,
        explanation: "La excepción te está mostrando un N+1 real. La solución es cargar la relación por anticipado; desactivar el aviso solo esconde el problema hasta producción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer y escribir datos con eficiencia. El próximo módulo trata de lo que llega de los usuarios: validar formularios, iniciar sesión y decidir quién puede hacer qué.",
      },
    ],
    keyTakeaways: [
      "N+1: una consulta para la lista y otra por cada elemento al usar su relación.",
      "`with()` carga la relación de todos en una consulta extra con `WHERE IN`.",
      "`withCount` cuenta sin cargar; `load` carga después de traer la lista.",
      "`Model::preventLazyLoading()` fuera de producción convierte los N+1 en errores visibles.",
    ],
    practice: ["laravel-eager-loading-n-mas-1"],
  },
  {
    slug: "laravel-validacion",
    title: "Validar lo que llega del usuario",
    summary: "Escribe reglas de validación en Laravel, muestra los errores en el formulario con @error y old(), y entiende la respuesta 422 de una API.",
    skillId: "laravel",
    level: "intermedio",
    minutes: 8,
    module: "Formularios, usuarios y permisos",
    objective: "escribir reglas de validación, mostrar los errores en el formulario y predecir la respuesta 422 de una API.",
    blocks: [
      {
        type: "p",
        text: "El formulario de pedidos permite elegir la cantidad. Alguien escribe `-5` y tu código le devuelve dinero. Otro deja el email vacío y nunca recibe la confirmación. Todo dato que llega del navegador puede venir vacío, mal escrito o manipulado a propósito.",
      },
      {
        type: "term",
        term: "Validación",
        definition: "revisar que los datos recibidos cumplan reglas (obligatorio, número, email válido, entre 1 y 20) antes de usarlos, y rechazar la petición con mensajes claros si no las cumplen.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es el control de equipaje del aeropuerto: nada pasa a la zona de embarque sin revisión. Si algo no cumple, te lo devuelven con una explicación y no subes al avión. Revisar en la puerta del avión sería tarde.",
      },
      { type: "h2", text: "Reglas en el controlador" },
      {
        type: "code",
        lang: "php",
        code: `<?php
public function store(Request $request)
{
    $datos = $request->validate([
        'email'    => ['required', 'email'],
        'pastel'   => ['required', 'integer', 'exists:pasteles,id'],
        'cantidad' => ['required', 'integer', 'min:1', 'max:20'],
        'notas'    => ['nullable', 'string', 'max:500'],
    ]);

    $pedido = $request->user()->pedidos()->create($datos);
    return to_route('pedidos.show', $pedido);
}`,
      },
      {
        type: "p",
        text: "Cada campo tiene una lista de reglas. `exists:pasteles,id` revisa que el pastel exista en la tabla. `nullable` permite dejar el campo vacío. Si algo falla, Laravel corta ahí: tu código de abajo no se ejecuta.",
      },
      {
        type: "list",
        items: [
          "`min` y `max` miden el valor si el campo tiene la regla `integer` o `numeric`, y la cantidad de caracteres si es texto.",
          "Laravel recorta los espacios y convierte los textos vacíos en `null` antes de validar.",
          "`validate()` devuelve solo los campos con reglas: los demás se descartan.",
        ],
      },
      {
        type: "check",
        question: "Las reglas de `notas` son `['nullable', 'string', 'max:500']`. ¿Qué pasa si el formulario se envía con notas vacías?",
        options: [
          "Falla con «El campo notas es obligatorio», porque está vacío.",
          "Pasa: el texto vacío se convierte en `null` y `nullable` lo permite.",
          "Falla porque un texto vacío no cuenta como `string` válido para la regla `string` de Laravel.",
        ],
        answer: 1,
        explanation: "Laravel convierte el texto vacío en `null` antes de validar, y `nullable` acepta `null`. Si quisieras que fuera obligatorio, usarías `required`.",
      },
      { type: "h2", text: "Qué ve el usuario cuando algo falla" },
      {
        type: "p",
        text: "En un formulario web, Laravel vuelve a la página anterior con los errores y los valores que el usuario escribió. En Blade los muestras con `@error` y recuperas lo escrito con `old()`, así nadie tiene que completar todo de nuevo.",
      },
      {
        type: "code",
        lang: "blade",
        code: `<form method="POST" action="{{ route('pedidos.store') }}">
    @csrf
    <label for="cantidad">Cantidad</label>
    <input id="cantidad" name="cantidad" value="{{ old('cantidad') }}">
    @error('cantidad') <p class="error">{{ $message }}</p> @enderror
    <button>Pedir</button>
</form>`,
        caption: "@csrf agrega el token de seguridad del formulario; lo verás en la lección de seguridad.",
      },
      {
        type: "p",
        text: "En una API no hay página a la que volver. Si el cliente envía la cabecera `Accept: application/json`, Laravel responde con estado **422** y un JSON con un `message` y un objeto `errors` con los mensajes de cada campo.",
      },
      {
        type: "term",
        term: "422 Unprocessable Content",
        definition: "el código HTTP que dice «entendí tu petición, pero los datos no son válidos». Es la respuesta estándar de Laravel cuando falla la validación en una API.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico en APIs: el cliente no envía `Accept: application/json` y, en lugar del 422, recibe una redirección a una página HTML. Si tu app móvil «recibe HTML raro», revisa esa cabecera primero.",
      },
      {
        type: "try",
        prompt: "Un formulario de registro pide nombre (entre 2 y 80 caracteres), email válido, edad opcional (entero, al menos 18) y un plan que solo puede ser «basico» o «pro». Escribe las reglas.",
        answer: "`'nombre' => ['required', 'string', 'min:2', 'max:80'], 'email' => ['required', 'email'], 'edad' => ['nullable', 'integer', 'min:18'], 'plan' => ['required', Rule::in(['basico', 'pro'])]`. `Rule::in` (o el texto `in:basico,pro`) limita a una lista de valores.",
      },
      {
        type: "check",
        question: "El formulario envía `cantidad=3` y un campo extra `descuento=100` que tú no pusiste. Validas solo `cantidad` y guardas lo que devuelve `validate()`. ¿Qué pasa con el descuento?",
        options: [
          "Se guarda, porque llegó en la petición y la columna existe en la tabla.",
          "Se descarta: `validate()` devuelve solo los campos que tienen reglas.",
          "La validación falla con 422 por el campo extra no declarado.",
        ],
        answer: 1,
        explanation: "Por eso conviene guardar siempre lo que devuelve `validate()` y nunca `$request->all()`: los campos que no validaste no llegan a la base.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con diez campos y reglas especiales, el controlador se llena de validación. En la próxima lección la mueves a su propia clase, junto con los mensajes y la autorización.",
      },
    ],
    keyTakeaways: [
      "Todo dato del navegador se valida antes de usarlo; si falla, tu código no se ejecuta.",
      "En formularios, `@error` y `old()` muestran los errores y conservan lo escrito.",
      "En APIs, Laravel responde 422 en JSON si el cliente envía `Accept: application/json`.",
      "Guarda solo lo que devuelve `validate()`: los campos sin reglas se descartan.",
    ],
    practice: ["laravel-reglas-de-validacion"],
  },
  {
    slug: "laravel-form-requests",
    title: "Form Requests: la validación en su propia clase",
    summary: "Mueve reglas, mensajes y autorización a un Form Request, valida unique al editar sin falsos errores y normaliza datos antes de validar.",
    skillId: "laravel",
    level: "intermedio",
    minutes: 7,
    module: "Formularios, usuarios y permisos",
    objective: "mover reglas, mensajes y autorización a un Form Request y validar `unique` al editar sin falsos errores.",
    blocks: [
      {
        type: "p",
        text: "El método `update` de pasteles tiene 25 líneas de reglas, mensajes en español y una comprobación de permisos antes de llegar a lo importante. Y el mismo formulario se usa en la API, donde copiaste todo otra vez. Las reglas merecen su propio lugar.",
      },
      {
        type: "term",
        term: "Form Request",
        definition: "una clase dedicada a validar y autorizar una petición concreta. Laravel la ejecuta antes de llamar a tu controlador: si tu método corre, los datos ya son válidos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el formulario de admisión de una clínica que completas en recepción. Cuando llegas al consultorio, el médico ya tiene tus datos revisados y no pierde tiempo preguntándolos.",
      },
      { type: "h2", text: "Crear y usar un Form Request" },
      {
        type: "code",
        lang: "php",
        caption: "Se crea con php artisan make:request ActualizarPastelRequest.",
        code: `class ActualizarPastelRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('update', $this->route('pastel'));
    }
    public function rules(): array
    {
        return [
            'nombre' => ['required', 'string', 'max:120'],
            'slug'   => ['required', Rule::unique('pasteles')->ignore($this->route('pastel'))],
            'precio' => ['required', 'integer', 'min:0'],
        ];
    }
}`,
      },
      {
        type: "p",
        text: "En el controlador, cambias `Request` por tu clase: `update(ActualizarPastelRequest $request, Pastel $pastel)`. Laravel primero llama a `authorize()`: si devuelve `false`, responde 403. Después aplica `rules()`. Si todo pasa, `$request->validated()` tiene los datos limpios.",
      },
      {
        type: "check",
        question: "`authorize()` devuelve `false` para el usuario actual. ¿Qué ocurre?",
        options: [
          "Se valida igual y el controlador decide qué hacer con el usuario.",
          "Laravel responde 403 (prohibido) y tu controlador no se ejecuta.",
          "Laravel redirige al login siempre, aunque haya sesión.",
        ],
        answer: 1,
        explanation: "La autorización va antes que la validación. Si falla, la respuesta es 403 y ni siquiera se revisan los campos. Si tu Form Request no necesita permisos, `authorize()` puede devolver `true`.",
      },
      { type: "h2", text: "El falso error de unique al editar" },
      {
        type: "p",
        text: "Al crear, `unique:pasteles,slug` impide repetir un slug. Al editar, el pastel que estás editando ya tiene ese slug guardado, así que la regla lo encuentra y falla aunque no cambiaste nada. `ignore()` le dice que no cuente a ese mismo pastel.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca armes `ignore()` con un id que venga del formulario: alguien podría enviar el id de otro pastel y saltarse la regla. Usa el modelo de la ruta, como en el ejemplo: `$this->route('pastel')`.",
      },
      {
        type: "compare",
        caption: "Validar en el controlador o en un Form Request",
        columns: ["En el controlador", "Form Request"],
        rows: [
          { label: "Ideal para", values: ["Dos o tres campos simples", "Formularios con muchas reglas o permisos"] },
          { label: "Reutilizar", values: ["Copiando las reglas", "Usando la misma clase en web y API"] },
          { label: "Autorización", values: ["Aparte, en el método", "Junto a las reglas, en `authorize()`"] },
          { label: "Mensajes propios", values: ["Segundo argumento de `validate`", "Método `messages()`"] },
        ],
      },
      { type: "h2", text: "Mensajes y datos prolijos" },
      {
        type: "list",
        items: [
          "`messages()` cambia un mensaje: `['slug.unique' => 'Ya existe un pastel con ese nombre.']`.",
          "`attributes()` traduce el nombre del campo en los mensajes: `['precio' => 'precio en centavos']`.",
          "`prepareForValidation()` ajusta los datos antes de validar, por ejemplo generar el slug desde el nombre.",
          "Para los mensajes en español de todas las reglas, `php artisan lang:publish` crea los archivos de idioma.",
        ],
      },
      {
        type: "try",
        prompt: "Quieres que el slug se genere solo a partir del nombre si el usuario lo deja vacío. ¿En qué método del Form Request lo harías y con qué función?",
        answer: "En `prepareForValidation()`: `$this->merge(['slug' => Str::slug($this->input('slug') ?: $this->input('nombre', ''))]);` Se ejecuta antes de las reglas, así `unique` revisa el slug ya generado.",
      },
      {
        type: "check",
        question: "Dos clientes envían a la vez un registro con el mismo email. Los dos pasan la regla `unique`. ¿Qué te protege de que queden duplicados?",
        options: [
          "Nada más: la regla `unique` ya revisó la tabla antes de guardar.",
          "Un índice único en la base de datos, creado en la migración.",
          "Poner la regla `unique` dos veces en el Form Request.",
        ],
        answer: 1,
        explanation: "La validación consulta y después guarda; entre esos dos pasos puede colarse otra petición. Solo un índice `unique()` en la base garantiza que no haya duplicados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El Form Request revisa cada petición antes del controlador. Hay otro mecanismo que revisa grupos enteros de rutas, por ejemplo «solo usuarios con sesión»: el middleware.",
      },
    ],
    keyTakeaways: [
      "Un Form Request valida y autoriza antes de que corra tu controlador.",
      "Si `authorize()` devuelve `false`, la respuesta es 403 y no se valida nada.",
      "Al editar, usa `Rule::unique(...)->ignore()` con el modelo de la ruta.",
      "La validación no reemplaza a los índices únicos de la base de datos.",
    ],
  },
  {
    slug: "laravel-middleware",
    title: "Middleware: controles antes de llegar al controlador",
    summary: "Protege grupos de rutas con middleware como auth y throttle, entiende en qué orden se ejecutan y escribe un middleware propio.",
    skillId: "laravel",
    level: "intermedio",
    minutes: 8,
    module: "Formularios, usuarios y permisos",
    objective: "proteger grupos de rutas con `auth` y `throttle` y escribir un middleware propio.",
    blocks: [
      {
        type: "p",
        text: "El panel de la pastelería tiene doce páginas y todas deben exigir que el usuario haya iniciado sesión. Podrías revisarlo al principio de cada método, pero el día que agregues la página trece y lo olvides, cualquiera podrá entrar.",
      },
      {
        type: "term",
        term: "Middleware",
        definition: "una capa que envuelve la petición antes y después de tu controlador. Puede dejarla pasar, cortarla (por ejemplo con un 403 o una redirección) o modificar la respuesta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los controles de un estadio: primero revisan tu entrada, después tu bolso, recién ahí llegas a tu asiento. Cualquier control puede frenarte. Y a la salida, pasas por los mismos puntos en sentido contrario.",
      },
      { type: "h2", text: "Proteger un grupo de rutas" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// routes/web.php
Route::middleware(['auth', 'verified'])->prefix('panel')->group(function () {
    Route::resource('pasteles', PastelController::class);
    Route::get('/ventas', VentasController::class);
});

Route::post('/login', [LoginController::class, 'store'])
    ->middleware('throttle:5,1');     // máximo 5 intentos por minuto`,
      },
      {
        type: "list",
        items: [
          "`auth`: si no hay sesión, redirige al login (o responde 401 en una API).",
          "`verified`: exige que el usuario haya confirmado su email.",
          "`throttle:5,1`: limita a 5 peticiones por minuto; al pasarse, responde 429.",
          "`can:update,pastel`: revisa un permiso; lo verás con las policies.",
        ],
      },
      {
        type: "check",
        question: "Agregas una ruta nueva `/panel/reportes` dentro del grupo de arriba. ¿Qué necesitas hacer para que exija sesión?",
        options: [
          "Revisar `auth()->check()` al principio del método.",
          "Nada: al estar dentro del grupo, hereda `auth` y `verified`.",
          "Registrarla también en `bootstrap/app.php`.",
        ],
        answer: 1,
        explanation: "Esa es la ventaja de los grupos: el control vive en un solo lugar y toda ruta nueva lo hereda. Así olvidarlo es mucho más difícil.",
      },
      { type: "h2", text: "El orden importa" },
      {
        type: "diagram",
        caption: "La petición atraviesa las capas en orden y la respuesta vuelve por las mismas capas al revés. Cualquiera puede cortar el camino.",
        layout: "flow",
        nodes: [
          { label: "Petición", sub: "POST /panel/pasteles" },
          { label: "Middleware web", sub: "sesión, cookies, CSRF" },
          { label: "auth", sub: "¿inició sesión?", highlight: true },
          { label: "verified", sub: "¿confirmó su email?" },
          { label: "Controlador", sub: "store()" },
        ],
      },
      {
        type: "p",
        text: "Todas las rutas de `routes/web.php` pasan antes por el grupo `web`, que maneja la sesión, las cookies y la protección de formularios. Las de `routes/api.php` pasan por el grupo `api`, que no usa sesión: está pensado para clientes con tokens.",
      },
      { type: "h2", text: "Tu propio middleware" },
      {
        type: "p",
        text: "Supón que algunas páginas son solo para clientes con plan mayorista. Creas el middleware con `php artisan make:middleware SoloMayoristas` y escribes la regla en `handle`.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
class SoloMayoristas
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->user()?->es_mayorista) {
            return redirect()->route('planes')->with('aviso', 'Necesitas el plan mayorista.');
        }

        return $next($request);   // deja pasar a la siguiente capa
    }
}
// Uso: Route::get('/precios-mayoristas', ...)->middleware(SoloMayoristas::class);`,
      },
      {
        type: "p",
        text: "`$next($request)` es «seguir adelante»: pasa la petición a la siguiente capa y te devuelve su respuesta. Si no lo llamas, cortas el camino. Para usar un nombre corto como `'mayorista'`, registra un alias en `bootstrap/app.php` con `$middleware->alias([...])`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: un middleware que olvida `return $next($request)` en el camino feliz. La petición no llega al controlador y el usuario ve una página en blanco. Si un middleware no corta, siempre devuelve lo que te da `$next`.",
      },
      {
        type: "try",
        prompt: "El formulario «Recuperar contraseña» recibe ataques de bots que prueban miles de emails. ¿Qué agregarías a su ruta y qué recibiría un bot al pasarse?",
        answer: "Un límite de tasa: `->middleware('throttle:3,1')` (3 intentos por minuto) o un limitador con nombre definido con `RateLimiter::for`. Al pasarse, el bot recibe 429 Too Many Requests. Aplícalo también al login y al registro.",
      },
      {
        type: "check",
        question: "Un middleware revisa algo y, si está todo bien, ejecuta `$next($request);` pero sin `return`. ¿Qué pasa?",
        options: [
          "Funciona igual: el `return` es opcional, porque Laravel toma la respuesta del controlador por su cuenta.",
          "El controlador corre, pero la respuesta se pierde y el navegador recibe una respuesta vacía o un error.",
          "Laravel lo detecta al registrar el middleware y agrega el `return` por ti.",
        ],
        answer: 1,
        explanation: "`$next` devuelve la respuesta del resto de la cadena. Si no la devuelves, Laravel no tiene qué enviar al navegador. Es un bug fácil de cometer y difícil de ver.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Usaste `auth` sin preguntarte cómo sabe Laravel quién eres. En la próxima lección ves el login por dentro: sesiones, cookies y cómo se guardan las contraseñas.",
      },
    ],
    keyTakeaways: [
      "Un middleware envuelve la petición: la deja pasar, la corta o cambia la respuesta.",
      "Aplica `auth`, `verified` y `throttle` a grupos de rutas para no olvidar ninguna.",
      "Las capas se ejecutan en orden de ida y al revés de vuelta.",
      "En un middleware propio, devuelve siempre `$next($request)` cuando no cortas.",
    ],
  },
  {
    slug: "laravel-autenticacion",
    title: "Login, sesiones y contraseñas",
    summary: "Cómo inicia sesión un usuario en Laravel: starter kits, Auth::attempt, sesiones con cookies, contraseñas con hash y protección del login.",
    skillId: "laravel",
    level: "intermedio",
    minutes: 9,
    module: "Formularios, usuarios y permisos",
    objective: "explicar cómo inicia sesión un usuario en Laravel, qué hace un starter kit y cómo se guardan las contraseñas.",
    blocks: [
      {
        type: "p",
        text: "Tu pastelería necesita cuentas: los clientes se registran, inician sesión y ven sus pedidos. Parece simple, hasta que piensas en todo lo que puede salir mal: contraseñas robadas, sesiones secuestradas, bots que prueban miles de claves. Laravel resuelve casi todo eso por ti.",
      },
      {
        type: "term",
        term: "Autenticación",
        definition: "comprobar quién es el usuario, por ejemplo con su email y contraseña. No confundir con autorización, que decide qué puede hacer.",
      },
      { type: "h2", text: "El camino corto: un starter kit" },
      {
        type: "p",
        text: "Al crear el proyecto, `laravel new` te ofrece un starter kit: un punto de partida con login, registro, recuperación de contraseña y verificación de email ya hechos y probados. Hay versiones con React, Vue o Livewire. Para la mayoría de las apps, es la mejor forma de empezar.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Un starter kit copia el código a tu proyecto: no es una caja cerrada. Puedes leerlo, cambiarle el diseño y adaptarlo. Leerlo es además una gran forma de aprender cómo trabaja un equipo de Laravel.",
      },
      { type: "h2", text: "Qué pasa cuando inicias sesión" },
      {
        type: "term",
        term: "Sesión",
        definition: "información que el servidor recuerda de un visitante entre una petición y otra, como «este es el usuario 12». El navegador guarda solo una cookie con el identificador.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la pulsera de un festival. En la entrada muestras tu documento una vez y te ponen la pulsera; después, para entrar a cada escenario, solo muestras la pulsera. La cookie de sesión es esa pulsera: si alguien te la roba, puede pasar por ti. Por eso se protege tanto.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
public function store(Request $request)
{
    $credenciales = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required'],
    ]);

    if (! Auth::attempt($credenciales, $request->boolean('recordarme'))) {
        return back()->withErrors(['email' => 'Email o contraseña incorrectos.'])->onlyInput('email');
    }

    $request->session()->regenerate();     // nueva pulsera tras el login
    return redirect()->intended('/panel');
}`,
      },
      {
        type: "p",
        text: "`Auth::attempt` busca al usuario por email y compara la contraseña con la guardada. Si coinciden, lo deja en la sesión. `regenerate()` cambia el identificador de sesión: si alguien había plantado uno antes del login, queda inútil. `intended` lleva al usuario a la página que quería ver antes del login.",
      },
      {
        type: "check",
        question: "¿Por qué el mensaje de error dice «Email o contraseña incorrectos» y no «Ese email no existe»?",
        options: [
          "Porque es más corto y entra mejor en la pantalla del celular.",
          "Para no revelar qué emails tienen cuenta: un atacante podría usarlo para armar una lista de usuarios.",
          "Porque Laravel no sabe cuál de los dos falló: `Auth::attempt` solo devuelve `false`.",
        ],
        answer: 1,
        explanation: "Si el mensaje distingue los casos, cualquiera puede averiguar quién es cliente de tu tienda. El mismo mensaje para los dos casos no le da esa pista.",
      },
      { type: "h2", text: "Las contraseñas nunca se guardan" },
      {
        type: "term",
        term: "Hash de contraseña",
        definition: "una transformación de una sola vía: de la contraseña sale un texto que no permite recuperarla. Para comprobarla, se transforma lo que escribe el usuario y se comparan los resultados.",
      },
      {
        type: "p",
        text: "Laravel usa bcrypt o Argon2, algoritmos lentos a propósito para que probar millones de claves robadas sea carísimo. El modelo `User` trae el cast `'password' => 'hashed'`: al asignar una contraseña se guarda ya transformada. Para comprobarla a mano existe `Hash::check($texto, $hash)`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca guardes contraseñas en texto plano ni con `md5` o `sha1`: son rápidos de atacar. Y limita los intentos de login con `throttle`: sin límite, un bot puede probar miles de contraseñas por minuto.",
      },
      {
        type: "compare",
        caption: "Lo que trae un starter kit y lo que te toca a ti",
        columns: ["Ya resuelto", "Tu responsabilidad"],
        rows: [
          { label: "Contraseñas", values: ["Hash con bcrypt o Argon2", "Exigir un largo mínimo razonable"] },
          { label: "Sesión", values: ["Cookie cifrada y regenerada al entrar", "HTTPS y cookies seguras en producción"] },
          { label: "Intentos", values: ["Límite de intentos en el login", "Aplicarlo a cualquier otro formulario sensible"] },
          { label: "Email", values: ["Verificación y recuperación", "Configurar un servicio que envíe los emails"] },
        ],
      },
      {
        type: "try",
        prompt: "Al cerrar sesión, ¿qué tres cosas deberías hacer para que la cookie vieja no sirva más?",
        answer: "`Auth::logout()` para sacar al usuario, `$request->session()->invalidate()` para borrar la sesión y `$request->session()->regenerateToken()` para renovar el token de los formularios. Los starter kits ya lo hacen así.",
      },
      {
        type: "check",
        question: "Una app móvil y otra empresa quieren usar tu tienda por API. ¿Les sirve la sesión con cookie que acabas de ver?",
        options: [
          "Sí: funciona igual que un navegador, porque cualquier cliente HTTP guarda cookies.",
          "No es lo ideal: para clientes que no son tu propio sitio web se usan tokens de API.",
          "No: Laravel no permite APIs con usuarios, solo páginas con sesión iniciada desde el navegador.",
        ],
        answer: 1,
        explanation: "Las cookies de sesión están pensadas para el navegador en tu dominio. Las apps móviles y las integraciones usan tokens, que se emiten, se limitan y se revocan uno por uno.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En la próxima lección armas una API para la app móvil con Sanctum: tokens con permisos, expiración y revocación, y respuestas JSON con la forma que tú decides.",
      },
    ],
    keyTakeaways: [
      "Un starter kit te da login, registro y recuperación de contraseña listos para adaptar.",
      "La sesión recuerda al usuario con una cookie; regenérala después del login.",
      "Las contraseñas se guardan con hash lento (bcrypt o Argon2), nunca en texto plano.",
      "Usa el mismo mensaje para email inexistente y contraseña incorrecta, y limita los intentos.",
    ],
  },
  {
    slug: "laravel-api-con-sanctum",
    title: "Una API con tokens de Sanctum",
    summary: "Emite, limita y revoca tokens de API con Laravel Sanctum, protege rutas con auth:sanctum y da forma al JSON con API Resources.",
    skillId: "laravel",
    level: "intermedio",
    minutes: 9,
    module: "Formularios, usuarios y permisos",
    objective: "emitir y revocar tokens de API con Sanctum y dar forma al JSON con API Resources.",
    blocks: [
      {
        type: "p",
        text: "La pastelería lanza una app móvil. La app no navega páginas: pide datos en JSON y necesita demostrar en cada petición quién es el usuario. Además, si alguien pierde el teléfono, tiene que poder cortar el acceso de ese dispositivo sin cambiar su contraseña.",
      },
      {
        type: "term",
        term: "Token de API",
        definition: "una clave larga y secreta que se entrega al cliente después del login. El cliente la envía en cada petición, en la cabecera `Authorization: Bearer ...`, para identificarse.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un token es como una llave de hotel: te la dan en recepción, abre solo ciertas puertas, vence al terminar tu estadía y, si la pierdes, la desactivan sin cambiar la cerradura de todo el hotel.",
      },
      {
        type: "term",
        term: "Sanctum",
        definition: "el paquete oficial de Laravel para autenticar APIs y frontends propios. Emite tokens de API y también permite que un frontend propio en tu dominio, por ejemplo hecho con React, use la sesión con cookies.",
      },
      { type: "h2", text: "Instalar y emitir un token" },
      {
        type: "p",
        text: "`php artisan install:api` crea `routes/api.php`, instala Sanctum y agrega la tabla donde se guardan los tokens. El modelo `User` necesita el trait `HasApiTokens`. Después, una ruta de login devuelve el token.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// routes/api.php: todas las rutas reciben el prefijo /api
Route::post('/tokens', function (Request $request) {
    $datos = $request->validate(['email' => 'required|email', 'password' => 'required', 'dispositivo' => 'required']);
    $user = User::where('email', $datos['email'])->first();

    if (! $user || ! Hash::check($datos['password'], $user->password)) {
        throw ValidationException::withMessages(['email' => 'Credenciales incorrectas.']);
    }

    $token = $user->createToken($datos['dispositivo'], ['pedidos:leer'], now()->addDays(30));
    return ['token' => $token->plainTextToken];
})->middleware('throttle:5,1');`,
      },
      {
        type: "p",
        text: "`createToken` recibe un nombre (el dispositivo), una lista de permisos y una fecha de vencimiento. Sanctum guarda en la base solo un hash del token: el texto completo se muestra esta única vez. Si las credenciales no coinciden, `ValidationException` responde como un error de validación: 422 con el mensaje en `errors`.",
      },
      {
        type: "check",
        question: "Un cliente pide «ver de nuevo» su token porque lo borró de la app. ¿Qué haces?",
        options: [
          "Lo buscas en la tabla `personal_access_tokens`, donde quedó guardado, y se lo mandas por email.",
          "No se puede recuperar: la base guarda solo un hash. Revocas el viejo y emites uno nuevo.",
          "Le das el token de otro dispositivo suyo, que sigue siendo válido.",
        ],
        answer: 1,
        explanation: "Igual que con las contraseñas, guardar solo el hash significa que un robo de la base no entrega tokens usables. La salida es emitir uno nuevo.",
      },
      { type: "h2", text: "Proteger rutas y revocar" },
      {
        type: "code",
        lang: "php",
        code: `<?php
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/yo', fn (Request $r) => $r->user());
    Route::get('/pedidos', [PedidoController::class, 'index'])
        ->middleware('abilities:pedidos:leer');
    Route::delete('/tokens/actual', fn (Request $r) => $r->user()->currentAccessToken()->delete());
});`,
      },
      {
        type: "list",
        items: [
          "`auth:sanctum` exige un token válido; sin él, responde 401.",
          "`abilities:pedidos:leer` exige ese permiso en el token; registra el alias en `bootstrap/app.php`.",
          "Borrar `currentAccessToken()` cierra la sesión de ese dispositivo; `$user->tokens()->delete()`, de todos.",
        ],
      },
      { type: "h2", text: "La forma del JSON: API Resources" },
      {
        type: "p",
        text: "Si devuelves un modelo directo, el JSON muestra todas sus columnas, tal como están en la base. Mañana renombras una columna y la app móvil se rompe. O peor: agregas una columna interna y queda publicada.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// php artisan make:resource PedidoResource
class PedidoResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'      => $this->id,
            'total'   => $this->total / 100,
            'estado'  => $this->estado,
            'cliente' => new ClienteResource($this->whenLoaded('cliente')),
        ];
    }
}
// En el controlador: return PedidoResource::collection($pedidos);`,
        caption: "El resource define el contrato público; whenLoaded evita consultas extra si la relación no se cargó.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No devuelvas `User` u otros modelos sensibles sin un resource: es fácil publicar sin querer campos como `es_admin` o datos personales. Y versiona la API desde el principio (`/api/v1/...`) si la usan apps que no actualizas al instante.",
      },
      {
        type: "try",
        prompt: "La app de un repartidor solo debe poder ver y marcar como entregados sus pedidos, nunca crear ni borrar. ¿Qué permisos le darías a su token y cómo los exigirías?",
        answer: "Emite el token con `['pedidos:leer', 'pedidos:entregar']` y protege cada ruta con `abilities:` y el permiso que corresponde. Además, en el controlador filtra por el repartidor: el permiso dice qué tipo de acción puede hacer, no sobre qué pedidos.",
      },
      {
        type: "check",
        question: "Tu frontend es una SPA (una app de una sola página) hecha en React y servida desde tu mismo dominio. ¿Qué modo de Sanctum conviene?",
        options: [
          "Tokens de API guardados en `localStorage`, que es el modo de Sanctum pensado para SPA.",
          "La autenticación por cookie de sesión, que Sanctum también ofrece para frontends propios.",
          "Ninguno: las SPA no pueden autenticarse con Sanctum y necesitan otro paquete.",
        ],
        answer: 1,
        explanation: "Para tu propio frontend en tu dominio, la cookie de sesión `HttpOnly` con protección CSRF es más segura: un script malicioso no puede leerla. Los tokens son para apps móviles e integraciones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes quién hace cada petición. Falta decidir qué puede hacer: que un cliente vea sus pedidos pero no los de otro. Eso es autorización, y es la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Sanctum emite tokens con nombre, permisos y vencimiento; se guarda solo su hash.",
      "`auth:sanctum` protege rutas de API; borrar un token corta el acceso de ese dispositivo.",
      "Los API Resources definen el JSON público y desacoplan la API de las columnas.",
      "Para tu propia SPA en tu dominio, usa la autenticación por cookie de Sanctum.",
    ],
  },
];

export default lessons;
