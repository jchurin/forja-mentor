import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "csharp-01",
    skillId: "csharp",
    difficulty: 1,
    prompt: "¿A qué compila el compilador de C# (Roslyn) el código fuente?",
    options: [
      "Directamente a código máquina nativo de la CPU",
      "A IL (Intermediate Language), que el JIT del CLR convierte en código nativo",
      "A bytecode de la JVM",
      "A JavaScript que ejecuta el runtime",
    ],
    answer: 1,
    explanation:
      "C# se compila a IL dentro de un ensamblado; al ejecutarse, el JIT del CLR genera el código nativo (salvo que publiques con Native AOT).",
  },
  {
    id: "csharp-02",
    skillId: "csharp",
    difficulty: 1,
    prompt:
      "Dado `struct P { public int X; }`, ¿qué imprime `var a = new P { X = 1 }; var b = a; b.X = 5; Console.WriteLine(a.X);`?",
    options: ["`5`", "`0`", "`1`", "No compila"],
    answer: 2,
    explanation:
      "Un struct es un tipo de valor: `b = a` copia todos los campos, así que modificar `b` no afecta a `a`.",
  },
  {
    id: "csharp-03",
    skillId: "csharp",
    difficulty: 1,
    prompt: "¿Qué tipo deberías usar para representar montos de dinero en C#?",
    options: ["`decimal`", "`double`", "`float`", "`int` siempre en centavos sin excepción"],
    answer: 0,
    explanation:
      "`decimal` es un tipo en base 10 que representa exactamente valores como 0.10; `double` y `float` producen errores de redondeo binario.",
  },
  {
    id: "csharp-04",
    skillId: "csharp",
    difficulty: 1,
    prompt:
      "Con `record Punto(int X, int Y);`, ¿qué imprime `Console.WriteLine(new Punto(1, 2) == new Punto(1, 2));`?",
    options: ["`False`, porque son instancias distintas", "Lanza una excepción", "No compila: los records no admiten `==`", "`True`, porque los records comparan por valor"],
    answer: 3,
    explanation:
      "El compilador genera igualdad por valor para los records, incluidos los operadores `==` y `!=`.",
  },
  {
    id: "csharp-05",
    skillId: "csharp",
    difficulty: 1,
    prompt: "¿Qué colección elegirías para comprobar en O(1) si un id ya fue procesado?",
    options: ["`List<int>` con `Contains`", "`HashSet<int>`", "`Queue<int>`", "`int[]` ordenado"],
    answer: 1,
    explanation:
      "`HashSet<T>` usa una tabla hash, así que `Contains` y `Add` son O(1) en promedio; `List.Contains` recorre todos los elementos.",
  },
  {
    id: "csharp-06",
    skillId: "csharp",
    difficulty: 1,
    prompt: "¿Qué garantiza la sentencia `using var archivo = File.OpenRead(ruta);`?",
    options: [
      "Que el archivo se abra en modo solo lectura compartido",
      "Que el GC recolecte el objeto inmediatamente",
      "Que `Dispose()` se llame al salir del ámbito, incluso si se lanza una excepción",
      "Que el archivo se cargue completo en memoria",
    ],
    answer: 2,
    explanation:
      "La declaración `using` se traduce a un `try/finally` que invoca `Dispose()` al final del bloque que la contiene.",
  },
  {
    id: "csharp-07",
    skillId: "csharp",
    difficulty: 1,
    prompt: "Con nullable reference types habilitados, ¿qué significa declarar un parámetro como `string?`?",
    options: [
      "Que el valor puede ser `null` y el compilador te avisará si lo desreferencias sin comprobarlo",
      "Que el runtime lanzará una excepción si recibe `null`",
      "Que la cadena es opcional y se rellena con `\"\"` por defecto",
      "Que se convierte en `Nullable<string>`",
    ],
    answer: 0,
    explanation:
      "Las anotaciones de nulabilidad de referencias son análisis estático: documentan la intención y generan advertencias, sin cambiar el comportamiento en ejecución.",
  },
  {
    id: "csharp-08",
    skillId: "csharp",
    difficulty: 2,
    prompt:
      "¿Qué imprime este código?\n`var l = new List<int> { 1, 2, 3 }; var q = l.Where(x => x > 1); l.Add(4); Console.WriteLine(q.Count());`",
    options: ["`2`", "`4`", "`1`", "`3`"],
    answer: 3,
    explanation:
      "LINQ usa ejecución diferida: el filtro se evalúa al llamar a `Count()`, cuando la lista ya contiene 2, 3 y 4.",
  },
  {
    id: "csharp-09",
    skillId: "csharp",
    difficulty: 2,
    prompt: "¿Cuál es el problema de `db.Pedidos.ToList().Where(p => p.ClienteId == id)` con EF Core?",
    options: [
      "No compila porque `Where` no existe después de `ToList`",
      "Trae todos los pedidos a memoria y filtra en el proceso, en lugar de filtrar en SQL",
      "Devuelve los resultados en orden aleatorio",
      "Abre una transacción que nunca se cierra",
    ],
    answer: 1,
    explanation:
      "`ToList()` materializa la tabla completa; lo que sigue opera sobre `IEnumerable` en memoria. El `Where` debe ir antes para que se traduzca a SQL.",
  },
  {
    id: "csharp-10",
    skillId: "csharp",
    difficulty: 2,
    prompt:
      "¿Qué imprime?\n`var acc = new List<Action>(); for (int i = 0; i < 3; i++) acc.Add(() => Console.Write(i)); acc.ForEach(a => a());`",
    options: ["`012`", "`000`", "`333`", "`123`"],
    answer: 2,
    explanation:
      "La lambda captura la variable `i` del `for`, que es una sola; al ejecutarse, el bucle ya terminó y vale 3.",
  },
  {
    id: "csharp-11",
    skillId: "csharp",
    difficulty: 2,
    prompt: "¿Por qué se recomienda `throw;` en lugar de `throw ex;` dentro de un `catch`?",
    options: [
      "Porque `throw;` conserva la traza de pila original",
      "Porque `throw ex;` no compila en C# 12",
      "Porque `throw;` es más rápido al no crear un objeto",
      "Porque `throw ex;` convierte la excepción en `AggregateException`",
    ],
    answer: 0,
    explanation:
      "`throw ex;` reinicia la traza de pila en esa línea y pierdes dónde se originó el error; `throw;` relanza la misma excepción intacta.",
  },
  {
    id: "csharp-12",
    skillId: "csharp",
    difficulty: 2,
    prompt:
      "¿Qué devuelve `Clasificar(15)` si `static string Clasificar(int t) => t switch { < 0 => \"A\", < 15 => \"B\", < 25 => \"C\", _ => \"D\" };`?",
    options: ["`\"A\"`", "`\"B\"`", "`\"D\"`", "`\"C\"`"],
    answer: 3,
    explanation:
      "Los patrones se evalúan en orden: 15 no es menor que 0 ni que 15, pero sí es menor que 25, así que devuelve \"C\".",
  },
  {
    id: "csharp-13",
    skillId: "csharp",
    difficulty: 2,
    prompt: "¿Qué hace la expresión `pedido with { Estado = \"Enviado\" }` sobre un record?",
    options: [
      "Modifica la propiedad `Estado` del objeto original",
      "Crea una copia del record con `Estado` cambiado, sin alterar el original",
      "Compara el record con otro que tenga ese estado",
      "Solo funciona con structs mutables",
    ],
    answer: 1,
    explanation:
      "Las expresiones `with` hacen una copia no destructiva: clonan el record y asignan las propiedades indicadas.",
  },
  {
    id: "csharp-14",
    skillId: "csharp",
    difficulty: 2,
    prompt: "¿Por qué es peligroso llamar a `.Result` sobre una `Task` en una aplicación WPF o ASP.NET clásico?",
    options: [
      "Porque `.Result` siempre devuelve `null`",
      "Porque ignora las excepciones de la tarea",
      "Porque puede provocar un deadlock al bloquear el hilo que la continuación necesita",
      "Porque cancela automáticamente la tarea",
    ],
    answer: 2,
    explanation:
      "La continuación del `await` interno intenta volver al contexto de sincronización, que está bloqueado esperando el `.Result`: ninguno avanza.",
  },
  {
    id: "csharp-15",
    skillId: "csharp",
    difficulty: 2,
    prompt: "En xUnit, ¿qué atributo usas para ejecutar el mismo test con varios conjuntos de datos en línea?",
    options: ["`[Fact]` con `[InlineData]`", "`[TestCase]`", "`[DataRow]`", "`[Theory]` con `[InlineData]`"],
    answer: 3,
    explanation:
      "En xUnit, `[Theory]` marca un test parametrizado y `[InlineData]` aporta cada fila de argumentos; `[TestCase]` es de NUnit y `[DataRow]` de MSTest.",
  },
  {
    id: "csharp-16",
    skillId: "csharp",
    difficulty: 2,
    prompt: "Un objeto de vida corta se suscribe con `+=` al evento de un singleton y nunca se desuscribe. ¿Qué ocurre?",
    options: [
      "El objeto no puede ser recolectado mientras viva el singleton: fuga de memoria",
      "El GC elimina la suscripción automáticamente",
      "El evento lanza `ObjectDisposedException` al invocarse",
      "Nada: los eventos usan referencias débiles",
    ],
    answer: 0,
    explanation:
      "El delegado del evento guarda una referencia fuerte al suscriptor, lo que lo mantiene vivo mientras el emisor exista.",
  },
  {
    id: "csharp-17",
    skillId: "csharp",
    difficulty: 3,
    prompt: "¿Cuál de estas operaciones con `Span<T>` NO está permitida por el compilador?",
    options: [
      "Hacer `Slice` sobre un `Span<byte>` local",
      "Recibir un `ReadOnlySpan<char>` como parámetro",
      "Guardar un `Span<int>` en un campo de una clase",
      "Crear un `Span<byte>` con `stackalloc`",
    ],
    answer: 2,
    explanation:
      "`Span<T>` es un `ref struct` y no puede terminar en el heap; para almacenarlo en un campo de clase se usa `Memory<T>`.",
  },
  {
    id: "csharp-18",
    skillId: "csharp",
    difficulty: 3,
    prompt: "¿Cuándo tiene sentido devolver `ValueTask<T>` en lugar de `Task<T>`?",
    options: [
      "Siempre, porque es más rápido en todos los casos",
      "Cuando el resultado suele estar disponible de forma síncrona (por ejemplo, desde una caché) y se quiere evitar la asignación",
      "Cuando el llamador necesita esperar el resultado varias veces",
      "Cuando el método no es asíncrono",
    ],
    answer: 1,
    explanation:
      "`ValueTask<T>` evita asignar una `Task` en el camino síncrono, pero solo puede esperarse una vez y tiene más restricciones, así que `Task<T>` sigue siendo el valor por defecto.",
  },
  {
    id: "csharp-19",
    skillId: "csharp",
    difficulty: 3,
    prompt: "Con `await Task.WhenAll(t1, t2)` y ambas tareas fallan, ¿qué excepción se propaga en el `await`?",
    options: [
      "Una `AggregateException` con las dos",
      "La última excepción en ocurrir",
      "Ninguna: `WhenAll` ignora errores",
      "La primera excepción; todas quedan en la propiedad `Exception` de la tarea devuelta",
    ],
    answer: 3,
    explanation:
      "`await` desenvuelve y lanza solo la primera excepción; para ver todas debes inspeccionar `task.Exception.InnerExceptions` de la tarea de `WhenAll`.",
  },
  {
    id: "csharp-20",
    skillId: "csharp",
    difficulty: 3,
    prompt: "¿Cuál es la forma correcta de almacenar contraseñas de usuarios en .NET?",
    options: [
      "PBKDF2 (o `PasswordHasher<T>`) con sal aleatoria y muchas iteraciones",
      "SHA-256 del texto de la contraseña",
      "Cifrarlas con AES y guardar la clave en `appsettings.json`",
      "MD5 con una sal fija común a todos los usuarios",
    ],
    answer: 0,
    explanation:
      "Las contraseñas requieren una función de derivación lenta con sal única por usuario; los hashes rápidos o el cifrado reversible facilitan ataques masivos.",
  },
  {
    id: "csharp-21",
    skillId: "csharp",
    difficulty: 3,
    prompt: "¿Por qué `stackalloc byte[tamanoDelUsuario]` es una mala idea?",
    options: [
      "Porque `stackalloc` solo admite constantes",
      "Porque la memoria nunca se libera",
      "Porque un tamaño grande controlado externamente puede causar un `StackOverflowException` que no se puede capturar",
      "Porque `stackalloc` siempre asigna en el heap",
    ],
    answer: 2,
    explanation:
      "El stack es pequeño (alrededor de 1 MB por hilo); con tamaños variables debes acotar y usar `ArrayPool<T>` como respaldo para valores grandes.",
  },
  {
    id: "csharp-22",
    skillId: "csharp",
    difficulty: 3,
    prompt:
      "¿Qué imprime?\n`object o = 42; Console.WriteLine(o switch { int n when n > 40 => \"grande\", int => \"int\", string => \"texto\", _ => \"otro\" });`",
    options: ["`int`", "`grande`", "`otro`", "No compila porque `int` sin variable no es un patrón válido"],
    answer: 1,
    explanation:
      "El primer patrón coincide: `o` es un `int` con valor 42 y la guarda `n > 40` se cumple. Un patrón de tipo sin variable, como `int`, también es válido desde C# 9.",
  },
];

export default questions;
