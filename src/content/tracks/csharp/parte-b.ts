import type { Lesson } from "../../types";

/** C#: Modelar datos (cont.) y Colecciones y LINQ (lecciones 9–16). Ver docs/curriculum/csharp.md */
const lessons: Lesson[] = [
  {
    slug: "csharp-herencia-e-interfaces",
    title: "Interfaces y herencia",
    summary: "Haz que distintas clases se usen de la misma forma con interfaces, entiende herencia, virtual y override, y por qué conviene preferir la composición.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 8,
    module: "Modelar datos",
    objective: "definir una interfaz, implementarla en varias clases y decidir entre herencia y composición para un caso concreto.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda acepta tarjeta, transferencia y billetera virtual. El método de cobro está lleno de `if (medio == \"tarjeta\") … else if …`. Cada vez que agregan un medio de pago nuevo, alguien toca ese método y rompe otro caso. Lo que quieres es que el cobro diga «cobra» sin saber qué medio es.",
      },
      {
        type: "term",
        term: "Interfaz",
        definition: "un contrato que dice qué métodos debe tener una clase, sin decir cómo los hace. Cualquier clase que lo cumple se puede usar donde se pide esa interfaz.",
      },
      {
        type: "term",
        term: "Polimorfismo",
        definition: "poder tratar objetos de clases distintas de la misma forma, porque todos cumplen el mismo contrato. Cada uno responde a su manera.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un enchufe. La pared no sabe si conectas una lámpara, un cargador o una licuadora: solo exige que el aparato tenga la forma correcta. La interfaz es la forma del enchufe; cada clase es un aparato distinto que la cumple.",
      },
      { type: "h2", text: "Un contrato, muchas implementaciones" },
      {
        type: "code",
        lang: "csharp",
        code: `static void Pagar(IMedioDePago medio, decimal total) => medio.Cobrar(total);

public interface IMedioDePago
{
    bool Cobrar(decimal monto);
}

public sealed class Tarjeta : IMedioDePago
{
    public bool Cobrar(decimal monto) { /* llama al banco */ return true; }
}
public sealed class Transferencia : IMedioDePago
{
    public bool Cobrar(decimal monto) { /* genera un CBU o CLABE */ return true; }
}`,
        caption: "Por convención, los nombres de interfaces empiezan con I.",
      },
      {
        type: "p",
        text: "`Pagar` recibe cualquier `IMedioDePago`: no necesita saber cuál es. Para agregar billetera virtual, creas una clase nueva que implemente la interfaz, y `Pagar` no se toca. `sealed` indica que nadie puede heredar de esa clase: es un buen valor por defecto cuando no la diseñaste para extenderla.",
      },
      {
        type: "check",
        question: "Agregas la clase `BilleteraVirtual : IMedioDePago`. ¿Qué tienes que cambiar en el método `Pagar`?",
        options: [
          "Agregar un `if` en `Pagar` para el nuevo medio de pago.",
          "Nada: `Pagar` trabaja con la interfaz, y la clase nueva la cumple.",
          "Cambiar el parámetro de `Pagar` a `BilleteraVirtual` para que la acepte.",
        ],
        answer: 1,
        explanation: "Esa es la ventaja del polimorfismo: el código que usa la interfaz no cambia cuando aparecen implementaciones nuevas. El compilador verifica que la clase nueva tenga `Cobrar`.",
      },
      { type: "h2", text: "Herencia: compartir código con una clase base" },
      {
        type: "term",
        term: "Herencia",
        definition: "crear una clase a partir de otra, que recibe sus datos y métodos y puede cambiar algunos. En C# una clase hereda de una sola clase base, pero puede cumplir muchas interfaces.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `public abstract class Envio
{
    public abstract decimal Costo(decimal pesoKg);        // cada hija lo define
    public virtual string Descripcion() => "Envío estándar"; // se puede cambiar
}

public sealed class EnvioExpress : Envio
{
    public override decimal Costo(decimal pesoKg) => 1500m + pesoKg * 200m;
    public override string Descripcion() => "Llega mañana";
}`,
      },
      {
        type: "p",
        text: "Una clase `abstract` no se puede crear con `new`: solo sirve de base. Un método `abstract` obliga a las hijas a escribirlo; uno `virtual` trae una versión que las hijas pueden reemplazar con `override`. Si una hija no escribe `override`, usa la versión de la base.",
      },
      {
        type: "compare",
        caption: "Herencia frente a composición",
        columns: ["Herencia («es un»)", "Composición («tiene un»)"],
        rows: [
          { label: "Idea", values: ["`EnvioExpress` es un `Envio`", "`Pedido` tiene un `IMedioDePago`"] },
          { label: "Cambiar después", values: ["Difícil: la hija depende de la base", "Fácil: cambias la pieza"] },
          { label: "Cuándo", values: ["Familias muy estables y pequeñas", "Casi todo lo demás"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: jerarquías de herencia profundas (`Animal → Mamifero → Perro → PerroDeRaza…`). Cada cambio en una clase de arriba puede romper todas las de abajo. Los equipos experimentados prefieren interfaces pequeñas y objetos que se combinan.",
      },
      {
        type: "try",
        prompt: "Un `Notificador` debe avisar a clientes por correo, SMS o WhatsApp, y el equipo quiere poder agregar canales sin tocar el resto. ¿Cómo lo diseñarías?",
        answer: "Una interfaz `ICanal` con un método `Enviar(string destino, string mensaje)`, una clase por canal (`Correo`, `Sms`, `WhatsApp`) y un `Notificador` que recibe uno o varios `ICanal`. Agregar un canal es crear una clase nueva: eso es composición con interfaces.",
      },
      {
        type: "check",
        question: "¿Cuál de estos diseños es más fácil de probar y de cambiar?",
        options: [
          "Una clase `Pedido` que hereda de `ConexionBaseDeDatos` para poder guardarse sola, sin depender de nadie.",
          "Una clase `Pedido` que recibe un `IRepositorioPedidos` en el constructor y lo usa para guardarse.",
          "Una clase `Pedido` que crea por dentro `new SqlConnection(...)` con la cadena de conexión fija.",
        ],
        answer: 1,
        explanation: "Recibir una interfaz permite pasarle una implementación falsa en los tests y cambiar de base de datos sin tocar `Pedido`. Heredar de una conexión mezcla dos responsabilidades, y crearla adentro ata la clase a una base concreta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay un error que aparece en casi todos los programas: intentar usar un objeto que no existe. En C# moderno el compilador te ayuda a evitarlo antes de ejecutar. Lo verás en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Una interfaz es un contrato: cualquier clase que la cumple se usa donde se pide.",
      "El polimorfismo permite agregar implementaciones nuevas sin tocar el código que las usa.",
      "`abstract` obliga a las hijas a definir un método; `virtual` permite cambiarlo con `override`.",
      "Prefiere composición con interfaces pequeñas antes que jerarquías de herencia profundas.",
    ],
  },
  {
    slug: "csharp-null-y-tipos-anulables",
    title: "null sin sorpresas: tipos anulables",
    summary: "Entiende qué es null, cómo el compilador te avisa antes de un NullReferenceException y cómo usar ?, ??, ?. y required con seguridad.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 8,
    module: "Modelar datos",
    objective: "declarar qué datos pueden faltar, manejar los valores `null` con `?.`, `??` e `is null`, y evitar el `NullReferenceException`.",
    blocks: [
      {
        type: "p",
        text: "Un usuario se registra sin teléfono. Días después, el sistema intenta mandarle un SMS, ejecuta `usuario.Telefono.Length` y la app se cae con `NullReferenceException`. Es el error más común en C# y en muchos otros lenguajes: usar algo que no existe. C# moderno puede avisarte antes de que pase.",
      },
      {
        type: "term",
        term: "null",
        definition: "el valor que significa «aquí no hay ningún objeto». Una variable de un tipo de referencia puede valer `null` si no apunta a nada.",
      },
      {
        type: "term",
        term: "Tipos de referencia anulables",
        definition: "una función del compilador que distingue `string` (nunca debería ser null) de `string?` (puede ser null) y te advierte si usas un valor que podría faltar sin revisarlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario con campos obligatorios y opcionales. El signo `?` es la etiqueta «opcional»: le avisa a quien lea los datos que ese casillero puede venir vacío y que tiene que revisarlo antes de usarlo.",
      },
      { type: "h2", text: "Decir qué puede faltar" },
      {
        type: "code",
        lang: "csharp",
        code: `public sealed class Usuario
{
    public required string Email { get; init; }   // obligatorio al crear
    public string? Telefono { get; init; }         // puede faltar
}

var u = new Usuario { Email = "ana@mail.com" };

// int largo = u.Telefono.Length;     // advertencia: Telefono puede ser null
int largo = u.Telefono?.Length ?? 0;  // si es null, usa 0

if (u.Telefono is not null)
    Console.WriteLine($"SMS a {u.Telefono}");`,
      },
      {
        type: "p",
        text: "`required` obliga a asignar `Email` al crear el objeto; si lo olvidas, no compila. `init` permite asignarla solo al crear. `?.` accede solo si el valor no es null; si lo es, el resultado es null. `??` da un valor alternativo cuando lo de la izquierda es null. `is not null` revisa explícitamente.",
      },
      {
        type: "check",
        question: "Tienes `string? ciudad = BuscarCiudad(cp);`. ¿Qué expresión devuelve la ciudad en mayúsculas, o «DESCONOCIDA» si no se encontró?",
        options: [
          "`ciudad.ToUpper() ?? \"DESCONOCIDA\"`",
          "`ciudad?.ToUpper() ?? \"DESCONOCIDA\"`",
          "`ciudad!.ToUpper() ?? \"DESCONOCIDA\"`",
        ],
        answer: 1,
        explanation: "`?.` evita llamar a `ToUpper` sobre null y `??` aporta el valor de reemplazo. La primera puede lanzar `NullReferenceException` y la tercera solo silencia la advertencia: falla igual si `ciudad` es null.",
      },
      { type: "h2", text: "Cómo te ayuda el compilador" },
      {
        type: "p",
        text: "Los proyectos nuevos traen `<Nullable>enable</Nullable>` en el `.csproj`. Con eso, el compilador sigue el flujo de tu código: si revisaste `is not null` antes, sabe que dentro del `if` el valor existe y no te advierte. No cambia nada al ejecutar: es una revisión previa que documenta en cada firma qué puede faltar.",
      },
      {
        type: "diagram",
        caption: "Con anulables activados, el compilador frena el error antes de ejecutar en lugar de que lo descubra un usuario.",
        layout: "flow",
        nodes: [
          { label: "Declaras `string?`", sub: "«esto puede faltar»" },
          { label: "Lo usas sin revisar", sub: "u.Telefono.Length" },
          { label: "Advertencia al compilar", sub: "CS8602", highlight: true },
          { label: "Lo corriges", sub: "?. , ?? o is not null" },
        ],
      },
      {
        type: "p",
        text: "Los tipos de valor funcionan parecido: `int` nunca es null, pero `int?` sí. Es útil para datos que pueden no existir, como `int? edad` en un formulario donde la edad es opcional. Con `edad ?? 0` o `edad.HasValue` revisas si hay dato.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El operador `!` (por ejemplo, `ciudad!.Length`) le dice al compilador «confía en mí, no es null». No revisa nada: si te equivocas, el programa explota igual. Úsalo solo cuando sabes algo que el compilador no puede deducir, nunca para que desaparezcan las advertencias.",
      },
      {
        type: "try",
        prompt: "Un método público recibe `string nombre` y no debería aceptar null ni texto vacío, porque viene de otro sistema que puede no respetar las anotaciones. ¿Cómo lo validas en una línea al empezar el método?",
        answer: "`ArgumentException.ThrowIfNullOrWhiteSpace(nombre);`. Lanza una excepción clara con el nombre del parámetro si viene null, vacío o con solo espacios. Para objetos que no son texto existe `ArgumentNullException.ThrowIfNull(x);`.",
      },
      {
        type: "check",
        question: "Un método se declara `Usuario? Buscar(string email)`. ¿Qué te dice la firma, sin leer el código?",
        options: [
          "Que siempre devuelve un usuario, y que el `?` solo indica que el método es asíncrono.",
          "Que puede no encontrar al usuario y devolver null: tienes que contemplar ese caso.",
          "Que el email puede ser null y el método lo acepta sin lanzar una excepción.",
        ],
        answer: 1,
        explanation: "El `?` está en el tipo de retorno: el resultado puede faltar. El parámetro `string email` sin `?` indica que el email no debería ser null. La firma documenta el contrato.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya usaste `is` para preguntar si algo es null. Esa misma palabra hace mucho más: puede preguntar por el tipo y la forma de un dato y reemplazar cadenas enteras de `if`. Eso es pattern matching, lo próximo.",
      },
    ],
    keyTakeaways: [
      "`string?` declara que un dato puede faltar; `string` declara que no debería.",
      "`?.` accede solo si hay valor y `??` aporta un valor de reemplazo.",
      "`required` obliga a asignar una propiedad al crear el objeto.",
      "El operador `!` no protege de nada: solo silencia la advertencia.",
    ],
  },
  {
    slug: "csharp-pattern-matching",
    title: "Pattern matching: preguntar por la forma de los datos",
    summary: "Reemplaza cadenas de if y conversiones con expresiones switch y patrones de tipo, propiedad, relacionales y de lista.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 9,
    module: "Modelar datos",
    objective: "escribir expresiones `switch` con patrones de tipo, de propiedad y relacionales para decidir según la forma de un dato.",
    blocks: [
      {
        type: "p",
        text: "Una app de envíos calcula el costo según el paquete: si es un sobre, tarifa fija; si es una caja, según el peso; si pesa más de 30 kg, otra tarifa. El código terminó con diez `if`, conversiones de tipo y un caso olvidado que cobra 0. Hay una forma más corta y más segura de escribir estas decisiones.",
      },
      {
        type: "term",
        term: "Pattern matching",
        definition: "comprobar si un dato tiene cierta forma (un tipo, ciertos valores en sus propiedades, un rango) y, si la tiene, usar sus partes directamente.",
      },
      {
        type: "term",
        term: "Expresión switch",
        definition: "una expresión que compara un valor contra una lista de patrones, de arriba abajo, y devuelve el resultado del primero que coincide.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el clasificador de una oficina de correos: «¿es un sobre? a esta bandeja. ¿Es una caja de más de 30 kg? a carga pesada. ¿Cualquier otra caja? a la cinta». Mira la forma de cada paquete y lo manda a un lugar. El primer criterio que encaja gana.",
      },
      { type: "h2", text: "Expresiones switch con records" },
      {
        type: "code",
        lang: "csharp",
        code: `static double Area(Figura f) => f switch
{
    Circulo { Radio: <= 0 } => throw new ArgumentException("Radio inválido"),
    Circulo c => Math.PI * c.Radio * c.Radio,
    Rectangulo(var w, var h) when w == h => w * w,   // un cuadrado
    Rectangulo(var w, var h) => w * h,
    _ => throw new NotSupportedException(f.GetType().Name),
};

abstract record Figura;
record Circulo(double Radio) : Figura;
record Rectangulo(double Ancho, double Alto) : Figura;`,
        caption: "Cada línea es un patrón y su resultado; _ es «cualquier otro caso».",
      },
      {
        type: "list",
        items: [
          "`Circulo c`: patrón de **tipo**. Si `f` es un `Circulo`, lo guarda en `c` ya convertido.",
          "`Circulo { Radio: <= 0 }`: patrón de **propiedad**. Mira el valor de una propiedad.",
          "`Rectangulo(var w, var h)`: patrón **posicional**. Separa los datos del record en variables.",
          "`when w == h`: una **guarda**, una condición extra para ese caso.",
        ],
      },
      {
        type: "check",
        question: "En la expresión de arriba, si cambias el orden y pones `Circulo c` antes de `Circulo { Radio: <= 0 }`, ¿qué pasa?",
        options: [
          "Nada, el orden no importa: C# siempre elige el patrón más específico entre todos los casos del switch.",
          "Error de compilación: el segundo caso nunca se alcanzaría, porque `Circulo c` atrapa todos.",
          "Los círculos con radio 0 lanzan la excepción igual, porque los patrones se evalúan todos.",
        ],
        answer: 1,
        explanation: "Los patrones se evalúan de arriba abajo y gana el primero. El compilador detecta que un caso quedó tapado por otro anterior y lo marca como error, lo cual evita bugs silenciosos.",
      },
      { type: "h2", text: "Rangos, combinaciones y el operador is" },
      {
        type: "code",
        lang: "csharp",
        code: `static decimal CostoEnvio(decimal kg) => kg switch
{
    <= 0 => throw new ArgumentOutOfRangeException(nameof(kg)),
    < 1 => 800m,
    >= 1 and < 30 => 800m + kg * 120m,
    _ => 5000m,                        // carga pesada
};

static string Describir(int[] v) => v switch
{
    [] => "vacío",
    [var unico] => $"solo {unico}",
    [var primero, .., var ultimo] => $"de {primero} a {ultimo}",
};`,
      },
      {
        type: "p",
        text: "Los patrones **relacionales** (`< 1`, `>= 30`) y **lógicos** (`and`, `or`, `not`) describen rangos sin repetir la variable. Los patrones de **lista** miran la forma de un arreglo: `[]` vacío, `..` «lo que haya en el medio». Y `is` usa los mismos patrones dentro de un `if`: `dato is string { Length: > 0 } texto` revisa tipo y largo, y te deja `texto` listo.",
      },
      {
        type: "try",
        prompt: "Escribe una expresión switch que reciba un `int` de temperatura y devuelva «helada» si es menor que 0, «fresco» de 0 a 17, «agradable» de 18 a 27 y «calor» desde 28.",
        answer: "`t switch { < 0 => \"helada\", <= 17 => \"fresco\", <= 27 => \"agradable\", _ => \"calor\" }`. Como gana el primer patrón que coincide, no hace falta repetir el límite inferior en cada caso.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si haces un switch sobre un `enum` y olvidas un valor, el compilador te advierte que no cubriste todos los casos. Por eso, cuando agregas un valor nuevo al enum, el compilador te muestra cada lugar que hay que actualizar.",
      },
      {
        type: "check",
        question: "Lees líneas como `circulo 2` o `cuadrado 3` y quieres decidir qué hacer según el nombre y la cantidad de medidas. ¿Qué herramienta encaja mejor tras separar la línea en un arreglo de partes?",
        options: [
          "Una expresión switch con patrones de lista, como `[\"circulo\", var r] => …`.",
          "Diez `if` anidados que revisan `partes.Length` y `partes[0]` por separado.",
          "Un `try/catch` que intenta todas las fórmulas hasta que una funcione.",
        ],
        answer: 0,
        explanation: "Los patrones de lista revisan el largo y el contenido de un arreglo de una sola vez y nombran las partes. Es más corto que los `if` anidados, y usar excepciones para elegir un camino es lento y confuso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con records, interfaces y pattern matching ya modelas datos como en un equipo profesional. Ahora toca organizarlos: buscar un producto por código, quitar duplicados, atender pedidos por prioridad. Para eso están los diccionarios y otras colecciones.",
      },
    ],
    keyTakeaways: [
      "Una expresión switch compara un valor contra patrones de arriba abajo y gana el primero que coincide.",
      "Hay patrones de tipo, propiedad, posicionales, relacionales, lógicos y de lista.",
      "`is` usa los mismos patrones dentro de un `if` y deja la variable lista para usar.",
      "El compilador avisa de casos inalcanzables y de casos sin cubrir.",
    ],
    practice: ["csharp-areas-con-pattern-matching"],
  },
  {
    slug: "csharp-diccionarios-y-conjuntos",
    title: "Diccionarios, conjuntos y colas",
    summary: "Busca datos por clave con Dictionary, quita duplicados con HashSet y atiende tareas en orden con Queue, Stack y PriorityQueue.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 9,
    module: "Colecciones y LINQ",
    objective: "elegir entre `Dictionary`, `HashSet`, `Queue`, `Stack` y `PriorityQueue` según lo que necesita tu programa, y usarlos sin los errores típicos.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene 50.000 productos en una lista. Cada vez que alguien escanea un código de barras, el programa recorre la lista entera buscándolo. Con pocos productos no se notaba; ahora la caja tarda segundos por artículo. No hace falta una computadora más rápida: hace falta la colección correcta.",
      },
      {
        type: "term",
        term: "Diccionario",
        definition: "una colección de pares clave-valor: guardas cada dato junto a una clave única, como el código de barras, y lo encuentras al instante por esa clave.",
      },
      {
        type: "term",
        term: "Conjunto (HashSet)",
        definition: "una colección sin repetidos que responde muy rápido «¿este elemento ya está?».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Buscar en una lista es leer una agenda página por página. Un diccionario es la agenda con pestañas por letra: vas directo a la «M» y encuentras a María. No importa si la agenda tiene 100 o 100.000 contactos: tardas casi lo mismo.",
      },
      { type: "h2", text: "Dictionary y HashSet" },
      {
        type: "code",
        lang: "csharp",
        code: `var stock = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase)
{
    ["7791234"] = 10,
    ["7795678"] = 0,
};

stock["7790000"] = 25;                          // agrega o reemplaza

if (stock.TryGetValue("7791234", out int cantidad))
    Console.WriteLine($"Quedan {cantidad}");

int otro = stock.GetValueOrDefault("no-existe"); // 0, sin error

var vistos = new HashSet<string>();
bool esNuevo = vistos.Add("ana@mail.com");      // false si ya estaba`,
      },
      {
        type: "p",
        text: "`Dictionary<string, int>` usa claves `string` y valores `int`. `TryGetValue` busca y te dice si encontró, sin romper nada. En cambio, `stock[\"no-existe\"]` para leer lanza `KeyNotFoundException`. El `StringComparer.OrdinalIgnoreCase` hace que «ABC» y «abc» sean la misma clave; elige el comparador a propósito cuando la clave es texto.",
      },
      {
        type: "check",
        question: "Tienes que revisar si cada uno de 100.000 correos de una lista ya existe en otra lista de 100.000. ¿Qué haces?",
        options: [
          "Para cada correo, `otraLista.Contains(correo)` sobre la `List<string>`.",
          "Cargar la otra lista en un `HashSet<string>` y preguntar `Contains` ahí.",
          "Ordenar las dos listas alfabéticamente y compararlas a ojo, línea por línea.",
        ],
        answer: 1,
        explanation: "`List.Contains` recorre la lista entera en cada pregunta: 100.000 por 100.000 comparaciones. Un `HashSet` responde casi al instante, así que el total pasa de minutos a milisegundos.",
      },
      { type: "h2", text: "Colas, pilas y prioridades" },
      {
        type: "compare",
        caption: "Tres formas de atender elementos en orden",
        columns: ["Sale primero", "Ejemplo real"],
        rows: [
          { label: "`Queue<T>` (cola)", values: ["El que llegó primero", "Pedidos que se preparan en orden de llegada"] },
          { label: "`Stack<T>` (pila)", values: ["El que llegó último", "El botón «deshacer» de un editor"] },
          { label: "`PriorityQueue<T, P>`", values: ["El de menor prioridad numérica", "Guardia de un hospital: primero lo más urgente"] },
        ],
      },
      {
        type: "code",
        lang: "csharp",
        code: `var guardia = new PriorityQueue<string, int>();
guardia.Enqueue("Dolor de cabeza", 3);
guardia.Enqueue("Fractura", 1);
guardia.Enqueue("Fiebre", 2);

Console.WriteLine(guardia.Dequeue());   // Fractura: 1 es lo más urgente
Console.WriteLine(guardia.Peek());      // Fiebre: mira sin sacar
Console.WriteLine(guardia.Count);       // 2`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`PriorityQueue` no garantiza el orden de llegada entre elementos con la misma prioridad: dos pacientes con prioridad 2 pueden salir en cualquier orden. Si el orden importa, usa como prioridad una tupla `(prioridad, numeroDeLlegada)`: compara primero la prioridad y, si empatan, quién llegó antes.",
      },
      {
        type: "try",
        prompt: "Con la idea de la tupla, ¿cómo declararías la cola y cómo encolarías la tarea «backup» con prioridad 2 si es la quinta que llega?",
        answer: "`var cola = new PriorityQueue<string, (int Prioridad, long Orden)>();` y `cola.Enqueue(\"backup\", (2, 5));`. Las tuplas se comparan elemento por elemento, así que a igual prioridad sale primero el menor número de llegada. Lleva un contador que sumas en cada `Enqueue`.",
      },
      {
        type: "check",
        question: "Usas una clase propia `Producto` como clave de un `Dictionary` y nunca encuentras la clave al buscar con otro objeto con los mismos datos. ¿Por qué?",
        options: [
          "Porque los diccionarios no aceptan objetos como clave, solo tipos simples como `string` o `int`.",
          "Una clase se compara por referencia: dos objetos distintos nunca son la misma clave. Un `record`, no.",
          "Porque falta llamar a `Sort` antes de buscar, y el diccionario solo encuentra claves si están ordenadas.",
        ],
        answer: 1,
        explanation: "El diccionario usa la igualdad del tipo de la clave. Las clases comparan si son el mismo objeto; los records comparan su contenido y generan un código hash coherente, por eso sirven como clave.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Habrás notado los `<string, int>` en todas estas colecciones. Esa idea, escribir código que funciona con cualquier tipo sin perder seguridad, se llama genéricos, y también puedes usarla en tus propias clases y métodos.",
      },
    ],
    keyTakeaways: [
      "`Dictionary` busca por clave casi al instante; usa `TryGetValue` para leer sin errores.",
      "`HashSet` quita repetidos y responde rápido si algo ya está.",
      "`Queue` atiende por orden de llegada, `Stack` al último primero y `PriorityQueue` por prioridad.",
      "`PriorityQueue` no es estable ante empates: agrega el orden de llegada a la prioridad.",
    ],
    practice: ["csharp-cola-de-prioridad-estable"],
  },
  {
    slug: "csharp-genericos",
    title: "Genéricos: código que funciona con cualquier tipo",
    summary: "Escribe métodos y clases genéricos con restricciones where y expón colecciones con interfaces como IEnumerable e IReadOnlyList.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 8,
    module: "Colecciones y LINQ",
    objective: "escribir un método y una clase genéricos con restricciones, y elegir qué interfaz de colección recibir y devolver en un método.",
    blocks: [
      {
        type: "p",
        text: "Escribiste un método que busca el precio más alto en una lista de `decimal`. Ahora necesitas lo mismo para fechas, y después para nombres. Copiar el método tres veces cambiando solo el tipo funciona, pero cada bug hay que arreglarlo tres veces. Quieres un solo método que sirva para cualquier tipo que se pueda comparar.",
      },
      {
        type: "term",
        term: "Genérico",
        definition: "un método o una clase con un tipo «a completar», normalmente llamado `T`. Quien lo usa decide qué tipo es `T`, y el compilador revisa que todo encaje.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un genérico es como un formulario con un espacio en blanco: «Caja para guardar ____». Si escribes «libros», es una caja de libros y no acepta otra cosa. El formulario es uno solo; lo que cambia es lo que pones en el espacio.",
      },
      { type: "h2", text: "Tu primer método genérico" },
      {
        type: "code",
        lang: "csharp",
        code: `static T Maximo<T>(IReadOnlyList<T> items) where T : IComparable<T>
{
    if (items.Count == 0) throw new ArgumentException("Lista vacía");
    T max = items[0];
    foreach (T item in items)
        if (item.CompareTo(max) > 0) max = item;
    return max;
}

Console.WriteLine(Maximo([1200m, 950m, 3100m]));        // 3100
Console.WriteLine(Maximo(["pera", "uva", "kiwi"]));     // uva`,
        caption: "Un solo método sirve para decimal, string o cualquier tipo comparable.",
      },
      {
        type: "p",
        text: "`<T>` después del nombre declara el tipo a completar. Al llamar `Maximo` con números, el compilador deduce que `T` es `decimal`. `IReadOnlyList<T>` es una lista que solo se puede leer; la verás mejor al final de la lección. La parte `where T : IComparable<T>` es una **restricción**: solo acepta tipos que saben compararse. Sin ella, el compilador no te dejaría llamar a `CompareTo`, porque no sabría si `T` lo tiene.",
      },
      {
        type: "term",
        term: "Restricción (where)",
        definition: "una condición sobre el tipo genérico, como «debe poder compararse» o «debe ser una clase». Le dice al compilador qué puedes hacer con `T`.",
      },
      {
        type: "check",
        question: "Llamas a `Maximo` con una lista de objetos de tu clase `Pedido`, que no implementa `IComparable<Pedido>`. ¿Qué pasa?",
        options: [
          "Devuelve el primer pedido, porque no tiene forma de compararlos entre sí.",
          "No compila: `Pedido` no cumple `where T : IComparable<T>`.",
          "Lanza una excepción al ejecutar, cuando intenta comparar el primer par de pedidos.",
        ],
        answer: 1,
        explanation: "La restricción se revisa al compilar. Si el tipo no la cumple, el error aparece antes de ejecutar, con un mensaje que dice qué falta. Esa es la seguridad que dan los genéricos.",
      },
      { type: "h2", text: "Clases genéricas y qué interfaz exponer" },
      {
        type: "code",
        lang: "csharp",
        code: `var p = new Pagina<string>(["Teclado", "Mouse"], numero: 1, total: 40);

public sealed class Pagina<T>(IReadOnlyList<T> items, int numero, int total)
{
    public IReadOnlyList<T> Items { get; } = items;
    public int Numero { get; } = numero;
    public bool HaySiguiente => Numero * Items.Count < total;
}`,
      },
      {
        type: "p",
        text: "`List<T>` y `Dictionary<TKey, TValue>` son clases genéricas de .NET. En .NET, los genéricos existen de verdad al ejecutar: `List<int>` guarda enteros directamente, sin envolverlos en objetos, y por eso es rápida. Las colecciones también cumplen **interfaces** que describen qué se puede hacer con ellas.",
      },
      {
        type: "compare",
        caption: "Interfaces de colección más usadas en firmas de métodos",
        columns: ["Qué permite", "Úsala para"],
        rows: [
          { label: "`IEnumerable<T>`", values: ["Solo recorrer, de a uno", "Recibir datos que solo vas a leer una vez"] },
          { label: "`IReadOnlyList<T>`", values: ["Recorrer, contar y leer por posición", "Devolver datos sin que te los modifiquen"] },
          { label: "`List<T>`", values: ["Todo, incluso modificar", "Uso interno dentro de tu clase"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: una clase con `public List<Producto> Productos { get; }`. Cualquiera puede hacer `Productos.Clear()` y saltearse todas tus reglas. Guarda la lista como privada y expón `IReadOnlyList<Producto>`.",
      },
      {
        type: "try",
        prompt: "Escribe la firma (solo la primera línea) de un método genérico `Primero` que reciba cualquier secuencia y devuelva su primer elemento o un valor por defecto si está vacía.",
        answer: "`static T? Primero<T>(IEnumerable<T> items, T? porDefecto = default)`. `IEnumerable<T>` acepta listas, arreglos y cualquier secuencia; `default` es el valor por defecto del tipo (0, null, etc.). .NET ya trae esto como `FirstOrDefault`, que verás con LINQ.",
      },
      {
        type: "check",
        question: "Tu método solo recorre una vez los pedidos que recibe para sumar los totales. ¿Qué tipo de parámetro conviene?",
        options: [
          "`List<Pedido>`, porque es lo que más se usa y además permite agregar o quitar pedidos si hace falta.",
          "`IEnumerable<Pedido>`: acepta listas, arreglos y otras secuencias, y pide solo lo necesario.",
          "`Pedido[]`, porque recorrer un arreglo es más rápido que cualquier otra colección.",
        ],
        answer: 1,
        explanation: "Recibir la interfaz más simple que alcanza hace el método más reutilizable: quien llama no tiene que convertir sus datos. Si necesitaras contar o acceder por posición, `IReadOnlyList<Pedido>` sería la elección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los genéricos permiten pasar tipos como parámetro. La próxima idea es pasar **comportamiento** como parámetro: «filtra con esta regla», «ordena por este campo». Para eso C# tiene delegados y lambdas, la base de LINQ.",
      },
    ],
    keyTakeaways: [
      "Un genérico tiene un tipo a completar (`T`) que decide quien lo usa.",
      "Las restricciones `where` le dicen al compilador qué puedes hacer con `T`.",
      "Recibe la interfaz más simple que alcanza (`IEnumerable<T>`) y devuelve una de solo lectura.",
      "Nunca expongas una `List<T>` interna: cualquiera podría modificarla.",
    ],
  },
  {
    slug: "csharp-delegados-y-lambdas",
    title: "Delegados, lambdas y eventos",
    summary: "Pasa comportamiento como parámetro con Func, Action y lambdas, entiende qué capturan las closures y cómo funcionan los eventos.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 9,
    module: "Colecciones y LINQ",
    objective: "pasar comportamiento a un método con `Func` y `Action`, escribir lambdas y predecir qué variables capturan.",
    blocks: [
      {
        type: "p",
        text: "Tienes un método que aplica descuentos. Un día es un 10 % fijo, otro es «2x1 en bebidas», otro «envío gratis desde cierto monto». Si cada regla nueva obliga a cambiar el método, nunca terminas. Mejor que el método reciba la regla como un dato más: «aplica esta regla, sea cual sea».",
      },
      {
        type: "term",
        term: "Delegado",
        definition: "un tipo que representa «un método con esta firma». Una variable de ese tipo guarda un método que puedes pasar a otro y llamar después.",
      },
      {
        type: "term",
        term: "Lambda",
        definition: "una forma corta de escribir un método sin nombre en el mismo lugar donde lo usas, como `precio => precio * 0.9m`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un delegado es como dejarle instrucciones a quien cuida tu casa: «si llueve, cierra las ventanas». No haces la tarea ahora; entregas la instrucción para que otro la ejecute cuando corresponda.",
      },
      { type: "h2", text: "Func y Action" },
      {
        type: "code",
        lang: "csharp",
        code: `Func<decimal, decimal> diezPorCiento = p => p * 0.9m;   // recibe decimal, devuelve decimal
Func<int, int, int> sumar = (a, b) => a + b;
Action<string> log = msg => Console.WriteLine($"[log] {msg}"); // no devuelve nada

static decimal Aplicar(decimal precio, Func<decimal, decimal> regla) => regla(precio);

Console.WriteLine(Aplicar(1000m, diezPorCiento));      // 900
Console.WriteLine(Aplicar(1000m, p => p - 150m));      // 850
log("listo");`,
      },
      {
        type: "p",
        text: "`Func<…>` es un delegado que devuelve algo: el último tipo entre `<>` es el resultado. `Action<…>` no devuelve nada. La flecha `=>` separa los parámetros de lo que hace la lambda. Así `Aplicar` no conoce ninguna regla concreta: recibe la que le pases.",
      },
      {
        type: "check",
        question: "¿Qué tipo tiene una lambda que recibe un `Pedido` y devuelve `true` si el pedido supera los 10.000 pesos?",
        options: [
          "`Action<Pedido>`",
          "`Func<Pedido, bool>`",
          "`Func<bool, Pedido>`",
        ],
        answer: 1,
        explanation: "Devuelve algo, así que es `Func`, y el último tipo es el resultado: `bool`. `Action` no devuelve nada, y `Func<bool, Pedido>` recibiría un `bool` y devolvería un pedido.",
      },
      { type: "h2", text: "Lo que captura una lambda" },
      {
        type: "p",
        text: "Una lambda puede usar variables del lugar donde se escribió. Eso se llama **closure**. Pero ojo: la lambda no copia el valor en ese momento; usa la variable misma. Si la variable cambia después, la lambda ve el valor nuevo.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `var acciones = new List<Action>();
for (int i = 0; i < 3; i++)
    acciones.Add(() => Console.Write(i));
acciones.ForEach(a => a());   // 333: las tres comparten la misma i

var otras = new List<Action>();
foreach (int j in new[] { 0, 1, 2 })
    otras.Add(() => Console.Write(j));
otras.ForEach(a => a());      // 012: foreach crea una j nueva en cada vuelta`,
        caption: "El for clásico reutiliza la misma variable; foreach crea una por vuelta.",
      },
      {
        type: "try",
        prompt: "¿Cómo arreglas el primer bucle para que imprima 012 sin cambiarlo a foreach?",
        answer: "Copia el índice a una variable local dentro del bucle: `for (int i = 0; i < 3; i++) { int copia = i; acciones.Add(() => Console.Write(copia)); }`. Cada vuelta crea una `copia` nueva, y cada lambda captura la suya.",
      },
      { type: "h2", text: "Eventos: avisar a quien le interese" },
      {
        type: "code",
        lang: "csharp",
        code: `var inv = new Inventario();
inv.StockBajo += p => Console.WriteLine($"Reponer {p}");

public sealed class Inventario
{
    public event Action<string>? StockBajo;      // quien quiera, se suscribe

    public void Retirar(string producto, int quedan)
    {
        if (quedan < 5) StockBajo?.Invoke(producto); // avisa solo si hay suscriptores
    }
}`,
      },
      {
        type: "p",
        text: "Un `event` es un delegado protegido: desde fuera solo puedes suscribirte con `+=` o darte de baja con `-=`, y solo la clase que lo declara puede dispararlo. Es útil para avisar a varias partes del programa sin que el emisor sepa quiénes son.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un evento mantiene vivo a cada suscriptor. Si un objeto de vida corta se suscribe al evento de uno que vive todo el programa y nunca hace `-=`, el recolector de basura no puede liberarlo. Es una de las pérdidas de memoria más comunes en .NET.",
      },
      {
        type: "check",
        question: "Quieres que un método de ordenamiento permita al llamador decidir por qué campo ordenar. ¿Qué parámetro le agregas?",
        options: [
          "Un `string` con el nombre del campo y un `switch` adentro que elige cómo comparar.",
          "Un `Func<Producto, decimal>` que, dado un producto, devuelve el valor por el que ordenar.",
          "Un `event` al que se suscribe el llamador para recibir cada par de productos a comparar.",
        ],
        answer: 1,
        explanation: "El `Func` deja que el llamador pase cualquier criterio, como `p => p.Precio`, sin que el método cambie. El `string` obliga a actualizar el `switch` con cada campo nuevo, y los eventos sirven para avisar, no para pedir un valor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribiste lambdas como `p => p.Precio`. Ahora vas a ver para qué existen en el día a día: LINQ, la forma en que C# filtra, ordena, agrupa y resume colecciones en pocas líneas.",
      },
    ],
    keyTakeaways: [
      "Un delegado guarda un método para llamarlo después; `Func` devuelve algo y `Action` no.",
      "Una lambda es un método corto sin nombre que puedes pasar como parámetro.",
      "Las lambdas capturan variables, no copias: en un `for`, copia el índice antes de capturarlo.",
      "Un evento avisa a suscriptores; olvidar `-=` puede dejar objetos vivos en memoria.",
    ],
  },
  {
    slug: "csharp-linq-primeros-pasos",
    title: "LINQ: filtrar, ordenar y resumir datos",
    summary: "Usa LINQ para filtrar con Where, transformar con Select, ordenar, agrupar y calcular totales, promedios y máximos en pocas líneas.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 9,
    module: "Colecciones y LINQ",
    objective: "responder preguntas sobre una colección (totales, promedios, rankings, agrupaciones) encadenando operadores de LINQ.",
    blocks: [
      {
        type: "p",
        text: "El gerente pregunta: «¿cuánto vendimos por categoría este año, de mayor a menor?». Con bucles necesitas un diccionario, un `foreach`, sumar a mano y después ordenar: veinte líneas y varios lugares donde equivocarte. Con LINQ es una cadena de pasos que se lee casi como la pregunta.",
      },
      {
        type: "term",
        term: "LINQ",
        definition: "un conjunto de métodos de .NET para consultar colecciones: filtrar, transformar, ordenar, agrupar y resumir. Se encadenan uno tras otro y cada uno recibe una lambda.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una línea de producción: entra la colección completa, la primera máquina descarta lo que no sirve (`Where`), la siguiente le cambia la forma (`Select`), otra la ordena (`OrderBy`) y al final sale el resultado. Cada máquina hace una sola cosa.",
      },
      { type: "h2", text: "Los operadores de todos los días" },
      {
        type: "code",
        lang: "csharp",
        code: `var ventas2026 = ventas.Where(v => v.Anio == 2026).ToList();

var nombres = ventas2026.Select(v => v.Producto).Distinct().ToList();
var top3 = ventas2026.OrderByDescending(v => v.Total).Take(3).ToList();

decimal total = ventas2026.Sum(v => v.Total);
decimal mayor = ventas2026.Max(v => v.Total);
bool hayGrandes = ventas2026.Any(v => v.Total > 100_000m);
Venta? primera = ventas2026.FirstOrDefault(v => v.Categoria == "Audio");

record Venta(string Producto, string Categoria, decimal Total, int Anio);`,
        caption: "Cada operador recibe una lambda que dice qué mirar de cada elemento.",
      },
      {
        type: "list",
        items: [
          "`Where` deja pasar los elementos que cumplen la condición.",
          "`Select` transforma cada elemento en otra cosa, por ejemplo, solo su nombre.",
          "`OrderBy` y `OrderByDescending` ordenan; `ThenBy` desempata.",
          "`Sum`, `Count`, `Min`, `Max` y `Average` resumen todo en un número.",
          "`ToList()` ejecuta la consulta y guarda el resultado en una lista.",
        ],
      },
      {
        type: "check",
        question: "¿Qué devuelve `precios.Where(p => p > 1000).Count()` si `precios` es `[500, 1500, 2000, 800]`?",
        options: [
          "4, la cantidad total de precios.",
          "2, la cantidad de precios mayores que 1000.",
          "3500, la suma de los precios mayores que 1000.",
        ],
        answer: 1,
        explanation: "`Where` deja pasar 1500 y 2000, y `Count` cuenta cuántos quedaron: 2. Para sumarlos usarías `Sum()` en lugar de `Count()`.",
      },
      { type: "h2", text: "Agrupar: la pregunta del gerente" },
      {
        type: "code",
        lang: "csharp",
        code: `var porCategoria = ventas2026
    .GroupBy(v => v.Categoria)
    .Select(g => new { Categoria = g.Key, Total = g.Sum(v => v.Total) })
    .OrderByDescending(x => x.Total)
    .ThenBy(x => x.Categoria, StringComparer.Ordinal);

foreach (var fila in porCategoria)
    Console.WriteLine($"{fila.Categoria}: {fila.Total:F2}");`,
      },
      {
        type: "p",
        text: "`GroupBy` arma grupos según una clave; cada grupo `g` tiene su clave en `g.Key` y se puede recorrer como una colección. `new { … }` crea un objeto anónimo con los campos que necesitas. `ThenBy` desempata: si dos categorías venden lo mismo, las ordena alfabéticamente; `StringComparer.Ordinal` compara letra por letra, igual en cualquier computadora.",
      },
      {
        type: "try",
        prompt: "Tienes un arreglo de palabras. ¿Cómo obtienes las 3 más repetidas con su cantidad, desempatando alfabéticamente? Escribe la cadena de LINQ.",
        answer: "`palabras.GroupBy(p => p).Select(g => (Palabra: g.Key, Veces: g.Count())).OrderByDescending(x => x.Veces).ThenBy(x => x.Palabra, StringComparer.Ordinal).Take(3)`. Desde .NET 9 también existe `palabras.CountBy(p => p)`, que agrupa y cuenta en un paso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos trampas al resumir: `Average`, `Min` y `Max` sobre una colección vacía lanzan `InvalidOperationException`, así que revisa antes con `Any()`. Y `Sum` sobre `int` lanza `OverflowException` si el total pasa de unos 2.100 millones: convierte a `long` primero con `Sum(x => (long)x)`.",
      },
      {
        type: "check",
        question: "Lees una lista de enteros que puede estar vacía y tienes que mostrar el promedio. ¿Qué haces?",
        options: [
          "`numeros.Average()` directamente: si la lista está vacía, devuelve 0 y el reporte muestra eso.",
          "Revisar `numeros.Count == 0` (o `!numeros.Any()`) antes y avisar; si no, usar `Average()`.",
          "Envolver `Average()` en un `try/catch` vacío, así el programa nunca se cae por una lista vacía.",
        ],
        answer: 1,
        explanation: "`Average` de una colección vacía no devuelve 0: lanza una excepción. Revisar antes es claro y barato. Un `catch` vacío esconde el problema en lugar de resolverlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "LINQ parece magia, pero tiene una regla que sorprende a casi todos: la consulta no se ejecuta cuando la escribes. Entender cuándo se ejecuta evita bugs y consultas lentísimas. Es lo próximo.",
      },
    ],
    keyTakeaways: [
      "LINQ encadena operadores: `Where` filtra, `Select` transforma, `OrderBy` ordena.",
      "`GroupBy` arma grupos por clave para resumir cada uno.",
      "`Sum`, `Count`, `Min`, `Max` y `Average` resumen una colección en un valor.",
      "`Average`, `Min` y `Max` fallan con colecciones vacías; `Sum` de `int` puede desbordarse.",
    ],
    practice: ["csharp-estadisticas-basicas", "csharp-frecuencia-de-palabras"],
  },
  {
    slug: "csharp-linq-ejecucion-diferida",
    title: "LINQ por dentro: ejecución diferida",
    summary: "Entiende cuándo se ejecuta una consulta LINQ, evita recorrerla varias veces y distingue IEnumerable de IQueryable al consultar bases de datos.",
    skillId: "csharp",
    level: "intermedio",
    minutes: 8,
    module: "Colecciones y LINQ",
    objective: "predecir cuándo se ejecuta una consulta LINQ, evitar la enumeración múltiple y reconocer cuándo un filtro llega a la base de datos.",
    blocks: [
      {
        type: "p",
        text: "Un reporte tarda 40 segundos. Investigas y descubres que una consulta LINQ que llama a un servicio externo se ejecuta tres veces: una para contar, otra para el primer elemento y otra para recorrer. El código parecía guardar el resultado en una variable, pero no lo hacía.",
      },
      {
        type: "term",
        term: "Ejecución diferida",
        definition: "la mayoría de las consultas LINQ no hacen nada al escribirlas: guardan la receta. Se ejecutan recién cuando alguien pide los datos, por ejemplo con `foreach`, `ToList` o `Count`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una consulta LINQ es como una receta pegada en la heladera, no un plato cocinado. Cada vez que alguien dice «sirve», se cocina de nuevo con lo que haya en la heladera en ese momento. Si quieres cocinar una vez y servir varias, guarda el plato: eso es `ToList()`.",
      },
      { type: "h2", text: "Cuándo se ejecuta" },
      {
        type: "code",
        lang: "csharp",
        code: `var numeros = new List<int> { 1, 2, 3 };
var pares = numeros.Where(n => n % 2 == 0);   // todavía no se ejecutó

numeros.Add(4);
Console.WriteLine(string.Join(",", pares));   // 2,4: ve el 4 agregado después

var caros = productos.Where(EsCaroSegunServicio);   // llama a un servicio lento
if (caros.Any())                 // 1.ª ejecución
    foreach (var p in caros)     // 2.ª ejecución: vuelve a llamar al servicio
        Mostrar(p);

var lista = productos.Where(EsCaroSegunServicio).ToList();  // se ejecuta una sola vez`,
      },
      {
        type: "p",
        text: "`pares` no es una lista de números: es la consulta. Por eso ve el 4 que se agregó después. Con `caros` pasa lo mismo, y cada vez que alguien la recorre se repite todo el trabajo. `ToList()` o `ToArray()` **materializan**: ejecutan la consulta y guardan el resultado.",
      },
      {
        type: "check",
        question: "¿Cuántas veces se ejecuta el filtro en `var activos = usuarios.Where(EsActivo); var n = activos.Count(); var primero = activos.First();`?",
        options: [
          "Una vez, al escribir el `Where`, que guarda el resultado.",
          "Dos veces: una para `Count` y otra para `First`.",
          "Ninguna, porque no hay `ToList` que lo fuerce a correr.",
        ],
        answer: 1,
        explanation: "`Where` solo arma la receta. `Count` la ejecuta entera y `First` la ejecuta de nuevo desde el principio. Si `EsActivo` es costoso, materializa con `ToList()` antes.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No pongas acciones que cambian algo (guardar, enviar, modificar variables) dentro de una lambda de LINQ, como `Select(p => { Guardar(p); return p; })`. Si nadie recorre la consulta, no se guarda nada; si la recorren dos veces, se guarda dos veces. Para hacer acciones, materializa y usa un `foreach` explícito.",
      },
      { type: "h2", text: "IEnumerable e IQueryable: en memoria o en la base" },
      {
        type: "term",
        term: "IQueryable",
        definition: "una consulta que no se ejecuta en tu programa sino que se traduce a otro lenguaje, normalmente SQL, y la ejecuta la base de datos. Es lo que devuelve Entity Framework Core.",
      },
      {
        type: "p",
        text: "Con **Entity Framework Core**, la librería más usada en .NET para trabajar con bases de datos, `db.Pedidos` es un `IQueryable`. Si escribes `db.Pedidos.Where(p => p.Total > 100)`, ese filtro viaja a la base como un `WHERE` de SQL y solo vuelven las filas necesarias. Pero si en el medio llamas a `ToList()`, todo lo que sigue se hace en memoria.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `// Bien: el filtro, el orden y la página los resuelve la base de datos
var pagina = await db.Pedidos
    .Where(p => p.ClienteId == clienteId)
    .OrderBy(p => p.Id)
    .Skip(20).Take(20)
    .ToListAsync();

// Mal: ToList() trae TODA la tabla y recién después filtra en memoria
var lentos = db.Pedidos.ToList().Where(p => p.ClienteId == clienteId);`,
      },
      {
        type: "compare",
        caption: "Dos formas de ejecutar la misma consulta",
        columns: ["IEnumerable<T>", "IQueryable<T>"],
        rows: [
          { label: "Dónde se ejecuta", values: ["En tu programa, en memoria", "En la base de datos"] },
          { label: "Qué hace con la lambda", values: ["La ejecuta como código", "La traduce a SQL"] },
          { label: "Riesgo típico", values: ["Recorrerla varias veces", "Llamar a ToList demasiado pronto"] },
        ],
      },
      {
        type: "try",
        prompt: "Una tabla tiene un millón de pedidos y necesitas los 10 más caros del cliente 42. Ordena estos pasos: `ToListAsync()`, `Where(cliente 42)`, `OrderByDescending(total)`, `Take(10)`.",
        answer: "`Where` → `OrderByDescending` → `Take(10)` → `ToListAsync()`. Así la base filtra, ordena y corta, y por la red viajan solo 10 filas. Si pusieras `ToListAsync()` primero, traerías el millón de pedidos a memoria.",
      },
      {
        type: "check",
        question: "Un endpoint consume mucha memoria y descubres `db.Clientes.ToList().Where(c => c.Pais == \"MX\").Take(50)`. ¿Cuál es la corrección?",
        options: [
          "Cambiar `Take(50)` por `Take(10)`, para que el endpoint devuelva menos clientes.",
          "Mover `ToList()` al final: `db.Clientes.Where(c => c.Pais == \"MX\").Take(50).ToList()`.",
          "Agregar más memoria al servidor y un caché que guarde la lista completa de clientes.",
        ],
        answer: 1,
        explanation: "Con `ToList()` al principio se traen todos los clientes y se filtra después. Con `ToList()` al final, el `WHERE` y el límite viajan a la base y solo vuelven 50 filas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya manejas los datos como un profesional. Pero los programas reales fallan: archivos que no existen, datos mal escritos, servicios caídos. La próxima etapa trata de programas robustos, empezando por las excepciones.",
      },
    ],
    keyTakeaways: [
      "Una consulta LINQ es una receta: se ejecuta recién al recorrerla.",
      "Cada recorrido repite el trabajo; materializa con `ToList()` si la vas a usar varias veces.",
      "Evita acciones con efectos dentro de las lambdas de LINQ.",
      "Con `IQueryable` (EF Core), filtra y limita antes de `ToList` para que lo haga la base de datos.",
    ],
  },
];

export default lessons;
