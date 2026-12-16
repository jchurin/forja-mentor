import type { ConfigContext, Exercise } from "../exercise-types";

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const root = (ctx: ConfigContext): Obj | null => (isObj(ctx.data) ? ctx.data : null);
const sec = (o: Obj | null, k: string): Obj | null => {
  const v = o?.[k];
  return isObj(v) ? v : null;
};
/** Busca una clave sin distinguir mayúsculas (la configuración de .NET no las distingue). */
const getCI = (o: Obj | null, k: string): unknown => {
  if (!o) return undefined;
  const key = Object.keys(o).find((x) => x.toLowerCase() === k.toLowerCase());
  return key === undefined ? undefined : o[key];
};
const secCI = (o: Obj | null, k: string): Obj | null => {
  const v = getCI(o, k);
  return isObj(v) ? v : null;
};
const NIVELES_OK = ["warning", "error", "critical", "information"];
const NIVELES_FRAMEWORK = ["warning", "error", "critical"];

const exercises: Exercise[] = [
  // ── 1) Pipeline de middleware ──
  {
    id: "aspnet-pipeline-de-middleware",
    skillId: "aspnet",
    kind: "io",
    language: "csharp",
    title: "Simula el pipeline de middleware",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "En ASP.NET Core cada middleware recibe el contexto y un delegado `next` con el resto del pipeline: puede trabajar antes y después de llamarlo, o cortocircuitar. Vas a simular ese comportamiento componiendo delegados en C# puro.",
      },
      {
        type: "p",
        text: "La primera línea de la entrada es la **ruta** de la petición (p. ej. `/api/pedidos`). La segunda contiene los middlewares en orden de registro, separados por espacios (puede estar vacía). Cada token tiene la forma `[!]Nombre[@prefijo]`:",
      },
      {
        type: "list",
        items: [
          "`Nombre`: middleware normal. Imprime `> Nombre`, llama a `next` y al volver imprime `< Nombre`.",
          "`!Nombre`: cortocircuita. Imprime `! Nombre` y **no** llama a `next` (no imprime `<`).",
          "`@prefijo` (opcional): el middleware solo actúa si la ruta empieza por ese prefijo, sin distinguir mayúsculas (como `UseWhen`). Si no coincide, pasa directamente al siguiente sin imprimir nada.",
          "Si la petición llega al final del pipeline, el endpoint imprime `endpoint`.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
/api
Logger !Auth Cors
Salida:
> Logger
! Auth
< Logger`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Construye el pipeline como hace `ApplicationBuilder.Build()`: empieza por el endpoint y envuelve hacia atrás, del último middleware al primero. Cada envoltura es una lambda que captura su `next`. Cuidado con capturar la variable del `for` en lugar de una copia local.",
      },
    ],
    hints: [
      "Usa `Action<string>` como tipo de \"RequestDelegate\" (recibe la ruta) y acumula la salida en una `List<string>`.",
      "`ruta.StartsWith(prefijo, StringComparison.OrdinalIgnoreCase)` para el filtro por prefijo.",
    ],
    starterCode: `using System;
using System.Collections.Generic;

string ruta = Console.ReadLine() ?? "/";
string[] tokens = (Console.ReadLine() ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries);
var salida = new List<string>();

Action<string> app = r => salida.Add("endpoint");
// tu código aquí: envuelve 'app' con cada middleware, del último al primero

foreach (var linea in salida) Console.WriteLine(linea);
`,
    solution: `using System;
using System.Collections.Generic;

string ruta = Console.ReadLine() ?? "/";
string[] tokens = (Console.ReadLine() ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries);
var salida = new List<string>();

Action<string> app = r => salida.Add("endpoint");

for (int i = tokens.Length - 1; i >= 0; i--)
{
    string tok = tokens[i];
    bool cortocircuita = tok.StartsWith('!');
    if (cortocircuita) tok = tok[1..];

    string? prefijo = null;
    int arroba = tok.IndexOf('@');
    if (arroba >= 0)
    {
        prefijo = tok[(arroba + 1)..];
        tok = tok[..arroba];
    }

    string nombre = tok;
    Action<string> next = app;   // copia local: cada lambda captura su propio next

    app = r =>
    {
        if (prefijo is not null && !r.StartsWith(prefijo, StringComparison.OrdinalIgnoreCase))
        {
            next(r);
            return;
        }
        if (cortocircuita)
        {
            salida.Add("! " + nombre);
            return;
        }
        salida.Add("> " + nombre);
        next(r);
        salida.Add("< " + nombre);
    };
}

app(ruta);
foreach (var linea in salida) Console.WriteLine(linea);
`,
    tests: [
      { name: "tres middlewares", input: "/api\nLogger Auth Cors\n", expected: "> Logger\n> Auth\n> Cors\nendpoint\n< Cors\n< Auth\n< Logger\n" },
      { name: "cortocircuito", input: "/api\nLogger !Auth Cors\n", expected: "> Logger\n! Auth\n< Logger\n" },
    ],
    hiddenTests: [
      { name: "sin middlewares", input: "/\n\n", expected: "endpoint\n" },
      { name: "prefijo que coincide y otro que no", input: "/api/pedidos\nLogger Auth@/api Static@/static\n", expected: "> Logger\n> Auth\nendpoint\n< Auth\n< Logger\n" },
      { name: "cortocircuito condicionado", input: "/static/logo.png\nLogger !Static@/static Auth\n", expected: "> Logger\n! Static\n< Logger\n" },
      { name: "prefijo sin distinguir mayúsculas", input: "/API/x\n!Bloqueo@/admin Cache@/api\n", expected: "> Cache\nendpoint\n< Cache\n" },
      { name: "el primero cortocircuita", input: "/\n!Health A B\n", expected: "! Health\n" },
    ],
  },

  // ── 2) Lifetimes de DI ──
  {
    id: "aspnet-lifetimes-de-di",
    skillId: "aspnet",
    kind: "io",
    language: "csharp",
    title: "Un contenedor de DI con lifetimes y validación de scopes",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Implementa un contenedor de inyección de dependencias en miniatura que respete los lifetimes `Singleton`, `Scoped` y `Transient`, y que valide scopes como lo hace ASP.NET Core en desarrollo (`ValidateScopes`). Cada línea es un comando:",
      },
      {
        type: "list",
        items: [
          "`REG Nombre Lifetime [Dep1 Dep2 ...]`: registra un servicio y sus dependencias de constructor, en orden. Cada nombre se registra una sola vez y no hay ciclos.",
          "`SCOPE`: abre un ámbito nuevo (como una petición HTTP); si había uno abierto, lo reemplaza.",
          "`END`: cierra el ámbito actual; se vuelve a la raíz.",
          "`GET Nombre`: resuelve el servicio e imprime `Nombre#k`, donde `k` es el número de instancia de ese servicio (la primera instancia creada de `Db` es `Db#1`, la segunda `Db#2`, etc.).",
        ],
      },
      {
        type: "p",
        text: "Reglas de resolución: un Singleton se crea una vez y se reutiliza siempre; un Scoped, una vez por ámbito; un Transient, en cada resolución. Al crear una instancia, primero se resuelven sus dependencias en orden y después se le asigna su número. Las dependencias de un Singleton se resuelven **desde la raíz**.",
      },
      {
        type: "p",
        text: "Antes de crear nada, valida todo el árbol. Si falta un registro, imprime `ERROR: X no registrado`. Si un servicio Scoped tendría que resolverse desde la raíz (no hay ámbito abierto, o es dependencia directa o indirecta de un Singleton: una **dependencia cautiva**), imprime `ERROR: no se puede resolver Scoped X desde la raiz`. `X` es el primer servicio problemático encontrado recorriendo el árbol en profundidad, en orden. Si hay error no se crea ninguna instancia.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
REG Reloj Singleton
REG Db Scoped
GET Reloj
GET Db
SCOPE
GET Db
GET Db
SCOPE
GET Db
GET Reloj
Salida:
Reloj#1
ERROR: no se puede resolver Scoped Db desde la raiz
Db#1
Db#1
Db#2
Reloj#1`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Esta es exactamente la trampa de inyectar un `DbContext` (Scoped) en un Singleton: el contexto quedaría compartido entre todas las peticiones. ASP.NET Core lo detecta en desarrollo; tu contenedor también debe hacerlo.",
      },
    ],
    hints: [
      "Separa una función `Validar(nombre, enRaiz)` sin efectos secundarios de `Resolver(nombre, ambito)`. Al validar las dependencias de un Singleton, pasa `enRaiz = true`.",
      "Guarda los singletons en un `Dictionary<string, int>` global y los scoped en un diccionario por ámbito que reemplazas en cada `SCOPE`.",
    ],
    starterCode: `using System;
using System.Collections.Generic;

var registros = new Dictionary<string, (string Lifetime, string[] Deps)>();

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

var registros = new Dictionary<string, (string Lifetime, string[] Deps)>(StringComparer.Ordinal);
var contadores = new Dictionary<string, int>(StringComparer.Ordinal);
var singletons = new Dictionary<string, int>(StringComparer.Ordinal);
Dictionary<string, int>? ambitoActual = null;

string? linea;
while ((linea = Console.ReadLine()) is not null)
{
    var p = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (p.Length == 0) continue;

    switch (p[0])
    {
        case "REG":
            registros[p[1]] = (p[2], p[3..]);
            break;
        case "SCOPE":
            ambitoActual = new Dictionary<string, int>(StringComparer.Ordinal);
            break;
        case "END":
            ambitoActual = null;
            break;
        case "GET":
            string? error = Validar(p[1], ambitoActual is null);
            Console.WriteLine(error ?? p[1] + "#" + Resolver(p[1], ambitoActual));
            break;
    }
}

string? Validar(string nombre, bool enRaiz)
{
    if (!registros.TryGetValue(nombre, out var reg))
        return "ERROR: " + nombre + " no registrado";
    if (reg.Lifetime == "Scoped" && enRaiz)
        return "ERROR: no se puede resolver Scoped " + nombre + " desde la raiz";

    bool hijosEnRaiz = reg.Lifetime == "Singleton" || enRaiz;
    foreach (var dep in reg.Deps)
        if (Validar(dep, hijosEnRaiz) is { } e) return e;
    return null;
}

int Resolver(string nombre, Dictionary<string, int>? ambito)
{
    var reg = registros[nombre];
    switch (reg.Lifetime)
    {
        case "Singleton":
            if (singletons.TryGetValue(nombre, out int s)) return s;
            int nuevoS = Crear(nombre, reg.Deps, null);
            singletons[nombre] = nuevoS;
            return nuevoS;
        case "Scoped":
            if (ambito!.TryGetValue(nombre, out int sc)) return sc;
            int nuevoSc = Crear(nombre, reg.Deps, ambito);
            ambito[nombre] = nuevoSc;
            return nuevoSc;
        default:
            return Crear(nombre, reg.Deps, ambito);
    }
}

int Crear(string nombre, string[] deps, Dictionary<string, int>? ambito)
{
    foreach (var d in deps) Resolver(d, ambito);
    int n = contadores.GetValueOrDefault(nombre) + 1;
    contadores[nombre] = n;
    return n;
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "REG Reloj Singleton\nREG Db Scoped\nGET Reloj\nGET Db\nSCOPE\nGET Db\nGET Db\nSCOPE\nGET Db\nGET Reloj\n",
        expected: "Reloj#1\nERROR: no se puede resolver Scoped Db desde la raiz\nDb#1\nDb#1\nDb#2\nReloj#1\n",
      },
      {
        name: "transient y no registrado",
        input: "REG Validador Transient\nGET Validador\nGET Validador\nGET Cache\n",
        expected: "Validador#1\nValidador#2\nERROR: Cache no registrado\n",
      },
    ],
    hiddenTests: [
      {
        name: "dependencias y ámbitos",
        input: "REG Db Scoped\nREG Repo Scoped Db\nREG Servicio Transient Repo Db\nSCOPE\nGET Servicio\nGET Db\nGET Servicio\nGET Repo\nSCOPE\nGET Repo\nEND\nGET Servicio\n",
        expected: "Servicio#1\nDb#1\nServicio#2\nRepo#1\nRepo#2\nERROR: no se puede resolver Scoped Repo desde la raiz\n",
      },
      {
        name: "dependencia cautiva",
        input: "REG Db Scoped\nREG Cache Singleton Db\nSCOPE\nGET Cache\nGET Db\n",
        expected: "ERROR: no se puede resolver Scoped Db desde la raiz\nDb#1\n",
      },
      {
        name: "transient dentro de singleton",
        input: "REG Log Transient\nREG Cache Singleton Log\nREG Svc Transient Log Cache\nGET Svc\nGET Log\nGET Svc\nGET Cache\n",
        expected: "Svc#1\nLog#3\nSvc#2\nCache#1\n",
      },
      {
        name: "dependencia faltante no crea instancias",
        input: "REG A Transient B\nGET A\nREG B Transient\nGET A\nGET B\n",
        expected: "ERROR: B no registrado\nA#1\nB#2\n",
      },
      {
        name: "cerrar y reabrir ámbito",
        input: "REG S Scoped\nSCOPE\nGET S\nEND\nGET S\nSCOPE\nGET S\n",
        expected: "S#1\nERROR: no se puede resolver Scoped S desde la raiz\nS#2\n",
      },
    ],
  },

  // ── 3) Validación de DTO ──
  {
    id: "aspnet-validacion-de-dto",
    skillId: "aspnet",
    kind: "io",
    language: "csharp",
    title: "Validación de un DTO de registro",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Implementa la validación de un DTO `RegistroUsuario` como lo harían DataAnnotations y FluentValidation antes de devolver un `ValidationProblemDetails`. La primera línea trae `n`; siguen `n` líneas con los campos `nombre|email|edad|contrasena` separados por `|`.",
      },
      {
        type: "p",
        text: "Recorta los espacios (`Trim`) de nombre, email y edad, pero **no** de la contraseña. Valida cada campo en orden y quédate con el **primer** error de cada uno:",
      },
      {
        type: "list",
        items: [
          "**Nombre**: vacío → `es obligatorio`; longitud fuera de 2..50 → `debe tener entre 2 y 50 caracteres`.",
          "**Email**: vacío → `es obligatorio`; si no tiene exactamente un `@`, o el `@` está al principio o al final → `formato invalido`.",
          "**Edad**: no es un entero → `debe ser un entero`; fuera de 18..120 → `debe estar entre 18 y 120`.",
          "**Contrasena**: vacía → `es obligatoria`; menos de 12 caracteres → `minimo 12 caracteres`; sin dígito → `debe incluir un digito`; sin mayúscula → `debe incluir una mayuscula`.",
        ],
      },
      {
        type: "p",
        text: "Imprime `OK` si no hay errores, o `ERRORES ` seguido de los errores con el formato `Campo: mensaje`, separados por `; `. Si la línea no tiene exactamente 4 campos, imprime `ERRORES formato: se esperaban 4 campos`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
Lu|lu@x.io|18|ABCdef123456
Mar|mar@@x.com|121|abcdefghijkl
Salida:
OK
ERRORES Email: formato invalido; Edad: debe estar entre 18 y 120; Contrasena: debe incluir un digito`,
      },
      {
        type: "callout",
        tone: "info",
        text: "La regla de email es, a propósito, la misma que aplica `[EmailAddress]` de .NET: solo exige un `@` que no esté en los extremos. `juan@correo` es válido para el atributo. La única validación real de un email es enviar un mensaje de confirmación.",
      },
    ],
    hints: [
      "Modela el DTO como `record` y escribe un validador que devuelva `List<string>`. Una `switch expression` por campo queda muy legible.",
      "`int.TryParse(s, NumberStyles.Integer, CultureInfo.InvariantCulture, out var edad)` y `c.Any(char.IsDigit)` / `c.Any(char.IsUpper)`.",
    ],
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

int n = int.Parse(Console.ReadLine()!.Trim(), CultureInfo.InvariantCulture);
for (int i = 0; i < n; i++)
{
    var campos = (Console.ReadLine() ?? "").Split('|');
    // tu código aquí
}
`,
    solution: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

int n = int.Parse(Console.ReadLine()!.Trim(), CultureInfo.InvariantCulture);
for (int i = 0; i < n; i++)
{
    var campos = (Console.ReadLine() ?? "").Split('|');
    if (campos.Length != 4)
    {
        Console.WriteLine("ERRORES formato: se esperaban 4 campos");
        continue;
    }

    var dto = new RegistroUsuario(campos[0].Trim(), campos[1].Trim(), campos[2].Trim(), campos[3]);
    var errores = ValidadorRegistro.Validar(dto);
    Console.WriteLine(errores.Count == 0 ? "OK" : "ERRORES " + string.Join("; ", errores));
}

sealed record RegistroUsuario(string Nombre, string Email, string Edad, string Contrasena);

static class ValidadorRegistro
{
    public static List<string> Validar(RegistroUsuario r)
    {
        var errores = new List<string>();
        void Regla(string campo, string? error)
        {
            if (error is not null) errores.Add(campo + ": " + error);
        }

        Regla("Nombre", r.Nombre switch
        {
            "" => "es obligatorio",
            { Length: < 2 or > 50 } => "debe tener entre 2 y 50 caracteres",
            _ => null,
        });

        Regla("Email", r.Email switch
        {
            "" => "es obligatorio",
            var e when e.Count(ch => ch == '@') != 1 || e[0] == '@' || e[^1] == '@' => "formato invalido",
            _ => null,
        });

        string? errorEdad;
        if (!int.TryParse(r.Edad, NumberStyles.Integer, CultureInfo.InvariantCulture, out int edad))
            errorEdad = "debe ser un entero";
        else if (edad < 18 || edad > 120)
            errorEdad = "debe estar entre 18 y 120";
        else
            errorEdad = null;
        Regla("Edad", errorEdad);

        Regla("Contrasena", r.Contrasena switch
        {
            "" => "es obligatoria",
            { Length: < 12 } => "minimo 12 caracteres",
            var c when !c.Any(char.IsDigit) => "debe incluir un digito",
            var c when !c.Any(char.IsUpper) => "debe incluir una mayuscula",
            _ => null,
        });

        return errores;
    }
}
`,
    tests: [
      {
        name: "tres registros",
        input: "3\nAna Pérez|ana@correo.com|30|Secreta12345X\nJ|juan@correo|17|corta\n|sin-arroba|abc|sinmayusculas123\n",
        expected:
          "OK\nERRORES Nombre: debe tener entre 2 y 50 caracteres; Edad: debe estar entre 18 y 120; Contrasena: minimo 12 caracteres\nERRORES Nombre: es obligatorio; Email: formato invalido; Edad: debe ser un entero; Contrasena: debe incluir una mayuscula\n",
      },
      {
        name: "límites exactos",
        input: "2\nLu|lu@x.io|18|ABCdef123456\nMar|mar@@x.com|121|abcdefghijkl\n",
        expected: "OK\nERRORES Email: formato invalido; Edad: debe estar entre 18 y 120; Contrasena: debe incluir un digito\n",
      },
    ],
    hiddenTests: [
      { name: "cantidad de campos", input: "1\nAna|ana@x.com|30\n", expected: "ERRORES formato: se esperaban 4 campos\n" },
      {
        name: "arroba en los extremos y espacios",
        input: "3\nAna|@x.com|30|Password1234\nAna|ana@|30|Password1234\nAna|  ana@x.com  |120|Password1234\n",
        expected: "ERRORES Email: formato invalido\nERRORES Email: formato invalido\nOK\n",
      },
      {
        name: "unicode y nombre solo con espacios",
        input: "2\n   Ñu   |n@u.pe|45|ÑandúSeguro99\n   |n@u.pe|45|ÑandúSeguro99\n",
        expected: "OK\nERRORES Nombre: es obligatorio\n",
      },
      {
        name: "todo inválido",
        input: `1\n${"a".repeat(51)}||-5|\n`,
        expected: "ERRORES Nombre: debe tener entre 2 y 50 caracteres; Email: es obligatorio; Edad: debe estar entre 18 y 120; Contrasena: es obligatoria\n",
      },
      {
        name: "nombre de 50 y contraseña sin dígitos",
        input: `1\n${"b".repeat(50)}|b@b|120|SoloLetrasMayus\n`,
        expected: "ERRORES Contrasena: debe incluir un digito\n",
      },
    ],
  },

  // ── 4) Coincidencia de rutas ──
  {
    id: "aspnet-coincidencia-de-rutas",
    skillId: "aspnet",
    kind: "io",
    language: "csharp",
    title: "Routing: plantillas, restricciones y precedencia",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "Implementa un router simplificado que imite el endpoint routing de ASP.NET Core. La primera línea trae `R`; siguen `R` rutas con el formato `METODO plantilla`. Después, cada línea restante es una petición `METODO ruta`.",
      },
      {
        type: "list",
        items: [
          "Los segmentos de una plantilla pueden ser: literal (`productos`), parámetro (`{slug}`), parámetro entero (`{id:int}`, acepta lo que acepta `int.TryParse` con cultura invariante) o parámetro opcional (`{pagina?}`, solo como último segmento).",
          "Los literales se comparan **sin distinguir mayúsculas**; los valores de los parámetros se conservan tal cual.",
          "En la ruta de la petición se ignora la query string (desde `?`) y los segmentos vacíos (`/api/productos/` equivale a `/api/productos`).",
          "**Precedencia**: cada segmento tiene un rango (literal 1, entero 2, parámetro 3, opcional 4). Entre las rutas que coinciden con el método, gana la de secuencia de rangos lexicográficamente menor; si una secuencia es prefijo de la otra, gana la más corta; si empatan, la declarada primero.",
        ],
      },
      {
        type: "p",
        text: "Para cada petición imprime `200 plantilla` seguido de los parámetros capturados como `nombre=valor` en el orden de la plantilla (un opcional ausente no se imprime). Si ninguna ruta coincide con la ruta, imprime `404`. Si alguna coincide con la ruta pero ninguna con el método, imprime `405`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
GET /api/productos/{id:int}
GET /api/productos/destacados
GET /api/productos/{slug}
GET /api/productos/42
GET /api/productos/destacados
GET /api/productos/teclado
POST /api/productos/42
Salida:
200 /api/productos/{id:int} id=42
200 /api/productos/destacados
200 /api/productos/{slug} slug=teclado
405`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Así funciona el routing real: el orden de registro no decide (salvo empate total); decide la especificidad. Por eso `/productos/destacados` gana a `/productos/{slug}` aunque se registre después.",
      },
    ],
    hints: [
      "Modela cada segmento como `record Segmento(TipoSegmento Tipo, string Texto)` con un `enum` cuyos valores sean el rango.",
      "`OrderBy` de LINQ es estable: si ordenas las coincidencias con un `Comparer<Ruta>` de precedencia, los empates conservan el orden de declaración.",
    ],
    starterCode: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

int r = int.Parse(Console.ReadLine()!.Trim(), CultureInfo.InvariantCulture);
var rutas = new List<(string Metodo, string Plantilla)>();
for (int i = 0; i < r; i++)
{
    var p = Console.ReadLine()!.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    rutas.Add((p[0], p[1]));
}

string? linea;
while ((linea = Console.ReadLine()) is not null)
{
    // tu código aquí
}
`,
    solution: `using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

int r = int.Parse(Console.ReadLine()!.Trim(), CultureInfo.InvariantCulture);
var rutas = new List<Ruta>();
for (int i = 0; i < r; i++)
{
    var p = Console.ReadLine()!.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    rutas.Add(Ruta.Parsear(p[0], p[1]));
}

var precedencia = Comparer<Ruta>.Create(Ruta.CompararPrecedencia);

string? linea;
while ((linea = Console.ReadLine()) is not null)
{
    var p = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (p.Length < 2) continue;

    string metodo = p[0];
    string camino = p[1];
    int q = camino.IndexOf('?');
    if (q >= 0) camino = camino[..q];
    string[] segmentos = camino.Split('/', StringSplitOptions.RemoveEmptyEntries);

    var coincidencias = rutas
        .Select(rt => (Ruta: rt, Valores: rt.Coincidir(segmentos)))
        .Where(x => x.Valores is not null)
        .ToList();

    if (coincidencias.Count == 0)
    {
        Console.WriteLine("404");
        continue;
    }

    var candidatas = coincidencias
        .Where(x => string.Equals(x.Ruta.Metodo, metodo, StringComparison.Ordinal))
        .OrderBy(x => x.Ruta, precedencia)
        .ToList();

    if (candidatas.Count == 0)
    {
        Console.WriteLine("405");
        continue;
    }

    var (mejor, valores) = candidatas[0];
    var salida = new List<string> { "200", mejor.Plantilla };
    salida.AddRange(valores!.Select(v => v.Nombre + "=" + v.Valor));
    Console.WriteLine(string.Join(" ", salida));
}

enum TipoSegmento { Literal = 1, Entero = 2, Parametro = 3, Opcional = 4 }

sealed record Segmento(TipoSegmento Tipo, string Texto);

sealed class Ruta
{
    public required string Metodo { get; init; }
    public required string Plantilla { get; init; }
    public required Segmento[] Segmentos { get; init; }

    public static Ruta Parsear(string metodo, string plantilla)
    {
        var segs = plantilla.Split('/', StringSplitOptions.RemoveEmptyEntries)
            .Select(ParsearSegmento)
            .ToArray();
        return new Ruta { Metodo = metodo, Plantilla = plantilla, Segmentos = segs };
    }

    private static Segmento ParsearSegmento(string s)
    {
        if (!(s.StartsWith('{') && s.EndsWith('}')))
            return new Segmento(TipoSegmento.Literal, s);
        string interior = s[1..^1];
        if (interior.EndsWith('?'))
            return new Segmento(TipoSegmento.Opcional, interior[..^1]);
        int dosPuntos = interior.IndexOf(':');
        if (dosPuntos >= 0 && interior[(dosPuntos + 1)..] == "int")
            return new Segmento(TipoSegmento.Entero, interior[..dosPuntos]);
        return new Segmento(TipoSegmento.Parametro, interior);
    }

    public List<(string Nombre, string Valor)>? Coincidir(string[] segs)
    {
        if (segs.Length > Segmentos.Length) return null;
        var valores = new List<(string Nombre, string Valor)>();
        for (int i = 0; i < Segmentos.Length; i++)
        {
            var s = Segmentos[i];
            if (i >= segs.Length)
            {
                if (s.Tipo == TipoSegmento.Opcional) continue;
                return null;
            }
            string v = segs[i];
            switch (s.Tipo)
            {
                case TipoSegmento.Literal:
                    if (!string.Equals(s.Texto, v, StringComparison.OrdinalIgnoreCase)) return null;
                    break;
                case TipoSegmento.Entero:
                    if (!int.TryParse(v, NumberStyles.Integer, CultureInfo.InvariantCulture, out _)) return null;
                    valores.Add((s.Texto, v));
                    break;
                default:
                    valores.Add((s.Texto, v));
                    break;
            }
        }
        return valores;
    }

    public static int CompararPrecedencia(Ruta? a, Ruta? b)
    {
        var sa = a!.Segmentos;
        var sb = b!.Segmentos;
        int n = Math.Min(sa.Length, sb.Length);
        for (int i = 0; i < n; i++)
        {
            int c = ((int)sa[i].Tipo).CompareTo((int)sb[i].Tipo);
            if (c != 0) return c;
        }
        return sa.Length.CompareTo(sb.Length);
    }
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "3\nGET /api/productos/{id:int}\nGET /api/productos/destacados\nGET /api/productos/{slug}\nGET /api/productos/42\nGET /api/productos/destacados\nGET /api/productos/teclado\nPOST /api/productos/42\n",
        expected: "200 /api/productos/{id:int} id=42\n200 /api/productos/destacados\n200 /api/productos/{slug} slug=teclado\n405\n",
      },
      {
        name: "404, opcional y query string",
        input: "2\nGET /api/productos\nGET /api/categorias/{nombre}/productos/{pagina?}\nGET /api/usuarios\nGET /api/categorias/audio/productos\nGET /api/categorias/audio/productos/3?orden=precio\nGET /api/productos/\n",
        expected: "404\n200 /api/categorias/{nombre}/productos/{pagina?} nombre=audio\n200 /api/categorias/{nombre}/productos/{pagina?} nombre=audio pagina=3\n200 /api/productos\n",
      },
    ],
    hiddenTests: [
      {
        name: "literales sin distinguir mayúsculas",
        input: "2\nGET /api/productos/{slug}\nGET /api/productos/destacados\nGET /API/Productos/Destacados\nGET /api/productos/Teclado-RGB\n",
        expected: "200 /api/productos/destacados\n200 /api/productos/{slug} slug=Teclado-RGB\n",
      },
      {
        name: "405 por restricción int",
        input: "2\nGET /api/productos/{slug}\nDELETE /api/productos/{id:int}\nDELETE /api/productos/abc\nDELETE /api/productos/-7\nPUT /api/productos/5\n",
        expected: "405\n200 /api/productos/{id:int} id=-7\n405\n",
      },
      {
        name: "número fuera de rango de int",
        input: "2\nGET /p/{id:int}\nGET /p/{codigo}\nGET /p/99999999999\nGET /p/2147483647\n",
        expected: "200 /p/{codigo} codigo=99999999999\n200 /p/{id:int} id=2147483647\n",
      },
      {
        name: "prefijo más corto y empate por declaración",
        input: "4\nGET /a/{x?}\nGET /a\nGET /x/{a}\nGET /x/{b}\nGET /a\nGET /a/b\nGET /x/1\nGET /a/b/c\n",
        expected: "200 /a\n200 /a/{x?} x=b\n200 /x/{a} a=1\n404\n",
      },
      {
        name: "raíz sin ruta y métodos distintos",
        input: "2\nGET /salud\nPOST /salud\nGET /\nPOST /salud\nPATCH /salud\n",
        expected: "404\n200 /salud\n405\n",
      },
    ],
  },

  // ── 5) appsettings de producción ──
  {
    id: "aspnet-appsettings-produccion",
    skillId: "aspnet",
    kind: "config",
    language: "json",
    title: "Un appsettings.Production.json seguro",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "El archivo de configuración que ves fue copiado de desarrollo y llegó así a producción. Reescríbelo como `appsettings.Production.json` para la API `api.mitienda.com` cumpliendo estas reglas:",
      },
      {
        type: "list",
        items: [
          "`Logging:LogLevel:Default` en `Information` o superior (nunca `Debug` ni `Trace`) y `Logging:LogLevel:Microsoft.AspNetCore` en `Warning` o superior.",
          "`AllowedHosts` limitado a `api.mitienda.com` (sin `*`).",
          "`ConnectionStrings:Principal` presente pero **sin contraseña**: la contraseña llega por la variable de entorno `ConnectionStrings__Principal` o un vault.",
          "Sección `Jwt` con `Authority` en HTTPS y `Audience` no vacío, y **sin** claves secretas (`Key`, `Secret`, `SigningKey`).",
          "`Cors:OrigenesPermitidos` como lista de orígenes `https://` explícitos, sin `*`, que incluya `https://app.mitienda.com`.",
          "`DetailedErrors` ausente o en `false`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Todo lo que está en un `appsettings*.json` termina en el repositorio y en la imagen del contenedor. Los secretos se inyectan en tiempo de ejecución, nunca se versionan.",
      },
    ],
    hints: [
      "Las claves jerárquicas de .NET son objetos JSON anidados: `Logging:LogLevel:Default` es `{ \"Logging\": { \"LogLevel\": { \"Default\": ... } } }`.",
      "Una cadena de conexión de PostgreSQL sin secreto se ve así: `Host=db.interno;Database=tienda;Username=app_tienda`.",
    ],
    starterCode: `{
  "Logging": {
    "LogLevel": {
      "Default": "Debug",
      "Microsoft.AspNetCore": "Information"
    }
  },
  "AllowedHosts": "*",
  "DetailedErrors": true,
  "ConnectionStrings": {
    "Principal": "Host=localhost;Database=tienda;Username=postgres;Password=postgres"
  },
  "Jwt": {
    "Authority": "http://localhost:5001",
    "Audience": "api-tienda",
    "Key": "mi-clave-super-secreta-de-desarrollo"
  },
  "Cors": {
    "OrigenesPermitidos": ["*"]
  }
}
`,
    solution: `{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning",
      "Microsoft.EntityFrameworkCore": "Warning"
    }
  },
  "AllowedHosts": "api.mitienda.com",
  "DetailedErrors": false,
  "ConnectionStrings": {
    "Principal": "Host=db.interno;Database=tienda;Username=app_tienda;SSL Mode=Require"
  },
  "Jwt": {
    "Authority": "https://login.mitienda.com/",
    "Audience": "api-tienda"
  },
  "Cors": {
    "OrigenesPermitidos": ["https://app.mitienda.com", "https://admin.mitienda.com"]
  }
}
`,
    checks: [
      {
        name: "niveles de log de producción",
        test: (ctx) => {
          const ll = secCI(secCI(root(ctx), "Logging"), "LogLevel");
          if (!ll) return "Falta la sección Logging > LogLevel (o el JSON no es válido)";
          const def = getCI(ll, "Default");
          if (typeof def !== "string" || !NIVELES_OK.includes(def.toLowerCase()))
            return "Logging:LogLevel:Default debe ser Information, Warning, Error o Critical (nunca Debug ni Trace)";
          const fw = getCI(ll, "Microsoft.AspNetCore");
          if (typeof fw !== "string" || !NIVELES_FRAMEWORK.includes(fw.toLowerCase()))
            return "Logging:LogLevel:Microsoft.AspNetCore debe ser Warning o superior";
          return true;
        },
      },
      {
        name: "AllowedHosts sin comodín",
        test: (ctx) => {
          const h = getCI(root(ctx), "AllowedHosts");
          if (typeof h !== "string" || !h.trim()) return "Define AllowedHosts como texto con el dominio de la API";
          if (h.includes("*")) return "AllowedHosts no debe contener *: limita los hosts a api.mitienda.com";
          return h.split(";").map((s) => s.trim().toLowerCase()).includes("api.mitienda.com") || "AllowedHosts debe incluir api.mitienda.com";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "cadena de conexión sin contraseña",
        test: (ctx) => {
          const cs = getCI(secCI(root(ctx), "ConnectionStrings"), "Principal");
          if (typeof cs !== "string" || !cs.trim()) return "Define ConnectionStrings:Principal (sin la contraseña)";
          return /(password|pwd)\s*=/i.test(cs) ? "Quita Password/Pwd de la cadena de conexión: inyéctala por variable de entorno o vault" : true;
        },
      },
      {
        name: "Jwt con Authority HTTPS y sin secretos",
        test: (ctx) => {
          const jwt = secCI(root(ctx), "Jwt");
          if (!jwt) return "Falta la sección Jwt";
          const auth = getCI(jwt, "Authority");
          if (typeof auth !== "string" || !/^https:\/\//i.test(auth)) return "Jwt:Authority debe ser una URL https://";
          const aud = getCI(jwt, "Audience");
          if (typeof aud !== "string" || !aud.trim()) return "Jwt:Audience no puede estar vacío";
          const secreta = Object.keys(jwt).find((k) => /^(key|secret|signingkey|clave)$/i.test(k));
          return secreta ? `Elimina Jwt:${secreta}: las claves de firma no van en appsettings` : true;
        },
      },
      {
        name: "CORS con orígenes explícitos",
        test: (ctx) => {
          const o = getCI(secCI(root(ctx), "Cors"), "OrigenesPermitidos");
          if (!Array.isArray(o) || o.length === 0) return "Cors:OrigenesPermitidos debe ser una lista no vacía";
          if (o.some((x) => typeof x !== "string" || x.includes("*"))) return "No uses * en Cors:OrigenesPermitidos: lista los orígenes exactos";
          if (o.some((x) => !/^https:\/\/[^/]+$/i.test(x as string))) return "Cada origen debe ser https://dominio, sin ruta ni barra final";
          return o.includes("https://app.mitienda.com") || "Incluye https://app.mitienda.com entre los orígenes permitidos";
        },
      },
      {
        name: "sin errores detallados",
        test: (ctx) => {
          const r = root(ctx);
          if (!r) return "El archivo debe ser un objeto JSON válido";
          const d = getCI(r, "DetailedErrors");
          return d === undefined || d === false || "DetailedErrors debe estar ausente o en false en producción";
        },
      },
    ],
  },
];

export default exercises;
