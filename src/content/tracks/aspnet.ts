import type { Track } from "../types";

const track: Track = {
  slug: "aspnet",
  title: "ASP.NET Core: APIs web de cero a producción",
  description:
    "Construye APIs con ASP.NET Core 8/9: pipeline de middleware, Minimal APIs y controladores, inyección de dependencias, EF Core, autenticación JWT, observabilidad, testing y despliegue seguro.",
  kind: "tecnologia",
  icon: "🌐",
  skillIds: ["aspnet"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "aspnet-hosting-y-pipeline-de-middleware",
      title: "Hosting y el pipeline de middleware en ASP.NET Core",
      summary:
        "Entiende cómo arranca una app ASP.NET Core: WebApplication, Kestrel, el pipeline de middleware, su orden y cómo escribir el tuyo.",
      skillId: "aspnet",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "ASP.NET Core es el framework web multiplataforma de .NET. Una aplicación es, en esencia, un **programa de consola** que arranca un servidor HTTP (Kestrel) y pasa cada petición por una cadena de componentes llamada **pipeline de middleware**. Entender esta cadena es la clave para razonar sobre autenticación, CORS, errores, caché y casi cualquier comportamiento transversal.",
        },
        { type: "h2", text: "Del Program.cs a una petición atendida" },
        {
          type: "code",
          lang: "csharp",
          code: `var builder = WebApplication.CreateBuilder(args);

// 1) Registrar servicios en el contenedor de DI
builder.Services.AddProblemDetails();
builder.Services.AddHealthChecks();

var app = builder.Build();

// 2) Configurar el pipeline (el orden importa)
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler();
    app.UseHsts();
}
app.UseHttpsRedirection();

// 3) Mapear endpoints
app.MapGet("/", () => "Hola desde Forja");
app.MapHealthChecks("/healthz");

app.Run();`,
          caption: "Las tres fases de Program.cs: servicios, pipeline y endpoints.",
        },
        {
          type: "p",
          text: "`WebApplication.CreateBuilder` prepara el **host genérico**: lee la configuración (archivos `appsettings.json`, variables de entorno, argumentos), configura el logging y crea el contenedor de inyección de dependencias. `builder.Build()` congela los servicios; a partir de ahí ya no puedes registrar más. Después defines el pipeline con `app.UseXxx()` y los endpoints con `app.MapXxx()`. `app.Run()` arranca Kestrel y bloquea hasta que el proceso recibe la señal de parada.",
        },
        { type: "h2", text: "Kestrel y los servidores delante" },
        {
          type: "p",
          text: "**Kestrel** es el servidor HTTP integrado: rápido, multiplataforma, con soporte de HTTP/1.1, HTTP/2 y HTTP/3. En producción puede exponerse directamente o detrás de un proxy inverso (Nginx, YARP, un balanceador de la nube o un Ingress de Kubernetes) que termine TLS y reparta carga. Si hay proxy, configura `UseForwardedHeaders` para que la app conozca la IP real del cliente y el esquema original (`https`).",
        },
        { type: "h2", text: "Cómo funciona un middleware" },
        {
          type: "p",
          text: "Cada middleware recibe el `HttpContext` y un delegado `next` que representa **el resto del pipeline**. Puede hacer trabajo antes de llamar a `next`, después de que vuelva, o no llamarlo nunca (**cortocircuito**), por ejemplo para devolver un 401 o una respuesta de caché. El resultado es una estructura tipo cebolla: el primer middleware registrado es el primero en ver la petición y el último en ver la respuesta.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `app.Use(async (context, next) =>
{
    var inicio = Stopwatch.GetTimestamp();
    await next(context);                       // el resto del pipeline
    var ms = Stopwatch.GetElapsedTime(inicio).TotalMilliseconds;
    app.Logger.LogInformation("{Metodo} {Ruta} -> {Estado} en {Ms:F1} ms",
        context.Request.Method, context.Request.Path, context.Response.StatusCode, ms);
});

// Middleware como clase: se puede probar y recibir servicios por DI
public sealed class ApiKeyMiddleware(RequestDelegate next, IConfiguration config)
{
    public async Task InvokeAsync(HttpContext context)
    {
        if (!context.Request.Headers.TryGetValue("X-Api-Key", out var clave) ||
            clave != config["ApiKey"])
        {
            context.Response.StatusCode = StatusCodes.Status401Unauthorized;
            return;                             // cortocircuito: no llama a next
        }
        await next(context);
    }
}
// app.UseMiddleware<ApiKeyMiddleware>();`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca modifiques la respuesta (cabeceras o código de estado) después de que el siguiente middleware ya empezó a escribir el cuerpo: lanzará una excepción porque las cabeceras ya se enviaron. Comprueba `context.Response.HasStarted` o usa `context.Response.OnStarting` para añadir cabeceras.",
        },
        { type: "h2", text: "El orden recomendado" },
        {
          type: "list",
          ordered: true,
          items: [
            "`UseExceptionHandler` y `UseHsts`: primero, para capturar errores de todo lo que viene después.",
            "`UseHttpsRedirection` y `UseStaticFiles` (o `MapStaticAssets` en .NET 9).",
            "`UseRouting`: selecciona el endpoint (en Minimal hosting se añade automáticamente).",
            "`UseCors`: después del routing y antes de la autenticación.",
            "`UseAuthentication` y luego `UseAuthorization`: primero saber quién eres, después qué puedes hacer.",
            "`UseRateLimiter`, `UseOutputCache` y tus middlewares propios.",
            "Los endpoints (`MapControllers`, `MapGet`…).",
          ],
        },
        {
          type: "p",
          text: "Poner `UseAuthorization` antes de `UseAuthentication`, o `UseCors` después de los endpoints, son errores frecuentes que producen 401 o fallos de CORS difíciles de diagnosticar. Cuando algo \"no se aplica\", revisa primero el orden del pipeline.",
        },
        { type: "h2", text: "Use, Map y Run" },
        {
          type: "p",
          text: "Hay tres formas básicas de añadir piezas al pipeline. `app.Use(...)` agrega un middleware que puede llamar a `next`. `app.Run(...)` agrega un middleware **terminal**: nunca llama a `next`, así que todo lo registrado después no se ejecuta. `app.Map(\"/ruta\", rama => ...)` y `app.MapWhen(condicion, ...)` crean ramas del pipeline para un prefijo o condición. En aplicaciones modernas casi siempre usarás `Use` para middleware transversal y los `MapGet`/`MapPost` del routing para los endpoints.",
        },
        {
          type: "p",
          text: "Por debajo, `builder.Build()` compone todos los middlewares en un único `RequestDelegate`: cada uno envuelve al siguiente, como funciones anidadas. Por eso el coste de un middleware que no hace nada es mínimo, y por eso también un middleware lento o que bloquea afecta a **todas** las peticiones que pasan por él.",
        },
      ],
      keyTakeaways: [
        "Program.cs tiene tres fases: registrar servicios, configurar el pipeline y mapear endpoints.",
        "Kestrel es el servidor integrado; detrás de un proxy usa UseForwardedHeaders.",
        "Un middleware puede actuar antes y después de next, o cortocircuitar la petición.",
        "El primer middleware registrado ve primero la petición y último la respuesta.",
        "El orden importa: excepciones, HTTPS, routing, CORS, autenticación, autorización, endpoints.",
      ],
    },
    {
      slug: "aspnet-minimal-apis-y-controladores",
      title: "Minimal APIs y controladores: cuándo usar cada uno",
      summary:
        "Crea endpoints con Minimal APIs y con controladores MVC: rutas, grupos, TypedResults, filtros, OpenAPI y criterios para elegir.",
      skillId: "aspnet",
      level: "principiante",
      minutes: 17,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "ASP.NET Core ofrece dos estilos para construir APIs HTTP. Las **Minimal APIs** definen endpoints con lambdas directamente sobre la aplicación; los **controladores** agrupan acciones en clases que heredan de `ControllerBase`. Ambos comparten el mismo routing, el mismo model binding, la misma autorización y el mismo rendimiento base, así que la elección es sobre todo de organización y de funcionalidades concretas.",
        },
        { type: "h2", text: "Minimal APIs" },
        {
          type: "code",
          lang: "csharp",
          code: `var productos = app.MapGroup("/api/productos")
    .WithTags("Productos")
    .RequireAuthorization();

productos.MapGet("/", async (AppDb db, int pagina = 1) =>
    TypedResults.Ok(await db.Productos
        .OrderBy(p => p.Id)
        .Skip((pagina - 1) * 20).Take(20)
        .Select(p => new ProductoDto(p.Id, p.Nombre, p.Precio))
        .ToListAsync()));

productos.MapGet("/{id:int}", async Task<Results<Ok<ProductoDto>, NotFound>> (int id, AppDb db) =>
    await db.Productos.FindAsync(id) is { } p
        ? TypedResults.Ok(new ProductoDto(p.Id, p.Nombre, p.Precio))
        : TypedResults.NotFound());

productos.MapPost("/", async (CrearProducto cmd, AppDb db) =>
{
    var p = new Producto { Nombre = cmd.Nombre, Precio = cmd.Precio };
    db.Productos.Add(p);
    await db.SaveChangesAsync();
    return TypedResults.Created($"/api/productos/{p.Id}", new ProductoDto(p.Id, p.Nombre, p.Precio));
});

public record ProductoDto(int Id, string Nombre, decimal Precio);
public record CrearProducto(string Nombre, decimal Precio);`,
          caption: "Grupos de rutas, restricciones {id:int}, parámetros inyectados y TypedResults.",
        },
        {
          type: "p",
          text: "Cada parámetro de la lambda se resuelve automáticamente: los de la plantilla de ruta (`id`), de la query string (`pagina`), del cuerpo JSON (`CrearProducto`) y los servicios registrados en DI (`AppDb`). `TypedResults` y el tipo `Results<Ok<T>, NotFound>` hacen que el tipo de respuesta sea parte de la firma: el compilador lo verifica y OpenAPI lo documenta sin atributos extra.",
        },
        {
          type: "list",
          items: [
            "`MapGroup` comparte prefijo, etiquetas, autorización, filtros y rate limiting entre endpoints.",
            "Los **filtros de endpoint** (`AddEndpointFilter`) permiten validar o registrar antes y después del handler.",
            "Para organizar proyectos grandes, crea métodos de extensión por recurso (`app.MapProductos()`) en archivos separados.",
            "Las Minimal APIs son compatibles con **Native AOT** gracias al Request Delegate Generator.",
          ],
        },
        { type: "h2", text: "Controladores" },
        {
          type: "code",
          lang: "csharp",
          code: `builder.Services.AddControllers();
// ...
app.MapControllers();

[ApiController]
[Route("api/[controller]")]
public sealed class PedidosController(IPedidoService pedidos) : ControllerBase
{
    [HttpGet("{id:guid}")]
    [ProducesResponseType<PedidoDto>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<PedidoDto>> Obtener(Guid id, CancellationToken ct)
    {
        var pedido = await pedidos.BuscarAsync(id, ct);
        return pedido is null ? NotFound() : Ok(pedido);
    }

    [HttpPost]
    public async Task<ActionResult<PedidoDto>> Crear(CrearPedido cmd, CancellationToken ct)
    {
        var creado = await pedidos.CrearAsync(cmd, ct);
        return CreatedAtAction(nameof(Obtener), new { id = creado.Id }, creado);
    }
}`,
        },
        {
          type: "p",
          text: "El atributo `[ApiController]` activa comportamientos útiles: responde automáticamente **400 con ProblemDetails** si el modelo no es válido, infiere el origen de los parámetros (`[FromBody]` para tipos complejos) y exige routing por atributos. Los controladores aportan además filtros de acción, convenciones, model binders personalizados y la integración con vistas si algún día necesitas Razor.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "¿Cuál elegir? Para servicios nuevos, microservicios y APIs pequeñas o medianas, Microsoft recomienda empezar con **Minimal APIs**. Elige controladores si el equipo ya los conoce, si necesitas funcionalidades exclusivas de MVC (como `IModelBinder` complejos o `ApplicationModel`) o si mantienes una base de código existente. Puedes mezclar ambos en la misma app.",
        },
        { type: "h2", text: "OpenAPI y respuestas de error estándar" },
        {
          type: "p",
          text: "Desde .NET 9 el paquete `Microsoft.AspNetCore.OpenApi` genera el documento con `builder.Services.AddOpenApi()` y `app.MapOpenApi()`; puedes visualizarlo con Scalar o Swagger UI. Para errores, adopta el estándar **ProblemDetails** (RFC 9457): `AddProblemDetails()` hace que las excepciones no controladas y los códigos de error devuelvan un JSON uniforme con `type`, `title`, `status` y `traceId`, que los clientes pueden procesar de forma predecible.",
        },
        {
          type: "p",
          text: "Sea cual sea el estilo, no devuelvas entidades de EF Core directamente: expón **DTOs**. Así controlas qué campos salen (no filtras `PasswordHash` por accidente), evitas ciclos de serialización y puedes cambiar el modelo de datos sin romper el contrato público.",
        },
        { type: "h2", text: "Rutas y restricciones" },
        {
          type: "p",
          text: "Las plantillas de ruta admiten parámetros (`{id}`), restricciones (`{id:int}`, `{slug:alpha}`, `{fecha:datetime}`, `{codigo:length(6)}`), parámetros opcionales (`{pagina?}`) y comodines (`{**ruta}`). El routing elige el endpoint más **específico**: un segmento literal gana a un parámetro y un parámetro con restricción gana a uno sin ella, sin importar el orden en que los registraste. Las restricciones sirven para desambiguar rutas, no para validar entrada: si `{id:int}` no coincide, el cliente recibe un 404, no un 400 explicativo.",
        },
        {
          type: "list",
          items: [
            "Usa sustantivos en plural y jerarquía clara: `/api/clientes/{id}/pedidos`.",
            "Versiona la API desde el principio (`/api/v1/...` o la biblioteca `Asp.Versioning`).",
            "Devuelve el código correcto: 201 con `Location` al crear, 204 al actualizar sin cuerpo, 404 si no existe, 409 ante conflictos.",
          ],
        },
      ],
      keyTakeaways: [
        "Minimal APIs y controladores comparten routing, binding, autorización y rendimiento.",
        "MapGroup agrupa prefijos, autorización y filtros en Minimal APIs.",
        "TypedResults y Results<...> hacen el tipo de respuesta verificable y autodocumentado.",
        "[ApiController] devuelve 400 automático con ProblemDetails y deduce el origen de parámetros.",
        "Expón DTOs, nunca entidades de la base de datos.",
      ],
    },
    {
      slug: "aspnet-inyeccion-de-dependencias-y-lifetimes",
      title: "Inyección de dependencias y lifetimes en ASP.NET Core",
      summary:
        "Domina el contenedor de DI de .NET: Singleton, Scoped y Transient, dependencias cautivas, servicios con clave y IServiceScopeFactory.",
      skillId: "aspnet",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "ASP.NET Core está construido alrededor de la **inyección de dependencias** (DI). Los servicios se registran en `builder.Services` y el contenedor los crea y los entrega por constructor, por parámetro de endpoint o con `[FromServices]`. El beneficio no es solo estético: desacopla componentes, facilita las pruebas y centraliza la gestión del ciclo de vida de los objetos.",
        },
        { type: "h2", text: "Los tres lifetimes" },
        {
          type: "list",
          items: [
            "**Singleton**: una única instancia para toda la vida de la aplicación. Debe ser *thread-safe*. Ejemplos: cachés en memoria, configuraciones precalculadas, `TimeProvider`.",
            "**Scoped**: una instancia por **ámbito**; en una app web, un ámbito por petición HTTP. Ejemplo típico: el `DbContext` de EF Core y la unidad de trabajo de la petición.",
            "**Transient**: una instancia nueva cada vez que se resuelve. Para servicios ligeros y sin estado.",
          ],
        },
        {
          type: "code",
          lang: "csharp",
          code: `builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddSingleton<ICatalogoCache, CatalogoCache>();
builder.Services.AddScoped<IPedidoService, PedidoService>();
builder.Services.AddTransient<IValidadorRut, ValidadorRut>();
builder.Services.AddDbContext<AppDb>(o =>
    o.UseNpgsql(builder.Configuration.GetConnectionString("Principal"))); // Scoped

// Clientes HTTP tipados con IHttpClientFactory
builder.Services.AddHttpClient<IPagosClient, PagosClient>(c =>
    c.BaseAddress = new Uri("https://pagos.interno/"));

// .NET 8: servicios con clave
builder.Services.AddKeyedSingleton<INotificador, NotificadorEmail>("email");
builder.Services.AddKeyedSingleton<INotificador, NotificadorSms>("sms");

app.MapPost("/alertas", ([FromKeyedServices("sms")] INotificador n, Alerta a) => n.EnviarAsync(a));`,
          caption: "Registro con los tres lifetimes, clientes HTTP tipados y servicios con clave.",
        },
        { type: "h2", text: "Dependencias cautivas" },
        {
          type: "p",
          text: "La regla de oro: **un servicio no debe depender de otro con un lifetime más corto**. Si un singleton recibe un servicio scoped por constructor, ese scoped queda \"capturado\" y vive para siempre, compartido entre todas las peticiones y todos los hilos. Con un `DbContext`, que no es thread-safe, esto produce errores intermitentes y datos cruzados entre usuarios.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En el entorno de desarrollo, ASP.NET Core activa `ValidateScopes` y `ValidateOnBuild`, que detectan dependencias cautivas y lanzan una excepción al arrancar o al resolver. No los desactives: es mucho mejor fallar en tu máquina que en producción.",
        },
        {
          type: "p",
          text: "Cuando un singleton (por ejemplo, un `BackgroundService`) necesita un servicio scoped, la solución es crear un ámbito explícito con `IServiceScopeFactory` cada vez que haga trabajo, y liberarlo al terminar.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed class LimpiezaDeCarritos(
    IServiceScopeFactory scopes, ILogger<LimpiezaDeCarritos> log) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromMinutes(10));
        while (await timer.WaitForNextTickAsync(ct))
        {
            await using var scope = scopes.CreateAsyncScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDb>();
            var borrados = await db.Carritos
                .Where(c => c.ActualizadoEn < DateTime.UtcNow.AddDays(-7))
                .ExecuteDeleteAsync(ct);
            log.LogInformation("Carritos eliminados: {Cantidad}", borrados);
        }
    }
}`,
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Prefiere la inyección por constructor; evita el *service locator* (`HttpContext.RequestServices.GetService`) salvo en infraestructura.",
            "Un constructor con diez dependencias es una señal de que la clase hace demasiado.",
            "El contenedor llama a `Dispose` de los servicios que **él creó** al cerrar el ámbito; no los liberes tú.",
            "No registres como singleton servicios que guardan estado de un usuario o de una petición.",
            "Para combinar varias implementaciones, inyecta `IEnumerable<IServicio>`: recibirás todas en orden de registro.",
            "`TryAdd*` registra solo si no hay otro registro previo: útil en bibliotecas para no pisar la configuración del usuario.",
          ],
        },
        {
          type: "p",
          text: "El contenedor integrado cubre la gran mayoría de los casos. Si necesitas interceptores, decoradores automáticos o registro por convención, existen bibliotecas como Scrutor (escaneo y decoradores sobre el contenedor estándar) o contenedores alternativos como Autofac, pero añádelos solo cuando el problema lo justifique.",
        },
        { type: "h2", text: "Cómo resuelve el contenedor" },
        {
          type: "p",
          text: "Al resolver un servicio, el contenedor elige el constructor con más parámetros que pueda satisfacer y resuelve cada dependencia recursivamente, respetando su lifetime: los singletons se guardan en el proveedor raíz, los scoped en el ámbito actual y los transient se crean siempre. Si registras la misma interfaz dos veces, al pedir una sola instancia obtienes **la última registrada**; al pedir `IEnumerable<T>`, todas. Resolver un servicio scoped directamente desde el proveedor raíz (fuera de cualquier petición) es un error que `ValidateScopes` detecta, porque ese objeto se comportaría como un singleton encubierto.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Los servicios transient que implementan `IDisposable` y se resuelven desde el proveedor raíz no se liberan hasta que la aplicación se detiene, lo que puede acumular memoria. Resuélvelos siempre dentro de un ámbito.",
        },
      ],
      keyTakeaways: [
        "Singleton: una instancia global; Scoped: una por petición; Transient: una por resolución.",
        "Un servicio nunca debe depender de otro con lifetime más corto (dependencia cautiva).",
        "ValidateScopes y ValidateOnBuild detectan errores de lifetimes en desarrollo.",
        "Usa IServiceScopeFactory para consumir servicios scoped desde singletons o BackgroundService.",
        "El contenedor libera lo que crea; los servicios con clave resuelven múltiples implementaciones.",
      ],
    },

    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "aspnet-configuracion-y-patron-options",
      title: "Configuración y el patrón Options",
      summary:
        "Configura tu app con appsettings, variables de entorno y user-secrets, y valida opciones tipadas con IOptions, IOptionsSnapshot y Monitor.",
      skillId: "aspnet",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La configuración en ASP.NET Core es un **sistema de capas**: varios proveedores aportan pares clave-valor y los posteriores sobrescriben a los anteriores. Esto te permite tener valores por defecto en el repositorio y ajustar cada entorno sin recompilar, siguiendo el principio de la *twelve-factor app* de separar configuración y código.",
        },
        { type: "h2", text: "Orden de los proveedores" },
        {
          type: "list",
          ordered: true,
          items: [
            "`appsettings.json`: valores base versionados.",
            "`appsettings.{Environment}.json`: por entorno (`Development`, `Staging`, `Production`), según `ASPNETCORE_ENVIRONMENT`.",
            "**User secrets** (solo en `Development`): fuera del repositorio, en el perfil del usuario.",
            "**Variables de entorno**: ideales en contenedores y plataformas cloud.",
            "**Argumentos de línea de comandos**: la capa con más prioridad.",
          ],
        },
        {
          type: "p",
          text: "Las claves jerárquicas usan `:` en código (`Jwt:Issuer`) y doble guion bajo en variables de entorno (`Jwt__Issuer`), porque `:` no es válido en todos los sistemas operativos. Así, `ConnectionStrings__Principal` en un contenedor sobrescribe la cadena del JSON.",
        },
        {
          type: "code",
          lang: "json",
          code: `{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "api.mitienda.com",
  "ConnectionStrings": {
    "Principal": "Host=localhost;Database=tienda;Username=app"
  },
  "Pagos": {
    "BaseUrl": "https://sandbox.pagos.com",
    "TimeoutSegundos": 10,
    "Reintentos": 3
  }
}`,
          caption: "appsettings.json sin secretos: la contraseña llega por variable de entorno o vault.",
        },
        { type: "h2", text: "El patrón Options" },
        {
          type: "p",
          text: "Leer `configuration[\"Pagos:TimeoutSegundos\"]` en todas partes es frágil: sin tipos, sin validación y con cadenas mágicas repartidas por el código. El **patrón Options** asocia una sección a una clase tipada y la inyecta donde se necesita.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed class PagosOptions
{
    public const string Seccion = "Pagos";

    [Required, Url] public required string BaseUrl { get; init; }
    [Range(1, 60)] public int TimeoutSegundos { get; init; } = 10;
    [Range(0, 5)] public int Reintentos { get; init; }
}

builder.Services.AddOptions<PagosOptions>()
    .BindConfiguration(PagosOptions.Seccion)
    .ValidateDataAnnotations()
    .Validate(o => o.BaseUrl.StartsWith("https://"), "Pagos:BaseUrl debe usar HTTPS")
    .ValidateOnStart();   // falla al arrancar, no en la primera petición

public sealed class PagosClient(HttpClient http, IOptions<PagosOptions> opciones)
{
    private readonly PagosOptions _o = opciones.Value;
    // ...
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`ValidateOnStart()` es imprescindible en producción: una configuración incorrecta hace que el despliegue falle de inmediato (y el orquestador no enrute tráfico), en lugar de explotar horas después cuando alguien llama al endpoint afectado.",
        },
        { type: "h2", text: "IOptions, IOptionsSnapshot e IOptionsMonitor" },
        {
          type: "list",
          items: [
            "`IOptions<T>`: singleton; lee el valor una vez y nunca cambia. Es la opción por defecto.",
            "`IOptionsSnapshot<T>`: scoped; se recalcula en cada petición si el archivo cambió. No se puede inyectar en singletons.",
            "`IOptionsMonitor<T>`: singleton con `CurrentValue` siempre actualizado y `OnChange` para reaccionar a cambios; útil en servicios de larga vida.",
            "Las **opciones con nombre** (`Configure<T>(\"nombre\", ...)` y `Get(\"nombre\")`) permiten varias configuraciones del mismo tipo.",
          ],
        },
        { type: "h2", text: "Secretos y entornos" },
        {
          type: "p",
          text: "En desarrollo, `dotnet user-secrets set \"Jwt:Clave\" \"...\"` guarda el valor fuera del proyecto. En producción, usa el proveedor de Azure Key Vault (`AddAzureKeyVault`), AWS Secrets Manager o los secretos montados por Kubernetes, preferiblemente con identidades administradas. Nunca registres la configuración completa en los logs: `IConfiguration.GetDebugView()` es útil localmente, pero muestra secretos en texto plano.",
        },
        {
          type: "p",
          text: "Por último, recuerda que `AllowedHosts` filtra la cabecera `Host` de las peticiones. El valor `*` de la plantilla es cómodo en desarrollo, pero en producción conviene listar los dominios reales para mitigar ataques de *host header injection*, por ejemplo en enlaces de restablecimiento de contraseña generados a partir de la petición.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "Nombres de propiedades que no coinciden con las claves del JSON: el binder no falla, simplemente deja el valor por defecto. `ValidateDataAnnotations` con `[Required]` lo detecta.",
            "Esperar que `IOptions<T>` refleje cambios del archivo en caliente: necesitas `IOptionsMonitor<T>` o `IOptionsSnapshot<T>`.",
            "Leer `IConfiguration` directamente en la lógica de negocio: acopla tu código al formato de la configuración y dificulta las pruebas. Inyecta opciones tipadas.",
            "Olvidar que `ASPNETCORE_ENVIRONMENT` por defecto es `Production`: si tu servidor no lo define, se cargará `appsettings.Production.json`, no el de desarrollo.",
            "Duplicar valores entre entornos en lugar de dejar los comunes en `appsettings.json` y solo las diferencias en cada archivo de entorno.",
          ],
        },
        {
          type: "p",
          text: "Una buena prueba de que tu configuración está bien diseñada: el mismo artefacto (la misma imagen de contenedor) debe poder desplegarse en staging y en producción cambiando solo variables de entorno y secretos, sin recompilar nada.",
        },
      ],
      keyTakeaways: [
        "La configuración se apila: JSON, JSON del entorno, user-secrets, variables de entorno y argumentos.",
        "En variables de entorno, la jerarquía se expresa con doble guion bajo (Jwt__Issuer).",
        "El patrón Options da configuración tipada y validable; usa ValidateOnStart.",
        "IOptions es fijo, IOptionsSnapshot se recalcula por petición e IOptionsMonitor notifica cambios.",
        "Los secretos nunca van en appsettings.json versionado.",
      ],
    },
    {
      slug: "aspnet-model-binding-y-validacion",
      title: "Model binding y validación de entrada",
      summary:
        "Controla de dónde vienen los datos de cada petición, valida con DataAnnotations o FluentValidation y responde errores con ProblemDetails.",
      skillId: "aspnet",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El **model binding** convierte las partes de una petición HTTP (ruta, query string, cabeceras, cuerpo, formulario) en parámetros tipados de tus endpoints. La **validación** comprueba que esos datos cumplan las reglas antes de tocar la lógica de negocio. Hacer bien ambas cosas es la primera línea de defensa de cualquier API.",
        },
        { type: "h2", text: "De dónde sale cada parámetro" },
        {
          type: "code",
          lang: "csharp",
          code: `app.MapPut("/api/tiendas/{tiendaId:int}/productos/{sku}", async (
    [FromRoute] int tiendaId,
    [FromRoute] string sku,
    [FromQuery(Name = "notificar")] bool notificar,
    [FromHeader(Name = "If-Match")] string? etag,
    [FromBody] ActualizarProducto cuerpo,
    IProductoService servicio,          // servicio de DI
    CancellationToken ct) =>             // RequestAborted
{
    var r = await servicio.ActualizarAsync(tiendaId, sku, cuerpo, etag, ct);
    return r ? Results.NoContent() : Results.NotFound();
});

// Agrupar parámetros con [AsParameters]
public record FiltroProductos(int Pagina = 1, int Tamano = 20, string? Orden = null);
app.MapGet("/api/productos", ([AsParameters] FiltroProductos f) => /* ... */ Results.Ok());`,
          caption: "Atributos explícitos de origen y [AsParameters] para agrupar parámetros.",
        },
        {
          type: "p",
          text: "Las reglas de inferencia son: los parámetros cuyo nombre aparece en la plantilla vienen de la ruta; los tipos simples restantes, de la query string; los tipos complejos, del cuerpo JSON; y los tipos registrados en DI, del contenedor. Los atributos `[FromXxx]` hacen el origen explícito y evitan sorpresas. Solo puede haber **un** parámetro de cuerpo por endpoint.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cuidado con el **over-posting** (mass assignment): si enlazas el cuerpo directamente a tu entidad `Usuario`, un cliente malicioso puede enviar `\"esAdmin\": true` y el binder lo asignará. Enlaza siempre a DTOs específicos para cada operación, con solo los campos que el cliente puede modificar.",
        },
        { type: "h2", text: "Validación con DataAnnotations" },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed record RegistroUsuario
{
    [Required, StringLength(50, MinimumLength = 2)]
    public required string Nombre { get; init; }

    [Required, EmailAddress]
    public required string Email { get; init; }

    [Range(18, 120)]
    public int Edad { get; init; }

    [Required, MinLength(12)]
    public required string Contrasena { get; init; }
}`,
        },
        {
          type: "p",
          text: "En controladores con `[ApiController]`, si el modelo es inválido la acción ni siquiera se ejecuta: el framework devuelve un **400 con `ValidationProblemDetails`**, que incluye un diccionario `errors` con los mensajes por campo. En Minimal APIs, .NET 10 añade validación integrada con `builder.Services.AddValidation()`; en versiones anteriores se usa un filtro de endpoint o FluentValidation.",
        },
        { type: "h2", text: "FluentValidation y reglas de negocio" },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed class RegistroValidator : AbstractValidator<RegistroUsuario>
{
    public RegistroValidator(IUsuarioRepo repo)
    {
        RuleFor(x => x.Email).NotEmpty().EmailAddress()
            .MustAsync(async (email, ct) => !await repo.ExisteAsync(email, ct))
            .WithMessage("El email ya está registrado");
        RuleFor(x => x.Contrasena).MinimumLength(12).Matches("[0-9]").Matches("[A-Z]");
    }
}

app.MapPost("/registro", async (RegistroUsuario r, IValidator<RegistroUsuario> v, CancellationToken ct) =>
{
    var resultado = await v.ValidateAsync(r, ct);
    if (!resultado.IsValid)
        return Results.ValidationProblem(resultado.ToDictionary());
    // ...
    return Results.Created();
});`,
        },
        {
          type: "p",
          text: "Distingue tres niveles: **validación de formato** (tipos, longitudes, rangos), que va en el DTO; **validación contextual** (el email no existe, el stock alcanza), que necesita servicios; e **invariantes de dominio**, que la propia entidad garantiza siempre, venga de donde venga la llamada. Repetir una regla crítica en el dominio no es redundancia, es defensa en profundidad.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "Confiar en la validación del frontend: cualquiera puede llamar a tu API con `curl`.",
            "Devolver 500 por un JSON mal formado en lugar de 400: el framework ya lo maneja si no capturas la excepción tú.",
            "Aceptar cuerpos enormes sin límite: configura `MaxRequestBodySize` en Kestrel y límites en formularios y uploads.",
            "Usar `int` para identificadores expuestos y permitir enumerarlos: valida también la autorización sobre el recurso (IDOR).",
          ],
        },
        {
          type: "p",
          text: "Un detalle que sorprende al principio: con nullable reference types habilitado, MVC trata las propiedades no anulables (`string Nombre`) como **requeridas implícitamente**, y `System.Text.Json` respeta `required` al deserializar. Ten en cuenta también que los tipos de valor siempre tienen un valor por defecto: si el cliente omite `Edad`, llegará `0`, no `null`. Si necesitas distinguir \"no enviado\" de \"cero\", usa `int?` con `[Required]`.",
        },
        {
          type: "p",
          text: "Finalmente, mantén los mensajes de error útiles pero discretos: indica qué campo falló y por qué (\"debe tener al menos 12 caracteres\"), sin revelar detalles internos como nombres de tablas, consultas o trazas de pila.",
        },
      ],
      keyTakeaways: [
        "El binding infiere el origen: ruta, query, cuerpo o DI; los atributos FromXxx lo hacen explícito.",
        "Enlaza a DTOs específicos para evitar over-posting.",
        "[ApiController] devuelve 400 con ValidationProblemDetails automáticamente.",
        "FluentValidation permite reglas asíncronas y contextuales con servicios inyectados.",
        "Valida formato en el DTO, contexto con servicios e invariantes en el dominio.",
      ],
    },
    {
      slug: "aspnet-ef-core-esencial",
      title: "Entity Framework Core esencial para APIs",
      summary:
        "Modela datos con EF Core: DbContext, migraciones, relaciones, consultas eficientes, tracking, N+1 y concurrencia optimista.",
      skillId: "aspnet",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**Entity Framework Core** es el ORM oficial de .NET. Traduce consultas LINQ a SQL, materializa resultados en objetos, rastrea cambios y genera las sentencias `INSERT`, `UPDATE` y `DELETE` al llamar a `SaveChangesAsync`. Es productivo y rápido si entiendes lo que hace por debajo; si no, es fácil escribir código que lanza cientos de consultas por petición.",
        },
        { type: "h2", text: "DbContext, entidades y configuración" },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed class AppDb(DbContextOptions<AppDb> options) : DbContext(options)
{
    public DbSet<Cliente> Clientes => Set<Cliente>();
    public DbSet<Pedido> Pedidos => Set<Pedido>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<Cliente>(e =>
        {
            e.Property(c => c.Email).HasMaxLength(256).IsRequired();
            e.HasIndex(c => c.Email).IsUnique();
        });
        b.Entity<Pedido>(e =>
        {
            e.Property(p => p.Total).HasPrecision(18, 2);
            e.HasOne(p => p.Cliente).WithMany(c => c.Pedidos).HasForeignKey(p => p.ClienteId);
            e.Property(p => p.Version).IsRowVersion();   // concurrencia optimista
        });
    }
}

public class Cliente
{
    public int Id { get; set; }
    public required string Email { get; set; }
    public List<Pedido> Pedidos { get; } = [];
}

public class Pedido
{
    public int Id { get; set; }
    public int ClienteId { get; set; }
    public Cliente Cliente { get; set; } = null!;
    public decimal Total { get; set; }
    public byte[] Version { get; set; } = [];
}`,
          caption: "Fluent API para índices, precisión, relaciones y token de concurrencia.",
        },
        {
          type: "p",
          text: "El `DbContext` representa una **unidad de trabajo**: se registra como scoped (uno por petición), no es thread-safe y debe vivir poco. Para escenarios de alto rendimiento, `AddDbContextPool` reutiliza instancias y reduce el coste de crearlas.",
        },
        { type: "h2", text: "Migraciones" },
        {
          type: "code",
          lang: "bash",
          code: `dotnet tool install --global dotnet-ef
dotnet ef migrations add AgregarIndiceEmail
dotnet ef migrations script --idempotent -o migracion.sql   # para revisar y aplicar en CI/CD
dotnet ef migrations bundle -o efbundle                     # ejecutable autocontenido`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita `db.Database.Migrate()` al arrancar la app en producción: con varias réplicas, todas intentarán migrar a la vez, y la cuenta de la app necesitaría permisos de DDL. Aplica migraciones como un paso separado del pipeline (script idempotente o bundle) y revisa el SQL generado.",
        },
        { type: "h2", text: "Consultas eficientes" },
        {
          type: "list",
          items: [
            "**Proyecta** con `Select` a DTOs: solo viajan las columnas necesarias y no hay tracking.",
            "Usa `AsNoTracking()` en lecturas que no vas a modificar: menos memoria y menos CPU.",
            "Evita el problema **N+1**: recorrer pedidos y acceder a `pedido.Cliente` en un bucle con lazy loading lanza una consulta por elemento. Usa `Include` o una proyección.",
            "Con varios `Include` de colecciones, `AsSplitQuery()` evita la explosión cartesiana.",
            "Pagina siempre en el servidor con `Skip/Take` o, mejor para tablas grandes, paginación por cursor (`Where(p => p.Id > ultimoId)`).",
            "Para actualizaciones masivas, `ExecuteUpdateAsync` y `ExecuteDeleteAsync` (EF Core 7+) generan un único SQL sin cargar entidades.",
          ],
        },
        {
          type: "code",
          lang: "csharp",
          code: `var resumen = await db.Clientes
    .Where(c => c.Pedidos.Any(p => p.Total > 500))
    .Select(c => new ClienteResumen(
        c.Email,
        c.Pedidos.Count,
        c.Pedidos.Sum(p => p.Total)))
    .ToListAsync(ct);                    // una sola consulta SQL

await db.Pedidos
    .Where(p => p.ClienteId == id)
    .ExecuteUpdateAsync(s => s.SetProperty(p => p.Total, p => p.Total * 0.9m), ct);`,
        },
        { type: "h2", text: "Concurrencia optimista" },
        {
          type: "p",
          text: "Dos usuarios editan el mismo pedido a la vez: sin control, el último en guardar pisa al primero sin saberlo. Con un **token de concurrencia** (`IsRowVersion` en SQL Server, o `xmin` en PostgreSQL), EF Core incluye la versión original en el `WHERE` del `UPDATE`; si nadie actualizó la fila, coincide; si alguien lo hizo, no se actualiza ninguna fila y EF lanza `DbUpdateConcurrencyException`. En la API, tradúcelo a un **409 Conflict** o a **412 Precondition Failed** si usas ETags.",
        },
        {
          type: "p",
          text: "Activa el logging de comandos SQL en desarrollo (`LogTo(Console.WriteLine)` o la categoría `Microsoft.EntityFrameworkCore.Database.Command`) y revisa el SQL de tus consultas principales. Es la forma más rápida de detectar consultas N+1, columnas de más o filtros que se evalúan en memoria.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si una consulta crítica es imposible de expresar bien en LINQ, no luches contra el ORM: usa `FromSql` con interpolación (parametrizada), una vista o Dapper para ese caso puntual. Combinar EF Core para la mayoría y SQL a mano para lo excepcional es una práctica común y sana.",
        },
      ],
      keyTakeaways: [
        "El DbContext es una unidad de trabajo scoped, de vida corta y no thread-safe.",
        "Aplica migraciones como paso separado del despliegue, no al arrancar la app.",
        "Proyecta con Select y usa AsNoTracking en lecturas para consultas eficientes.",
        "Evita N+1 con Include o proyecciones y usa ExecuteUpdate/ExecuteDelete para cambios masivos.",
        "Los tokens de concurrencia detectan escrituras simultáneas y se traducen a 409 o 412.",
      ],
    },
    {
      slug: "aspnet-autenticacion-y-autorizacion-jwt",
      title: "Autenticación JWT y autorización por políticas",
      summary:
        "Protege tu API con JWT Bearer, valida emisor, audiencia y firma, y define autorización con roles, claims, políticas y handlers por recurso.",
      skillId: "aspnet",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**Autenticación** responde \"¿quién eres?\"; **autorización** responde \"¿qué puedes hacer?\". En ASP.NET Core son dos middlewares distintos (`UseAuthentication` y `UseAuthorization`) y dos sistemas configurables por separado. Para APIs consumidas por SPAs, apps móviles u otros servicios, el esquema más común es **JWT Bearer**: el cliente envía un token firmado en la cabecera `Authorization`.",
        },
        { type: "h2", text: "Configurar JWT Bearer" },
        {
          type: "code",
          lang: "csharp",
          code: `builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(o =>
    {
        o.Authority = "https://login.miempresa.com/";   // proveedor OpenID Connect
        o.Audience = "api-pedidos";
        o.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ClockSkew = TimeSpan.FromSeconds(30),
        };
        o.MapInboundClaims = false; // conserva nombres de claim como "sub" y "role"
    });

builder.Services.AddAuthorization();
var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();`,
          caption: "Con Authority, el middleware descarga las claves públicas del proveedor vía OIDC discovery.",
        },
        {
          type: "p",
          text: "Siempre que puedas, delega la emisión de tokens a un **proveedor de identidad** (Microsoft Entra ID, Auth0, Keycloak, Duende IdentityServer). Tu API solo valida: comprueba la firma con las claves públicas publicadas en el endpoint JWKS, que el emisor (`iss`) y la audiencia (`aud`) sean los esperados y que el token no haya expirado (`exp`). Si emites tus propios tokens con una clave simétrica, guárdala en un vault y usa al menos 256 bits aleatorios.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un JWT está **firmado, no cifrado**: cualquiera puede decodificar su contenido en Base64. Nunca pongas datos sensibles en los claims. Y nunca desactives `ValidateIssuerSigningKey` ni aceptes el algoritmo `none`: sería aceptar tokens fabricados por cualquiera.",
        },
        { type: "h2", text: "Autorización: roles, claims y políticas" },
        {
          type: "code",
          lang: "csharp",
          code: `builder.Services.AddAuthorizationBuilder()
    .AddPolicy("SoloAdmin", p => p.RequireRole("admin"))
    .AddPolicy("PuedeEscribirPedidos", p => p
        .RequireAuthenticatedUser()
        .RequireClaim("scope", "pedidos.write"))
    .AddPolicy("MayorDeEdad", p => p.AddRequirements(new EdadMinimaRequirement(18)));

builder.Services.AddSingleton<IAuthorizationHandler, EdadMinimaHandler>();

app.MapDelete("/api/pedidos/{id}", BorrarPedido).RequireAuthorization("SoloAdmin");
app.MapPost("/api/pedidos", CrearPedido).RequireAuthorization("PuedeEscribirPedidos");
app.MapGet("/api/catalogo", ListarCatalogo).AllowAnonymous();

public sealed record EdadMinimaRequirement(int Edad) : IAuthorizationRequirement;

public sealed class EdadMinimaHandler(TimeProvider reloj) : AuthorizationHandler<EdadMinimaRequirement>
{
    protected override Task HandleRequirementAsync(AuthorizationHandlerContext ctx, EdadMinimaRequirement req)
    {
        if (DateOnly.TryParse(ctx.User.FindFirst("birthdate")?.Value, CultureInfo.InvariantCulture, out var nac))
        {
            var hoy = DateOnly.FromDateTime(reloj.GetUtcNow().UtcDateTime);
            if (nac.AddYears(req.Edad) <= hoy) ctx.Succeed(req);
        }
        return Task.CompletedTask;
    }
}`,
        },
        {
          type: "p",
          text: "Las **políticas** son la abstracción recomendada: los endpoints declaran qué necesitan (\"PuedeEscribirPedidos\") y la definición de la regla vive en un solo lugar. Los roles sirven para casos simples; los *scopes* y claims, para permisos finos; y los *requirements* con handlers, para lógica a medida.",
        },
        { type: "h2", text: "Autorización basada en recursos" },
        {
          type: "p",
          text: "Muchas reglas dependen del recurso concreto: \"solo el autor puede editar su comentario\". Eso no se puede expresar con un atributo, porque el recurso aún no se ha cargado. Inyecta `IAuthorizationService` y llama a `AuthorizeAsync(User, recurso, \"PoliticaEditar\")` después de cargarlo. Olvidar esta comprobación es la causa de las vulnerabilidades **IDOR** (Insecure Direct Object Reference), las más comunes en APIs según OWASP.",
        },
        {
          type: "list",
          items: [
            "Usa una **política de respaldo** (`SetFallbackPolicy`) que exija usuario autenticado: así los endpoints nuevos nacen protegidos y debes marcar explícitamente los públicos con `AllowAnonymous`.",
            "Tokens de acceso de vida corta (5–60 minutos) y *refresh tokens* rotados y revocables.",
            "Para SPAs en el mismo dominio, considera cookies `HttpOnly` con el patrón BFF en lugar de guardar tokens en `localStorage`.",
            "401 significa \"no autenticado\"; 403, \"autenticado pero sin permiso\". No los confundas.",
          ],
        },
        { type: "h2", text: "Leer la identidad en los endpoints" },
        {
          type: "p",
          text: "Una vez autenticada la petición, el usuario está disponible como `ClaimsPrincipal` en `HttpContext.User`, en la propiedad `User` de los controladores o como parámetro directo en Minimal APIs. Extrae el identificador con `user.FindFirstValue(\"sub\")` y úsalo para filtrar datos: **nunca** confíes en un `userId` que el cliente envía en el cuerpo o en la query para decidir de quién son los datos.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `app.MapGet("/api/mis-pedidos", async (ClaimsPrincipal user, AppDb db, CancellationToken ct) =>
{
    var clienteId = user.FindFirstValue("sub");
    if (clienteId is null) return Results.Unauthorized();
    var pedidos = await db.Pedidos
        .Where(p => p.ClienteExternoId == clienteId)
        .Select(p => new PedidoDto(p.Id, p.Total))
        .ToListAsync(ct);
    return Results.Ok(pedidos);
}).RequireAuthorization();`,
          caption: "El identificador sale del token validado, nunca de un parámetro que controla el cliente.",
        },
        {
          type: "p",
          text: "Si tu API recibe tokens de varios emisores (por ejemplo, usuarios finales y otros servicios con *client credentials*), registra varios esquemas con nombre y usa políticas que indiquen cuál aceptar con `AddAuthenticationSchemes`.",
        },
      ],
      keyTakeaways: [
        "Autenticación identifica al usuario; autorización decide qué puede hacer.",
        "Valida siempre firma, emisor, audiencia y expiración del JWT.",
        "Un JWT está firmado pero no cifrado: no incluyas datos sensibles.",
        "Define políticas con roles, claims o requirements y aplícalas con RequireAuthorization.",
        "Usa autorización por recurso con IAuthorizationService para prevenir IDOR.",
      ],
    },

    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "aspnet-rendimiento-cache-y-rate-limiting",
      title: "Rendimiento: caché, compresión y rate limiting",
      summary:
        "Escala tu API con output caching, HybridCache, compresión de respuestas, rate limiting y buenas prácticas de async y HttpClient.",
      skillId: "aspnet",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "ASP.NET Core está entre los frameworks web más rápidos de los benchmarks públicos, pero una API lenta casi nunca lo es por el framework: lo es por E/S bloqueante, consultas repetidas, respuestas enormes o falta de límites. Esta lección cubre las herramientas integradas para responder más rápido y proteger el servicio bajo carga.",
        },
        { type: "h2", text: "Async de punta a punta y HttpClient" },
        {
          type: "p",
          text: "El servidor atiende peticiones con el pool de hilos. Si un endpoint bloquea un hilo con `.Result`, `Thread.Sleep` o E/S síncrona, bajo carga el pool se agota (*thread pool starvation*) y todas las peticiones se encolan aunque la CPU esté ociosa. Usa siempre las APIs `Async`, propaga el `CancellationToken` y crea los `HttpClient` con `IHttpClientFactory` para reutilizar conexiones. Para resiliencia, `Microsoft.Extensions.Http.Resilience` añade reintentos con backoff, timeouts y circuit breakers con `AddStandardResilienceHandler()`.",
        },
        { type: "h2", text: "Caché de salida y caché de datos" },
        {
          type: "code",
          lang: "csharp",
          code: `builder.Services.AddOutputCache(o =>
{
    o.AddPolicy("Catalogo", p => p.Expire(TimeSpan.FromMinutes(5))
                                  .SetVaryByQuery("pagina", "categoria")
                                  .Tag("catalogo"));
});
builder.Services.AddHybridCache();   // .NET 9: L1 en memoria + L2 distribuida opcional

app.UseOutputCache();

app.MapGet("/api/catalogo", ListarCatalogo).CacheOutput("Catalogo");

app.MapPost("/api/catalogo", async (CrearProducto cmd, IOutputCacheStore cache, CancellationToken ct) =>
{
    // ... guardar
    await cache.EvictByTagAsync("catalogo", ct);  // invalida la caché
    return Results.Created();
});

public sealed class TipoCambioService(HybridCache cache, IBancoClient banco)
{
    public ValueTask<decimal> ObtenerAsync(string moneda, CancellationToken ct) =>
        cache.GetOrCreateAsync($"tc:{moneda}",
            async token => await banco.CotizacionAsync(moneda, token),
            new HybridCacheEntryOptions { Expiration = TimeSpan.FromMinutes(10) },
            cancellationToken: ct);
}`,
          caption: "Output caching con etiquetas para invalidar y HybridCache con protección contra estampidas.",
        },
        {
          type: "list",
          items: [
            "**Output caching** guarda la respuesta HTTP completa en el servidor; por defecto solo cachea GET/HEAD con 200 y sin usuario autenticado.",
            "**Response caching** (`[ResponseCache]`) solo añade cabeceras `Cache-Control` para clientes y CDNs.",
            "**HybridCache** cachea datos (no respuestas), combina memoria local y Redis, y evita la *cache stampede*: si cien peticiones piden la misma clave a la vez, solo una ejecuta la fábrica.",
            "`IMemoryCache` sigue siendo válido para una sola instancia; con varias réplicas, cada una tendría su propia copia.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca cachees respuestas que dependen del usuario sin variar por usuario: acabarías sirviendo los datos de una persona a otra. Por eso el output caching excluye por defecto las peticiones autenticadas; si lo cambias, hazlo con criterio explícito.",
        },
        { type: "h2", text: "Rate limiting" },
        {
          type: "code",
          lang: "csharp",
          code: `builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    o.AddPolicy("PorUsuario", ctx =>
        RateLimitPartition.GetTokenBucketLimiter(
            ctx.User.Identity?.Name ?? ctx.Connection.RemoteIpAddress?.ToString() ?? "anon",
            _ => new TokenBucketRateLimiterOptions
            {
                TokenLimit = 20,
                TokensPerPeriod = 10,
                ReplenishmentPeriod = TimeSpan.FromSeconds(1),
                QueueLimit = 0,
            }));
});

app.UseRateLimiter();
app.MapPost("/api/login", Login).RequireRateLimiting("PorUsuario");`,
        },
        {
          type: "p",
          text: "El middleware ofrece cuatro algoritmos: **ventana fija**, **ventana deslizante**, **token bucket** (permite ráfagas controladas) y **concurrencia** (limita peticiones simultáneas). Particiona por usuario, API key o IP para que un cliente abusivo no afecte a los demás. Detrás de un proxy, la IP real solo estará disponible si configuraste `ForwardedHeaders`. Recuerda que el limitador en memoria es por instancia: para límites globales entre réplicas, aplícalo también en el API gateway.",
        },
        { type: "h2", text: "Compresión y tamaño de respuesta" },
        {
          type: "p",
          text: "`AddResponseCompression` con Brotli y Gzip reduce mucho el tamaño de respuestas JSON grandes, aunque si hay un proxy o CDN delante suele ser mejor comprimir allí. Más efectivo todavía es **no enviar lo que no se necesita**: paginación obligatoria, proyecciones a DTOs y streaming con `IAsyncEnumerable<T>` para listas grandes, que `System.Text.Json` serializa a medida que se producen. Configura también los source generators de `System.Text.Json` (`JsonSerializerContext`) para serializar sin reflexión.",
        },
        {
          type: "p",
          text: "Por último, mide: pruebas de carga con k6, NBomber o Azure Load Testing, y métricas de latencia p95/p99 en producción. Optimiza el endpoint que el perfil señala, no el que intuyes.",
        },
        { type: "h2", text: "Lista rápida de rendimiento" },
        {
          type: "list",
          items: [
            "Ninguna llamada bloqueante (`.Result`, `.Wait()`, E/S síncrona) en el camino de una petición.",
            "`DbContext` con consultas proyectadas, `AsNoTracking` y paginación obligatoria.",
            "`HttpClient` vía `IHttpClientFactory`, con timeouts y resiliencia configurados.",
            "Caché para datos que cambian poco y se leen mucho, con invalidación explícita.",
            "Límites de tasa en endpoints costosos o sensibles, y `RequestTimeouts` para cortar peticiones colgadas.",
            "Server GC habilitado (es el valor por defecto en ASP.NET Core) y, en contenedores pequeños, considera `DOTNET_GCHeapHardLimit` o el modo DATAS de .NET 9.",
          ],
        },
      ],
      keyTakeaways: [
        "El bloqueo de hilos provoca thread pool starvation: async de punta a punta.",
        "Output caching guarda respuestas completas; HybridCache cachea datos con protección contra estampidas.",
        "Invalida la caché con etiquetas y nunca cachees respuestas de usuario sin variar por usuario.",
        "El rate limiter integrado ofrece ventana fija, deslizante, token bucket y concurrencia.",
        "Reduce el tamaño de respuesta con paginación, proyección, streaming y compresión.",
      ],
    },
    {
      slug: "aspnet-logging-observabilidad-y-health-checks",
      title: "Logging, observabilidad y health checks",
      summary:
        "Instrumenta tu API con logging estructurado, OpenTelemetry (trazas, métricas, logs) y health checks de liveness y readiness.",
      skillId: "aspnet",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Cuando tu API corre en producción en varias réplicas, no puedes poner un breakpoint. La **observabilidad** es la capacidad de entender qué está pasando a partir de las señales que emite el sistema: **logs** (eventos), **métricas** (números agregados en el tiempo) y **trazas** (el recorrido de una petición entre servicios). .NET tiene soporte de primera clase para las tres.",
        },
        { type: "h2", text: "Logging estructurado con ILogger" },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed partial class PedidoService(ILogger<PedidoService> log)
{
    public async Task ConfirmarAsync(Guid pedidoId, decimal total)
    {
        // Plantilla con marcadores: se guardan como propiedades consultables
        log.LogInformation("Pedido {PedidoId} confirmado por {Total}", pedidoId, total);

        using (log.BeginScope(new Dictionary<string, object> { ["PedidoId"] = pedidoId }))
        {
            LogPagoRechazado(log, "fondos insuficientes");
        }
    }

    // Source generator: cero asignaciones si el nivel está deshabilitado
    [LoggerMessage(Level = LogLevel.Warning, Message = "Pago rechazado: {Motivo}")]
    static partial void LogPagoRechazado(ILogger logger, string motivo);
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "No uses interpolación (`$\"Pedido {id}\"`) en los mensajes de log: pierdes la estructura (el valor ya no es una propiedad filtrable) y construyes la cadena aunque el nivel esté deshabilitado. Usa plantillas con marcadores. Y nunca registres contraseñas, tokens ni datos personales sin enmascarar.",
        },
        {
          type: "p",
          text: "Ajusta los niveles por categoría en `Logging:LogLevel`: `Information` para tu código, `Warning` para `Microsoft.AspNetCore` y `Microsoft.EntityFrameworkCore`. En producción, emite JSON (`AddJsonConsole`) o exporta por OpenTelemetry a tu backend (Grafana Loki, Elastic, Seq, Application Insights, Datadog). Serilog sigue siendo popular por su ecosistema de *sinks* y enriquecedores.",
        },
        { type: "h2", text: "OpenTelemetry: trazas y métricas" },
        {
          type: "code",
          lang: "csharp",
          code: `builder.Services.AddOpenTelemetry()
    .ConfigureResource(r => r.AddService("api-pedidos"))
    .WithTracing(t => t
        .AddAspNetCoreInstrumentation()
        .AddHttpClientInstrumentation()
        .AddSource("Tienda.Pedidos"))
    .WithMetrics(m => m
        .AddAspNetCoreInstrumentation()
        .AddRuntimeInstrumentation()
        .AddMeter("Tienda.Pedidos"))
    .UseOtlpExporter();   // lee OTEL_EXPORTER_OTLP_ENDPOINT

builder.Logging.AddOpenTelemetry(l => l.IncludeFormattedMessage = true);

// Métricas e instrumentación propias
public sealed class MetricasPedidos(IMeterFactory fabrica)
{
    private readonly Counter<long> _creados =
        fabrica.Create("Tienda.Pedidos").CreateCounter<long>("pedidos.creados");
    public void Creado(string canal) => _creados.Add(1, new KeyValuePair<string, object?>("canal", canal));
}`,
          caption: "OpenTelemetry con exportación OTLP; la propagación W3C traceparent conecta trazas entre servicios.",
        },
        {
          type: "p",
          text: "Las trazas se apoyan en `System.Diagnostics.Activity`: ASP.NET Core crea una actividad por petición, `HttpClient` propaga la cabecera `traceparent` y cada log queda asociado al `TraceId`. Así, desde un error en los logs saltas a la traza completa de la petición a través de todos los microservicios. Para desarrollo local, el **dashboard de .NET Aspire** muestra las tres señales sin configurar nada más.",
        },
        { type: "h2", text: "Health checks: liveness y readiness" },
        {
          type: "code",
          lang: "csharp",
          code: `builder.Services.AddHealthChecks()
    .AddCheck("self", () => HealthCheckResult.Healthy(), tags: ["live"])
    .AddDbContextCheck<AppDb>(tags: ["ready"])
    .AddCheck<ColaMensajesHealthCheck>("cola", tags: ["ready"]);

app.MapHealthChecks("/health/live", new() { Predicate = c => c.Tags.Contains("live") });
app.MapHealthChecks("/health/ready", new() { Predicate = c => c.Tags.Contains("ready") });`,
        },
        {
          type: "list",
          items: [
            "**Liveness**: \"¿el proceso está vivo?\". Si falla, el orquestador reinicia el contenedor. No debe depender de servicios externos, o una caída de la base de datos reiniciaría todas tus réplicas en bucle.",
            "**Readiness**: \"¿puedo recibir tráfico?\". Comprueba dependencias críticas; si falla, el balanceador deja de enviar peticiones a esa réplica sin reiniciarla.",
            "**Startup**: para apps que tardan en arrancar (precalentar cachés, migraciones), evita que liveness las mate antes de tiempo.",
            "No expongas detalles internos en la respuesta de health checks públicos; restringe esos endpoints por red o con `RequireHost`.",
          ],
        },
        {
          type: "p",
          text: "Con estas tres señales define **SLOs** (por ejemplo, 99,9 % de peticiones con éxito y p95 menor a 300 ms) y alertas sobre síntomas que afectan al usuario, no sobre cada excepción aislada. Una buena observabilidad no es tener muchos datos, sino poder responder rápido \"¿qué se rompió, a quién afecta y desde cuándo?\".",
        },
        { type: "h2", text: "Diagnóstico en caliente" },
        {
          type: "p",
          text: "Cuando las señales indican un problema que no entiendes, .NET ofrece herramientas de diagnóstico que se conectan al proceso en ejecución: `dotnet-counters` para ver en vivo peticiones por segundo, uso del pool de hilos y recolecciones del GC; `dotnet-trace` para capturar un perfil de CPU; y `dotnet-dump` para analizar un volcado de memoria ante fugas o bloqueos. En Kubernetes puedes ejecutarlas desde un contenedor auxiliar (*sidecar*) que comparta el espacio de procesos. Tenerlas preparadas antes del incidente ahorra horas cuando ocurre.",
        },
      ],
      keyTakeaways: [
        "Logs, métricas y trazas son las tres señales de la observabilidad.",
        "Usa plantillas de log con marcadores y LoggerMessage, nunca interpolación.",
        "OpenTelemetry instrumenta ASP.NET Core y HttpClient y exporta por OTLP.",
        "Liveness no debe depender de servicios externos; readiness sí comprueba dependencias.",
        "Define SLOs y alerta sobre síntomas que afectan a los usuarios.",
      ],
    },

    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "aspnet-testing-con-webapplicationfactory",
      title: "Testing de APIs con WebApplicationFactory",
      summary:
        "Escribe tests de integración para ASP.NET Core con WebApplicationFactory, reemplaza servicios, usa Testcontainers y prueba autenticación.",
      skillId: "aspnet",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Los tests unitarios verifican piezas aisladas, pero en una API muchos bugs viven en las uniones: el orden del middleware, el binding, la serialización JSON, la autorización o la configuración de EF Core. Los **tests de integración** con `WebApplicationFactory<TEntryPoint>` levantan tu aplicación real en memoria y le envían peticiones HTTP con un `HttpClient`, sin abrir puertos de red.",
        },
        { type: "h2", text: "El primer test de integración" },
        {
          type: "code",
          lang: "csharp",
          code: `// En Program.cs, para que el proyecto de tests vea la clase generada:
public partial class Program;

public class ProductosApiTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    [Fact]
    public async Task GetProducto_Inexistente_Devuelve404()
    {
        var client = factory.CreateClient();

        var respuesta = await client.GetAsync("/api/productos/999999");

        Assert.Equal(HttpStatusCode.NotFound, respuesta.StatusCode);
    }

    [Fact]
    public async Task PostProducto_Invalido_DevuelveProblemDetails()
    {
        var client = factory.CreateClient();

        var r = await client.PostAsJsonAsync("/api/productos", new { Nombre = "", Precio = -1 });

        Assert.Equal(HttpStatusCode.BadRequest, r.StatusCode);
        var problema = await r.Content.ReadFromJsonAsync<HttpValidationProblemDetails>();
        Assert.Contains("Nombre", problema!.Errors.Keys);
    }
}`,
          caption: "El paquete Microsoft.AspNetCore.Mvc.Testing aporta WebApplicationFactory.",
        },
        {
          type: "p",
          text: "La factoría ejecuta tu `Program.cs` completo con el servidor `TestServer`: mismo pipeline, mismos servicios, misma configuración, pero con el entorno `Development` por defecto (puedes cambiarlo con `UseEnvironment`). Como `IClassFixture` comparte la instancia entre los tests de la clase, el arranque se paga una sola vez.",
        },
        { type: "h2", text: "Personalizar la aplicación bajo prueba" },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed class ApiFactory : WebApplicationFactory<Program>, IAsyncLifetime
{
    private readonly PostgreSqlContainer _db = new PostgreSqlBuilder()
        .WithImage("postgres:17-alpine").Build();

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.ConfigureTestServices(services =>
        {
            services.RemoveAll<DbContextOptions<AppDb>>();
            services.AddDbContext<AppDb>(o => o.UseNpgsql(_db.GetConnectionString()));

            services.RemoveAll<IPagosClient>();
            services.AddSingleton<IPagosClient, PagosClientFalso>();

            services.AddSingleton<TimeProvider>(new FakeTimeProvider(
                new DateTimeOffset(2026, 1, 15, 12, 0, 0, TimeSpan.Zero)));
        });
    }

    public async Task InitializeAsync()
    {
        await _db.StartAsync();
        using var scope = Services.CreateScope();
        await scope.ServiceProvider.GetRequiredService<AppDb>().Database.MigrateAsync();
    }

    public new async Task DisposeAsync() => await _db.DisposeAsync();
}`,
          caption: "Base de datos real con Testcontainers y dependencias externas reemplazadas por dobles.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prefiere una base de datos real en contenedor al proveedor `InMemory` de EF Core: este no aplica restricciones, no entiende SQL y no reproduce transacciones, así que tus tests pueden pasar con código que fallará en producción. Para limpiar datos entre tests, herramientas como Respawn vacían las tablas en milisegundos.",
        },
        { type: "h2", text: "Probar autenticación y autorización" },
        {
          type: "p",
          text: "Para probar endpoints protegidos tienes dos estrategias. La primera es registrar un `AuthenticationHandler` de prueba que construye un `ClaimsPrincipal` a partir de cabeceras del test (por ejemplo, `X-Test-Roles: admin`), y hacerlo el esquema por defecto en `ConfigureTestServices`. La segunda es generar JWT reales firmados con una clave de prueba y configurar el `JwtBearerOptions` para aceptarla. Lo importante es cubrir los tres casos de cada endpoint sensible: **sin token (401)**, **con token sin permiso (403)** y **con permiso (2xx)**.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `[Theory]
[InlineData(null, HttpStatusCode.Unauthorized)]
[InlineData("cliente", HttpStatusCode.Forbidden)]
[InlineData("admin", HttpStatusCode.NoContent)]
public async Task BorrarPedido_RespetaPolitica(string? rol, HttpStatusCode esperado)
{
    var client = factory.CreateClient();
    if (rol is not null) client.DefaultRequestHeaders.Add("X-Test-Roles", rol);

    var r = await client.DeleteAsync($"/api/pedidos/{PedidoSembrado.Id}");

    Assert.Equal(esperado, r.StatusCode);
}`,
        },
        { type: "h2", text: "Qué probar en cada capa" },
        {
          type: "list",
          items: [
            "**Unitarios**: reglas de dominio, validadores, handlers de autorización, middleware propio con un `DefaultHttpContext`.",
            "**Integración**: contratos HTTP (códigos, cabeceras, forma del JSON), autorización por endpoint, consultas EF Core contra la base real.",
            "**Contrato**: si otros equipos consumen tu API, compara el documento OpenAPI generado con el publicado para detectar cambios incompatibles.",
            "**Carga y humo**: después del despliegue, un test rápido contra `/health/ready` y un par de endpoints clave.",
          ],
        },
        { type: "h2", text: "Errores frecuentes" },
        {
          type: "list",
          items: [
            "Olvidar `public partial class Program;` cuando usas top-level statements: la clase generada es interna y el proyecto de tests no la ve.",
            "Compartir datos entre tests que corren en paralelo: cada test debe crear sus propios datos o limpiar la base antes de empezar.",
            "Verificar solo el código de estado: comprueba también el cuerpo, las cabeceras relevantes (`Location`, `Cache-Control`) y el estado final de la base de datos.",
            "Depender del reloj real o de servicios externos reales: reemplázalos con `FakeTimeProvider` y dobles en `ConfigureTestServices`.",
          ],
        },
        {
          type: "p",
          text: "Ejecuta esta suite en cada pull request. Con Testcontainers, el agente de CI necesita Docker disponible; GitHub Actions y Azure Pipelines lo ofrecen en sus runners Linux sin configuración adicional.",
        },
      ],
      keyTakeaways: [
        "WebApplicationFactory levanta la app real en memoria y la prueba con HttpClient.",
        "ConfigureTestServices reemplaza dependencias externas por dobles controlados.",
        "Usa una base de datos real con Testcontainers en lugar del proveedor InMemory.",
        "Prueba cada endpoint protegido sin token (401), sin permiso (403) y con permiso.",
        "Combina tests unitarios, de integración, de contrato y de humo tras desplegar.",
      ],
    },
    {
      slug: "aspnet-seguridad-y-despliegue",
      title: "Seguridad web y despliegue de ASP.NET Core",
      summary:
        "Asegura y despliega tu API: HTTPS y HSTS, CORS, antiforgery, cabeceras de seguridad, Data Protection, contenedores y publicación.",
      skillId: "aspnet",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Llevar una app ASP.NET Core a producción implica dos frentes: configurar las **protecciones web** que el framework ofrece (y que no siempre vienen activas) y **desplegar** de forma reproducible, con secretos gestionados y el proceso preparado para un orquestador. Esta lección reúne la lista de comprobación que usan los equipos profesionales.",
        },
        { type: "h2", text: "HTTPS y HSTS" },
        {
          type: "p",
          text: "`UseHttpsRedirection` redirige las peticiones HTTP a HTTPS, y `UseHsts` envía la cabecera `Strict-Transport-Security`, que indica al navegador que use solo HTTPS con tu dominio durante un tiempo. HSTS se activa solo fuera de desarrollo porque el navegador lo recuerda: un error de configuración puede dejar inaccesible un dominio. Para APIs consumidas solo por clientes no navegador, lo más seguro es no escuchar en HTTP en absoluto. Si TLS termina en un proxy, configura `ForwardedHeaders` para que la app sepa que la petición original era HTTPS.",
        },
        { type: "h2", text: "CORS bien configurado" },
        {
          type: "code",
          lang: "csharp",
          code: `builder.Services.AddCors(o => o.AddPolicy("Frontend", p => p
    .WithOrigins("https://app.mitienda.com", "https://admin.mitienda.com")
    .WithMethods("GET", "POST", "PUT", "DELETE")
    .WithHeaders("Content-Type", "Authorization")
    .AllowCredentials()
    .SetPreflightMaxAge(TimeSpan.FromHours(1))));

app.UseCors("Frontend");   // después de UseRouting, antes de UseAuthorization`,
        },
        {
          type: "p",
          text: "CORS **no es una medida de seguridad del servidor**: es una relajación controlada de la política del mismo origen del navegador. No impide que `curl` u otro servidor llamen a tu API; solo decide qué páginas web pueden leer las respuestas desde JavaScript. Por eso nunca debe sustituir a la autenticación.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`AllowAnyOrigin()` junto con `AllowCredentials()` está prohibido por la especificación y ASP.NET Core lo rechaza. El truco de reflejar cualquier origen con `SetIsOriginAllowed(_ => true)` y credenciales es aún peor: permite que cualquier sitio haga peticiones autenticadas con las cookies de tus usuarios. Lista los orígenes exactos.",
        },
        { type: "h2", text: "Antiforgery y cookies" },
        {
          type: "p",
          text: "Si tu app usa **cookies** de autenticación, es vulnerable a **CSRF**: otro sitio puede provocar que el navegador envíe una petición con la cookie de tu usuario. Mitígalo con cookies `SameSite=Lax` o `Strict`, `Secure` y `HttpOnly`, y con tokens antiforgery: `builder.Services.AddAntiforgery()` y `app.UseAntiforgery()`. En .NET 8+, los endpoints Minimal que reciben formularios (`[FromForm]`) validan el token automáticamente. Las APIs que solo aceptan JWT en la cabecera `Authorization` no son vulnerables a CSRF, porque el navegador no añade esa cabecera por su cuenta.",
        },
        { type: "h2", text: "Otras protecciones" },
        {
          type: "list",
          items: [
            "**Cabeceras**: `X-Content-Type-Options: nosniff`, `Content-Security-Policy` en apps que sirven HTML, `Referrer-Policy`; elimina `Server` con `AddServerHeader = false` en Kestrel.",
            "**Data Protection**: cifra cookies y tokens antiforgery. Con varias réplicas, persiste el anillo de claves en un almacenamiento compartido (Blob Storage, Redis) protegido con Key Vault, o cada réplica rechazará las cookies de las otras.",
            "**Errores**: `UseExceptionHandler` con ProblemDetails; nunca `UseDeveloperExceptionPage` en producción.",
            "**Límites**: tamaño de cuerpo, timeouts de petición (`AddRequestTimeouts`) y rate limiting en endpoints sensibles como login.",
            "**Dependencias**: `dotnet list package --vulnerable` en el pipeline y actualizaciones mensuales del runtime.",
          ],
        },
        { type: "h2", text: "Publicar y desplegar" },
        {
          type: "code",
          lang: "dockerfile",
          code: `FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY *.csproj ./
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:9.0-noble-chiseled
WORKDIR /app
COPY --from=build /app .
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
USER $APP_UID
ENTRYPOINT ["dotnet", "Tienda.Api.dll"]`,
          caption: "Build multi-etapa e imagen chiseled: sin shell, sin gestor de paquetes y usuario no root.",
        },
        {
          type: "p",
          text: "Desde .NET 8 las imágenes oficiales escuchan en el puerto **8080** y definen un usuario sin privilegios (`APP_UID`). También puedes generar la imagen sin Dockerfile con `dotnet publish /t:PublishContainer`. Las opciones de destino habituales son Azure App Service o Container Apps, AWS ECS o App Runner, Google Cloud Run y Kubernetes. En todas, la configuración entra por variables de entorno (`ConnectionStrings__Principal`), los secretos por un vault y el tráfico solo llega cuando el endpoint de readiness responde.",
        },
        {
          type: "list",
          items: [
            "Fija `ASPNETCORE_ENVIRONMENT=Production` y verifica que no se carguen user-secrets ni páginas de desarrollo.",
            "Aplica migraciones como paso previo del pipeline, no dentro de la app.",
            "Configura el apagado ordenado: el host espera a que terminen las peticiones en curso (`HostOptions.ShutdownTimeout`) al recibir SIGTERM.",
            "Despliega con estrategias *rolling* o *blue-green* y ten un rollback probado.",
          ],
        },
      ],
      keyTakeaways: [
        "HTTPS con redirección y HSTS fuera de desarrollo; ForwardedHeaders detrás de un proxy.",
        "CORS no protege el servidor: lista orígenes exactos y nunca reflejes cualquier origen con credenciales.",
        "Las cookies requieren SameSite, Secure, HttpOnly y antiforgery contra CSRF.",
        "Persiste las claves de Data Protection cuando hay varias réplicas.",
        "Despliega con imágenes multi-etapa no root, configuración por entorno y health checks.",
      ],
    },
  ],
};

export default track;
