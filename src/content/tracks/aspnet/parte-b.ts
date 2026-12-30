import type { Lesson } from "../../types";

/** ASP.NET Core: controladores, Piezas que se conectan y Datos con EF Core (lecciones 9–16). Ver docs/curriculum/aspnet.md */
const lessons: Lesson[] = [
  {
    slug: "aspnet-controladores-y-openapi",
    title: "Controladores y documentación OpenAPI",
    summary: "Escribe y lee controladores con [ApiController], elige entre controladores y Minimal APIs, y publica el documento OpenAPI de tu API.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 9,
    module: "Construir una API",
    objective: "escribir un controlador con `[ApiController]`, elegir entre controladores y Minimal APIs, y publicar el documento OpenAPI de tu API.",
    blocks: [
      {
        type: "p",
        text: "Entras a tu primer trabajo con .NET y abres el proyecto de la empresa. No hay ningún `MapGet`: hay una carpeta `Controllers` llena de clases con atributos entre corchetes. Es el otro estilo para escribir APIs en ASP.NET Core, y lo vas a encontrar en muchísimos proyectos existentes.",
      },
      {
        type: "term",
        term: "Controlador",
        definition: "una clase que agrupa los endpoints de un mismo recurso. Cada método público es un endpoint, que aquí se llama «acción».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las Minimal APIs son como un puesto de comida: cada plato se prepara al momento en el mostrador. Los controladores son como un restaurante con cocina organizada por secciones. Los dos sirven la misma comida con la misma calidad; cambia cómo se organiza el trabajo.",
      },
      { type: "h2", text: "Un controlador por dentro" },
      {
        type: "code",
        lang: "csharp",
        code: `[ApiController]
[Route("api/[controller]")]                 // → /api/pedidos
public sealed class PedidosController(IPedidoService pedidos) : ControllerBase
{
    [HttpGet("{id:guid}")]
    public async Task<ActionResult<PedidoDto>> Obtener(Guid id, CancellationToken ct)
        => await pedidos.BuscarAsync(id, ct) is { } p ? Ok(p) : NotFound();

    [HttpPost]
    public async Task<ActionResult<PedidoDto>> Crear(CrearPedido datos, CancellationToken ct)
    {
        var creado = await pedidos.CrearAsync(datos, ct);
        return CreatedAtAction(nameof(Obtener), new { id = creado.Id }, creado);
    }
}`,
        caption: "Atributos para las rutas, métodos para los endpoints y el servicio recibido en el constructor.",
      },
      {
        type: "p",
        text: "`[Route(\"api/[controller]\")]` arma la ruta con el nombre de la clase sin la palabra «Controller». Cada acción declara su verbo con `[HttpGet]` o `[HttpPost]`. `ActionResult<PedidoDto>` permite devolver el DTO o un código como `NotFound()`, y `CreatedAtAction` responde 201 con la dirección de la acción `Obtener`. Para activarlos, en `Program.cs` van `builder.Services.AddControllers()` y `app.MapControllers()`.",
      },
      {
        type: "list",
        items: [
          "Si el DTO no cumple sus atributos de validación, responde **400 automático** con los errores por campo.",
          "Deduce que un tipo complejo viene del cuerpo, igual que las Minimal APIs.",
          "Obliga a declarar las rutas con atributos, así cada acción tiene una dirección clara.",
        ],
      },
      {
        type: "check",
        question: "Un controlador sin `[ApiController]` recibe un DTO con `[Required]` en `Nombre`, y el cliente lo manda vacío. ¿Qué pasa?",
        options: [
          "Responde 400 automáticamente, como siempre que una propiedad con `[Required]` llega vacía.",
          "La acción se ejecuta igual: sin `[ApiController]` tienes que revisar `ModelState.IsValid` a mano.",
          "La app no compila, porque `[Required]` solo se permite en DTOs de controladores marcados con `[ApiController]`.",
        ],
        answer: 1,
        explanation: "El 400 automático es uno de los comportamientos que activa `[ApiController]`. Sin él, la validación se calcula pero nadie corta la petición, y es fácil olvidarse de revisarla.",
      },
      { type: "h2", text: "Cuál elegir" },
      {
        type: "compare",
        caption: "Minimal APIs y controladores",
        columns: ["Minimal APIs", "Controladores"],
        rows: [
          { label: "Estilo", values: ["Funciones registradas con `MapGet`", "Clases con métodos y atributos"] },
          { label: "Proyecto nuevo", values: ["La opción que recomienda Microsoft", "Válida si el equipo ya los conoce"] },
          { label: "Proyecto existente", values: ["Puedes sumarlas de a poco", "Muy común en empresas"] },
          { label: "Rendimiento y seguridad", values: ["Mismo routing y autorización", "Mismo routing y autorización"] },
        ],
      },
      {
        type: "p",
        text: "Los dos estilos comparten el routing, el model binding, la autorización y el pipeline que ya conoces, y puedes mezclarlos en la misma app. Para proyectos nuevos, la documentación oficial recomienda Minimal APIs. Lo importante es que sepas leer y escribir los dos.",
      },
      { type: "h2", text: "Documentar la API con OpenAPI" },
      {
        type: "p",
        text: "El equipo de la app móvil te pregunta qué endpoints hay, qué JSON esperan y qué códigos devuelven. Mantener esa respuesta en un documento escrito a mano es imposible: siempre queda desactualizado. ASP.NET Core puede generarlo solo, leyendo tus endpoints.",
      },
      {
        type: "term",
        term: "OpenAPI",
        definition: "un formato estándar, en JSON o YAML, que describe una API: sus rutas, qué recibe cada una y qué responde. Muchas herramientas lo leen para mostrar documentación o generar clientes.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddOpenApi();        // paquete Microsoft.AspNetCore.OpenApi

var app = builder.Build();
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();                  // publica /openapi/v1.json
}`,
        caption: "Desde .NET 10 el documento sigue OpenAPI 3.1 por defecto.",
      },
      {
        type: "p",
        text: "Los `TypedResults` y los `ActionResult<T>` que ya usas alimentan ese documento con los tipos de respuesta. Para verlo como una página navegable, con botones para probar cada endpoint, agrega una interfaz como Scalar o Swagger UI, que se instalan como paquetes aparte.",
      },
      {
        type: "try",
        prompt: "Tu documento OpenAPI dice que `GET /productos/{id}` solo responde 200, pero en realidad también responde 404. ¿Qué cambiarías en el endpoint para que el documento sea correcto?",
        answer: "Declarar las dos respuestas en la firma: en Minimal APIs, devolver `Results<Ok<Producto>, NotFound>` con `TypedResults`; en un controlador, usar `ActionResult<Producto>` y agregar `[ProducesResponseType(StatusCodes.Status404NotFound)]`. El generador lee esos tipos.",
      },
      {
        type: "check",
        question: "¿Por qué el ejemplo publica el documento OpenAPI solo en desarrollo?",
        options: [
          "Porque en producción no funciona: `MapOpenApi` solo genera el documento cuando hay un depurador.",
          "Porque describe toda la superficie de la API, y en una API interna no conviene regalarle ese mapa a cualquiera.",
          "Porque hace la API más lenta, ya que el documento se vuelve a generar en cada petición que llega.",
        ],
        answer: 1,
        explanation: "No es un secreto en sí, pero muestra cada ruta y cada campo. En APIs públicas para terceros se publica a propósito; en APIs internas, se suele limitar a desarrollo o a usuarios autenticados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El controlador recibió un `IPedidoService` en el constructor sin que nadie escribiera `new`. ¿Quién lo creó? Es la inyección de dependencias, la pieza que une todo en ASP.NET Core. Es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un controlador agrupa los endpoints de un recurso como métodos de una clase con atributos.",
      "`[ApiController]` activa el 400 automático por validación y la deducción del cuerpo.",
      "Minimal APIs y controladores comparten routing, binding y seguridad; para proyectos nuevos se recomiendan las Minimal APIs.",
      "`AddOpenApi` y `MapOpenApi` generan la documentación de la API a partir de tus endpoints.",
    ],
  },
  {
    slug: "aspnet-inyeccion-de-dependencias",
    title: "Inyección de dependencias",
    summary: "Registra servicios detrás de interfaces y recíbelos en endpoints y constructores sin crearlos con new: la pieza que une toda app ASP.NET Core.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 8,
    module: "Piezas que se conectan",
    objective: "registrar un servicio detrás de una interfaz y recibirlo en un endpoint o en un constructor sin crearlo con `new`.",
    blocks: [
      {
        type: "p",
        text: "Tu endpoint de pedidos crea con `new` un servicio que calcula envíos, que a su vez crea con `new` un cliente del correo, que a su vez lee una clave de configuración. Ahora quieres probar el cálculo sin llamar al correo de verdad, y descubres que no puedes: todo está atado con `new`, como nudos.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "un objeto que otro necesita para hacer su trabajo. Si `PedidoService` usa un `ICalculadorEnvio`, ese calculador es una dependencia del servicio.",
      },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "en lugar de que cada clase cree lo que necesita, lo pide en su constructor y alguien más (el contenedor) se lo entrega ya armado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cocinero de restaurante. No sale a comprar los tomates: los pide y el encargado de compras se los deja en la mesada. El cocinero no sabe de qué verdulería vienen, y si cambias de proveedor, él ni se entera. El contenedor de servicios es ese encargado.",
      },
      { type: "h2", text: "Registrar y recibir" },
      {
        type: "code",
        lang: "csharp",
        code: `public interface ICalculadorEnvio { decimal Calcular(string codigoPostal); }

public sealed class CalculadorCorreo : ICalculadorEnvio
{
    public decimal Calcular(string codigoPostal) => codigoPostal.StartsWith('1') ? 3500m : 5200m;
}

// En Program.cs, antes de Build(): «cuando alguien pida ICalculadorEnvio, dale un CalculadorCorreo»
builder.Services.AddScoped<ICalculadorEnvio, CalculadorCorreo>();

// En un endpoint: lo recibes como parámetro
app.MapGet("/envio/{cp}", (string cp, ICalculadorEnvio calc) => calc.Calcular(cp));`,
        caption: "Una interfaz, una implementación, un registro y un endpoint que la recibe.",
      },
      {
        type: "term",
        term: "Contenedor de servicios",
        definition: "la parte de ASP.NET Core que guarda los registros de `builder.Services` y, cuando alguien pide un tipo, crea el objeto con todas sus dependencias.",
      },
      {
        type: "p",
        text: "El endpoint no sabe que existe `CalculadorCorreo`: solo conoce la interfaz. Si mañana cambias a otro proveedor de envíos, cambias una línea del registro y ningún endpoint se toca. Y en un test, puedes registrar una versión falsa que siempre devuelve 1000.",
      },
      {
        type: "check",
        question: "Agregas el parámetro `ICalculadorEnvio calc` a un endpoint, pero te olvidaste de registrarlo en `builder.Services`. ¿Qué pasa?",
        options: [
          "ASP.NET Core busca sola una clase que implemente la interfaz y la registra la primera vez que hace falta.",
          "Falla: el contenedor no sabe qué crear para esa interfaz. Según el caso, al arrancar o al recibir la petición.",
          "El parámetro llega como `null` y el endpoint funciona igual hasta que intenta usar el calculador.",
        ],
        answer: 1,
        explanation: "El contenedor solo entrega lo que registraste. No adivina implementaciones. Sin registro, ASP.NET Core ni siquiera sabe que ese parámetro es un servicio y puede intentar leerlo del cuerpo, lo que también falla.",
      },
      { type: "h2", text: "Dependencias en cadena" },
      {
        type: "p",
        text: "Lo potente aparece cuando un servicio necesita otro. `PedidoService` pide un `ICalculadorEnvio` en su constructor; el endpoint pide `PedidoService`. El contenedor arma toda la cadena solo, en el orden correcto.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class PedidoService(ICalculadorEnvio envio, ILogger<PedidoService> log)
{
    public decimal Total(decimal subtotal, string cp)
    {
        var costo = envio.Calcular(cp);
        log.LogInformation("Envío a {CP}: {Costo}", cp, costo);
        return subtotal + costo;
    }
}

builder.Services.AddScoped<PedidoService>();   // también se puede registrar sin interfaz`,
      },
      {
        type: "diagram",
        caption: "Al pedir PedidoService, el contenedor crea primero lo que este necesita.",
        layout: "nested",
        root: {
          label: "Endpoint /pedidos",
          sub: "pide PedidoService",
          children: [
            {
              label: "PedidoService",
              highlight: true,
              children: [{ label: "ICalculadorEnvio", sub: "→ CalculadorCorreo" }, { label: "ILogger", sub: "lo registra ASP.NET Core" }],
            },
          ],
        },
      },
      {
        type: "list",
        items: [
          "Si registras la misma interfaz dos veces, al pedir una sola recibes **la última registrada**.",
          "Si pides `IEnumerable<INotificador>`, recibes **todas** las implementaciones registradas.",
          "Desde .NET 8 hay servicios con clave: `AddKeyedScoped<INotificador, NotificadorSms>(\"sms\")` y `[FromKeyedServices(\"sms\")]` para elegir una.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Un constructor que pide ocho o diez dependencias es una señal de que la clase hace demasiadas cosas. Antes de agregar la undécima, piensa si no conviene dividirla.",
      },
      {
        type: "try",
        prompt: "Tu app envía avisos por email y por SMS, y al confirmar un pedido quiere usar los dos. ¿Cómo lo resolverías con lo que viste?",
        answer: "Registrar `NotificadorEmail` y `NotificadorSms` como implementaciones de `INotificador`, y pedir `IEnumerable<INotificador>` en el servicio que confirma pedidos para recorrerlos todos. Si en algún lugar quieres solo uno, usa servicios con clave.",
      },
      {
        type: "check",
        question: "Quieres probar `PedidoService` sin llamar al servicio real del correo. ¿Qué te permite la inyección de dependencias?",
        options: [
          "Nada: para probarlo hay que llamar al correo real, porque las interfaces registradas no se pueden reemplazar.",
          "Crear `PedidoService` en el test pasándole un `ICalculadorEnvio` falso que devuelve un valor fijo.",
          "Comentar la línea que calcula el envío mientras corres el test.",
        ],
        answer: 1,
        explanation: "Como `PedidoService` recibe la interfaz en el constructor, en el test le pasas la implementación que quieras. Con un `new CalculadorCorreo()` adentro, esto sería imposible.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En el registro escribiste `AddScoped`, pero también existen `AddSingleton` y `AddTransient`. La diferencia es cuánto vive cada objeto, y elegir mal causa algunos de los bugs más difíciles de encontrar. Lo ves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Con inyección de dependencias cada clase pide lo que necesita en su constructor, en lugar de crearlo con `new`.",
      "Registras en `builder.Services` qué implementación entregar para cada interfaz.",
      "El contenedor arma solo toda la cadena de dependencias.",
      "Depender de interfaces te deja cambiar implementaciones y probar con versiones falsas.",
    ],
  },
  {
    slug: "aspnet-lifetimes-de-servicios",
    title: "Singleton, Scoped y Transient",
    summary: "Elige cuánto vive cada servicio, evita las dependencias cautivas que mezclan datos entre usuarios y usa servicios scoped desde tareas en segundo plano.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 9,
    module: "Piezas que se conectan",
    objective: "elegir el lifetime correcto de un servicio, detectar una dependencia cautiva y usar un servicio scoped desde una tarea en segundo plano.",
    blocks: [
      {
        type: "p",
        text: "Una API funciona perfecto en tu máquina. En producción, con cientos de usuarios, aparecen errores raros: a veces falla la base de datos con un mensaje de «otra operación en curso», y una vez un cliente vio por un segundo el carrito de otro. La causa fue una sola palabra en el registro: `AddSingleton` donde iba `AddScoped`.",
      },
      {
        type: "term",
        term: "Lifetime (tiempo de vida)",
        definition: "cuánto dura un objeto creado por el contenedor y con quién se comparte: con toda la app, con una petición o con nadie.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un hotel. El ascensor es uno solo para todos los huéspedes durante años (singleton). La toalla es una por huésped y por estadía (scoped). La servilleta del desayuno es nueva cada vez que la pides (transient). Darle a todos la misma toalla sería un problema serio.",
      },
      { type: "h2", text: "Los tres lifetimes" },
      {
        type: "compare",
        caption: "Cuánto vive cada objeto",
        columns: ["Se crea…", "Ejemplos típicos"],
        rows: [
          { label: "Singleton", values: ["Una vez para toda la app, compartido por todas las peticiones", "Caché en memoria, `TimeProvider`, clientes sin estado"] },
          { label: "Scoped", values: ["Uno por petición HTTP", "El `DbContext` de EF Core, servicios de negocio"] },
          { label: "Transient", values: ["Uno nuevo cada vez que alguien lo pide", "Utilidades livianas sin estado"] },
        ],
      },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddSingleton(TimeProvider.System);            // uno para toda la app
builder.Services.AddSingleton<ICatalogoCache, CatalogoCache>(); // debe soportar muchos hilos a la vez
builder.Services.AddScoped<IPedidoService, PedidoService>();    // uno por petición
builder.Services.AddTransient<IValidadorCuit, ValidadorCuit>(); // uno cada vez`,
      },
      {
        type: "p",
        text: "Un singleton atiende a todas las peticiones al mismo tiempo, desde muchos hilos. Por eso nunca debe guardar datos de un usuario, y lo que guarde tiene que estar protegido para uso simultáneo. Ante la duda, en una API web **scoped** es la opción segura para la lógica de negocio.",
      },
      {
        type: "check",
        question: "Un servicio guarda en una propiedad el carrito del usuario que está haciendo la petición. ¿Qué lifetime debe tener?",
        options: [
          "Singleton, para que sea más rápido y el carrito se mantenga entre una petición y otra.",
          "Scoped, para que cada petición tenga el suyo y nadie vea el carrito de otro.",
          "Da igual, cualquiera funciona.",
        ],
        answer: 1,
        explanation: "Como singleton, todas las peticiones compartirían el mismo objeto y el carrito de un usuario podría aparecerle a otro. Scoped garantiza un objeto por petición.",
      },
      { type: "h2", text: "La dependencia cautiva" },
      {
        type: "term",
        term: "Dependencia cautiva",
        definition: "cuando un servicio de vida larga (singleton) recibe uno de vida corta (scoped). El de vida corta queda atrapado y vive para siempre, compartido por todos.",
      },
      {
        type: "p",
        text: "La regla de oro: **un servicio no debe depender de otro con un lifetime más corto**. Si un singleton recibe el `DbContext` en su constructor, ese `DbContext` se comparte entre todas las peticiones. No está hecho para eso: aparecen errores intermitentes y datos cruzados entre usuarios, justo los síntomas del principio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En el entorno de desarrollo, ASP.NET Core revisa los lifetimes al arrancar (`ValidateScopes` y `ValidateOnBuild`) y lanza una excepción si encuentra una dependencia cautiva. Si ves ese error, no lo desactives: está evitando un bug en producción.",
      },
      {
        type: "try",
        prompt: "Revisa estos registros y encuentra el problema: `AddSingleton<ReporteService>()`, donde `ReporteService` recibe `AppDb` (el `DbContext`, scoped) en su constructor.",
        answer: "Es una dependencia cautiva: un singleton que recibe un scoped. Hay dos arreglos: registrar `ReporteService` como scoped (lo más simple) o, si de verdad tiene que ser singleton, que reciba `IServiceScopeFactory` y cree un scope cada vez que necesite la base, como en el ejemplo que sigue.",
      },
      { type: "h2", text: "Servicios scoped en segundo plano" },
      {
        type: "p",
        text: "Una tarea que borra carritos viejos cada diez minutos no tiene petición HTTP, así que tampoco tiene scope. Estas tareas se escriben con `BackgroundService`, que vive como singleton. Para usar el `DbContext`, crea un scope propio en cada vuelta y lo liberas al terminar.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class LimpiezaDeCarritos(IServiceScopeFactory scopes) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromMinutes(10));
        while (await timer.WaitForNextTickAsync(ct))
        {
            await using var scope = scopes.CreateAsyncScope();   // un «mini-request»
            var db = scope.ServiceProvider.GetRequiredService<AppDb>();
            await db.Carritos.Where(c => c.ActualizadoEn < DateTime.UtcNow.AddDays(-7))
                .ExecuteDeleteAsync(ct);
        }                                                       // aquí se libera el DbContext
    }
}
// builder.Services.AddHostedService<LimpiezaDeCarritos>();`,
      },
      {
        type: "check",
        question: "¿Por qué `LimpiezaDeCarritos` recibe `IServiceScopeFactory` en vez de `AppDb` directamente?",
        options: [
          "Porque `AppDb` no se puede usar fuera de un controlador o un endpoint, y el servicio en segundo plano no es ninguno.",
          "Porque el servicio en segundo plano es singleton, y recibir un scoped en el constructor sería una dependencia cautiva.",
          "Porque `IServiceScopeFactory` es más rápido y abre una sola conexión que se reutiliza para siempre.",
        ],
        answer: 1,
        explanation: "Crear un scope en cada vuelta le da un `DbContext` nuevo y de vida corta, que se libera al terminar. Es el mismo trato que recibe cada petición HTTP.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los servicios ya están conectados. Muchos necesitan datos que cambian según dónde corre la app: la dirección de la base, la URL del proveedor de pagos, el nivel de los logs. En la próxima lección vas a ver cómo maneja eso la configuración de ASP.NET Core.",
      },
    ],
    keyTakeaways: [
      "Singleton: uno para toda la app; Scoped: uno por petición; Transient: uno cada vez.",
      "Un singleton nunca guarda datos de un usuario y debe soportar muchos hilos a la vez.",
      "Nunca hagas que un servicio dependa de otro con un lifetime más corto (dependencia cautiva).",
      "Para usar servicios scoped desde un `BackgroundService`, crea un scope con `IServiceScopeFactory`.",
    ],
    practice: ["aspnet-lifetimes-de-di"],
  },
  {
    slug: "aspnet-configuracion-y-entornos",
    title: "Configuración y entornos",
    summary: "Cómo combina ASP.NET Core appsettings, variables de entorno y user-secrets, qué valor gana y cómo mantener los secretos fuera del repositorio.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 8,
    module: "Piezas que se conectan",
    objective: "predecir qué valor de configuración gana entre `appsettings`, variables de entorno y user-secrets, y mantener los secretos fuera del repositorio.",
    blocks: [
      {
        type: "p",
        text: "En tu máquina la API se conecta a una base de datos local; en producción, a un servidor de la empresa con otra contraseña. Si la dirección está escrita en el código, tienes que recompilar para cada lugar. Y si la contraseña de producción está en el repositorio, cualquiera con acceso al código puede entrar a la base.",
      },
      {
        type: "term",
        term: "Configuración",
        definition: "los valores que cambian según dónde corre la app sin cambiar el código: direcciones, límites, niveles de log, claves.",
      },
      {
        type: "term",
        term: "Entorno",
        definition: "el lugar donde corre la app: `Development` (tu máquina), `Staging` (pruebas) o `Production`. Se elige con la variable `ASPNETCORE_ENVIRONMENT`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en hojas de papel transparente apiladas. La de abajo tiene los valores base. Cada hoja de arriba puede tapar algunos valores con otros. Lo que ves desde arriba es la configuración final. Las hojas de más arriba siempre ganan.",
      },
      { type: "h2", text: "Las capas, de abajo hacia arriba" },
      {
        type: "list",
        ordered: true,
        items: [
          "`appsettings.json`: los valores base, guardados en el repositorio.",
          "`appsettings.{Entorno}.json`: solo las diferencias de ese entorno, por ejemplo `appsettings.Production.json`.",
          "**User secrets**: solo en `Development`, guardados en tu perfil de usuario, fuera del proyecto.",
          "**Variables de entorno**: lo habitual en servidores y contenedores.",
          "**Argumentos de línea de comandos**: la capa de más arriba.",
        ],
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "Logging": { "LogLevel": { "Default": "Information", "Microsoft.AspNetCore": "Warning" } },
  "AllowedHosts": "api.mitienda.com",
  "ConnectionStrings": { "Principal": "Host=localhost;Database=tienda;Username=app" },
  "Pagos": { "BaseUrl": "https://sandbox.pagos.com", "TimeoutSegundos": 10 }
}`,
        caption: "Un `appsettings.json` sin secretos: la contraseña llega por otra capa.",
      },
      {
        type: "p",
        text: "Los valores se leen con claves separadas por dos puntos: `builder.Configuration[\"Pagos:BaseUrl\"]`. En las variables de entorno los dos puntos no funcionan en todos los sistemas, así que se usa **doble guion bajo**: `Pagos__BaseUrl`. Una variable `ConnectionStrings__Principal` en el servidor tapa la cadena del JSON.",
      },
      {
        type: "check",
        question: "`appsettings.json` dice `Pagos:TimeoutSegundos = 10`, `appsettings.Production.json` dice 20 y el servidor de producción tiene la variable `Pagos__TimeoutSegundos=30`. ¿Qué valor usa la app en producción?",
        options: ["10", "20", "30"],
        answer: 2,
        explanation: "Las variables de entorno están más arriba que los archivos JSON, así que tapan a los dos. El valor final es 30.",
      },
      { type: "h2", text: "Secretos fuera del repositorio" },
      {
        type: "code",
        lang: "bash",
        code: `# En tu máquina (desarrollo): el secreto queda en tu perfil, no en el proyecto
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:Principal" "Host=localhost;Database=tienda;Username=app;Password=local123"

# En producción: variable de entorno (o un gestor de secretos de tu nube)
export ConnectionStrings__Principal="Host=db.interno;Database=tienda;Username=app;Password=..."`,
      },
      {
        type: "p",
        text: "Todo lo que está en un `appsettings*.json` termina en el repositorio y en la imagen que se despliega. Por eso los secretos llegan en tiempo de ejecución: user-secrets en tu máquina, y variables de entorno o un gestor de secretos (como Azure Key Vault o AWS Secrets Manager) en producción.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un servidor no define `ASPNETCORE_ENVIRONMENT`, la app asume `Production`. Es una buena elección por seguridad, pero sorprende: en un servidor de pruebas sin esa variable se carga `appsettings.Production.json`.",
      },
      {
        type: "p",
        text: "Un último ajuste: `AllowedHosts` indica qué nombres de dominio acepta la API. El `*` de la plantilla sirve en desarrollo; en producción conviene listar los dominios reales para que nadie pueda engañar a la app con una cabecera `Host` falsa.",
      },
      {
        type: "try",
        prompt: "Un compañero subió al repositorio `appsettings.Development.json` con la clave de la API de pagos de prueba. ¿Qué harías?",
        answer: "Considerar la clave comprometida y pedir una nueva al proveedor (borrar el archivo no alcanza: queda en el historial de Git). Después, mover la clave a user-secrets en desarrollo y a variables de entorno o un gestor de secretos en los servidores.",
      },
      {
        type: "check",
        question: "La misma imagen de tu API tiene que correr en pruebas y en producción. ¿Cuál es la forma correcta de que use bases de datos distintas?",
        options: [
          "Compilar una versión para cada entorno con la cadena de conexión escrita directamente en el código.",
          "Usar la misma imagen y cambiar la variable de entorno `ConnectionStrings__Principal` en cada servidor.",
          "Guardar las dos contraseñas en `appsettings.json` y elegir la correcta con un `if` según el nombre del servidor.",
        ],
        answer: 1,
        explanation: "La meta es un solo artefacto para todos los entornos, cambiando solo la configuración. Así lo que probaste es exactamente lo que despliegas, y los secretos no viven en el código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Leer `Configuration[\"Pagos:TimeoutSegundos\"]` en todo el código es frágil: es texto, sin tipos y sin validación. Si alguien escribe mal la clave, nadie se entera. En la próxima lección vas a leer la configuración en clases tipadas y validarla al arrancar.",
      },
    ],
    keyTakeaways: [
      "La configuración se apila en capas: JSON base, JSON del entorno, user-secrets, variables de entorno y argumentos.",
      "Las capas de arriba ganan; en variables de entorno la jerarquía se escribe con doble guion bajo.",
      "Sin `ASPNETCORE_ENVIRONMENT`, la app asume `Production`.",
      "Los secretos nunca van en `appsettings*.json`: user-secrets en desarrollo, variables o gestor de secretos en producción.",
    ],
  },
  {
    slug: "aspnet-patron-options",
    title: "Configuración tipada con Options",
    summary: "Lee secciones de configuración en clases tipadas, valídalas al arrancar y elige entre IOptions, IOptionsSnapshot e IOptionsMonitor.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 8,
    module: "Piezas que se conectan",
    objective: "leer una sección de configuración en una clase tipada, validarla al arrancar y elegir entre `IOptions`, `IOptionsSnapshot` e `IOptionsMonitor`.",
    blocks: [
      {
        type: "p",
        text: "Un viernes despliegas una versión nueva. Todo arranca bien. El lunes, el primer cliente que intenta pagar recibe un error: alguien escribió `TimeoutSegundo` sin la «s» en la configuración y la app usó 0. La app estuvo rota tres días sin que nadie lo supiera. Una configuración mala debería impedir que la app arranque.",
      },
      {
        type: "term",
        term: "Patrón Options",
        definition: "la forma de ASP.NET Core de leer una sección de configuración en una clase con propiedades tipadas, que después recibes por inyección de dependencias.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la diferencia entre anotar un pedido en una servilleta y usar un formulario con casilleros. En el formulario cada dato tiene su lugar y su formato, y quien lo recibe puede rechazarlo si falta algo antes de empezar a cocinar.",
      },
      { type: "h2", text: "De la sección a una clase" },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class PagosOptions
{
    public const string Seccion = "Pagos";
    [Required, Url] public required string BaseUrl { get; init; }
    [Range(1, 60)] public int TimeoutSegundos { get; init; } = 10;
}

builder.Services.AddOptions<PagosOptions>()
    .BindConfiguration(PagosOptions.Seccion)           // lee la sección "Pagos"
    .ValidateDataAnnotations()                          // aplica [Required], [Range]...
    .Validate(o => o.BaseUrl.StartsWith("https://"), "Pagos:BaseUrl debe usar HTTPS")
    .ValidateOnStart();                                 // valida al arrancar, no al primer uso`,
        caption: "Una clase, una sección, reglas de validación y la orden de revisar todo al arrancar.",
      },
      {
        type: "p",
        text: "`BindConfiguration` copia los valores de la sección a las propiedades con el mismo nombre. Las reglas son los mismos atributos que usaste para validar DTOs. Y `ValidateOnStart()` es la clave del problema del principio: si la configuración no cumple, la app ni siquiera arranca, y el despliegue falla en el momento.",
      },
      {
        type: "check",
        question: "La configuración tiene `\"TimeoutSegundo\": 15` (falta la «s»). La clase tiene `TimeoutSegundos` con `[Range(1, 60)]` y no tiene valor por defecto. ¿Qué pasa al arrancar con `ValidateOnStart`?",
        options: [
          "La app arranca y usa 15, porque el binder de configuración tolera nombres casi iguales.",
          "La app no arranca: la propiedad queda en 0, que no cumple `[Range(1, 60)]`, y el error lo indica.",
          "La app arranca sin error y falla recién cuando alguien llama al endpoint de pagos.",
        ],
        answer: 1,
        explanation: "ASP.NET Core no da error por claves mal escritas: simplemente deja el valor por defecto. La validación detecta ese 0 y `ValidateOnStart` hace que el error aparezca al arrancar, no días después.",
      },
      { type: "h2", text: "Usar las opciones" },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class PagosClient(HttpClient http, IOptions<PagosOptions> opciones)
{
    private readonly PagosOptions _o = opciones.Value;

    public async Task<bool> CobrarAsync(Cobro cobro, CancellationToken ct)
    {
        using var limite = CancellationTokenSource.CreateLinkedTokenSource(ct);
        limite.CancelAfter(TimeSpan.FromSeconds(_o.TimeoutSegundos));   // corta si tarda
        var r = await http.PostAsJsonAsync($"{_o.BaseUrl}/cobros", cobro, limite.Token);
        return r.IsSuccessStatusCode;
    }
}`,
      },
      {
        type: "p",
        text: "El servicio recibe `IOptions<PagosOptions>` y lee `.Value`. Ya no hay cadenas como `\"Pagos:TimeoutSegundos\"` repartidas por el código, y en un test puedes pasarle opciones armadas a mano con `Options.Create(new PagosOptions { ... })`.",
      },
      {
        type: "compare",
        caption: "Tres formas de recibir opciones",
        columns: ["Cuándo lee el valor", "Úsala para"],
        rows: [
          { label: "`IOptions<T>`", values: ["Una vez, al primer uso; nunca cambia", "Casi todo: es la opción por defecto"] },
          { label: "`IOptionsSnapshot<T>`", values: ["En cada petición (es scoped)", "Valores que pueden cambiar entre peticiones"] },
          { label: "`IOptionsMonitor<T>`", values: ["Siempre el último valor, y avisa cuando cambia", "Singletons o tareas de fondo que deben ver cambios"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: inyectar `IOptionsSnapshot<T>` en un singleton. Como es scoped, eso es una dependencia cautiva y la validación de scopes lo rechaza en desarrollo. En un singleton que necesita ver cambios, usa `IOptionsMonitor<T>` y lee `CurrentValue`.",
      },
      {
        type: "try",
        prompt: "Escribe la clase de opciones para una sección `Correo` con `Remitente` (email obligatorio) y `MaxEnviosPorMinuto` (entre 1 y 500).",
        answer: "Por ejemplo: `public sealed class CorreoOptions { [Required, EmailAddress] public required string Remitente { get; init; } [Range(1, 500)] public int MaxEnviosPorMinuto { get; init; } = 60; }`, registrada con `AddOptions<CorreoOptions>().BindConfiguration(\"Correo\").ValidateDataAnnotations().ValidateOnStart()`.",
      },
      {
        type: "check",
        question: "Un `BackgroundService` (singleton) tiene que respetar un límite de envíos que el equipo cambia en caliente en el archivo de configuración. ¿Qué recibe?",
        options: [
          "`IOptions<T>`, porque es la opción por defecto y lee el archivo en cada uso.",
          "`IOptionsSnapshot<T>`, porque se recalcula en cada petición y ve los cambios.",
          "`IOptionsMonitor<T>`, porque es singleton y siempre da el valor actual.",
        ],
        answer: 2,
        explanation: "`IOptions` no ve cambios y `IOptionsSnapshot` es scoped, así que no puede ir en un singleton. `IOptionsMonitor` está hecho justo para este caso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya tiene sus piezas conectadas y bien configuradas, pero los datos siguen en una lista que se borra al reiniciar. En el próximo módulo vas a guardarlos en una base de datos real con Entity Framework Core.",
      },
    ],
    keyTakeaways: [
      "El patrón Options lee una sección de configuración en una clase tipada que recibes por DI.",
      "Las claves mal escritas no dan error solas: valida con atributos y `ValidateOnStart()`.",
      "Una configuración inválida debe impedir que la app arranque, no fallar días después.",
      "`IOptions` es la opción por defecto; `IOptionsMonitor` para singletons que deben ver cambios.",
    ],
  },
  {
    slug: "aspnet-ef-core-dbcontext-y-entidades",
    title: "EF Core: tu base de datos como objetos",
    summary: "Define entidades con una relación, registra un DbContext y lee y guarda datos desde tus endpoints con Entity Framework Core.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 9,
    module: "Datos con EF Core",
    objective: "definir entidades con una relación, registrar un `DbContext` y leer y guardar datos desde un endpoint.",
    blocks: [
      {
        type: "p",
        text: "Tu lista de productos en memoria se borra cada vez que reinicias la API. Necesitas una base de datos. Podrías escribir SQL a mano para cada operación y copiar cada columna a una propiedad, pero en una app con veinte tablas eso es mucho código repetitivo y fácil de equivocar.",
      },
      {
        type: "term",
        term: "ORM",
        definition: "una biblioteca que traduce entre objetos de tu código y filas de una base de datos relacional, para que consultes y guardes datos con C# en lugar de SQL a mano.",
      },
      {
        type: "term",
        term: "Entidad",
        definition: "una clase de C# que representa una tabla: cada objeto es una fila y cada propiedad, una columna.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un ORM es como un traductor en una reunión. Tú hablas en C# («dame los clientes de Córdoba»), el traductor se lo dice a la base de datos en SQL y te devuelve la respuesta en tu idioma. Ayuda mucho, pero conviene escuchar de vez en cuando lo que traduce: a veces dice más de lo necesario.",
      },
      { type: "h2", text: "Entidades y DbContext" },
      {
        type: "p",
        text: "**Entity Framework Core** (EF Core) es el ORM oficial de .NET. Funciona con SQL Server, PostgreSQL, MySQL, SQLite y otras bases, instalando el paquete del proveedor que uses. Empiezas escribiendo las entidades y una clase que las reúne:",
      },
      {
        type: "code",
        lang: "csharp",
        code: `public class Cliente
{
    public int Id { get; set; }                       // clave primaria por convención
    public required string Email { get; set; }
    public List<Pedido> Pedidos { get; } = [];        // un cliente tiene muchos pedidos
}

public class Pedido
{
    public int Id { get; set; }
    public int ClienteId { get; set; }                // clave foránea
    public Cliente Cliente { get; set; } = null!;
    public decimal Total { get; set; }
}`,
        caption: "Dos entidades con una relación uno a muchos. EF Core la deduce por los nombres.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class AppDb(DbContextOptions<AppDb> options) : DbContext(options)
{
    public DbSet<Cliente> Clientes => Set<Cliente>();
    public DbSet<Pedido> Pedidos => Set<Pedido>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<Cliente>().HasIndex(c => c.Email).IsUnique();     // email único
        b.Entity<Pedido>().Property(p => p.Total).HasPrecision(18, 2);
    }
}
// Program.cs (paquete Npgsql.EntityFrameworkCore.PostgreSQL):
builder.Services.AddDbContext<AppDb>(o => o.UseNpgsql(builder.Configuration.GetConnectionString("Principal")));`,
      },
      {
        type: "term",
        term: "DbContext",
        definition: "la clase que representa una sesión de trabajo con la base: por ella consultas las tablas (`DbSet`) y guardas los cambios con `SaveChangesAsync`.",
      },
      {
        type: "p",
        text: "`AddDbContext` lo registra como **scoped**: un `DbContext` nuevo por petición, que se descarta al terminar. Es exactamente el caso de la lección de lifetimes: nunca lo guardes en un singleton. Las reglas que las convenciones no deducen, como el índice único o la precisión de un decimal, se declaran en `OnModelCreating`.",
      },
      {
        type: "check",
        question: "La entidad `Producto` tiene una propiedad `int Id`. ¿Qué entiende EF Core por convención?",
        options: [
          "Que es una columna común, sin nada especial, hasta que le pongas `[Key]`.",
          "Que es la clave primaria de la tabla, generada por la base.",
          "Que es una clave foránea hacia otra tabla.",
        ],
        answer: 1,
        explanation: "Una propiedad llamada `Id` (o `ProductoId`) es la clave primaria por convención, y si es numérica la base genera el valor al insertar. `ClienteId` en `Pedido` es foránea porque existe la navegación `Cliente`.",
      },
      { type: "h2", text: "Leer y guardar desde un endpoint" },
      {
        type: "code",
        lang: "csharp",
        code: `app.MapGet("/clientes/{id:int}", async (int id, AppDb db, CancellationToken ct) =>
    await db.Clientes.FindAsync([id], ct) is { } c
        ? Results.Ok(new ClienteDto(c.Id, c.Email))
        : Results.NotFound());

app.MapPost("/clientes", async (CrearCliente datos, AppDb db, CancellationToken ct) =>
{
    var cliente = new Cliente { Email = datos.Email };
    db.Clientes.Add(cliente);              // todavía no va a la base
    await db.SaveChangesAsync(ct);         // aquí se ejecuta el INSERT
    return Results.Created($"/clientes/{cliente.Id}", new ClienteDto(cliente.Id, cliente.Email));
});`,
      },
      {
        type: "p",
        text: "`Add` solo anota el cambio. Nada llega a la base hasta `SaveChangesAsync`, que envía todos los cambios anotados juntos en una transacción. Después de guardar, `cliente.Id` ya tiene el valor que generó la base. Fíjate que el endpoint devuelve un `ClienteDto`, no la entidad.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No devuelvas entidades directamente en la respuesta. Una entidad `Usuario` puede tener `PasswordHash`, y una con relaciones puede formar ciclos (cliente → pedidos → cliente) que rompen la serialización. Proyecta siempre a DTOs.",
      },
      {
        type: "try",
        prompt: "Agrega a `Cliente` una propiedad `Nombre` que no pueda superar los 100 caracteres. ¿Dónde declaras ese límite para que llegue a la columna de la base?",
        answer: "En `OnModelCreating`: `b.Entity<Cliente>().Property(c => c.Nombre).HasMaxLength(100);` (también funciona el atributo `[MaxLength(100)]` sobre la propiedad). Como cambió el modelo, después hay que crear una migración para que la base tenga la columna nueva: es el tema de la próxima lección.",
      },
      {
        type: "check",
        question: "Un endpoint hace `db.Pedidos.Add(p)` y devuelve 201, pero el pedido nunca aparece en la base. ¿Qué falta?",
        options: [
          "Llamar a `await db.SaveChangesAsync()` después del `Add`.",
          "Registrar el `DbContext` como singleton, para que no se pierdan los cambios.",
          "Escribir el `INSERT` a mano, porque `Add` solo sirve para lecturas.",
        ],
        answer: 0,
        explanation: "`Add` solo marca el objeto para insertar. Sin `SaveChangesAsync`, el `DbContext` se descarta al terminar la petición y el cambio se pierde.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Escribiste entidades, pero la base todavía no tiene esas tablas. ¿Cómo se crean, y cómo se cambian cuando el modelo evoluciona, sin perder datos de producción? Para eso existen las migraciones.",
      },
    ],
    keyTakeaways: [
      "EF Core es el ORM de .NET: traduce entre entidades de C# y tablas de la base.",
      "El `DbContext` es scoped, de vida corta: uno por petición.",
      "`Add` anota cambios; `SaveChangesAsync` los envía a la base en una transacción.",
      "Devuelve DTOs, nunca entidades: evitas filtrar campos y ciclos de serialización.",
    ],
  },
  {
    slug: "aspnet-ef-core-migraciones-y-concurrencia",
    title: "Migraciones y escrituras simultáneas",
    summary: "Crea y aplica migraciones de EF Core de forma segura en producción y protege un registro cuando dos personas lo editan a la vez.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 9,
    module: "Datos con EF Core",
    objective: "crear y aplicar migraciones de forma segura en producción y proteger un registro contra dos ediciones simultáneas.",
    blocks: [
      {
        type: "p",
        text: "Agregaste `Nombre` a `Cliente`. En tu máquina podrías borrar la base y crearla de nuevo, pero en producción hay miles de clientes reales. Necesitas una forma de cambiar las tablas paso a paso, revisable y repetible en cada entorno, sin perder datos.",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un archivo con los pasos para llevar la base de datos de una versión del modelo a la siguiente, por ejemplo «agregar la columna Nombre». Se guarda en el repositorio junto al código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las migraciones son como las actas de una obra en un edificio habitado. No demueles para agregar un balcón: anotas cada cambio, lo apruebas y lo haces en orden. Cualquiera puede leer las actas y saber exactamente cómo llegó el edificio a su estado actual.",
      },
      { type: "h2", text: "Crear y revisar una migración" },
      {
        type: "code",
        lang: "bash",
        code: `dotnet tool install --global dotnet-ef           # una sola vez
dotnet ef migrations add AgregarNombreCliente     # compara el modelo con la última migración
dotnet ef database update                         # aplica en tu base local

# Para producción: generar el SQL y revisarlo, o un ejecutable autónomo
dotnet ef migrations script --idempotent -o migracion.sql
dotnet ef migrations bundle -o efbundle`,
      },
      {
        type: "p",
        text: "`migrations add` compara tus entidades con la última migración y genera el código del cambio. Siempre revisa lo que generó: si renombraste una propiedad, EF Core puede interpretar «borrar una columna y crear otra», y eso pierde los datos de esa columna. Un script **idempotente** se puede ejecutar varias veces sin romper nada, porque aplica solo las migraciones que faltan.",
      },
      {
        type: "check",
        question: "Renombraste `Total` a `Importe` en `Pedido` y generaste una migración. ¿Qué conviene hacer antes de aplicarla en producción?",
        options: [
          "Aplicarla directamente: EF Core siempre detecta los renombres y genera un `RenameColumn` seguro.",
          "Revisar el código o el SQL generado, porque puede borrar la columna y crear otra vacía en lugar de renombrarla.",
          "Borrar la base de producción y volver a crearla desde cero con todas las migraciones.",
        ],
        answer: 1,
        explanation: "EF Core intenta detectar renombres, pero no siempre lo logra. Revisar la migración (y corregirla a un `RenameColumn` si hace falta) evita perder datos.",
      },
      { type: "h2", text: "Cuándo aplicarlas en producción" },
      {
        type: "callout",
        tone: "warning",
        text: "Evita `db.Database.Migrate()` al arrancar la app en producción. Si tienes tres copias de la API, las tres intentan migrar a la vez. Además, la app necesitaría permisos para cambiar tablas, algo que su usuario de base no debería tener. Aplica las migraciones como un paso aparte del despliegue.",
      },
      {
        type: "diagram",
        caption: "Las migraciones se aplican antes de que la versión nueva reciba tráfico, en un paso propio del pipeline.",
        layout: "flow",
        nodes: [
          { label: "Cambio aprobado", sub: "con la migración revisada" },
          { label: "Se genera el script", sub: "o el ejecutable de migración" },
          { label: "Paso de migración", sub: "usuario que puede cambiar tablas", highlight: true },
          { label: "Despliegue de la API", sub: "usuario sin permiso de cambiar tablas" },
        ],
      },
      {
        type: "p",
        text: "Durante unos minutos conviven la versión vieja de la API y la nueva. Por eso los cambios grandes se hacen en pasos compatibles: primero agregas la columna nueva (la versión vieja la ignora), después despliegas el código que la usa y recién más tarde borras lo viejo.",
      },
      { type: "h2", text: "Dos personas, el mismo pedido" },
      {
        type: "p",
        text: "Ana y Bruno, del equipo de ventas, abren el mismo pedido. Ana cambia la dirección y guarda. Un minuto después Bruno cambia el total y guarda. Sin protección, el guardado de Bruno pisa la dirección que puso Ana, y nadie se entera. A esto se le llama «la última escritura gana».",
      },
      {
        type: "term",
        term: "Concurrencia optimista",
        definition: "una técnica que no bloquea registros: cada fila lleva una versión, y al guardar se comprueba que nadie la cambió desde que la leíste. Si alguien la cambió, el guardado falla.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `// En la entidad Pedido (SQL Server): una versión que la base cambia en cada UPDATE
[Timestamp] public byte[] Version { get; set; } = [];
// En PostgreSQL (Npgsql): [Timestamp] public uint Version { get; set; }
// se asocia a la columna de sistema xmin, que también cambia en cada UPDATE

try { await db.SaveChangesAsync(ct); }
catch (DbUpdateConcurrencyException)
{
    return Results.Conflict("Otra persona modificó el pedido. Recárgalo y vuelve a intentar.");
}`,
      },
      {
        type: "p",
        text: "Con el token de versión, EF Core agrega al `UPDATE` una condición del tipo «donde la versión sea la que leí». Si Ana ya guardó, la versión cambió, no se actualiza ninguna fila y EF Core lanza `DbUpdateConcurrencyException`. Tu API responde 409 y la app de Bruno le pide recargar.",
      },
      {
        type: "try",
        prompt: "En tu API, ¿qué pantalla o proceso real podría sufrir «la última escritura gana»? Piensa uno y qué le mostrarías al usuario cuando choque.",
        answer: "Por ejemplo, el stock de un producto editado por dos empleados, o el estado de un turno médico que cambian la recepción y el médico. Al chocar, mostrar algo como «Este registro cambió mientras lo editabas: estos son los datos nuevos» y dejar que la persona decida.",
      },
      {
        type: "check",
        question: "Con concurrencia optimista activada, Bruno guarda un pedido que Ana modificó después de que él lo abrió. ¿Qué pasa?",
        options: [
          "Se guarda lo de Bruno y se pierde lo de Ana, como pasa siempre que dos personas editan.",
          "La base bloquea el pedido hasta que Ana cierre la pantalla, y Bruno guarda después sin conflicto.",
          "El guardado de Bruno falla con `DbUpdateConcurrencyException` y la API puede responder 409.",
        ],
        answer: 2,
        explanation: "La versión que leyó Bruno ya no coincide con la de la base, así que el `UPDATE` no afecta ninguna fila. Es «optimista» porque no bloquea nada: solo detecta el choque al guardar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus datos ya viven en una base y evolucionan con seguridad. Falta lo que más afecta el rendimiento de una API real: cómo consultas. Una línea de LINQ mal escrita puede lanzar cien consultas donde bastaba una.",
      },
    ],
    keyTakeaways: [
      "Una migración describe un cambio de la base; se genera con `dotnet ef migrations add` y se revisa siempre.",
      "En producción, aplica migraciones como paso aparte del despliegue, no al arrancar la app.",
      "Haz cambios grandes en pasos compatibles: la versión vieja y la nueva conviven unos minutos.",
      "La concurrencia optimista detecta ediciones simultáneas con un token de versión; tradúcelo a 409.",
    ],
  },
  {
    slug: "aspnet-ef-core-consultas-eficientes",
    title: "Consultas rápidas con EF Core",
    summary: "Detecta y corrige el problema N+1, proyecta a DTOs, usa AsNoTracking, pagina en la base y haz cambios masivos en una sola sentencia SQL.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 9,
    module: "Datos con EF Core",
    objective: "detectar y corregir el problema N+1, proyectar a DTOs, paginar y hacer cambios masivos en una sola sentencia SQL.",
    blocks: [
      {
        type: "p",
        text: "El endpoint que lista los pedidos del día con el email de cada cliente tardaba 50 milisegundos en desarrollo, con diez pedidos de prueba. En producción, con dos mil pedidos, tarda ocho segundos. El código es el mismo. Lo que cambió es cuántas consultas lanza a la base sin que lo notes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ir al supermercado con una lista de veinte cosas y volver a casa después de cada producto. Cada viaje es corto, pero veinte viajes son una tarde perdida. Lo eficiente es un solo viaje con la lista completa.",
      },
      {
        type: "term",
        term: "Problema N+1",
        definition: "cuando el código hace una consulta para traer una lista y después una consulta más por cada elemento: con 2.000 pedidos, 2.001 consultas.",
      },
      { type: "h2", text: "Ver el SQL que se ejecuta" },
      {
        type: "p",
        text: "El primer paso para tener consultas rápidas es mirarlas. En desarrollo, sube el nivel de logs de la categoría `Microsoft.EntityFrameworkCore.Database.Command` a `Information` y verás en consola cada SQL que se ejecuta, con su duración. Si una petición muestra cientos de consultas iguales, encontraste un N+1.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `// ❌ N+1: una consulta por pedido si la carga diferida (lazy loading) está activa,
//    o un Cliente vacío (null) si no lo está
var pedidos = await db.Pedidos.Where(p => p.Fecha == hoy).ToListAsync(ct);
var filas = pedidos.Select(p => new FilaPedido(p.Id, p.Cliente.Email, p.Total));

// ✅ Una sola consulta: proyectar en la base solo lo que necesitas
var filas2 = await db.Pedidos
    .Where(p => p.Fecha == hoy)
    .Select(p => new FilaPedido(p.Id, p.Cliente.Email, p.Total))   // EF Core hace el JOIN
    .ToListAsync(ct);`,
        caption: "La segunda versión trae tres columnas en una consulta; la primera, todo y en muchos viajes.",
      },
      {
        type: "term",
        term: "Proyección",
        definition: "usar `Select` para pedir a la base solo las columnas que vas a usar, convertidas directamente en un DTO.",
      },
      {
        type: "p",
        text: "Cuando el `Select` está **antes** del `ToListAsync`, EF Core lo traduce a SQL: hace el JOIN con clientes y trae solo tres columnas. Si de verdad necesitas las entidades completas con su relación, `Include(p => p.Cliente)` también las trae en una sola consulta.",
      },
      {
        type: "check",
        question: "¿Qué diferencia hay entre `db.Pedidos.ToListAsync()` seguido de un `Where` en memoria, y `db.Pedidos.Where(...).ToListAsync()`?",
        options: [
          "Ninguna: el resultado y la velocidad son iguales, porque EF Core optimiza las dos de la misma forma.",
          "La primera trae toda la tabla y filtra en la API; la segunda filtra en la base y trae solo los que cumplen.",
          "La segunda no funciona con EF Core, porque `Where` solo existe para listas que ya están en memoria.",
        ],
        answer: 1,
        explanation: "Todo lo que va antes de `ToListAsync` se traduce a SQL. Lo que va después se ejecuta en memoria con los datos ya traídos. Con una tabla grande, la primera versión puede traer millones de filas.",
      },
      { type: "h2", text: "Cuatro hábitos de consultas rápidas" },
      {
        type: "list",
        items: [
          "**Proyecta con `Select`** a DTOs: viajan solo las columnas necesarias.",
          "**`AsNoTracking()`** en lecturas que no vas a modificar: EF Core no guarda copia de cada objeto para detectar cambios.",
          "**Pagina siempre en la base** con `Skip` y `Take`; en tablas enormes, mejor por cursor: `Where(p => p.Id > ultimoId).Take(50)`.",
          "**Cambios masivos** con `ExecuteUpdateAsync` y `ExecuteDeleteAsync`: un solo SQL, sin cargar entidades.",
        ],
      },
      {
        type: "code",
        lang: "csharp",
        code: `var pagina = await db.Productos.AsNoTracking()
    .OrderBy(p => p.Id)                            // paginar exige un orden estable
    .Skip((nro - 1) * 20).Take(20)
    .Select(p => new ProductoDto(p.Id, p.Nombre, p.Precio))
    .ToListAsync(ct);

// Subir 10 % los precios de una categoría: un UPDATE, cero entidades en memoria
await db.Productos.Where(p => p.Categoria == "cafe")
    .ExecuteUpdateAsync(s => s.SetProperty(p => p.Precio, p => p.Precio * 1.10m), ct);`,
      },
      {
        type: "compare",
        caption: "Cargar y guardar frente a un cambio masivo",
        columns: ["Cargar, modificar y SaveChanges", "ExecuteUpdateAsync"],
        rows: [
          { label: "Consultas", values: ["Un SELECT y un UPDATE por fila", "Un solo UPDATE"] },
          { label: "Memoria", values: ["Todas las entidades cargadas", "Ninguna"] },
          { label: "Concurrencia optimista", values: ["Se respeta", "No se revisa la versión"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si una consulta crítica no se puede expresar bien con LINQ, no luches contra el ORM: usa `FromSql` con interpolación (que EF Core convierte en parámetros seguros) o una vista para ese caso puntual.",
      },
      {
        type: "try",
        prompt: "Un endpoint hace `db.Clientes.ToListAsync()` y después, para cada cliente, `c.Pedidos.Count`. ¿Cómo lo reescribirías en una sola consulta?",
        answer: "`await db.Clientes.Select(c => new ClienteResumen(c.Email, c.Pedidos.Count, c.Pedidos.Sum(p => p.Total))).ToListAsync(ct);`. El conteo y la suma se calculan en la base, en una sola consulta, y solo viajan los resultados.",
      },
      {
        type: "check",
        question: "Un endpoint devuelve «todos los productos» y la tabla tiene 300.000 filas. ¿Qué arreglo es el más importante?",
        options: [
          "Agregar `AsNoTracking()` y dejar el resto igual, porque el problema es el seguimiento de cambios.",
          "Paginar en la base con `OrderBy`, `Skip` y `Take` (o por cursor), con un tamaño máximo de página.",
          "Comprimir la respuesta.",
        ],
        answer: 1,
        explanation: "`AsNoTracking` y la compresión ayudan, pero siguen trayendo 300.000 filas. Paginar limita lo que se lee de la base, lo que viaja por la red y lo que procesa el cliente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya guarda y consulta datos de forma eficiente. Pero cualquiera puede llamarla y leer los pedidos de todos. En el próximo módulo vas a identificar a quien hace cada petición con tokens JWT.",
      },
    ],
    keyTakeaways: [
      "Mira el SQL que genera EF Core: es la forma más rápida de encontrar consultas lentas y N+1.",
      "Lo que va antes de `ToListAsync` se ejecuta en la base; lo de después, en memoria.",
      "Proyecta con `Select`, usa `AsNoTracking` en lecturas y pagina siempre en la base.",
      "Para cambios masivos, `ExecuteUpdateAsync` y `ExecuteDeleteAsync` hacen un solo SQL.",
    ],
  },
];

export default lessons;
