import type { Track } from "../types";

const track: Track = {
  slug: "laravel",
  title: "Laravel de cero a producción",
  description:
    "Construye aplicaciones y APIs con Laravel 11/12: rutas, Eloquent sin N+1, validación, autenticación con Sanctum, colas, caché, testing con Pest y despliegue seguro.",
  kind: "tecnologia",
  icon: "🔺",
  skillIds: ["laravel"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "laravel-arquitectura-y-ciclo-de-peticion",
      title: "Laravel por dentro: estructura del proyecto y ciclo de una petición",
      summary:
        "Instala Laravel 11/12, entiende su estructura simplificada, el archivo bootstrap/app.php, Artisan y el recorrido de una petición hasta la respuesta.",
      skillId: "laravel",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Laravel es el framework PHP más usado del mundo. Su propuesta es la **productividad con buenas prácticas**: viene con enrutamiento, ORM, colas, caché, autenticación, testing y un ecosistema oficial enorme, todo con una API coherente. Antes de escribir rutas, merece la pena entender cómo está organizado un proyecto y qué pasa cuando llega una petición, porque eso te permitirá saber dónde poner cada pieza.",
        },
        { type: "h2", text: "Crear un proyecto" },
        {
          type: "code",
          lang: "bash",
          code: String.raw`# Requiere PHP 8.2+ y Composer
composer global require laravel/installer
laravel new tienda          # pregunta por starter kit, base de datos y framework de tests

cd tienda
php artisan serve           # http://127.0.0.1:8000
php artisan about           # versión, drivers y entorno en uso
php artisan route:list      # todas las rutas registradas`,
        },
        {
          type: "p",
          text: "Desde Laravel 11 el esqueleto es mucho más **ligero**: desaparecieron el `Http/Kernel.php`, varios service providers y archivos de configuración que casi nadie tocaba. Laravel 12 mantuvo esa estructura con muy pocos cambios incompatibles y renovó los *starter kits* (React, Vue o Livewire) para tener autenticación lista desde el primer minuto. La base de datos por defecto en desarrollo es SQLite, así que puedes empezar sin instalar un servidor de base de datos.",
        },
        { type: "h2", text: "La estructura que importa" },
        {
          type: "list",
          items: [
            "`app/`: tu código. `Http/Controllers`, `Models`, y las carpetas que crees (`Actions`, `Services`, `Jobs`, `Policies`...).",
            "`bootstrap/app.php`: configura la aplicación: archivos de rutas, middleware y manejo de excepciones.",
            "`config/`: configuración que lee variables de entorno con `env()`. Solo debes llamar a `env()` dentro de estos archivos.",
            "`database/`: migraciones, factories y seeders.",
            "`routes/`: `web.php` y `console.php`; `api.php` se añade con `php artisan install:api`.",
            "`resources/views`: plantillas Blade. `public/`: la única carpeta expuesta a la web, con `index.php`.",
            "`.env`: secretos y configuración por entorno. **Nunca** se sube al repositorio.",
          ],
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// bootstrap/app.php (Laravel 11/12)
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',                       // endpoint de salud para balanceadores
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->trustProxies(at: '*');  // detrás de un balanceador con TLS
    })
    ->withExceptions(function (Exceptions $exceptions) {
        $exceptions->dontReport(App\Exceptions\PagoRechazado::class);
    })
    ->create();`,
          caption: "Todo lo que antes estaba repartido en Kernels y providers ahora se configura aquí.",
        },
        { type: "h2", text: "El ciclo de vida de una petición" },
        {
          type: "list",
          ordered: true,
          items: [
            "El servidor web envía la petición a `public/index.php`, que carga el autoloader de Composer y crea la aplicación desde `bootstrap/app.php`.",
            "Se registran y arrancan los **service providers**: configuran el contenedor de servicios, la base de datos, la caché, los eventos, etc.",
            "El kernel HTTP pasa la petición por el **middleware global** (mantenimiento, tamaño de POST, proxies de confianza, recorte de strings).",
            "El **router** busca la ruta que coincide y ejecuta el middleware de su grupo (`web` incluye sesión, cookies cifradas y verificación CSRF).",
            "Se resuelve el controlador desde el contenedor (inyectando sus dependencias) y se ejecuta la acción.",
            "Lo que devuelvas (una vista, un array, un modelo, una `Response`) se convierte en respuesta HTTP y recorre el middleware de vuelta.",
            "Tras enviar la respuesta se ejecutan los middleware *terminables* y las tareas diferidas.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Si devuelves un array o un modelo Eloquent desde una ruta, Laravel lo convierte automáticamente en JSON con la cabecera `Content-Type: application/json`.",
        },
        { type: "h2", text: "Artisan, tu herramienta diaria" },
        {
          type: "p",
          text: "Artisan es la consola de Laravel. Genera código (`make:model Producto -mfc` crea modelo, migración, factory y controlador), ejecuta migraciones, lanza workers de colas, limpia cachés y abre **Tinker**, un REPL donde puedes probar consultas Eloquent con los datos reales de tu entorno local. Usa `php artisan list` para ver todos los comandos y `php artisan help make:model` para sus opciones.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Con `php artisan config:cache` (habitual en producción) las llamadas a `env()` fuera de `config/` devuelven `null`. Lee siempre la configuración con `config('servicio.clave')`.",
        },
        { type: "h2", text: "El ecosistema oficial" },
        {
          type: "p",
          text: "Parte del valor de Laravel está en su ecosistema mantenido por el mismo equipo: **Sail** (entorno Docker para desarrollo), **Herd** (entorno nativo para macOS y Windows), **Pint** (formateador de código), **Horizon** (panel de colas), **Pulse** (métricas), **Telescope** (depuración), **Reverb** (WebSockets), **Octane** (servidor de alto rendimiento) y **Cloud**, **Forge** y **Vapor** para desplegar. No necesitas aprenderlos todos al principio, pero saber que existen evita reinventar piezas que ya están resueltas y probadas por miles de equipos.",
        },
      ],
      keyTakeaways: [
        "Laravel 11/12 usa un esqueleto simplificado configurado desde `bootstrap/app.php`.",
        "Toda petición entra por `public/index.php`, pasa por providers, middleware, router y controlador.",
        "Usa `env()` solo en `config/` y lee valores con `config()` en el resto del código.",
        "Artisan genera código, ejecuta tareas y ofrece Tinker para explorar tu aplicación.",
      ],
    },
    {
      slug: "laravel-rutas-controladores-y-middleware",
      title: "Rutas, controladores y middleware en Laravel",
      summary:
        "Define rutas con parámetros y restricciones, usa route model binding y controladores de recursos, y protege grupos de rutas con middleware.",
      skillId: "laravel",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Las rutas son la puerta de entrada a tu aplicación: asocian un método HTTP y una URI con el código que responde. En Laravel se definen de forma declarativa y expresiva, y se combinan con controladores para organizar la lógica y con middleware para aplicar reglas transversales como autenticación o límites de tasa.",
        },
        { type: "h2", text: "Rutas y parámetros" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// routes/web.php
use App\Http\Controllers\ProductoController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => view('inicio'))->name('inicio');

// Parámetro obligatorio con restricción
Route::get('/usuarios/{id}', fn (int $id) => "Usuario $id")->whereNumber('id');

// Parámetro opcional: necesita valor por defecto
Route::get('/blog/{categoria?}', fn (?string $categoria = null) => $categoria ?? 'todas');

// Route model binding: Laravel busca el Producto o responde 404
Route::get('/productos/{producto:slug}', [ProductoController::class, 'show'])
    ->name('productos.show');

// Grupo con prefijo, nombre y middleware
Route::middleware(['auth', 'verified'])->prefix('panel')->name('panel.')->group(function () {
    Route::resource('productos', ProductoController::class)->except(['show']);
});`,
        },
        {
          type: "list",
          items: [
            "Las rutas se evalúan **en orden**: la primera que coincide gana. Coloca las rutas específicas (`/productos/nuevo`) antes que las genéricas (`/productos/{id}`).",
            "`{producto:slug}` busca por la columna `slug` en lugar del id. Si no existe, responde 404 automáticamente.",
            "Nombra tus rutas y genera URLs con `route('productos.show', $producto)`: si cambias la URI, nada se rompe.",
            "`Route::resource` registra las siete acciones REST (`index`, `create`, `store`, `show`, `edit`, `update`, `destroy`); para APIs usa `Route::apiResource`, que omite `create` y `edit`.",
          ],
        },
        { type: "h2", text: "Controladores delgados" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
namespace App\Http\Controllers;

use App\Http\Requests\GuardarProductoRequest;
use App\Models\Producto;
use Illuminate\Http\RedirectResponse;
use Illuminate\View\View;

class ProductoController extends Controller
{
    public function index(): View
    {
        $productos = Producto::query()->latest()->paginate(20);
        return view('productos.index', compact('productos'));
    }

    public function show(Producto $producto): View
    {
        return view('productos.show', ['producto' => $producto]);
    }

    public function store(GuardarProductoRequest $request): RedirectResponse
    {
        $producto = Producto::create($request->validated());
        return to_route('productos.show', $producto)->with('ok', 'Producto creado');
    }
}`,
          caption: "El controlador coordina: valida (Form Request), delega y responde.",
        },
        {
          type: "p",
          text: "Un controlador debería **coordinar**, no contener toda la lógica de negocio. Cuando una acción crece (crear un pedido implica stock, pagos y notificaciones), extrae esa lógica a una clase de acción o servicio (`CrearPedido`) que puedas probar y reutilizar desde un comando o un job. Para controladores con una sola acción usa `__invoke` y regístralos con `Route::post('/checkout', CheckoutController::class)`.",
        },
        { type: "h2", text: "Middleware" },
        {
          type: "p",
          text: "Un middleware envuelve la petición: puede inspeccionarla, cortarla (redirigir, responder 403) o modificar la respuesta. Laravel trae middleware para autenticación (`auth`), verificación de email, limitación de tasa (`throttle`), autorización (`can`) y URLs firmadas (`signed`). Crear uno propio es sencillo:",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// php artisan make:middleware AsegurarPlanActivo
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AsegurarPlanActivo
{
    public function handle(Request $request, Closure $next, string $plan = 'basico'): Response
    {
        if (! $request->user()?->tienePlan($plan)) {
            return redirect()->route('planes')->with('aviso', 'Necesitas el plan '.$plan);
        }

        $respuesta = $next($request);          // continúa la cadena
        $respuesta->headers->set('X-Plan', $plan);
        return $respuesta;
    }
}

// bootstrap/app.php
// ->withMiddleware(fn (Middleware $m) => $m->alias(['plan' => AsegurarPlanActivo::class]))

// routes/web.php
Route::get('/informes', InformeController::class)->middleware('plan:pro');`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Aplica `throttle` a login, registro y endpoints costosos. En Laravel 11+ puedes definir límites por segundo además de por minuto con `RateLimiter::for` y `Limit::perSecond`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No pongas lógica en closures de rutas en proyectos reales: impiden usar `php artisan route:cache` de forma limpia y dificultan los tests. Úsalas solo para prototipos o páginas triviales.",
        },
        { type: "h2", text: "Rutas de API y versionado" },
        {
          type: "p",
          text: "Las rutas de `routes/api.php` reciben automáticamente el prefijo `/api` y el grupo de middleware `api`, que no usa sesión ni cookies, por lo que está pensado para clientes con tokens. Si tu API la consumen terceros, versiónala desde el principio con un prefijo (`Route::prefix('v1')`) para poder evolucionarla sin romper clientes. Para las respuestas, los **API Resources** (`php artisan make:resource ProductoResource`) separan la forma del JSON de la estructura de la base de datos: puedes renombrar una columna sin cambiar el contrato público. Y recuerda que `php artisan route:list --path=api` te muestra exactamente qué rutas, nombres y middleware están activos.",
        },
        {
          type: "p",
          text: "Un último consejo sobre rutas: trata las URIs como parte de tu interfaz pública. Cambiar `/productos/{id}` por `/productos/{slug}` rompe enlaces guardados y posiciona peor en buscadores, así que cuando debas hacerlo añade redirecciones permanentes con `Route::permanentRedirect('/antigua', '/nueva')`. Y para enlaces sensibles, como confirmar una suscripción o descargar una factura, las **URLs firmadas** (`URL::temporarySignedRoute`) junto al middleware `signed` impiden que alguien manipule los parámetros.",
        },
      ],
      keyTakeaways: [
        "Las rutas se evalúan en orden; nómbralas y genera URLs con `route()`.",
        "El route model binding resuelve modelos por id o por otra columna y responde 404 si no existen.",
        "Mantén los controladores delgados y extrae la lógica de negocio a acciones o servicios.",
        "El middleware envuelve la petición: úsalo para autenticación, límites de tasa y reglas transversales.",
      ],
    },
    {
      slug: "laravel-blade-y-vistas",
      title: "Blade: plantillas, componentes y escape seguro",
      summary:
        "Crea vistas con Blade: layouts, componentes con props y slots, directivas, escape automático contra XSS y cuándo usar Livewire o Inertia.",
      skillId: "laravel",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "**Blade** es el motor de plantillas de Laravel. Compila tus vistas a PHP plano y las cachea, así que no añade coste en tiempo de ejecución. Su sintaxis es breve, escapa la salida por defecto y permite construir interfaces con componentes reutilizables, de forma parecida a los frameworks de frontend.",
        },
        { type: "h2", text: "Sintaxis básica" },
        {
          type: "code",
          lang: "blade",
          code: String.raw`{{-- resources/views/productos/index.blade.php --}}
<x-layouts.app titulo="Catálogo">
    <h1>Productos ({{ $productos->total() }})</h1>

    @if (session('ok'))
        <x-alerta tipo="exito">{{ session('ok') }}</x-alerta>
    @endif

    @forelse ($productos as $producto)
        <article @class(['producto', 'agotado' => $producto->stock === 0])>
            <h2>{{ $producto->nombre }}</h2>
            <p>{{ number_format($producto->precio, 2) }} €</p>
            @can('update', $producto)
                <a href="{{ route('panel.productos.edit', $producto) }}">Editar</a>
            @endcan
        </article>
    @empty
        <p>No hay productos todavía.</p>
    @endforelse

    {{ $productos->links() }}
</x-layouts.app>`,
        },
        {
          type: "list",
          items: [
            "`{{ $valor }}` imprime **escapando** con `htmlspecialchars`: es tu protección principal contra XSS.",
            "`{!! $html !!}` imprime sin escapar. Úsalo solo con HTML generado por ti o saneado, nunca con entrada del usuario.",
            "`@if`, `@foreach`, `@forelse` (con rama `@empty`), `@isset` y `@auth` cubren el control de flujo.",
            "`@class` y `@style` construyen atributos condicionales; `@csrf` y `@method('PUT')` son obligatorios en formularios.",
            "Dentro de `@foreach` tienes la variable `$loop` con `first`, `last`, `index` e `iteration`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un formulario POST sin `@csrf` recibirá un error 419 (Page Expired). No desactives la verificación CSRF para arreglarlo: añade la directiva al formulario.",
        },
        { type: "h2", text: "Componentes" },
        {
          type: "p",
          text: "Los componentes Blade encapsulan piezas de interfaz. Los **anónimos** son solo una vista en `resources/views/components`; los de **clase** tienen además lógica en PHP. Reciben datos con atributos (`props`), contenido con `slot` y pueden fusionar clases CSS con `$attributes`.",
        },
        {
          type: "code",
          lang: "blade",
          code: String.raw`{{-- resources/views/components/alerta.blade.php --}}
@props(['tipo' => 'info'])

<div {{ $attributes->merge(['class' => 'alerta alerta-'.$tipo, 'role' => 'alert']) }}>
    @isset($titulo)
        <strong>{{ $titulo }}</strong>
    @endisset
    {{ $slot }}
</div>

{{-- Uso --}}
<x-alerta tipo="error" class="mt-4">
    <x-slot:titulo>No se pudo guardar</x-slot:titulo>
    Revisa los campos marcados.
</x-alerta>`,
          caption: "Props con valores por defecto, slots con nombre y fusión de atributos.",
        },
        { type: "h2", text: "Layouts y formularios con errores" },
        {
          type: "p",
          text: "Un layout es simplemente un componente que envuelve la página (`<x-layouts.app>`), con un `{{ $slot }}` donde va el contenido. La alternativa clásica con `@extends` y `@section` sigue funcionando, pero los componentes son más explícitos. Para formularios, Blade se integra con la validación: `@error('campo')` muestra el mensaje y `old('campo')` recupera el valor enviado tras una validación fallida.",
        },
        {
          type: "code",
          lang: "blade",
          code: String.raw`<form method="POST" action="{{ route('panel.productos.store') }}">
    @csrf
    <label for="nombre">Nombre</label>
    <input id="nombre" name="nombre" value="{{ old('nombre') }}" @class(['invalido' => $errors->has('nombre')])>
    @error('nombre') <p class="error">{{ $message }}</p> @enderror
    <button type="submit">Guardar</button>
</form>`,
        },
        { type: "h2", text: "Blade, Livewire o Inertia" },
        {
          type: "p",
          text: "Blade puro es ideal para páginas renderizadas en servidor. Si necesitas interactividad sin escribir mucho JavaScript, **Livewire** añade componentes reactivos en PHP. Si tu equipo prefiere React o Vue, **Inertia** te permite usar componentes de frontend como vistas manteniendo el enrutamiento y los controladores de Laravel. Los starter kits de Laravel 12 ofrecen las tres opciones; elige según las habilidades del equipo, no por moda.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ejecuta `php artisan view:cache` en el despliegue para precompilar todas las vistas y detectar errores de sintaxis antes de que lleguen a un usuario.",
        },
        { type: "h2", text: "Rendimiento y organización de vistas" },
        {
          type: "p",
          text: "Las vistas deberían recibir los datos ya preparados: evita consultas dentro de Blade (como `$producto->categoria->nombre` dentro de un bucle sin eager loading), porque son una fuente habitual de N+1 difíciles de ver. Si un fragmento necesita datos propios en muchas páginas, un componente de clase o un *view composer* centraliza esa carga. Para los assets, Laravel integra **Vite**: la directiva `@vite(['resources/css/app.css', 'resources/js/app.js'])` sirve el servidor de desarrollo con recarga en caliente en local y los archivos versionados en producción tras `npm run build`. Mantén la lógica de presentación compleja en el componente o en el modelo, no en la plantilla.",
        },
        {
          type: "p",
          text: "Por último, recuerda que Blade es PHP compilado: cualquier expresión dentro de `{{ }}` se ejecuta en el servidor. Mantén las plantillas declarativas, con poca lógica, y extrae los cálculos (formatos de precio, estados legibles) a accesores del modelo, a métodos del componente o a enums con métodos como `etiqueta()`. Así puedes probar esa lógica con tests unitarios en lugar de inspeccionar HTML.",
        },
      ],
      keyTakeaways: [
        "`{{ }}` escapa automáticamente; reserva `{!! !!}` para HTML de confianza.",
        "Los componentes con props, slots y `$attributes` permiten interfaces reutilizables.",
        "Incluye `@csrf` en todo formulario y usa `@error` y `old()` para mostrar la validación.",
        "Elige Blade, Livewire o Inertia según la interactividad y el equipo.",
      ],
    },
    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "laravel-eloquent-y-migraciones",
      title: "Eloquent y migraciones: modelos, consultas y esquema versionado",
      summary:
        "Versiona tu esquema con migraciones, define modelos Eloquent con casts y asignación masiva segura, y escribe consultas, scopes y paginación.",
      skillId: "laravel",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Eloquent es el ORM de Laravel: cada tabla tiene un **modelo** que te permite consultar y modificar filas como objetos. Las **migraciones** describen el esquema de la base de datos en código PHP versionado, de modo que todo el equipo y cada entorno tienen exactamente la misma estructura. Juntos forman la columna vertebral de casi cualquier aplicación Laravel.",
        },
        { type: "h2", text: "Migraciones" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// php artisan make:migration create_productos_table
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('productos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('categoria_id')->constrained()->cascadeOnDelete();
            $table->string('nombre');
            $table->string('slug')->unique();
            $table->unsignedInteger('precio_centimos');
            $table->unsignedInteger('stock')->default(0);
            $table->string('estado')->default('borrador')->index();
            $table->json('atributos')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('productos');
    }
};`,
        },
        {
          type: "list",
          items: [
            "`php artisan migrate` aplica las migraciones pendientes; `migrate:rollback` deshace el último lote; `migrate:fresh --seed` recrea todo (solo en local).",
            "Una migración ya ejecutada en producción **no se edita**: crea una nueva que haga el cambio.",
            "`foreignId(...)->constrained()` crea la columna y la clave foránea con la convención `categorias.id`.",
            "En tablas grandes, añadir índices o columnas puede bloquear la tabla. Planifica esos cambios en varios pasos y fuera de horas punta.",
          ],
        },
        { type: "h2", text: "Modelos" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
namespace App\Models;

use App\Enums\EstadoProducto;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Producto extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = ['categoria_id', 'nombre', 'slug', 'precio_centimos', 'stock', 'estado', 'atributos'];

    protected function casts(): array          // Laravel 11+: casts como método
    {
        return [
            'estado'    => EstadoProducto::class,  // enum respaldado
            'atributos' => 'array',
        ];
    }

    protected function precio(): Attribute     // accesor: $producto->precio
    {
        return Attribute::get(fn () => $this->precio_centimos / 100);
    }

    public function scopePublicados(Builder $query): void
    {
        $query->where('estado', EstadoProducto::Publicado);
    }
}`,
          caption: "fillable, casts a enums y arrays, accesores y scopes locales.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "La **asignación masiva** (`Producto::create($request->all())`) sin `$fillable` bien definido permite que un usuario envíe campos como `es_admin` o `precio`. Usa `$fillable` y pasa siempre `$request->validated()`, nunca `$request->all()`.",
        },
        { type: "h2", text: "Consultas" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
$producto = Producto::findOrFail($id);                     // 404 si no existe

$baratos = Producto::publicados()
    ->where('precio_centimos', '<', 2000)
    ->whereIn('categoria_id', [1, 4])
    ->orderBy('precio_centimos')
    ->paginate(15);                                        // paginación con enlaces

$total = Producto::where('stock', 0)->count();

Producto::where('estado', 'borrador')
    ->where('created_at', '<', now()->subMonths(6))
    ->delete();                                            // borrado masivo (soft delete)

// Procesar miles de filas sin agotar memoria
Producto::where('stock', '>', 0)->lazyById(500)->each(function (Producto $p) {
    // ...
});`,
        },
        {
          type: "p",
          text: "Cada método del *query builder* añade una parte a la consulta SQL, que solo se ejecuta al llamar a un método terminal (`get`, `first`, `paginate`, `count`, `each`). Usa `->toRawSql()` o la barra de depuración (Laravel Debugbar, Telescope) para ver el SQL generado. Las actualizaciones masivas con `->update([...])` no disparan eventos de modelo ni observers; si dependes de ellos, recorre los modelos uno a uno.",
        },
        { type: "h2", text: "Factories y seeders" },
        {
          type: "p",
          text: "Las **factories** generan modelos con datos falsos realistas para tests y desarrollo: `Producto::factory()->count(50)->create()`. Los **estados** de factory describen variantes (`->agotado()`), y los **seeders** llenan la base de datos local con un conjunto coherente de datos. Invertir en buenas factories hace que escribir tests sea rápido y agradable.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Activa `Model::shouldBeStrict(! app()->isProduction())` en un service provider: en desarrollo te avisará de carga perezosa de relaciones, de atributos inexistentes y de asignaciones masivas descartadas en silencio.",
        },
        { type: "h2", text: "Eventos de modelo y observers" },
        {
          type: "p",
          text: "Eloquent dispara eventos durante el ciclo de vida de un modelo: `creating`, `created`, `updating`, `saved`, `deleted` y otros. Un **observer** agrupa las reacciones a esos eventos en una clase (`php artisan make:observer ProductoObserver --model=Producto`) que puedes registrar con el atributo `#[ObservedBy]` en el modelo. Son útiles para tareas como generar un slug o invalidar una caché, pero úsalos con cuidado: la lógica escondida en observers sorprende a quien lee el controlador, no se ejecuta en actualizaciones masivas y complica los tests. Para reglas de negocio importantes, prefiere llamarlas explícitamente desde una acción o servicio.",
        },
        {
          type: "p",
          text: "Un detalle importante de rendimiento: `Producto::all()` carga todas las filas y todas las columnas en memoria, algo inofensivo con 50 registros y catastrófico con 2 millones. Acostúmbrate a pedir solo lo necesario con `select`, `paginate` o `limit`, y a usar `exists()` en lugar de `count() > 0` cuando solo quieres saber si hay resultados.",
        },
      ],
      keyTakeaways: [
        "Las migraciones versionan el esquema; nunca edites una ya aplicada en producción.",
        "Define `$fillable` y guarda solo `$request->validated()` para evitar asignación masiva.",
        "Usa casts para enums, arrays y fechas, y scopes para reutilizar condiciones.",
        "Procesa grandes volúmenes con `lazyById` o `chunkById` en lugar de `all()`.",
      ],
    },
    {
      slug: "laravel-relaciones-eloquent-y-n-mas-1",
      title: "Relaciones en Eloquent y el problema N+1",
      summary:
        "Modela relaciones hasMany, belongsTo y belongsToMany, carga datos con eager loading y detecta y elimina consultas N+1 en Laravel.",
      skillId: "laravel",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las relaciones de Eloquent convierten las claves foráneas en navegación natural: `$pedido->cliente->nombre`. Esa comodidad tiene una trampa famosa, el **problema N+1**, responsable de muchísimas páginas lentas en producción. En esta lección aprenderás a definir relaciones y a cargarlas de forma eficiente.",
        },
        { type: "h2", text: "Definir relaciones" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
class Usuario extends Model
{
    public function publicaciones(): HasMany
    {
        return $this->hasMany(Publicacion::class);          // publicaciones.usuario_id
    }

    public function perfil(): HasOne
    {
        return $this->hasOne(Perfil::class);
    }
}

class Publicacion extends Model
{
    public function autor(): BelongsTo
    {
        return $this->belongsTo(Usuario::class, 'usuario_id');
    }

    public function etiquetas(): BelongsToMany
    {
        return $this->belongsToMany(Etiqueta::class)->withTimestamps(); // tabla pivote etiqueta_publicacion
    }

    public function comentarios(): MorphMany
    {
        return $this->morphMany(Comentario::class, 'comentable');       // relación polimórfica
    }
}`,
        },
        {
          type: "list",
          items: [
            "`hasOne` y `hasMany`: la clave foránea está en la **otra** tabla.",
            "`belongsTo`: la clave foránea está en **esta** tabla.",
            "`belongsToMany`: muchos a muchos mediante tabla pivote; gestiona la relación con `attach`, `detach` y `sync`.",
            "`hasManyThrough` y las relaciones polimórficas (`morphMany`, `morphTo`) cubren casos más avanzados.",
            "Acceder a `$post->autor` ejecuta la consulta; `$post->autor()` devuelve el *query builder* de la relación para seguir filtrando.",
          ],
        },
        { type: "h2", text: "El problema N+1" },
        {
          type: "p",
          text: "Imagina un listado de 50 publicaciones mostrando el nombre de su autor. Con carga **perezosa** (*lazy loading*), Eloquent ejecuta 1 consulta para las publicaciones y luego 1 consulta más por cada `$post->autor` al recorrerlas: 51 consultas. Con 500 filas serían 501. Cada una es rápida, pero la latencia de red acumulada hace la página lenta y satura la base de datos.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// MAL: 1 + N consultas
$posts = Publicacion::latest()->take(50)->get();
foreach ($posts as $post) {
    echo $post->autor->nombre;               // consulta por cada post
}

// BIEN: eager loading, 2 consultas en total
$posts = Publicacion::with('autor')->latest()->take(50)->get();
// SELECT * FROM publicaciones ORDER BY created_at DESC LIMIT 50
// SELECT * FROM usuarios WHERE id IN (3, 8, 15, ...)

// Relaciones anidadas, columnas concretas y restricciones
$posts = Publicacion::with([
    'autor:id,nombre',
    'etiquetas',
    'comentarios' => fn ($q) => $q->latest()->limit(3),
])->get();

// Contar sin cargar los modelos
$usuarios = Usuario::withCount('publicaciones')->get();   // $u->publicaciones_count

// Cargar después de obtener la colección
$posts->load('autor');
$posts->loadMissing('etiquetas');`,
          caption: "with() reemplaza N consultas por una sola con WHERE IN.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Limitar dentro de un eager load (`limit(3)` en `comentarios`) se aplica por cada padre a partir de Laravel 11, que usa funciones de ventana para hacerlo. En versiones anteriores limitaba el total; ten cuidado al leer código antiguo.",
        },
        { type: "h2", text: "Detectar N+1 antes de producción" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// app/Providers/AppServiceProvider.php
use Illuminate\Database\Eloquent\Model;

public function boot(): void
{
    // En desarrollo y tests, lanza una excepción ante cualquier lazy loading
    Model::preventLazyLoading(! $this->app->isProduction());
}`,
        },
        {
          type: "p",
          text: "Con `preventLazyLoading` activo, acceder a una relación no cargada lanza `LazyLoadingViolationException`, así que los N+1 aparecen en tus tests en lugar de en las métricas de producción. Complementa esto con Laravel Debugbar o Telescope en local para ver cuántas consultas ejecuta cada página, y con un APM en producción. En APIs, los **API Resources** con `whenLoaded('autor')` evitan disparar cargas accidentales al serializar.",
        },
        { type: "h2", text: "Filtrar por relaciones" },
        {
          type: "p",
          text: "Para filtrar padres según sus hijos usa `whereHas` (`Usuario::whereHas('publicaciones', fn ($q) => $q->where('publicada', true))`) o su versión compacta `whereRelation('publicaciones', 'publicada', true)`. Ten en cuenta que `whereHas` genera una subconsulta `EXISTS`: en tablas grandes, asegúrate de que la clave foránea esté indexada. Filtrar no carga la relación; si también vas a mostrarla, combínalo con `with`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Una regla práctica: si una vista o un resource accede a una relación dentro de un bucle, esa relación debe aparecer en un `with()` de la consulta que generó la colección.",
        },
        { type: "h2", text: "Escribir a través de relaciones" },
        {
          type: "p",
          text: "Las relaciones también simplifican las escrituras: `$usuario->publicaciones()->create([...])` asigna la clave foránea automáticamente, `$post->etiquetas()->sync([1, 4, 7])` deja exactamente esas etiquetas en la tabla pivote y `$comentario->autor()->associate($usuario)` actualiza un `belongsTo`. Crear a través de la relación es además una buena práctica de seguridad: garantiza que el registro pertenece al usuario correcto sin depender de un id enviado por el formulario.",
        },
      ],
      keyTakeaways: [
        "`belongsTo` tiene la clave foránea en su tabla; `hasMany` en la tabla relacionada.",
        "El lazy loading en bucles provoca 1 + N consultas; `with()` lo reduce a 2.",
        "Usa `withCount` para contar y `whereHas` o `whereRelation` para filtrar por relaciones.",
        "Activa `preventLazyLoading` fuera de producción para detectar N+1 en tests.",
      ],
    },
    {
      slug: "laravel-validacion-y-form-requests",
      title: "Validación en Laravel: reglas, Form Requests y mensajes",
      summary:
        "Valida datos con reglas como required, email o unique, organiza la validación en Form Requests, crea reglas propias y devuelve errores claros.",
      skillId: "laravel",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Ningún dato que llega del cliente es confiable. Laravel incluye un sistema de validación declarativo con decenas de reglas listas para usar, mensajes traducibles y una integración perfecta con formularios y APIs: si la validación falla, redirige con los errores (web) o responde **422** con JSON (peticiones que esperan JSON).",
        },
        { type: "h2", text: "Validar en el controlador" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
public function store(Request $request): RedirectResponse
{
    $datos = $request->validate([
        'nombre'   => ['required', 'string', 'min:3', 'max:120'],
        'email'    => ['required', 'email:rfc', 'unique:usuarios,email'],
        'edad'     => ['nullable', 'integer', 'between:18,120'],
        'password' => ['required', 'confirmed', Password::min(12)->uncompromised()],
        'roles'    => ['array', 'max:3'],
        'roles.*'  => ['string', Rule::in(['editor', 'autor'])],
    ]);

    Usuario::create($datos);   // solo los campos validados
    return back()->with('ok', 'Usuario creado');
}`,
        },
        {
          type: "list",
          items: [
            "Las reglas pueden escribirse como string (`'required|min:3|email'`) o como array; el array es preferible porque admite objetos de regla y evita problemas con caracteres como `|` en expresiones regulares.",
            "`nullable` permite `null` (y strings vacíos, que el middleware convierte en `null`); `sometimes` valida el campo solo si está presente.",
            "`bail` detiene la validación de un campo en la primera regla que falla.",
            "`roles.*` valida cada elemento de un array; `confirmed` exige un campo `password_confirmation` igual.",
            "`validate()` devuelve solo los campos que tienen reglas: los demás se descartan.",
          ],
        },
        { type: "h2", text: "Form Requests" },
        {
          type: "p",
          text: "Cuando la validación crece, muévela a una clase **Form Request**. El controlador queda limpio, las reglas se pueden reutilizar y la autorización vive junto a la validación. Laravel la ejecuta automáticamente antes de llamar a tu método: si llega a tu código, los datos ya son válidos.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// php artisan make:request ActualizarProductoRequest
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ActualizarProductoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('update', $this->route('producto'));
    }

    public function rules(): array
    {
        return [
            'nombre' => ['required', 'string', 'min:3', 'max:120'],
            'slug'   => ['required', 'alpha_dash', Rule::unique('productos')->ignore($this->route('producto'))],
            'precio' => ['required', 'numeric', 'min:0'],
            'estado' => ['required', Rule::enum(EstadoProducto::class)],
        ];
    }

    public function messages(): array
    {
        return ['slug.unique' => 'Ya existe un producto con ese slug.'];
    }

    protected function prepareForValidation(): void
    {
        $this->merge(['slug' => Str::slug($this->input('slug', $this->input('nombre', '')))]);
    }
}

// Controlador
public function update(ActualizarProductoRequest $request, Producto $producto)
{
    $producto->update($request->validated());
    return to_route('productos.show', $producto);
}`,
          caption: "Autorización, reglas, mensajes y normalización previa en un solo lugar.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Al actualizar, `unique` sin `ignore()` falla porque encuentra el propio registro. Y nunca construyas `ignore()` con un id que venga del formulario: usa el modelo de la ruta.",
        },
        { type: "h2", text: "Reglas propias y validación condicional" },
        {
          type: "p",
          text: "Para reglas de negocio específicas crea una clase con `php artisan make:rule CodigoPostalValido`, que implementa `ValidationRule` con un método `validate($atributo, $valor, $fail)`. Para condiciones entre campos tienes `required_if:tipo,empresa`, `required_with`, `prohibited_unless` o `Rule::when()`. Y si necesitas lógica tras las reglas básicas, el método `after()` del Form Request permite añadir errores calculados, como comprobar el stock disponible.",
        },
        {
          type: "p",
          text: "Los mensajes se traducen con archivos de idioma. Publica los archivos con `php artisan lang:publish` y crea `lang/es/validation.php`, o instala un paquete de traducciones de la comunidad. Usa `attributes()` en el Form Request para que los mensajes digan correo electrónico en lugar de `email`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "La validación no sustituye a las restricciones de la base de datos. Mantén también `unique` e índices en las migraciones: dos peticiones simultáneas pueden pasar la validación y solo la base de datos garantiza la unicidad.",
        },
        { type: "h2", text: "Validación en APIs" },
        {
          type: "p",
          text: "En una API, Laravel detecta que el cliente espera JSON (cabecera `Accept: application/json`) y responde **422** con un cuerpo que incluye `message` y un objeto `errors` con la lista de mensajes por campo. Asegúrate de que tus clientes envían esa cabecera; si no, recibirán una redirección en lugar del JSON. Para datos anidados, la notación con puntos (`direccion.ciudad`, `items.*.cantidad`) funciona igual que con formularios, y `$request->safe()->only(['nombre'])` te permite tomar un subconjunto de los datos validados de forma segura.",
        },
        {
          type: "p",
          text: "Valida también en el lugar correcto: los Form Requests protegen la entrada HTTP, pero si la misma operación se lanza desde un comando de Artisan o un job, esos datos no pasan por la petición. Si una regla es un invariante del dominio (un precio nunca negativo), refuérzala también en el modelo, en la acción de negocio o en la base de datos.",
        },
      ],
      keyTakeaways: [
        "Si la validación falla, Laravel redirige con errores o responde 422 en JSON automáticamente.",
        "Mueve la validación compleja a Form Requests con `authorize`, `rules` y `messages`.",
        "Usa `Rule::unique(...)->ignore($modelo)` al actualizar y `Rule::enum` para enums.",
        "Combina validación con restricciones de base de datos para garantizar la integridad.",
      ],
    },
    {
      slug: "laravel-autenticacion-sanctum-y-autorizacion",
      title: "Autenticación con Sanctum y autorización con policies y gates",
      summary:
        "Protege tu app y tu API con Sanctum (sesión SPA y tokens), y decide quién puede hacer qué con gates, policies y el middleware can.",
      skillId: "laravel",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**Autenticar** es saber quién es el usuario; **autorizar** es decidir qué puede hacer. Laravel separa ambas cosas con claridad. Para la autenticación usarás un starter kit (formularios de login, registro, verificación de email) o **Sanctum** para APIs y SPAs. Para la autorización, **gates** y **policies** centralizan las reglas de permisos.",
        },
        { type: "h2", text: "Sanctum: dos modos en un paquete" },
        {
          type: "list",
          items: [
            "**Autenticación de SPA por cookie**: tu frontend (en el mismo dominio o subdominio) usa la sesión de Laravel con cookies `HttpOnly` y protección CSRF. Es la opción más segura para tu propio frontend.",
            "**Tokens de API**: para apps móviles o integraciones. Cada token es un string opaco guardado como hash en `personal_access_tokens`, con permisos (*abilities*), expiración y revocación individual.",
            "Se instala con `php artisan install:api`, que crea `routes/api.php`, publica la migración de tokens e instala Sanctum.",
            "Los middleware `abilities` y `ability`, que comprueban los permisos del token, se registran como alias en `bootstrap/app.php` apuntando a `CheckAbilities` y `CheckForAnyAbility`.",
          ],
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// El modelo usa el trait HasApiTokens
class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;
}

// routes/api.php: emitir un token (login de app móvil)
Route::post('/tokens', function (Request $request) {
    $request->validate(['email' => 'required|email', 'password' => 'required', 'dispositivo' => 'required']);

    $user = User::where('email', $request->email)->first();
    if (! $user || ! Hash::check($request->password, $user->password)) {
        throw ValidationException::withMessages(['email' => 'Credenciales incorrectas.']);
    }

    $token = $user->createToken($request->dispositivo, ['pedidos:leer'], now()->addDays(30));
    return ['token' => $token->plainTextToken];   // se muestra una sola vez
})->middleware('throttle:5,1');

// Rutas protegidas
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/yo', fn (Request $r) => $r->user());
    Route::get('/pedidos', [PedidoController::class, 'index'])->middleware('abilities:pedidos:leer');
    Route::delete('/tokens/actual', fn (Request $r) => $r->user()->currentAccessToken()->delete());
});`,
          caption: "El cliente envía el token en la cabecera Authorization: Bearer <token>.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Limita la tasa del endpoint de login y no reveles si el email existe: responde el mismo mensaje para usuario inexistente y contraseña incorrecta. Configura `expiration` en `config/sanctum.php` para que los tokens no sean eternos.",
        },
        { type: "h2", text: "Gates y policies" },
        {
          type: "p",
          text: "Un **gate** es una regla con nombre definida con una closure, útil para permisos generales (`ver-panel-admin`). Una **policy** agrupa las reglas de un modelo concreto (`view`, `update`, `delete` sobre `Publicacion`). Laravel descubre automáticamente las policies si siguen la convención `App\\Policies\\PublicacionPolicy` para `App\\Models\\Publicacion`.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// php artisan make:policy PublicacionPolicy --model=Publicacion
class PublicacionPolicy
{
    public function before(User $user, string $habilidad): ?bool
    {
        return $user->es_admin ? true : null;     // null = seguir evaluando
    }

    public function update(User $user, Publicacion $publicacion): bool
    {
        return $user->id === $publicacion->usuario_id;
    }

    public function delete(User $user, Publicacion $publicacion): Response
    {
        return $publicacion->comentarios()->exists()
            ? Response::deny('No puedes borrar una publicación con comentarios.')
            : Response::allow();
    }
}

// AppServiceProvider::boot()
Gate::define('ver-panel-admin', fn (User $user) => $user->es_admin);

// Uso en un controlador (Laravel 11+)
public function update(Request $request, Publicacion $publicacion)
{
    Gate::authorize('update', $publicacion);   // lanza 403 si no está permitido
    // ...
}

// En rutas y vistas
Route::put('/publicaciones/{publicacion}', [PublicacionController::class, 'update'])
    ->middleware('can:update,publicacion');
// @can('update', $publicacion) ... @endcan`,
        },
        {
          type: "p",
          text: "Desde Laravel 11 el controlador base ya no incluye el trait `AuthorizesRequests`, así que `$this->authorize()` solo funciona si lo añades tú. `Gate::authorize()` funciona siempre. En Form Requests, el método `authorize()` es otro buen lugar para comprobar permisos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para evitar IDOR (acceder a recursos de otros cambiando el id en la URL), autoriza **cada** acción sobre un modelo concreto, o restringe las consultas al usuario: `$request->user()->pedidos()->findOrFail($id)`.",
        },
        { type: "h2", text: "Contraseñas, verificación y sesiones" },
        {
          type: "p",
          text: "Laravel hashea contraseñas con bcrypt (o Argon2 si lo configuras) a través de `Hash::make`, y el cast `'password' => 'hashed'` del modelo `User` lo hace automáticamente al asignar. Los starter kits incluyen verificación de email (middleware `verified`), recuperación de contraseña con tokens de un solo uso y confirmación de contraseña para acciones sensibles (`password.confirm`). Para iniciar sesión manualmente usa `Auth::attempt($credenciales)` seguido de `$request->session()->regenerate()`, que previene la fijación de sesión, y al cerrar sesión invalida la sesión y regenera el token CSRF. Si necesitas OAuth con proveedores externos, **Socialite** lo resuelve; si necesitas ser tú el servidor OAuth, **Passport**.",
        },
      ],
      keyTakeaways: [
        "Sanctum ofrece autenticación por cookie para tu SPA y tokens opacos con abilities para APIs.",
        "Los tokens se guardan como hash, se muestran una vez y deben tener expiración.",
        "Gates para permisos generales y policies para reglas sobre un modelo.",
        "En Laravel 11+ usa `Gate::authorize()` o el middleware `can` para autorizar.",
      ],
    },
    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "laravel-contenedor-de-servicios-y-providers",
      title: "El contenedor de servicios y los service providers",
      summary:
        "Entiende cómo Laravel resuelve dependencias: autowiring, bind frente a singleton, interfaces a implementaciones, binding contextual y providers.",
      skillId: "laravel",
      level: "avanzado",
      minutes: 19,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El **contenedor de servicios** es el corazón de Laravel. Cada vez que un controlador, un job o un listener recibe dependencias en su constructor, es el contenedor quien las crea. Entenderlo te permite desacoplar tu código de implementaciones concretas, sustituir servicios en tests y saber exactamente qué ocurre cuando escribes `app(Servicio::class)`.",
        },
        { type: "h2", text: "Autowiring: inyección sin configuración" },
        {
          type: "p",
          text: "Cuando pides una clase concreta, el contenedor usa **reflexión** para leer los tipos de su constructor y resolver cada dependencia de forma recursiva. Si todas son clases concretas (o tienen valores por defecto), no necesitas registrar nada. Esto funciona en controladores, jobs, comandos, listeners, middleware y en cualquier llamada a `app()->make()`.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
final class CrearPedido
{
    public function __construct(
        private PasarelaDePago $pasarela,      // interfaz: necesita un binding
        private CalculadoraDeImpuestos $impuestos, // clase concreta: autowiring
    ) {}

    public function ejecutar(Carrito $carrito): Pedido { /* ... */ }
}

class CheckoutController extends Controller
{
    // El contenedor construye CrearPedido y sus dependencias
    public function __invoke(Request $request, CrearPedido $crearPedido)
    {
        return $crearPedido->ejecutar(Carrito::delUsuario($request->user()));
    }
}`,
        },
        { type: "h2", text: "bind, singleton y scoped" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// app/Providers/AppServiceProvider.php
public function register(): void
{
    // Cada resolución crea una instancia nueva
    $this->app->bind(PasarelaDePago::class, StripePasarela::class);

    // Una sola instancia durante toda la vida de la aplicación
    $this->app->singleton(ClienteGeo::class, fn ($app) => new ClienteGeo(
        apiKey: config('services.geo.key'),
        timeout: 2.0,
    ));

    // Una instancia por petición o por job (se reinicia en Octane y en colas)
    $this->app->scoped(ContextoTenant::class);

    // Binding contextual: implementaciones distintas según quién la pida
    $this->app->when(InformeController::class)
        ->needs(Almacenamiento::class)
        ->give(fn () => new S3Almacenamiento('informes'));
}`,
          caption: "register() registra bindings; boot() se ejecuta cuando todos los providers ya están registrados.",
        },
        {
          type: "list",
          items: [
            "`bind`: instancia nueva en cada resolución. Úsalo para servicios con estado propio por uso.",
            "`singleton`: se crea la primera vez y se reutiliza. Ideal para clientes HTTP o SDK costosos de construir y sin estado por usuario.",
            "`scoped`: como singleton, pero se descarta al terminar cada petición o job. Imprescindible con **Octane**, donde la aplicación vive entre peticiones.",
            "`instance`: registra un objeto ya creado; muy útil en tests.",
            "Desde Laravel 11 también puedes usar atributos como `#[Config('services.geo.key')]` en parámetros del constructor para inyectar valores de configuración.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un singleton que guarda datos del usuario actual (por ejemplo, el usuario autenticado en una propiedad) es un fallo de seguridad en Octane o en workers de colas: el siguiente usuario verá datos del anterior. Usa `scoped` o pasa esos datos como argumentos.",
        },
        { type: "h2", text: "Service providers" },
        {
          type: "p",
          text: "Los **service providers** son el lugar donde se arranca la aplicación. Tienen dos fases: `register()`, donde solo debes registrar bindings (aún no hay garantía de que otros servicios estén disponibles), y `boot()`, donde puedes usar cualquier servicio: definir gates, registrar observers, configurar límites de tasa, macros o `Model::preventLazyLoading`. En Laravel 11+ los providers propios se listan en `bootstrap/providers.php` y los de paquetes se descubren automáticamente.",
        },
        { type: "h2", text: "Facades y helpers" },
        {
          type: "p",
          text: "Las **facades** (`Cache::get`, `Mail::to`) son una interfaz estática hacia objetos del contenedor: `Cache::get('x')` equivale a `app('cache')->get('x')`. No son métodos estáticos reales, por eso se pueden sustituir en tests con `Cache::shouldReceive(...)` o `Mail::fake()`. Son cómodas, pero esconden dependencias: en clases de dominio con lógica importante, la inyección por constructor deja más claro qué necesita cada clase.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// En un test: sustituir la implementación real
public function test_el_checkout_cobra_el_total(): void
{
    $falsa = new PasarelaFalsa();
    $this->app->instance(PasarelaDePago::class, $falsa);

    $this->actingAs(User::factory()->create())
        ->post('/checkout')
        ->assertRedirect();

    $this->assertSame(4999, $falsa->ultimoCobro);
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Programa contra interfaces en las fronteras (pagos, almacenamiento, servicios externos) y regístralas en un provider. Cambiar de proveedor o probar sin red se reduce a cambiar un binding.",
        },
        { type: "h2", text: "Resolución manual y errores comunes" },
        {
          type: "p",
          text: "Puedes resolver servicios manualmente con `app(Servicio::class)` o `app()->make(Servicio::class, ['param' => $valor])`, pero hazlo solo en los bordes (rutas, comandos, código heredado): usar el contenedor como localizador de servicios dentro de tus clases oculta dependencias. El error más común es `BindingResolutionException: Target [Interfaz] is not instantiable`, que significa que pediste una interfaz sin haber registrado qué implementación usar. Otro clásico es resolver un servicio dentro de `register()` antes de que su provider esté listo: mueve ese código a `boot()`.",
        },
      ],
      keyTakeaways: [
        "El contenedor resuelve dependencias por reflexión (autowiring) de forma recursiva.",
        "`bind` crea instancias nuevas, `singleton` reutiliza una y `scoped` una por petición o job.",
        "Registra bindings en `register()` y usa servicios en `boot()`.",
        "Las facades son accesos al contenedor y se pueden falsear en tests.",
      ],
    },
    {
      slug: "laravel-colas-jobs-y-eventos",
      title: "Colas, jobs y eventos: trabajo en segundo plano con Laravel",
      summary:
        "Mueve tareas lentas a colas con jobs, configura reintentos, idempotencia y Horizon, y desacopla tu código con eventos y listeners.",
      skillId: "laravel",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Enviar emails, generar PDFs, procesar imágenes o llamar a APIs de terceros puede tardar segundos. Si lo haces dentro de la petición, el usuario espera y el worker de PHP-FPM queda ocupado. Las **colas** permiten responder de inmediato y procesar ese trabajo en segundo plano con procesos dedicados, con reintentos automáticos y visibilidad sobre los fallos.",
        },
        { type: "h2", text: "Crear y despachar un job" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// php artisan make:job GenerarFactura
namespace App\Jobs;

use App\Models\Pedido;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class GenerarFactura implements ShouldQueue
{
    use Queueable;

    public int $tries = 5;
    public int $timeout = 120;

    public function __construct(public Pedido $pedido) {}  // se serializa solo el id del modelo

    public function backoff(): array
    {
        return [10, 60, 300];                 // espera creciente entre reintentos
    }

    public function handle(GeneradorPdf $pdf): void  // inyección en handle
    {
        if ($this->pedido->factura_path) {
            return;                           // idempotente: ya se generó
        }
        $this->pedido->update(['factura_path' => $pdf->factura($this->pedido)]);
    }

    public function failed(\Throwable $e): void
    {
        // notificar al equipo, marcar el pedido, etc.
    }
}

// Despachar
GenerarFactura::dispatch($pedido)->onQueue('facturas');
GenerarFactura::dispatch($pedido)->delay(now()->addMinutes(5));`,
        },
        {
          type: "list",
          items: [
            "Configura el driver en `.env` con `QUEUE_CONNECTION`: `database` (por defecto en Laravel 11+), `redis`, `sqs`. `sync` ejecuta el job en el momento y solo sirve para desarrollo.",
            "Procesa la cola con `php artisan queue:work --queue=facturas,default`. En producción mantenlo vivo con Supervisor o systemd.",
            "Los workers cargan la aplicación una vez y la mantienen en memoria: tras cada despliegue ejecuta `php artisan queue:restart` para que tomen el código nuevo.",
            "Los jobs fallidos van a la tabla `failed_jobs`; revísalos con `queue:failed` y reintenta con `queue:retry`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si despachas un job dentro de una transacción de base de datos, el worker puede ejecutarlo antes del `commit` y no encontrar los datos. Usa `->afterCommit()` o la opción `after_commit` de la conexión de colas.",
        },
        { type: "h2", text: "Diseñar jobs robustos" },
        {
          type: "p",
          text: "Asume que todo job puede ejecutarse **más de una vez**: un worker puede morir tras completar el trabajo pero antes de marcarlo como hecho. Por eso los jobs deben ser **idempotentes**: comprobar si el trabajo ya se hizo, usar claves de idempotencia con APIs de pago y operaciones del tipo actualizar o insertar. Para evitar duplicados simultáneos tienes `ShouldBeUnique` y el middleware `WithoutOverlapping`; para respetar límites de una API externa, `RateLimited`. Para procesos con muchos pasos, `Bus::batch` agrupa jobs y `Bus::chain` los encadena en orden.",
        },
        { type: "h2", text: "Eventos y listeners" },
        {
          type: "p",
          text: "Los **eventos** desacoplan quién provoca algo de quién reacciona. Cuando se confirma un pedido, el código de checkout solo dispara `PedidoConfirmado`; los listeners se encargan de enviar el email, actualizar estadísticas o notificar al almacén. Si un listener implementa `ShouldQueue`, se ejecuta en la cola.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// Evento
class PedidoConfirmado
{
    use Dispatchable, SerializesModels;
    public function __construct(public Pedido $pedido) {}
}

// Listener en cola (descubierto automáticamente en app/Listeners)
class EnviarEmailDeConfirmacion implements ShouldQueue
{
    public function handle(PedidoConfirmado $evento): void
    {
        Mail::to($evento->pedido->cliente)->send(new ConfirmacionPedido($evento->pedido));
    }
}

// Disparar
PedidoConfirmado::dispatch($pedido);`,
        },
        {
          type: "p",
          text: "No abuses de los eventos: si una acción **siempre** debe ocurrir como parte del caso de uso (descontar stock), es más claro llamarla directamente. Los eventos brillan para efectos secundarios opcionales o que pertenecen a otros módulos. Para monitorizar colas Redis en producción, **Horizon** ofrece un panel con métricas, tiempos de espera, jobs fallidos y escalado automático de workers.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Pasa a los jobs identificadores o modelos (que se serializan como id) en lugar de objetos grandes. El payload queda pequeño y el job trabaja con datos frescos de la base de datos.",
        },
        { type: "h2", text: "Tareas programadas" },
        {
          type: "p",
          text: "Muchas tareas en segundo plano no responden a un evento sino al reloj: limpiar registros antiguos, enviar resúmenes diarios o sincronizar catálogos. En Laravel 11+ se definen en `routes/console.php` con `Schedule::job(new LimpiarCarritos)->hourly()` o `Schedule::command('informes:enviar')->dailyAt('07:00')`. Añade `->withoutOverlapping()` para que una ejecución lenta no se solape con la siguiente y `->onOneServer()` si tienes varios servidores. Combinar el scheduler con jobs en cola mantiene el proceso de cron ligero y aprovecha los reintentos de las colas.",
        },
      ],
      keyTakeaways: [
        "Mueve el trabajo lento a jobs en cola y responde rápido al usuario.",
        "Diseña jobs idempotentes con reintentos, backoff y manejo de `failed`.",
        "Ejecuta `queue:restart` en cada despliegue y despacha con `afterCommit` dentro de transacciones.",
        "Usa eventos para efectos secundarios desacoplados y Horizon para monitorizar colas Redis.",
      ],
    },
    {
      slug: "laravel-cache-y-rendimiento",
      title: "Caché y rendimiento en Laravel",
      summary:
        "Acelera Laravel con Cache::remember y flexible, invalidación, locks atómicos, cachés de configuración y rutas, Octane y medición con Pulse.",
      skillId: "laravel",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La caché es la herramienta más potente para acelerar una aplicación y también una fuente clásica de bugs: datos obsoletos, claves que colisionan, avalanchas cuando una clave popular expira. Laravel ofrece una API unificada sobre Redis, Memcached, base de datos, archivos o DynamoDB, y varias cachés de framework que todo despliegue debería activar.",
        },
        { type: "h2", text: "Cachear datos" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
use Illuminate\Support\Facades\Cache;

// Patrón cache-aside: si no existe, calcula y guarda 10 minutos
$destacados = Cache::remember('productos:destacados', now()->addMinutes(10), function () {
    return Producto::publicados()->where('destacado', true)->with('categoria')->get();
});

// Stale-while-revalidate (Laravel 11+): fresco 5 min, se sirve obsoleto hasta 15 mientras se recalcula
$stats = Cache::flexible('dashboard:stats', [300, 900], fn () => Estadisticas::calcular());

// Invalidar al cambiar los datos
Producto::saved(fn () => Cache::forget('productos:destacados'));

// Lock atómico: solo un proceso ejecuta la sección crítica
Cache::lock('importar-catalogo', 600)->get(function () {
    // importación larga...
});

// Contadores atómicos
Cache::increment("visitas:producto:{$id}");`,
        },
        {
          type: "list",
          items: [
            "Usa claves con **espacio de nombres** y versión (`productos:destacados:v2`) para evitar colisiones y facilitar invalidaciones masivas.",
            "Elige el TTL según cuánto daño hace un dato obsoleto: un catálogo tolera minutos; un saldo, ninguno.",
            "Invalidar al escribir (`forget` en el observer o tras la acción) es más preciso que esperar al TTL.",
            "Las **etiquetas** (`Cache::tags(['productos'])`) permiten invalidar grupos, pero solo con drivers que las soportan, como Redis o Memcached.",
            "Cachear modelos Eloquent serializados ocupa más de lo que crees; para listados grandes cachea arrays o ids.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cuando una clave muy consultada expira, cientos de peticiones pueden recalcularla a la vez (cache stampede) y tumbar la base de datos. `Cache::flexible` y los locks atómicos son tus defensas.",
        },
        { type: "h2", text: "Cachés del framework" },
        {
          type: "code",
          lang: "bash",
          code: String.raw`php artisan optimize          # config:cache + route:cache + view:cache + event:cache
php artisan optimize:clear    # limpiarlas (por ejemplo, en local)`,
        },
        {
          type: "p",
          text: "`config:cache` combina toda la configuración en un solo archivo, `route:cache` precompila el registro de rutas y `view:cache` compila todas las plantillas Blade. Juntas reducen notablemente el tiempo de arranque de cada petición. Ejecútalas en cada despliegue, nunca en desarrollo, donde harían que tus cambios en `.env` o en rutas parezcan ignorados.",
        },
        { type: "h2", text: "Base de datos: donde se gana más" },
        {
          type: "list",
          items: [
            "Elimina N+1 con `with()` y activa `preventLazyLoading` fuera de producción.",
            "Selecciona solo las columnas necesarias y pagina siempre los listados; `cursorPaginate` escala mejor en tablas enormes.",
            "Añade índices para las columnas de `where`, `orderBy` y claves foráneas, y verifica con `EXPLAIN`.",
            "Usa `withCount`, `withSum` o consultas agregadas en lugar de cargar colecciones para contarlas en PHP.",
          ],
        },
        { type: "h2", text: "Octane y medición" },
        {
          type: "p",
          text: "**Laravel Octane** ejecuta tu aplicación sobre FrankenPHP, Swoole o RoadRunner, manteniéndola en memoria entre peticiones. Elimina el coste de arranque y puede multiplicar el rendimiento, pero exige cuidado con el estado: singletons con datos de usuario, propiedades estáticas que crecen y servicios que capturan la petición. Antes de optimizar, mide: **Laravel Pulse** muestra en un panel las peticiones y consultas más lentas, jobs y uso de caché; **Telescope** detalla cada petición en local; y un APM te da la visión de producción.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Define presupuestos de rendimiento (por ejemplo, menos de 20 consultas y menos de 200 ms por página) y vigílalos en tus tests con `DB::enableQueryLog()` o expectativas sobre el número de consultas.",
        },
        { type: "h2", text: "Caché HTTP y en el borde" },
        {
          type: "p",
          text: "No todo debe cachearse en Redis. Para páginas públicas que no dependen del usuario, las cabeceras HTTP de caché (`Cache-Control: public, max-age=300`) permiten que un CDN las sirva sin tocar tu servidor; Laravel ofrece el middleware `cache.headers` para configurarlas por ruta. Para respuestas personalizadas, usa `private` o `no-store`, y nunca cachees en un CDN respuestas que incluyan cookies de sesión o datos de un usuario concreto.",
        },
        {
          type: "p",
          text: "Para decidir qué cachear, empieza por las métricas: las consultas que más tiempo acumulan en total (frecuencia por duración) son mejores candidatas que la consulta más lenta pero poco usada. Y documenta cada clave de caché con su TTL y su estrategia de invalidación, porque la caché que nadie entiende acaba borrándose entera en cada incidente.",
        },
      ],
      keyTakeaways: [
        "Usa `Cache::remember` o `Cache::flexible` con claves con espacio de nombres e invalidación explícita.",
        "Protégete de las avalanchas de caché con stale-while-revalidate y locks atómicos.",
        "Ejecuta `php artisan optimize` en cada despliegue para cachear configuración, rutas y vistas.",
        "Mide con Pulse, Telescope o un APM antes de optimizar; la base de datos suele ser el cuello de botella.",
      ],
    },
    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "laravel-testing-con-pest-y-phpunit",
      title: "Testing en Laravel con Pest y PHPUnit",
      summary:
        "Escribe tests de features y unitarios con Pest, usa factories, RefreshDatabase, fakes de colas y correo, y prueba APIs autenticadas con Sanctum.",
      skillId: "laravel",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Laravel está diseñado para que testear sea fácil. Trae helpers para simular peticiones HTTP, autenticarse, comprobar la base de datos y falsear colas, correo, eventos, almacenamiento y peticiones HTTP salientes. Puedes escribir los tests con **PHPUnit** o con **Pest**, una capa sobre PHPUnit con sintaxis más expresiva, que el instalador de Laravel ofrece como opción por defecto.",
        },
        { type: "h2", text: "Tests de feature con Pest" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// tests/Feature/ProductosTest.php
use App\Models\Producto;
use App\Models\User;

uses(Illuminate\Foundation\Testing\RefreshDatabase::class);  // suele declararse en tests/Pest.php

it('muestra solo productos publicados', function () {
    Producto::factory()->publicado()->create(['nombre' => 'Visible']);
    Producto::factory()->borrador()->create(['nombre' => 'Oculto']);

    $this->get('/productos')
        ->assertOk()
        ->assertSee('Visible')
        ->assertDontSee('Oculto');
});

it('impide que un usuario edite productos de otro', function () {
    $producto = Producto::factory()->create();

    $this->actingAs(User::factory()->create())
        ->put("/panel/productos/{$producto->id}", ['nombre' => 'Hackeado'])
        ->assertForbidden();

    expect($producto->fresh()->nombre)->not->toBe('Hackeado');
});

it('valida el nombre', function (string $nombre) {
    $this->actingAs(User::factory()->admin()->create())
        ->post('/panel/productos', ['nombre' => $nombre])
        ->assertSessionHasErrors('nombre');
})->with(['', 'ab', str_repeat('x', 121)]);`,
          caption: "RefreshDatabase envuelve cada test en una transacción o recrea el esquema.",
        },
        {
          type: "list",
          items: [
            "Los **tests de feature** recorren la aplicación completa (rutas, middleware, validación, base de datos) y dan más confianza por test escrito. Los **unitarios** prueban clases aisladas rápidamente.",
            "`RefreshDatabase` deja la base de datos limpia en cada test. Usa SQLite en memoria para velocidad o el mismo motor que producción si dependes de funciones específicas.",
            "Las factories con estados (`->publicado()`, `->admin()`) hacen los tests legibles y cortos.",
            "`with([...])` en Pest equivale a un data provider: el mismo test con varios datos.",
          ],
        },
        { type: "h2", text: "Fakes: probar efectos sin ejecutarlos" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
use Illuminate\Support\Facades\{Bus, Event, Http, Mail, Queue};

it('confirma el pedido, despacha la factura y llama a la pasarela', function () {
    Queue::fake();
    Mail::fake();
    Http::fake([
        'api.pagos.test/*' => Http::response(['estado' => 'aprobado'], 200),
    ]);
    Http::preventStrayRequests();          // falla si se llama a otra URL real

    $usuario = User::factory()->create();

    $this->actingAs($usuario)->post('/checkout')->assertRedirect();

    Queue::assertPushed(GenerarFactura::class, fn ($job) => $job->pedido->usuario_id === $usuario->id);
    Http::assertSent(fn ($req) => $req->url() === 'https://api.pagos.test/cobros');
    $this->assertDatabaseHas('pedidos', ['usuario_id' => $usuario->id, 'estado' => 'pagado']);
});`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Sin `Http::preventStrayRequests()` un test puede llamar por accidente a una API real (y cobrar de verdad en un entorno sandbox mal configurado). Actívalo de forma global en `tests/Pest.php`.",
        },
        { type: "h2", text: "Probar APIs" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
use Laravel\Sanctum\Sanctum;

it('lista los pedidos del usuario autenticado', function () {
    $usuario = User::factory()->hasPedidos(3)->create();
    User::factory()->hasPedidos(2)->create();              // pedidos de otro usuario

    Sanctum::actingAs($usuario, ['pedidos:leer']);

    $this->getJson('/api/pedidos')
        ->assertOk()
        ->assertJsonCount(3, 'data')
        ->assertJsonStructure(['data' => [['id', 'total', 'estado']]]);
});

it('rechaza peticiones sin token', function () {
    $this->getJson('/api/pedidos')->assertUnauthorized();
});`,
        },
        {
          type: "p",
          text: "Ejecuta la suite con `php artisan test --parallel` para repartirla entre núcleos, y con `--coverage` si tienes Xdebug o PCOV. Pest añade herramientas como los **tests de arquitectura** (`arch()->expect('App\\Models')->toExtend(Model::class)`) para hacer cumplir convenciones, por ejemplo que no queden `dd()` en el código. Integra la suite en CI junto con Laravel Pint (estilo) y Larastan (PHPStan para Laravel).",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prioriza tests de feature en los flujos críticos: registro, login, pagos y permisos. Un test que comprueba un 403 para otro usuario vale más que diez tests de getters.",
        },
        { type: "h2", text: "Tests rápidos y fiables" },
        {
          type: "p",
          text: "Una suite lenta deja de ejecutarse. Mantén los tests rápidos usando SQLite en memoria cuando sea posible, `--parallel` en CI y factories que creen solo lo necesario (`Producto::factory()->make()` construye el modelo sin guardarlo). Evita los tests frágiles: no dependas del orden de ejecución ni de la hora actual; usa `$this->travelTo(now()->addDays(3))` o `Carbon::setTestNow()` para controlar el tiempo, y `Str::createUuidsUsing()` o semillas fijas para valores aleatorios. Cuando un test falla de forma intermitente, trátalo como un bug: un test en el que nadie confía es peor que no tenerlo. Por último, recuerda que `php artisan test --filter=checkout` ejecuta solo los tests que coinciden, ideal mientras desarrollas.",
        },
        {
          type: "p",
          text: "Organiza la suite por niveles: muchos tests de feature para los flujos de usuario, tests unitarios para la lógica de dominio con muchos casos (cálculo de impuestos, reglas de envío) y unos pocos tests de extremo a extremo en navegador con **Laravel Dusk** o Pest con su plugin de navegador para los flujos críticos con JavaScript. Ejecuta los más rápidos en cada commit y los de navegador antes de cada despliegue.",
        },
      ],
      keyTakeaways: [
        "Los tests de feature recorren rutas, middleware y base de datos con muy poco código.",
        "Usa factories con estados y `RefreshDatabase` para tests aislados y legibles.",
        "Falsea colas, correo y HTTP, y bloquea peticiones reales con `preventStrayRequests`.",
        "Prueba APIs con `Sanctum::actingAs` y aserciones JSON, y ejecuta la suite en paralelo en CI.",
      ],
    },
    {
      slug: "laravel-despliegue-y-seguridad",
      title: "Desplegar Laravel en producción de forma segura",
      summary:
        "Despliega Laravel sin caídas: configuración de entorno, migraciones, workers, scheduler, logs y la lista de comprobación de seguridad esencial.",
      skillId: "laravel",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Llevar una aplicación Laravel a producción es más que copiar archivos. Necesitas una configuración segura, un proceso de despliegue repetible sin tiempo de caída, procesos en segundo plano supervisados y visibilidad de lo que ocurre. Puedes hacerlo con servidores propios, con servicios gestionados como Laravel Cloud, Forge o Vapor, o con contenedores; los principios son los mismos.",
        },
        { type: "h2", text: "Configuración de producción" },
        {
          type: "code",
          lang: "bash",
          code: String.raw`# .env de producción (gestionado como secreto, nunca en Git)
APP_ENV=production
APP_DEBUG=false
APP_KEY=base64:...            # php artisan key:generate, una vez; no la cambies
APP_URL=https://tienda.example.com
LOG_CHANNEL=stack
LOG_LEVEL=warning
SESSION_SECURE_COOKIE=true
SESSION_DRIVER=redis
CACHE_STORE=redis
QUEUE_CONNECTION=redis`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`APP_DEBUG=true` en producción muestra trazas con variables de entorno, consultas y rutas internas a cualquier visitante que provoque un error. Es una de las filtraciones más comunes en aplicaciones Laravel.",
        },
        {
          type: "p",
          text: "La `APP_KEY` cifra cookies, sesiones y todo lo que pase por `Crypt`. Si la cambias, los usuarios pierden sus sesiones y los datos cifrados quedan ilegibles; para rotarla, Laravel admite claves anteriores en `APP_PREVIOUS_KEYS`. La raíz del servidor web debe apuntar a `public/` y nada más.",
        },
        { type: "h2", text: "Un script de despliegue" },
        {
          type: "code",
          lang: "bash",
          code: String.raw`#!/usr/bin/env bash
set -euo pipefail

cd /var/www/releases/$RELEASE
composer install --no-dev --optimize-autoloader --no-interaction
npm ci && npm run build                  # assets con Vite

ln -sfn /var/www/shared/.env .env
ln -sfn /var/www/shared/storage storage

php artisan migrate --force              # --force: confirmación en producción
php artisan optimize                     # config, rutas, vistas y eventos en caché

ln -sfn /var/www/releases/$RELEASE /var/www/current   # cambio atómico
sudo systemctl reload php8.4-fpm         # limpia OPcache
php artisan queue:restart                # workers toman el código nuevo`,
          caption: "Despliegue por releases: el enlace simbólico cambia de forma atómica.",
        },
        {
          type: "list",
          items: [
            "Las migraciones deben ser **compatibles hacia atrás**: durante unos segundos conviven el código viejo y el esquema nuevo. Para renombrar una columna, añade la nueva, migra datos, despliega el código y elimina la vieja en otro despliegue.",
            "Ejecuta los workers de colas con Supervisor o systemd, con reinicio automático y `--max-time` para reciclarlos periódicamente.",
            "El **scheduler** se define en `routes/console.php` (Laravel 11+) y necesita una única entrada de cron: `* * * * * php artisan schedule:run`. Usa `->onOneServer()` si tienes varios servidores.",
            "Expón el endpoint `/up` al balanceador para comprobaciones de salud.",
          ],
        },
        { type: "h2", text: "Lista de comprobación de seguridad" },
        {
          type: "list",
          items: [
            "**XSS**: usa `{{ }}` en Blade; revisa cada `{!! !!}`.",
            "**SQLi**: Eloquent y el query builder usan consultas preparadas, pero `whereRaw`, `DB::raw` y `orderByRaw` con entrada del usuario no. Usa bindings: `whereRaw('precio > ?', [$min])`.",
            "**CSRF**: el grupo `web` verifica tokens; no excluyas rutas sin una razón clara (por ejemplo webhooks firmados).",
            "**Asignación masiva**: `$fillable` y `$request->validated()` siempre.",
            "**Autorización**: policies en cada acción sobre un recurso; prueba los 403 en tests.",
            "**Límites de tasa** en login, registro, recuperación de contraseña y APIs públicas.",
            "**Subidas**: valida con `mimes` y `max`, guarda en discos no públicos y sirve archivos privados con URLs temporales firmadas.",
            "**Dependencias**: `composer audit` y `npm audit` en CI; actualiza Laravel dentro de su ventana de soporte de seguridad.",
            "**Cabeceras**: HSTS, `X-Content-Type-Options` y una Content-Security-Policy, por middleware o en el servidor web.",
          ],
        },
        { type: "h2", text: "Observabilidad" },
        {
          type: "p",
          text: "Configura logs estructurados (canal `stack` hacia `stderr` en contenedores o hacia un servicio externo), envía excepciones a un servicio de seguimiento de errores y añade contexto con `Log::withContext(['request_id' => ...])` o `Context::add()` en Laravel 11+, que propaga ese contexto también a los jobs. Pulse te da métricas de la aplicación y Horizon de las colas. Define alertas sobre la tasa de errores, la latencia y el tamaño de las colas, no solo sobre la CPU.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ensaya el despliegue en un entorno de staging idéntico a producción y ten un procedimiento de rollback probado: volver al release anterior debe ser cambiar un enlace simbólico, no una emergencia.",
        },
        { type: "h2", text: "Actualizar Laravel" },
        {
          type: "p",
          text: "Laravel publica una versión mayor al año, con correcciones de errores durante 18 meses y de seguridad durante 2 años. Desde Laravel 11 los cambios incompatibles entre versiones son pocos, pero conviene actualizar con regularidad: lee la guía de actualización oficial, actualiza en una rama con la suite de tests completa y apóyate en herramientas como Laravel Shift o Rector para automatizar los cambios mecánicos.",
        },
      ],
      keyTakeaways: [
        "En producción: `APP_DEBUG=false`, secretos fuera de Git y la raíz web en `public/`.",
        "Despliega por releases con migraciones compatibles hacia atrás, `optimize` y `queue:restart`.",
        "Supervisa workers y programa el scheduler con una sola entrada de cron.",
        "Revisa la lista de seguridad: XSS, SQL crudo, CSRF, asignación masiva, autorización y límites de tasa.",
      ],
    },
  ],
};

export default track;
