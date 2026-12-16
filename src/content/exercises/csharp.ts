import type { Exercise } from "../exercise-types";

function cola30(): { input: string; expected: string } {
  const adds: string[] = [];
  for (let i = 0; i < 30; i++) adds.push(`ADD t${i} ${i % 3}`);
  const pops = Array.from({ length: 30 }, () => "POP");
  const order: string[] = [];
  for (let p = 0; p < 3; p++) for (let i = 0; i < 30; i++) if (i % 3 === p) order.push(`t${i}`);
  return { input: [...adds, ...pops, "SIZE"].join("\n") + "\n", expected: [...order, "0"].join("\n") + "\n" };
}
const grande = cola30();

const exercises: Exercise[] = [
  // ── 1) Estadísticas básicas ──
  {
    id: "csharp-estadisticas-basicas",
    skillId: "csharp",
    kind: "io",
    language: "csharp",
    title: "Estadísticas básicas con LINQ",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un entero `n` (0 ≤ n ≤ 10^5). Luego vienen `n` enteros (pueden ocupar una o varias líneas, separados por espacios o saltos de línea), cada uno entre -3·10^9 y 3·10^9.",
      },
      {
        type: "p",
        text: "Imprime tres líneas: `min X`, `max Y` y `promedio Z`, donde `Z` es el promedio con **exactamente dos decimales** y punto decimal. Si `n` es 0, imprime solo `SIN DATOS`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
5
3 1 4 1 5
Salida:
min 1
max 5
promedio 2.80`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "La suma puede superar el rango de `int`: usa `long` (o `decimal`). Y formatea con `CultureInfo.InvariantCulture`; en una máquina con cultura `es-ES` obtendrías una coma decimal.",
      },
    ],
    hints: [
      "Lee toda la entrada con `Console.In.ReadToEnd()` y divídela con `Split` usando `StringSplitOptions.RemoveEmptyEntries`.",
      "`(decimal)suma / n` y luego `ToString(\"F2\", CultureInfo.InvariantCulture)`.",
    ],
    starterCode: `using System;
using System.Globalization;
using System.Linq;

var datos = Console.In.ReadToEnd()
    .Split(new[] { ' ', '\\n', '\\r', '\\t' }, StringSplitOptions.RemoveEmptyEntries);
int n = int.Parse(datos[0], CultureInfo.InvariantCulture);

// tu código aquí
`,
    solution: `using System;
using System.Globalization;
using System.Linq;

var inv = CultureInfo.InvariantCulture;
var datos = Console.In.ReadToEnd()
    .Split(new[] { ' ', '\\n', '\\r', '\\t' }, StringSplitOptions.RemoveEmptyEntries);
int n = int.Parse(datos[0], inv);

if (n == 0)
{
    Console.WriteLine("SIN DATOS");
    return;
}

long[] numeros = datos.Skip(1).Take(n).Select(s => long.Parse(s, inv)).ToArray();
long suma = numeros.Sum();
decimal promedio = (decimal)suma / n;

Console.WriteLine("min " + numeros.Min().ToString(inv));
Console.WriteLine("max " + numeros.Max().ToString(inv));
Console.WriteLine("promedio " + promedio.ToString("F2", inv));
`,
    tests: [
      { name: "ejemplo", input: "5\n3 1 4 1 5\n", expected: "min 1\nmax 5\npromedio 2.80\n" },
      { name: "con negativos", input: "3\n-2 -8 7\n", expected: "min -8\nmax 7\npromedio -1.00\n" },
    ],
    hiddenTests: [
      { name: "sin datos", input: "0\n", expected: "SIN DATOS\n" },
      { name: "un elemento", input: "1\n42\n", expected: "min 42\nmax 42\npromedio 42.00\n" },
      { name: "suma que desborda int", input: "3\n2000000000 2000000000 2000000001\n", expected: "min 2000000000\nmax 2000000001\npromedio 2000000000.33\n" },
      { name: "promedio periódico", input: "3\n1 2 2\n", expected: "min 1\nmax 2\npromedio 1.67\n" },
      { name: "números en varias líneas", input: "4\n10\n20\n30\n41\n", expected: "min 10\nmax 41\npromedio 25.25\n" },
    ],
  },

  // ── 2) Frecuencia de palabras ──
  {
    id: "csharp-frecuencia-de-palabras",
    skillId: "csharp",
    kind: "io",
    language: "csharp",
    title: "Las palabras más frecuentes",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un entero `k` (k ≥ 1). El resto de la entrada (una o varias líneas) es un texto libre. Una **palabra** es una secuencia máxima de letras o dígitos (`char.IsLetterOrDigit`); todo lo demás (espacios, signos, apóstrofos) separa palabras. Las palabras se comparan en minúsculas (`ToLowerInvariant`).",
      },
      {
        type: "p",
        text: "Imprime las `k` palabras más frecuentes, una por línea con el formato `palabra cantidad`, ordenadas por cantidad descendente y, en caso de empate, por la palabra en orden **ordinal** ascendente. Si hay menos de `k` palabras distintas, imprime todas. Si no hay ninguna palabra, imprime `(sin palabras)`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
el gato y el perro y el raton
Salida:
el 3
y 2`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Un `Dictionary<string, int>` con `StringComparer.Ordinal` más `OrderByDescending(...).ThenBy(..., StringComparer.Ordinal).Take(k)` resuelve el ranking en una cadena LINQ.",
      },
    ],
    hints: [
      "Recorre el texto carácter a carácter con un `StringBuilder` para acumular la palabra actual.",
      "Las letras acentuadas y la ñ también son letras: `char.IsLetterOrDigit('ñ')` es `true`.",
    ],
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

int k = int.Parse(Console.ReadLine()!.Trim(), CultureInfo.InvariantCulture);
string texto = Console.In.ReadToEnd();

// tu código aquí
`,
    solution: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text;

int k = int.Parse(Console.ReadLine()!.Trim(), CultureInfo.InvariantCulture);
string texto = Console.In.ReadToEnd();

var conteo = new Dictionary<string, int>(StringComparer.Ordinal);
var actual = new StringBuilder();

void Cerrar()
{
    if (actual.Length == 0) return;
    string palabra = actual.ToString();
    conteo[palabra] = conteo.GetValueOrDefault(palabra) + 1;
    actual.Clear();
}

foreach (char c in texto)
{
    if (char.IsLetterOrDigit(c)) actual.Append(char.ToLowerInvariant(c));
    else Cerrar();
}
Cerrar();

if (conteo.Count == 0)
{
    Console.WriteLine("(sin palabras)");
    return;
}

var top = conteo
    .OrderByDescending(p => p.Value)
    .ThenBy(p => p.Key, StringComparer.Ordinal)
    .Take(k);

foreach (var (palabra, cantidad) in top)
    Console.WriteLine(palabra + " " + cantidad.ToString(CultureInfo.InvariantCulture));
`,
    tests: [
      { name: "ejemplo", input: "2\nel gato y el perro y el raton\n", expected: "el 3\ny 2\n" },
      { name: "mayúsculas y signos", input: "3\nHola, hola! HOLA... adios\n", expected: "hola 3\nadios 1\n" },
    ],
    hiddenTests: [
      { name: "unicode", input: "2\n¡Ñandú! ñandú, Árbol árbol ÁRBOL\n", expected: "árbol 3\nñandú 2\n" },
      { name: "sin palabras", input: "1\n...!!! ,,,\n", expected: "(sin palabras)\n" },
      { name: "empates por orden ordinal", input: "3\nzeta beta alfa beta zeta alfa\n", expected: "alfa 2\nbeta 2\nzeta 2\n" },
      { name: "varias líneas y dígitos", input: "2\nversion 2 de la api\nla version 2\n", expected: "2 2\nla 2\n" },
      { name: "apóstrofo separa", input: "1\ndon't don t\n", expected: "don 2\n" },
    ],
  },

  // ── 3) Áreas con pattern matching ──
  {
    id: "csharp-areas-con-pattern-matching",
    skillId: "csharp",
    kind: "io",
    language: "csharp",
    title: "Áreas de figuras con records y pattern matching",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae `n`. Siguen `n` líneas con una figura cada una: `circulo r`, `rectangulo ancho alto`, `cuadrado lado` o `triangulo base altura`. El nombre puede venir en mayúsculas o minúsculas; las medidas son números con punto decimal opcional.",
      },
      {
        type: "list",
        items: [
          "Si el nombre no es una figura conocida o la cantidad de medidas no corresponde, imprime `desconocida`.",
          "Si alguna medida es menor o igual a 0, imprime `invalida`.",
          "Si no, imprime el área con **dos decimales** (usa `Math.PI` para el círculo y `base * altura / 2` para el triángulo).",
          "Al final imprime `total T` con la suma de las áreas válidas, también con dos decimales.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
circulo 1
rectangulo 2 3
triangulo 4 5
Salida:
3.14
6.00
10.00
total 19.14`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Modela las figuras como records (`record Circulo(double R) : Figura;`), conviértelas desde el `string[]` con **patrones de lista** (`[\"circulo\", var r] => ...`) y calcula el área con **patrones de propiedad** (`Circulo { R: > 0 } c => ...`).",
      },
    ],
    hints: [
      "Parsea los números con `double.Parse(s, CultureInfo.InvariantCulture)`.",
      "Un método que devuelva `double?` te permite distinguir \"inválida\" (null) de un área real.",
    ],
    starterCode: `using System;
using System.Globalization;

var inv = CultureInfo.InvariantCulture;
int n = int.Parse(Console.ReadLine()!.Trim(), inv);
double total = 0;

for (int i = 0; i < n; i++)
{
    var partes = (Console.ReadLine() ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries);
    // tu código aquí
}
`,
    solution: `using System;
using System.Globalization;

var inv = CultureInfo.InvariantCulture;
int n = int.Parse(Console.ReadLine()!.Trim(), inv);
double total = 0;

for (int i = 0; i < n; i++)
{
    var partes = (Console.ReadLine() ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (partes.Length > 0) partes[0] = partes[0].ToLowerInvariant();

    if (Parsear(partes) is not { } figura)
    {
        Console.WriteLine("desconocida");
    }
    else if (Area(figura) is double area)
    {
        total += area;
        Console.WriteLine(area.ToString("F2", inv));
    }
    else
    {
        Console.WriteLine("invalida");
    }
}

Console.WriteLine("total " + total.ToString("F2", inv));

static double Num(string s) => double.Parse(s, CultureInfo.InvariantCulture);

static Figura? Parsear(string[] p) => p switch
{
    ["circulo", var r] => new Circulo(Num(r)),
    ["rectangulo", var w, var h] => new Rectangulo(Num(w), Num(h)),
    ["cuadrado", var l] => new Rectangulo(Num(l), Num(l)),
    ["triangulo", var b, var h] => new Triangulo(Num(b), Num(h)),
    _ => null,
};

static double? Area(Figura f) => f switch
{
    Circulo { R: > 0 } c => Math.PI * c.R * c.R,
    Rectangulo { W: > 0, H: > 0 } r => r.W * r.H,
    Triangulo { B: > 0, H: > 0 } t => t.B * t.H / 2,
    _ => null,
};

abstract record Figura;
sealed record Circulo(double R) : Figura;
sealed record Rectangulo(double W, double H) : Figura;
sealed record Triangulo(double B, double H) : Figura;
`,
    tests: [
      { name: "ejemplo", input: "3\ncirculo 1\nrectangulo 2 3\ntriangulo 4 5\n", expected: "3.14\n6.00\n10.00\ntotal 19.14\n" },
      { name: "inválida y desconocida", input: "2\ncirculo -1\nhexagono 3\n", expected: "invalida\ndesconocida\ntotal 0.00\n" },
    ],
    hiddenTests: [
      { name: "cuadrado decimal y medida cero", input: "2\ncuadrado 2.5\nrectangulo 0 4\n", expected: "6.25\ninvalida\ntotal 6.25\n" },
      { name: "nombre en mayúsculas", input: "1\nCIRCULO 2\n", expected: "12.57\ntotal 12.57\n" },
      { name: "aridad incorrecta", input: "3\ncirculo 10\ncirculo 1 2\ntriangulo 3 0.5\n", expected: "314.16\ndesconocida\n0.75\ntotal 314.91\n" },
      { name: "sin figuras", input: "0\n", expected: "total 0.00\n" },
      { name: "área grande", input: "1\nrectangulo 1000000 3000\n", expected: "3000000000.00\ntotal 3000000000.00\n" },
    ],
  },

  // ── 4) Cola de prioridad estable ──
  {
    id: "csharp-cola-de-prioridad-estable",
    skillId: "csharp",
    kind: "io",
    language: "csharp",
    title: "Cola de tareas con prioridad estable",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Implementa un planificador de tareas. Cada línea de la entrada es un comando:",
      },
      {
        type: "list",
        items: [
          "`ADD nombre prioridad`: agrega una tarea. La prioridad es un entero (puede ser negativo); **menor número = más urgente**.",
          "`POP`: quita la tarea más urgente e imprime su nombre, o `VACIA` si no hay tareas.",
          "`PEEK`: imprime el nombre de la tarea más urgente sin quitarla, o `VACIA`.",
          "`SIZE`: imprime cuántas tareas hay.",
        ],
      },
      {
        type: "p",
        text: "Si dos tareas tienen la misma prioridad, sale primero la que se agregó antes (orden **FIFO**). La entrada puede tener hasta 2·10^5 comandos, así que cada operación debe ser O(log n).",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
ADD informe 3
ADD backup 1
ADD correo 2
POP
POP
SIZE
Salida:
backup
correo
1`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`PriorityQueue<TElement, TPriority>` de .NET es un min-heap **no estable**: con prioridades iguales no garantiza el orden de inserción. Necesitas desempatar tú.",
      },
    ],
    hints: [
      "Usa como prioridad una tupla `(int Prioridad, long Orden)`: las tuplas se comparan campo a campo.",
      "`TryDequeue(out var e, out _)` y `TryPeek` evitan excepciones cuando la cola está vacía.",
    ],
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;

string? linea;
while ((linea = Console.ReadLine()) is not null)
{
    var p = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (p.Length == 0) continue;
    // tu código aquí
}
`,
    solution: `using System;
using System.Collections.Generic;
using System.Globalization;

var cola = new PriorityQueue<string, (int Prioridad, long Orden)>();
long orden = 0;

string? linea;
while ((linea = Console.ReadLine()) is not null)
{
    var p = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (p.Length == 0) continue;

    switch (p[0])
    {
        case "ADD":
            int prioridad = int.Parse(p[2], CultureInfo.InvariantCulture);
            cola.Enqueue(p[1], (prioridad, orden++));
            break;
        case "POP":
            Console.WriteLine(cola.TryDequeue(out var sacada, out _) ? sacada : "VACIA");
            break;
        case "PEEK":
            Console.WriteLine(cola.TryPeek(out var primera, out _) ? primera : "VACIA");
            break;
        case "SIZE":
            Console.WriteLine(cola.Count.ToString(CultureInfo.InvariantCulture));
            break;
    }
}
`,
    tests: [
      { name: "ejemplo", input: "ADD informe 3\nADD backup 1\nADD correo 2\nPOP\nPOP\nSIZE\n", expected: "backup\ncorreo\n1\n" },
      { name: "cola vacía y peek", input: "POP\nPEEK\nADD a 5\nPEEK\nSIZE\n", expected: "VACIA\nVACIA\na\n1\n" },
    ],
    hiddenTests: [
      { name: "empates en orden FIFO", input: "ADD a 1\nADD b 1\nADD c 1\nPOP\nPOP\nPOP\n", expected: "a\nb\nc\n" },
      { name: "prioridades negativas", input: "ADD x 0\nADD y -5\nADD z 10\nPOP\nPOP\nPOP\nPOP\n", expected: "y\nx\nz\nVACIA\n" },
      { name: "operaciones intercaladas", input: "ADD a 2\nADD b 1\nPOP\nADD c 1\nADD d 2\nPOP\nPOP\nPOP\nSIZE\n", expected: "b\nc\na\nd\n0\n" },
      { name: "30 tareas con muchos empates", input: grande.input, expected: grande.expected },
    ],
  },

  // ── 5) Calculadora RPN con excepciones ──
  {
    id: "csharp-calculadora-rpn",
    skillId: "csharp",
    kind: "io",
    language: "csharp",
    title: "Calculadora RPN con manejo de excepciones",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Cada línea de la entrada es una expresión en **notación polaca inversa** (RPN): números enteros y operadores `+ - * /` separados por espacios. Ignora las líneas vacías. Para cada expresión imprime su resultado como entero de 64 bits (`long`). La división es entera y trunca hacia cero, como en C#.",
      },
      {
        type: "list",
        items: [
          "División entre cero: imprime `ERROR: division por cero`.",
          "Resultado intermedio fuera del rango de `long`: imprime `ERROR: desbordamiento`.",
          "Token que no es número ni operador, operandos insuficientes o sobrantes: imprime `ERROR: expresion invalida`.",
        ],
      },
      {
        type: "p",
        text: "Un error en una línea no debe detener el programa: continúa con la siguiente.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3 4 +
5 1 2 + 4 * + 3 -
10 0 /
Salida:
7
14
ERROR: division por cero`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Practica excepciones bien usadas: evalúa en un método que lance (una excepción propia para expresiones inválidas, `checked(...)` para el desbordamiento) y captura cada tipo por separado en el bucle principal.",
      },
    ],
    hints: [
      "Usa un `Stack<long>`: los números se apilan y cada operador saca dos (cuidado con el orden: primero sale el operando derecho).",
      "`long.TryParse(tok, NumberStyles.AllowLeadingSign, CultureInfo.InvariantCulture, out var n)` reconoce `-7` como número; `-` solo es el operador.",
    ],
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;

string? linea;
while ((linea = Console.ReadLine()) is not null)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    // tu código aquí
}
`,
    solution: `using System;
using System.Collections.Generic;
using System.Globalization;

string? linea;
while ((linea = Console.ReadLine()) is not null)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    try
    {
        Console.WriteLine(Evaluar(linea).ToString(CultureInfo.InvariantCulture));
    }
    catch (DivideByZeroException)
    {
        Console.WriteLine("ERROR: division por cero");
    }
    catch (OverflowException)
    {
        Console.WriteLine("ERROR: desbordamiento");
    }
    catch (ExpresionInvalidaException)
    {
        Console.WriteLine("ERROR: expresion invalida");
    }
}

static long Evaluar(string expresion)
{
    var pila = new Stack<long>();
    foreach (var tok in expresion.Split(' ', StringSplitOptions.RemoveEmptyEntries))
    {
        if (tok is "+" or "-" or "*" or "/")
        {
            if (pila.Count < 2) throw new ExpresionInvalidaException();
            long b = pila.Pop();
            long a = pila.Pop();
            long r = tok switch
            {
                "+" => checked(a + b),
                "-" => checked(a - b),
                "*" => checked(a * b),
                _ => b == 0 ? throw new DivideByZeroException() : checked(a / b),
            };
            pila.Push(r);
        }
        else if (long.TryParse(tok, NumberStyles.AllowLeadingSign, CultureInfo.InvariantCulture, out long n))
        {
            pila.Push(n);
        }
        else
        {
            throw new ExpresionInvalidaException();
        }
    }
    if (pila.Count != 1) throw new ExpresionInvalidaException();
    return pila.Pop();
}

sealed class ExpresionInvalidaException : Exception
{
    public ExpresionInvalidaException() : base("Expresión RPN inválida") { }
}
`,
    tests: [
      { name: "ejemplo", input: "3 4 +\n5 1 2 + 4 * + 3 -\n10 0 /\n", expected: "7\n14\nERROR: division por cero\n" },
      { name: "operandos insuficientes", input: "1 +\n2 3 *\n", expected: "ERROR: expresion invalida\n6\n" },
    ],
    hiddenTests: [
      { name: "división trunca hacia cero", input: "-7 2 /\n7 -2 /\n", expected: "-3\n-3\n" },
      { name: "sobrantes y token inválido", input: "1 2 3 +\n2 x *\n", expected: "ERROR: expresion invalida\nERROR: expresion invalida\n" },
      { name: "desbordamiento", input: "9223372036854775807 1 +\n3000000000 4000000000 *\n", expected: "ERROR: desbordamiento\nERROR: desbordamiento\n" },
      { name: "líneas vacías", input: "\n42\n\n2 3 4 * -\n", expected: "42\n-10\n" },
      { name: "cero como resultado intermedio", input: "4 2 - 2 - 5 /\n4 2 - 0 /\n100 7 /\n", expected: "0\nERROR: division por cero\n14\n" },
    ],
  },
];

export default exercises;
