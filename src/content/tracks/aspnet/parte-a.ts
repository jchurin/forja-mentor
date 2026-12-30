import type { Lesson } from "../../types";

/** ASP.NET Core: Primeros pasos y Construir una API (lecciones 1–8). Ver docs/curriculum/aspnet.md */
const lessons: Lesson[] = [
  {
    slug: "aspnet-que-es-y-tu-primera-api",
    title: "Qué es ASP.NET Core y tu primera API",
    summary: "Qué problema resuelve un backend, qué es ASP.NET Core y cómo crear y ejecutar tu primera API con dotnet new web en pocos minutos.",
    skillId: "aspnet",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear y ejecutar una API mínima con `dotnet new web`, y explicar las tres partes de `Program.cs`.",
    blocks: [
      {
        type: "p",
        text: "Abres la app de una tienda en tu celular y aparece el catálogo con precios actualizados. Esos datos no viven en tu teléfono: la app se los pide por internet a un programa que corre en un servidor. Ese programa, que recibe pedidos y responde con datos, es lo que vas a aprender a construir en esta ruta.",
      },
      {
        type: "term",
        term: "API web",
        definition: "un programa que otras apps usan por internet: le mandan un pedido (por ejemplo, «dame los productos») y responde con datos, casi siempre en formato JSON.",
      },
      {
        type: "term",
        term: "Endpoint",
        definition: "una dirección concreta de tu API que hace una sola cosa, como `GET /productos` para listar productos o `POST /pedidos` para crear un pedido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el mostrador de una farmacia. El cliente (la app) pide algo concreto, el farmacéutico (tu API) busca en el depósito (la base de datos) y le entrega lo que pidió, o le dice que no lo tiene. Cada tipo de pedido que el mostrador sabe atender es un endpoint.",
      },
      { type: "h2", text: "Qué es ASP.NET Core" },
      {
        type: "p",
        text: "**ASP.NET Core** es el framework de Microsoft para escribir aplicaciones web con C# y .NET. Es gratuito, de código abierto y funciona en Windows, Linux y macOS. Lo usan bancos, aseguradoras, tiendas online y empresas de software de todo el mundo, porque es muy rápido y viene con casi todo lo que una API necesita.",
      },
      {
        type: "term",
        term: "Framework",
        definition: "un conjunto de piezas ya escritas que resuelven lo repetitivo (recibir pedidos por internet, leer JSON, manejar errores) para que tú escribas solo la lógica de tu app.",
      },
      {
        type: "p",
        text: "Con el SDK de .NET instalado (la misma herramienta de la ruta de C#), crear una API vacía y ponerla en marcha lleva tres comandos:",
      },
      {
        type: "code",
        lang: "bash",
        code: `dotnet new web -n Tienda.Api   # crea el proyecto con la plantilla vacía
cd Tienda.Api
dotnet run                      # compila y arranca el servidor
# La consola muestra algo como: Now listening on: http://localhost:5123`,
      },
      {
        type: "p",
        text: "Si abres esa dirección en el navegador, ves el texto «Hello World!». Acabas de hacer un pedido HTTP a tu propia API. El número de puerto cambia en cada proyecto: usa el que muestra tu consola.",
      },
      {
        type: "check",
        question: "Tu API está corriendo con `dotnet run` en tu computadora. Un amigo, desde su casa, abre `http://localhost:5123`. ¿Qué ve?",
        options: [
          "Tu API, porque el puerto es el mismo y `dotnet run` la publica en internet de forma automática.",
          "Nada de tu API: `localhost` siempre significa «esta misma computadora», así que apunta a la suya.",
          "Tu API, pero solo si los dos usan el mismo navegador y están conectados con la misma cuenta de Microsoft.",
        ],
        answer: 1,
        explanation: "`localhost` es la propia máquina de quien abre la dirección. Para que otros usen tu API tiene que correr en un servidor accesible por internet, algo que verás en la lección de despliegue.",
      },
      { type: "h2", text: "Las tres partes de Program.cs" },
      {
        type: "p",
        text: "Toda la app arranca en el archivo `Program.cs`. Así se ve con un endpoint propio que devuelve productos. ASP.NET Core convierte la lista a JSON sin que hagas nada:",
      },
      {
        type: "code",
        lang: "csharp",
        code: `var builder = WebApplication.CreateBuilder(args);
// 1) Servicios: aquí registras las piezas que tu app va a usar
builder.Services.AddProblemDetails();

var app = builder.Build();
// 2) Pipeline: lo que le pasa a cada petición antes de llegar a tu código
app.UseExceptionHandler();

// 3) Endpoints: qué responde la API en cada dirección
app.MapGet("/productos", () => new[] { new Producto(1, "Café molido", 4500m) });

app.Run();

record Producto(int Id, string Nombre, decimal Precio);`,
        caption: "Servicios, pipeline y endpoints: el orden de Program.cs.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "`CreateBuilder` lee la configuración, prepara los logs y crea el lugar donde se registran los servicios.",
          "`builder.Build()` cierra el registro de servicios y crea la app. Después ya no puedes agregar servicios.",
          "Los `app.Use…` arman el camino que recorre cada petición; los `app.Map…` definen los endpoints.",
          "`app.Run()` arranca el servidor y lo deja esperando pedidos hasta que lo detienes.",
        ],
      },
      {
        type: "term",
        term: "Kestrel",
        definition: "el servidor web que viene dentro de ASP.NET Core. Es el que escucha en un puerto, recibe las peticiones de internet y se las pasa a tu código.",
      },
      {
        type: "diagram",
        caption: "Lo que pasa cuando la app pide el catálogo: Kestrel recibe, el pipeline procesa y tu endpoint responde.",
        layout: "flow",
        nodes: [
          { label: "App del celular", sub: "GET /productos" },
          { label: "Kestrel", sub: "recibe la petición" },
          { label: "Pipeline", sub: "errores, seguridad…" },
          { label: "Tu endpoint", sub: "MapGet(\"/productos\")", highlight: true },
          { label: "Respuesta", sub: "200 OK + JSON" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: escribir `builder.Services.Add…` después de `builder.Build()`. La app no arranca y lanza una excepción. Los servicios se registran siempre antes de construir la app.",
      },
      {
        type: "try",
        prompt: "Agrega a tu API un endpoint `GET /hora` que devuelva la hora actual del servidor. Pista: es una línea con `app.MapGet` antes de `app.Run()`.",
        answer: "Una solución: `app.MapGet(\"/hora\", () => DateTime.Now.ToString(\"HH:mm:ss\"));`. Al abrir `/hora` en el navegador ves la hora. Si la pones después de `app.Run()` no funciona, porque esa línea nunca llega a ejecutarse mientras el servidor está corriendo.",
      },
      {
        type: "check",
        question: "Quieres que tu API responda en `GET /sucursales` con la lista de sucursales. ¿En qué parte de `Program.cs` va esa línea?",
        options: [
          "Antes de `CreateBuilder`, para que esté lista desde el principio.",
          "En la zona de servicios, con `builder.Services`.",
          "En la zona de endpoints, con `app.MapGet`, antes de `app.Run()`.",
        ],
        answer: 2,
        explanation: "Un endpoint se define con `app.Map…` después de `Build()` y antes de `Run()`. La zona de servicios es para registrar piezas reutilizables, no direcciones de la API.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Viste que entre Kestrel y tu endpoint hay un «pipeline». Es la idea más importante de ASP.NET Core: explica cómo funcionan los errores, la seguridad y casi todo lo que pasa con una petición. Es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Una API web recibe pedidos de otras apps por internet y responde con datos, normalmente JSON.",
      "ASP.NET Core es el framework de .NET para escribir APIs; Kestrel es su servidor integrado.",
      "`Program.cs` tiene tres partes en orden: servicios, pipeline y endpoints.",
      "Los servicios se registran antes de `builder.Build()`; los endpoints, antes de `app.Run()`.",
    ],
  },
  {
    slug: "aspnet-middleware-el-pipeline",
    title: "El pipeline de middleware",
    summary: "Cómo recorre una petición la cadena de middleware de ASP.NET Core, cómo escribir el tuyo y cuándo cortar la petición antes de llegar al endpoint.",
    skillId: "aspnet",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "explicar cómo pasa una petición por la cadena de middleware y escribir un middleware que mide el tiempo o corta la petición.",
    blocks: [
      {
        type: "p",
        text: "Tu API ya tiene veinte endpoints y tu jefa te pide registrar cuánto tarda cada petición. Podrías copiar un cronómetro en los veinte, pero mañana alguien agrega el endpoint veintiuno y se olvida. Necesitas un lugar por donde pasen **todas** las peticiones, antes y después de llegar a cualquier endpoint.",
      },
      {
        type: "term",
        term: "Middleware",
        definition: "una pieza de código por la que pasa cada petición. Puede mirar o cambiar la petición, dejarla seguir, y después mirar o cambiar la respuesta.",
      },
      {
        type: "term",
        term: "Pipeline",
        definition: "la cadena ordenada de middlewares que recorre cada petición hasta llegar al endpoint. La respuesta vuelve por la misma cadena en orden inverso.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en entrar a un edificio de oficinas: pasas por recepción, después por el control de seguridad y llegas a la oficina. Al salir, cruzas los mismos puestos al revés. Cualquier puesto puede detenerte («sin credencial no pasas») y la oficina nunca se entera de que llegaste.",
      },
      { type: "h2", text: "Tu primer middleware" },
      {
        type: "p",
        text: "Con `app.Use` agregas un middleware. Recibe dos cosas: el contexto de la petición y `next`, que representa **todo lo que viene después** en la cadena. Lo que escribes antes de `await next(context)` ocurre a la ida; lo que escribes después, a la vuelta.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `app.Use(async (context, next) =>
{
    var inicio = Stopwatch.GetTimestamp();       // ida: antes del endpoint
    await next(context);                         // el resto del pipeline
    var ms = Stopwatch.GetElapsedTime(inicio).TotalMilliseconds;
    app.Logger.LogInformation("{Ruta} respondió {Estado} en {Ms} ms",
        context.Request.Path, context.Response.StatusCode, ms);   // vuelta
});

app.MapGet("/productos", () => "catálogo");`,
        caption: "Un middleware que mide cuánto tarda cada petición, sin tocar ningún endpoint.",
      },
      {
        type: "term",
        term: "HttpContext",
        definition: "el objeto que agrupa todo sobre una petición en curso: lo que pidió el cliente (`Request`), la respuesta que se está armando (`Response`) y quién es el usuario.",
      },
      {
        type: "diagram",
        caption: "La petición entra por el primer middleware y la respuesta sale por él: el primero registrado ve todo lo que pasa adentro.",
        layout: "nested",
        root: {
          label: "Middleware de tiempo",
          sub: "ve la petición primero y la respuesta al final",
          children: [
            {
              label: "Middleware de seguridad",
              sub: "puede cortar con 401",
              children: [{ label: "Endpoint /productos", sub: "arma la respuesta", highlight: true }],
            },
          ],
        },
      },
      {
        type: "check",
        question: "Registras dos middlewares: A escribe «A entra», llama a `next` y escribe «A sale»; B hace lo mismo con «B». ¿Qué ves en la consola al hacer una petición?",
        options: [
          "A entra, A sale, B entra, B sale.",
          "A entra, B entra, B sale, A sale.",
          "B entra, A entra, A sale, B sale.",
        ],
        answer: 1,
        explanation: "Cada middleware envuelve al siguiente, como cajas una dentro de otra. A entra primero, le pasa el control a B, B termina y recién entonces A continúa después de su `next`.",
      },
      { type: "h2", text: "Cortar la petición" },
      {
        type: "p",
        text: "Un middleware puede decidir **no** llamar a `next`. Entonces la petición no sigue: el middleware escribe la respuesta y la cadena vuelve hacia afuera. A esto se le dice cortocircuitar, y es lo que hacen la autenticación cuando falta una credencial o la caché cuando ya tiene la respuesta guardada.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class ApiKeyMiddleware(RequestDelegate next, IConfiguration config)
{
    public async Task InvokeAsync(HttpContext context)
    {
        var clave = context.Request.Headers["X-Api-Key"].ToString();
        if (clave != config["ApiKey"])
        {
            context.Response.StatusCode = StatusCodes.Status401Unauthorized;
            return;                         // corta: no llama a next
        }
        await next(context);
    }
}
// En Program.cs: app.UseMiddleware<ApiKeyMiddleware>();`,
        caption: "Un middleware escrito como clase: más fácil de probar y de reutilizar.",
      },
      {
        type: "p",
        text: "Escribirlo como clase tiene dos ventajas: puedes probarlo por separado y recibir otras piezas de la app en el constructor, como la configuración. El framework crea la clase una vez y llama a `InvokeAsync` en cada petición.",
      },
      {
        type: "compare",
        caption: "Las tres formas de agregar piezas al pipeline",
        columns: ["Qué hace", "Cuándo usarla"],
        rows: [
          { label: "`app.Use(...)`", values: ["Agrega un middleware que puede llamar a `next`", "Lo transversal: tiempos, cabeceras, seguridad"] },
          { label: "`app.Run(...)`", values: ["Agrega un final: nunca llama a `next`", "Casi nunca en APIs: lo de después no se ejecuta"] },
          { label: "`app.Map(\"/x\", ...)`", values: ["Crea una rama solo para un prefijo de ruta", "Casos especiales; para endpoints usa `MapGet`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un middleware lento afecta a **todas** las peticiones que pasan por él. Nunca hagas trabajo pesado (como consultar una base de datos en cada petición) en un middleware si no es imprescindible.",
      },
      {
        type: "check",
        question: "Tu `ApiKeyMiddleware` recibe una petición sin la cabecera `X-Api-Key`. ¿Qué pasa con el endpoint `/productos`?",
        options: [
          "Se ejecuta igual, pero la respuesta lleva un 401.",
          "No se ejecuta: el middleware respondió 401 y no llamó a `next`.",
          "Se ejecuta primero y después el middleware cambia la respuesta a 401.",
        ],
        answer: 1,
        explanation: "Sin `next`, nada de lo que viene después en la cadena se ejecuta. El endpoint nunca se entera de la petición. Por eso el cortocircuito sirve para seguridad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Si cada middleware envuelve al siguiente, el orden en que los registras cambia el resultado. Poner dos piezas al revés es una de las causas más comunes de errores «misteriosos» en ASP.NET Core. Lo ves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un middleware ve cada petición a la ida (antes de `next`) y cada respuesta a la vuelta (después de `next`).",
      "El pipeline es la cadena ordenada de middlewares; el primero registrado es el primero en entrar y el último en salir.",
      "Un middleware que no llama a `next` corta la petición: el endpoint no se ejecuta.",
      "`app.Use` agrega middleware; `app.Run` termina la cadena; para endpoints usa `MapGet`, `MapPost` y compañía.",
    ],
  },
  {
    slug: "aspnet-orden-del-pipeline",
    title: "El orden del pipeline importa",
    summary: "En qué orden van los middlewares de una API real y cómo diagnosticar un 401 o un error de CORS causado por un orden incorrecto.",
    skillId: "aspnet",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "ordenar los middlewares de una app real y diagnosticar un 401 o un error de CORS causado por un mal orden.",
    blocks: [
      {
        type: "p",
        text: "Agregaste autenticación a tu API. Mandas un token válido y la respuesta sigue siendo 401, «no autorizado». El token está bien, la configuración también. El problema está en dos líneas de `Program.cs` escritas en el orden equivocado. Pasa tan seguido que conviene aprender el orden correcto de memoria.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En un recital, primero la boletería revisa tu entrada y te pone una pulsera (quién eres). Después, el guardia del sector VIP mira la pulsera (qué puedes hacer). Si pones al guardia VIP antes de la boletería, nadie tiene pulsera todavía y rechaza a todo el mundo.",
      },
      {
        type: "term",
        term: "Autenticación",
        definition: "averiguar quién hace la petición, por ejemplo leyendo un token. Responde «¿quién eres?».",
      },
      {
        type: "term",
        term: "Autorización",
        definition: "decidir si quien hace la petición puede hacer lo que pide. Responde «¿qué puedes hacer?». Necesita que la autenticación ya haya ocurrido.",
      },
      { type: "h2", text: "El orden recomendado" },
      {
        type: "p",
        text: "No necesitas todas estas piezas desde el primer día. Pero cuando las agregues, este es el orden que recomienda la documentación oficial para una API:",
      },
      {
        type: "code",
        lang: "csharp",
        code: `var app = builder.Build();

app.UseExceptionHandler();      // 1. primero: atrapa errores de todo lo que sigue
if (!app.Environment.IsDevelopment()) app.UseHsts();
app.UseHttpsRedirection();      // 2. HTTP → HTTPS
app.UseCors("Frontend");        // 3. CORS antes de la seguridad
app.UseAuthentication();        // 4. ¿quién eres?
app.UseAuthorization();         // 5. ¿qué puedes hacer?
app.UseRateLimiter();           // 6. límites, caché y tus middlewares propios
app.UseOutputCache();

app.MapGet("/pedidos", ListarPedidos).RequireAuthorization();   // 7. endpoints
app.Run();`,
        caption: "El orden típico de una API. Cada pieza la vas a ver en detalle más adelante en la ruta.",
      },
      {
        type: "p",
        text: "Falta una pieza que no ves: `UseRouting`, que elige qué endpoint corresponde a la petición. En las apps modernas ASP.NET Core la agrega sola al principio, así los middlewares de seguridad ya saben qué endpoint se va a ejecutar y qué reglas tiene.",
      },
      {
        type: "check",
        question: "Un compañero escribió `app.UseAuthorization();` y en la línea siguiente `app.UseAuthentication();`. ¿Qué síntoma vas a ver en los endpoints protegidos?",
        options: [
          "Funcionan bien: el orden de esas dos líneas no importa, porque ASP.NET Core las reordena solo al arrancar.",
          "Responden 401 aunque el token sea válido, porque la autorización revisa antes de saber quién eres.",
          "Dejan pasar a cualquiera, aunque no mande token, porque la autorización queda desactivada.",
        ],
        answer: 1,
        explanation: "La autorización mira al usuario de la petición, pero todavía nadie lo cargó: para ella es anónimo y lo rechaza. Es el guardia VIP antes de la boletería.",
      },
      { type: "h2", text: "Por qué cada pieza va donde va" },
      {
        type: "list",
        items: [
          "**El manejo de errores, primero:** solo atrapa los errores de lo que está **después** de él en la cadena.",
          "**CORS antes de la autenticación:** el navegador hace consultas previas sin credenciales, y deben responderse sin pedir token.",
          "**Autenticación antes de autorización:** primero saber quién eres, después qué puedes hacer.",
          "**Los endpoints, al final:** son el centro de la cebolla; todo lo demás los envuelve.",
        ],
      },
      {
        type: "try",
        prompt: "Ordena estas líneas para una API: `app.UseAuthorization()`, `app.MapGet(...)`, `app.UseExceptionHandler()`, `app.UseAuthentication()`, `app.UseHttpsRedirection()`.",
        answer: "`UseExceptionHandler`, `UseHttpsRedirection`, `UseAuthentication`, `UseAuthorization` y al final `MapGet`. El manejo de errores va primero para envolver a todos; la seguridad, en el orden «quién eres» y después «qué puedes»; los endpoints, al final.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Otro error clásico: cambiar una cabecera o el código de estado **después** de que el endpoint empezó a escribir el cuerpo. Las cabeceras ya se enviaron y ASP.NET Core lanza una excepción. Si un middleware necesita agregar cabeceras a la vuelta, regístralas con `context.Response.OnStarting(...)` o revisa antes `context.Response.HasStarted`.",
      },
      {
        type: "check",
        question: "Pusiste `app.UseExceptionHandler()` al final, justo antes de `app.Run()`. Un middleware de logs registrado antes lanza una excepción. ¿Qué pasa?",
        options: [
          "El manejador la atrapa igual, porque está registrado en la app y cubre todos los middlewares.",
          "No la atrapa: solo ve los errores de lo que está después de él, y ese middleware está antes.",
          "La excepción se ignora y la petición sigue normalmente.",
        ],
        answer: 1,
        explanation: "Cada middleware envuelve solo a los que vienen después. Un manejador de errores al final no envuelve a nadie. Por eso va primero.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya entiendes el camino que recorre cada petición. Ahora toca lo que hay en el centro: los endpoints. En la próxima lección vas a escribir una API completa para crear, leer, actualizar y borrar productos.",
      },
    ],
    keyTakeaways: [
      "El orden de los `app.Use…` cambia el comportamiento: cada uno envuelve solo a los que vienen después.",
      "El manejo de errores va primero; autenticación siempre antes de autorización; endpoints al final.",
      "Un 401 con token válido o un error de CORS «inexplicable» suelen ser un problema de orden.",
      "No cambies cabeceras cuando la respuesta ya empezó: usa `OnStarting` o revisa `HasStarted`.",
    ],
    practice: ["aspnet-pipeline-de-middleware"],
  },
  {
    slug: "aspnet-endpoints-con-minimal-apis",
    title: "Endpoints con Minimal APIs",
    summary: "Escribe una API para crear, leer, actualizar y borrar productos con Minimal APIs, DTOs y los códigos HTTP correctos usando TypedResults.",
    skillId: "aspnet",
    level: "principiante",
    minutes: 9,
    module: "Construir una API",
    objective: "escribir un CRUD con `MapGet`, `MapPost`, `MapPut` y `MapDelete` que devuelve DTOs y los códigos HTTP correctos con `TypedResults`.",
    blocks: [
      {
        type: "p",
        text: "Una pequeña tienda de café quiere vender por internet. Su app necesita listar productos, ver uno, agregar nuevos, cambiar precios y quitar los que ya no venden. Son las cuatro operaciones básicas de casi cualquier sistema, y en ASP.NET Core cada una es un endpoint de pocas líneas.",
      },
      {
        type: "term",
        term: "CRUD",
        definition: "las cuatro operaciones básicas sobre datos: crear (Create), leer (Read), actualizar (Update) y borrar (Delete).",
      },
      {
        type: "term",
        term: "Código de estado",
        definition: "un número que acompaña cada respuesta HTTP y dice cómo salió el pedido: 200 «todo bien», 201 «creado», 404 «no existe», 500 «falló el servidor».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El código de estado es como la cara del mozo cuando vuelve a tu mesa. Antes de que hable, ya sabes si trae tu plato (200), si te avisa que se acabó (404) o si hubo un problema en la cocina (500). Los clientes de tu API leen ese número antes que el contenido.",
      },
      { type: "h2", text: "Cada operación, su verbo y su código" },
      {
        type: "compare",
        caption: "El CRUD de productos en HTTP",
        columns: ["Endpoint", "Si sale bien"],
        rows: [
          { label: "Listar", values: ["`GET /productos`", "200 con la lista"] },
          { label: "Ver uno", values: ["`GET /productos/7`", "200 con el producto, o 404"] },
          { label: "Crear", values: ["`POST /productos`", "201 con el nuevo y su dirección"] },
          { label: "Actualizar", values: ["`PUT /productos/7`", "204 sin contenido, o 404"] },
          { label: "Borrar", values: ["`DELETE /productos/7`", "204 sin contenido, o 404"] },
        ],
      },
      {
        type: "p",
        text: "Las **Minimal APIs** son la forma más directa de escribir endpoints: un método `Map…` con la ruta y una función que responde. Por ahora guardamos los productos en una lista en memoria; en la lección de EF Core la cambias por una base de datos de verdad.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `using Microsoft.AspNetCore.Http.HttpResults;

var productos = new List<Producto> { new(1, "Café molido", 4500m) };

app.MapGet("/productos", () => TypedResults.Ok(productos));

app.MapGet("/productos/{id}", Results<Ok<Producto>, NotFound> (int id) =>
    productos.Find(p => p.Id == id) is { } p ? TypedResults.Ok(p) : TypedResults.NotFound());

app.MapPost("/productos", (CrearProducto datos) =>
{
    var nuevo = new Producto(productos.Count + 1, datos.Nombre, datos.Precio);
    productos.Add(nuevo);
    return TypedResults.Created($"/productos/{nuevo.Id}", nuevo);
});`,
        caption: "Listar, ver uno y crear. `{id}` en la ruta llega como el parámetro `int id`.",
      },
      {
        type: "p",
        text: "`TypedResults` arma la respuesta con el código correcto: `Ok` es 200, `NotFound` es 404 y `Created` es 201 con la cabecera `Location`, que le dice al cliente dónde encontrar lo que acaba de crear. El tipo `Results<Ok<Producto>, NotFound>` declara las dos respuestas posibles, y el compilador te avisa si devuelves otra.",
      },
      {
        type: "check",
        question: "La app crea un producto con `POST /productos` y todo sale bien. ¿Qué respuesta es la más correcta?",
        options: [
          "200 con el texto «ok», porque la petición terminó sin errores.",
          "201 con el producto creado y la cabecera `Location: /productos/8`.",
          "204 sin contenido, porque el cliente ya conoce los datos que mandó.",
        ],
        answer: 1,
        explanation: "201 significa «creado», y con `Location` el cliente sabe dónde consultarlo después. Un 200 con «ok» obliga al cliente a adivinar el id; un 204 no le devuelve nada.",
      },
      { type: "h2", text: "Actualizar, borrar y los DTOs" },
      {
        type: "code",
        lang: "csharp",
        code: `app.MapPut("/productos/{id}", (int id, CrearProducto datos) =>
{
    var i = productos.FindIndex(p => p.Id == id);
    if (i < 0) return Results.NotFound();
    productos[i] = productos[i] with { Nombre = datos.Nombre, Precio = datos.Precio };
    return Results.NoContent();                       // 204
});

app.MapDelete("/productos/{id}", (int id) =>
    productos.RemoveAll(p => p.Id == id) > 0 ? Results.NoContent() : Results.NotFound());

record Producto(int Id, string Nombre, decimal Precio);
record CrearProducto(string Nombre, decimal Precio);    // DTO: lo que el cliente puede enviar`,
      },
      {
        type: "term",
        term: "DTO (objeto de transferencia de datos)",
        definition: "una clase o record pensada solo para lo que entra o sale de la API. Define exactamente qué campos puede enviar o recibir el cliente.",
      },
      {
        type: "p",
        text: "Fíjate que para crear no se recibe un `Producto`, sino un `CrearProducto` sin `Id`. El cliente no debe elegir el id: lo asigna el servidor. Separar lo que entra (DTO de entrada), lo que sale (DTO de salida) y lo que guardas internamente es una costumbre que te va a proteger de muchos errores de seguridad.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La lista en memoria es solo para aprender: se borra al reiniciar la app y no es segura cuando llegan muchas peticiones a la vez. Nunca la uses así en producción.",
      },
      {
        type: "try",
        prompt: "Agrega un endpoint `GET /productos/baratos` que devuelva los productos de menos de 3000. Pista: usa LINQ con `Where`.",
        answer: "Por ejemplo: `app.MapGet(\"/productos/baratos\", () => TypedResults.Ok(productos.Where(p => p.Precio < 3000m)));`. Responde 200 con la lista filtrada (vacía si no hay ninguno: una lista vacía no es un 404).",
      },
      {
        type: "check",
        question: "La app intenta borrar `DELETE /productos/99` y ese producto no existe. ¿Qué debería responder tu API?",
        options: [
          "500, porque ocurrió un error al buscar el producto en la base.",
          "404, porque el recurso que se quiere borrar no existe.",
          "200 con una lista vacía.",
        ],
        answer: 1,
        explanation: "No es un fallo del servidor (500): el servidor funciona bien, pero lo pedido no existe. 404 le dice eso al cliente sin ambigüedad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya tiene cinco endpoints. ¿Qué pasa si alguien pide `/productos/ofertas`? ¿Lo atiende `/productos/{id}` con «ofertas» como id? En la próxima lección vas a ver cómo decide ASP.NET Core qué endpoint atiende cada dirección.",
      },
    ],
    keyTakeaways: [
      "Cada operación del CRUD tiene su verbo HTTP y su código de éxito: 200, 201 o 204.",
      "`TypedResults` devuelve el código correcto y `Results<A, B>` declara las respuestas posibles.",
      "Al crear, responde 201 con `Location`; si el recurso no existe, 404.",
      "Recibe y devuelve DTOs: el cliente solo envía los campos que le corresponde elegir.",
    ],
  },
  {
    slug: "aspnet-rutas-y-restricciones",
    title: "Rutas, restricciones y grupos",
    summary: "Diseña rutas con parámetros y restricciones, predice qué endpoint atiende cada dirección y agrupa endpoints con MapGroup para no repetir código.",
    skillId: "aspnet",
    level: "principiante",
    minutes: 8,
    module: "Construir una API",
    objective: "diseñar plantillas de ruta con parámetros y restricciones, predecir qué endpoint gana y agrupar endpoints con `MapGroup`.",
    blocks: [
      {
        type: "p",
        text: "Tu API tiene `GET /productos/{id}` y ahora el equipo de marketing quiere `GET /productos/ofertas`. Alguien pregunta: «¿no va a pensar que `ofertas` es un id?». Es una buena pregunta. Para responderla tienes que saber cómo elige ASP.NET Core el endpoint de cada petición.",
      },
      {
        type: "term",
        term: "Plantilla de ruta",
        definition: "el patrón de dirección de un endpoint, como `/productos/{id}`. Las partes fijas deben coincidir letra por letra; las partes entre llaves son parámetros que aceptan valores.",
      },
      {
        type: "term",
        term: "Restricción de ruta",
        definition: "una condición sobre un parámetro, escrita después de dos puntos: `{id:int}` solo coincide si el valor es un número entero.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el clasificador de cartas de un correo. Un casillero dice «Calle Mitre 120» (dirección exacta) y otro dice «Calle Mitre, cualquier número». Una carta para Mitre 120 va al casillero exacto, aunque el otro también le sirva. El routing hace lo mismo: gana la coincidencia más específica.",
      },
      { type: "h2", text: "Quién gana cuando varias rutas coinciden" },
      {
        type: "code",
        lang: "csharp",
        code: `app.MapGet("/productos/ofertas", () => "las ofertas");        // literal
app.MapGet("/productos/{id:int}", (int id) => $"producto {id}"); // número
app.MapGet("/productos/{slug}", (string slug) => $"por nombre: {slug}");
app.MapGet("/productos/{id:int}/resenas/{pagina:int?}", (int id, int? pagina) =>
    $"reseñas de {id}, página {pagina ?? 1}");                  // parámetro opcional
app.MapGet("/archivos/{**ruta}", (string ruta) => ruta);         // comodín: todo lo que siga`,
        caption: "Cinco plantillas. El orden en que las registras no cambia quién gana.",
      },
      {
        type: "list",
        items: [
          "Una parte **literal** (`ofertas`) gana a un parámetro (`{slug}`).",
          "Un parámetro **con restricción** (`{id:int}`) gana a uno sin restricción.",
          "Un parámetro **comodín** (`{**ruta}`) es lo menos específico: atrapa lo que nadie más atendió.",
          "Si dos rutas empatan de verdad, la app lanza un error de ambigüedad al recibir la petición.",
        ],
      },
      {
        type: "check",
        question: "Con las rutas del ejemplo, llega `GET /productos/42`. ¿Qué endpoint responde?",
        options: [
          "`/productos/{slug}`, porque se registró después y la última ruta registrada gana.",
          "`/productos/{id:int}`, porque 42 es entero y un parámetro con restricción es más específico.",
          "Ninguno: hay dos rutas que coinciden con `/productos/42` y la app responde un error.",
        ],
        answer: 1,
        explanation: "Los dos coinciden, pero `{id:int}` es más específico que `{slug}`. El orden de registro no importa: el routing compara qué tan específicas son las plantillas.",
      },
      { type: "h2", text: "Restricciones útiles y su trampa" },
      {
        type: "compare",
        caption: "Algunas restricciones de ruta",
        columns: ["Coincide con", "No coincide con"],
        rows: [
          { label: "`{id:int}`", values: ["`/pedidos/15`", "`/pedidos/abc`"] },
          { label: "`{id:guid}`", values: ["`/pedidos/3f2a…` (un GUID)", "`/pedidos/15`"] },
          { label: "`{codigo:length(6)}`", values: ["`/cupones/VERANO`", "`/cupones/AB`"] },
          { label: "`{pagina:int?}`", values: ["`/resenas` y `/resenas/2`", "`/resenas/dos`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las restricciones sirven para **elegir** la ruta, no para validar datos. Si alguien pide `/productos/abc` y solo tienes `{id:int}`, recibe un 404 «no existe», no un 400 que explique el error. Para reglas como «el precio debe ser positivo» usa validación, que verás en dos lecciones.",
      },
      {
        type: "p",
        text: "Unas costumbres que facilitan la vida de quien usa tu API: sustantivos en plural (`/productos`, no `/getProducto`), jerarquía cuando un recurso pertenece a otro (`/clientes/7/pedidos`) y una versión en la ruta desde el principio (`/api/v1/...`), para poder cambiar la API sin romper apps viejas.",
      },
      { type: "h2", text: "Agrupar endpoints con MapGroup" },
      {
        type: "p",
        text: "Cuando varios endpoints comparten el inicio de la ruta, repetir `/api/v1/productos` en cada uno es tedioso y fácil de equivocar. `MapGroup` crea un grupo con un prefijo común. Todo lo que configures en el grupo, como etiquetas para la documentación o reglas de seguridad, se aplica a cada endpoint de adentro.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `var productos = app.MapGroup("/api/v1/productos")
    .WithTags("Productos");                 // etiqueta para la documentación

productos.MapGet("/", ListarProductos);            // GET /api/v1/productos
productos.MapGet("/{id:int}", ObtenerProducto);   // GET /api/v1/productos/7
productos.MapPost("/", CrearProducto);             // POST /api/v1/productos

// En proyectos grandes, cada recurso en su archivo:
// public static RouteGroupBuilder MapProductos(this WebApplication app) { ... }`,
      },
      {
        type: "try",
        prompt: "Diseña las rutas para que un cliente vea sus pedidos y el detalle de uno. Escribe las dos plantillas con restricciones.",
        answer: "Una opción: `GET /api/v1/clientes/{clienteId:int}/pedidos` para la lista y `GET /api/v1/clientes/{clienteId:int}/pedidos/{pedidoId:int}` para el detalle. Plural, jerarquía y versión. En una lección posterior vas a ver por qué, además, hay que comprobar que el cliente que pide sea el dueño de esos pedidos.",
      },
      {
        type: "check",
        question: "Tienes solo la ruta `/pedidos/{id:int}`. Un cliente pide `/pedidos/doce`. ¿Qué recibe?",
        options: [
          "400 Bad Request con un mensaje «id debe ser un número».",
          "404 Not Found, porque ninguna ruta coincide.",
          "200 con el pedido 12.",
        ],
        answer: 1,
        explanation: "La restricción hace que la ruta no coincida, y si ninguna ruta coincide la respuesta es 404. Las restricciones no producen mensajes de validación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El id viaja en la ruta, pero los datos de un producto nuevo viajan en el cuerpo de la petición y un filtro de búsqueda en la query string. En la próxima lección vas a ver de dónde saca ASP.NET Core cada parámetro de tus endpoints.",
      },
    ],
    keyTakeaways: [
      "El routing elige la ruta más específica: literal gana a parámetro, y parámetro con restricción gana a uno sin ella.",
      "El orden de registro no decide quién gana.",
      "Las restricciones eligen rutas, no validan: si no coincide, la respuesta es 404.",
      "`MapGroup` comparte prefijo y configuración entre endpoints relacionados.",
    ],
    practice: ["aspnet-coincidencia-de-rutas"],
  },
  {
    slug: "aspnet-model-binding",
    title: "De la petición a tus parámetros: model binding",
    summary: "De dónde salen los parámetros de un endpoint (ruta, query, cabeceras, cuerpo o servicios) y cómo evitar que un cliente cambie campos que no debe.",
    skillId: "aspnet",
    level: "principiante",
    minutes: 8,
    module: "Construir una API",
    objective: "decir de dónde sale cada parámetro de un endpoint (ruta, query, cabecera, cuerpo o servicios) y evitar el over-posting con DTOs.",
    blocks: [
      {
        type: "p",
        text: "Una petición HTTP trae datos en varios lugares a la vez: el id del producto en la ruta, la página en la query string, una versión en una cabecera y el producto nuevo en el cuerpo como JSON. Tu endpoint solo declara parámetros con tipos, y alguien tiene que ir a buscar cada valor al lugar correcto y convertirlo.",
      },
      {
        type: "term",
        term: "Model binding",
        definition: "el trabajo que hace ASP.NET Core de leer los datos de la petición y convertirlos en los parámetros tipados de tu endpoint, como `int id` o `CrearProducto datos`.",
      },
      {
        type: "term",
        term: "Query string",
        definition: "la parte de la dirección después del signo `?`, con pares nombre=valor: en `/productos?pagina=2&orden=precio` hay dos valores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un asistente que recibe un paquete y lo desarma por ti: la etiqueta del frente (ruta), las notas pegadas al costado (query y cabeceras) y el contenido de la caja (cuerpo). Tú solo dices «necesito el número de pedido y el contenido», y te los entrega ordenados.",
      },
      { type: "h2", text: "De dónde sale cada parámetro" },
      {
        type: "code",
        lang: "csharp",
        code: `app.MapPut("/tiendas/{tiendaId:int}/productos/{sku}", async (
    int tiendaId,                              // de la ruta (aparece en la plantilla)
    string sku,                                // de la ruta
    bool notificar,                            // de la query: ?notificar=true
    [FromHeader(Name = "If-Match")] string? version,   // de una cabecera
    ActualizarProducto cuerpo,                 // del cuerpo JSON (tipo complejo)
    IProductoService servicio,                 // de los servicios de la app
    CancellationToken ct) =>                   // se cancela si el cliente se va
{
    var ok = await servicio.ActualizarAsync(tiendaId, sku, cuerpo, version, ct);
    return ok ? Results.NoContent() : Results.NotFound();
});`,
        caption: "Siete parámetros, cinco orígenes distintos. ASP.NET Core deduce casi todos solo.",
      },
      {
        type: "list",
        items: [
          "Si el nombre aparece en la plantilla de ruta, sale de la **ruta**.",
          "Los tipos simples restantes (`int`, `bool`, `string`) salen de la **query string**.",
          "Un tipo complejo (un record o clase) sale del **cuerpo** JSON. Solo puede haber uno por endpoint.",
          "Si el tipo está registrado como servicio, lo entrega la app. Lo verás en la lección de inyección de dependencias.",
        ],
      },
      {
        type: "p",
        text: "Cuando quieras dejarlo explícito, o el origen no se puede deducir, usa atributos: `[FromRoute]`, `[FromQuery]`, `[FromHeader]`, `[FromBody]` y `[FromServices]`. Las cabeceras siempre necesitan `[FromHeader]`, porque si no ASP.NET Core buscaría el valor en la query.",
      },
      {
        type: "check",
        question: "Un endpoint `app.MapGet(\"/productos/{categoria}\", (string categoria, int pagina) => ...)` recibe `GET /productos/cafe?pagina=3`. ¿De dónde sale cada valor?",
        options: [
          "Los dos de la query string, porque la ruta solo sirve para elegir el endpoint.",
          "`categoria` de la ruta (\"cafe\") y `pagina` de la query (3).",
          "`categoria` del cuerpo y `pagina` de la ruta.",
        ],
        answer: 1,
        explanation: "`categoria` aparece en la plantilla, así que sale de la ruta. `pagina` es un tipo simple que no está en la plantilla, así que sale de la query string.",
      },
      { type: "h2", text: "Agrupar filtros con [AsParameters]" },
      {
        type: "p",
        text: "Un buscador de productos puede tener página, tamaño, orden y categoría. Seis parámetros sueltos ensucian la firma. Con `[AsParameters]` los agrupas en un record y cada propiedad se enlaza igual que si fuera un parámetro suelto.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `record FiltroProductos(int Pagina = 1, int Tamano = 20, string? Orden = null);

app.MapGet("/productos", ([AsParameters] FiltroProductos f) =>
    $"página {f.Pagina}, de a {f.Tamano}, orden {f.Orden ?? "ninguno"}");
// GET /productos?pagina=2&orden=precio → página 2, de a 20, orden precio`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Los tipos de valor siempre tienen un valor por defecto. Si el cliente no envía `Edad` en el JSON y la propiedad es `int`, llega `0`, no «vacío». Si necesitas distinguir «no lo mandó» de «mandó cero», usa `int?`.",
      },
      { type: "h2", text: "El peligro del over-posting" },
      {
        type: "term",
        term: "Over-posting",
        definition: "cuando el cliente envía campos extra que no debería poder cambiar, y la API los acepta porque el cuerpo se enlazó directo a una clase con esos campos.",
      },
      {
        type: "p",
        text: "Imagina un endpoint de «editar perfil» que recibe directamente la clase `Usuario`, la misma que guardas en la base. Esa clase tiene `EsAdmin`. Un usuario curioso agrega `\"esAdmin\": true` al JSON y el model binding lo asigna sin dudar. Ahora es administrador. La solución es simple: cada operación recibe un DTO con **solo** los campos que el cliente puede tocar.",
      },
      {
        type: "try",
        prompt: "Un endpoint de «cambiar dirección de envío» hoy recibe la clase `Pedido` completa (con `Total`, `Estado` y `ClienteId`). Escribe el DTO que debería recibir.",
        answer: "Algo como `record CambiarDireccion(string Calle, string Ciudad, string CodigoPostal);`. El id del pedido viaja en la ruta y el endpoint copia solo esos tres campos al pedido. Así nadie puede cambiar el total, el estado ni el dueño enviando campos extra.",
      },
      {
        type: "check",
        question: "Tu endpoint `PUT /usuarios/me` recibe un `Usuario` (con `Nombre`, `Email` y `Rol`) y lo guarda tal cual. ¿Cuál es el arreglo correcto?",
        options: [
          "Revisar en el frontend que el formulario no tenga el campo `Rol`, para que nadie pueda enviarlo.",
          "Recibir un DTO `EditarPerfil(string Nombre, string Email)` y copiar solo esos campos.",
          "Cambiar el método a `POST`.",
        ],
        answer: 1,
        explanation: "El frontend no protege nada: cualquiera puede llamar a tu API con otra herramienta y agregar `Rol`. Lo que protege es que la API ni siquiera tenga dónde poner ese campo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya recibes los datos en parámetros tipados. Pero que algo llegue como `int` no significa que tenga sentido: una edad de -5 o un email «hola» también son válidos para el binder. En la próxima lección vas a validar la entrada.",
      },
    ],
    keyTakeaways: [
      "El model binding llena tus parámetros desde la ruta, la query, las cabeceras, el cuerpo o los servicios.",
      "Lo que está en la plantilla sale de la ruta; tipos simples, de la query; un tipo complejo, del cuerpo.",
      "Usa `[FromHeader]` para cabeceras y `[AsParameters]` para agrupar filtros.",
      "Cada operación recibe un DTO con solo los campos que el cliente puede cambiar: así evitas el over-posting.",
    ],
  },
  {
    slug: "aspnet-validacion-de-entrada",
    title: "Validar la entrada",
    summary: "Valida los datos que llegan a tu API con DataAnnotations o FluentValidation y responde un 400 claro con los errores de cada campo.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 9,
    module: "Construir una API",
    objective: "validar un DTO con DataAnnotations o FluentValidation y responder un 400 con los errores por campo.",
    blocks: [
      {
        type: "p",
        text: "El formulario de registro de tu app ya revisa que el email tenga arroba. Pero alguien llama a tu API directamente con una herramienta como `curl` y manda edad -5, nombre vacío y contraseña «123». Si tu API lo acepta, esos datos terminan en la base y rompen pantallas, reportes y facturas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La validación del frontend es como el cartel «solo personal autorizado» en una puerta: ayuda a la gente honesta, pero no detiene a nadie. La validación del servidor es la cerradura. Necesitas las dos cosas, pero solo una protege.",
      },
      {
        type: "term",
        term: "DataAnnotations",
        definition: "atributos de .NET que pones sobre las propiedades para declarar reglas, como `[Required]` (obligatorio) o `[Range(18, 120)]` (entre 18 y 120).",
      },
      { type: "h2", text: "Reglas con atributos" },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddValidation();   // .NET 10: activa la validación en Minimal APIs

public record RegistroUsuario
{
    [Required, StringLength(50, MinimumLength = 2)] public required string Nombre { get; init; }
    [Required, EmailAddress] public required string Email { get; init; }
    [Range(18, 120)] public int Edad { get; init; }
    [Required, MinLength(12)] public required string Contrasena { get; init; }
}

app.MapPost("/registro", (RegistroUsuario r) => TypedResults.Created($"/usuarios/{r.Email}"));`,
        caption: "Si alguna regla falla, el endpoint ni se ejecuta: la API responde 400.",
      },
      {
        type: "p",
        text: "Desde .NET 10, `AddValidation()` hace que las Minimal APIs revisen estos atributos antes de llamar a tu código. Si hay errores, responden un 400 con todos los problemas juntos. En versiones anteriores había que hacerlo a mano o con una biblioteca, y en los controladores (que verás pronto) funciona automáticamente desde siempre.",
      },
      {
        type: "term",
        term: "ValidationProblemDetails",
        definition: "el formato estándar de respuesta de error de validación: un JSON con un título, el código 400 y un diccionario `errors` con los mensajes de cada campo.",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "Edad": ["The field Edad must be between 18 and 120."],
    "Contrasena": ["The field Contrasena must be a string or array type with a minimum length of '12'."]
  }
}`,
        caption: "Lo que recibe la app: puede marcar en rojo cada campo con su mensaje.",
      },
      {
        type: "check",
        question: "Tu app móvil ya valida todos los campos antes de enviarlos. ¿Hace falta validar en la API?",
        options: [
          "No: si la app valida, los datos siempre llegan bien, y validar dos veces solo agrega latencia.",
          "Sí: cualquiera puede llamar a la API sin pasar por la app, así que la API debe validar por su cuenta.",
          "Solo si la API es pública en internet; en una API para tu propia app alcanza con la app.",
        ],
        answer: 1,
        explanation: "La API no puede saber si la petición vino de tu app, de una versión vieja o de alguien con `curl`. La validación del cliente mejora la experiencia; la del servidor protege los datos.",
      },
      { type: "h2", text: "Reglas que necesitan consultar algo" },
      {
        type: "p",
        text: "«El email no puede estar repetido» no se puede expresar con un atributo: hay que consultar la base de datos. Para reglas así, muchos equipos usan **FluentValidation**, una biblioteca muy popular que escribe las reglas como código y puede usar servicios de la app.",
      },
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
        RuleFor(x => x.Contrasena).MinimumLength(12).Matches("[0-9]").WithMessage("Incluye un número");
    }
}
// En el endpoint: var r = await validador.ValidateAsync(datos, ct);
// if (!r.IsValid) return Results.ValidationProblem(r.ToDictionary());`,
      },
      {
        type: "compare",
        caption: "Tres niveles de validación",
        columns: ["Ejemplo", "Dónde va"],
        rows: [
          { label: "Formato", values: ["Email con arroba, edad entre 18 y 120", "Atributos en el DTO"] },
          { label: "Contexto", values: ["El email no está registrado, hay stock", "Un validador o servicio que consulta datos"] },
          { label: "Reglas del negocio", values: ["Un pedido pagado no se puede editar", "La propia clase del dominio, siempre"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los mensajes de error deben decir qué campo falló y por qué («debe tener al menos 12 caracteres»), pero nunca detalles internos como nombres de tablas, consultas SQL o trazas del servidor. Esa información ayuda a un atacante.",
      },
      {
        type: "try",
        prompt: "Para un DTO `CrearProducto(Nombre, Precio, Stock)`, escribe en palabras una regla de formato y una de contexto.",
        answer: "Formato: `Nombre` obligatorio de 2 a 100 caracteres, `Precio` mayor que 0, `Stock` de 0 en adelante (atributos). Contexto: no puede existir otro producto con el mismo nombre en esa tienda (necesita consultar la base, va en un validador o servicio).",
      },
      {
        type: "check",
        question: "Quieres impedir que se registren dos usuarios con el mismo email. ¿Dónde pones esa regla?",
        options: [
          "En un atributo `[EmailAddress]` sobre la propiedad, que revisa que el email no esté repetido.",
          "En una restricción de ruta como `{email:unique}`, que rechaza los duplicados antes del endpoint.",
          "En un validador o servicio que consulta la base, y además en un índice único de la base de datos.",
        ],
        answer: 2,
        explanation: "`[EmailAddress]` solo revisa el formato. Saber si ya existe exige consultar datos. Y como dos registros pueden llegar al mismo tiempo, el índice único en la base es la última defensa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los errores de validación ya responden con un formato claro. Pero ¿qué pasa cuando algo falla dentro de tu código, como una excepción inesperada? En la próxima lección harás que todos los errores de la API respondan con el mismo formato.",
      },
    ],
    keyTakeaways: [
      "La validación del frontend no protege: la API siempre valida por su cuenta.",
      "Con DataAnnotations y `AddValidation()` (.NET 10) las Minimal APIs responden 400 antes de ejecutar tu código.",
      "El 400 de validación usa `ValidationProblemDetails`, con los errores de cada campo.",
      "Formato en el DTO, contexto con validadores o servicios, reglas del negocio en el dominio.",
    ],
    practice: ["aspnet-validacion-de-dto"],
  },
  {
    slug: "aspnet-errores-con-problem-details",
    title: "Errores claros con ProblemDetails",
    summary: "Configura el manejo global de excepciones para que tu API responda errores uniformes con ProblemDetails, sin mostrar detalles internos.",
    skillId: "aspnet",
    level: "intermedio",
    minutes: 8,
    module: "Construir una API",
    objective: "configurar el manejo global de excepciones para que la API responda errores uniformes sin filtrar detalles internos.",
    blocks: [
      {
        type: "p",
        text: "Un endpoint intenta cobrar un pedido y el servicio de pagos no responde. Se lanza una excepción. Sin preparación, la app móvil recibe un 500 vacío y muestra «algo salió mal» sin pista alguna. Peor: en otra API mal configurada, el cliente recibe la traza completa del error, con nombres de clases y rutas del servidor.",
      },
      {
        type: "term",
        term: "Excepción no controlada",
        definition: "un error que se lanza en tu código y nadie atrapa con `try`/`catch`. Si llega hasta el framework, la petición termina con un 500.",
      },
      {
        type: "term",
        term: "ProblemDetails",
        definition: "un formato estándar de internet para describir errores de una API en JSON, con campos como `title`, `status` y `detail`. Así todos los errores se ven igual.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los formularios de reclamo de una aerolínea: siempre tienen los mismos casilleros (vuelo, motivo, fecha). Quien los procesa sabe dónde mirar. ProblemDetails es ese formulario para los errores de tu API: la app cliente siempre sabe dónde leer el código, el título y el detalle.",
      },
      { type: "h2", text: "El manejo global" },
      {
        type: "code",
        lang: "csharp",
        code: `builder.Services.AddProblemDetails();    // errores en formato ProblemDetails

var app = builder.Build();

app.UseExceptionHandler();   // atrapa excepciones no controladas → 500 ProblemDetails
app.UseStatusCodePages();    // 404 y otros errores sin cuerpo → también ProblemDetails`,
        caption: "Tres líneas para que todos los errores tengan el mismo formato.",
      },
      {
        type: "p",
        text: "`UseExceptionHandler` va primero en el pipeline, como viste en la lección del orden. Atrapa la excepción, la registra en los logs con todos sus detalles y responde al cliente un 500 con un JSON genérico. Los detalles quedan en tus logs, que solo ve tu equipo, y no en la respuesta.",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.6.1",
  "title": "An error occurred while processing your request.",
  "status": 500,
  "traceId": "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"
}`,
        caption: "El cliente recibe un título genérico y un `traceId` para que soporte encuentre el error en los logs.",
      },
      {
        type: "check",
        question: "Un usuario reporta «me salió un error 500 al pagar». ¿Qué dato de la respuesta te ayuda a encontrar qué pasó?",
        options: [
          "El `title`, que explica la causa exacta de la excepción y la línea del código donde ocurrió.",
          "El `traceId`, que identifica esa petición en tus logs, donde está la excepción completa.",
          "Ninguno: con un 500 no hay forma de saberlo.",
        ],
        answer: 1,
        explanation: "La respuesta no muestra la causa a propósito. El `traceId` es la llave: lo buscas en los logs y encuentras la excepción con su traza completa.",
      },
      { type: "h2", text: "Errores esperables con su propio código" },
      {
        type: "p",
        text: "No todos los errores son 500. Si el cliente pide comprar 10 unidades y hay 3, no falló el servidor: es un conflicto con el estado de los datos, un 409. Puedes traducir tus propias excepciones a códigos claros con un `IExceptionHandler`.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class StockHandler(IProblemDetailsService problemas) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception ex, CancellationToken ct)
    {
        if (ex is not StockInsuficienteException stock) return false;   // no es mío: sigue
        ctx.Response.StatusCode = StatusCodes.Status409Conflict;
        return await problemas.TryWriteAsync(new ProblemDetailsContext
        {
            HttpContext = ctx,
            ProblemDetails = { Title = "Stock insuficiente", Detail = stock.Message },
        });
    }
}
// En los servicios: builder.Services.AddExceptionHandler<StockHandler>();`,
      },
      {
        type: "compare",
        caption: "Qué código usar según el tipo de error",
        columns: ["Código", "Ejemplo"],
        rows: [
          { label: "Datos inválidos", values: ["400", "Edad negativa"] },
          { label: "No sabe quién eres", values: ["401", "Falta el token o expiró"] },
          { label: "Sabe quién eres, pero no puedes", values: ["403", "Un cliente intenta borrar un producto"] },
          { label: "No existe", values: ["404", "Pedido 99 inexistente"] },
          { label: "Choca con el estado actual", values: ["409", "No hay stock suficiente"] },
          { label: "Falló el servidor", values: ["500", "La base de datos no responde"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "En el entorno de desarrollo, ASP.NET Core muestra una página con la traza completa del error. Es muy útil en tu máquina y muy peligrosa en producción. Nunca fuerces esa página (`UseDeveloperExceptionPage`) fuera de desarrollo.",
      },
      {
        type: "try",
        prompt: "Tu API lanza `PedidoYaPagadoException` cuando alguien intenta editar un pedido pagado. ¿Qué código y qué título le darías en ProblemDetails?",
        answer: "409 Conflict, con un título como «El pedido ya fue pagado» y un detalle que diga que no se puede editar. No es 400 (los datos tienen buen formato) ni 500 (el servidor funciona bien): choca con el estado actual del pedido.",
      },
      {
        type: "check",
        question: "Un endpoint atrapa todas las excepciones con `catch (Exception ex)` y devuelve `Results.Ok(ex.ToString())`. ¿Qué problemas tiene?",
        options: [
          "Ninguno: el cliente recibe información útil para entender qué falló y reportarlo mejor.",
          "Responde 200 aunque falló, y además expone la traza interna del servidor al cliente.",
          "Solo que el mensaje está en inglés.",
        ],
        answer: 1,
        explanation: "Un 200 le dice al cliente que todo salió bien, así que puede creer que el pago se hizo. Y la traza revela detalles internos. Deja que el manejador global responda un 500 con ProblemDetails.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora escribiste todo con Minimal APIs. Muchos proyectos de empresas usan otro estilo: los controladores. En la próxima lección vas a aprender a leerlos y escribirlos, y a publicar la documentación de tu API.",
      },
    ],
    keyTakeaways: [
      "`AddProblemDetails` y `UseExceptionHandler` hacen que todos los errores respondan en un formato uniforme.",
      "Los detalles del error van a los logs; el cliente recibe un mensaje genérico y un `traceId`.",
      "Traduce tus excepciones esperables a códigos claros (409, 404) con `IExceptionHandler`.",
      "Nunca muestres la página de errores de desarrollo en producción.",
    ],
  },
];

export default lessons;
