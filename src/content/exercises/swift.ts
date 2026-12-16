import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) Optionals con Int(_:) ──
  {
    id: "swift-tokens-validos",
    skillId: "swift",
    kind: "io",
    language: "swift",
    title: "Tokens válidos con optionals",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "Lee **todas las líneas** de la entrada hasta el final. Cada línea contiene tokens separados por uno o más espacios. Un token es válido si `Int(token)` produce un entero; en ese caso súmalo. Si no, cuéntalo como inválido (decimales, letras, hexadecimal o números que no caben en `Int`).",
      },
      {
        type: "p",
        text: "Imprime una línea con el formato `validos=V suma=S invalidos=I`. Puedes asumir que la suma de los tokens válidos cabe en un `Int` de 64 bits.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
10 20 abc
5
Salida:
validos=3 suma=35 invalidos=1`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "`while let linea = readLine() { ... }` recorre la entrada hasta EOF, y `linea.split(separator: \" \")` omite los huecos entre espacios repetidos.",
      },
    ],
    hints: [
      "`Int` acepta directamente un `Substring`: `if let n = Int(token) { ... }`.",
      "No necesitas `Foundation` para este ejercicio.",
    ],
    starterCode: `var validos = 0
var suma = 0
var invalidos = 0

while let linea = readLine() {
    // tu código aquí
}

print("validos=\\(validos) suma=\\(suma) invalidos=\\(invalidos)")
`,
    solution: `var validos = 0
var suma = 0
var invalidos = 0

while let linea = readLine() {
    for token in linea.split(separator: " ") {
        if let n = Int(token) {
            validos += 1
            suma += n
        } else {
            invalidos += 1
        }
    }
}

print("validos=\\(validos) suma=\\(suma) invalidos=\\(invalidos)")
`,
    tests: [
      { name: "ejemplo", input: "10 20 abc\n5\n", expected: "validos=3 suma=35 invalidos=1\n" },
      { name: "negativos", input: "-3 3 7\n", expected: "validos=3 suma=7 invalidos=0\n" },
    ],
    hiddenTests: [
      { name: "entrada vacía", input: "", expected: "validos=0 suma=0 invalidos=0\n" },
      { name: "formatos no enteros", input: "3.5 1e3 0x10 8\n", expected: "validos=1 suma=8 invalidos=3\n" },
      { name: "espacios y líneas vacías", input: "  4   5  \n\n6\n", expected: "validos=3 suma=15 invalidos=0\n" },
      {
        name: "límite de Int",
        input: "9223372036854775807 9223372036854775808\n",
        expected: "validos=1 suma=9223372036854775807 invalidos=1\n",
      },
    ],
  },

  // ── 2) Strings y Character: palíndromos unicode ──
  {
    id: "swift-palindromos-unicode",
    skillId: "swift",
    kind: "io",
    language: "swift",
    title: "Palíndromos con caracteres Unicode",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Para cada línea de la entrada, imprime `si` si es un palíndromo y `no` si no lo es. Considera solo los caracteres que son letras o números (`Character.isLetter` o `Character.isNumber`) e ignora mayúsculas y minúsculas. Las letras con tilde se consideran **distintas** de las letras sin tilde (`é` no es `e`). Una línea sin letras ni números es un palíndromo.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
Anita lava la tina
hola
Salida:
si
no`,
      },
      {
        type: "callout",
        tone: "info",
        text: "En Swift un `Character` es un grafema completo, así que los emojis y las letras acentuadas se comparan correctamente sin trabajar con bytes.",
      },
    ],
    hints: [
      "`linea.filter { $0.isLetter || $0.isNumber }` devuelve un `String`.",
      "Compara el texto limpio con `String(limpio.reversed())`.",
    ],
    starterCode: `func esPalindromo(_ s: String) -> Bool {
    // tu código aquí
    return false
}

while let linea = readLine() {
    print(esPalindromo(linea) ? "si" : "no")
}
`,
    solution: `func esPalindromo(_ s: String) -> Bool {
    let limpio = s.filter { $0.isLetter || $0.isNumber }.lowercased()
    return limpio == String(limpio.reversed())
}

while let linea = readLine() {
    print(esPalindromo(linea) ? "si" : "no")
}
`,
    tests: [
      { name: "ejemplo", input: "Anita lava la tina\nhola\n", expected: "si\nno\n" },
      { name: "puntuación y números", input: "A man, a plan, a canal: Panama\n12321\n", expected: "si\nsi\n" },
    ],
    hiddenTests: [
      { name: "sin letras y línea vacía", input: "!!!\n\n", expected: "si\nsi\n" },
      { name: "tildes", input: "Ésé\nSé es\n", expected: "si\nno\n" },
      { name: "emojis ignorados", input: "🙂 ama 🙂\nab🙂ba\n", expected: "si\nsi\n" },
      { name: "eñes y mayúsculas", input: "ÑaÑ\nab\n", expected: "si\nno\n" },
    ],
  },

  // ── 3) Enums con valores asociados + struct mutating ──
  {
    id: "swift-inventario-con-enums",
    skillId: "swift",
    kind: "io",
    language: "swift",
    title: "Inventario con enums y structs",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Procesa comandos de inventario, uno por línea, hasta el final de la entrada. Ignora las líneas vacías. Los comandos válidos son:",
      },
      {
        type: "list",
        items: [
          "`add <item> <cantidad>`: suma unidades al item. La cantidad debe ser un entero mayor que 0.",
          "`remove <item> <cantidad>`: resta unidades. Si no hay stock suficiente imprime `error: stock insuficiente de <item>` y no cambia nada.",
          "`query <item>`: imprime `<item>: <stock>` (0 si no existe).",
        ],
      },
      {
        type: "p",
        text: "Cualquier otra línea (comando desconocido, número de partes incorrecto o cantidad inválida) imprime `error: comando invalido`. Al terminar, imprime `total: N` con la suma de todas las unidades en stock.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
add manzana 5
add pera 2
remove manzana 3
query manzana
Salida:
manzana: 2
total: 4`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Modela los comandos con `enum Comando { case agregar(String, Int) ... }` y un `init?(linea:)` fallible; guarda el stock en un `struct Inventario` con métodos `mutating`.",
      },
    ],
    hints: [
      "`linea.split(separator: \" \").map(String.init)` te da las partes como `[String]`.",
      "`stock[item, default: 0] += cantidad` evita comprobar si la clave existe.",
    ],
    starterCode: `enum Comando {
    case agregar(String, Int)
    case quitar(String, Int)
    case consultar(String)
}

struct Inventario {
    private var stock: [String: Int] = [:]
    var total: Int { stock.values.reduce(0, +) }
}

var inventario = Inventario()
while let linea = readLine() {
    // tu código aquí
}
print("total: \\(inventario.total)")
`,
    solution: `enum Comando {
    case agregar(String, Int)
    case quitar(String, Int)
    case consultar(String)

    init?(linea: String) {
        let partes = linea.split(separator: " ").map(String.init)
        let nombre = partes.first ?? ""
        switch (nombre, partes.count) {
        case ("add", 3):
            guard let cantidad = Int(partes[2]), cantidad > 0 else { return nil }
            self = .agregar(partes[1], cantidad)
        case ("remove", 3):
            guard let cantidad = Int(partes[2]), cantidad > 0 else { return nil }
            self = .quitar(partes[1], cantidad)
        case ("query", 2):
            self = .consultar(partes[1])
        default:
            return nil
        }
    }
}

struct Inventario {
    private var stock: [String: Int] = [:]

    var total: Int { stock.values.reduce(0, +) }

    mutating func aplicar(_ comando: Comando) -> String? {
        switch comando {
        case let .agregar(item, cantidad):
            stock[item, default: 0] += cantidad
            return nil
        case let .quitar(item, cantidad):
            let actual = stock[item, default: 0]
            guard actual >= cantidad else { return "error: stock insuficiente de \\(item)" }
            let restante = actual - cantidad
            stock[item] = restante == 0 ? nil : restante
            return nil
        case let .consultar(item):
            return "\\(item): \\(stock[item, default: 0])"
        }
    }
}

var inventario = Inventario()
while let linea = readLine() {
    if linea.split(separator: " ").isEmpty { continue }
    guard let comando = Comando(linea: linea) else {
        print("error: comando invalido")
        continue
    }
    if let salida = inventario.aplicar(comando) {
        print(salida)
    }
}
print("total: \\(inventario.total)")
`,
    tests: [
      {
        name: "ejemplo",
        input: "add manzana 5\nadd pera 2\nremove manzana 3\nquery manzana\n",
        expected: "manzana: 2\ntotal: 4\n",
      },
      {
        name: "stock insuficiente y comando desconocido",
        input: "add tornillo 1\nremove tornillo 2\nquery tornillo\nvender tornillo 1\n",
        expected: "error: stock insuficiente de tornillo\ntornillo: 1\nerror: comando invalido\ntotal: 1\n",
      },
    ],
    hiddenTests: [
      { name: "entrada vacía", input: "", expected: "total: 0\n" },
      { name: "consulta inexistente", input: "query nada\n", expected: "nada: 0\ntotal: 0\n" },
      {
        name: "cantidades inválidas",
        input: "add a 0\nadd a -2\nadd a x\nadd a\nadd a 3\n",
        expected: "error: comando invalido\nerror: comando invalido\nerror: comando invalido\nerror: comando invalido\ntotal: 3\n",
      },
      {
        name: "retiro exacto y luego vacío",
        input: "add b 2\nremove b 2\nremove b 1\nquery b\n",
        expected: "error: stock insuficiente de b\nb: 0\ntotal: 0\n",
      },
      {
        name: "unicode y líneas vacías",
        input: "add café 2\n\nadd café 3\nquery café\n",
        expected: "café: 5\ntotal: 5\n",
      },
    ],
  },

  // ── 4) Diccionarios: agrupar anagramas ──
  {
    id: "swift-agrupar-anagramas",
    skillId: "swift",
    kind: "io",
    language: "swift",
    title: "Agrupar anagramas con diccionarios",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "La entrada es una línea con palabras separadas por espacios. Conviértelas a minúsculas y agrupa las que son **anagramas** entre sí (mismas letras en distinto orden). Imprime un grupo por línea con sus palabras separadas por un espacio.",
      },
      {
        type: "list",
        items: [
          "Dentro de cada grupo, ordena las palabras alfabéticamente (se conservan las repetidas).",
          "Ordena los grupos por su primera palabra.",
          "Si no hay palabras, imprime `sin palabras`.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
eat tea tan ate nat bat
Salida:
ate eat tea
bat
nat tan`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Dos palabras son anagramas si al ordenar sus caracteres obtienes el mismo texto: `String(palabra.sorted())` es una buena clave de diccionario.",
      },
    ],
    hints: [
      "`grupos[clave, default: []].append(palabra)` agrupa sin comprobar si la clave existe.",
      "Los diccionarios no tienen orden: ordena los grupos antes de imprimir.",
    ],
    starterCode: `let palabras = (readLine() ?? "").split(separator: " ").map { String($0).lowercased() }
var grupos: [String: [String]] = [:]
// tu código aquí
print("sin palabras")
`,
    solution: `let palabras = (readLine() ?? "").split(separator: " ").map { String($0).lowercased() }

if palabras.isEmpty {
    print("sin palabras")
} else {
    var grupos: [String: [String]] = [:]
    for palabra in palabras {
        grupos[String(palabra.sorted()), default: []].append(palabra)
    }
    let ordenados = grupos.values
        .map { $0.sorted() }
        .sorted { $0[0] < $1[0] }
    for grupo in ordenados {
        print(grupo.joined(separator: " "))
    }
}
`,
    tests: [
      { name: "ejemplo", input: "eat tea tan ate nat bat\n", expected: "ate eat tea\nbat\nnat tan\n" },
      { name: "dos grupos", input: "listen silent enlist google\n", expected: "enlist listen silent\ngoogle\n" },
    ],
    hiddenTests: [
      { name: "línea vacía", input: "\n", expected: "sin palabras\n" },
      { name: "sin entrada", input: "", expected: "sin palabras\n" },
      { name: "repetidas", input: "abc cba abc\n", expected: "abc abc cba\n" },
      { name: "mayúsculas", input: "Rata tara ARTA\n", expected: "arta rata tara\n" },
      { name: "todas distintas y espacios", input: "  z   y x  \n", expected: "x\ny\nz\n" },
    ],
  },

  // ── 5) Grafos: orden topológico ──
  {
    id: "swift-orden-de-tareas-topologico",
    skillId: "swift",
    kind: "io",
    language: "swift",
    title: "Orden de tareas con dependencias",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Un sistema de builds debe ejecutar tareas respetando sus dependencias. La primera línea trae `m`, el número de dependencias. Siguen `m` líneas `a b`, que significan que la tarea `a` debe ejecutarse **antes** que `b`. Las tareas son todas las que aparecen en alguna dependencia.",
      },
      {
        type: "p",
        text: "Imprime en una sola línea, separadas por espacios, un orden válido de ejecución. Cuando varias tareas estén disponibles a la vez, elige primero la menor alfabéticamente (orden de `String`). Si las dependencias forman un ciclo, imprime `ciclo`. Si no hay tareas, imprime `sin tareas`. Puede haber dependencias repetidas.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
cocinar servir
comprar cocinar
lavar servir
Salida:
comprar cocinar lavar servir`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Usa el algoritmo de Kahn: cuenta el grado de entrada de cada tarea, empieza por las de grado 0 y, al ejecutar una, reduce el grado de sus sucesoras. Si al final no ejecutaste todas, hay un ciclo.",
      },
    ],
    hints: [
      "Registra cada tarea en el diccionario de grados aunque no tenga dependencias de entrada: `grado[a, default: 0] += 0`.",
      "Ordenar la lista de disponibles en cada paso es suficiente para este tamaño de entrada.",
    ],
    starterCode: `let m = Int(readLine() ?? "") ?? 0
var sucesores: [String: [String]] = [:]
var grado: [String: Int] = [:]

for _ in 0..<m {
    guard let linea = readLine() else { break }
    // tu código aquí
}

print("sin tareas")
`,
    solution: `let m = Int(readLine() ?? "") ?? 0
var sucesores: [String: [String]] = [:]
var grado: [String: Int] = [:]

for _ in 0..<m {
    guard let linea = readLine() else { break }
    let partes = linea.split(separator: " ").map(String.init)
    guard partes.count == 2 else { continue }
    let (a, b) = (partes[0], partes[1])
    sucesores[a, default: []].append(b)
    grado[a, default: 0] += 0
    grado[b, default: 0] += 1
}

if grado.isEmpty {
    print("sin tareas")
} else {
    var disponibles = grado.filter { $0.value == 0 }.map { $0.key }
    var orden: [String] = []
    while !disponibles.isEmpty {
        disponibles.sort()
        let actual = disponibles.removeFirst()
        orden.append(actual)
        for siguiente in sucesores[actual, default: []] {
            grado[siguiente, default: 0] -= 1
            if grado[siguiente] == 0 {
                disponibles.append(siguiente)
            }
        }
    }
    print(orden.count == grado.count ? orden.joined(separator: " ") : "ciclo")
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "3\ncocinar servir\ncomprar cocinar\nlavar servir\n",
        expected: "comprar cocinar lavar servir\n",
      },
      { name: "ciclo simple", input: "2\na b\nb a\n", expected: "ciclo\n" },
    ],
    hiddenTests: [
      { name: "sin dependencias", input: "0\n", expected: "sin tareas\n" },
      { name: "desempate alfabético", input: "2\nz m\na m\n", expected: "a z m\n" },
      { name: "autodependencia", input: "2\nx y\ny y\n", expected: "ciclo\n" },
      { name: "dependencias repetidas", input: "3\na b\na b\nb c\n", expected: "a b c\n" },
      { name: "cadena en desorden", input: "4\nd e\nc d\nb c\na b\n", expected: "a b c d e\n" },
    ],
  },
];

export default exercises;
