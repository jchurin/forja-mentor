import type { Lesson } from "../../types";

/** C#: Primeros pasos y Modelar datos (lecciones 1–8). Ver docs/curriculum/csharp.md */
const lessons: Lesson[] = [
  {
    slug: "csharp-que-es-y-tu-primer-programa",
    title: "Qué es C# y tu primer programa",
    summary: "Qué es C#, qué es .NET, cómo instalar el SDK, crear y ejecutar tu primer programa y leer un error de compilación sin asustarte.",
    skillId: "csharp",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "instalar el SDK de .NET, crear y ejecutar un programa de consola en C# y entender qué dice un error de compilación.",
    blocks: [
      {
        type: "p",
        text: "Imagina que trabajas en una tienda online y cada noche alguien revisa a mano qué productos se quedaron sin stock. Tarda una hora y a veces se equivoca. Un programa podría hacerlo en segundos, todas las noches, sin errores. Para escribirlo necesitas un lenguaje de programación y las herramientas que lo convierten en algo que la computadora ejecuta.",
      },
      {
        type: "p",
        text: "C# (se pronuncia «si sharp») es uno de esos lenguajes. Lo creó Microsoft y hoy es de código abierto. Con él se hacen backends de bancos y tiendas, apps de escritorio, juegos con Unity y servicios en la nube. Es un lenguaje muy pedido en empresas grandes de toda Latinoamérica.",
      },
      {
        type: "term",
        term: ".NET",
        definition: "la plataforma donde corre C#: incluye el programa que ejecuta tu código y una enorme biblioteca de piezas listas para usar (archivos, fechas, internet, etc.). Funciona en Windows, macOS y Linux.",
      },
      {
        type: "term",
        term: "Compilar",
        definition: "traducir tu código a una forma que la computadora puede ejecutar. El compilador revisa todo el programa antes y, si encuentra un error, no lo deja correr.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un editor que revisa un libro completo antes de mandarlo a la imprenta. Si encuentra una frase mal escrita en la página 80, el libro no se imprime hasta que la corrijas. El compilador de C# hace eso: prefiere frenarte antes que dejar que el error llegue a tus usuarios.",
      },
      { type: "h2", text: "Instalar las herramientas y crear un proyecto" },
      {
        type: "p",
        text: "Descarga el **SDK de .NET** desde el sitio oficial de .NET. Elige la versión LTS (soporte largo) más reciente: es la que usan la mayoría de las empresas. Después abre una terminal y escribe `dotnet --version`. Si aparece un número, ya tienes todo. Como editor puedes usar Visual Studio Code con la extensión de C#, Visual Studio o Rider.",
      },
      {
        type: "code",
        lang: "bash",
        code: `dotnet new console -n Inventario   # crea la carpeta con el proyecto
cd Inventario
dotnet run                          # compila y ejecuta`,
        caption: "Tres comandos para pasar de nada a un programa funcionando.",
      },
      {
        type: "p",
        text: "El comando crea dos archivos importantes. `Inventario.csproj` describe el proyecto: qué versión de .NET usa y de qué librerías depende. `Program.cs` es tu código. Ábrelo y cámbialo por esto:",
      },
      {
        type: "code",
        lang: "csharp",
        code: `// Program.cs: tu primer programa
Console.Write("¿Cómo te llamas? ");
string? nombre = Console.ReadLine();
Console.WriteLine($"Hola, {nombre}. Bienvenido a C#.");`,
        caption: "Ejecútalo con dotnet run y escribe tu nombre.",
      },
      {
        type: "p",
        text: "Línea por línea: `//` empieza un comentario que el compilador ignora. `Console.Write` muestra texto sin saltar de línea. `Console.ReadLine()` espera lo que escribas y lo guarda en `nombre`. El `$` antes de las comillas permite meter variables entre llaves. Cada instrucción termina en punto y coma.",
      },
      {
        type: "check",
        question: "Escribes `console.WriteLine(\"hola\");` con c minúscula y el programa no compila. ¿Por qué?",
        options: [
          "Porque C# no permite texto entre comillas dobles: los textos van siempre entre comillas simples.",
          "Porque C# distingue mayúsculas de minúsculas: `console` no existe, el nombre es `Console`.",
          "Porque falta declarar una clase `Program` con un método `Main` que contenga esa línea.",
        ],
        answer: 1,
        explanation: "Para C#, `console` es un nombre diferente de `Console`. Las comillas dobles son correctas, y desde C# 9 no hace falta escribir la clase `Program` ni `Main`: el compilador las genera por ti.",
      },
      { type: "h2", text: "Qué pasa cuando haces dotnet run" },
      {
        type: "diagram",
        caption: "Tu código se compila a un formato intermedio y .NET lo convierte en instrucciones de la máquina al ejecutarlo.",
        layout: "flow",
        nodes: [
          { label: "Program.cs", sub: "lo que tú escribes" },
          { label: "Compilador", sub: "revisa y traduce", highlight: true },
          { label: "Inventario.dll", sub: "código intermedio" },
          { label: ".NET lo ejecuta", sub: "lo pasa a código de máquina" },
        ],
      },
      {
        type: "p",
        text: "Si el compilador encuentra un problema, muestra algo como `Program.cs(3,15): error CS1002: ; expected`. Se lee así: archivo, línea 3, columna 15, código del error y qué esperaba. Ese código (CS1002) se puede buscar si el mensaje no te alcanza.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: ver una advertencia amarilla (`warning`) y pensar que el programa está roto. Las advertencias no impiden ejecutar, pero suelen señalar un bug probable. Léelas siempre; en equipos profesionales muchas se tratan como errores.",
      },
      {
        type: "try",
        prompt: "En tu `Program.cs`, borra el punto y coma de la última línea y ejecuta `dotnet run`. ¿Qué número de línea y qué código de error te muestra? Después vuelve a ponerlo.",
        answer: "Verás un error CS1002 que dice que se esperaba `;`, con el número de la línea donde faltaba. El programa no llega a ejecutarse: el compilador lo frena antes. Al volver a poner el punto y coma, compila y corre normalmente.",
      },
      {
        type: "check",
        question: "Tu programa compila sin errores, pero al ejecutarlo se cierra con un mensaje de excepción. ¿Qué significa?",
        options: [
          "Que el compilador está mal instalado y generó un ejecutable incompleto que se cierra al arrancar.",
          "Que el programa es válido, pero algo falló mientras corría, como un dato inesperado.",
          "Que olvidaste guardar el archivo antes de compilar y corrió una versión vieja.",
        ],
        answer: 1,
        explanation: "El compilador revisa que el código esté bien escrito, no que los datos sean correctos. Los errores en tiempo de ejecución, llamados excepciones, aparecen al correr. Los verás en detalle más adelante.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu programa ya saluda. Para calcular cosas de verdad, como el total de una compra, necesitas guardar datos y saber de qué tipo es cada uno. En C# eso es especialmente importante: es lo próximo.",
      },
    ],
    keyTakeaways: [
      "C# es un lenguaje de Microsoft, de código abierto, que corre sobre la plataforma .NET en cualquier sistema.",
      "Con `dotnet new console` creas un proyecto y con `dotnet run` lo compilas y ejecutas.",
      "El compilador revisa todo antes de ejecutar: si hay un error, el programa no corre.",
      "C# distingue mayúsculas de minúsculas y cada instrucción termina en punto y coma.",
    ],
  },
  {
    slug: "csharp-variables-y-tipos",
    title: "Variables y tipos: cada dato tiene su forma",
    summary: "Guarda datos en variables, elige entre int, long, double y decimal, convierte texto en números con TryParse y muestra resultados con formato.",
    skillId: "csharp",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "declarar variables con el tipo correcto, convertir texto del usuario en números sin que el programa falle y mostrar montos con formato.",
    blocks: [
      {
        type: "p",
        text: "Quieres un programa que sume el total de una compra: pide el precio, la cantidad y muestra cuánto pagar. Escribes `var total = precio * cantidad;` y el compilador protesta. El motivo: lo que escribe el usuario llega como texto, y C# no multiplica texto. Antes de calcular, cada dato tiene que tener el tipo correcto.",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un nombre para un dato que vas a usar después, como `precio` o `cantidad`. En C# cada variable tiene un tipo fijo que no cambia.",
      },
      {
        type: "term",
        term: "Tipado estático",
        definition: "la regla de que el tipo de cada variable se conoce al compilar. Si intentas guardar texto donde va un número, el compilador te frena antes de ejecutar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los moldes de una cocina: uno para tortas, otro para cubitos de hielo. Cada molde acepta una sola forma. Las variables de C# son moldes: una variable `int` solo acepta enteros, y si intentas meterle un texto, no entra.",
      },
      { type: "h2", text: "Los tipos de todos los días" },
      {
        type: "compare",
        caption: "Qué tipo usar para cada clase de dato",
        columns: ["Qué guarda", "Para qué"],
        rows: [
          { label: "`int`", values: ["Entero de hasta unos 2.100 millones", "Cantidades, edades, contadores"] },
          { label: "`long`", values: ["Entero mucho más grande", "Sumas grandes, identificadores, milisegundos"] },
          { label: "`double`", values: ["Número con decimales aproximado", "Medidas, distancias, cálculos científicos"] },
          { label: "`decimal`", values: ["Número con decimales exacto", "Dinero: precios, saldos, impuestos"] },
          { label: "`string` y `bool`", values: ["Texto y verdadero/falso", "Nombres, mensajes, «¿está activo?»"] },
        ],
      },
      {
        type: "p",
        text: "Puedes escribir el tipo o usar `var` y dejar que el compilador lo deduzca del valor: `var edad = 31;` es un `int`. Con `var` el tipo sigue siendo fijo; solo te ahorras escribirlo. Los literales de `decimal` llevan una `m` al final, como `19.99m`.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `Console.Write("Precio: ");
string? texto = Console.ReadLine();

if (decimal.TryParse(texto, out decimal precio))
{
    int cantidad = 3;
    decimal total = precio * cantidad;
    Console.WriteLine($"Total: {total:F2}");   // 2 decimales
}
else
{
    Console.WriteLine("Eso no es un precio válido.");
}`,
        caption: "TryParse intenta convertir y te dice si pudo, sin romper el programa.",
      },
      {
        type: "p",
        text: "`decimal.TryParse` intenta convertir el texto. Si puede, devuelve `true` y deja el número en `precio`; si no, devuelve `false`. Existe también `decimal.Parse`, que lanza un error si el texto no es un número: úsalo solo cuando sabes que el dato es válido. `{total:F2}` muestra el número con dos decimales.",
      },
      {
        type: "check",
        question: "Escribes `int edad = \"30\";`. ¿Qué pasa?",
        options: [
          "Funciona: C# convierte el texto `\"30\"` en el número 30 automáticamente al asignarlo a un `int`.",
          "No compila: `\"30\"` es un `string` y la variable es `int`. Hay que convertirlo con `int.Parse`.",
          "Compila, pero `edad` queda en 0 porque el texto no se puede leer como número.",
        ],
        answer: 1,
        explanation: "C# no convierte texto en número por su cuenta. El compilador detecta que los tipos no coinciden y te frena antes de ejecutar: ese es el tipado estático en acción.",
      },
      { type: "h2", text: "Dinero, decimales y comas" },
      {
        type: "p",
        text: "Un `double` guarda los decimales en binario y algunos no se pueden representar exactos: `0.1 + 0.2` da `0.30000000000000004`. Con medidas da igual, pero con dinero esos centavos se acumulan. Por eso para montos se usa siempre `decimal`, que guarda los decimales de forma exacta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico en Latinoamérica: si tu computadora está configurada en español, `decimal.Parse(\"19.99\")` puede fallar o leer otro número, porque espera una coma decimal. Cuando el dato viene de un archivo o de otro sistema, usa `CultureInfo.InvariantCulture`, que siempre usa punto: `decimal.Parse(texto, CultureInfo.InvariantCulture)`.",
      },
      {
        type: "try",
        prompt: "Escribe `int grande = int.MaxValue;` y en la línea siguiente `Console.WriteLine(grande + 1);`. ¿Qué número esperas? ¿Qué muestra?",
        answer: "Muestra -2147483648. `int` tiene un máximo (2.147.483.647) y al pasarse «da la vuelta» al mínimo sin avisar. Si tus números pueden ser enormes, usa `long`. Más adelante verás cómo pedirle a C# que avise con un error en lugar de dar la vuelta.",
      },
      {
        type: "check",
        question: "Estás programando el carrito de una tienda online. ¿Qué tipo usas para el precio de cada producto?",
        options: [
          "`double`, porque tiene decimales y es el tipo más preciso de C#.",
          "`int`, guardando el precio sin decimales y redondeando cada producto.",
          "`decimal`, porque representa los centavos de forma exacta.",
        ],
        answer: 2,
        explanation: "`double` comete pequeños errores de redondeo que, en dinero, se notan. `int` pierde los centavos salvo que trabajes en centavos. `decimal` existe justamente para montos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes guardar y convertir datos. Ahora tu programa tiene que tomar decisiones («si el stock es 0, avisa») y repetir trabajo («revisa cada producto»). Eso es lo próximo: condiciones y bucles.",
      },
    ],
    keyTakeaways: [
      "Cada variable de C# tiene un tipo fijo; `var` solo te ahorra escribirlo.",
      "Usa `int` para enteros, `long` para enteros grandes, `double` para medidas y `decimal` para dinero.",
      "`TryParse` convierte texto en número sin romper el programa si el dato es inválido.",
      "Para datos de archivos u otros sistemas, convierte con `CultureInfo.InvariantCulture`.",
    ],
  },
  {
    slug: "csharp-decisiones-y-bucles",
    title: "Decisiones y bucles",
    summary: "Haz que tu programa decida con if y else, combine condiciones con && y ||, y repita trabajo con for, foreach y while, incluso leyendo toda la entrada.",
    skillId: "csharp",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "escribir un programa que tome decisiones con `if` y repita trabajo con `for`, `foreach` y `while`, incluso leyendo líneas hasta que se acabe la entrada.",
    blocks: [
      {
        type: "p",
        text: "Volvamos al control de stock de la tienda. Para cada producto, el programa tiene que decidir: si quedan 0 unidades, «agotado»; si quedan menos de 5, «reponer»; si no, nada. Y tiene que hacerlo con 2.000 productos, no con uno. Necesitas dos herramientas: decidir y repetir.",
      },
      {
        type: "term",
        term: "Condición",
        definition: "una expresión que da `true` (verdadero) o `false` (falso), como `stock < 5`. El programa elige qué camino seguir según su resultado.",
      },
      {
        type: "term",
        term: "Bucle",
        definition: "un bloque de código que se repite: una vez por cada elemento de una lista, una cantidad fija de veces o mientras se cumpla una condición.",
      },
      { type: "h2", text: "Decidir con if y else" },
      {
        type: "code",
        lang: "csharp",
        code: `int stock = 3;
bool esPorEncargo = false;

if (stock == 0)
{
    Console.WriteLine("Agotado");
}
else if (stock < 5 && !esPorEncargo)
{
    Console.WriteLine("Reponer pronto");
}
else
{
    Console.WriteLine("Stock suficiente");
}`,
        caption: "Las condiciones se evalúan de arriba abajo y se ejecuta solo el primer bloque que se cumple.",
      },
      {
        type: "p",
        text: "`==` compara (un solo `=` asigna). `&&` significa «y»: las dos condiciones deben cumplirse. `||` significa «o»: alcanza con una. `!` invierte: `!esPorEncargo` es «no es por encargo». Las llaves marcan qué código pertenece a cada caso; úsalas siempre, aunque haya una sola línea.",
      },
      {
        type: "check",
        question: "Un compañero escribe `if (stock = 0)` y el programa no compila. ¿Qué pasó?",
        options: [
          "Faltan las llaves después del `if`, y sin ellas C# no sabe qué instrucciones dependen de la condición.",
          "Usó `=`, que asigna, en vez de `==`, que compara; una asignación de `int` no es un `bool`.",
          "No se puede comparar un número con 0 en C#; hay que usar `stock.Equals(0)`.",
        ],
        answer: 1,
        explanation: "En otros lenguajes ese error pasa en silencio y causa bugs. C# lo detecta: dentro de un `if` solo acepta expresiones de tipo `bool`, y `stock = 0` es un `int`.",
      },
      { type: "h2", text: "Repetir con for, foreach y while" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un repartidor. `foreach` es «entrega un paquete en cada casa de esta lista». `for` es «da 10 vueltas a la manzana». `while` es «sigue repartiendo mientras queden paquetes en la camioneta», sin saber de antemano cuántos son.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `string[] productos = ["Teclado", "Mouse", "Monitor"];

foreach (string p in productos)          // uno por cada elemento
    Console.WriteLine($"Revisando {p}");

for (int i = 1; i <= 3; i++)            // desde 1, mientras i <= 3, sumando 1
    Console.WriteLine($"Vuelta {i}");

string? linea;
while ((linea = Console.ReadLine()) is not null)   // hasta que se acabe la entrada
    Console.WriteLine($"Leí: {linea}");`,
        caption: "Los tres bucles que usarás casi siempre.",
      },
      {
        type: "p",
        text: "El `for` tiene tres partes separadas por punto y coma: dónde empieza (`int i = 1`), hasta cuándo sigue (`i <= 3`) y qué cambia en cada vuelta (`i++`, que suma 1). El `while` del final es muy útil: `Console.ReadLine()` devuelve `null` cuando ya no hay más líneas, por ejemplo al terminar un archivo de entrada.",
      },
      {
        type: "list",
        items: [
          "`break` sale del bucle en ese momento.",
          "`continue` salta al siguiente elemento sin terminar el actual.",
          "Un `while` cuya condición nunca se vuelve falsa no termina nunca: revisa que algo cambie en cada vuelta.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe un programa que lea números, uno por línea, hasta que se acabe la entrada, y al final muestre cuántos eran positivos. Pista: combina el `while` de arriba con `int.TryParse` y un contador.",
        answer: "Una solución: `int positivos = 0; string? linea; while ((linea = Console.ReadLine()) is not null) { if (int.TryParse(linea, out int n) && n > 0) positivos++; } Console.WriteLine(positivos);`. El `&&` hace que `n > 0` solo se evalúe si la conversión funcionó.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: usar `i <= productos.Length` en un `for` sobre un arreglo. Las posiciones empiezan en 0, así que la última es `Length - 1`. Ese «uno de más» lanza un error al ejecutar. Cuando no necesitas la posición, usa `foreach` y el problema desaparece.",
      },
      {
        type: "check",
        question: "Tienes que procesar los pedidos que llegan por la entrada estándar, pero no sabes cuántos son. ¿Qué bucle eliges?",
        options: [
          "Un `for` de 0 a 1000, por las dudas, y cortar con `break` si sobran vueltas sin pedidos.",
          "Un `while` que lee líneas hasta que `Console.ReadLine()` devuelve `null`.",
          "Un `foreach` sobre `Console`, que recorre cada línea que llega.",
        ],
        answer: 1,
        explanation: "Cuando no sabes cuántas repeticiones habrá, `while` con una condición de corte es la herramienta. Un `for` con un número inventado procesa de menos o de más.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu programa ya decide y repite, pero si todo vive en un solo bloque largo, pronto será imposible de leer. El próximo paso es partirlo en piezas con nombre que puedes reutilizar: los métodos.",
      },
    ],
    keyTakeaways: [
      "`if`, `else if` y `else` eligen un camino según condiciones de tipo `bool`.",
      "`&&` es «y», `||` es «o» y `!` invierte una condición; `==` compara y `=` asigna.",
      "`foreach` recorre cada elemento, `for` repite con un contador y `while` sigue mientras se cumpla una condición.",
      "`Console.ReadLine()` devuelve `null` cuando se termina la entrada: sirve para leer todo con un `while`.",
    ],
  },
  {
    slug: "csharp-metodos",
    title: "Métodos: escribir una vez, usar muchas",
    summary: "Parte tu programa en métodos con parámetros y valores de retorno, usa parámetros opcionales y con nombre, y entiende cómo funciona out en TryParse.",
    skillId: "csharp",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "escribir métodos con parámetros, valor de retorno y parámetros opcionales, y llamarlos de forma clara desde tu programa.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda calcula el precio final de un producto en tres lugares: el carrito, la factura y el correo de confirmación. Copiaste la misma fórmula en los tres. Un día cambia el impuesto y actualizas dos lugares, pero te olvidas del tercero. Los clientes reciben correos con montos distintos a los de su factura.",
      },
      {
        type: "term",
        term: "Método",
        definition: "un bloque de código con nombre que hace una tarea concreta. Lo escribes una vez y lo llamas desde donde lo necesites.",
      },
      {
        type: "term",
        term: "Parámetro",
        definition: "un dato que el método recibe para trabajar, como el precio y el impuesto. Se declara con su tipo entre los paréntesis.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta de cocina con nombre: «salsa de tomate». No la reescribes cada vez que haces pizza o pasta; dices «haz la salsa» y le pasas los ingredientes. El método es la receta, los parámetros son los ingredientes y lo que devuelve es el plato listo.",
      },
      { type: "h2", text: "Anatomía de un método" },
      {
        type: "code",
        lang: "csharp",
        code: `decimal total = PrecioFinal(1000m, 0.21m);
Console.WriteLine(total);                 // 1210

Saludar("Ana");

static decimal PrecioFinal(decimal precio, decimal impuesto)
{
    return precio * (1 + impuesto);
}

static void Saludar(string nombre) => Console.WriteLine($"Hola, {nombre}");`,
        caption: "En un programa de nivel superior, los métodos se declaran al final del archivo.",
      },
      {
        type: "p",
        text: "Lee la firma de izquierda a derecha: `decimal` es el tipo de lo que devuelve, `PrecioFinal` es el nombre y entre paréntesis van los parámetros. `return` entrega el resultado. Si un método no devuelve nada, su tipo es `void`. La flecha `=>` es una forma corta para métodos de una sola expresión.",
      },
      {
        type: "p",
        text: "Los nombres de métodos van en **PascalCase**: cada palabra con mayúscula inicial, como `PrecioFinal`. Las variables y parámetros, en **camelCase**: `precioBase`. Es la convención de C# y la verás en todo código profesional. El modificador `static` indica que el método no depende de ningún objeto; lo entenderás bien cuando veas clases.",
      },
      {
        type: "check",
        question: "Un método se declara como `static int Contar(string texto)`. ¿Cuál de estas llamadas compila?",
        options: [
          "`string r = Contar(\"hola\");`",
          "`int r = Contar(\"hola\");`",
          "`int r = Contar(42);`",
        ],
        answer: 1,
        explanation: "El método recibe un `string` y devuelve un `int`. La primera opción guarda el resultado en el tipo equivocado y la tercera le pasa un número donde va texto. El compilador rechaza las dos.",
      },
      { type: "h2", text: "Parámetros opcionales, con nombre y out" },
      {
        type: "code",
        lang: "csharp",
        code: `static decimal ConDescuento(decimal precio, decimal porcentaje = 0.10m)
    => precio * (1 - porcentaje);

ConDescuento(500m);                       // usa el 10 % por defecto
ConDescuento(500m, porcentaje: 0.25m);    // con nombre: se lee mejor

if (int.TryParse("42", out int numero))   // out: el método te devuelve un segundo dato
    Console.WriteLine(numero + 1);        // 43`,
      },
      {
        type: "p",
        text: "Un parámetro con valor por defecto se puede omitir al llamar. Nombrar el argumento (`porcentaje: 0.25m`) aclara qué significa cada número. Y `out` permite que un método devuelva un dato extra: `TryParse` devuelve `true` o `false` y, por `out`, el número convertido. Lo usarás mucho, aunque rara vez lo escribirás en tus propios métodos.",
      },
      {
        type: "try",
        prompt: "Escribe un método `EsMayorDeEdad` que reciba una edad y devuelva `true` si es 18 o más. Hazlo en una línea con `=>`.",
        answer: "`static bool EsMayorDeEdad(int edad) => edad >= 18;`. Devuelve un `bool` porque la respuesta es sí o no, y la expresión `edad >= 18` ya es de ese tipo: no hace falta un `if`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: un método que hace demasiadas cosas («lee el archivo, calcula, imprime y manda el correo»). Si para describirlo necesitas la palabra «y» varias veces, divídelo. Los métodos cortos con nombres claros se prueban y se reutilizan mucho mejor.",
      },
      {
        type: "check",
        question: "Ves la llamada `Enviar(pedido, true, false, 3)` y no entiendes qué significan los valores. ¿Qué mejora la legibilidad sin cambiar el método?",
        options: [
          "Agregar un comentario arriba de cada llamada que explique qué significa cada uno de los valores.",
          "Argumentos con nombre: `Enviar(pedido, urgente: true, conRegalo: false, intentos: 3)`.",
          "Cambiar los `bool` por números 1 y 0, que se leen más fácil que `true` y `false`.",
        ],
        answer: 1,
        explanation: "Los argumentos con nombre documentan la llamada en el mismo código, y el compilador verifica que el nombre exista. Un comentario puede quedar desactualizado y los números lo empeoran.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes organizar la lógica en métodos. Pero los programas trabajan con muchos datos a la vez: todos los productos, todos los pedidos. Para eso están los arreglos y las listas, lo próximo.",
      },
    ],
    keyTakeaways: [
      "Un método agrupa una tarea con nombre: se escribe una vez y se llama donde haga falta.",
      "La firma dice qué devuelve, cómo se llama y qué parámetros recibe; `void` significa que no devuelve nada.",
      "Los parámetros opcionales y los argumentos con nombre hacen las llamadas más claras.",
      "`out` permite devolver un dato extra, como el número convertido en `TryParse`.",
    ],
  },
  {
    slug: "csharp-arrays-y-listas",
    title: "Arreglos y listas",
    summary: "Guarda muchos datos en arreglos y en List<T>, accede por posición, agrega y quita elementos, y evita los errores de índice más comunes.",
    skillId: "csharp",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "guardar varios datos en un arreglo o en una `List<T>`, recorrerlos y elegir cuál de los dos conviene en cada caso.",
    blocks: [
      {
        type: "p",
        text: "Tu programa de stock ya funciona con un producto. Pero la tienda tiene cientos, y crear `producto1`, `producto2`, `producto3`… no tiene sentido. Además, cada día se agregan productos nuevos. Necesitas una sola variable que guarde muchos datos en orden y pueda crecer.",
      },
      {
        type: "term",
        term: "Arreglo (array)",
        definition: "una fila de casilleros del mismo tipo, con un tamaño fijo que se decide al crearlo. Cada casillero tiene una posición numerada desde 0.",
      },
      {
        type: "term",
        term: "List<T>",
        definition: "una lista que crece y se achica según lo necesites. La `T` entre `<` y `>` indica el tipo de lo que guarda: `List<string>` guarda textos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un arreglo es como una cubetera de hielo: tiene 12 lugares y no puedes agregar un decimotercero. Una lista es como una mochila: le metes y le sacas cosas cuando quieres. Por dentro, la lista usa un arreglo y, cuando se llena, crea otro más grande y copia todo.",
      },
      { type: "h2", text: "Crear, leer y modificar" },
      {
        type: "code",
        lang: "csharp",
        code: `int[] ventasSemana = [120, 95, 140, 80, 200, 310, 50];
Console.WriteLine(ventasSemana[0]);      // 120: la primera posición es 0
Console.WriteLine(ventasSemana[^1]);     // 50: ^1 es la última
int[] finDeSemana = ventasSemana[5..];   // [310, 50]: desde la posición 5

List<string> carrito = ["Teclado", "Mouse"];
carrito.Add("Monitor");
carrito.Remove("Mouse");
Console.WriteLine(carrito.Count);        // 2
Console.WriteLine(carrito.Contains("Teclado")); // True`,
        caption: "Los corchetes [ ] crean la colección; el compilador elige la forma de construirla.",
      },
      {
        type: "p",
        text: "Los corchetes con valores, como `[120, 95, 140]`, son **expresiones de colección**: sirven tanto para arreglos como para listas. Con `[^1]` lees desde el final y con `[5..]` obtienes un rango de posiciones. Un detalle que confunde: los arreglos tienen `Length` y las listas, `Count`. Ambos dicen cuántos elementos hay.",
      },
      {
        type: "check",
        question: "Un arreglo tiene 7 elementos. ¿Qué pasa con `ventasSemana[7]`?",
        options: [
          "Devuelve el último elemento, porque C# ajusta el índice al tamaño.",
          "Devuelve 0, que es el valor por defecto de las posiciones vacías.",
          "Lanza `IndexOutOfRangeException`: las posiciones válidas van de 0 a 6.",
        ],
        answer: 2,
        explanation: "Con 7 elementos, las posiciones son 0 a 6. Pedir la 7 es salirse del arreglo y C# lo detiene con una excepción en lugar de leer memoria ajena. Para el último usa `[^1]` o `[Length - 1]`.",
      },
      { type: "h2", text: "¿Arreglo o lista?" },
      {
        type: "compare",
        caption: "Cuándo conviene cada uno",
        columns: ["Arreglo `T[]`", "Lista `List<T>`"],
        rows: [
          { label: "Tamaño", values: ["Fijo desde que se crea", "Crece y se achica"] },
          { label: "Agregar o quitar", values: ["No se puede", "`Add`, `Insert`, `Remove`"] },
          { label: "Cuántos hay", values: ["`Length`", "`Count`"] },
          { label: "Uso típico", values: ["Datos de tamaño conocido: los 7 días", "Datos que cambian: un carrito"] },
        ],
      },
      {
        type: "p",
        text: "En la práctica, la mayoría del código de aplicaciones usa `List<T>` para datos que cambian y arreglos cuando el tamaño es fijo o cuando una función de .NET los devuelve, como `texto.Split(' ')`. Si sabes de antemano que vas a cargar muchos elementos, `new List<int>(10_000)` reserva espacio y evita copias.",
      },
      {
        type: "try",
        prompt: "Tienes `List<int> precios = [500, 1200, 300];`. Escribe un `foreach` que sume todos los precios y muestre el total. ¿Cuánto da?",
        answer: "`int total = 0; foreach (int p in precios) total += p; Console.WriteLine(total);` muestra 2000. Más adelante verás que LINQ lo hace en una línea con `precios.Sum()`, pero conviene entender primero el bucle.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: quitar elementos de una lista mientras la recorres con `foreach`. C# lanza `InvalidOperationException` porque la colección cambió a mitad del recorrido. Usa `carrito.RemoveAll(p => p == \"Mouse\")` o recorre una copia.",
      },
      {
        type: "check",
        question: "Lees de un archivo todas las líneas de pedidos de un día, y no sabes cuántas son. ¿Dónde las guardas?",
        options: [
          "En un `string[]` de 100 posiciones, que alcanza para un día normal.",
          "En una `List<string>`, agregando cada línea con `Add`.",
          "En 100 variables `string` separadas, una por cada pedido posible.",
        ],
        answer: 1,
        explanation: "La lista crece según llegan los datos. Un arreglo de tamaño inventado se queda corto o desperdicia lugar, y las variables separadas no se pueden recorrer.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora guardas datos sueltos: un nombre por un lado, un precio por otro. En el mundo real, un producto tiene nombre, precio y stock juntos, y reglas sobre cómo cambian. Para eso C# tiene clases y objetos.",
      },
    ],
    keyTakeaways: [
      "Un arreglo tiene tamaño fijo; una `List<T>` crece y se achica.",
      "Las posiciones empiezan en 0; `[^1]` es el último elemento y `[2..]` un rango.",
      "Los arreglos usan `Length` y las listas `Count`.",
      "No modifiques una lista mientras la recorres con `foreach`.",
    ],
  },
  {
    slug: "csharp-clases-y-objetos",
    title: "Clases y objetos",
    summary: "Agrupa datos y comportamiento en clases con propiedades, constructores y métodos, y protege las reglas de tu negocio con encapsulación.",
    skillId: "csharp",
    level: "principiante",
    minutes: 8,
    module: "Modelar datos",
    objective: "escribir una clase con propiedades, constructor y métodos que proteja sus propias reglas, y crear objetos a partir de ella.",
    blocks: [
      {
        type: "p",
        text: "En el sistema de un banco, un compañero escribe `cuenta.Saldo = -5000;` para «probar algo» y se olvida de borrarlo. Ningún control lo detuvo: el saldo era una variable que cualquiera podía cambiar. Lo que faltaba es que la cuenta misma cuide sus reglas: no se puede retirar más de lo que hay.",
      },
      {
        type: "term",
        term: "Clase",
        definition: "un molde que describe qué datos tiene algo (un producto, una cuenta) y qué se puede hacer con él. Por sí sola no guarda datos: es el plano.",
      },
      {
        type: "term",
        term: "Objeto",
        definition: "una cosa concreta creada a partir de una clase con `new`. Cada objeto tiene sus propios datos: la cuenta de Ana y la de Luis son dos objetos de la misma clase.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una clase es el plano de una casa y los objetos son las casas construidas. Con un plano haces muchas casas, cada una con su propio color y sus muebles. Y si el plano dice que la puerta solo abre con llave, todas las casas vienen con esa cerradura.",
      },
      { type: "h2", text: "Una clase que cuida sus reglas" },
      {
        type: "code",
        lang: "csharp",
        code: `public class CuentaBancaria(string titular)     // constructor primario
{
    public string Titular { get; } = titular;
    public decimal Saldo { get; private set; }    // se lee desde fuera, se cambia solo aquí
    public void Depositar(decimal monto)
    {
        if (monto <= 0) throw new ArgumentException("El monto debe ser positivo");
        Saldo += monto;
    }
    public bool Retirar(decimal monto)
    {
        if (monto <= 0 || monto > Saldo) return false;
        Saldo -= monto; return true;
    }
}`,
      },
      {
        type: "p",
        text: "Las **propiedades** (`Titular`, `Saldo`) son los datos del objeto. `{ get; }` significa que solo se pueden leer; `private set` permite cambiarlas solo desde dentro de la clase. El **constructor** recibe los datos iniciales al crear el objeto; aquí es un **constructor primario**: `(string titular)` va junto al nombre de la clase. `public` indica qué se puede usar desde fuera.",
      },
      {
        type: "term",
        term: "Encapsulación",
        definition: "esconder los datos internos de un objeto y permitir cambiarlos solo a través de métodos que respetan las reglas. Así nadie puede dejar el objeto en un estado imposible.",
      },
      {
        type: "check",
        question: "Con la clase de arriba, ¿qué pasa si alguien escribe `cuenta.Saldo = -5000;` en otro archivo?",
        options: [
          "El saldo queda en -5000, porque `Saldo` es una propiedad pública y se puede asignar desde afuera.",
          "No compila: el `set` de `Saldo` es privado; solo se cambia con `Depositar` o `Retirar`.",
          "Compila, pero lanza una excepción al ejecutar porque el saldo no puede ser negativo.",
        ],
        answer: 1,
        explanation: "El compilador impide asignar una propiedad con `private set` desde fuera de la clase. Así las reglas de `Retirar` no se pueden saltear: el error se detecta antes de ejecutar.",
      },
      { type: "h2", text: "Crear y usar objetos" },
      {
        type: "code",
        lang: "csharp",
        code: `var cuentaAna = new CuentaBancaria("Ana");
var cuentaLuis = new CuentaBancaria("Luis");

cuentaAna.Depositar(1000m);
bool ok = cuentaAna.Retirar(1500m);       // false: no alcanza

Console.WriteLine($"{cuentaAna.Titular}: {cuentaAna.Saldo}");   // Ana: 1000
Console.WriteLine($"{cuentaLuis.Titular}: {cuentaLuis.Saldo}"); // Luis: 0`,
      },
      {
        type: "p",
        text: "Cada `new` crea un objeto independiente: depositar en la cuenta de Ana no toca la de Luis. Los constructores primarios existen desde C# 12; en mucho código verás la forma clásica, un método con el mismo nombre que la clase: `public CuentaBancaria(string titular) { Titular = titular; }`. Hacen lo mismo.",
      },
      {
        type: "try",
        prompt: "Agrega a `CuentaBancaria` un método `Transferir(CuentaBancaria destino, decimal monto)` que devuelva `true` si pudo. Piensa: ¿qué métodos existentes puedes reutilizar?",
        answer: "`public bool Transferir(CuentaBancaria destino, decimal monto) { if (!Retirar(monto)) return false; destino.Depositar(monto); return true; }`. Reutilizar `Retirar` y `Depositar` hace que las reglas se apliquen igual que siempre, sin copiar las validaciones.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: poner `{ get; set; }` públicos en todo «por si acaso». Así la clase es solo una bolsa de datos y las reglas terminan repartidas por todo el programa. Empieza con lo mínimo público y abre más solo cuando haga falta.",
      },
      {
        type: "check",
        question: "Estás modelando un `Pedido` que, una vez pagado, no puede cambiar de productos. ¿Cuál es el mejor diseño?",
        options: [
          "Una `List<Producto>` pública que cualquiera puede modificar, y confiar en que nadie la toque.",
          "Un método `AgregarProducto` que revisa si el pedido está pagado, y la lista interna privada.",
          "Revisar en cada pantalla de la app si el pedido está pagado antes de cambiarlo.",
        ],
        answer: 1,
        explanation: "La regla vive en un solo lugar, dentro del objeto, y no se puede saltear. Repartirla por la app o confiar en la buena voluntad del equipo termina en bugs.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Al crear objetos aparece una sorpresa: si copias una variable de una clase y cambias la copia, a veces también cambia el original. Entender por qué es clave en C#, y es lo próximo: tipos de valor y de referencia.",
      },
    ],
    keyTakeaways: [
      "Una clase es el molde; cada objeto creado con `new` tiene sus propios datos.",
      "Las propiedades exponen datos y `private set` impide cambiarlos desde fuera.",
      "El constructor prepara el objeto al crearlo; los constructores primarios lo abrevian.",
      "Encapsular es que el objeto cuide sus reglas: solo se cambia a través de sus métodos.",
    ],
  },
  {
    slug: "csharp-valor-y-referencia",
    title: "Tipos de valor y tipos de referencia",
    summary: "Predice qué pasa al copiar una variable: la diferencia entre struct y class, qué hace el recolector de basura y por qué los textos no se modifican.",
    skillId: "csharp",
    level: "principiante",
    minutes: 8,
    module: "Modelar datos",
    objective: "predecir si un cambio en una variable afecta a otra, según su tipo sea de valor o de referencia.",
    blocks: [
      {
        type: "p",
        text: "Tienes un método que recibe un pedido y le aplica un descuento para mostrar una vista previa. Al volver, descubres que el pedido original también quedó con descuento, y el cliente pagó de menos. Con un número no habría pasado. ¿Por qué con un objeto sí?",
      },
      {
        type: "term",
        term: "Tipo de valor",
        definition: "un tipo cuya variable contiene el dato directamente. Al asignarla o pasarla a un método, se copia el dato completo. Ejemplos: `int`, `decimal`, `bool` y cualquier `struct`.",
      },
      {
        type: "term",
        term: "Tipo de referencia",
        definition: "un tipo cuya variable guarda la dirección de un objeto, no el objeto. Al asignarla, se copia la dirección y las dos variables apuntan al mismo objeto. Ejemplos: cualquier `class`, `string`, arreglos y listas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un tipo de valor es como una fotocopia: si le escribes encima a la copia, el original queda igual. Un tipo de referencia es como compartir el enlace de un documento en la nube: los dos tienen el mismo enlace, y si uno edita, el otro ve el cambio.",
      },
      { type: "h2", text: "Verlo en código" },
      {
        type: "code",
        lang: "csharp",
        code: `var a = new PuntoValor { X = 1 };
var b = a;              // copia el dato
b.X = 99;
Console.WriteLine(a.X); // 1

var c = new PuntoRef { X = 1 };
var d = c;              // copia la dirección
d.X = 99;
Console.WriteLine(c.X); // 99

struct PuntoValor { public int X; }
class PuntoRef { public int X; }`,
        caption: "El mismo código se comporta distinto según el tipo sea struct o class.",
      },
      {
        type: "p",
        text: "La única diferencia está en las dos últimas líneas: una palabra, `struct` o `class`. Con el struct, `b` es una copia independiente. Con la clase, `c` y `d` son dos nombres para el mismo objeto. Lo mismo pasa al pasar argumentos a un método: un método que recibe una clase puede modificar el objeto original.",
      },
      {
        type: "check",
        question: "Un método `static void Descontar(Pedido p) { p.Total *= 0.9m; }` recibe un objeto de la clase `Pedido`. Después de llamarlo, ¿qué pasa con el pedido original?",
        options: [
          "Nada: el método trabaja con una copia del pedido, como pasa con un `int`.",
          "Queda con el 10 % de descuento: el método recibió la referencia al mismo objeto.",
          "No compila: un método no puede modificar las propiedades de un parámetro que recibe.",
        ],
        answer: 1,
        explanation: "`Pedido` es una clase, así que el método recibe una referencia al mismo objeto. Si quieres una vista previa sin tocar el original, crea un objeto nuevo con los valores cambiados.",
      },
      { type: "h2", text: "Dónde viven los objetos y quién los limpia" },
      {
        type: "term",
        term: "Recolector de basura (GC)",
        definition: "la parte de .NET que busca objetos que ya nadie usa y libera su memoria automáticamente. Por eso en C# no tienes que borrar objetos a mano.",
      },
      {
        type: "p",
        text: "Los objetos de clases viven en una zona de memoria llamada **heap**. Cuando ninguna variable apunta ya a un objeto, el GC lo recoge. Crear objetos de vida corta es barato, pero crear millones por segundo se nota. Ojo con un mito frecuente: los structs no siempre viven en otro lugar; lo que los define es que se copian.",
      },
      {
        type: "compare",
        caption: "Struct frente a clase",
        columns: ["`struct` (valor)", "`class` (referencia)"],
        rows: [
          { label: "Al asignar", values: ["Se copia el dato", "Se copia la dirección"] },
          { label: "Puede ser `null`", values: ["No (salvo `int?` y similares)", "Sí"] },
          { label: "Uso típico", values: ["Valores pequeños: coordenadas, fechas", "Casi todo lo demás"] },
        ],
      },
      {
        type: "p",
        text: "Un caso especial: `string` es de referencia, pero **inmutable**. Ningún método lo modifica: `texto.ToUpper()` devuelve un texto nuevo. Por eso pegar texto en un bucle con `+=` crea miles de textos intermedios. Para eso existe `StringBuilder`, que va armando el texto en un solo lugar.",
      },
      {
        type: "try",
        prompt: "Predice qué imprime: `string s = \"hola\"; s.ToUpper(); Console.WriteLine(s);`. ¿Cómo lo corriges para que imprima HOLA?",
        answer: "Imprime «hola». `ToUpper` no cambia `s`: devuelve un texto nuevo que nadie guardó. La corrección es `s = s.ToUpper();`. Es un error muy común con todos los métodos de `string`, como `Trim` o `Replace`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico al venir de otros lenguajes: guardar un struct mutable en una lista y hacer `lista[0].X = 5`. Recibes una copia, así que el cambio se perdería (el compilador lo rechaza en este caso, pero no en todos). Por eso los structs se diseñan inmutables.",
      },
      {
        type: "check",
        question: "Tienes que armar un reporte de 10.000 líneas de texto dentro de un bucle. ¿Qué conviene?",
        options: [
          "`reporte += linea;` en cada vuelta: es lo más simple y el compilador lo optimiza.",
          "Un `StringBuilder` con `Append(linea)` en cada vuelta y `ToString()` al final.",
          "Llamar a `reporte.ToUpper()` para que se modifique en el lugar.",
        ],
        answer: 1,
        explanation: "Como `string` es inmutable, cada `+=` crea un texto nuevo y copia todo lo anterior: 10.000 copias cada vez más largas. `StringBuilder` va sumando en un solo lugar. `ToUpper` no modifica nada: devuelve otro texto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos datos de una app no tienen identidad propia: una dirección, un monto con moneda, un evento. Para ellos C# tiene los records, que se comparan por su contenido y se copian sin romper el original. Es lo próximo.",
      },
    ],
    keyTakeaways: [
      "Los tipos de valor (`int`, `decimal`, structs) se copian al asignarlos o pasarlos.",
      "Los tipos de referencia (clases, listas, arreglos) comparten el mismo objeto entre variables.",
      "El recolector de basura libera los objetos que nadie usa; no los borras a mano.",
      "`string` es inmutable: sus métodos devuelven un texto nuevo que tienes que guardar.",
    ],
  },
  {
    slug: "csharp-records-y-structs",
    title: "Records y structs: datos que se comparan por valor",
    summary: "Modela datos inmutables con records, compáralos por contenido, crea copias modificadas con with y decide entre class, record y struct.",
    skillId: "csharp",
    level: "principiante",
    minutes: 8,
    module: "Modelar datos",
    objective: "modelar datos inmutables con `record`, crear copias modificadas con `with` y elegir entre `class`, `record` y `struct` para un caso concreto.",
    blocks: [
      {
        type: "p",
        text: "En una app de envíos, comparas la dirección que el cliente escribió con la guardada: misma calle, misma ciudad, mismo país. Aun así, `nueva == guardada` da `false`. Con clases, `==` pregunta si son el mismo objeto, no si tienen los mismos datos. Para una dirección, lo que importa es el contenido.",
      },
      {
        type: "term",
        term: "Record",
        definition: "un tipo pensado para datos: el compilador le agrega comparación por contenido, un texto legible al imprimirlo y la forma de copiarlo cambiando algunos valores.",
      },
      {
        type: "term",
        term: "Inmutable",
        definition: "que no cambia después de creado. Para «modificarlo» se crea una copia nueva con el cambio, y el original queda intacto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Dos billetes de 1000 pesos son intercambiables: no te importa cuál te dan, solo su valor. Eso es un record. Tu perro, en cambio, no es intercambiable por otro igual: tiene identidad. Eso es una clase. Pregúntate: «si dos tienen los mismos datos, ¿son lo mismo?».",
      },
      { type: "h2", text: "Records en acción" },
      {
        type: "code",
        lang: "csharp",
        code: `var a = new Direccion("Av. Corrientes 1234", "Buenos Aires", "AR");
var b = new Direccion("Av. Corrientes 1234", "Buenos Aires", "AR");

Console.WriteLine(a == b);   // True: mismo contenido
Console.WriteLine(a);        // Direccion { Calle = Av. Corrientes 1234, ... }

var mudanza = a with { Ciudad = "Rosario" };   // copia con un cambio
Console.WriteLine(a.Ciudad);                   // Buenos Aires: el original no cambió

var (calle, ciudad, _) = mudanza;              // separar en variables

public record Direccion(string Calle, string Ciudad, string Pais);`,
        caption: "Una línea declara el tipo completo: propiedades, constructor, igualdad y ToString.",
      },
      {
        type: "p",
        text: "La declaración de la última línea genera un constructor con esos tres datos, propiedades de solo lectura, la comparación por contenido y un `ToString` útil para depurar. La expresión `with` crea una copia cambiando solo lo que indicas. La línea con paréntesis **deconstruye** el record: separa sus datos en variables; `_` descarta el que no te interesa.",
      },
      {
        type: "check",
        question: "Tienes `var p1 = new Precio(100m, \"ARS\");` y `var p2 = p1 with { Monto = 120m };`, donde `Precio` es un record. ¿Cuánto vale `p1.Monto`?",
        options: [
          "120, porque `with` modifica el record original en el lugar.",
          "100: `with` crea un record nuevo y `p1` no cambia.",
          "No compila: los records no se pueden copiar con otro valor.",
        ],
        answer: 1,
        explanation: "`with` nunca modifica el original: arma uno nuevo con el cambio. Esa es la gracia de los datos inmutables: puedes pasarlos a cualquier método sin miedo a que te los cambien.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La comparación de un record es superficial. Si un record tiene una `List<string>` adentro, se compara si es la misma lista, no si tiene los mismos elementos. Dos records con listas iguales pero distintas darán `false`. Para datos de valor, evita listas modificables dentro de un record.",
      },
      { type: "h2", text: "Structs y la decisión final" },
      {
        type: "p",
        text: "También existe `readonly record struct`: un record que es tipo de valor. Sirve para datos muy pequeños que se crean en grandes cantidades, como un identificador o un monto. Un uso muy práctico: los **identificadores con tipo**, que impiden pasar por error el id de un pedido donde va el de un cliente.",
      },
      {
        type: "code",
        lang: "csharp",
        code: `var pedido = new PedidoId(Guid.NewGuid());
// Notificar(pedido);   // no compila: un PedidoId no es un ClienteId

static void Notificar(ClienteId cliente) { /* ... */ }

public readonly record struct ClienteId(Guid Valor);
public readonly record struct PedidoId(Guid Valor);`,
      },
      {
        type: "compare",
        caption: "Cómo elegir el tipo para tus datos",
        columns: ["Cuándo elegirlo", "Ejemplos"],
        rows: [
          { label: "`class`", values: ["Tiene identidad y reglas que cambian su estado", "Una cuenta, un pedido, un usuario"] },
          { label: "`record`", values: ["Se define por sus datos y no cambia", "Una dirección, un evento, un mensaje"] },
          { label: "`readonly record struct`", values: ["Es muy pequeño y se crea a montones", "Un id, una coordenada, un monto"] },
        ],
      },
      {
        type: "try",
        prompt: "Clasifica: un `Usuario` que puede cambiar su contraseña; un `TipoDeCambio` con moneda y valor en un instante; un evento `PedidoPagado` que se envía a otro servicio. ¿`class` o `record`?",
        answer: "`Usuario`: clase, porque tiene identidad y estado que cambia con reglas. `TipoDeCambio`: record, se define por sus datos. `PedidoPagado`: record, porque un evento describe algo que ya pasó y no debería cambiar.",
      },
      {
        type: "check",
        question: "Un equipo usa `Guid` para todos los ids y un día alguien pasa el id de un producto donde iba el de un cliente. ¿Qué lo habría evitado?",
        options: [
          "Escribir comentarios en cada método que digan qué id va en cada parámetro y revisarlos en el code review.",
          "Definir un `readonly record struct` para cada id, así el compilador detecta la mezcla.",
          "Usar `string` en lugar de `Guid`, con un prefijo como `cli-` o `prod-` en cada id.",
        ],
        answer: 1,
        explanation: "Con tipos distintos, mezclar ids es un error de compilación y no un bug en producción. Al ser structs pequeños, casi no tienen costo extra.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes modelar datos sueltos. Pero los sistemas reales tienen familias de cosas parecidas: varios medios de pago, varias formas de envío. La próxima lección muestra cómo C# las organiza con interfaces y herencia.",
      },
    ],
    keyTakeaways: [
      "Un `record` se compara por contenido y genera constructor, propiedades y `ToString`.",
      "`with` crea una copia con cambios; el original no se toca.",
      "La igualdad de un record es superficial: cuidado con listas adentro.",
      "Usa `class` para cosas con identidad, `record` para datos y `readonly record struct` para valores pequeños como ids.",
    ],
  },
];

export default lessons;
