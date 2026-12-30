import type { Lesson } from "../../types";

/** C#: Programas robustos y En producción (lecciones 17–24). Ver docs/curriculum/csharp.md */
const lessons: Lesson[] = [
  {
    slug: "csharp-excepciones",
    title: "Excepciones: cuando algo sale mal",
    summary: "Captura solo los errores que puedes manejar, relanza sin perder información, detecta desbordamientos con checked y crea tus propias excepciones.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 9,
    module: "Programas robustos",
    objective: "capturar excepciones concretas con `try`/`catch`, relanzarlas sin perder la traza y decidir cuándo conviene un método `Try` en lugar de una excepción.",
    blocks: [
      {
        type: "p",
        text: "Una calculadora en línea recibe «10 / 0». El programa se cierra y todos los usuarios conectados pierden su trabajo. Otro día, un `catch` vacío «arregla» un error escondiéndolo, y durante semanas se guardan datos incorrectos sin que nadie lo note. Las dos cosas son malas: manejar errores bien es un oficio.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un objeto que representa un error ocurrido al ejecutar, como dividir por cero o abrir un archivo que no existe. Si nadie la captura, el programa se detiene.",
      },
      {
        type: "term",
        term: "Traza de pila (stack trace)",
        definition: "la lista de métodos que se estaban ejecutando cuando ocurrió el error, con archivos y líneas. Es la pista principal para encontrar el bug.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una excepción es como una alarma de incendio que sube piso por piso. Si en un piso hay alguien entrenado para ese fuego (un `catch` adecuado), lo apaga ahí. Si no, la alarma sigue subiendo. Un `catch` vacío es apagar la alarma sin mirar si hay fuego.",
      },
      { type: "h2", text: "try, catch y finally" },
      {
        type: "code",
        lang: "csharp",
        code: `try
{
    string texto = File.ReadAllText("config.json");
    Usar(JsonSerializer.Deserialize<Config>(texto)!);
}
catch (FileNotFoundException)
{
    Usar(Config.PorDefecto);              // esperado y recuperable
}
catch (JsonException ex)
{
    throw new InvalidOperationException("config.json está mal escrito", ex);
}
finally { Console.WriteLine("Fin de la carga"); }   // se ejecuta siempre`,
      },
      {
        type: "p",
        text: "El `try` envuelve el código que puede fallar. Cada `catch` atrapa un tipo de excepción concreto y se revisan en orden. `finally` se ejecuta siempre, haya error o no. En el segundo `catch` se lanza una excepción nueva con un mensaje claro, y se pasa `ex` como **causa interna** para no perder el detalle original.",
      },
      {
        type: "check",
        question: "Dentro de un `catch (Exception ex)` quieres registrar el error y dejar que siga subiendo. ¿Qué escribes después de registrarlo?",
        options: [
          "`throw ex;`",
          "`throw;`",
          "`return;`",
        ],
        answer: 1,
        explanation: "`throw;` relanza la misma excepción conservando la traza original. `throw ex;` la reinicia desde esa línea y pierdes dónde ocurrió de verdad. `return` la tragaría.",
      },
      { type: "h2", text: "Excepción o método Try" },
      {
        type: "p",
        text: "Lanzar y capturar una excepción es lento comparado con un `if`, y además hace el código difícil de seguir. Por eso, para errores **esperables**, como un dato mal escrito por el usuario, .NET ofrece métodos `Try`: `int.TryParse`, `dict.TryGetValue`. Las excepciones quedan para lo realmente inesperado o para lo que no puedes resolver en ese lugar.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `long a = long.MaxValue, b = 2;
try
{
    long r = checked(a * b);            // checked: lanza si se pasa del rango
}
catch (OverflowException)
{
    Console.WriteLine("ERROR: desbordamiento");
}

if (!long.TryParse("12x", out long n))  // dato inválido: sin excepción
    Console.WriteLine("ERROR: no es un número");`,
        caption: "Sin checked, la multiplicación «da la vuelta» en silencio y devuelve un número incorrecto.",
      },
      {
        type: "list",
        items: [
          "`DivideByZeroException`: dividir un entero por 0.",
          "`OverflowException`: con `checked`, un resultado fuera del rango del tipo.",
          "`FormatException`: `Parse` con un texto que no es un número.",
          "`InvalidOperationException`: una operación que no tiene sentido en ese estado, como `Pop` de una pila vacía.",
        ],
      },
      {
        type: "try",
        prompt: "Tu programa procesa una expresión por línea. Si una línea falla, debe imprimir un error y seguir con la siguiente. ¿Dónde pones el `try/catch`: alrededor de todo el bucle o dentro?",
        answer: "Dentro del bucle, alrededor del procesamiento de cada línea. Si lo pones afuera, el primer error termina el bucle entero. Así cada línea tiene su propio manejo y las demás siguen funcionando.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `catch (Exception) { }` en medio de la lógica. Atrapa todo, incluso bugs que deberías ver, y el programa sigue con datos corruptos. Un `catch (Exception)` general solo tiene sentido en el borde de la aplicación, para registrar el error y responder algo genérico al usuario.",
      },
      {
        type: "check",
        question: "Un formulario pide la edad y el usuario escribe «treinta». ¿Cuál es la mejor forma de manejarlo?",
        options: [
          "`int.Parse` dentro de un `try` con `catch (Exception)`.",
          "`int.TryParse` y, si devuelve `false`, mostrar «ingresa un número».",
          "Dejar que el programa falle con la excepción para que el usuario aprenda a escribir bien.",
        ],
        answer: 1,
        explanation: "Un dato mal escrito es esperable, no excepcional. `TryParse` lo resuelve con un `if`, sin el costo ni la confusión de una excepción, y sin atrapar errores ajenos por accidente.",
      },
      { type: "h2", text: "Tus propias excepciones" },
      {
        type: "p",
        text: "Crea una excepción propia solo cuando quien llama necesite reaccionar distinto ante ese error. Hereda de `Exception`, termina el nombre en `Exception` y acepta un mensaje y una causa interna: `public class StockInsuficienteException(string msg) : Exception(msg);`. En la próxima lección verás cómo liberar archivos y conexiones aunque ocurra un error.",
      },
    ],
    keyTakeaways: [
      "Captura solo las excepciones que sabes manejar, del tipo más concreto posible.",
      "Relanza con `throw;` y envuelve pasando la causa interna para no perder la traza.",
      "Para errores esperables usa métodos `Try`; `checked` detecta desbordamientos.",
      "Un `catch (Exception)` general va solo en el borde de la aplicación.",
    ],
    practice: ["csharp-calculadora-rpn"],
  },
  {
    slug: "csharp-using-y-recursos",
    title: "using e IDisposable: liberar recursos",
    summary: "Libera archivos, conexiones y otros recursos con using y await using, implementa IDisposable y evita el error clásico con HttpClient.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 7,
    module: "Programas robustos",
    objective: "garantizar con `using` que un archivo o conexión se cierre aunque haya un error, y saber quién es responsable de liberarlo.",
    blocks: [
      {
        type: "p",
        text: "Un servicio funciona perfecto durante horas y de pronto empieza a fallar con «demasiadas conexiones abiertas». Al reiniciarlo, vuelve a andar… hasta la tarde. El culpable: cada petición abría una conexión a la base de datos y, si había un error, nunca la cerraba. El recolector de basura libera memoria, pero no cierra conexiones a tiempo.",
      },
      {
        type: "term",
        term: "Recurso",
        definition: "algo que tu programa toma prestado del sistema y debe devolver: un archivo abierto, una conexión a una base de datos o a la red. Hay una cantidad limitada.",
      },
      {
        type: "term",
        term: "IDisposable",
        definition: "la interfaz de los objetos que tienen un recurso que liberar. Tienen un método `Dispose()` que lo devuelve.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el carrito del supermercado. Si cada cliente se lo lleva y no lo devuelve, en unas horas no queda ninguno, aunque el estacionamiento esté lleno de carritos abandonados. `using` es la regla de devolver el carrito al salir, pase lo que pase.",
      },
      { type: "h2", text: "La sentencia using" },
      {
        type: "code",
        lang: "csharp",
        code: `using (var lector = new StreamReader("ventas.csv"))
{
    Console.WriteLine(lector.ReadLine());
}   // aquí se llama a lector.Dispose(), aunque haya habido un error

// Forma corta: se libera al terminar el método o bloque actual
using var archivo = File.OpenRead("datos.bin");

// Para recursos asíncronos: await using llama a DisposeAsync
await using var conexion = new NpgsqlConnection(cadenaDeConexion);
await conexion.OpenAsync();`,
      },
      {
        type: "p",
        text: "`using` garantiza que `Dispose` se llame al salir del bloque, incluso si se lanza una excepción: por dentro es un `try/finally`. La forma corta, `using var`, libera al final del bloque donde la declaraste y evita llaves extra. `await using` es lo mismo para recursos que se cierran de forma asíncrona.",
      },
      {
        type: "check",
        question: "Dentro de un `using var conexion = …`, una consulta lanza una excepción. ¿Qué pasa con la conexión?",
        options: [
          "Queda abierta hasta que el recolector de basura pase y libere el objeto.",
          "Se cierra: `using` llama a `Dispose` aunque haya una excepción, y la excepción sigue.",
          "Se cierra solo si capturas la excepción en un `catch` dentro del mismo bloque `using`.",
        ],
        answer: 1,
        explanation: "`using` funciona como un `finally`: se ejecuta siempre. No atrapa la excepción, solo garantiza la limpieza antes de que siga subiendo.",
      },
      { type: "h2", text: "Quién libera qué" },
      {
        type: "p",
        text: "La regla es la **propiedad**: quien crea el recurso lo libera. Si un método recibe un `Stream` por parámetro, normalmente no lo cierra, porque no es suyo. En aplicaciones ASP.NET Core, los servicios que recibes por el constructor los crea y libera el framework: no llames a `Dispose` sobre ellos.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `using (new Cronometro("reporte")) { GenerarReporte(); }

public sealed class Cronometro(string nombre) : IDisposable
{
    private readonly Stopwatch _sw = Stopwatch.StartNew();
    private bool _liberado;

    public void Dispose()
    {
        if (_liberado) return;          // llamar dos veces no debe romper nada
        _liberado = true;
        Console.WriteLine($"{nombre}: {_sw.ElapsedMilliseconds} ms");
    }
}`,
        caption: "Una clase propia que implementa IDisposable: Dispose debe poder llamarse varias veces.",
      },
      {
        type: "try",
        prompt: "Tu clase `ExportadorCsv` crea un `StreamWriter` en su constructor y lo usa en sus métodos. ¿Qué debería implementar `ExportadorCsv` y qué hace su `Dispose`?",
        answer: "`ExportadorCsv` debería implementar `IDisposable`, porque es dueña de un recurso. Su `Dispose` llama a `_writer.Dispose()`. Así quien use el exportador puede escribir `using var exp = new ExportadorCsv(…)` y todo se libera en cadena.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Caso famoso: `HttpClient` implementa `IDisposable`, pero crear uno nuevo con `using` en cada petición agota las conexiones del sistema bajo carga. Reutiliza una sola instancia o, en ASP.NET Core, pide los clientes a `IHttpClientFactory`.",
      },
      {
        type: "check",
        question: "Un método recibe un `Stream` abierto por parámetro, lee los primeros bytes y devuelve el tipo de archivo. ¿Debe cerrar el stream?",
        options: [
          "Sí, siempre hay que cerrar los streams con `using`, sin importar quién los abrió.",
          "No: el stream no es suyo. Lo creó quien llama, y esa parte decide cuándo cerrarlo.",
          "Solo si el archivo es grande, porque un stream abierto ocupa memoria mientras dure.",
        ],
        answer: 1,
        explanation: "Si el método lo cerrara, quien llama no podría seguir usándolo. La regla de propiedad dice que libera quien creó el recurso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las conexiones, los archivos y la red tienen algo en común: hacen esperar a tu programa. La próxima lección muestra cómo esperar sin bloquear con `async` y `await`, una de las ideas más importantes del C# profesional.",
      },
    ],
    keyTakeaways: [
      "Los recursos (archivos, conexiones) son limitados y hay que devolverlos.",
      "`using` y `await using` llaman a `Dispose` aunque haya una excepción.",
      "Libera quien crea el recurso; no cierres lo que recibiste por parámetro.",
      "No crees un `HttpClient` por petición: reutilízalo o usa `IHttpClientFactory`.",
    ],
  },
  {
    slug: "csharp-async-await-y-tasks",
    title: "async y await: esperar sin bloquear",
    summary: "Entiende qué hace await, escribe métodos async que devuelven Task, lanza tareas en paralelo con Task.WhenAll y evita .Result y async void.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 9,
    module: "Programas robustos",
    objective: "escribir métodos `async` que esperan operaciones lentas sin bloquear, y combinar varias esperas con `Task.WhenAll`.",
    blocks: [
      {
        type: "p",
        text: "Una API de delivery consulta tres servicios para mostrar un pedido: el restaurante, el repartidor y el pago. Cada uno tarda medio segundo. El código los pide uno tras otro, y mientras espera, el hilo que atiende la petición queda bloqueado sin hacer nada. Con mucha gente, el servidor se queda sin hilos y deja de responder.",
      },
      {
        type: "term",
        term: "Hilo",
        definition: "una línea de ejecución dentro de tu programa. Un servidor tiene una cantidad limitada de hilos para atender peticiones; si quedan todos esperando, no atiende a nadie más.",
      },
      {
        type: "term",
        term: "Task",
        definition: "un objeto que representa una operación que va a terminar en el futuro, como una consulta a la red. `Task<T>` además trae un resultado de tipo `T` cuando termina.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mozo de restaurante. Uno malo toma tu pedido y se queda parado en la cocina hasta que el plato está listo. Uno bueno deja el pedido, atiende otras mesas y vuelve cuando el plato sale. `await` es el mozo bueno: mientras la operación espera, el hilo atiende otra cosa.",
      },
      { type: "h2", text: "Qué hace await" },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class ServicioClima
{
    private static readonly HttpClient Http = new();   // una sola instancia, reutilizada

    public async Task<string> ObtenerClimaAsync(string ciudad)
    {
        string json = await Http.GetStringAsync($"https://api.ejemplo.com/clima?c={ciudad}");
        return json;
    }
}

// Quien lo usa: string clima = await servicio.ObtenerClimaAsync("Bogotá");`,
        caption: "Por convención, los métodos asíncronos terminan en Async.",
      },
      {
        type: "p",
        text: "`async` marca un método que usa `await`. Al llegar a `await`, si la operación todavía no terminó, el método se pausa y **devuelve el control**; el hilo queda libre. Cuando llega la respuesta, el método sigue desde esa línea. El método devuelve `Task<string>`: una promesa de que habrá un `string`. Quien lo llama, lo espera con `await`.",
      },
      {
        type: "check",
        question: "¿Qué pasa con el hilo mientras se ejecuta `await http.GetStringAsync(url)` y la respuesta todavía no llegó?",
        options: [
          "Queda bloqueado esperando la respuesta, sin poder atender nada más.",
          "Queda libre para otro trabajo; cuando llega la respuesta, el método sigue.",
          "Se crea un hilo nuevo que espera en su lugar mientras el original sigue.",
        ],
        answer: 1,
        explanation: "Esa es la idea central: esperar la red no ocupa ningún hilo. Por eso un servidor con `async` atiende muchísimas más peticiones con los mismos recursos.",
      },
      { type: "h2", text: "Esperar varias cosas a la vez" },
      {
        type: "code",
        lang: "csharp",
        code: `Task<Restaurante> tRest = _restaurantes.BuscarAsync(pedido.RestauranteId);
Task<Repartidor> tRep = _repartidores.BuscarAsync(pedido.RepartidorId);
Task<Pago> tPago = _pagos.BuscarAsync(pedido.PagoId);

await Task.WhenAll(tRest, tRep, tPago);   // las tres corren a la vez

var vista = new VistaPedido(tRest.Result, tRep.Result, tPago.Result); // ya terminaron`,
      },
      {
        type: "p",
        text: "Llamar a un método `Async` sin `await` arranca la operación y te da la `Task`. Así las tres consultas corren al mismo tiempo, y `Task.WhenAll` espera a que terminen todas: el total tarda lo que la más lenta, no la suma. Después de `WhenAll`, leer `.Result` es seguro porque las tareas ya terminaron.",
      },
      {
        type: "diagram",
        caption: "Con WhenAll, las tres esperas se superponen: tardas lo que la más lenta.",
        layout: "flow",
        nodes: [
          { label: "Arrancar 3 tareas", sub: "sin await todavía" },
          { label: "Task.WhenAll", sub: "espera a todas", highlight: true },
          { label: "Leer resultados", sub: "ya están listos" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca bloquees una tarea sin terminar con `.Result` o `.Wait()`. En apps de escritorio puede congelar todo para siempre (lo que se llama un «deadlock»), y en servidores ocupa un hilo que podría estar atendiendo. La regla es «async de punta a punta»: si llamas a algo `async`, tu método también lo es.",
      },
      {
        type: "try",
        prompt: "Un compañero escribe `public async void GuardarAsync()` y una excepción dentro del método tira abajo el proceso sin que ningún `catch` la atrape. ¿Qué cambiarías?",
        answer: "Cambiar `async void` por `async Task`. Con `void`, quien llama no recibe ninguna tarea para esperar, así que no puede capturar sus errores. `async void` solo se usa en manejadores de eventos de interfaces gráficas, como el clic de un botón.",
      },
      {
        type: "check",
        question: "Tienes que descargar 3 archivos independientes. ¿Qué código es más rápido?",
        options: [
          "`await Bajar(a); await Bajar(b); await Bajar(c);`",
          "`await Task.WhenAll(Bajar(a), Bajar(b), Bajar(c));`",
          "`Bajar(a).Wait(); Bajar(b).Wait(); Bajar(c).Wait();`",
        ],
        answer: 1,
        explanation: "La primera espera cada descarga antes de empezar la siguiente. La tercera, además, bloquea el hilo. Con `WhenAll`, las tres corren a la vez y terminas cuando acaba la más lenta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Y si el usuario cierra la página mientras esperas? ¿Y si tienes que descargar 10.000 archivos, no 3? La próxima lección trata de cancelar operaciones y de limitar cuántas corren a la vez.",
      },
    ],
    keyTakeaways: [
      "`await` pausa el método sin bloquear el hilo; cuando la operación termina, sigue.",
      "Los métodos asíncronos devuelven `Task` o `Task<T>` y terminan en `Async`.",
      "Arranca operaciones independientes juntas y espéralas con `Task.WhenAll`.",
      "Nunca uses `.Result` o `.Wait()` sobre tareas sin terminar, ni `async void` fuera de eventos de UI.",
    ],
  },
  {
    slug: "csharp-cancelacion-y-concurrencia",
    title: "Cancelar y limitar: concurrencia con control",
    summary: "Cancela operaciones con CancellationToken, pon límites de tiempo, procesa muchos elementos con Parallel.ForEachAsync y distingue esperar de calcular.",
    skillId: "csharp",
    level: "avanzado",
    minutes: 9,
    module: "Programas robustos",
    objective: "cancelar operaciones asíncronas con `CancellationToken`, limitar cuántas corren a la vez y elegir entre `await` y paralelismo según el tipo de trabajo.",
    blocks: [
      {
        type: "p",
        text: "Un usuario pide un reporte pesado, se aburre y cierra la pestaña. El servidor sigue consultando la base de datos dos minutos más para nadie. Otro día, un proceso lanza 10.000 descargas a la vez con `Task.WhenAll` y el servicio de destino lo bloquea por exceso de pedidos. Asincronía sin control también causa problemas.",
      },
      {
        type: "term",
        term: "CancellationToken",
        definition: "una señal que se pasa de método en método para avisar «ya no hace falta, detente». Cada operación la revisa y termina antes si se activó.",
      },
      {
        type: "term",
        term: "Concurrencia",
        definition: "tener varias operaciones en curso al mismo tiempo. Puede ser esperando cosas (la red, el disco) o calculando en varios núcleos del procesador.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `CancellationToken` es como el botón de «cancelar pedido» de una app de comida. No apaga la cocina a la fuerza: le avisa al restaurante, que deja de preparar en cuanto puede. En .NET la cancelación es cooperativa: cada parte decide cuándo revisar la señal.",
      },
      { type: "h2", text: "Cancelar y poner límites de tiempo" },
      {
        type: "code",
        lang: "csharp",
        code: `using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5)); // se cancela a los 5 s

try
{
    string datos = await DescargarAsync(http, "https://api.ejemplo.com/reporte", cts.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Se agotó el tiempo");
}

static async Task<string> DescargarAsync(HttpClient http, string url, CancellationToken ct)
{
    return await http.GetStringAsync(url, ct);   // pasa el token hacia abajo
}`,
      },
      {
        type: "p",
        text: "`CancellationTokenSource` es quien da la orden; su `Token` es la señal que viaja. Aquí se cancela solo a los 5 segundos. El método recibe el token y lo pasa a `GetStringAsync`, que deja de esperar si se activa y lanza `OperationCanceledException`. En ASP.NET Core recibes un token que se activa cuando el cliente se desconecta.",
      },
      {
        type: "check",
        question: "Tu método recibe un `CancellationToken` pero llama a `db.Pedidos.ToListAsync()` sin pasárselo. El usuario cancela. ¿Qué pasa?",
        options: [
          "La consulta se detiene igual, porque el token cancela todo lo que corre en esa petición.",
          "La consulta sigue hasta terminar: la cancelación solo funciona si pasas el token.",
          "El programa da un error de compilación, porque el token recibido queda sin usar.",
        ],
        answer: 1,
        explanation: "La cancelación es cooperativa: si no pasas el token, esa operación no se entera. Por eso los métodos asíncronos profesionales reciben un `CancellationToken` y lo pasan a todo lo que llaman.",
      },
      { type: "h2", text: "Muchos elementos, con un límite" },
      {
        type: "code",
        lang: "csharp",
        code: `await Parallel.ForEachAsync(urls,
    new ParallelOptions { MaxDegreeOfParallelism = 8, CancellationToken = ct },
    async (url, token) =>
    {
        string html = await http.GetStringAsync(url, token);
        await GuardarAsync(url, html, token);
    });`,
        caption: "Procesa todas las URL, pero nunca más de 8 a la vez.",
      },
      {
        type: "p",
        text: "`Parallel.ForEachAsync` recorre la colección con un máximo de operaciones simultáneas. Así no saturas al servidor remoto ni a tu propio programa. Otra herramienta para lo mismo es `SemaphoreSlim`, un contador de «lugares disponibles» que esperas con `await semaforo.WaitAsync()` y liberas con `Release()`.",
      },
      {
        type: "compare",
        caption: "Esperar frente a calcular: dos problemas distintos",
        columns: ["Trabajo de espera", "Trabajo de cálculo"],
        rows: [
          { label: "Ejemplos", values: ["Consultar una API, leer la base de datos", "Redimensionar imágenes, comprimir archivos"] },
          { label: "Herramienta", values: ["`async`/`await`, `Task.WhenAll`", "`Parallel.For`, `Task.Run`"] },
          { label: "Qué gana", values: ["Hilos libres mientras esperas", "Usa varios núcleos del procesador"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Varias tareas que modifican la misma `List` o el mismo `Dictionary` a la vez corrompen los datos, a veces sin error visible. Usa `ConcurrentDictionary`, una versión del diccionario preparada para usarse desde varias tareas, protege el acceso con `SemaphoreSlim` o, mejor, haz que cada tarea devuelva su resultado y júntalos al final.",
      },
      {
        type: "try",
        prompt: "Tienes que generar miniaturas de 5.000 fotos que ya están en disco. ¿Es trabajo de espera o de cálculo? ¿Qué herramienta usarías?",
        answer: "Es sobre todo cálculo: procesar píxeles ocupa el procesador. Conviene `Parallel.ForEach` (o `Parallel.ForEachAsync` si también lees y escribes archivos de forma asíncrona), que reparte el trabajo entre los núcleos. `Task.WhenAll` con 5.000 tareas no aceleraría el cálculo.",
      },
      {
        type: "check",
        question: "Un compañero envuelve una consulta HTTP en `await Task.Run(() => http.GetStringAsync(url))` «para que sea más rápida». ¿Qué le dices?",
        options: [
          "Que está bien: `Task.Run` siempre acelera, porque reparte la consulta HTTP entre más hilos del sistema.",
          "Que no hace falta: la consulta ya es asíncrona y `Task.Run` solo ocupa otro hilo; sirve para cálculo.",
          "Que debería usar `.Result` en su lugar, que espera la respuesta sin crear tareas extra.",
        ],
        answer: 1,
        explanation: "La espera de red no necesita hilos. `Task.Run` mueve trabajo de procesador a otro hilo; usarlo con algo que ya es asíncrono agrega costo sin beneficio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribes código robusto y concurrente. Empieza la etapa final: lo que necesitas para trabajar en un equipo real. Lo primero es poder cambiar el código sin miedo, y para eso están los tests.",
      },
    ],
    keyTakeaways: [
      "La cancelación es cooperativa: recibe un `CancellationToken` y pásalo a todo lo que llames.",
      "`CancellationTokenSource` con un tiempo pone límites a operaciones lentas.",
      "Limita la concurrencia con `Parallel.ForEachAsync` o `SemaphoreSlim`.",
      "`await` es para esperar; `Parallel` y `Task.Run` son para cálculo en varios núcleos.",
    ],
  },
  {
    slug: "csharp-testing-con-xunit",
    title: "Tests con xUnit",
    summary: "Escribe tests automáticos con xUnit usando Fact y Theory, el patrón Arrange-Act-Assert, dobles de prueba y TimeProvider para controlar el tiempo.",
    skillId: "csharp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "crear un proyecto de tests, escribir tests con `[Fact]` y `[Theory]`, y diseñar clases que se puedan probar sin base de datos ni reloj real.",
    blocks: [
      {
        type: "p",
        text: "Cambias una línea en el cálculo de impuestos para arreglar un bug. Funciona. Una semana después descubres que rompiste los descuentos, que nadie había vuelto a probar a mano. En un equipo real, cada cambio puede romper algo lejano, y probar todo a mano cada vez es imposible.",
      },
      {
        type: "term",
        term: "Test automático",
        definition: "un pequeño programa que ejecuta tu código con datos conocidos y verifica que el resultado sea el esperado. Se corre en segundos, todas las veces que quieras.",
      },
      {
        type: "term",
        term: "xUnit",
        definition: "el framework de tests más usado en .NET moderno. Marca qué métodos son tests y ofrece `Assert` para verificar resultados.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Los tests son como la lista de control de un piloto antes de despegar. No confía en su memoria: revisa cada punto, siempre igual, cada vez. Si algo falla, lo sabe en tierra, no en el aire.",
      },
      { type: "h2", text: "Tu primer proyecto de tests" },
      {
        type: "code",
        lang: "bash",
        code: `dotnet new xunit -n Tienda.Tests            # proyecto de tests
dotnet add Tienda.Tests reference Tienda    # puede usar tu código
dotnet test                                 # compila y corre todos los tests`,
      },
      {
        type: "code",
        lang: "csharp",
        code: `public class CuentaBancariaTests
{
    [Fact]
    public void Retirar_SinSaldoSuficiente_DevuelveFalseYNoCambiaElSaldo()
    {
        var cuenta = new CuentaBancaria("Ana");            // Arrange: preparar
        cuenta.Depositar(100m);

        bool ok = cuenta.Retirar(150m);                    // Act: ejecutar

        Assert.False(ok);                                  // Assert: verificar
        Assert.Equal(100m, cuenta.Saldo);
    }
}`,
      },
      {
        type: "p",
        text: "`[Fact]` marca un test. El cuerpo sigue tres pasos: **Arrange** (preparar los datos), **Act** (ejecutar lo que pruebas) y **Assert** (verificar el resultado). El nombre describe el caso y lo esperado, así cuando falla sabes qué se rompió sin abrir el código. En `Assert.Equal`, primero va el valor esperado y después el real.",
      },
      {
        type: "check",
        question: "xUnit crea una instancia nueva de la clase de test para cada test. ¿Qué consecuencia tiene?",
        options: [
          "Los tests son más lentos y conviene tener pocos, agrupando varias pruebas en cada uno.",
          "Un test no puede dejarle datos «sucios» a otro en los campos de la clase: cada uno empieza limpio.",
          "No se pueden usar constructores en las clases de test, así que hay que preparar todo dentro de cada método.",
        ],
        answer: 1,
        explanation: "El constructor de la clase de test corre antes de cada test y prepara datos frescos. Así el orden en que corren los tests no cambia los resultados, salvo que uses variables `static` compartidas.",
      },
      { type: "h2", text: "Muchos casos, un solo test" },
      {
        type: "code",
        lang: "csharp",
        code: `[Theory]
[InlineData(0)]
[InlineData(-10)]
public void Depositar_MontoNoPositivo_Lanza(int monto)
{
    var cuenta = new CuentaBancaria("Ana");
    Assert.Throws<ArgumentException>(() => cuenta.Depositar(monto));
}`,
        caption: "[Theory] corre el mismo test una vez por cada [InlineData].",
      },
      {
        type: "p",
        text: "Para probar clases que dependen de cosas externas (una base de datos, un servicio de pagos, la hora actual), esas dependencias tienen que llegar por el constructor como interfaces. En el test le pasas una versión falsa, un **doble de prueba**, que controlas por completo. Librerías como NSubstitute o Moq los crean en una línea.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `// Código de producción
public sealed class Suscripciones(TimeProvider reloj)
{
    public bool EstaVigente(DateTimeOffset vence) => vence > reloj.GetUtcNow();
}

// En la clase de tests
[Fact]
public void EstaVigente_FechaPasada_DevuelveFalse()
{
    var reloj = new FakeTimeProvider(new DateTimeOffset(2026, 3, 1, 0, 0, 0, TimeSpan.Zero));
    var s = new Suscripciones(reloj);
    Assert.False(s.EstaVigente(reloj.GetUtcNow().AddDays(-1)));
}`,
        caption: "FakeTimeProvider viene en el paquete Microsoft.Extensions.TimeProvider.Testing.",
      },
      {
        type: "try",
        prompt: "Un test pasa de lunes a viernes y falla los fines de semana. ¿Qué sospechas y cómo lo arreglas?",
        answer: "El código usa la fecha real (`DateTime.Now`) y su comportamiento cambia según el día. La solución es inyectar `TimeProvider` en la clase y usar `FakeTimeProvider` en el test con una fecha fija. Un buen test da el mismo resultado siempre.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un test asíncrono debe ser `public async Task`, nunca `async void`: xUnit no podría esperarlo y lo daría por bueno aunque fallara. Y `Assert.ThrowsAsync` siempre lleva `await` delante.",
      },
      {
        type: "check",
        question: "¿Cuál de estos tests es más útil a largo plazo?",
        options: [
          "Uno que verifica que `Retirar` llamó internamente a un método privado `ValidarMonto` exactamente una vez.",
          "Uno que verifica que, al retirar más de lo que hay, el saldo no cambia y el método devuelve `false`.",
          "Uno que verifica que el código tiene 500 líneas.",
        ],
        answer: 1,
        explanation: "Prueba el comportamiento que importa al usuario. El primero se rompe en cuanto reorganizas el código por dentro, aunque todo siga funcionando bien.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests, puedes cambiar código sin miedo. Una de las razones más comunes para cambiarlo es que algo es lento. La próxima lección muestra cómo medir antes de optimizar y qué herramientas de .NET rinden de verdad.",
      },
    ],
    keyTakeaways: [
      "Un test automático verifica tu código con datos conocidos y corre en segundos.",
      "`[Fact]` es un caso; `[Theory]` con `[InlineData]` repite el test con varios datos.",
      "Sigue Arrange-Act-Assert y nombra cada test por el caso y el resultado esperado.",
      "Recibe dependencias por el constructor (incluido `TimeProvider`) para poder usar dobles en los tests.",
    ],
  },
  {
    slug: "csharp-rendimiento-y-memoria",
    title: "Rendimiento: medir, luego optimizar",
    summary: "Mide con BenchmarkDotNet antes de optimizar, reduce asignaciones con StringBuilder, Span<T> y ArrayPool, y evita los errores que hacen lento a un programa.",
    skillId: "csharp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "medir el rendimiento de dos versiones de un código con BenchmarkDotNet y aplicar las optimizaciones que más rinden en C#.",
    blocks: [
      {
        type: "p",
        text: "Un compañero pasa dos días reescribiendo un método con trucos avanzados para hacerlo «más rápido». El endpoint sigue igual de lento: el 95 % del tiempo se iba en una consulta a la base de datos que nadie miró. Optimizar sin medir es adivinar, y casi siempre se adivina mal.",
      },
      {
        type: "term",
        term: "Benchmark",
        definition: "una medición controlada que ejecuta un fragmento de código muchas veces y reporta cuánto tarda y cuánta memoria pide, para comparar versiones con datos.",
      },
      {
        type: "term",
        term: "Asignación",
        definition: "cada vez que el programa pide memoria nueva para un objeto. Muchas asignaciones hacen trabajar más al recolector de basura y frenan el programa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Optimizar sin medir es como cambiar las cubiertas del auto porque «se siente lento», cuando en realidad tiene el freno de mano puesto. Primero mira el tablero, después arregla.",
      },
      { type: "h2", text: "Medir con BenchmarkDotNet" },
      {
        type: "code",
        lang: "csharp",
        code: `[MemoryDiagnoser]                       // reporta también la memoria pedida
public class TextoBench
{
    private readonly string[] _palabras = Enumerable.Repeat("forja", 1000).ToArray();
    [Benchmark(Baseline = true)]
    public string ConMas() { var s = ""; foreach (var p in _palabras) s += p; return s; }
    [Benchmark]
    public string ConBuilder()
    {
        var sb = new StringBuilder();
        foreach (var p in _palabras) sb.Append(p);
        return sb.ToString();
    }
}
// BenchmarkRunner.Run<TextoBench>();  y ejecuta con: dotnet run -c Release`,
      },
      {
        type: "p",
        text: "**BenchmarkDotNet** es la herramienta estándar: calienta el código, repite las mediciones, descarta ruido y muestra una tabla con el tiempo promedio y los bytes asignados. Siempre se ejecuta en modo `Release`, porque el modo `Debug` desactiva optimizaciones y da números engañosos. Aquí verás que `+=` en un bucle pide muchísima más memoria.",
      },
      {
        type: "check",
        question: "Mides un método en modo Debug y tarda 200 ms. ¿Qué tan confiable es ese número para decidir si optimizar?",
        options: [
          "Muy confiable: es lo mismo que tardará en producción, porque el código es idéntico.",
          "Poco: en Debug el compilador no optimiza. Mide en Release, mejor con BenchmarkDotNet.",
          "Confiable si lo mides una sola vez con un cronómetro, sin otros programas abiertos.",
        ],
        answer: 1,
        explanation: "Debug está pensado para depurar, no para correr rápido. Una sola medición con cronómetro además incluye ruido, como el arranque del programa. BenchmarkDotNet en Release resuelve las dos cosas.",
      },
      { type: "h2", text: "Las optimizaciones que más rinden" },
      {
        type: "list",
        items: [
          "Elegir la colección correcta: `HashSet` o `Dictionary` para buscar, en lugar de `List.Contains` en un bucle.",
          "No repetir trabajo: materializar consultas LINQ que recorres varias veces.",
          "`StringBuilder` o `string.Join` para armar texto en bucles.",
          "Reservar capacidad cuando sabes el tamaño: `new List<T>(n)`.",
        ],
      },
      {
        type: "term",
        term: "Span<T>",
        definition: "una vista sobre un trozo de memoria existente, como una parte de un texto o de un arreglo, sin copiarlo. Cortar un span no crea objetos nuevos.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `// Lee "2026-12-19" sin crear substrings
static (int Anio, int Mes, int Dia) LeerFecha(ReadOnlySpan<char> s) =>
    (int.Parse(s[..4]), int.Parse(s[5..7]), int.Parse(s[8..10]));

var f = LeerFecha("2026-12-19");          // (2026, 12, 19)

byte[] buffer = ArrayPool<byte>.Shared.Rent(64 * 1024);   // presta un arreglo
try { /* usar buffer */ }
finally { ArrayPool<byte>.Shared.Return(buffer); }         // siempre devolverlo`,
      },
      {
        type: "p",
        text: "`s[..4]` sobre un `ReadOnlySpan<char>` no crea un texto nuevo: apunta a los primeros 4 caracteres del original, y `int.Parse` acepta spans. `ArrayPool` presta arreglos grandes para reutilizarlos en lugar de crear uno nuevo en cada petición. Son herramientas para el código que el perfil marca como caliente, no para todo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un `Span<T>` no se puede guardar en un campo de una clase ni usar a través de un `await`: el compilador lo impide porque podría apuntar a memoria que ya no existe. Para esos casos existe `Memory<T>`. Y `ArrayPool.Rent` puede devolver un arreglo más grande que el pedido: usa siempre la longitud real.",
      },
      {
        type: "try",
        prompt: "En producción, un servicio .NET se pone lento cada pocos minutos. ¿Qué herramienta usarías para ver en vivo cuántas recolecciones de basura hace y cuánta memoria usa, sin cambiar el código?",
        answer: "`dotnet-counters`, una herramienta de diagnóstico de .NET que muestra en vivo métricas como recolecciones de basura, tamaño de la memoria y uso del procesador. Para un análisis más profundo de dónde se va el tiempo, `dotnet-trace` captura un perfil completo.",
      },
      {
        type: "check",
        question: "Un perfil muestra que un endpoint pasa el 90 % del tiempo esperando una consulta SQL. ¿Qué optimizas primero?",
        options: [
          "Reemplazar todos los `List<T>` por arreglos, que se recorren más rápido en memoria.",
          "La consulta: un índice, traer menos columnas o filtrar en la base en lugar de en memoria.",
          "Convertir todo el parseo de la respuesta a `Span<T>` para no crear strings intermedios.",
        ],
        answer: 1,
        explanation: "Optimiza donde se va el tiempo. Aunque el resto del código fuera instantáneo, solo ganarías un 10 %. Mejorar la consulta ataca el 90 %.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un programa rápido que se puede atacar no sirve. La próxima lección recorre los errores de seguridad que más aparecen en código C# real y cómo evitarlos con las herramientas de .NET.",
      },
    ],
    keyTakeaways: [
      "Mide antes de optimizar: BenchmarkDotNet en Release y `dotnet-counters` en producción.",
      "Las mejoras que más rinden son la colección correcta y no repetir trabajo.",
      "`Span<T>` corta texto y arreglos sin copiar; `ArrayPool` reutiliza arreglos grandes.",
      "Optimiza el código que el perfil marca como caliente, no todo.",
    ],
  },
  {
    slug: "csharp-seguridad",
    title: "Seguridad en aplicaciones C#",
    summary: "Evita inyección SQL con parámetros, guarda contraseñas con hash lento, genera tokens seguros, protege secretos y no deserialices datos peligrosos.",
    skillId: "csharp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "reconocer y corregir en código C# la inyección SQL, el mal guardado de contraseñas, los tokens predecibles y los secretos expuestos.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online tiene un buscador de pedidos por email. Alguien escribe `' OR '1'='1` en el campo y ve los pedidos de todos los clientes. No hizo falta ningún virus: el código armaba la consulta pegando el texto del usuario. C# te protege de muchos errores de memoria, pero no de estos.",
      },
      {
        type: "term",
        term: "Inyección SQL",
        definition: "un ataque en el que un dato del usuario se mezcla con el texto de una consulta SQL y cambia lo que la consulta hace, por ejemplo, para leer o borrar datos ajenos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina un formulario en papel donde alguien escribe en el casillero «nombre»: «Juan. Además, denle acceso a la bóveda». Si el empleado lee todo como una orden, hay un problema. Los parámetros son casilleros que se leen siempre como dato, nunca como orden.",
      },
      { type: "h2", text: "Consultas con parámetros" },
      {
        type: "code",
        lang: "csharp",
        code: `// MAL: el texto del usuario se mezcla con la consulta
var sql = "SELECT * FROM Pedidos WHERE Email = '" + email + "'";

// BIEN: ADO.NET con parámetro; el dato viaja separado del SQL
await using var cmd = new SqlCommand("SELECT * FROM Pedidos WHERE Email = @email", conn);
cmd.Parameters.AddWithValue("@email", email);

// BIEN: EF Core convierte cada {valor} interpolado en un parámetro
var pedidos = await db.Pedidos
    .FromSql($"SELECT * FROM Pedidos WHERE Email = {email}")
    .ToListAsync();`,
      },
      {
        type: "p",
        text: "Con parámetros, la base de datos recibe la consulta y los datos por separado, y nunca interpreta el dato como SQL. Las consultas LINQ de EF Core ya usan parámetros siempre. Cuidado con `FromSqlRaw`: si le pasas un texto armado con `+`, vuelves al problema. Lo mismo vale para comandos del sistema: pasa los argumentos con `ArgumentList`, nunca pegados en una línea.",
      },
      {
        type: "check",
        question: "¿Cuál de estas líneas es vulnerable a inyección SQL?",
        options: [
          "`db.Usuarios.Where(u => u.Email == email)`",
          "`db.Usuarios.FromSqlRaw(\"SELECT * FROM Usuarios WHERE Email = '\" + email + \"'\")`",
          "`db.Usuarios.FromSql($\"SELECT * FROM Usuarios WHERE Email = {email}\")`",
        ],
        answer: 1,
        explanation: "`FromSqlRaw` recibe un texto ya armado: el email quedó pegado dentro del SQL. La consulta LINQ y `FromSql` con interpolación convierten el valor en un parámetro.",
      },
      { type: "h2", text: "Contraseñas, tokens y secretos" },
      {
        type: "term",
        term: "Hash de contraseña",
        definition: "una transformación de un solo sentido: de la contraseña sale un código, pero del código no se puede volver a la contraseña. Para verificar, se calcula de nuevo y se compara.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `byte[] sal = RandomNumberGenerator.GetBytes(16);           // aleatoria por usuario
byte[] hash = Rfc2898DeriveBytes.Pbkdf2(
    contrasena, sal, iterations: 600_000, HashAlgorithmName.SHA256, outputLength: 32);

// Verificar: recalcular con la misma sal y comparar en tiempo constante
bool ok = CryptographicOperations.FixedTimeEquals(hashRecalculado, hash);

// Token para «recuperar contraseña»: impredecible
string token = Convert.ToHexString(RandomNumberGenerator.GetBytes(32));`,
        caption: "En ASP.NET Core Identity, PasswordHasher<T> hace todo esto por ti.",
      },
      {
        type: "list",
        items: [
          "Contraseñas: un algoritmo **lento** con sal, como PBKDF2, nunca SHA-256 a secas ni MD5.",
          "Tokens y códigos: `RandomNumberGenerator`, nunca `Random`, que es predecible.",
          "Secretos: `dotnet user-secrets` en desarrollo y variables de entorno o un almacén de secretos en producción.",
          "Nunca escribas contraseñas, tokens o tarjetas en los logs.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error grave y común: subir al repositorio un `appsettings.json` con la cadena de conexión de producción. Aunque lo borres después, queda en el historial de Git. Si pasa, cambia la contraseña de inmediato. Otro: `BinaryFormatter`, eliminado en .NET 9 porque deserializar datos ajenos con él permite ejecutar código. Usa `System.Text.Json` con tipos concretos.",
      },
      {
        type: "try",
        prompt: "Revisas este código: `var codigo = new Random().Next(100000, 999999);` para el código de verificación que se envía por SMS. ¿Qué problema tiene y cómo lo corriges?",
        answer: "`Random` no es criptográficamente seguro: su secuencia puede predecirse. Usa `RandomNumberGenerator.GetInt32(100000, 1000000)`, que genera números impredecibles. Además, limita los intentos y haz que el código venza en pocos minutos.",
      },
      {
        type: "check",
        question: "El equipo quiere detectar problemas de seguridad comunes antes de que el código llegue a producción, en cada cambio. ¿Qué es lo más efectivo?",
        options: [
          "Una revisión manual de seguridad una vez al año, hecha por un equipo externo antes de cada auditoría.",
          "Activar los analizadores de .NET y la auditoría de paquetes en el build, y que el CI falle.",
          "Confiar en que C# es un lenguaje seguro, porque el runtime administra la memoria.",
        ],
        answer: 1,
        explanation: "Los analizadores detectan patrones peligrosos y la auditoría de NuGet avisa de dependencias con vulnerabilidades conocidas, en cada build. Una revisión anual llega tarde, y el lenguaje no te protege de la inyección ni de los secretos expuestos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya es correcto, rápido y seguro. Falta el último paso: llevarlo a producción. La próxima lección arma el pipeline, publica la aplicación y repasa los errores más comunes al desplegar .NET.",
      },
    ],
    keyTakeaways: [
      "Nunca armes SQL pegando datos del usuario: usa parámetros, LINQ o `FromSql` con interpolación.",
      "Guarda contraseñas con un hash lento y con sal, como PBKDF2 o `PasswordHasher`.",
      "Genera tokens y códigos con `RandomNumberGenerator`, nunca con `Random`.",
      "Los secretos van en user-secrets o variables de entorno, nunca en el repositorio.",
    ],
  },
  {
    slug: "csharp-del-codigo-a-produccion",
    title: "Del código a producción",
    summary: "Configura el proyecto para atrapar errores, arma el pipeline de CI con dotnet, publica en un contenedor y evita los errores típicos al desplegar.",
    skillId: "csharp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "configurar un proyecto .NET para un equipo, armar los pasos de CI y publicar la aplicación en un contenedor listo para desplegar.",
    blocks: [
      {
        type: "p",
        text: "Tu app funciona en tu computadora. Ahora la tiene que compilar cualquier persona del equipo, revisarse en cada cambio y correr en un servidor que no tiene Visual Studio ni tu configuración. El salto de «anda en mi máquina» a «anda en producción» tiene pasos concretos, y .NET trae herramientas para casi todos.",
      },
      {
        type: "term",
        term: "CI (integración continua)",
        definition: "un proceso automático que, en cada cambio subido al repositorio, compila el código, corre los tests y revisa reglas. Si algo falla, el cambio no se integra.",
      },
      {
        type: "term",
        term: "Publicar",
        definition: "generar, con `dotnet publish`, la versión final de la aplicación lista para copiar a un servidor o empaquetar en un contenedor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El CI es como el control de calidad al final de una línea de montaje: cada pieza pasa por las mismas pruebas antes de salir de la fábrica. No importa quién la armó ni qué tan apurado estaba.",
      },
      { type: "h2", text: "Un proyecto que atrapa errores" },
      {
        type: "code",
        lang: "xml",
        code: `<PropertyGroup>
  <TargetFramework>net10.0</TargetFramework>
  <Nullable>enable</Nullable>
  <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  <AnalysisLevel>latest-recommended</AnalysisLevel>
  <ImplicitUsings>enable</ImplicitUsings>
</PropertyGroup>`,
        caption: "Fragmento del .csproj: cada advertencia de nulos o de análisis frena el build.",
      },
      {
        type: "p",
        text: "`TargetFramework` elige la versión de .NET; las versiones LTS tienen soporte por más tiempo y son las que prefieren las empresas. `TreatWarningsAsErrors` convierte cada advertencia en error, así nadie las ignora. `AnalysisLevel` activa los analizadores, que detectan bugs y problemas de seguridad típicos. Es mucho más fácil activarlo al empezar que en un proyecto con miles de advertencias.",
      },
      {
        type: "check",
        question: "Un equipo hereda un proyecto viejo con 2.000 advertencias. ¿Cuál es el camino más razonable?",
        options: [
          "Activar `TreatWarningsAsErrors` hoy mismo en todo el proyecto y arreglar las 2.000 de una vez.",
          "Activarlo para el código nuevo o ciertas reglas, y bajar las advertencias viejas de a poco.",
          "Desactivar todas las advertencias para que no molesten y concentrarse en los errores.",
        ],
        answer: 1,
        explanation: "Activarlo de golpe frena todo el trabajo; desactivarlas esconde bugs. Lo práctico es no permitir advertencias nuevas y reducir las viejas en cada cambio.",
      },
      { type: "h2", text: "El pipeline de CI" },
      {
        type: "code",
        lang: "bash",
        code: `dotnet restore                          # baja dependencias (y avisa de vulnerables)
dotnet format --verify-no-changes       # falla si el formato no es el acordado
dotnet build -c Release --no-restore    # compila con analizadores
dotnet test -c Release --no-build       # corre los tests
dotnet list package --vulnerable        # revisa dependencias con fallas conocidas`,
        caption: "Los mismos comandos sirven en GitHub Actions, GitLab CI o Azure DevOps.",
      },
      {
        type: "diagram",
        caption: "Cada cambio recorre los mismos pasos; si uno falla, no llega a producción.",
        layout: "flow",
        nodes: [
          { label: "Push", sub: "un cambio al repositorio" },
          { label: "Formato y build", sub: "con analizadores" },
          { label: "Tests", sub: "dotnet test" },
          { label: "Publicar", sub: "imagen del contenedor", highlight: true },
          { label: "Desplegar", sub: "a la nube" },
        ],
      },
      {
        type: "p",
        text: "Para publicar, el SDK de .NET puede crear una imagen de contenedor sin escribir un Dockerfile: `dotnet publish -c Release -t:PublishContainer`. La imagen incluye tu app y el runtime, y corre igual en cualquier nube. Otra opción es **Native AOT** (`-p:PublishAot=true`): compila a código nativo, arranca muy rápido y usa menos memoria, pero no admite todas las librerías.",
      },
      {
        type: "list",
        items: [
          "Configuración por entorno: `appsettings.json` más variables de entorno; los secretos nunca en el repositorio.",
          "Logs estructurados con `ILogger`, para buscar por campos y no solo por texto.",
          "Fechas en UTC (`DateTimeOffset.UtcNow`) y conversión a la zona del usuario al mostrar.",
          "Mantener el runtime actualizado: .NET recibe parches de seguridad cada mes.",
        ],
      },
      {
        type: "try",
        prompt: "La app funciona en tu computadora pero en el servidor muestra precios como «1,5E+3» o con coma en lugar de punto en una API. ¿Qué está pasando y cómo lo previenes?",
        answer: "El servidor tiene otra configuración regional (cultura) y los números se formatean distinto. Para datos que leen otras máquinas (APIs, archivos, logs), formatea y convierte con `CultureInfo.InvariantCulture` y un formato explícito como `F2`. Usa la cultura del usuario solo para lo que se muestra en pantalla.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Errores clásicos al desplegar .NET: publicar en `Debug` en lugar de `Release`, usar `DateTime.Now` y guardar horas locales que cambian según el servidor, crear un `HttpClient` por petición, bloquear con `.Result`, y dejar `catch` vacíos que esconden fallas. Todos los viste en esta ruta.",
      },
      {
        type: "check",
        question: "Un servicio necesita arrancar en milisegundos porque se ejecuta como función serverless, y no usa librerías que generen código en tiempo de ejecución. ¿Qué opción de publicación evalúas?",
        options: [
          "Publicar en modo Debug para tener más información si algo falla al arrancar.",
          "Native AOT, que compila a código nativo y arranca mucho más rápido.",
          "Copiar la carpeta del proyecto con el código fuente al servidor.",
        ],
        answer: 1,
        explanation: "Native AOT está pensado para arranques rápidos y poca memoria. Hay que comprobar que las librerías lo soporten, y el resultado se publica en Release.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes escribir, probar, asegurar y desplegar código C# como en un equipo profesional. El siguiente paso natural es construir APIs web con ASP.NET Core, y practicar con los ejercicios de código de cada lección.",
      },
    ],
    keyTakeaways: [
      "Activa nulos, analizadores y advertencias como errores desde el inicio del proyecto.",
      "El CI repite en cada cambio: restore, formato, build, tests y revisión de dependencias.",
      "`dotnet publish -t:PublishContainer` crea una imagen de contenedor sin Dockerfile.",
      "Publica en Release, usa UTC y cultura invariante para datos entre sistemas.",
    ],
  },
];

export default lessons;
