import type { Lesson } from "../../types";

/** Laravel (formato guiado): lecciones 17–24. Plan: docs/curriculum/laravel.md */
const lessons: Lesson[] = [
  {
    slug: "laravel-autorizacion-policies",
    title: "Autorización: gates y policies",
    summary: "Decide quién puede hacer qué con gates y policies, úsalas en controladores, rutas y vistas, y evita que un usuario toque datos ajenos (IDOR).",
    skillId: "laravel",
    level: "intermedio",
    minutes: 8,
    module: "Formularios, usuarios y permisos",
    objective: "decidir quién puede hacer qué con gates y policies, y evitar que un usuario toque datos ajenos (IDOR).",
    blocks: [
      {
        type: "p",
        text: "Un cliente entra a `/pedidos/301` y ve su pedido. Por curiosidad cambia la URL a `/pedidos/302` y ve el pedido de otra persona: su dirección, su teléfono, lo que compró. El login funcionó perfecto; lo que faltó fue preguntar si ese pedido era suyo.",
      },
      {
        type: "term",
        term: "Autorización",
        definition: "decidir si un usuario ya identificado puede hacer una acción concreta, como editar este pastel o ver este pedido.",
      },
      {
        type: "term",
        term: "IDOR",
        definition: "un fallo en el que alguien accede a datos ajenos con solo cambiar un id en la URL o en la petición, porque la app no revisa a quién pertenecen.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El login es el portero del edificio: sabe que vives ahí. La autorización es la llave de tu departamento: entrar al edificio no te deja abrir la puerta de tus vecinos.",
      },
      { type: "h2", text: "Policies: las reglas de un modelo" },
      {
        type: "term",
        term: "Policy",
        definition: "una clase que agrupa las reglas de permiso de un modelo: quién puede ver, editar o borrar un pedido. Laravel la encuentra sola si se llama como el modelo más `Policy`.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// php artisan make:policy PedidoPolicy --model=Pedido
class PedidoPolicy
{
    public function view(User $user, Pedido $pedido): bool
    {
        return $user->id === $pedido->user_id;
    }

    public function cancel(User $user, Pedido $pedido): bool
    {
        return $user->id === $pedido->user_id && $pedido->estado === 'pendiente';
    }
}`,
      },
      {
        type: "p",
        text: "Cada método recibe al usuario y el pedido, y devuelve `true` o `false`. Fíjate que `cancel` combina dos condiciones: que sea suyo y que todavía no haya salido. Las reglas de negocio de permisos viven aquí, en un solo lugar.",
      },
      { type: "h2", text: "Usarla en todos lados" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// En el controlador: 403 si no está permitido
public function show(Pedido $pedido)
{
    Gate::authorize('view', $pedido);
    return view('pedidos.show', compact('pedido'));
}

// En la ruta
Route::post('/pedidos/{pedido}/cancelar', CancelarPedido::class)->middleware('can:cancel,pedido');

// En Blade: @can('cancel', $pedido) <button>Cancelar</button> @endcan`,
      },
      {
        type: "check",
        question: "Ocultaste el botón «Cancelar» con `@can` para quien no puede cancelar. ¿Alcanza con eso?",
        options: [
          "Sí: si no ve el botón, no tiene forma de enviar la petición para cancelar.",
          "No: alguien puede enviar la petición directamente. La ruta o el controlador también deben autorizar.",
          "Sí, porque `@can` también registra la regla en la ruta y la bloquea para ese usuario.",
        ],
        answer: 1,
        explanation: "Ocultar un botón es comodidad, no seguridad. Cualquiera puede armar la petición a mano. La autorización real va en el servidor: `Gate::authorize`, el middleware `can` o el Form Request.",
      },
      { type: "h2", text: "Gates: permisos que no son de un modelo" },
      {
        type: "p",
        text: "Algunos permisos no dependen de una fila, como «puede ver el panel de ventas». Para eso hay gates: reglas con nombre que defines en `AppServiceProvider`, por ejemplo `Gate::define('ver-ventas', fn (User $u) => $u->es_admin);`, y usas igual que las policies.",
      },
      {
        type: "compare",
        caption: "Gate o policy",
        columns: ["Gate", "Policy"],
        rows: [
          { label: "Para qué", values: ["Permisos generales", "Permisos sobre un modelo concreto"] },
          { label: "Ejemplo", values: ["Ver el panel de ventas", "Editar este pastel, cancelar este pedido"] },
          { label: "Dónde vive", values: ["Una función en un provider", "Una clase por modelo"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Otra defensa contra IDOR: buscar a través del usuario. `$request->user()->pedidos()->findOrFail($id)` solo encuentra pedidos suyos; los demás dan 404. Combínalo con policies para las reglas más finas.",
      },
      {
        type: "try",
        prompt: "En la pastelería, los empleados pueden editar cualquier pastel, pero solo el administrador puede borrarlos. ¿Cómo escribirías los métodos `update` y `delete` de `PastelPolicy`?",
        answer: "`update(User $u, Pastel $p): bool { return $u->es_empleado || $u->es_admin; }` y `delete(User $u, Pastel $p): bool { return $u->es_admin; }`. Si el administrador puede todo, también puedes usar el método `before`, que se evalúa antes que los demás.",
      },
      {
        type: "check",
        question: "Un test entra como el usuario A y pide `GET /pedidos/{id}` con un pedido del usuario B. ¿Qué debería responder la app?",
        options: [
          "200 con el pedido, porque A inició sesión.",
          "403 (o 404), porque el pedido no es de A.",
          "302 al login.",
        ],
        answer: 1,
        explanation: "A está identificado, así que no corresponde mandarlo al login. Lo correcto es negar el acceso. Ese test, «otro usuario recibe 403», es de los más valiosos que puedes escribir.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto cerraste el módulo de usuarios. El siguiente trata de cómo crece una app: empieza por el contenedor de servicios, la pieza que arma por dentro tus controladores, jobs y clases.",
      },
    ],
    keyTakeaways: [
      "Autenticar es saber quién es; autorizar es decidir qué puede hacer.",
      "Las policies agrupan los permisos de un modelo; los gates, permisos generales.",
      "Autoriza en el servidor (`Gate::authorize`, `can`, Form Request); ocultar botones no alcanza.",
      "Contra IDOR, autoriza cada acción sobre un recurso o búscalo a través del usuario.",
    ],
  },
  {
    slug: "laravel-contenedor-y-providers",
    title: "El contenedor de servicios y los providers",
    summary: "Cómo Laravel arma tus clases con autowiring, cuándo registrar una interfaz con bind o singleton y cómo cambiar una implementación en un test.",
    skillId: "laravel",
    level: "avanzado",
    minutes: 9,
    module: "Cuando la app crece",
    objective: "explicar cómo Laravel arma tus clases, registrar una interfaz con `bind` o `singleton` y cambiarla en un test.",
    blocks: [
      {
        type: "p",
        text: "Tu clase `CrearPedido` necesita una pasarela de pago y una calculadora de impuestos. Nunca escribiste `new CrearPedido(new MercadoPagoPasarela(...), ...)`, y sin embargo el controlador la recibe lista. ¿Quién la armó? Y cuando quieras probar sin cobrar de verdad, ¿cómo cambias la pasarela?",
      },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "que una clase reciba lo que necesita (sus dependencias) desde afuera, por ejemplo en el constructor, en lugar de crearlo ella misma.",
      },
      {
        type: "term",
        term: "Contenedor de servicios",
        definition: "la pieza de Laravel que crea objetos con todas sus dependencias. Mira qué pide cada constructor y lo arma; si esas piezas necesitan otras, también las arma.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la cocina de un restaurante. El mesero pide «un pollo con puré» y no le importa quién pela las papas: la cocina sabe qué hace falta y lo prepara. Si un día cambias de proveedor de carne, el mesero ni se entera.",
      },
      { type: "h2", text: "Autowiring: armado automático" },
      {
        type: "code",
        lang: "php",
        code: `<?php
final class CrearPedido
{
    public function __construct(
        private PasarelaDePago $pasarela,           // interfaz: necesita un registro
        private CalculadoraDeImpuestos $impuestos,  // clase concreta: se arma sola
    ) {}
}
class CheckoutController extends Controller
{
    public function __invoke(Request $request, CrearPedido $crearPedido)
    {
        return $crearPedido->ejecutar($request->user()->carrito);
    }
}`,
      },
      {
        type: "p",
        text: "Cuando el controlador pide `CrearPedido`, el contenedor lee su constructor, ve que necesita dos cosas y las arma primero. Si son clases concretas, no tienes que registrar nada. Eso se llama autowiring y funciona en controladores, jobs, comandos, listeners y middleware.",
      },
      {
        type: "p",
        text: "El problema aparece con las interfaces. `PasarelaDePago` es un contrato, no una clase que se pueda crear: el contenedor no sabe si usar Mercado Pago, Stripe u otra. Si no se lo dices, falla con `Target [PasarelaDePago] is not instantiable`.",
      },
      {
        type: "check",
        question: "Ves el error `Target [App\\Contracts\\Notificador] is not instantiable`. ¿Qué significa?",
        options: [
          "Que la clase `Notificador` tiene un error de sintaxis y PHP no la puede cargar.",
          "Que alguien pidió la interfaz `Notificador` y nadie registró qué clase concreta usar.",
          "Que el contenedor de servicios está desactivado en `config/app.php` y no puede crear ninguna clase.",
        ],
        answer: 1,
        explanation: "Las interfaces no se pueden instanciar. Hay que registrar en un provider qué implementación corresponde, con `bind` o `singleton`.",
      },
      { type: "h2", text: "Registrar en un service provider" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// app/Providers/AppServiceProvider.php
public function register(): void
{
    // Cada vez que alguien pida la interfaz, se crea una instancia nueva
    $this->app->bind(PasarelaDePago::class, MercadoPagoPasarela::class);

    // Una sola instancia compartida durante toda la petición o proceso
    $this->app->singleton(ClienteGeo::class, fn () => new ClienteGeo(config('services.geo.key')));
}`,
      },
      {
        type: "p",
        text: "Un service provider es la clase donde se arranca la app. Tiene dos momentos: `register()`, solo para registrar en el contenedor, y `boot()`, para todo lo que usa otros servicios, como definir gates o activar `preventLazyLoading`. Tus providers se listan en `bootstrap/providers.php`.",
      },
      {
        type: "compare",
        caption: "Formas de registrar en el contenedor",
        columns: ["Qué hace", "Cuándo usarlo"],
        rows: [
          { label: "bind", values: ["Instancia nueva cada vez", "Objetos baratos o con estado propio por uso"] },
          { label: "singleton", values: ["Una instancia, reutilizada", "Clientes de servicios externos, costosos de crear y sin datos de usuario"] },
          { label: "scoped", values: ["Una por petición o por job", "Datos del contexto actual, en apps que viven entre peticiones"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un singleton que guarda datos del usuario actual es un fallo de seguridad en procesos que atienden muchas peticiones seguidas, como los workers de colas u Octane (un modo que mantiene la app en memoria entre peticiones): el siguiente usuario vería datos del anterior. Usa `scoped` o pasa esos datos como argumentos.",
      },
      { type: "h2", text: "La recompensa: cambiar piezas en los tests" },
      {
        type: "p",
        text: "Como nadie hace `new MercadoPagoPasarela()` dentro del código, en un test puedes decirle al contenedor que entregue una pasarela falsa: `$this->app->instance(PasarelaDePago::class, new PasarelaFalsa());`. El checkout corre completo y no se cobra nada.",
      },
      {
        type: "p",
        text: "Las facades, como `Cache::get` o `Mail::to`, son atajos hacia objetos del contenedor. Por eso también se pueden reemplazar en tests con `Mail::fake()`. Son cómodas; en clases con lógica importante, recibir las dependencias en el constructor deja más claro qué necesita cada una.",
      },
      {
        type: "try",
        prompt: "Tu app guarda facturas en el disco local, pero producción usará un servicio de almacenamiento en la nube. ¿Cómo lo diseñarías para cambiar de uno a otro sin tocar las clases que guardan facturas?",
        answer: "Crea una interfaz, por ejemplo `AlmacenDeFacturas`, con un método `guardar`. Haz dos implementaciones (local y nube) y registra en el provider cuál usar según la configuración: `$this->app->bind(AlmacenDeFacturas::class, config('facturas.driver') === 'nube' ? AlmacenNube::class : AlmacenLocal::class);`. Las clases solo piden la interfaz.",
      },
      {
        type: "check",
        question: "¿Dónde registras el binding de una interfaz y dónde defines un gate?",
        options: [
          "Los dos en `register()`, que es el único método del provider que Laravel ejecuta.",
          "El binding en `register()`; el gate en `boot()`, cuando todos los servicios ya están registrados.",
          "Los dos en `routes/web.php`, para que estén disponibles antes de cada ruta.",
        ],
        answer: 1,
        explanation: "`register()` solo debería registrar cosas en el contenedor, porque otros providers quizá no corrieron todavía. `boot()` se ejecuta después, con todo disponible.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El contenedor también arma los jobs, que son la base del trabajo en segundo plano. En la próxima lección sacas de la petición las tareas lentas, como enviar emails o generar facturas.",
      },
    ],
    keyTakeaways: [
      "El contenedor arma tus clases leyendo sus constructores (autowiring).",
      "Las interfaces necesitan un registro: `bind` crea instancias nuevas y `singleton` comparte una.",
      "En `register()` se registra; en `boot()` se usa lo registrado.",
      "Programar contra interfaces permite cambiar implementaciones en tests con `instance()`.",
    ],
    practice: ["laravel-contenedor-de-servicios"],
  },
  {
    slug: "laravel-colas-y-jobs",
    title: "Colas y jobs: trabajo en segundo plano",
    summary: "Mueve tareas lentas a jobs en cola, configura reintentos, hazlos idempotentes, despáchalos después del commit y mantén vivos los workers.",
    skillId: "laravel",
    level: "avanzado",
    minutes: 9,
    module: "Cuando la app crece",
    objective: "mover una tarea lenta a un job con reintentos, idempotente y despachado después del commit.",
    blocks: [
      {
        type: "p",
        text: "Al confirmar un pedido, tu app genera la factura en PDF, la envía por email y avisa al local. Son seis segundos en los que el cliente mira una rueda girando. Si el servicio de email falla, el pedido entero da error, aunque el pago ya se hizo.",
      },
      {
        type: "term",
        term: "Cola",
        definition: "una lista de tareas pendientes guardada en la base de datos, Redis u otro servicio. La app agrega tareas y otros procesos las van tomando y ejecutando.",
      },
      {
        type: "term",
        term: "Job",
        definition: "una tarea que se ejecuta en segundo plano, escrita como una clase con un método `handle`.",
      },
      {
        type: "term",
        term: "Worker",
        definition: "un proceso que corre todo el tiempo, toma jobs de la cola y los ejecuta. Se inicia con `php artisan queue:work`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En una pastelería con mucho movimiento, quien atiende en el mostrador toma el pedido, te da un número y sigue atendiendo. En la cocina, los pasteleros (los workers) van tomando las comandas de la fila (la cola). El cliente no espera parado frente al horno.",
      },
      { type: "h2", text: "Tu primer job" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// php artisan make:job GenerarFactura
class GenerarFactura implements ShouldQueue
{
    use Queueable;
    public int $tries = 5;                         // intentos antes de darlo por fallido
    public array $backoff = [10, 60, 300];         // segundos entre reintentos

    public function __construct(public Pedido $pedido) {}   // viaja solo el id
    public function handle(GeneradorPdf $pdf): void
    {
        if ($this->pedido->factura_path) return;   // ya se hizo: no repetir
        $this->pedido->update(['factura_path' => $pdf->factura($this->pedido)]);
    }
}`,
      },
      {
        type: "p",
        text: "Lo despachas con `GenerarFactura::dispatch($pedido);` y la petición responde al instante. El modelo se guarda en la cola solo como id y el worker lo vuelve a buscar, así trabaja con datos frescos. `handle` puede pedir dependencias: el contenedor las arma.",
      },
      {
        type: "list",
        items: [
          "El tipo de cola se elige con `QUEUE_CONNECTION` en el `.env`: `database` por defecto, `redis` cuando hay mucho volumen.",
          "Con `sync` el job se ejecuta en el momento, sin cola: útil en tests, nunca en producción.",
          "Los jobs que agotan sus intentos van a la tabla `failed_jobs`; los reintentas con `php artisan queue:retry`.",
        ],
      },
      {
        type: "check",
        question: "Despachaste un job, pero nunca se ejecuta y la tabla `jobs` crece. ¿Qué es lo más probable?",
        options: [
          "El job tiene un error de sintaxis y Laravel lo deja en espera.",
          "No hay ningún worker corriendo `php artisan queue:work`.",
          "La cola está llena y Laravel ignora los jobs nuevos.",
        ],
        answer: 1,
        explanation: "La cola solo guarda tareas; alguien tiene que procesarlas. En local abre una terminal con `queue:work`; en producción, un supervisor mantiene los workers vivos.",
      },
      { type: "h2", text: "Jobs que aguantan fallas" },
      {
        type: "p",
        text: "Un worker puede caerse justo después de terminar un job y antes de marcarlo como hecho. Entonces el job corre otra vez. Por eso todo job debe poder repetirse sin causar daño.",
      },
      {
        type: "term",
        term: "Idempotente",
        definition: "una operación que da el mismo resultado si la haces una vez o varias. Generar la factura «si todavía no existe» es idempotente; «cobrar 100 pesos» no lo es.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si despachas un job dentro de una transacción, el worker puede tomarlo antes del commit y no encontrar el pedido. Usa `GenerarFactura::dispatch($pedido)->afterCommit();` o activa `after_commit` en la configuración de la cola.",
      },
      {
        type: "try",
        prompt: "Un job cobra una suscripción mensual llamando a la pasarela de pagos. ¿Qué harías para que un reintento no cobre dos veces?",
        answer: "Hacerlo idempotente: antes de cobrar, revisar si ese mes ya tiene un pago registrado, y enviar a la pasarela una clave de idempotencia (por ejemplo `suscripcion-42-2026-12`) para que rechace un segundo cobro con la misma clave. Además, `ShouldBeUnique` evita que haya dos jobs iguales en la cola a la vez.",
      },
      {
        type: "check",
        question: "Desplegaste una corrección en un job, pero los errores siguen apareciendo igual que antes. ¿Qué olvidaste?",
        options: [
          "Borrar la tabla `jobs`, porque guarda una copia del código viejo de cada job.",
          "Ejecutar `php artisan queue:restart`: los workers cargaron el código viejo en memoria y lo siguen usando.",
          "Volver a despachar todos los jobs a mano, porque los que estaban en la cola usan la versión anterior.",
        ],
        answer: 1,
        explanation: "Un worker carga la app una vez y la mantiene en memoria. `queue:restart` les pide terminar el job actual y reiniciarse con el código nuevo. Va en todo script de despliegue.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los jobs ejecutan tareas que alguien pide. En la próxima lección ves dos formas más de disparar trabajo: eventos que avisan «pasó algo» y tareas que corren solas según el reloj.",
      },
    ],
    keyTakeaways: [
      "Las tareas lentas van a jobs en cola; la petición responde al instante.",
      "Un worker (`queue:work`) procesa la cola; sin worker, nada se ejecuta.",
      "Diseña jobs idempotentes, con reintentos y espera creciente entre intentos.",
      "Despacha con `afterCommit` dentro de transacciones y ejecuta `queue:restart` en cada despliegue.",
    ],
  },
  {
    slug: "laravel-eventos-y-tareas-programadas",
    title: "Eventos, listeners y tareas programadas",
    summary: "Desacopla efectos secundarios con eventos y listeners en cola, y programa tareas periódicas con el scheduler de Laravel y una sola entrada de cron.",
    skillId: "laravel",
    level: "avanzado",
    minutes: 8,
    module: "Cuando la app crece",
    objective: "desacoplar efectos secundarios con eventos y programar tareas periódicas con el scheduler.",
    blocks: [
      {
        type: "p",
        text: "Cuando se confirma un pedido pasan cada vez más cosas: email al cliente, aviso a la cocina, puntos de fidelidad, estadísticas. El método `confirmar` ya tiene cuarenta líneas y cada área nueva de la empresa le agrega otra. Además, todas las noches hay que borrar carritos abandonados.",
      },
      {
        type: "term",
        term: "Evento",
        definition: "un aviso de que algo pasó en tu app, como «pedido confirmado». Quien lo dispara no sabe quién reacciona.",
      },
      {
        type: "term",
        term: "Listener",
        definition: "una clase que reacciona a un evento, por ejemplo enviando un email cuando se confirma un pedido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un evento es como el timbre de la cocina que suena cuando sale un pedido. El cocinero no avisa a cada mesero uno por uno: toca el timbre y cada uno hace lo suyo. Si se suma un mesero nuevo, el cocinero no cambia nada.",
      },
      { type: "h2", text: "Disparar y escuchar" },
      {
        type: "code",
        lang: "php",
        code: `<?php
class PedidoConfirmado
{
    use Dispatchable, SerializesModels;
    public function __construct(public Pedido $pedido) {}
}
// app/Listeners: Laravel lo descubre por el tipo del parámetro
class EnviarConfirmacion implements ShouldQueue
{
    public function handle(PedidoConfirmado $evento): void
    {
        Mail::to($evento->pedido->cliente)->send(new ConfirmacionPedido($evento->pedido));
    }
}
PedidoConfirmado::dispatch($pedido);   // en el caso de uso`,
      },
      {
        type: "p",
        text: "El evento es una clase simple con los datos de lo que pasó. El listener recibe el evento en `handle`. Como implementa `ShouldQueue`, se ejecuta en la cola: si el email falla, el pedido igual queda confirmado y el envío se reintenta.",
      },
      {
        type: "check",
        question: "Marketing quiere sumar puntos de fidelidad cada vez que se confirma un pedido. Con eventos, ¿qué cambias?",
        options: [
          "Agregas una línea más en el método `confirmar`, justo después de disparar el evento, para sumar los puntos.",
          "Creas un listener nuevo para `PedidoConfirmado`; el código de confirmación no se toca.",
          "Creas un evento nuevo, `PuntosSumados`, y lo disparas también desde `confirmar`.",
        ],
        answer: 1,
        explanation: "Esa es la ventaja: quien dispara el evento no cambia. Cada reacción nueva es un listener más.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No abuses de los eventos. Si algo **siempre** tiene que pasar como parte de la operación, como descontar el stock, llámalo directamente: escondido en un listener, nadie lo ve al leer el código. Los eventos son para efectos secundarios.",
      },
      { type: "h2", text: "Tareas que corren solas" },
      {
        type: "term",
        term: "Scheduler",
        definition: "el programador de tareas de Laravel: defines en código qué comando o job corre y cada cuánto, y un solo proceso del sistema lo activa cada minuto.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// routes/console.php
use Illuminate\\Support\\Facades\\Schedule;

Schedule::job(new LimpiarCarritosAbandonados)->dailyAt('03:00');

Schedule::command('informes:ventas')
    ->weekdays()->at('07:30')
    ->withoutOverlapping()     // no arranca si la anterior sigue corriendo
    ->onOneServer();           // con varios servidores, corre en uno solo`,
      },
      {
        type: "p",
        text: "En el servidor agregas una sola línea al cron, el reloj de tareas del sistema: `* * * * * php artisan schedule:run`. Cada minuto, Laravel revisa qué tareas tocan y las lanza. Para ver lo programado, `php artisan schedule:list`; en local, `php artisan schedule:work` lo simula.",
      },
      {
        type: "diagram",
        caption: "El cron solo despierta a Laravel cada minuto; las reglas de horario viven en tu código.",
        layout: "flow",
        nodes: [
          { label: "cron", sub: "cada minuto" },
          { label: "schedule:run", sub: "¿qué toca ahora?", highlight: true },
          { label: "Comando o job", sub: "a las 03:00, limpiar" },
          { label: "Cola", sub: "si es un job, lo toma un worker" },
        ],
      },
      {
        type: "try",
        prompt: "Cada hora hay que sincronizar el catálogo con un proveedor; a veces tarda más de una hora. Con dos servidores, ¿qué opciones agregas para que no se pisen?",
        answer: "`Schedule::job(new SincronizarCatalogo)->hourly()->withoutOverlapping()->onOneServer();` `withoutOverlapping` evita que arranque si la anterior sigue, y `onOneServer` que los dos servidores la lancen a la vez. `onOneServer` necesita un caché compartido, como Redis.",
      },
      {
        type: "check",
        question: "Programaste una tarea diaria, pero en producción nunca corre. En local, con `schedule:work`, funciona. ¿Qué revisas primero?",
        options: [
          "Que la tarea tenga `->daily()` escrito dos veces, una para local y otra para producción.",
          "Que el servidor tenga la entrada de cron que ejecuta `schedule:run` cada minuto.",
          "Que la tarea esté registrada en `routes/web.php` y no en la consola.",
        ],
        answer: 1,
        explanation: "El scheduler no se ejecuta solo: depende de que algo lo despierte cada minuto. Sin la línea de cron (o el equivalente de tu plataforma), nada corre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya hace mucho más que mostrar páginas. Antes de llevarla a producción necesitas saber que todo eso funciona y sigue funcionando: el próximo módulo empieza por los tests.",
      },
    ],
    keyTakeaways: [
      "Un evento avisa que algo pasó; los listeners reaccionan sin que quien lo dispara los conozca.",
      "Los listeners con `ShouldQueue` corren en la cola y no frenan la petición.",
      "Lo que siempre debe pasar se llama directo; los eventos son para efectos secundarios.",
      "El scheduler se define en `routes/console.php` y necesita una entrada de cron con `schedule:run`.",
    ],
  },
  {
    slug: "laravel-testing-con-pest",
    title: "Tests con Pest",
    summary: "Escribe tests de feature en Laravel con Pest: factories, RefreshDatabase, actingAs, fakes de colas, correo y HTTP, y pruebas de APIs con Sanctum.",
    skillId: "laravel",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests de feature con factories, `RefreshDatabase` y fakes, incluidos los de permisos y APIs.",
    blocks: [
      {
        type: "p",
        text: "Cambias una regla de validación un viernes y el lunes descubres que nadie pudo pagar en todo el fin de semana. Probar a mano cada formulario después de cada cambio es imposible. Un test hace esa prueba por ti, en segundos, cada vez.",
      },
      {
        type: "term",
        term: "Test de feature",
        definition: "un test que simula una petición completa a tu app (ruta, middleware, validación, base de datos) y revisa la respuesta y sus efectos.",
      },
      {
        type: "term",
        term: "Factory",
        definition: "una clase que fabrica modelos con datos falsos pero realistas para tests y desarrollo: `Pastel::factory()->count(5)->create()`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un test es como el ensayo general antes del estreno: recorres la obra entera con el vestuario y las luces, pero sin público. Las factories son los extras que llenan el escenario para que el ensayo se parezca a la función real.",
      },
      { type: "h2", text: "Tu primer test" },
      {
        type: "code",
        lang: "php",
        caption: "tests/Feature/PedidosTest.php. RefreshDatabase se activa para todos los tests en tests/Pest.php.",
        code: `<?php
it('crea un pedido para el usuario que inició sesión', function () {
    $user = User::factory()->create();
    $pastel = Pastel::factory()->create(['stock' => 10]);
    $this->actingAs($user)
        ->post('/pedidos', ['pastel' => $pastel->id, 'cantidad' => 2, 'email' => $user->email])
        ->assertRedirect();
    $this->assertDatabaseHas('pedidos', ['user_id' => $user->id, 'cantidad' => 2]);
});

it('rechaza cantidades negativas', function () {
    $this->actingAs(User::factory()->create())
        ->post('/pedidos', ['cantidad' => -5])
        ->assertSessionHasErrors('cantidad');
});`,
      },
      {
        type: "p",
        text: "**Pest** es la herramienta de tests que Laravel propone por defecto; funciona sobre PHPUnit con una sintaxis más corta. Cada `it` describe un comportamiento. `actingAs` entra como un usuario, `post` envía la petición y los `assert` revisan el resultado. `RefreshDatabase` deja la base limpia en cada test.",
      },
      {
        type: "check",
        question: "Corres la suite dos veces seguidas y la segunda falla porque «el email ya existe». ¿Qué falta?",
        options: [
          "Borrar la base de datos a mano entre corridas, con `migrate:fresh`.",
          "Usar `RefreshDatabase` para que cada test arranque con la base limpia.",
          "Cambiar el email en cada test para que nunca se repita.",
        ],
        answer: 1,
        explanation: "Sin `RefreshDatabase`, los datos de un test quedan para el siguiente y los tests dependen del orden. Con él, cada test arranca igual.",
      },
      { type: "h2", text: "Probar efectos sin ejecutarlos" },
      {
        type: "p",
        text: "Un test no debería mandar emails de verdad ni cobrar en la pasarela. Laravel trae fakes: reemplazos que registran lo que pasó sin hacerlo, para que lo revises después.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
it('confirma el pedido y encola la factura', function () {
    Queue::fake();
    Http::fake(['api.pagos.test/*' => Http::response(['estado' => 'aprobado'])]);
    Http::preventStrayRequests();        // falla si se llama a otra URL real

    $pedido = Pedido::factory()->pendiente()->create();
    $this->actingAs($pedido->user)->post("/pedidos/{$pedido->id}/confirmar");

    Queue::assertPushed(GenerarFactura::class);
    expect($pedido->fresh()->estado)->toBe('confirmado');
});`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Sin `Http::preventStrayRequests()`, un test puede llamar por accidente a una API real. Actívalo para toda la suite en `tests/Pest.php`.",
      },
      { type: "h2", text: "Los tests que más valen" },
      {
        type: "list",
        items: [
          "**Permisos:** otro usuario recibe 403 al ver o editar algo ajeno.",
          "**Flujos de dinero:** pagar, cancelar y reembolsar.",
          "**APIs:** `Sanctum::actingAs($user, ['pedidos:leer'])` y `getJson(...)->assertJsonCount(3, 'data')`.",
          "**Validación:** los casos límite con `->with([...])`, que repite un test con varios datos.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe (en palabras o código) el test que asegura que un cliente no puede ver el pedido de otro.",
        answer: "Creas dos usuarios y un pedido del segundo: `$pedido = Pedido::factory()->for(User::factory())->create();` Luego `$this->actingAs(User::factory()->create())->get(\"/pedidos/{$pedido->id}\")->assertForbidden();` Si la app usa 404 para esconder la existencia, usa `assertNotFound()`.",
      },
      {
        type: "p",
        text: "Ejecuta todo con `php artisan test`; `--parallel` reparte los tests entre núcleos y `--filter=pedidos` corre solo los que coinciden. En el servidor de integración continua, súmale Pint para el estilo y Larastan para encontrar errores de tipos sin ejecutar.",
      },
      {
        type: "check",
        question: "Tienes tiempo para un solo test esta semana. ¿Cuál da más tranquilidad?",
        options: [
          "Que el modelo `Pastel` tiene un getter de nombre.",
          "Que un usuario no puede cancelar el pedido de otro.",
          "Que la página de inicio contiene la palabra «Bienvenido».",
        ],
        answer: 1,
        explanation: "Un fallo de permisos expone datos o dinero de clientes y suele pasar inadvertido. Un getter roto o un texto cambiado se notan enseguida y hacen mucho menos daño.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests que te cuidan, ya puedes optimizar sin miedo. En la próxima lección aceleras la app con caché y aprendes cuándo un dato cacheado se vuelve un bug.",
      },
    ],
    keyTakeaways: [
      "Un test de feature simula una petición completa y revisa la respuesta y la base.",
      "Las factories fabrican datos realistas; `RefreshDatabase` aísla cada test.",
      "Los fakes registran colas, emails y llamadas HTTP sin ejecutarlos de verdad.",
      "Prioriza tests de permisos, dinero y APIs: son los fallos más caros.",
    ],
  },
  {
    slug: "laravel-cache-y-rendimiento",
    title: "Caché y rendimiento",
    summary: "Acelera Laravel con Cache::remember, invalida a tiempo, evita avalanchas con flexible y locks, y activa las cachés del framework al desplegar.",
    skillId: "laravel",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "cachear datos con `Cache::remember`, invalidarlos a tiempo y activar las cachés del framework al desplegar.",
    blocks: [
      {
        type: "p",
        text: "La página de inicio muestra los pasteles destacados y las ventas del día. Cada visita repite las mismas consultas pesadas, aunque los datos cambian una vez por hora. En un día de promoción, la base no da abasto y la tienda se pone lenta justo cuando más se vende.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "un lugar de acceso rápido donde guardas el resultado de algo costoso para reutilizarlo, en lugar de calcularlo cada vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como anotar en un papel pegado a la refrigerador el teléfono que más llamas, en vez de buscarlo en la agenda cada vez. Es rapidísimo, pero si ese número cambia y no actualizas el papel, llamas al número equivocado.",
      },
      { type: "h2", text: "Guardar y reutilizar" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// Si existe, la devuelve; si no, la calcula y la guarda 10 minutos
$destacados = Cache::remember('pasteles:destacados', now()->addMinutes(10),
    fn () => Pastel::disponibles()->where('destacado', true)->get()
);

// Invalidar cuando el dato cambia
Cache::forget('pasteles:destacados');

// Fresco 5 minutos; hasta 15 se sirve el viejo mientras se recalcula
$ventas = Cache::flexible('ventas:hoy', [300, 900], fn () => Venta::totalDeHoy());`,
      },
      {
        type: "term",
        term: "TTL (tiempo de vida)",
        definition: "cuánto tiempo vale un dato en la caché antes de vencer y tener que calcularse de nuevo.",
      },
      {
        type: "p",
        text: "El driver se elige con `CACHE_STORE`: `database` para empezar, `redis` cuando hay tráfico. El TTL depende de cuánto daño hace un dato viejo: un catálogo tolera minutos; un saldo, ninguno. Y no esperes a que venza: borra la clave cuando el dato cambia.",
      },
      {
        type: "check",
        question: "Un administrador marca un pastel como destacado, pero la portada no lo muestra hasta diez minutos después. ¿Cuál es la mejor corrección?",
        options: [
          "Bajar el TTL a 1 segundo, así la portada casi nunca muestra datos viejos y la caché sigue activa.",
          "Borrar la clave `pasteles:destacados` al guardar un pastel, en el controlador o en un evento del modelo.",
          "Quitar la caché de la portada, porque los datos que cambian nunca deberían guardarse en caché.",
        ],
        answer: 1,
        explanation: "Invalidar al escribir mantiene la caché útil y los datos al día. Un TTL de un segundo casi equivale a no tener caché.",
      },
      { type: "h2", text: "Cuando la caché se vuelve un problema" },
      {
        type: "p",
        text: "Si una clave muy pedida vence, cientos de visitas pueden llegar al mismo tiempo a recalcularla y tumbar la base. Se llama avalancha de caché. `Cache::flexible` la evita sirviendo el valor viejo mientras uno solo recalcula; `Cache::lock` asegura que una tarea larga la haga un único proceso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca cachees bajo una misma clave datos de un usuario, como su carrito, y se los muestres a otro. Si el dato depende del usuario, la clave también: `carrito:{$user->id}`. Lo mismo con las cabeceras de caché HTTP: solo `public` para páginas iguales para todos.",
      },
      { type: "h2", text: "Las cachés del framework" },
      {
        type: "p",
        text: "En cada petición, Laravel lee decenas de archivos de configuración y registra todas las rutas. En producción eso se puede precalcular una vez con un solo comando, que junta configuración, rutas, vistas y eventos.",
      },
      {
        type: "code",
        lang: "bash",
        code: `php artisan optimize          # en cada despliegue
php artisan optimize:clear    # para limpiarlas (por ejemplo, en local)`,
      },
      {
        type: "compare",
        caption: "Dónde se gana más rendimiento en una app Laravel",
        columns: ["Problema", "Solución"],
        rows: [
          { label: "Cientos de consultas por página", values: ["N+1", "`with()` y `withCount()`"] },
          { label: "Listados que traen todo", values: ["`all()` o `get()` sin límite", "`paginate()` y solo las columnas necesarias"] },
          { label: "Búsquedas lentas", values: ["Columnas sin índice", "Índices en las columnas de `where` y `orderBy`"] },
          { label: "Cálculos repetidos", values: ["El mismo resultado en cada visita", "`Cache::remember` con invalidación"] },
          { label: "Tareas lentas en la petición", values: ["Emails, PDFs, APIs externas", "Jobs en cola"] },
        ],
      },
      {
        type: "p",
        text: "Antes de optimizar, mide. En local, Telescope o Debugbar muestran consultas y tiempos de cada petición; en producción, **Laravel Pulse** muestra las rutas y consultas más lentas. Si ya hiciste todo eso, **Octane** mantiene la app en memoria entre peticiones, pero exige cuidar el estado compartido.",
      },
      {
        type: "try",
        prompt: "Pulse muestra dos consultas: una tarda 2 segundos y corre 3 veces por día; otra tarda 40 milisegundos y corre 200.000 veces por día. ¿Cuál atacas primero?",
        answer: "La segunda: suma 8.000 segundos diarios de base de datos frente a 6 de la primera. Lo que importa es el tiempo total (frecuencia por duración), no la consulta más lenta. Probablemente le falte un índice o pueda cachearse.",
      },
      {
        type: "check",
        question: "Ejecutaste `php artisan optimize` en tu computadora y ahora tus cambios en `.env` y en las rutas «no hacen nada». ¿Por qué?",
        options: [
          "Porque `optimize` comprimió el `.env` en un archivo binario, y Laravel ya no puede leer los cambios que haces en texto.",
          "Porque la configuración y las rutas quedaron precalculadas: hasta limpiarlas con `optimize:clear`, Laravel no lee los cambios.",
          "Porque `optimize` activa el modo producción, que ignora el `.env` y las rutas nuevas hasta reiniciar la computadora.",
        ],
        answer: 1,
        explanation: "Las cachés del framework son para producción, donde el código no cambia entre despliegues. En desarrollo te esconden tus propios cambios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app es rápida. Antes de publicarla, falta revisarla como lo haría un atacante: la próxima lección es la lista de seguridad que usa un equipo real.",
      },
    ],
    keyTakeaways: [
      "`Cache::remember` guarda resultados costosos; invalida con `forget` cuando el dato cambia.",
      "Elige el TTL según el daño de un dato viejo e incluye al usuario en la clave si el dato es suyo.",
      "`Cache::flexible` y los locks evitan avalanchas cuando vence una clave popular.",
      "`php artisan optimize` en cada despliegue; mide con Pulse o Telescope antes de optimizar.",
    ],
  },
  {
    slug: "laravel-seguridad",
    title: "Seguridad: lo que revisa un equipo",
    summary: "Revisa una app Laravel contra los fallos típicos: SQL crudo, CSRF, asignación masiva, subidas de archivos, APP_DEBUG, límites y dependencias.",
    skillId: "laravel",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "revisar una app Laravel contra los fallos típicos: SQL crudo, CSRF, subidas de archivos, `APP_DEBUG` y dependencias.",
    blocks: [
      {
        type: "p",
        text: "Laravel te protege de mucho por defecto: escapa las vistas, prepara las consultas, revisa los formularios. Pero cada protección tiene una salida de emergencia, y casi todos los incidentes reales vienen de alguien que la usó sin pensar. Esta lección es la lista que un equipo repasa antes de publicar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la revisión técnica de un auto: el auto ya viene con frenos y cinturones, pero alguien tiene que comprobar que nadie los desconectó. Laravel trae los frenos; tu revisión confirma que siguen puestos.",
      },
      { type: "h2", text: "SQL crudo: la salida de emergencia más peligrosa" },
      {
        type: "term",
        term: "Inyección SQL",
        definition: "un ataque en el que alguien mete código SQL dentro de un dato, por ejemplo en un buscador, para leer o borrar información de tu base.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// SEGURO: Eloquent y el query builder envían los valores aparte
Pastel::where('nombre', 'like', "%{$busqueda}%")->get();

// PELIGROSO: el dato del usuario queda pegado al SQL
Pastel::whereRaw("precio > {$request->min}")->get();

// SEGURO: SQL crudo, pero con el valor como parámetro
Pastel::whereRaw('precio > ?', [$request->min])->get();`,
      },
      {
        type: "p",
        text: "Los métodos normales son seguros porque mandan el SQL y los valores por separado. `whereRaw`, `DB::raw`, `orderByRaw` y `selectRaw` escriben SQL tal cual: si les pegas un dato del usuario, abres la puerta. Usa siempre `?` y pasa los valores aparte.",
      },
      {
        type: "check",
        question: "El catálogo permite ordenar con `?orden=precio`. El código hace `orderByRaw($request->orden)`. ¿Qué cambias?",
        options: [
          "Nada: `orderByRaw` es seguro porque Laravel escapa siempre lo que recibe en cualquier método de consulta.",
          "Validar el valor contra una lista permitida (`Rule::in(['precio', 'nombre'])`) y usar `orderBy` con ese valor.",
          "Escapar las comillas del valor a mano con `addslashes` antes de pasarlo a `orderByRaw`, como se hacía en PHP clásico.",
        ],
        answer: 1,
        explanation: "Los nombres de columna no se pueden pasar como parámetro `?`. La defensa es una lista blanca: solo valores que tú conoces. Escapar a mano falla tarde o temprano.",
      },
      { type: "h2", text: "La lista del equipo" },
      {
        type: "list",
        items: [
          "**CSRF:** todo formulario POST lleva `@csrf`. No excluyas rutas de la verificación salvo webhooks firmados.",
          "**XSS:** busca cada `{!! !!}` y confirma que el contenido es tuyo o está limpio.",
          "**Asignación masiva:** `$fillable` en los modelos y `$request->validated()` al guardar, nunca `$request->all()`.",
          "**Autorización:** policies en cada acción sobre un recurso, con tests de 403.",
          "**Límites:** `throttle` en login, registro, recuperación de contraseña y APIs públicas.",
        ],
      },
      {
        type: "term",
        term: "CSRF",
        definition: "un ataque en el que otra web hace que tu navegador envíe un formulario a una app donde ya iniciaste sesión, sin que lo sepas. El token de `@csrf` lo impide.",
      },
      {
        type: "p",
        text: "Laravel 13 renombró ese control como `PreventRequestForgery` y lo amplió, pero para ti no cambia nada: `@csrf` en los formularios y no desactivar la verificación.",
      },
      { type: "h2", text: "Archivos, errores y dependencias" },
      {
        type: "list",
        items: [
          "**Subidas:** valida con `['file', 'mimes:jpg,png,pdf', 'max:2048']` (kilobytes) y guarda lo privado en un disco no público.",
          "**Descargas privadas:** sírvelas con un controlador que autorice, o con URLs temporales firmadas.",
          "**`APP_DEBUG=false`** en producción: con `true`, una página de error muestra rutas internas, consultas y variables.",
          "**Dependencias:** `composer audit` en cada build y actualizar Laravel dentro de su soporte de seguridad.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "El nombre que viene con un archivo subido lo elige el usuario. No lo uses para guardar: `$request->file('foto')->store('fotos')` genera un nombre aleatorio seguro. Un nombre como `../../.env` es un intento de ataque clásico.",
      },
      {
        type: "try",
        prompt: "Revisa este controlador como lo haría un compañero en un code review y encuentra dos problemas: `public function update(Request $r, $id) { $p = Perfil::find($id); $p->update($r->all()); return back(); }`",
        answer: "1) Asignación masiva: `$r->all()` permite cambiar cualquier campo; hay que validar y usar `validated()`. 2) Autorización e IDOR: cualquiera puede editar el perfil de otro cambiando el id. Mejor: `$perfil = $r->user()->perfil;` o una policy. También conviene `findOrFail` en vez de `find`.",
      },
      {
        type: "check",
        question: "Un proveedor de pagos envía avisos (webhooks) a `/webhooks/pagos`, que no tiene token CSRF. ¿Qué es lo correcto?",
        options: [
          "Desactivar la verificación CSRF para toda la app, porque los webhooks y los formularios no se pueden distinguir.",
          "Excluir solo esa ruta de la verificación CSRF y comprobar la firma que manda el proveedor en cada aviso.",
          "Pedirle al proveedor que incluya `@csrf` en cada aviso que envía a tu tienda.",
        ],
        answer: 1,
        explanation: "Un webhook no viene de un formulario tuyo, así que no tiene token CSRF. Lo protege la firma: un secreto compartido con el proveedor que prueba que el aviso es auténtico.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con la app revisada, llega el último paso: desplegarla. La próxima lección arma el proceso de despliegue y repasa los errores más comunes por su síntoma.",
      },
    ],
    keyTakeaways: [
      "Eloquent es seguro contra inyección SQL; los métodos `Raw` solo con `?` y valores aparte.",
      "`@csrf` en cada formulario; excluye solo webhooks y verifica su firma.",
      "Valida tipo y tamaño de las subidas y guarda con nombres generados, no los del usuario.",
      "`APP_DEBUG=false` en producción y `composer audit` en cada build.",
    ],
  },
  {
    slug: "laravel-despliegue-y-errores-comunes",
    title: "Desplegar y los errores más comunes",
    summary: "Despliega Laravel con migraciones seguras, cachés, workers y scheduler, y diagnostica los errores típicos (419, 500, workers viejos) por su síntoma.",
    skillId: "laravel",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "desplegar Laravel con migraciones seguras, workers y scheduler, y diagnosticar los errores típicos por su síntoma.",
    blocks: [
      {
        type: "p",
        text: "Tu app funciona en tu computadora. Ahora tiene que funcionar en un servidor, con usuarios reales, sin cortes cada vez que publicas un cambio. Y cuando algo falle a las dos de la mañana, tienes que saber dónde mirar.",
      },
      {
        type: "term",
        term: "Despliegue",
        definition: "el proceso de llevar una versión nueva de tu código al servidor de producción y ponerla a funcionar.",
      },
      {
        type: "p",
        text: "Puedes desplegar en un servidor propio, en servicios pensados para Laravel como Laravel Cloud o Forge, o en contenedores. Los pasos de fondo son los mismos en todos.",
      },
      { type: "h2", text: "Los pasos de un despliegue" },
      {
        type: "code",
        lang: "bash",
        code: `composer install --no-dev --optimize-autoloader   # sin paquetes de desarrollo
npm ci && npm run build                             # CSS y JS con Vite

php artisan migrate --force      # --force: confirma que es producción
php artisan optimize             # configuración, rutas, vistas y eventos en caché

# cambiar la versión activa (por ejemplo, un enlace a la carpeta nueva)
php artisan queue:restart        # los workers toman el código nuevo`,
      },
      {
        type: "diagram",
        caption: "Un despliegue prepara la versión nueva aparte y la activa de golpe; los usuarios no ven estados a medias.",
        layout: "flow",
        nodes: [
          { label: "Dependencias", sub: "composer y npm" },
          { label: "Migraciones", sub: "compatibles con el código viejo", highlight: true },
          { label: "optimize", sub: "cachés del framework" },
          { label: "Activar versión", sub: "cambio instantáneo" },
          { label: "queue:restart", sub: "workers al día" },
        ],
      },
      {
        type: "p",
        text: "Durante unos segundos conviven el código viejo y la base nueva. Por eso las migraciones deben ser compatibles con la versión anterior. Para renombrar una columna: agregas la nueva, copias datos, despliegas el código que la usa y, en otro despliegue, borras la vieja.",
      },
      {
        type: "check",
        question: "Un despliegue incluye una migración que borra la columna `telefono` y el código nuevo ya no la usa. ¿Qué riesgo hay?",
        options: [
          "Ninguno, porque el código nuevo no la usa y la migración corre antes de activarlo en todos los servidores.",
          "Que el código viejo, que todavía atiende peticiones durante el despliegue, falle al buscar esa columna.",
          "Que Laravel no permita borrar columnas con datos y la migración falle a mitad del despliegue.",
        ],
        answer: 1,
        explanation: "Entre la migración y la activación del código nuevo, el viejo sigue corriendo. Borrar columnas va en un despliegue posterior, cuando ningún código las usa.",
      },
      { type: "h2", text: "Lo que tiene que estar corriendo" },
      {
        type: "list",
        items: [
          "**Servidor web:** apunta a `public/`, nunca a la raíz del proyecto, que tiene el `.env`.",
          "**Workers:** `queue:work` vigilado por Supervisor o systemd, que lo reinicia si se cae.",
          "**Scheduler:** la entrada de cron con `schedule:run` cada minuto.",
          "**Salud y logs:** la ruta `/up` para el balanceador y los logs enviados a un servicio de seguimiento de errores.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "La `APP_KEY` cifra sesiones y cookies. Se genera una vez por entorno y no se cambia a la ligera: si la cambias, todos los usuarios pierden la sesión y los datos cifrados con ella quedan ilegibles.",
      },
      { type: "h2", text: "Los errores más comunes, por su síntoma" },
      {
        type: "compare",
        caption: "Qué ves, qué suele pasar y qué hacer",
        columns: ["Causa probable", "Qué hacer"],
        rows: [
          { label: "419 Page Expired al enviar un formulario", values: ["Falta `@csrf` o la sesión venció", "Agregar `@csrf`; revisar dominio y cookies de sesión"] },
          { label: "Configuración en null en producción", values: ["`env()` usado fuera de `config/` tras `config:cache`", "Mover la lectura a `config/` y usar `config()`"] },
          { label: "Jobs con el comportamiento viejo", values: ["Workers con el código anterior en memoria", "`php artisan queue:restart` en cada despliegue"] },
          { label: "500 al escribir logs o subir archivos", values: ["Sin permisos de escritura en `storage/`", "Dar permisos al usuario del servidor web"] },
          { label: "Enlaces http:// en un sitio https://", values: ["La app está detrás de un proxy y no lo sabe", "Configurar los proxies de confianza en `bootstrap/app.php`"] },
        ],
      },
      {
        type: "try",
        prompt: "Tras un despliegue, la página del panel da error 500 y no ves detalles en pantalla. ¿Dónde miras y por qué no ves el error en el navegador?",
        answer: "En los logs: `storage/logs/laravel.log` o el servicio de errores que configuraste. No ves detalles porque `APP_DEBUG=false`, que es lo correcto: el detalle va a los logs, no a los visitantes. Si cambiaste el `.env` sin volver a cachear, recuerda ejecutar `php artisan optimize` otra vez.",
      },
      {
        type: "check",
        question: "Agregaste una variable al `.env` de producción, pero la app sigue leyendo el valor viejo. ¿Qué pasó?",
        options: [
          "El servidor no lee archivos `.env` en producción y hay que cargar las variables en `config/app.php`.",
          "La configuración está cacheada: hay que volver a ejecutar `php artisan optimize` (o `config:cache`).",
          "Hay que reiniciar la base de datos para que tome la variable nueva del archivo.",
        ],
        answer: 1,
        explanation: "Con la configuración en caché, Laravel no vuelve a leer el `.env` hasta regenerarla. Por eso `optimize` va en cada despliegue, después de cualquier cambio de configuración.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes construir, probar, asegurar y desplegar una app Laravel como en un equipo real. El próximo paso es practicar con los ejercicios y actualizar Laravel cada año con la guía oficial y tu suite de tests como red.",
      },
    ],
    keyTakeaways: [
      "Un despliegue instala dependencias, migra, cachea, activa la versión nueva y reinicia workers.",
      "Las migraciones deben convivir con el código anterior: borrar columnas va en un despliegue posterior.",
      "En producción corren el servidor web (apuntando a `public/`), los workers y el cron del scheduler.",
      "Diagnostica por síntoma: 419 es CSRF o sesión, valores en null es `env()` con caché, jobs viejos es `queue:restart`.",
    ],
  },
];

export default lessons;
