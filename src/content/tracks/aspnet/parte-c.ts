import type { Lesson } from "../../types";

/** ASP.NET Core: Usuarios y permisos y En producción (lecciones 17–24). Ver docs/curriculum/aspnet.md */
const lessons: Lesson[] = [
  {
    slug: "aspnet-autenticacion-jwt",
    title: "Autenticación con JWT",
    summary: "Configura tu API para aceptar tokens JWT de un proveedor de identidad, entiende qué se valida y lee quién hace cada petición.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 9,
    module: "Usuarios y permisos",
    objective: "configurar tu API para aceptar tokens JWT de un proveedor de identidad y leer quién hace cada petición.",
    blocks: [
      {
        type: "p",
        text: "Hoy cualquiera que conozca la dirección de tu API puede pedir `/mis-pedidos`… pero «mis» de quién. La API no sabe quién llama. La app móvil necesita una forma de demostrar, en cada petición, que el usuario inició sesión, sin mandar su contraseña cada vez.",
      },
      {
        type: "term",
        term: "Token",
        definition: "un texto que el usuario recibe al iniciar sesión y envía en cada petición para demostrar quién es, como una credencial temporal.",
      },
      {
        type: "term",
        term: "JWT (JSON Web Token)",
        definition: "un formato de token con tres partes separadas por puntos: una cabecera, los datos del usuario y una firma digital que prueba que nadie los alteró.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un JWT es como la pulsera de un hotel con todo incluido. Te la pone la recepción al llegar (el proveedor de identidad), dice tu número de habitación y hasta cuándo vale. En el bar no te piden documento: miran la pulsera y que sea auténtica. Ojo: cualquiera puede leer lo que dice la pulsera.",
      },
      { type: "h2", text: "Quién emite y quién valida" },
      {
        type: "term",
        term: "Proveedor de identidad",
        definition: "un servicio especializado que maneja el inicio de sesión y emite los tokens, como Microsoft Entra ID, Auth0, Keycloak o Duende IdentityServer.",
      },
      {
        type: "diagram",
        caption: "Tu API nunca ve la contraseña: solo valida el token que emitió el proveedor.",
        layout: "flow",
        nodes: [
          { label: "Usuario inicia sesión", sub: "en el proveedor de identidad" },
          { label: "Proveedor emite JWT", sub: "firmado con su clave privada" },
          { label: "App envía el token", sub: "Authorization: Bearer …" },
          { label: "Tu API valida", sub: "firma, emisor, audiencia, vencimiento", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Escribir tu propio sistema de login y emisión de tokens es posible (ASP.NET Core Identity lo ofrece), pero implica guardar contraseñas, recuperar cuentas y mucho más. La recomendación habitual es delegarlo a un proveedor especializado. Tu API solo hace una cosa: **validar** cada token que llega.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(o =>
    {
        o.Authority = "https://login.mitienda.com/";   // quién emite los tokens
        o.Audience = "api-tienda";                      // para quién son
        o.MapInboundClaims = false;                     // conserva nombres como "sub"
    });
builder.Services.AddAuthorization();

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();`,
        caption: "Paquete Microsoft.AspNetCore.Authentication.JwtBearer. Con `Authority`, la API descarga sola las claves públicas del proveedor.",
      },
      {
        type: "list",
        items: [
          "**Firma:** el token fue firmado por el proveedor y nadie lo modificó.",
          "**Emisor (`iss`):** lo emitió quien dice `Authority`, no otro servidor.",
          "**Audiencia (`aud`):** es un token para tu API, no para otra.",
          "**Vencimiento (`exp`):** todavía no expiró.",
        ],
      },
      {
        type: "check",
        question: "Un usuario manda un token que venció hace una hora. ¿Qué responde tu API en un endpoint protegido?",
        options: [
          "200, porque la firma sigue siendo válida y el vencimiento es solo una sugerencia para que el cliente renueve.",
          "401 No autorizado: el token no pasa la validación de vencimiento, así que la API no sabe quién es.",
          "403 Prohibido: la API sabe quién es, pero su token ya no le da permiso para entrar.",
        ],
        answer: 1,
        explanation: "Un token vencido es como no tener token: falla la autenticación y la respuesta es 401. La app debe pedir uno nuevo. El 403 es para cuando sí sabe quién eres pero no tienes permiso.",
      },
      { type: "h2", text: "Saber quién llama" },
      {
        type: "term",
        term: "Claim",
        definition: "un dato sobre el usuario que viaja dentro del token, como su identificador (`sub`), su email o sus roles.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `app.MapGet("/mis-pedidos", async (ClaimsPrincipal user, AppDb db, CancellationToken ct) =>
{
    var clienteId = user.FindFirstValue("sub");          // sale del token ya validado
    var pedidos = await db.Pedidos
        .Where(p => p.ClienteExternoId == clienteId)
        .Select(p => new PedidoDto(p.Id, p.Total))
        .ToListAsync(ct);
    return Results.Ok(pedidos);
}).RequireAuthorization();                               // sin token válido: 401`,
      },
      {
        type: "p",
        text: "`ClaimsPrincipal` es el usuario de la petición, armado a partir del token. El identificador sale de ahí, nunca de un parámetro que manda el cliente. Si el endpoint aceptara `?clienteId=7`, cualquiera podría cambiar el número y ver pedidos ajenos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un JWT está **firmado, no cifrado**: cualquiera que lo tenga puede leer su contenido decodificándolo. Nunca pongas datos sensibles en los claims. Y nunca desactives la validación de la firma: sería aceptar tokens fabricados por cualquiera.",
      },
      {
        type: "try",
        prompt: "Busca en internet un decodificador de JWT y pega un token de ejemplo de su página. ¿Qué datos ves sin necesitar ninguna clave?",
        answer: "Ves la cabecera (algoritmo de firma) y los claims: `sub`, `name`, `iat` (cuándo se emitió) y a veces `exp`. Todo eso se lee sin clave. La clave solo hace falta para **crear** una firma válida, no para leer. Nunca pegues ahí un token real de producción.",
      },
      {
        type: "check",
        question: "Un compañero propone guardar el número de tarjeta del cliente dentro del JWT para no consultarlo en la base. ¿Qué le respondes?",
        options: [
          "Buena idea: el token está firmado, así que nadie más que tu API puede leer lo que lleva adentro.",
          "No: el contenido del JWT lo puede leer cualquiera que tenga el token. La firma impide modificarlo, no leerlo.",
          "Solo si el token dura menos de una hora, porque después el cifrado se puede romper.",
        ],
        answer: 1,
        explanation: "Firmar garantiza que nadie cambió el contenido, pero no lo oculta. Los datos sensibles se quedan en el servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora sabes quién llama. Falta decidir qué puede hacer: un cliente puede ver sus pedidos, pero no borrar productos, y nunca ver los pedidos de otro. Eso es la autorización.",
      },
    ],
    keyTakeaways: [
      "Un JWT demuestra quién es el usuario; tu API valida firma, emisor, audiencia y vencimiento.",
      "Lo habitual es que un proveedor de identidad emita los tokens y tu API solo los valide.",
      "El identificador del usuario sale del token (`sub`), nunca de un parámetro del cliente.",
      "Un JWT está firmado, no cifrado: no pongas datos sensibles en sus claims.",
    ],
  },
  {
    slug: "aspnet-autorizacion-politicas-y-recursos",
    title: "Autorización: políticas y dueños de datos",
    summary: "Define políticas de autorización, protege todos los endpoints por defecto y evita que un usuario lea o cambie los datos de otro (IDOR).",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 9,
    module: "Usuarios y permisos",
    objective: "definir políticas de autorización, proteger todos los endpoints por defecto y evitar que un usuario lea los datos de otro (IDOR).",
    blocks: [
      {
        type: "p",
        text: "Una usuaria de tu tienda abre su pedido en `/pedidos/1520`. Por curiosidad cambia el número a `/pedidos/1521` y ve el pedido de otra persona: nombre, dirección y teléfono. Tenía un token válido, así que la autenticación funcionó. Lo que faltó fue preguntar: ¿este pedido es suyo?",
      },
      {
        type: "term",
        term: "Política de autorización",
        definition: "una regla con nombre, como «SoloAdmin» o «PuedeEscribirPedidos», que dice qué necesita el usuario para usar un endpoint.",
      },
      {
        type: "term",
        term: "IDOR",
        definition: "una vulnerabilidad en la que cambiar un identificador en la petición (como el número de pedido) da acceso a datos de otro usuario. Es de las más comunes en APIs.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En un edificio con tarjetas de acceso, la tarjeta prueba quién eres (autenticación). La política es la lista de pisos a los que puedes ir. Pero aunque puedas entrar al piso 5, eso no te da derecho a abrir cualquier oficina: solo la tuya. Esa última comprobación es la autorización por recurso.",
      },
      { type: "h2", text: "Políticas con nombre" },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddAuthorizationBuilder()
    .AddPolicy("SoloAdmin", p => p.RequireRole("admin"))
    .AddPolicy("PuedeEscribirPedidos", p => p.RequireClaim("scope", "pedidos.write"))
    .SetFallbackPolicy(new AuthorizationPolicyBuilder()
        .RequireAuthenticatedUser().Build());        // todo protegido por defecto

app.MapDelete("/productos/{id:int}", BorrarProducto).RequireAuthorization("SoloAdmin");
app.MapPost("/pedidos", CrearPedido).RequireAuthorization("PuedeEscribirPedidos");
app.MapGet("/catalogo", ListarCatalogo).AllowAnonymous();   // público a propósito`,
        caption: "Las reglas viven en un solo lugar; cada endpoint solo dice qué política necesita.",
      },
      {
        type: "p",
        text: "La **política de respaldo** (`SetFallbackPolicy`) se aplica a todo endpoint que no diga nada. Así, si alguien agrega un endpoint nuevo y se olvida de protegerlo, nace protegido igual. Los públicos se marcan a propósito con `AllowAnonymous`. Es mucho más seguro que acordarse de proteger cada uno.",
      },
      {
        type: "check",
        question: "Con la política de respaldo del ejemplo, un compañero agrega `app.MapGet(\"/reportes\", ...)` sin nada más. ¿Quién puede usarlo?",
        options: [
          "Cualquiera, porque no tiene `RequireAuthorization` y los endpoints son públicos si no se indica nada.",
          "Solo usuarios autenticados, porque se le aplica la política de respaldo.",
          "Solo administradores.",
        ],
        answer: 1,
        explanation: "La política de respaldo cubre los endpoints que no declaran ninguna. Exige un usuario autenticado, no un rol. Si el reporte es solo para administradores, hay que pedir `SoloAdmin` explícitamente.",
      },
      {
        type: "compare",
        caption: "401 o 403",
        columns: ["Significa", "Ejemplo"],
        rows: [
          { label: "401 No autorizado", values: ["No sé quién eres", "Sin token, token vencido o con firma inválida"] },
          { label: "403 Prohibido", values: ["Sé quién eres, pero no puedes", "Un cliente intenta borrar un producto"] },
        ],
      },
      { type: "h2", text: "¿Este dato es tuyo?" },
      {
        type: "p",
        text: "«Solo el dueño puede ver su pedido» no se puede resolver con una política sobre el endpoint, porque el pedido todavía no se cargó. La comprobación va **después** de cargar el recurso. La forma más simple es filtrar por el usuario en la consulta, como hiciste en `/mis-pedidos`. Cuando la regla es más compleja, ASP.NET Core ofrece handlers por recurso:",
      },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed record EsDuenoRequirement : IAuthorizationRequirement;

public sealed class EsDuenoHandler : AuthorizationHandler<EsDuenoRequirement, Pedido>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext ctx, EsDuenoRequirement req, Pedido pedido)
    {
        if (pedido.ClienteExternoId == ctx.User.FindFirstValue("sub")) ctx.Succeed(req);
        return Task.CompletedTask;
    }
}
// Registro: .AddPolicy("EsDueno", p => p.AddRequirements(new EsDuenoRequirement()))
// y builder.Services.AddSingleton<IAuthorizationHandler, EsDuenoHandler>();`,
      },
      {
        type: "code",
        lang: "csharp",
        code: `app.MapGet("/pedidos/{id:int}", async (int id, ClaimsPrincipal user, AppDb db,
    IAuthorizationService auth, CancellationToken ct) =>
{
    var pedido = await db.Pedidos.FindAsync([id], ct);
    if (pedido is null) return Results.NotFound();
    var permiso = await auth.AuthorizeAsync(user, pedido, "EsDueno");
    return permiso.Succeeded ? Results.Ok(PedidoDto.De(pedido)) : Results.NotFound();
});`,
        caption: "Si no es el dueño, responde 404: así ni siquiera revela que ese pedido existe.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usar números consecutivos como id no es el problema de fondo: un id difícil de adivinar (como un GUID) ayuda, pero no reemplaza la comprobación. Si un endpoint recibe un id, **siempre** revisa que el usuario tenga derecho a ese recurso.",
      },
      {
        type: "try",
        prompt: "Revisa estos endpoints de una app de turnos médicos y marca cuáles necesitan comprobación de dueño: `GET /especialidades`, `GET /turnos/{id}`, `DELETE /turnos/{id}`, `GET /medicos/{id}/horarios`.",
        answer: "`GET /turnos/{id}` y `DELETE /turnos/{id}`: un paciente solo debe ver y cancelar sus propios turnos. `GET /especialidades` y los horarios de un médico son información pública de la clínica, así que no dependen del dueño (aunque podrían exigir estar autenticado).",
      },
      {
        type: "check",
        question: "Un endpoint `PUT /usuarios/{id}/email` exige `RequireAuthorization()` y nada más. ¿Qué riesgo tiene?",
        options: [
          "Ninguno: solo usuarios con token pueden usarlo, y cada token ya identifica a su dueño.",
          "Cualquier usuario autenticado puede cambiar el email de otro cambiando el `id` en la ruta.",
          "Que los administradores no puedan usarlo, porque `RequireAuthorization()` excluye otros roles.",
        ],
        answer: 1,
        explanation: "Estar autenticado no dice nada sobre el recurso. Hay que comprobar que `id` sea el del propio usuario (o que sea admin). Cambiar el email de otro permite robarle la cuenta con «olvidé mi contraseña».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya es funcional y segura en lo básico. El último módulo es sobre trabajar en producción: que aguante carga, que sepas qué pasa adentro, que tenga tests y que se despliegue bien. Empiezas por el error de rendimiento más común en .NET.",
      },
    ],
    keyTakeaways: [
      "Las políticas con nombre concentran las reglas; los endpoints solo dicen cuál necesitan.",
      "Una política de respaldo protege por defecto todo endpoint nuevo; lo público se marca con `AllowAnonymous`.",
      "401 es «no sé quién eres»; 403 es «sé quién eres, pero no puedes».",
      "Si un endpoint recibe un id, comprueba siempre que el usuario tenga derecho a ese recurso (evita IDOR).",
    ],
  },
  {
    slug: "aspnet-async-y-httpclient",
    title: "Rendimiento: async de punta a punta y HttpClient",
    summary: "Evita que tu API se trabe bajo carga por bloquear hilos y llama a otras APIs con IHttpClientFactory, timeouts y reintentos.",
    skillId: "aspnet",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "evitar que tu API se trabe bajo carga por bloquear hilos, y llamar a otras APIs con `IHttpClientFactory`, timeouts y reintentos.",
    blocks: [
      {
        type: "p",
        text: "Es el día de ofertas. La API de tu tienda empieza a tardar diez segundos en cada respuesta, aunque el servidor tiene la CPU casi sin usar. Reinicias y vuelve a pasar. El culpable es una línea en el endpoint de pagos: `.Result`, que espera la respuesta del banco bloqueando un hilo.",
      },
      {
        type: "term",
        term: "Pool de hilos",
        definition: "el grupo de hilos (trabajadores) que .NET usa para atender peticiones. Es limitado y crece despacio: si todos están ocupados esperando, las peticiones nuevas hacen fila.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante con pocos mozos. Un mozo «async» toma el pedido, lo deja en la cocina y atiende otras mesas mientras se cocina. Un mozo «bloqueante» se queda parado en la cocina mirando la olla. Con muchos así, el salón se llena de clientes esperando y la cocina está medio vacía.",
      },
      { type: "h2", text: "Nunca bloquees esperando" },
      {
        type: "code",
        lang: "csharp",
        code: `// ❌ Bloquea un hilo mientras espera al banco
app.MapPost("/pagar", (Cobro c, PagosClient pagos) => pagos.CobrarAsync(c).Result);

// ✅ El hilo queda libre mientras llega la respuesta
app.MapPost("/pagar2", async (Cobro c, PagosClient pagos, CancellationToken ct) =>
    await pagos.CobrarAsync(c, ct));`,
        caption: "Lo mismo vale para `.Wait()`, `Thread.Sleep` y las versiones no `Async` de lectura de archivos y red.",
      },
      {
        type: "p",
        text: "Con `await`, mientras el banco responde, el hilo vuelve al pool y atiende otra petición. Con `.Result`, el hilo se queda esperando. Con pocas peticiones no se nota; bajo carga, todos los hilos terminan esperando y la API se traba. Por eso la regla es **async de punta a punta**: desde el endpoint hasta la base de datos.",
      },
      {
        type: "p",
        text: "El `CancellationToken` del endpoint se cancela si el cliente cierra la app o se corta la conexión. Pasarlo hasta las consultas y las llamadas HTTP evita seguir trabajando para alguien que ya se fue.",
      },
      {
        type: "check",
        question: "Bajo carga, tu API responde lento pero la CPU está al 15 %. En el código ves varios `.Result` y `.Wait()`. ¿Qué está pasando, probablemente?",
        options: [
          "Al servidor le falta CPU, aunque el monitor diga 15 %, porque los hilos compiten entre sí.",
          "Los hilos están bloqueados esperando, el pool se agota y las peticiones hacen fila.",
          "La base de datos está caída y cada consulta espera hasta que se agota el timeout.",
        ],
        answer: 1,
        explanation: "CPU baja con latencia alta es el síntoma típico del agotamiento del pool de hilos. Los hilos no trabajan: esperan. Cambiar a `await` los libera.",
      },
      { type: "h2", text: "Llamar a otras APIs bien" },
      {
        type: "term",
        term: "IHttpClientFactory",
        definition: "el servicio de .NET que crea y administra los `HttpClient`, reutilizando conexiones de forma segura para que no tengas que manejarlas a mano.",
      },
      {
        type: "p",
        text: "Crear un `new HttpClient()` en cada petición parece inocente, pero bajo carga deja conexiones abiertas hasta agotar los puertos del servidor. Y uno estático para siempre no se entera si cambia la dirección IP del servicio. `IHttpClientFactory` resuelve los dos problemas, y además se configura en un solo lugar.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddHttpClient<PagosClient>(c =>
    {
        c.BaseAddress = new Uri("https://api.pagos.com/");
    })
    .AddStandardResilienceHandler();   // reintentos, timeouts y circuit breaker

// PagosClient recibe un HttpClient ya configurado en su constructor
public sealed class PagosClient(HttpClient http)
{
    public async Task<bool> CobrarAsync(Cobro c, CancellationToken ct = default) =>
        (await http.PostAsJsonAsync("cobros", c, ct)).IsSuccessStatusCode;
}`,
        caption: "`AddStandardResilienceHandler` viene del paquete Microsoft.Extensions.Http.Resilience.",
      },
      {
        type: "term",
        term: "Resiliencia",
        definition: "la capacidad de seguir funcionando cuando otro servicio falla o tarda: reintentar con espera, cortar a tiempo y dejar de insistir si el otro está caído.",
      },
      {
        type: "list",
        items: [
          "**Timeout:** si el banco no responde en unos segundos, corta en vez de esperar para siempre.",
          "**Reintentos con espera creciente:** un fallo pasajero se resuelve solo al segundo intento.",
          "**Circuit breaker:** si el servicio falla mucho, deja de llamarlo un rato para no empeorar las cosas.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con reintentar operaciones que no son seguras de repetir, como un cobro. Si el primer intento sí llegó al banco pero la respuesta se perdió, el reintento podría cobrar dos veces. Para eso los proveedores de pagos aceptan una **clave de idempotencia** que identifica el cobro.",
      },
      {
        type: "try",
        prompt: "Busca en tu proyecto (o imagina uno) dónde se crea un `HttpClient`. ¿Se crea con `new` en cada uso? ¿Cómo lo cambiarías?",
        answer: "Si aparece `using var http = new HttpClient();` dentro de un método que se llama en cada petición, conviene registrar un cliente tipado con `builder.Services.AddHttpClient<MiCliente>(...)`, recibir `HttpClient` en el constructor de `MiCliente` y agregar `AddStandardResilienceHandler()` para timeouts y reintentos.",
      },
      {
        type: "check",
        question: "Tu API llama a un servicio de envíos que a veces tarda 60 segundos en responder. Sin timeout, ¿qué riesgo hay?",
        options: [
          "Ninguno: tarde o temprano responde, y mientras tanto el resto de las peticiones sigue igual de rápido.",
          "Las peticiones de tu API se acumulan esperando y terminan lentas o caídas, aunque la falla sea del otro servicio.",
          "Solo que los logs crecen más, porque cada espera larga deja varias líneas de advertencia registradas.",
        ],
        answer: 1,
        explanation: "Un servicio lento contagia a quien lo llama. Un timeout corto corta la espera, y tu API puede responder un error claro o un valor por defecto en vez de colgarse.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya no desperdicias hilos ni conexiones. El siguiente paso para aguantar carga es no hacer el mismo trabajo dos veces (caché) y no dejar que un solo cliente consuma toda la API (límites de tasa).",
      },
    ],
    keyTakeaways: [
      "Bloquear con `.Result` o `.Wait()` agota el pool de hilos: usa `async` y `await` de punta a punta.",
      "CPU baja con respuestas lentas suele ser síntoma de hilos bloqueados.",
      "Crea los `HttpClient` con `IHttpClientFactory`, nunca con `new` en cada petición.",
      "Configura timeouts y reintentos, y no reintentes operaciones que no son seguras de repetir.",
    ],
  },
  {
    slug: "aspnet-cache-y-rate-limiting",
    title: "Caché y límites de tasa",
    summary: "Cachea respuestas y datos sin mezclar usuarios, invalida la caché cuando cambian los datos y limita cuántas peticiones acepta un endpoint.",
    skillId: "aspnet",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "cachear respuestas y datos sin mezclar usuarios, invalidar la caché y limitar cuántas peticiones acepta un endpoint.",
    blocks: [
      {
        type: "p",
        text: "El catálogo de tu tienda cambia dos veces por día, pero se consulta diez mil veces por hora, y cada consulta va a la base de datos. Al mismo tiempo, alguien prueba contraseñas en `/login` a razón de cien por segundo. Son dos problemas distintos con la misma raíz: tu API hace trabajo que no debería hacer.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "una copia guardada de un resultado para no recalcularlo cada vez. Es rápida, pero puede quedar desactualizada si los datos originales cambian.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La caché es el pizarrón del menú del día en un bar: el mozo no va a la cocina a preguntar cada vez qué hay, lo lee del pizarrón. Funciona mientras alguien lo actualice cuando se acaba un plato. Un pizarrón viejo es peor que no tener pizarrón.",
      },
      { type: "h2", text: "Cachear respuestas y datos" },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddOutputCache(o => o.AddPolicy("Catalogo", p => p
    .Expire(TimeSpan.FromMinutes(5)).SetVaryByQuery("pagina").Tag("catalogo")));

app.UseOutputCache();
app.MapGet("/catalogo", ListarCatalogo).CacheOutput("Catalogo");

app.MapPut("/productos/{id:int}", async (int id, CrearProducto datos,
    IOutputCacheStore cache, CancellationToken ct) =>
{
    // ... guardar el cambio en la base
    await cache.EvictByTagAsync("catalogo", ct);   // invalida las respuestas guardadas
    return Results.NoContent();
});`,
        caption: "La caché de salida guarda la respuesta HTTP completa y se borra por etiqueta cuando el catálogo cambia.",
      },
      {
        type: "term",
        term: "Invalidar la caché",
        definition: "borrar una copia guardada a propósito cuando los datos cambian, para que la próxima petición calcule el resultado nuevo.",
      },
      {
        type: "p",
        text: "La **caché de salida** guarda respuestas completas. Por defecto solo cachea peticiones `GET` exitosas de usuarios **no** autenticados, y eso es a propósito. Para cachear **datos** en vez de respuestas (por ejemplo, una cotización del dólar que usan varios endpoints), .NET ofrece `HybridCache`.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddHybridCache();   // paquete Microsoft.Extensions.Caching.Hybrid

public sealed class CotizacionService(HybridCache cache, IBancoClient banco)
{
    public ValueTask<decimal> ObtenerAsync(string moneda, CancellationToken ct) =>
        cache.GetOrCreateAsync($"cotizacion:{moneda}",
            async token => await banco.CotizacionAsync(moneda, token),
            new HybridCacheEntryOptions { Expiration = TimeSpan.FromMinutes(10) },
            cancellationToken: ct);
}`,
      },
      {
        type: "p",
        text: "`HybridCache` guarda en memoria y, si lo configuras, también en una caché compartida como Redis, para que varias copias de tu API vean lo mismo. Además, si cien peticiones piden la misma clave a la vez y no está en caché, solo una llama al banco y las otras esperan ese resultado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca cachees una respuesta que depende del usuario sin separar por usuario. Si cacheas `/mis-pedidos` igual para todos, el segundo cliente vería los pedidos del primero. Por eso la caché de salida excluye a los usuarios autenticados por defecto.",
      },
      {
        type: "check",
        question: "Activaste la caché de salida en `/catalogo` por 5 minutos. Un administrador cambia un precio. ¿Qué ven los clientes si no invalidas?",
        options: [
          "El precio nuevo de inmediato, porque la caché se borra sola cuando cambia la base.",
          "El precio viejo hasta que la copia guardada expire, como mucho 5 minutos.",
          "Un error, porque la caché detecta el cambio.",
        ],
        answer: 1,
        explanation: "La caché no sabe que la base cambió. Sin `EvictByTagAsync`, sirve la copia vieja hasta que expire. Por eso invalidar al escribir es parte de usar caché.",
      },
      { type: "h2", text: "Limitar la tasa de peticiones" },
      {
        type: "term",
        term: "Rate limiting",
        definition: "limitar cuántas peticiones acepta la API de un mismo cliente en un período. Las que se pasan reciben 429 «demasiadas peticiones».",
      },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    o.AddPolicy("login", ctx => RateLimitPartition.GetFixedWindowLimiter(
        ctx.Connection.RemoteIpAddress?.ToString() ?? "desconocida",   // una cuota por IP
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 5, Window = TimeSpan.FromMinutes(1) }));
});

app.UseRateLimiter();
app.MapPost("/login", Login).RequireRateLimiting("login");   // 5 intentos por minuto`,
      },
      {
        type: "p",
        text: "Hay cuatro algoritmos: **ventana fija** (5 por minuto), **ventana deslizante** (más pareja en los bordes), **token bucket** (permite ráfagas cortas) y **concurrencia** (cuántas a la vez). Lo importante es separar la cuota por cliente, usuario o IP, para que un abusivo no afecte a los demás.",
      },
      {
        type: "try",
        prompt: "¿Qué endpoints de una app bancaria limitarías primero, y con qué criterio de partición?",
        answer: "`/login` y «olvidé mi contraseña» por IP y por usuario (frenan ataques de fuerza bruta); `/transferencias` por usuario (un cliente no debería hacer cientos por minuto); y búsquedas costosas por usuario. El catálogo público puede tener un límite más generoso por IP.",
      },
      {
        type: "check",
        question: "Tu API corre en tres copias detrás de un balanceador, con un límite en memoria de 5 intentos de login por minuto. ¿Cuántos intentos puede hacer un atacante en un minuto, en el peor caso?",
        options: [
          "5, porque el límite es global y las tres copias lo comparten.",
          "Hasta 15: cada copia lleva su propia cuenta en memoria.",
          "Ninguno, porque el balanceador lo bloquea.",
        ],
        answer: 1,
        explanation: "El limitador integrado cuenta en la memoria de cada copia. Para un límite global, aplícalo también en el balanceador o gateway, o usa un almacenamiento compartido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya aguanta carga. Pero cuando algo falle en producción, con varias copias corriendo, no vas a poder poner un breakpoint. Necesitas que la API te cuente qué pasa adentro: logs, trazas y health checks.",
      },
    ],
    keyTakeaways: [
      "La caché de salida guarda respuestas completas; `HybridCache` guarda datos y evita llamadas duplicadas.",
      "Invalida la caché cuando cambian los datos, por ejemplo por etiqueta con `EvictByTagAsync`.",
      "Nunca cachees respuestas de un usuario sin separar por usuario.",
      "El rate limiting responde 429 y protege endpoints sensibles; en memoria, cada copia cuenta por separado.",
    ],
  },
  {
    slug: "aspnet-observabilidad-y-health-checks",
    title: "Logs, trazas y health checks",
    summary: "Escribe logs estructurados, activa OpenTelemetry para trazas y métricas, y expón health checks de liveness y readiness para tu orquestador.",
    skillId: "aspnet",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir logs estructurados, activar OpenTelemetry y exponer health checks de liveness y readiness.",
    blocks: [
      {
        type: "p",
        text: "Son las tres de la mañana y llega una alerta: los pagos fallan. Tu API corre en cuatro copias y llama a otros tres servicios. No hay depurador ni consola. Solo tienes lo que tu API dejó registrado. Si dejó poco, o en un formato que no se puede buscar, vas a pasar la noche adivinando.",
      },
      {
        type: "term",
        term: "Observabilidad",
        definition: "la capacidad de entender qué pasa dentro de un sistema en producción a partir de lo que emite: logs (eventos), métricas (números en el tiempo) y trazas (el recorrido de una petición).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el seguimiento de un envío. Los logs son cada evento anotado («salió del depósito»). Las métricas son el tablero de la empresa («hoy se entregaron 3.000 paquetes»). La traza es la historia completa de **tu** paquete, de punta a punta, por todos los centros que pasó.",
      },
      { type: "h2", text: "Logs que se pueden buscar" },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class PedidoService(ILogger<PedidoService> log)
{
    public void Confirmar(Guid pedidoId, decimal total)
    {
        // ✅ Plantilla: PedidoId y Total quedan como campos filtrables
        log.LogInformation("Pedido {PedidoId} confirmado por {Total}", pedidoId, total);

        // ❌ Interpolación: un texto plano, imposible de filtrar por PedidoId
        // log.LogInformation($"Pedido {pedidoId} confirmado por {total}");
    }
}`,
      },
      {
        type: "term",
        term: "Log estructurado",
        definition: "un registro que guarda los valores como campos con nombre (`PedidoId`, `Total`), no solo como texto. Así puedes buscar «todos los logs del pedido 3f2a…».",
      },
      {
        type: "p",
        text: "Con una plantilla y marcadores `{PedidoId}`, el sistema de logs guarda cada valor por separado. En producción conviene emitirlos en JSON o enviarlos a una herramienta de logs como Grafana Loki, Elastic, Seq o Application Insights. Ajusta los niveles en `Logging:LogLevel`: `Information` para tu código y `Warning` para el ruido del framework.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca registres contraseñas, tokens, números de tarjeta ni datos personales completos. Los logs los leen muchas personas y herramientas, y suelen guardarse por meses.",
      },
      {
        type: "check",
        question: "Quieres encontrar todos los logs de un pedido con problemas. ¿Qué línea te lo permite?",
        options: [
          "`log.LogInformation($\"Pedido {id} falló\");`",
          "`log.LogInformation(\"Pedido {PedidoId} falló\", id);`",
          "`Console.WriteLine(\"Pedido \" + id + \" falló\");`",
        ],
        answer: 1,
        explanation: "Solo la plantilla con marcador guarda `PedidoId` como un campo por el que filtrar. Las otras dos producen texto plano: tendrías que buscar por coincidencia de texto.",
      },
      { type: "h2", text: "Trazas y métricas con OpenTelemetry" },
      {
        type: "term",
        term: "OpenTelemetry",
        definition: "un estándar abierto para emitir logs, métricas y trazas en un formato que entienden casi todas las herramientas de monitoreo.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddOpenTelemetry()
    .ConfigureResource(r => r.AddService("api-tienda"))
    .WithTracing(t => t.AddAspNetCoreInstrumentation().AddHttpClientInstrumentation())
    .WithMetrics(m => m.AddAspNetCoreInstrumentation().AddRuntimeInstrumentation())
    .UseOtlpExporter();        // envía a la dirección de OTEL_EXPORTER_OTLP_ENDPOINT

builder.Logging.AddOpenTelemetry(l => l.IncludeFormattedMessage = true);`,
        caption: "Paquetes OpenTelemetry.Extensions.Hosting, de instrumentación y el exportador OTLP.",
      },
      {
        type: "p",
        text: "Con esto, cada petición genera una traza con un identificador. Cuando tu API llama a otra con `HttpClient`, le pasa ese identificador en una cabecera, y la traza continúa en el otro servicio. Desde un log de error saltas a la traza completa y ves en qué servicio se fue el tiempo. En desarrollo, el dashboard de .NET Aspire muestra todo sin configurar nada más.",
      },
      { type: "h2", text: "Health checks: ¿estás vivo? ¿estás listo?" },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddHealthChecks()
    .AddCheck("self", () => HealthCheckResult.Healthy(), tags: ["live"])
    .AddDbContextCheck<AppDb>(tags: ["ready"]);      // ¿responde la base?

app.MapHealthChecks("/health/live", new() { Predicate = c => c.Tags.Contains("live") });
app.MapHealthChecks("/health/ready", new() { Predicate = c => c.Tags.Contains("ready") });`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si usas la política de respaldo de la lección de autorización, agrega `.AllowAnonymous()` a estos dos endpoints (y limita quién llega a ellos por red), porque el orquestador no envía tokens: sin eso, recibe 401 y cree que la app está caída.",
      },
      {
        type: "compare",
        caption: "Dos preguntas distintas que hace el orquestador",
        columns: ["Liveness: ¿estás vivo?", "Readiness: ¿estás listo?"],
        rows: [
          { label: "Qué revisa", values: ["Que el proceso responda", "Que las dependencias críticas respondan"] },
          { label: "Si falla", values: ["Reinicia la copia", "Deja de enviarle tráfico, sin reiniciarla"] },
          { label: "¿Incluye la base?", values: ["No", "Sí"] },
        ],
      },
      {
        type: "try",
        prompt: "Un compañero agregó el chequeo de la base de datos al endpoint de liveness. Un día la base se cae por dos minutos. ¿Qué pasa con tus cuatro copias de la API?",
        answer: "Las cuatro fallan el liveness y el orquestador las reinicia una y otra vez, aunque la API no tenga nada roto. Cuando la base vuelve, encima están todas arrancando a la vez. Con la base solo en readiness, las copias quedan vivas, dejan de recibir tráfico y vuelven solas cuando la base responde.",
      },
      {
        type: "check",
        question: "¿Qué debería revisar el endpoint de readiness de tu API?",
        options: [
          "Nada: basta con que el proceso responda.",
          "Las dependencias sin las que no puede atender pedidos, como la base de datos.",
          "Todos los servicios externos, incluido el de envío de newsletters, para estar seguros.",
        ],
        answer: 1,
        explanation: "Readiness responde «¿puedo atender tráfico?». Si un servicio secundario como el newsletter falla, la API puede seguir vendiendo: no debería sacarla de circulación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con observabilidad te enteras rápido cuando algo se rompe. Mejor todavía es que no llegue a romperse: en la próxima lección vas a escribir tests que levantan tu API completa y la prueban como lo haría un cliente.",
      },
    ],
    keyTakeaways: [
      "Logs, métricas y trazas son las tres señales de la observabilidad.",
      "Usa plantillas con marcadores en los logs, nunca interpolación, y nunca registres secretos.",
      "OpenTelemetry instrumenta ASP.NET Core y `HttpClient` y conecta las trazas entre servicios.",
      "Liveness no depende de servicios externos; readiness sí revisa las dependencias críticas.",
    ],
  },
  {
    slug: "aspnet-tests-de-integracion",
    title: "Tests de integración con WebApplicationFactory",
    summary: "Levanta tu API completa en un test, reemplaza dependencias externas y prueba cada endpoint protegido sin token, sin permiso y con permiso.",
    skillId: "aspnet",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "levantar tu API en un test, reemplazar dependencias externas y probar cada endpoint protegido con 401, 403 y éxito.",
    blocks: [
      {
        type: "p",
        text: "Tus tests unitarios pasan todos. Despliegas y el endpoint de pedidos responde 401 a todo el mundo: alguien cambió el orden del pipeline. Ningún test unitario lo podía detectar, porque prueban piezas sueltas. Muchos bugs de una API viven en las uniones: el pipeline, el binding, el JSON, la autorización.",
      },
      {
        type: "term",
        term: "Test de integración",
        definition: "un test que prueba varias piezas funcionando juntas. En una API, enviar una petición HTTP real a la app completa y revisar la respuesta.",
      },
      {
        type: "term",
        term: "WebApplicationFactory",
        definition: "una clase del paquete Microsoft.AspNetCore.Mvc.Testing que arranca tu API completa en memoria, sin abrir puertos, y te da un `HttpClient` para hablarle.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un test unitario es probar el motor en un banco de pruebas. Un test de integración es arrancar el auto completo en un circuito cerrado: mismo motor, mismos frenos, misma dirección, pero sin tráfico real ni pasajeros en riesgo.",
      },
      { type: "h2", text: "El primer test" },
      {
        type: "code",
        lang: "csharp",
        code: `public class ProductosApiTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    [Fact]
    public async Task GetProducto_Inexistente_Devuelve404()
    {
        var client = factory.CreateClient();

        var respuesta = await client.GetAsync("/productos/999999");

        Assert.Equal(HttpStatusCode.NotFound, respuesta.StatusCode);
    }
}`,
        caption: "Un test con xUnit que hace una petición real a tu API en memoria.",
      },
      {
        type: "p",
        text: "La factoría ejecuta tu `Program.cs` completo: mismo pipeline, mismos servicios, misma configuración. `IClassFixture` hace que la app arranque una sola vez para todos los tests de la clase. Desde .NET 10, la clase `Program` de los proyectos con instrucciones de nivel superior ya es pública; en versiones anteriores había que agregar `public partial class Program;` al final de `Program.cs`.",
      },
      {
        type: "check",
        question: "Un test de integración envía `POST /productos` con precio negativo. ¿Qué conviene comprobar?",
        options: [
          "Solo que no se lance una excepción, porque si el servidor no explota el test ya cumplió.",
          "El código 400, que el cuerpo tenga el error del campo `Precio` y que no se haya guardado nada.",
          "Que el test tarde menos de un segundo, para asegurar que la validación no frena la API.",
        ],
        answer: 1,
        explanation: "Comprobar solo el código deja pasar muchos errores. Revisa también el cuerpo de la respuesta y el estado final de los datos: así sabes que la API hizo lo correcto, no solo que respondió.",
      },
      { type: "h2", text: "Reemplazar lo que no quieres llamar" },
      {
        type: "p",
        text: "En un test no quieres cobrar con el banco de verdad ni depender de la hora real. Con `ConfigureTestServices` reemplazas esos servicios por versiones falsas controladas, sin tocar el código de la API. Es el beneficio de la inyección de dependencias que viste antes.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class ApiFactory : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.ConfigureTestServices(services =>
        {
            services.RemoveAll<IPagosClient>();
            services.AddSingleton<IPagosClient, PagosClientFalso>();   // nada de cobros reales
            services.AddSingleton<TimeProvider>(new FakeTimeProvider(
                new DateTimeOffset(2026, 3, 1, 12, 0, 0, TimeSpan.Zero)));  // hora fija
        });
    }
}`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para la base de datos, prefiere una base real en un contenedor (con la biblioteca Testcontainers) antes que el proveedor `InMemory` de EF Core. `InMemory` no aplica índices únicos ni restricciones y no entiende SQL: tus tests pueden pasar con código que falla en producción.",
      },
      { type: "h2", text: "Probar la seguridad: 401, 403 y éxito" },
      {
        type: "p",
        text: "Para probar endpoints protegidos, una técnica común es registrar en la factoría un esquema de autenticación de prueba que arma el usuario a partir de una cabecera del test, como `X-Test-Rol: admin`. Así cada test elige quién es, sin emitir tokens reales. Lo importante es cubrir siempre los tres casos:",
      },
      {
        type: "code",
        lang: "csharp",
        code: `[Theory]
[InlineData(null, HttpStatusCode.Unauthorized)]     // sin usuario → 401
[InlineData("cliente", HttpStatusCode.Forbidden)]   // sin permiso → 403
[InlineData("admin", HttpStatusCode.NoContent)]     // con permiso → 204
public async Task BorrarProducto_RespetaPolitica(string? rol, HttpStatusCode esperado)
{
    var client = factory.CreateClient();
    if (rol is not null) client.DefaultRequestHeaders.Add("X-Test-Rol", rol);

    var r = await client.DeleteAsync("/productos/1");

    Assert.Equal(esperado, r.StatusCode);
}`,
      },
      {
        type: "try",
        prompt: "Piensa en `GET /pedidos/{id}` de la lección de autorización. ¿Qué casos de test escribirías para estar seguro de que no hay IDOR?",
        answer: "Al menos: sin usuario → 401; un usuario pide su propio pedido → 200 con los datos correctos; otro usuario pide ese mismo pedido → 404 (o 403); un id inexistente → 404. El tercer caso es el que detecta el IDOR.",
      },
      {
        type: "check",
        question: "Dos tests corren en paralelo y usan la misma base de datos. Uno borra el producto 1 mientras el otro lo consulta. ¿Qué problema aparece?",
        options: [
          "Ninguno: los tests siempre corren en orden, uno detrás del otro, aunque sean de otra clase.",
          "Tests que fallan a veces sí y a veces no, según quién llegue primero.",
          "La base de datos se corrompe.",
        ],
        answer: 1,
        explanation: "Datos compartidos entre tests generan fallos intermitentes, muy difíciles de diagnosticar. Cada test debe crear sus propios datos o limpiar la base antes de empezar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes tests que vigilan la seguridad de tus endpoints. Falta configurar las protecciones que el navegador y la red necesitan: HTTPS, CORS y la defensa contra CSRF.",
      },
    ],
    keyTakeaways: [
      "`WebApplicationFactory` levanta tu API completa en memoria y la prueba con un `HttpClient`.",
      "`ConfigureTestServices` reemplaza dependencias externas por versiones falsas controladas.",
      "Usa una base real en contenedor antes que el proveedor `InMemory`.",
      "Prueba cada endpoint protegido sin usuario (401), sin permiso (403) y con permiso.",
    ],
  },
  {
    slug: "aspnet-seguridad-web",
    title: "Seguridad web: HTTPS, CORS y CSRF",
    summary: "Configura HTTPS y HSTS, una política CORS con orígenes exactos, la protección contra CSRF con cookies y las cabeceras que usa un proxy.",
    skillId: "aspnet",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "configurar HTTPS y HSTS, una política CORS con orígenes exactos y la protección contra CSRF cuando usas cookies.",
    blocks: [
      {
        type: "p",
        text: "Tu API funciona y tiene autenticación. Pero alguien en el wifi de un café puede leer lo que viaja sin cifrar, el frontend en `app.mitienda.com` recibe errores de CORS que nadie entiende, y un sitio malicioso podría hacer que el navegador de tus usuarios envíe peticiones con sus cookies. Son tres protecciones distintas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "HTTPS es mandar la carta en un sobre cerrado en vez de una postal. CORS es la lista de invitados que el navegador consulta antes de dejar que una página lea tus respuestas. La defensa contra CSRF es pedir una firma extra para que nadie haga trámites en tu nombre aprovechando que tienes la sesión abierta.",
      },
      { type: "h2", text: "HTTPS siempre" },
      {
        type: "term",
        term: "HSTS",
        definition: "una cabecera que le dice al navegador «usa solo HTTPS con este dominio durante cierto tiempo», aunque alguien escriba `http://`.",
      },
      {
        type: "p",
        text: "`UseHttpsRedirection` redirige las peticiones HTTP a HTTPS y `UseHsts` envía la cabecera HSTS. HSTS se activa solo fuera de desarrollo porque el navegador la recuerda: un error de configuración podría dejar tu dominio local inaccesible por meses. Para APIs que solo usan apps móviles u otros servidores, lo más seguro es no escuchar en HTTP en absoluto.",
      },
      {
        type: "term",
        term: "Proxy inverso",
        definition: "un servidor delante de tu API (Nginx, un balanceador de la nube) que recibe el tráfico de internet, maneja HTTPS y se lo pasa a tu app.",
      },
      {
        type: "p",
        text: "Si un proxy maneja el HTTPS, a tu app la petición le llega como HTTP y desde la IP del proxy. Con `app.UseForwardedHeaders()` la app lee las cabeceras `X-Forwarded-For` y `X-Forwarded-Proto`, y recupera la IP real del cliente y el esquema original. Sin esto, las redirecciones y el rate limiting por IP funcionan mal.",
      },
      {
        type: "check",
        question: "Tu API está detrás de un balanceador que maneja HTTPS, y el rate limiting por IP bloquea a todos los usuarios juntos. ¿Qué falta, probablemente?",
        options: [
          "Subir el límite de peticiones, porque con mucho tráfico el límite por IP se queda corto enseguida.",
          "Configurar `UseForwardedHeaders`: sin eso, todas las peticiones parecen venir de la IP del balanceador.",
          "Desactivar HTTPS en el balanceador, porque el cifrado oculta la IP real de cada usuario.",
        ],
        answer: 1,
        explanation: "Sin leer `X-Forwarded-For`, la app ve una sola IP (la del balanceador) y todos comparten la misma cuota. Con las cabeceras reenviadas, cada cliente tiene la suya.",
      },
      { type: "h2", text: "CORS: qué páginas pueden leer tu API" },
      {
        type: "term",
        term: "CORS",
        definition: "una regla del navegador: una página de un dominio no puede leer respuestas de otro dominio, salvo que ese otro lo permita explícitamente con cabeceras.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddCors(o => o.AddPolicy("Frontend", p => p
    .WithOrigins("https://app.mitienda.com", "https://admin.mitienda.com")
    .WithMethods("GET", "POST", "PUT", "DELETE")
    .WithHeaders("Content-Type", "Authorization")));

app.UseCors("Frontend");   // antes de UseAuthentication, como viste en el orden del pipeline`,
      },
      {
        type: "p",
        text: "CORS **no protege tu servidor**: no impide que `curl` u otro servidor llamen a tu API. Solo decide qué páginas web pueden leer las respuestas desde JavaScript en el navegador de un usuario. Por eso nunca reemplaza a la autenticación.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Lista los orígenes exactos. Permitir cualquier origen y además credenciales (cookies) está prohibido por el estándar, y ASP.NET Core lo rechaza. El truco de aceptar cualquier origen con `SetIsOriginAllowed(_ => true)` y credenciales es peor: deja que cualquier sitio haga peticiones con las cookies de tus usuarios.",
      },
      { type: "h2", text: "CSRF: cuando usas cookies" },
      {
        type: "p",
        text: "Si tu app guarda la sesión en una **cookie**, el navegador la envía sola en cada petición a tu dominio, incluso si la petición la provoca otro sitio. Eso es CSRF. Se mitiga con cookies `SameSite=Lax` o `Strict`, `Secure` y `HttpOnly`, y con tokens antiforgery (`AddAntiforgery` y `UseAntiforgery`), que ASP.NET Core valida en los formularios.",
      },
      {
        type: "compare",
        caption: "¿Te afecta CSRF?",
        columns: ["Cómo viaja la credencial", "Riesgo de CSRF"],
        rows: [
          { label: "Cookie de sesión", values: ["El navegador la agrega solo", "Sí: usa SameSite y antiforgery"] },
          { label: "Token en cabecera `Authorization`", values: ["Lo agrega tu código a mano", "No: otro sitio no puede agregarla"] },
        ],
      },
      {
        type: "list",
        items: [
          "**Cabeceras:** `X-Content-Type-Options: nosniff` y, si sirves HTML, `Content-Security-Policy`.",
          "**Data Protection:** cifra cookies y tokens antiforgery; con varias copias, guarda sus claves en un lugar compartido o cada copia rechaza las cookies de las otras.",
          "**Dependencias:** `dotnet list package --vulnerable` en el pipeline de CI.",
        ],
      },
      {
        type: "try",
        prompt: "Tu frontend en `https://app.mitienda.com` llama a `https://api.mitienda.com` y el navegador muestra un error de CORS. Haz una lista de lo que revisarías.",
        answer: "1) Que exista una política CORS con `https://app.mitienda.com` exacto (con `https`, sin barra final). 2) Que `UseCors` esté antes de la autenticación. 3) Que los métodos y cabeceras que usa el frontend (por ejemplo `Authorization`) estén permitidos. 4) Mirar en la pestaña de red del navegador la petición previa `OPTIONS` (el navegador la envía antes de la real para preguntar si tiene permiso) y su respuesta.",
      },
      {
        type: "check",
        question: "Tu API solo acepta tokens JWT en la cabecera `Authorization` y no usa cookies. ¿Necesitas tokens antiforgery?",
        options: [
          "Sí, todas las APIs los necesitan, porque cualquier petición desde un navegador puede ser falsificada.",
          "No: otro sitio no puede hacer que el navegador agregue esa cabecera, así que no hay credencial que aprovechar.",
          "Solo en los endpoints `GET`, que son los que el navegador dispara solo al cargar una imagen o un enlace.",
        ],
        answer: 1,
        explanation: "CSRF se aprovecha de credenciales que el navegador envía solo, como las cookies. Una cabecera `Authorization` la agrega tu código, y otro sitio no puede hacerlo por ti.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API está lista. Falta el último paso: empaquetarla, desplegarla y revisar la lista de errores que más tumban APIs en producción.",
      },
    ],
    keyTakeaways: [
      "HTTPS con redirección y HSTS fuera de desarrollo; detrás de un proxy, `UseForwardedHeaders`.",
      "CORS decide qué páginas pueden leer tu API desde el navegador; no protege el servidor.",
      "Lista orígenes exactos y nunca aceptes cualquier origen con credenciales.",
      "Con cookies hay riesgo de CSRF: SameSite, Secure, HttpOnly y antiforgery.",
    ],
  },
  {
    slug: "aspnet-despliegue-y-errores-comunes",
    title: "Despliegue y errores comunes",
    summary: "Publica tu API en una imagen de contenedor segura, configúrala por entorno y repasa los errores que más tumban APIs ASP.NET Core en producción.",
    skillId: "aspnet",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "publicar tu API en una imagen de contenedor segura, configurarla por entorno y revisar la lista de errores que más tumban APIs en producción.",
    blocks: [
      {
        type: "p",
        text: "Tu API funciona en tu máquina. Ahora tiene que correr en un servidor, igual cada vez, en pruebas y en producción, y actualizarse sin cortar a los usuarios. «En mi máquina funciona» no sirve: necesitas un paquete que lleve la app con todo lo que necesita y se comporte igual en cualquier lugar.",
      },
      {
        type: "term",
        term: "Imagen de contenedor",
        definition: "un paquete con tu app ya compilada y todo lo que necesita para correr (el runtime de .NET, librerías del sistema). Se ejecuta igual en cualquier servidor con Docker o en la nube.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una vianda cerrada: la preparas una vez en tu cocina, con todo adentro, y se come igual en la oficina, en el parque o en el tren. No dependes de qué haya en la heladera de cada lugar.",
      },
      { type: "h2", text: "Una imagen pequeña y segura" },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY *.csproj ./
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled
WORKDIR /app
COPY --from=build /app .
EXPOSE 8080
ENTRYPOINT ["dotnet", "Tienda.Api.dll"]`,
        caption: "Dos etapas: una con el SDK para compilar y otra mínima, solo con el runtime, para ejecutar.",
      },
      {
        type: "p",
        text: "La primera etapa tiene el SDK completo para compilar; la imagen final solo lleva el runtime y tu app. Las imágenes **chiseled** son mínimas: sin shell ni gestor de paquetes, así un atacante tiene muy poco con qué trabajar. Las imágenes oficiales escuchan en el puerto **8080** y corren con un usuario sin privilegios de administrador.",
      },
      {
        type: "term",
        term: "Imagen chiseled",
        definition: "una variante mínima de las imágenes oficiales de .NET que trae solo lo indispensable para ejecutar la app, sin herramientas extra.",
      },
      {
        type: "check",
        question: "¿Por qué la imagen final no usa `sdk:10.0` directamente, si ahí ya está compilada la app?",
        options: [
          "Porque el SDK no puede ejecutar apps: solo compila, y para correr la API hace falta la imagen `aspnet`.",
          "Porque el SDK es mucho más grande y trae compiladores y herramientas que en producción solo suman tamaño y riesgo.",
          "Porque Docker no permite usar la misma imagen dos veces en un mismo `Dockerfile` de varias etapas.",
        ],
        answer: 1,
        explanation: "El SDK puede ejecutar la app, pero lleva todo lo necesario para compilar. En producción solo necesitas el runtime: una imagen más chica se descarga y arranca más rápido y expone menos.",
      },
      { type: "h2", text: "Configurar y desplegar" },
      {
        type: "list",
        items: [
          "La misma imagen para todos los entornos; cambian solo las variables de entorno (`ConnectionStrings__Principal`) y los secretos.",
          "`ASPNETCORE_ENVIRONMENT=Production` (o sin definir) y nada de user-secrets ni páginas de errores de desarrollo.",
          "Las migraciones, como paso previo del pipeline, no al arrancar la app.",
          "El tráfico llega solo cuando `/health/ready` responde bien.",
        ],
      },
      {
        type: "p",
        text: "Al actualizar, el orquestador manda la señal de apagado a las copias viejas. ASP.NET Core deja de aceptar peticiones nuevas y espera a que terminen las que están en curso, durante un tiempo configurable (`HostOptions.ShutdownTimeout`). Así un despliegue no corta pagos a la mitad. Las plataformas habituales son Azure Container Apps o App Service, AWS ECS, Google Cloud Run y Kubernetes.",
      },
      {
        type: "diagram",
        caption: "Un despliegue típico: cada paso tiene que salir bien para pasar al siguiente.",
        layout: "flow",
        nodes: [
          { label: "Tests en CI", sub: "unitarios e integración" },
          { label: "Construir imagen", sub: "la misma para todos" },
          { label: "Migrar la base", sub: "paso aparte" },
          { label: "Desplegar por partes", sub: "copias nuevas de a una", highlight: true },
          { label: "Verificar", sub: "readiness y endpoints clave" },
        ],
      },
      { type: "h2", text: "Los errores que más tumban APIs" },
      {
        type: "compare",
        caption: "Repaso de la ruta: síntoma en producción y arreglo",
        columns: ["Síntoma", "Arreglo (lección)"],
        rows: [
          { label: "`.Result` o `.Wait()`", values: ["Lenta bajo carga con CPU baja", "async de punta a punta (19)"] },
          { label: "`DbContext` en un singleton", values: ["Errores intermitentes, datos cruzados", "Lifetime scoped (11)"] },
          { label: "Secretos en `appsettings.json`", values: ["Credenciales filtradas en el repositorio", "Variables de entorno o gestor (12)"] },
          { label: "Sin comprobar dueño del recurso", values: ["Usuarios ven datos ajenos (IDOR)", "Autorización por recurso (18)"] },
          { label: "Listados sin paginar", values: ["Respuestas enormes y lentas", "`Skip`/`Take` en la base (16)"] },
          { label: "Base en el liveness", values: ["Reinicios en cadena si cae la base", "Solo en readiness (21)"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Revisa también la configuración que llega a producción: logs en `Debug` llenan el disco y pueden filtrar datos, `AllowedHosts: \"*\"` y CORS con `*` abren puertas innecesarias. Un `appsettings.Production.json` copiado de desarrollo es un error muy común.",
      },
      {
        type: "try",
        prompt: "Escribe la lista de cinco cosas que revisarías antes del primer despliegue de tu API a producción.",
        answer: "Una buena lista: 1) ningún secreto en el repositorio ni en la imagen; 2) entorno `Production` y logs en `Information`/`Warning`; 3) `AllowedHosts` y CORS con dominios exactos; 4) migraciones revisadas y aplicadas como paso aparte; 5) health checks de liveness y readiness configurados en la plataforma. Bonus: tests de autorización en verde.",
      },
      {
        type: "check",
        question: "Despliegas una versión nueva y las copias viejas se apagan apenas arrancan las nuevas. Algunos usuarios ven errores en pagos justo en ese momento. ¿Qué revisarías?",
        options: [
          "El tamaño de la imagen, porque si es grande las copias nuevas tardan en arrancar y los pagos fallan.",
          "El apagado ordenado: que las copias viejas terminen lo que están atendiendo y las nuevas reciban tráfico solo al estar listas.",
          "El nivel de los logs, porque en modo detallado las escrituras frenan las peticiones de pagos durante el despliegue.",
        ],
        answer: 1,
        explanation: "Cortar una copia en medio de una petición rompe esa petición. El apagado ordenado y el readiness hacen que el cambio de versión sea invisible para los usuarios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes construir, asegurar, probar y desplegar una API con ASP.NET Core. El mejor siguiente paso es practicar: resuelve los ejercicios de la ruta y construye una API propia de punta a punta, con tests y despliegue.",
      },
    ],
    keyTakeaways: [
      "Usa una imagen multi-etapa: el SDK para compilar y una imagen mínima (chiseled) para ejecutar.",
      "Una sola imagen para todos los entornos; la configuración y los secretos llegan por variables de entorno.",
      "Migraciones como paso aparte, tráfico solo con readiness y apagado ordenado al actualizar.",
      "La mayoría de las caídas vienen de errores conocidos: bloquear hilos, lifetimes, secretos, IDOR y listados sin paginar.",
    ],
    practice: ["aspnet-appsettings-produccion"],
  },
];

export default lessons;
