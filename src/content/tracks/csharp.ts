import type { Track } from "../types";

const track: Track = {
  slug: "csharp",
  title: "C# moderno de cero a producción",
  description:
    "Domina C# 12 y .NET 8+: el sistema de tipos del CLR, LINQ, async/await, pattern matching, rendimiento con Span y las prácticas de testing y seguridad que exigen los equipos profesionales.",
  kind: "tecnologia",
  icon: "🟣",
  skillIds: ["csharp"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "csharp-clr-y-sistema-de-tipos",
      title: "El CLR y el sistema de tipos de C#: valor vs. referencia",
      summary:
        "Entiende cómo .NET compila y ejecuta C#, la diferencia entre tipos de valor y de referencia, el boxing y cómo se gestiona la memoria.",
      skillId: "csharp",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Antes de escribir C# con soltura conviene tener un modelo mental claro de **qué pasa cuando tu código se ejecuta**. C# no se compila directamente a código máquina: el compilador Roslyn lo traduce a **IL** (Intermediate Language), que se guarda en un ensamblado `.dll`. Al ejecutarlo, el **CLR** (Common Language Runtime) carga ese IL y el compilador **JIT** lo convierte en instrucciones nativas justo antes de usarlo. Ese runtime también te da el recolector de basura (GC), la seguridad de tipos y las excepciones.",
        },
        { type: "h2", text: "Herramientas: el SDK de .NET" },
        {
          type: "p",
          text: "Todo empieza con el **.NET SDK** (8 es LTS; 9 y 10 son las versiones más recientes). La CLI `dotnet` crea, compila, prueba y publica proyectos. Un proyecto se describe en un archivo `.csproj` en formato SDK, muy corto, donde declaras el `TargetFramework`, si habilitas `Nullable` y las dependencias NuGet.",
        },
        {
          type: "code",
          lang: "bash",
          code: `dotnet new console -n Inventario   # crea Program.cs y Inventario.csproj
cd Inventario
dotnet run                          # compila y ejecuta
dotnet add package Serilog          # agrega una dependencia NuGet
dotnet publish -c Release           # genera los artefactos para desplegar`,
          caption: "Flujo básico con la CLI de .NET.",
        },
        {
          type: "p",
          text: "Desde C# 9 existen las **instrucciones de nivel superior**: `Program.cs` puede contener directamente `Console.WriteLine(\"Hola\");` sin declarar una clase `Program` ni un método `Main`. El compilador los genera por ti. Junto con los **usings implícitos** (`System`, `System.Linq`, `System.Collections.Generic`…), un programa pequeño queda en pocas líneas.",
        },
        { type: "h2", text: "Tipos de valor y tipos de referencia" },
        {
          type: "p",
          text: "Es la distinción más importante del lenguaje. Un **tipo de valor** (`int`, `double`, `bool`, `DateTime`, cualquier `struct` o `enum`) contiene sus datos directamente: al asignarlo o pasarlo a un método, **se copia**. Un **tipo de referencia** (`class`, `string`, arrays, delegados, `record`) vive en el **heap** administrado; la variable solo guarda una referencia, así que asignarla copia la referencia y ambas variables apuntan al mismo objeto.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `var p1 = new PuntoValor(1, 2);
var p2 = p1;          // copia completa
p2.X = 99;
Console.WriteLine(p1.X); // 1

var c1 = new PuntoRef { X = 1 };
var c2 = c1;          // copia la referencia
c2.X = 99;
Console.WriteLine(c1.X); // 99

struct PuntoValor(int x, int y)
{
    public int X = x;
    public int Y = y;
}

class PuntoRef { public int X; }`,
          caption: "Mismo código, comportamiento distinto según el tipo sea struct o class.",
        },
        {
          type: "p",
          text: "Ojo con el mito de que \"los structs viven en el stack\". Un struct vive **donde vive su contenedor**: una variable local suele ir en el stack, pero un campo `int` de una clase está dentro del objeto en el heap, y un `int[]` es un objeto del heap que contiene los enteros en línea. Lo que define a un tipo de valor es la **semántica de copia**, no la ubicación.",
        },
        { type: "h2", text: "Boxing y unboxing" },
        {
          type: "p",
          text: "Cuando conviertes un tipo de valor a `object` o a una interfaz, el runtime crea una caja en el heap y copia el valor dentro: eso es **boxing**. El proceso inverso, `(int)obj`, es **unboxing**. Cada boxing es una asignación que luego tendrá que limpiar el GC, por eso las colecciones antiguas como `ArrayList` eran lentas con números y hoy usamos genéricos (`List<int>`), que no necesitan cajas.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `int n = 42;
object caja = n;        // boxing: nueva asignación en el heap
int m = (int)caja;      // unboxing: copia de vuelta
// long l = (long)caja; // InvalidCastException: la caja contiene un int

IComparable<int> comp = n; // también hay boxing al usar la interfaz`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`string` es un tipo de referencia pero **inmutable**: cada concatenación crea una cadena nueva. Para construir texto en un bucle usa `StringBuilder` o `string.Join`, o tendrás miles de asignaciones innecesarias.",
        },
        { type: "h2", text: "El recolector de basura en dos minutos" },
        {
          type: "p",
          text: "El GC de .NET es **generacional**: los objetos nuevos nacen en la generación 0, que se recolecta muy seguido y barato; los que sobreviven pasan a la 1 y luego a la 2. Los objetos de más de 85 000 bytes van al **Large Object Heap**. La consecuencia práctica: crear objetos de vida corta es barato, pero crear millones por segundo en una ruta caliente sí se nota. No llames a `GC.Collect()` a mano; si necesitas liberar recursos no administrados (archivos, sockets), usa `IDisposable`, que veremos más adelante.",
        },
        {
          type: "list",
          items: [
            "Tipos de valor: copia al asignar, no admiten `null` salvo como `int?` (`Nullable<T>`).",
            "Tipos de referencia: comparten el objeto; `==` en clases compara referencias salvo que se sobrecargue.",
            "`string` y `record` sobrecargan la igualdad para comparar contenido.",
          ],
        },
      ],
      keyTakeaways: [
        "C# se compila a IL y el JIT del CLR lo convierte en código nativo al ejecutarse.",
        "Los tipos de valor se copian; los de referencia comparten el mismo objeto del heap.",
        "Un struct vive donde vive su contenedor: la diferencia clave es la semántica de copia.",
        "El boxing asigna memoria en el heap; los genéricos lo evitan.",
        "El GC generacional hace barata la basura de vida corta, pero no gratuita.",
      ],
    },
    {
      slug: "csharp-clases-structs-y-records",
      title: "Clases, structs y records en C# 12",
      summary:
        "Aprende a modelar datos con clases, structs y records, constructores primarios, propiedades init, igualdad por valor y expresiones with.",
      skillId: "csharp",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "C# te ofrece tres formas principales de definir tipos propios y elegir bien entre ellas mejora la legibilidad y el rendimiento. La regla corta: **`class`** para entidades con identidad y comportamiento, **`record`** para datos inmutables que se comparan por valor y **`struct`** para valores pequeños donde evitar asignaciones importa.",
        },
        { type: "h2", text: "Clases: encapsulación y comportamiento" },
        {
          type: "p",
          text: "Una clase agrupa estado y operaciones. Las **propiedades** exponen datos con control: `get`, `set`, `init` (solo asignable en la inicialización) y, desde C# 11, el modificador `required` obliga a quien crea el objeto a asignarla. C# 12 añadió los **constructores primarios** también para clases: los parámetros quedan disponibles en todo el cuerpo.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public class CuentaBancaria(string titular, decimal saldoInicial)
{
    private readonly List<decimal> _movimientos = [saldoInicial];

    public string Titular { get; } = titular;
    public decimal Saldo => _movimientos.Sum();

    public void Depositar(decimal monto)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(monto);
        _movimientos.Add(monto);
    }

    public bool Retirar(decimal monto)
    {
        if (monto <= 0 || monto > Saldo) return false;
        _movimientos.Add(-monto);
        return true;
    }
}`,
          caption: "Constructor primario, expresión de colección [..] y validación con los helpers de excepciones de .NET 8.",
        },
        {
          type: "p",
          text: "Fíjate en que el saldo no tiene `set` público: la única forma de cambiarlo es a través de operaciones que respetan las reglas del negocio. Eso es **encapsulación** real, no solo campos privados con getters y setters triviales. Para dinero usa siempre `decimal`, nunca `double`, porque `double` no representa exactamente valores como 0.1.",
        },
        { type: "h2", text: "Herencia, interfaces y modificadores" },
        {
          type: "list",
          items: [
            "Una clase hereda de **una sola** clase base, pero implementa varias **interfaces**.",
            "`virtual` permite que un método se redefina con `override`; `abstract` obliga a hacerlo.",
            "`sealed` impide heredar: úsalo por defecto en clases que no diseñaste para extender (también ayuda al JIT).",
            "Las interfaces pueden tener **implementaciones por defecto** y miembros `static abstract`, base de la matemática genérica.",
          ],
        },
        { type: "h2", text: "Records: datos con igualdad por valor" },
        {
          type: "p",
          text: "Un `record` (o `record class`) es un tipo de referencia que el compilador completa con igualdad por valor, `GetHashCode`, un `ToString` legible, deconstrucción y soporte para **expresiones `with`**, que crean una copia modificando algunas propiedades. Son ideales para DTOs, eventos, mensajes y objetos de valor del dominio.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public record Direccion(string Calle, string Ciudad, string Pais);

var a = new Direccion("Av. Siempre Viva 742", "Lima", "PE");
var b = new Direccion("Av. Siempre Viva 742", "Lima", "PE");

Console.WriteLine(a == b);              // True: compara valores
Console.WriteLine(ReferenceEquals(a, b)); // False: son objetos distintos

var mudanza = a with { Ciudad = "Cusco" }; // copia no destructiva
Console.WriteLine(mudanza);
// Direccion { Calle = Av. Siempre Viva 742, Ciudad = Cusco, Pais = PE }

var (calle, ciudad, _) = mudanza;       // deconstrucción`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "La igualdad de un record es **superficial**: si una propiedad es un `List<T>`, se compara por referencia, no por contenido. Dos records con listas iguales pero distintas instancias no serán iguales. Prefiere colecciones inmutables o compara a mano.",
        },
        { type: "h2", text: "Structs y record structs" },
        {
          type: "p",
          text: "Los structs son tipos de valor. Úsalos para valores **pequeños** (hasta unos 16 bytes como guía), inmutables y de vida corta: coordenadas, montos con moneda, identificadores fuertemente tipados. Declararlos `readonly struct` garantiza que ningún miembro modifica el estado y evita copias defensivas. Un `readonly record struct` combina eso con la igualdad y el `ToString` generados.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public readonly record struct ClienteId(Guid Valor)
{
    public static ClienteId Nuevo() => new(Guid.NewGuid());
}

public readonly record struct Dinero(decimal Monto, string Moneda)
{
    public static Dinero operator +(Dinero a, Dinero b) =>
        a.Moneda == b.Moneda
            ? new(a.Monto + b.Monto, a.Moneda)
            : throw new InvalidOperationException("Monedas distintas");
}`,
          caption: "IDs fuertemente tipados: el compilador ya no te deja pasar un PedidoId donde va un ClienteId.",
        },
        {
          type: "p",
          text: "Evita structs grandes o mutables: se copian en cada asignación y en cada llamada, y modificar una copia por error (por ejemplo, el elemento de una `List<T>` obtenido por indexador) es un bug clásico que el compilador a veces ni siquiera señala.",
        },
        { type: "h2", text: "Cómo decidir en la práctica" },
        {
          type: "list",
          items: [
            "¿Tiene identidad propia que persiste aunque cambien sus datos (un cliente, un pedido)? Usa una **clase**.",
            "¿Es un dato inmutable que se define solo por sus valores (un DTO, un evento, una dirección)? Usa un **record**.",
            "¿Es pequeño, se crea millones de veces y no necesita herencia? Considera un **readonly record struct**.",
            "¿Dudas? Empieza con `sealed class` o `record`; cambiar a struct es una optimización que se justifica midiendo.",
          ],
        },
      ],
      keyTakeaways: [
        "Usa class para entidades con identidad, record para datos comparados por valor y struct para valores pequeños.",
        "Los constructores primarios y las propiedades required/init reducen código repetitivo.",
        "Las expresiones with crean copias modificadas sin mutar el original.",
        "La igualdad de los records es superficial: cuidado con colecciones dentro.",
        "Marca los structs como readonly para evitar copias defensivas y mutaciones accidentales.",
      ],
    },
    {
      slug: "csharp-genericos-y-colecciones",
      title: "Genéricos y colecciones en C#",
      summary:
        "Usa genéricos con restricciones y elige la colección correcta: List, Dictionary, HashSet, Queue, PriorityQueue y colecciones inmutables.",
      skillId: "csharp",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Los **genéricos** permiten escribir código que funciona con cualquier tipo sin perder la seguridad de tipos ni pagar boxing. A diferencia de Java, en .NET los genéricos están **reificados**: el runtime conoce `List<int>` como un tipo real y genera código especializado para cada tipo de valor, por eso `List<int>` guarda enteros en línea sin cajas.",
        },
        { type: "h2", text: "Métodos y tipos genéricos con restricciones" },
        {
          type: "p",
          text: "Las restricciones `where` le dicen al compilador qué puede hacer con `T`: `where T : class`, `struct`, `new()`, `notnull`, una clase base o una interfaz. Con la **matemática genérica** de .NET 7+ puedes incluso sumar valores de cualquier tipo numérico gracias a interfaces con miembros `static abstract` como `INumber<T>`.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `using System.Numerics;

static T Maximo<T>(IEnumerable<T> items) where T : IComparable<T>
{
    using var e = items.GetEnumerator();
    if (!e.MoveNext()) throw new InvalidOperationException("Secuencia vacía");
    var max = e.Current;
    while (e.MoveNext())
        if (e.Current.CompareTo(max) > 0) max = e.Current;
    return max;
}

static T Sumar<T>(ReadOnlySpan<T> valores) where T : INumber<T>
{
    T total = T.Zero;
    foreach (var v in valores) total += v;
    return total;
}

Console.WriteLine(Maximo(["pera", "uva", "kiwi"])); // uva
Console.WriteLine(Sumar<int>([1, 2, 3]));            // 6
Console.WriteLine(Sumar<decimal>([1.5m, 2.25m]));    // 3.75`,
          caption: "Restricciones de interfaz y matemática genérica con INumber<T>.",
        },
        { type: "h2", text: "Elegir la colección correcta" },
        {
          type: "list",
          items: [
            "`List<T>`: arreglo dinámico. Acceso por índice O(1), agregar al final O(1) amortizado, buscar O(n).",
            "`Dictionary<TKey, TValue>`: tabla hash. Búsqueda, inserción y borrado O(1) en promedio. No garantiza orden.",
            "`HashSet<T>`: conjunto sin duplicados con pertenencia O(1); ideal para \"¿ya lo vi?\".",
            "`Queue<T>` y `Stack<T>`: FIFO y LIFO.",
            "`PriorityQueue<TElement, TPriority>` (.NET 6+): min-heap; desencola siempre la menor prioridad. No es estable ante empates.",
            "`SortedDictionary` y `SortedSet`: árboles balanceados con orden, operaciones O(log n).",
          ],
        },
        {
          type: "code",
          lang: "csharp",
          code: `var stock = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase)
{
    ["Teclado"] = 10,
    ["Mouse"] = 25,
};

// TryGetValue evita la doble búsqueda de ContainsKey + indexador
if (stock.TryGetValue("teclado", out var cantidad))
    Console.WriteLine($"Hay {cantidad} teclados");

// Incrementar un contador sin buscar dos veces
ref int c = ref CollectionsMarshal.GetValueRefOrAddDefault(stock, "Monitor", out _);
c += 3;

var cola = new PriorityQueue<string, int>();
cola.Enqueue("baja", 5);
cola.Enqueue("urgente", 1);
Console.WriteLine(cola.Dequeue()); // urgente`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Pasa siempre un `StringComparer` explícito a diccionarios y conjuntos con claves de texto. `StringComparer.Ordinal` u `OrdinalIgnoreCase` son rápidos y predecibles; las comparaciones dependientes de la cultura pueden dar sorpresas (la famosa \"i\" turca).",
        },
        { type: "h2", text: "Interfaces de colección y exposición segura" },
        {
          type: "p",
          text: "En las firmas públicas, recibe la interfaz más general que necesites (`IEnumerable<T>`, `IReadOnlyCollection<T>`) y devuelve una que no permita modificar tu estado interno (`IReadOnlyList<T>`). Exponer un `List<T>` privado permite que cualquiera lo altere. Para datos compartidos entre hilos o que nunca cambian, `System.Collections.Immutable` (`ImmutableArray`, `ImmutableDictionary`) y `FrozenDictionary` de .NET 8, optimizado para lecturas, son excelentes opciones.",
        },
        {
          type: "p",
          text: "Las **expresiones de colección** de C# 12 (`[1, 2, 3]`, `[..otra, 4]`) funcionan con arrays, listas, spans e inmutables, y el compilador elige la construcción más eficiente. Úsalas para inicializar sin repetir el tipo.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Modificar una `List<T>` o un `Dictionary` mientras lo recorres con `foreach` lanza `InvalidOperationException`. Recorre una copia (`.ToList()`) o acumula los cambios y aplícalos después.",
        },
        { type: "h2", text: "Capacidad, hashing y errores frecuentes" },
        {
          type: "p",
          text: "Una `List<T>` crece duplicando su arreglo interno cuando se llena, lo que implica copiar todos los elementos. Si conoces el tamaño aproximado, pásalo al constructor (`new List<Pedido>(10_000)`) para evitar realocaciones. Lo mismo vale para `Dictionary` y `HashSet`, que además deben recalcular la posición de cada clave al crecer.",
        },
        {
          type: "p",
          text: "Las colecciones basadas en hash dependen de que `GetHashCode` y `Equals` sean coherentes: dos objetos iguales deben tener el mismo hash. Si usas como clave una clase propia sin sobrescribirlos, se comparará por referencia y nunca encontrarás la clave con otra instancia equivalente. Los records lo resuelven por ti. Y nunca uses como clave un objeto **mutable** cuyo hash cambie después de insertarlo: quedará \"perdido\" dentro del diccionario.",
        },
        {
          type: "list",
          items: [
            "Usar `List.Contains` dentro de un bucle convierte un algoritmo O(n) en O(n²): cambia a `HashSet`.",
            "Usar el indexador `dict[clave]` con una clave inexistente lanza `KeyNotFoundException`; para lecturas opcionales usa `TryGetValue` o `GetValueOrDefault`.",
            "Esperar que `Dictionary` mantenga el orden de inserción: hoy parece hacerlo si no borras, pero no está garantizado.",
          ],
        },
      ],
      keyTakeaways: [
        "Los genéricos de .NET están reificados: List<int> no hace boxing.",
        "Las restricciones where y INumber<T> permiten algoritmos genéricos seguros.",
        "Elige la colección por sus operaciones: Dictionary/HashSet para búsquedas, List para secuencias, PriorityQueue para prioridades.",
        "Usa StringComparer explícitos y TryGetValue para diccionarios de texto.",
        "Expón colecciones como interfaces de solo lectura para proteger tu estado.",
      ],
    },

    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "csharp-linq-a-fondo",
      title: "LINQ a fondo: consultas, ejecución diferida y rendimiento",
      summary:
        "Domina LINQ: Where, Select, GroupBy, Join, ejecución diferida, enumeración múltiple y la diferencia entre IEnumerable e IQueryable.",
      skillId: "csharp",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**LINQ** (Language Integrated Query) es un conjunto de métodos de extensión sobre `IEnumerable<T>` que te permite filtrar, transformar, agrupar y combinar datos de forma declarativa. Bien usado, convierte veinte líneas de bucles en cinco líneas legibles. Mal usado, esconde trabajo repetido y consultas lentas.",
        },
        { type: "h2", text: "Los operadores que usarás a diario" },
        {
          type: "code",
          lang: "csharp",
          code: `record Pedido(int Id, string Cliente, string Categoria, decimal Total, DateOnly Fecha);

List<Pedido> pedidos = CargarPedidos();

var resumen = pedidos
    .Where(p => p.Fecha.Year == 2026)
    .GroupBy(p => p.Categoria)
    .Select(g => new
    {
        Categoria = g.Key,
        Cantidad = g.Count(),
        Ventas = g.Sum(p => p.Total),
        TicketPromedio = g.Average(p => p.Total),
    })
    .OrderByDescending(x => x.Ventas)
    .ThenBy(x => x.Categoria)
    .ToList();

var mejorCliente = pedidos.MaxBy(p => p.Total)?.Cliente;
var hayGrandes = pedidos.Any(p => p.Total > 1_000m);
var porId = pedidos.ToDictionary(p => p.Id);
var lotes = pedidos.Chunk(100); // .NET 6+: bloques de 100`,
          caption: "Filtrar, agrupar, proyectar y ordenar en una sola cadena.",
        },
        {
          type: "list",
          items: [
            "`Where` filtra, `Select` proyecta, `SelectMany` aplana colecciones anidadas.",
            "`GroupBy` agrupa por clave; `CountBy` y `AggregateBy` (.NET 9) agrupan y agregan sin materializar grupos.",
            "`First`/`Single` lanzan si no hay elementos; `FirstOrDefault`/`SingleOrDefault` devuelven el valor por defecto. `Single` además exige que haya exactamente uno.",
            "`Any` es preferible a `Count() > 0`: se detiene en el primer elemento.",
            "`DistinctBy`, `MinBy`, `MaxBy`, `Zip` y `Chunk` cubren casos que antes requerían código manual.",
          ],
        },
        { type: "h2", text: "Ejecución diferida" },
        {
          type: "p",
          text: "La mayoría de los operadores **no se ejecutan cuando los llamas**: construyen una tubería que se recorre al enumerar (con `foreach`, `ToList`, `Count`, `First`…). Eso permite encadenar sin crear listas intermedias, pero tiene dos consecuencias importantes: la consulta ve el estado de los datos **en el momento de enumerar**, y si la enumeras dos veces, **todo el trabajo se repite**.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `var numeros = new List<int> { 1, 2, 3 };
var pares = numeros.Where(n => n % 2 == 0); // aún no se ejecuta

numeros.Add(4);
Console.WriteLine(string.Join(",", pares)); // 2,4 (ve el 4)

IEnumerable<Usuario> activos = usuarios.Where(EsActivoCostoso);
if (activos.Any())                 // 1.ª enumeración
    foreach (var u in activos)     // 2.ª enumeración: EsActivoCostoso se repite
        Notificar(u);

var lista = usuarios.Where(EsActivoCostoso).ToList(); // materializa una vez`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "La **enumeración múltiple** es uno de los errores de rendimiento más comunes. Si una secuencia viene de una consulta costosa, de la red o de la base de datos, materialízala con `ToList()` o `ToArray()` antes de recorrerla varias veces.",
        },
        { type: "h2", text: "IEnumerable frente a IQueryable" },
        {
          type: "p",
          text: "`IEnumerable<T>` ejecuta las lambdas en memoria, como delegados. `IQueryable<T>` (el que devuelve Entity Framework Core) recibe **árboles de expresión** que un proveedor traduce a otro lenguaje, típicamente SQL. Por eso `db.Pedidos.Where(p => p.Total > 100)` se convierte en un `WHERE` en la base de datos. Si en medio llamas a `AsEnumerable()` o `ToList()`, todo lo que sigue se hace en memoria: traerías la tabla entera para filtrarla en tu proceso.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `// Bien: el filtro y la paginación viajan a SQL
var pagina = await db.Pedidos
    .Where(p => p.Cliente == cliente)
    .OrderBy(p => p.Id)
    .Skip(20).Take(20)
    .ToListAsync();

// Mal: ToList() trae TODOS los pedidos y filtra en memoria
var lentos = db.Pedidos.ToList().Where(p => p.Cliente == cliente);`,
        },
        { type: "h2", text: "Sintaxis de consulta y cuándo no usar LINQ" },
        {
          type: "p",
          text: "Existe una sintaxis tipo SQL (`from p in pedidos where p.Total > 10 select p`) que se traduce a los mismos métodos. Resulta cómoda con `join` y `let`, pero la sintaxis de métodos es la más usada en la industria. En rutas muy calientes (millones de elementos por segundo), un bucle `for` sobre un array o un `Span<T>` puede ser varias veces más rápido porque evita delegados y enumeradores. Mide con BenchmarkDotNet antes de reescribir: en .NET 8 y 9 muchos operadores ya están vectorizados.",
        },
        {
          type: "p",
          text: "Un último consejo de estilo: mantén las lambdas de LINQ **puras**. Una consulta que modifica estado externo dentro de un `Select` se ejecutará cuando alguien la enumere (o varias veces, o nunca), y ese comportamiento es muy difícil de razonar. Si necesitas efectos secundarios, usa un `foreach` explícito después de materializar.",
        },
      ],
      keyTakeaways: [
        "LINQ ofrece operadores declarativos para filtrar, proyectar, agrupar y ordenar.",
        "La ejecución es diferida: la consulta se evalúa al enumerar y ve los datos de ese momento.",
        "Evita la enumeración múltiple materializando con ToList o ToArray.",
        "IQueryable traduce expresiones a SQL; llamar a ToList demasiado pronto lleva todo a memoria.",
        "En rutas críticas, mide antes de reemplazar LINQ por bucles manuales.",
      ],
    },
    {
      slug: "csharp-delegados-lambdas-y-eventos",
      title: "Delegados, lambdas y eventos en C#",
      summary:
        "Comprende delegados, Func y Action, lambdas y closures, y el patrón de eventos de .NET, incluidas las fugas de memoria por suscripciones.",
      skillId: "csharp",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un **delegado** es un tipo que representa una referencia a un método con una firma concreta. Es la base de las lambdas, de LINQ, de los eventos y de buena parte de ASP.NET Core (el pipeline de middleware es, literalmente, una cadena de delegados). Entenderlos bien te ayuda a leer código de frameworks y a diseñar APIs flexibles.",
        },
        { type: "h2", text: "Func, Action y Predicate" },
        {
          type: "p",
          text: "Rara vez necesitas declarar tus propios delegados: .NET incluye `Action<...>` (no devuelve nada), `Func<..., TResult>` (el último parámetro de tipo es el resultado) y `Predicate<T>` (equivalente a `Func<T, bool>`). Una **lambda** es la forma corta de crear una instancia de esos delegados.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `Func<int, int, int> sumar = (a, b) => a + b;
Action<string> log = mensaje => Console.WriteLine($"[{DateTime.UtcNow:O}] {mensaje}");
Func<decimal, bool> esCaro = static precio => precio > 1000m;

// C# 10+: el compilador infiere el tipo natural de la lambda
var doble = (int x) => x * 2;

// C# 12: parámetros por defecto en lambdas
var saludar = (string nombre = "mundo") => $"Hola, {nombre}";

static decimal AplicarDescuento(decimal precio, Func<decimal, decimal> regla) => regla(precio);
Console.WriteLine(AplicarDescuento(200m, p => p * 0.9m)); // 180.0`,
          caption: "Delegados genéricos, lambdas estáticas e inferencia de tipo natural.",
        },
        { type: "h2", text: "Closures: lo que captura una lambda" },
        {
          type: "p",
          text: "Una lambda puede usar variables del método que la contiene. El compilador las \"captura\" moviéndolas a una clase oculta que vive en el heap. Eso es poderoso, pero tiene dos efectos: la lambda ve el **valor actual** de la variable, no una copia del momento en que se creó, y la captura implica una asignación. El modificador `static` en una lambda prohíbe capturar y te avisa si lo haces por accidente.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `var acciones = new List<Action>();
for (int i = 0; i < 3; i++)
    acciones.Add(() => Console.Write(i));
acciones.ForEach(a => a()); // 333: todas comparten la misma i

var acciones2 = new List<Action>();
foreach (var j in new[] { 0, 1, 2 })
    acciones2.Add(() => Console.Write(j));
acciones2.ForEach(a => a()); // 012: foreach crea una variable por iteración`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Desde C# 5, `foreach` declara una variable nueva en cada iteración, pero el `for` clásico no. Si capturas el índice de un `for`, cópialo antes a una variable local dentro del bucle.",
        },
        { type: "h2", text: "Eventos: el patrón observador de .NET" },
        {
          type: "p",
          text: "Un `event` es un delegado con acceso restringido: desde fuera solo se puede suscribir (`+=`) o desuscribir (`-=`); solo la clase que lo declara puede invocarlo. La convención es usar `EventHandler<TEventArgs>`, con el emisor y un objeto de argumentos.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed class StockBajoEventArgs(string producto, int cantidad) : EventArgs
{
    public string Producto { get; } = producto;
    public int Cantidad { get; } = cantidad;
}

public sealed class Inventario
{
    private readonly Dictionary<string, int> _stock = new();
    public event EventHandler<StockBajoEventArgs>? StockBajo;

    public void Retirar(string producto, int cantidad)
    {
        _stock[producto] = _stock.GetValueOrDefault(producto) - cantidad;
        if (_stock[producto] < 5)
            StockBajo?.Invoke(this, new StockBajoEventArgs(producto, _stock[producto]));
    }
}

var inv = new Inventario();
inv.StockBajo += (_, e) => Console.WriteLine($"Reponer {e.Producto}: quedan {e.Cantidad}");`,
          caption: "El operador ?. invoca el evento solo si hay suscriptores, de forma segura entre hilos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un evento mantiene una referencia fuerte a cada suscriptor. Si un objeto de vida corta se suscribe al evento de un objeto de vida larga (un singleton, un servicio estático) y nunca hace `-=`, **no podrá ser recolectado**: es una de las fugas de memoria más típicas en .NET.",
        },
        { type: "h2", text: "Cuándo usar cada cosa" },
        {
          type: "list",
          items: [
            "Pasa un `Func`/`Action` cuando el llamador necesita inyectar un comportamiento puntual (estrategia, filtro, callback).",
            "Usa eventos para notificar a varios observadores dentro de un mismo proceso, en aplicaciones de escritorio o componentes con estado.",
            "Para flujos asíncronos de datos prefiere `IAsyncEnumerable<T>` o `System.Threading.Channels`; para mensajería entre servicios, una cola de mensajes.",
            "Evita `async void` en manejadores salvo en eventos de UI: las excepciones no se pueden capturar desde fuera.",
          ],
        },
        {
          type: "p",
          text: "Ten en cuenta también que un delegado puede ser **multicast**: con `+=` se encadenan varios métodos y al invocarlo se ejecutan en orden. Si uno lanza una excepción, los siguientes no se ejecutan, y en un `Func` multicast solo obtienes el valor del último. Por eso los eventos devuelven `void` y, si un suscriptor puede fallar, conviene que maneje sus propios errores.",
        },
      ],
      keyTakeaways: [
        "Un delegado es una referencia tipada a un método; Func y Action cubren casi todos los casos.",
        "Las lambdas capturan variables por referencia: cuidado con el índice del for.",
        "Las lambdas static evitan capturas y asignaciones accidentales.",
        "Los eventos restringen el delegado a suscribir y desuscribir desde fuera.",
        "Olvidar desuscribirse de un objeto de vida larga provoca fugas de memoria.",
      ],
    },
    {
      slug: "csharp-pattern-matching-y-nullable",
      title: "Pattern matching y tipos de referencia anulables",
      summary:
        "Escribe código expresivo con switch expressions, patrones de propiedad, de lista y relacionales, y elimina NullReferenceException con nullable.",
      skillId: "csharp",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Dos características transformaron el C# moderno: el **pattern matching**, que permite preguntar por la forma de los datos en lugar de encadenar `if` y casts, y los **tipos de referencia anulables** (NRT), que convierten el famoso `NullReferenceException` en advertencias de compilación. Juntas producen código más corto y más seguro.",
        },
        { type: "h2", text: "Expresiones switch y tipos de patrones" },
        {
          type: "code",
          lang: "csharp",
          code: `abstract record Figura;
record Circulo(double Radio) : Figura;
record Rectangulo(double Ancho, double Alto) : Figura;
record Triangulo(double Base, double Altura) : Figura;

static double Area(Figura f) => f switch
{
    Circulo { Radio: <= 0 } => throw new ArgumentException("Radio inválido"),
    Circulo c => Math.PI * c.Radio * c.Radio,
    Rectangulo(var w, var h) when w == h => w * w,   // patrón posicional + guarda
    Rectangulo(var w, var h) => w * h,
    Triangulo t => t.Base * t.Altura / 2,
    _ => throw new NotSupportedException(f.GetType().Name),
};

static string Clasificar(int temperatura) => temperatura switch
{
    < 0 => "congelado",
    >= 0 and < 15 => "frío",
    >= 15 and < 25 => "templado",
    _ => "caluroso",
};`,
          caption: "Patrones de tipo, de propiedad, posicionales, relacionales y lógicos.",
        },
        {
          type: "list",
          items: [
            "**Tipo**: `Circulo c` comprueba el tipo y declara la variable.",
            "**Propiedad**: `{ Pais: \"MX\", Total: > 100 }` inspecciona propiedades, incluso anidadas (`{ Cliente.Pais: \"MX\" }`).",
            "**Posicional**: `(var x, 0)` usa el `Deconstruct` del tipo, automático en records.",
            "**Relacional y lógico**: `> 0`, `and`, `or`, `not null`.",
            "**Lista** (C# 11): `[1, .., var ultimo]` o `[]` para colecciones vacías.",
          ],
        },
        {
          type: "p",
          text: "El compilador analiza la **exhaustividad**: si en un `switch` sobre un `enum` o una jerarquía olvidas un caso, te avisa. Además el orden importa: los patrones se evalúan de arriba abajo y el compilador marca como error un caso que ya está cubierto por uno anterior.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `static string Describir(int[] valores) => valores switch
{
    [] => "vacío",
    [var unico] => $"solo {unico}",
    [var primero, .., var ultimo] when primero == ultimo => "empieza y termina igual",
    [_, _, ..] => $"{valores.Length} elementos",
};

if (objeto is string { Length: > 0 } texto)
    Console.WriteLine(texto.ToUpperInvariant());`,
        },
        { type: "h2", text: "Tipos de referencia anulables" },
        {
          type: "p",
          text: "Con `<Nullable>enable</Nullable>` en el `.csproj` (activado por defecto en las plantillas actuales), `string` significa \"nunca nulo\" y `string?` significa \"puede ser nulo\". El compilador hace un análisis de flujo: si intentas desreferenciar un `string?` sin comprobarlo, emite una advertencia. No cambia nada en tiempo de ejecución; es una capa de **análisis estático** que documenta la intención en la firma de cada método.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed class Usuario
{
    public required string Email { get; init; }
    public string? Telefono { get; init; }
}

static string Contacto(Usuario u)
{
    // u.Telefono.Length;          // advertencia CS8602: posible null
    if (u.Telefono is { Length: > 0 } tel)
        return tel;
    return u.Telefono ?? u.Email;  // ?? da un valor alternativo
}

static Usuario? Buscar(string email) => null;
var nombreLargo = Buscar("a@b.com")?.Email.Length ?? 0;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "El operador `!` (null-forgiving) silencia la advertencia pero **no** comprueba nada: si el valor es nulo, explotará igual. Úsalo solo cuando sabes algo que el compilador no puede deducir, y nunca como atajo para que desaparezcan los avisos.",
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Trata las advertencias de nulabilidad como errores en proyectos nuevos (`<WarningsAsErrors>nullable</WarningsAsErrors>`).",
            "Valida argumentos públicos con `ArgumentNullException.ThrowIfNull(x)` y `ArgumentException.ThrowIfNullOrEmpty(s)`.",
            "Usa atributos como `[NotNullWhen(true)]` en métodos `TryXxx` para que el análisis de flujo entienda tu API.",
            "Prefiere `is null` y `is not null` sobre `== null`: no dependen de sobrecargas del operador.",
            "En jerarquías de records, un `switch` exhaustivo sustituye a muchos métodos virtuales y mantiene la lógica en un solo lugar.",
          ],
        },
        {
          type: "p",
          text: "Al migrar un proyecto antiguo, activa NRT archivo por archivo con `#nullable enable` y empieza por las capas más internas (dominio, utilidades). Cada advertencia corregida es un contrato explícito: quien lea la firma `Usuario? Buscar(...)` sabe que debe contemplar el caso de no encontrarlo, sin abrir la implementación.",
        },
      ],
      keyTakeaways: [
        "Las switch expressions con patrones reemplazan cadenas de if y casts.",
        "Hay patrones de tipo, propiedad, posicionales, relacionales, lógicos y de lista.",
        "El compilador verifica exhaustividad y casos inalcanzables.",
        "Nullable enable distingue string de string? con análisis estático, sin coste en ejecución.",
        "El operador ! no protege de nada: úsalo solo con una justificación clara.",
      ],
    },
    {
      slug: "csharp-excepciones-e-idisposable",
      title: "Excepciones, IDisposable y gestión de recursos",
      summary:
        "Maneja errores con excepciones de forma profesional y libera recursos con using, IDisposable e IAsyncDisposable sin fugas.",
      skillId: "csharp",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En .NET los errores se comunican con **excepciones**. Bien empleadas, separan el camino feliz del manejo de fallos; mal empleadas, esconden bugs o destruyen el rendimiento. Esta lección cubre cuándo lanzar, cómo capturar y cómo garantizar que los recursos (archivos, conexiones, locks) se liberen siempre.",
        },
        { type: "h2", text: "Lanzar y capturar correctamente" },
        {
          type: "code",
          lang: "csharp",
          code: `public decimal CalcularTasa(string? codigo)
{
    ArgumentException.ThrowIfNullOrWhiteSpace(codigo);
    return codigo switch
    {
        "STD" => 0.16m,
        "RED" => 0.08m,
        _ => throw new ArgumentOutOfRangeException(nameof(codigo), codigo, "Código desconocido"),
    };
}

try
{
    var json = await File.ReadAllTextAsync(ruta);
    return JsonSerializer.Deserialize<Config>(json)!;
}
catch (FileNotFoundException)
{
    return Config.PorDefecto;           // caso esperado y recuperable
}
catch (JsonException ex) when (ex.LineNumber is not null)
{
    throw new ConfigInvalidaException($"Error en la línea {ex.LineNumber}", ex);
}`,
          caption: "Captura específica, filtros con when y excepciones envueltas con su causa interna.",
        },
        {
          type: "list",
          items: [
            "Captura **solo** lo que sabes manejar. Un `catch (Exception)` genérico tiene sentido en el borde de la aplicación (middleware, bucle principal) para registrar y responder, no en medio de la lógica.",
            "Para relanzar usa `throw;`, nunca `throw ex;`: este último reinicia la traza de pila y pierdes dónde ocurrió el error.",
            "Al envolver, pasa la excepción original como `innerException`.",
            "Los **filtros** `when` se evalúan antes de desenrollar la pila, así que el depurador y los logs conservan el contexto.",
            "`finally` se ejecuta siempre, haya excepción o no: ahí va la limpieza.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las excepciones son caras: capturar la pila cuesta microsegundos. No las uses para el control de flujo normal. Para entradas del usuario prefiere el patrón **Try** (`int.TryParse`, `dictionary.TryGetValue`) o un tipo resultado, y reserva las excepciones para situaciones realmente excepcionales.",
        },
        { type: "h2", text: "IDisposable y la sentencia using" },
        {
          type: "p",
          text: "El GC libera memoria administrada, pero no sabe cuándo cerrar un archivo, devolver una conexión al pool o soltar un handle del sistema operativo. Los tipos que poseen esos recursos implementan `IDisposable` y su método `Dispose()`. La sentencia `using` garantiza que se llame aunque haya una excepción, porque se traduce a un `try/finally`.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `// Declaración using (C# 8): se libera al salir del ámbito
using var conexion = new SqlConnection(cadena);
await conexion.OpenAsync();

// Recursos asíncronos: await using llama a DisposeAsync
await using var stream = File.Create("reporte.csv");
await using var writer = new StreamWriter(stream);
await writer.WriteLineAsync("id,total");

public sealed class Temporizador : IDisposable
{
    private readonly Stopwatch _sw = Stopwatch.StartNew();
    private readonly string _nombre;
    private bool _liberado;

    public Temporizador(string nombre) => _nombre = nombre;

    public void Dispose()
    {
        if (_liberado) return;          // Dispose debe ser idempotente
        _liberado = true;
        Console.WriteLine($"{_nombre}: {_sw.ElapsedMilliseconds} ms");
    }
}`,
        },
        {
          type: "p",
          text: "Las reglas para implementar `IDisposable`: haz `Dispose` idempotente, libera los objetos desechables que posees, y lanza `ObjectDisposedException` (con `ObjectDisposedException.ThrowIf(_liberado, this)`) si alguien usa el objeto después. El patrón completo con finalizador (`~Clase()`) y `Dispose(bool)` solo hace falta si manejas directamente recursos no administrados; en ese caso, mejor envuélvelos en un `SafeHandle`.",
        },
        { type: "h2", text: "Quién es dueño de qué" },
        {
          type: "p",
          text: "La pregunta clave es la **propiedad**: quien crea un recurso desechable es responsable de liberarlo. Si recibes un `Stream` por parámetro, normalmente no lo cierras tú. En ASP.NET Core el contenedor de DI libera automáticamente los servicios que él creó al terminar su ámbito, así que no llames a `Dispose` sobre servicios inyectados.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Un caso famoso: `HttpClient` implementa `IDisposable`, pero crearlo y destruirlo en cada petición agota los sockets. Usa `IHttpClientFactory` o una instancia compartida con `SocketsHttpHandler` y `PooledConnectionLifetime`.",
        },
        { type: "h2", text: "Excepciones personalizadas" },
        {
          type: "p",
          text: "Crea tus propias excepciones solo cuando el llamador necesite reaccionar de forma distinta a ese error. Hereda de `Exception` (no de `ApplicationException`), termina el nombre en `Exception` y ofrece los constructores estándar con mensaje e `innerException`. Para errores de dominio esperados, como \"saldo insuficiente\", muchos equipos prefieren devolver un resultado explícito en lugar de lanzar.",
        },
        {
          type: "p",
          text: "Y no olvides el borde de tu aplicación: un manejador global (en ASP.NET Core, `UseExceptionHandler` con `IExceptionHandler`) debe registrar la excepción completa con su traza y devolver al cliente un mensaje genérico, sin detalles internos. Mostrar la pila o la consulta SQL al usuario final es una fuga de información que facilita ataques.",
        },
      ],
      keyTakeaways: [
        "Captura solo las excepciones que puedes manejar y relanza con throw; para conservar la traza.",
        "Usa filtros when y envuelve con innerException para no perder contexto.",
        "No uses excepciones para control de flujo: prefiere los métodos Try.",
        "using y await using garantizan Dispose aunque haya errores.",
        "Libera solo lo que posees; el contenedor de DI libera lo que crea.",
      ],
    },

    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "csharp-async-await-y-tasks",
      title: "async/await y Tasks: concurrencia asíncrona en .NET",
      summary:
        "Aprende cómo funciona async/await, Task y ValueTask, cancelación con CancellationToken, Task.WhenAll y los errores que bloquean aplicaciones.",
      skillId: "csharp",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La programación asíncrona en C# permite que un hilo no se quede bloqueado esperando la red, el disco o la base de datos. En un servidor eso significa atender miles de peticiones con pocos hilos; en una app de escritorio, que la interfaz no se congele. `async`/`await` hace que ese código se lea casi como código secuencial, pero entender lo que pasa debajo evita bugs muy costosos.",
        },
        { type: "h2", text: "Qué hace realmente await" },
        {
          type: "p",
          text: "Un método `async` se compila en una **máquina de estados**. Cuando llega a un `await` sobre una tarea que todavía no terminó, el método registra una continuación y **devuelve el control** a quien lo llamó; el hilo queda libre. Cuando la operación termina, la continuación se programa y el método sigue desde donde estaba, posiblemente en otro hilo del pool. Si la tarea ya estaba completa, `await` continúa de inmediato sin coste extra.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public async Task<PerfilDto> ObtenerPerfilAsync(int id, CancellationToken ct)
{
    // Ambas peticiones arrancan a la vez
    Task<Usuario> usuarioTask = _usuarios.BuscarAsync(id, ct);
    Task<IReadOnlyList<Pedido>> pedidosTask = _pedidos.DelUsuarioAsync(id, ct);

    await Task.WhenAll(usuarioTask, pedidosTask);

    var usuario = await usuarioTask;   // ya completada: no espera
    var pedidos = await pedidosTask;
    return new PerfilDto(usuario.Nombre, pedidos.Count);
}`,
          caption: "Lanzar operaciones independientes y esperarlas juntas reduce la latencia total.",
        },
        { type: "h2", text: "Task, ValueTask y lo que no debes hacer" },
        {
          type: "list",
          items: [
            "Devuelve `Task` o `Task<T>` por defecto. `ValueTask<T>` sirve cuando el resultado suele estar disponible de forma síncrona (por ejemplo, una caché) y quieres evitar la asignación; solo puede esperarse **una vez**.",
            "Nunca uses `.Result`, `.Wait()` o `GetAwaiter().GetResult()` sobre código asíncrono en apps con contexto de sincronización (WPF, WinForms, ASP.NET clásico): provoca **deadlocks**. En ASP.NET Core no hay deadlock, pero bloqueas un hilo del pool y provocas *thread pool starvation*.",
            "Evita `async void`: sus excepciones no pueden capturarse y derriban el proceso. Solo es aceptable en manejadores de eventos de UI.",
            "`Task.Run` mueve trabajo **de CPU** al pool de hilos; no lo uses para envolver E/S que ya es asíncrona.",
            "En bibliotecas, `ConfigureAwait(false)` evita volver al contexto original; en ASP.NET Core no hay contexto y no es necesario.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "\"Async all the way\": si un método llama a algo asíncrono, él también debe ser `async` y su llamador también. Mezclar código síncrono que bloquea con código asíncrono es la causa número uno de servidores .NET que dejan de responder bajo carga.",
        },
        { type: "h2", text: "Cancelación cooperativa" },
        {
          type: "p",
          text: "La cancelación en .NET es **cooperativa**: pasas un `CancellationToken` a lo largo de la cadena de llamadas y cada operación lo revisa. ASP.NET Core te entrega `HttpContext.RequestAborted` cuando el cliente se desconecta, así evitas seguir consultando la base de datos para nadie.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));

try
{
    await foreach (var linea in LeerLineasAsync("datos.log", cts.Token))
        Procesar(linea);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Se agotó el tiempo");
}

static async IAsyncEnumerable<string> LeerLineasAsync(
    string ruta, [EnumeratorCancellation] CancellationToken ct = default)
{
    using var reader = File.OpenText(ruta);
    while (await reader.ReadLineAsync(ct) is { } linea)
        yield return linea;
}`,
          caption: "Timeout con CancellationTokenSource y streaming asíncrono con IAsyncEnumerable.",
        },
        { type: "h2", text: "Excepciones y concurrencia limitada" },
        {
          type: "p",
          text: "Si una tarea falla, `await` relanza su excepción. Con `Task.WhenAll`, `await` lanza solo la **primera**; las demás quedan en `task.Exception.InnerExceptions`. Para procesar muchos elementos con un límite de concurrencia, usa `Parallel.ForEachAsync` con `MaxDegreeOfParallelism`, o un `SemaphoreSlim`. Lanzar 10 000 peticiones HTTP a la vez con `WhenAll` saturará al servidor remoto y a tu propio pool de conexiones.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `await Parallel.ForEachAsync(urls,
    new ParallelOptions { MaxDegreeOfParallelism = 8, CancellationToken = ct },
    async (url, token) =>
    {
        var html = await http.GetStringAsync(url, token);
        await GuardarAsync(url, html, token);
    });`,
        },
        {
          type: "p",
          text: "Para estado compartido entre tareas, `lock` no puede contener un `await` (el compilador lo impide). Usa `SemaphoreSlim.WaitAsync`, colecciones concurrentes como `ConcurrentDictionary`, o mejor aún, diseña sin estado compartido usando `Channel<T>` como cola productor-consumidor.",
        },
        {
          type: "p",
          text: "Por último, recuerda la diferencia entre **asincronía** y **paralelismo**. `await` sobre E/S no usa ningún hilo mientras espera: es concurrencia sin hilos extra. El paralelismo (`Parallel.For`, PLINQ, `Task.Run`) reparte trabajo de CPU entre núcleos. Un endpoint que espera a la base de datos necesita lo primero; redimensionar mil imágenes, lo segundo.",
        },
      ],
      keyTakeaways: [
        "await libera el hilo mientras la operación está pendiente; el método se reanuda después.",
        "Lanza operaciones independientes juntas y espéralas con Task.WhenAll.",
        "Nunca bloquees con .Result o .Wait(): async all the way.",
        "Propaga CancellationToken en toda la cadena de llamadas.",
        "Limita la concurrencia con Parallel.ForEachAsync o SemaphoreSlim.",
      ],
    },
    {
      slug: "csharp-span-memoria-y-rendimiento",
      title: "Span<T>, memoria y rendimiento en .NET",
      summary:
        "Reduce asignaciones con Span, ReadOnlySpan, Memory, stackalloc y ArrayPool, y mide de verdad con BenchmarkDotNet.",
      skillId: "csharp",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Gran parte del salto de rendimiento de .NET en los últimos años viene de una idea: **trabajar sobre la memoria existente en lugar de copiarla**. `Span<T>` y sus hermanos permiten cortar arrays, cadenas y buffers sin asignar nada nuevo en el heap, lo que reduce la presión sobre el GC en rutas calientes como parsers, serializadores o servidores web.",
        },
        { type: "h2", text: "Qué es un `Span<T>`" },
        {
          type: "p",
          text: "Un `Span<T>` es una **vista** sobre una región contigua de memoria: un array, un trozo de memoria en el stack (`stackalloc`) o memoria nativa. Internamente es una referencia más una longitud. `ReadOnlySpan<T>` es la versión inmutable; `string.AsSpan()` te da un `ReadOnlySpan<char>` sobre una cadena sin copiarla. Hacer `Slice` de un span es gratis: no se crea ningún objeto.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `// Suma los números de "12,7,30,5" sin crear substrings ni arrays
static int SumarCsv(ReadOnlySpan<char> texto)
{
    int total = 0;
    foreach (var rango in texto.Split(','))      // .NET 9: MemoryExtensions.Split
        total += int.Parse(texto[rango], CultureInfo.InvariantCulture);
    return total;
}

Console.WriteLine(SumarCsv("12,7,30,5"));        // 54

// Buffer temporal en el stack: cero asignaciones en el heap
Span<byte> buffer = stackalloc byte[256];
int escritos = Encoding.UTF8.GetBytes("¡Hola, Forja!", buffer);
Console.WriteLine(Convert.ToHexString(buffer[..escritos]));`,
          caption: "Parsing sin substrings y buffers en el stack con stackalloc.",
        },
        { type: "h2", text: "Las reglas de los ref struct" },
        {
          type: "p",
          text: "`Span<T>` es un `ref struct`: el compilador garantiza que **nunca termine en el heap**, porque podría apuntar a memoria del stack que deja de existir. Por eso no puedes guardarlo en un campo de una clase, capturarlo en una lambda ni usarlo a través de un `await` (C# 13 relaja algunas de estas reglas en métodos async e iteradores, siempre que no cruce el `await`). Cuando necesitas guardar la vista o usarla en código asíncrono, usa `Memory<T>` o `ReadOnlyMemory<T>`, que sí pueden vivir en el heap y exponen `.Span` cuando vas a procesar.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Usa `stackalloc` solo con tamaños pequeños y acotados (por ejemplo, hasta 1 KB). Un tamaño que depende de la entrada del usuario puede provocar un `StackOverflowException`, que **no se puede capturar** y termina el proceso. Para tamaños variables, alquila de `ArrayPool<T>`.",
        },
        { type: "h2", text: "ArrayPool: reutilizar buffers grandes" },
        {
          type: "code",
          lang: "csharp",
          code: `byte[] alquilado = ArrayPool<byte>.Shared.Rent(64 * 1024); // puede ser más grande
try
{
    int leidos;
    while ((leidos = await stream.ReadAsync(alquilado.AsMemory(), ct)) > 0)
        hash.AppendData(alquilado.AsSpan(0, leidos));
}
finally
{
    ArrayPool<byte>.Shared.Return(alquilado); // siempre devolver
}`,
          caption: "Rent puede devolver un array mayor al pedido: usa siempre la longitud real que necesitas.",
        },
        { type: "h2", text: "Otras herramientas de rendimiento" },
        {
          type: "list",
          items: [
            "`StringBuilder` y `string.Create` para construir texto sin concatenaciones repetidas.",
            "Interpolación con `$\"...\"` sobre `DefaultInterpolatedStringHandler`: ya evita boxing en .NET 6+.",
            "`SearchValues<T>` (.NET 8) para búsquedas vectorizadas de varios caracteres o bytes.",
            "`FrozenDictionary` y `FrozenSet` para tablas de consulta que se construyen una vez.",
            "Source generators (`System.Text.Json`, `Regex` con `[GeneratedRegex]`, `LoggerMessage`) para mover trabajo de ejecución a compilación y habilitar Native AOT.",
            "Evita closures y LINQ en rutas extremadamente calientes; pasa estado explícito con lambdas `static`.",
          ],
        },
        { type: "h2", text: "Medir antes de optimizar" },
        {
          type: "p",
          text: "La intuición sobre rendimiento suele fallar. **BenchmarkDotNet** ejecuta tus variantes muchas veces, calienta el JIT, descarta ruido y reporta tiempos y bytes asignados con `[MemoryDiagnoser]`. En producción, `dotnet-counters` muestra la tasa de recolecciones y el tamaño del heap en vivo, y `dotnet-trace` captura perfiles para analizar en PerfView o Visual Studio.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `[MemoryDiagnoser]
public class ParseoBench
{
    private const string Datos = "12,7,30,5,88,41,3,19";

    [Benchmark(Baseline = true)]
    public int ConSplit() => Datos.Split(',').Sum(int.Parse);

    [Benchmark]
    public int ConSpan() => SumarCsv(Datos);
}
// dotnet run -c Release  → compara Mean y Allocated`,
        },
        {
          type: "p",
          text: "Optimiza solo lo que el perfil señale como caliente. Un código con spans y pools es más difícil de leer y mantener; en la mayoría de los endpoints de negocio, la latencia la domina la base de datos, no unas pocas asignaciones.",
        },
        {
          type: "p",
          text: "Si el arranque o el consumo de memoria importan (funciones serverless, contenedores pequeños), evalúa **Native AOT**: `dotnet publish -p:PublishAot=true` compila todo a código nativo, arranca en milisegundos y reduce la memoria, a cambio de prohibir reflexión dinámica y generación de código en tiempo de ejecución. Por eso los source generators son tan importantes en el .NET moderno.",
        },
      ],
      keyTakeaways: [
        "Span<T> es una vista sin copias sobre arrays, cadenas, stack o memoria nativa.",
        "Span es un ref struct: no puede ir al heap; usa Memory<T> para guardarlo o en async.",
        "stackalloc solo para tamaños pequeños y acotados; ArrayPool para buffers grandes.",
        "Los source generators y las colecciones Frozen mueven trabajo a compilación o inicio.",
        "Mide con BenchmarkDotNet y dotnet-counters antes de optimizar.",
      ],
    },

    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "csharp-testing-con-xunit",
      title: "Testing en C# con xUnit",
      summary:
        "Escribe pruebas unitarias con xUnit: Fact, Theory, fixtures, dobles de prueba, tests asíncronos y cobertura en tu pipeline de CI.",
      skillId: "csharp",
      level: "avanzado",
      minutes: 17,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "**xUnit** es el framework de pruebas más usado en el ecosistema .NET moderno; el propio equipo de ASP.NET Core lo utiliza. Su diseño favorece pruebas aisladas: crea **una instancia nueva de la clase de test por cada prueba**, así que el estado no se filtra de una a otra.",
        },
        { type: "h2", text: "Estructura de un proyecto de pruebas" },
        {
          type: "code",
          lang: "bash",
          code: `dotnet new xunit -n Tienda.Tests
dotnet add Tienda.Tests reference Tienda
dotnet test                                   # compila y ejecuta
dotnet test --collect:"XPlat Code Coverage"   # cobertura con coverlet`,
        },
        {
          type: "p",
          text: "La convención es un proyecto de tests por proyecto de producción, con nombres que describen comportamiento: `Retirar_ConSaldoInsuficiente_DevuelveFalse`. Sigue el patrón **Arrange, Act, Assert** y prueba una sola cosa por test.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public class CuentaBancariaTests
{
    [Fact]
    public void Retirar_ConSaldoInsuficiente_DevuelveFalseYNoCambiaSaldo()
    {
        // Arrange
        var cuenta = new CuentaBancaria("Ana", 100m);

        // Act
        var ok = cuenta.Retirar(150m);

        // Assert
        Assert.False(ok);
        Assert.Equal(100m, cuenta.Saldo);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-10)]
    public void Depositar_MontoNoPositivo_Lanza(decimal monto)
    {
        var cuenta = new CuentaBancaria("Ana", 0m);
        Assert.Throws<ArgumentOutOfRangeException>(() => cuenta.Depositar(monto));
    }
}`,
          caption: "[Fact] para un caso, [Theory] con [InlineData] para varios datos de entrada.",
        },
        { type: "h2", text: "Fixtures y ciclo de vida" },
        {
          type: "list",
          items: [
            "El **constructor** de la clase de test hace el setup y `IDisposable.Dispose` (o `IAsyncLifetime`) la limpieza de cada prueba.",
            "`IClassFixture<T>` comparte un objeto costoso (por ejemplo, un contenedor de base de datos) entre todas las pruebas de una clase.",
            "`ICollectionFixture<T>` lo comparte entre varias clases agrupadas con `[Collection]`.",
            "Las clases de test de distintas colecciones corren **en paralelo** por defecto: el estado estático compartido rompe pruebas de forma intermitente.",
            "`[MemberData]` y `TheoryData<T>` permiten datos de prueba tipados y complejos.",
          ],
        },
        { type: "h2", text: "Dobles de prueba y diseño testeable" },
        {
          type: "p",
          text: "Para aislar la unidad, sus dependencias deben llegar por el constructor como interfaces o abstracciones. Bibliotecas como **NSubstitute** o **Moq** generan dobles; pero no abuses: simular todo produce tests frágiles que verifican la implementación, no el comportamiento. El tiempo es una dependencia típica: en .NET 8 inyecta `TimeProvider` y en las pruebas usa `FakeTimeProvider`.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `public sealed class ServicioSuscripcion(IRepositorio repo, TimeProvider reloj)
{
    public async Task<bool> EstaVigenteAsync(int id)
    {
        var s = await repo.BuscarAsync(id);
        return s is not null && s.Vence > reloj.GetUtcNow();
    }
}

public class ServicioSuscripcionTests
{
    [Fact]
    public async Task EstaVigente_SuscripcionVencida_DevuelveFalse()
    {
        var reloj = new FakeTimeProvider(new DateTimeOffset(2026, 3, 1, 0, 0, 0, TimeSpan.Zero));
        var repo = Substitute.For<IRepositorio>();
        repo.BuscarAsync(7).Returns(new Suscripcion(7, Vence: reloj.GetUtcNow().AddDays(-1)));

        var sut = new ServicioSuscripcion(repo, reloj);

        Assert.False(await sut.EstaVigenteAsync(7));
    }
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los tests asíncronos deben devolver `async Task`, nunca `async void`: xUnit no podría esperar su resultado y la prueba pasaría aunque fallara. Lo mismo con `Assert.ThrowsAsync`: siempre lleva `await`.",
        },
        { type: "h2", text: "Más allá de los tests unitarios" },
        {
          type: "p",
          text: "Una buena suite combina muchos tests unitarios rápidos con tests de integración que tocan la base de datos real. **Testcontainers** levanta PostgreSQL o SQL Server en Docker durante las pruebas, lo cual detecta problemas que un proveedor en memoria esconde. Configura `dotnet test` en tu CI para que falle el build ante cualquier prueba roja, publica la cobertura y vigila las pruebas intermitentes: una prueba que falla \"a veces\" casi siempre indica estado compartido o dependencia del reloj.",
        },
        { type: "h2", text: "Qué hace que un test sea bueno" },
        {
          type: "list",
          items: [
            "**Rápido**: cientos de tests unitarios deben correr en segundos, o nadie los ejecutará antes de hacer push.",
            "**Determinista**: sin dependencias del reloj real, de la red, del orden de ejecución ni de datos aleatorios sin semilla.",
            "**Legible**: el nombre cuenta qué se espera y el cuerpo se entiende sin saltar a otros archivos.",
            "**Enfocado en comportamiento**: verifica resultados observables, no qué métodos privados se llamaron.",
            "**Útil cuando falla**: el mensaje de la aserción debe indicar qué salió mal; `Assert.Equal(esperado, real)` con el orden correcto ayuda.",
          ],
        },
        {
          type: "p",
          text: "Para ganar confianza en la calidad de la suite, además de la cobertura de líneas puedes usar **pruebas de mutación** con Stryker.NET: modifica tu código (cambia un `>` por `>=`, elimina una línea) y comprueba si algún test falla. Las mutaciones que sobreviven revelan comportamientos que nadie está verificando.",
        },
      ],
      keyTakeaways: [
        "xUnit crea una instancia de la clase de test por prueba: el estado no se comparte.",
        "Usa Fact para casos únicos y Theory con InlineData o MemberData para tablas de casos.",
        "Comparte recursos costosos con IClassFixture o ICollectionFixture.",
        "Inyecta dependencias, incluido TimeProvider, para que el código sea testeable.",
        "Los tests async deben devolver Task y usar await en las aserciones asíncronas.",
      ],
    },
    {
      slug: "csharp-seguridad-y-buenas-practicas",
      title: "Seguridad y buenas prácticas en aplicaciones C#",
      summary:
        "Protege tus aplicaciones .NET: consultas parametrizadas, criptografía correcta, gestión de secretos, deserialización segura y analizadores.",
      skillId: "csharp",
      level: "avanzado",
      minutes: 17,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "C# es un lenguaje con memoria administrada, así que te libra de desbordamientos de buffer clásicos. Pero la mayoría de las vulnerabilidades reales están en otro lado: inyección, criptografía casera, secretos en el repositorio, deserialización insegura y dependencias desactualizadas. Esta lección recorre las que más aparecen en auditorías de código .NET.",
        },
        { type: "h2", text: "Inyección SQL y de comandos" },
        {
          type: "p",
          text: "Nunca construyas consultas concatenando entrada del usuario. Usa parámetros, que el driver envía separados del texto SQL. EF Core parametriza automáticamente sus consultas LINQ y también `FromSql($\"...\")` con interpolación, porque convierte cada valor interpolado en un parámetro. En cambio, `FromSqlRaw` con una cadena construida a mano es tan peligroso como concatenar.",
        },
        {
          type: "code",
          lang: "csharp",
          code: `// MAL: inyección SQL
var sql = "SELECT * FROM Usuarios WHERE Email = '" + email + "'";

// BIEN: ADO.NET con parámetros
await using var cmd = new SqlCommand("SELECT Id FROM Usuarios WHERE Email = @email", conn);
cmd.Parameters.Add("@email", SqlDbType.NVarChar, 256).Value = email;

// BIEN: EF Core convierte {email} en un parámetro
var usuario = await db.Usuarios
    .FromSql($"SELECT * FROM Usuarios WHERE Email = {email}")
    .SingleOrDefaultAsync();

// Procesos: pasa argumentos como lista, nunca una línea de shell concatenada
var psi = new ProcessStartInfo("convert") { ArgumentList = { entrada, "-resize", "50%", salida } };`,
        },
        { type: "h2", text: "Criptografía: usa las primitivas correctas" },
        {
          type: "list",
          items: [
            "Contraseñas: nunca SHA-256 a secas. Usa un algoritmo lento con sal, como PBKDF2 (`Rfc2898DeriveBytes.Pbkdf2` con SHA-256 y cientos de miles de iteraciones) o el `PasswordHasher<T>` de ASP.NET Core Identity.",
            "Números aleatorios para tokens: `RandomNumberGenerator.GetBytes` o `RandomNumberGenerator.GetHexString`, nunca `System.Random`.",
            "Cifrado simétrico: `AesGcm` (autenticado) con un nonce único por mensaje.",
            "Comparar tokens o firmas: `CryptographicOperations.FixedTimeEquals` para evitar ataques de tiempo.",
            "Nada de MD5, SHA-1, DES ni modo ECB para seguridad.",
          ],
        },
        {
          type: "code",
          lang: "csharp",
          code: `public static class HashContrasena
{
    private const int Iteraciones = 600_000;

    public static string Crear(string contrasena)
    {
        byte[] sal = RandomNumberGenerator.GetBytes(16);
        byte[] hash = Rfc2898DeriveBytes.Pbkdf2(contrasena, sal, Iteraciones, HashAlgorithmName.SHA256, 32);
        return $"{Iteraciones}.{Convert.ToBase64String(sal)}.{Convert.ToBase64String(hash)}";
    }

    public static bool Verificar(string contrasena, string almacenado)
    {
        var partes = almacenado.Split('.');
        int iter = int.Parse(partes[0], CultureInfo.InvariantCulture);
        byte[] sal = Convert.FromBase64String(partes[1]);
        byte[] esperado = Convert.FromBase64String(partes[2]);
        byte[] real = Rfc2898DeriveBytes.Pbkdf2(contrasena, sal, iter, HashAlgorithmName.SHA256, esperado.Length);
        return CryptographicOperations.FixedTimeEquals(real, esperado);
    }
}`,
          caption: "Hash de contraseñas con PBKDF2, sal aleatoria y comparación en tiempo constante.",
        },
        { type: "h2", text: "Secretos y deserialización" },
        {
          type: "p",
          text: "Las cadenas de conexión, claves de API y certificados **nunca** van en el código ni en `appsettings.json` versionado. En desarrollo usa `dotnet user-secrets`; en producción, variables de entorno inyectadas por la plataforma o un almacén como Azure Key Vault, AWS Secrets Manager o HashiCorp Vault, idealmente con identidades administradas en vez de contraseñas.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`BinaryFormatter` está obsoleto y fue eliminado en .NET 9 porque deserializar datos no confiables con él permite ejecutar código arbitrario. Lo mismo aplica a `Newtonsoft.Json` con `TypeNameHandling` distinto de `None`. Usa `System.Text.Json` con tipos concretos y nunca dejes que el payload decida qué tipo instanciar.",
        },
        { type: "h2", text: "Defensa en profundidad en el día a día" },
        {
          type: "list",
          items: [
            "Activa los **analizadores** de .NET (`<AnalysisLevel>latest-recommended</AnalysisLevel>`) y trata las advertencias de seguridad (reglas CA2xxx, CA5xxx) como errores.",
            "Revisa dependencias vulnerables con `dotnet list package --vulnerable` y activa auditoría de NuGet en el build.",
            "Valida y normaliza rutas de archivos: `Path.GetFullPath` y comprueba que el resultado quede dentro del directorio permitido para evitar *path traversal*.",
            "Para expresiones regulares sobre entrada externa, define un `matchTimeout` o usa `RegexOptions.NonBacktracking` para prevenir ReDoS.",
            "No registres datos sensibles (contraseñas, tokens, números de tarjeta) en los logs.",
            "Mantén el runtime actualizado: Microsoft publica parches de seguridad mensuales para .NET.",
          ],
        },
        {
          type: "p",
          text: "La seguridad no es una fase al final del proyecto: es una costumbre. Un pipeline que compila con analizadores estrictos, escanea dependencias y ejecuta pruebas en cada pull request detecta la mayoría de estos problemas antes de que lleguen a producción.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Una buena referencia para priorizar es el **OWASP Top 10** y la guía OWASP de .NET: casi todos sus puntos (control de acceso roto, inyección, configuración insegura, componentes vulnerables) tienen una contramedida concreta en el ecosistema .NET.",
        },
      ],
      keyTakeaways: [
        "Parametriza siempre las consultas; FromSqlRaw con concatenación es inyección SQL.",
        "Hashea contraseñas con PBKDF2 o PasswordHasher y genera tokens con RandomNumberGenerator.",
        "Los secretos van en user-secrets, variables de entorno o un vault, nunca en el repositorio.",
        "No uses BinaryFormatter ni deserialización polimórfica controlada por el payload.",
        "Analizadores, auditoría de NuGet y actualizaciones del runtime son parte del pipeline.",
      ],
    },
  ],
};

export default track;
