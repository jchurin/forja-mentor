import type { Track } from "../types";

const track: Track = {
  slug: "swift",
  title: "Swift 6 de cero a producción",
  description:
    "Aprende Swift 6 a fondo: optionals, tipos de valor, protocolos y genéricos, ARC, concurrencia segura con actors y Sendable, SwiftUI, paquetes y testing.",
  kind: "tecnologia",
  icon: "🐦",
  skillIds: ["swift"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "swift-introduccion-y-herramientas",
      title: "Swift 6: modelo mental, herramientas y sintaxis base",
      summary:
        "Qué es Swift 6, dónde se usa, cómo trabajar con Xcode, swiftc y SwiftPM, y la sintaxis esencial: let, var, tipos, interpolación y control de flujo.",
      skillId: "swift",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Swift es el lenguaje de Apple para iOS, macOS, watchOS, tvOS y visionOS, pero también es de código abierto y corre en Linux y Windows, donde se usa para servidores (Vapor, Hummingbird) y herramientas de línea de comandos. Fue diseñado con tres metas: **seguridad** (sin punteros nulos ni desbordamientos silenciosos), **velocidad** (compila a código nativo con LLVM) y **expresividad**.",
        },
        { type: "h2", text: "Qué trae Swift 6" },
        {
          type: "p",
          text: "Swift 6 introdujo el **modo de lenguaje Swift 6**, cuyo cambio estrella es la seguridad completa frente a *data races*: el compilador comprueba en tiempo de compilación que no compartes estado mutable entre hilos de forma insegura. También trajo *typed throws*, el framework **Swift Testing** y mejoras de interoperabilidad con C++. Las versiones 6.x posteriores hicieron la concurrencia más accesible, por ejemplo permitiendo que un módulo aísle todo su código en el `MainActor` por defecto. Puedes adoptar el modo Swift 6 módulo a módulo.",
        },
        { type: "h2", text: "Herramientas" },
        {
          type: "list",
          items: [
            "**Xcode**: el IDE de Apple, imprescindible para apps; incluye simuladores, Instruments y previsualizaciones de SwiftUI.",
            "**Swift Package Manager** (`swift package init`, `swift build`, `swift test`): gestor de dependencias y sistema de construcción oficial, integrado en Xcode.",
            "**swiftc** y el REPL (`swift repl`): para compilar archivos sueltos y experimentar.",
            "En Linux y en VS Code, la extensión oficial de Swift con SourceKit-LSP ofrece autocompletado y depuración.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `mkdir saludo && cd saludo
swift package init --type executable
swift run          # compila y ejecuta Sources/saludo/main.swift
swift build -c release`,
        },
        { type: "h2", text: "let, var y tipos" },
        {
          type: "p",
          text: "`let` declara una constante y `var` una variable. La convención, que el compilador refuerza con avisos, es **usar `let` siempre que no necesites mutar**. A diferencia de Kotlin, en Swift `let` aplicado a un `struct` sí lo hace completamente inmutable, porque los structs son tipos de valor. El tipo se infiere, pero puedes anotarlo con dos puntos. No hay conversiones numéricas implícitas: `Double(entero)` es obligatorio, y las operaciones aritméticas que desbordan **detienen el programa** en lugar de dar un resultado incorrecto (usa `&+` si quieres aritmética con desborde envolvente).",
        },
        {
          type: "code",
          lang: "swift",
          code: `let nombre = "Valentina"            // String inferido
var puntos: Int = 0
puntos += 10

let precio = 19.99
let cantidad = 3
let total = precio * Double(cantidad)  // conversión explícita

print("Hola, \\(nombre). Puntos: \\(puntos). Total: \\(total)")

let nivel = puntos > 5 ? "alto" : "bajo"

switch puntos {
case 0:
    print("sin puntos")
case 1..<10:
    print("principiante")
case let p where p >= 100:
    print("experto con \\(p)")
default:
    print("intermedio")
}

for i in 1...3 { print(i) }      // rango cerrado: 1, 2, 3
for i in 0..<3 { print(i) }      // semiabierto: 0, 1, 2`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "El `switch` de Swift debe ser exhaustivo y **no cae** al siguiente caso: no necesitas `break`. Si de verdad quieres continuar, existe `fallthrough`, pero rara vez es buena idea.",
        },
        { type: "h2", text: "Funciones" },
        {
          type: "p",
          text: "Las funciones en Swift tienen **etiquetas de argumento**, que hacen que las llamadas se lean como frases: `mover(desde: a, hasta: b)`. Puedes separar la etiqueta externa del nombre interno (`func saludar(a persona: String)`) o suprimirla con `_`. Los parámetros pueden tener valores por defecto, y una función que debe modificar un argumento lo declara `inout` y se llama con `&`.",
        },
        {
          type: "code",
          lang: "swift",
          code: `func saludar(a persona: String, entusiasmo: Int = 1) -> String {
    "Hola, \\(persona)" + String(repeating: "!", count: entusiasmo)
}

func duplicar(_ valor: inout Int) { valor *= 2 }

var n = 21
duplicar(&n)
print(saludar(a: "Leo", entusiasmo: 3), n)   // Hola, Leo!!! 42`,
        },
        {
          type: "p",
          text: "Para leer de la entrada estándar en programas de consola se usa `readLine()`, que devuelve `String?`: un valor opcional que es `nil` al llegar al final. Ese signo de interrogación es la puerta a la característica más importante del lenguaje, los **optionals**, que verás en la siguiente lección.",
        },
      ],
      keyTakeaways: [
        "Swift 6 garantiza en compilación la ausencia de data races en el modo de lenguaje 6.",
        "Usa `let` por defecto; con structs, `let` significa inmutabilidad total.",
        "No hay conversiones numéricas implícitas y el desbordamiento detiene el programa.",
        "Las etiquetas de argumento hacen las llamadas legibles; `switch` es exhaustivo y sin caída.",
      ],
    },
    {
      slug: "swift-opcionales",
      title: "Optionals en Swift: if let, guard y encadenamiento",
      summary:
        "Domina los optionals de Swift: if let, guard let, el operador ??, optional chaining, map y cuándo (casi nunca) usar el desempaquetado forzado.",
      skillId: "swift",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En Swift ningún valor puede ser `nil` a menos que su tipo lo diga. Un `String` siempre contiene texto; un `String?` (que es azúcar sintáctico para `Optional<String>`) puede contener texto o nada. `Optional` es simplemente un `enum` con dos casos, `.some(valor)` y `.none`, y el compilador te obliga a «abrir la caja» antes de usar lo que hay dentro.",
        },
        { type: "h2", text: "Formas de desempaquetar" },
        {
          type: "code",
          lang: "swift",
          code: `let entrada: String? = readLine()

// 1. if let: el valor solo existe dentro del bloque
if let texto = entrada, let numero = Int(texto) {
    print("Leí el número \\(numero)")
}

// 2. Forma abreviada (Swift 5.7+): reutiliza el mismo nombre
if let entrada {
    print("Longitud: \\(entrada.count)")
}

// 3. guard let: sale temprano y el valor queda disponible después
func procesar(_ raw: String?) -> Int {
    guard let raw, let valor = Int(raw), valor >= 0 else {
        return 0
    }
    return valor * 2
}

// 4. ?? : valor por defecto
let puerto = Int(entrada ?? "") ?? 8080`,
        },
        {
          type: "p",
          text: "`guard` es la herramienta favorita de los equipos con experiencia: valida las precondiciones al principio de la función y deja el camino feliz sin anidar. El bloque `else` de un `guard` **debe salir** del ámbito (`return`, `throw`, `break`, `continue`), y el compilador lo comprueba.",
        },
        { type: "h2", text: "Optional chaining y transformaciones" },
        {
          type: "p",
          text: "Con `?.` encadenas accesos que pueden fallar en cualquier punto: `usuario?.direccion?.ciudad` devuelve `String?` y vale `nil` si cualquier eslabón lo es. También puedes transformar un optional sin desempaquetarlo con `map` y `flatMap`, y los métodos que devuelven optionals se combinan bien con `compactMap` en colecciones.",
        },
        {
          type: "code",
          lang: "swift",
          code: `struct Direccion { var ciudad: String? }
struct Usuario { var nombre: String; var direccion: Direccion? }

let u = Usuario(nombre: "Ana", direccion: Direccion(ciudad: nil))
let ciudad = u.direccion?.ciudad?.uppercased() ?? "SIN CIUDAD"

let longitud: Int? = u.direccion?.ciudad.map { $0.count }

let crudos = ["10", "x", "30", ""]
let numeros = crudos.compactMap { Int($0) }   // [10, 30]`,
        },
        { type: "h2", text: "El desempaquetado forzado" },
        {
          type: "p",
          text: "El operador `!` extrae el valor y **detiene la app** si es `nil`. Algunos lo usan por comodidad y es una de las causas más frecuentes de cierres inesperados en iOS. Hay usos legítimos, como un recurso incluido en el bundle que si falta indica un error de empaquetado, pero en ese caso es mejor expresar la intención con un mensaje: `guard let url = Bundle.main.url(...) else { fatalError(\"Falta config.json en el bundle\") }`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los **implicitly unwrapped optionals** (`var vista: UIView!`) se desempaquetan solos en cada uso y fallan si son `nil`. Solo tienen sentido en casos concretos como los `@IBOutlet`. En código nuevo, prefiere optionals normales o una inicialización completa.",
        },
        { type: "h2", text: "Optionals y comparaciones" },
        {
          type: "list",
          items: [
            "Puedes comparar con `==` un optional con un valor: `Int(\"5\") == 5` es `true`.",
            "`nil` se compara igual con `nil`, y los optionals de tipos `Comparable` no se pueden ordenar con `<` directamente: desempaqueta primero.",
            "Un `Bool?` tiene tres estados (`true`, `false`, `nil`): `if bandera == true` es más claro que forzarlo.",
            "Un diccionario devuelve optionals al indexar: `stock[\"pera\"]` es `Int?`. Usa `stock[\"pera\", default: 0]` cuando tenga sentido un valor por defecto.",
          ],
        },
        { type: "h2", text: "Cómo pensar en la ausencia" },
        {
          type: "p",
          text: "Un optional comunica una decisión de diseño: «este valor puede faltar y quien lo use debe decidir qué hacer». Hacer optional todo «por si acaso» traslada el problema a cada consumidor. Modela tus tipos con honestidad: si un pedido siempre tiene cliente, la propiedad es `Cliente`, no `Cliente?`. Y cuando la ausencia tiene distintas causas (no encontrado, sin permiso, error de red), un optional se queda corto: ahí conviene lanzar un error o usar `Result`, que verás más adelante.",
        },
        { type: "h2", text: "Optionals en la práctica diaria" },
        {
          type: "p",
          text: "En una app real los optionals aparecen sobre todo en tres lugares: al convertir texto en números o fechas, al leer de diccionarios o JSON y al buscar en colecciones con `first(where:)`. En los tres casos, decide en la frontera qué significa la ausencia y conviértela en algo concreto: un valor por defecto razonable, un error que se muestre al usuario o un estado vacío de la interfaz. Así el resto del código trabaja con tipos no opcionales y queda mucho más simple.",
        },
      ],
      keyTakeaways: [
        "`T?` es `Optional<T>`, un enum con `.some` y `.none`; el compilador obliga a desempaquetar.",
        "`guard let` valida al principio y mantiene el camino feliz sin anidar.",
        "`?.`, `??`, `map` y `compactMap` manejan ausencias sin código ceremonioso.",
        "Evita `!`; si un valor debe existir, falla con un mensaje explícito.",
      ],
    },
    {
      slug: "swift-structs-clases-y-enums",
      title: "Tipos de valor y de referencia: struct, class y enum",
      summary:
        "Entiende la diferencia entre tipos de valor y de referencia en Swift, cuándo usar struct, class o enum, mutating, copy-on-write y valores asociados.",
      skillId: "swift",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La decisión de diseño más importante en Swift es elegir entre **tipos de valor** (`struct`, `enum`, tuplas) y **tipos de referencia** (`class`, `actor`). Al asignar un tipo de valor se copia; al asignar un tipo de referencia se comparte la misma instancia. Casi toda la biblioteca estándar (`String`, `Array`, `Dictionary`, `Int`) son structs, y Apple recomienda empezar por `struct` y pasar a `class` solo con una razón concreta.",
        },
        { type: "h2", text: "La diferencia en código" },
        {
          type: "code",
          lang: "swift",
          code: `struct PuntoValor { var x: Int; var y: Int }
final class PuntoReferencia {
    var x: Int, y: Int
    init(x: Int, y: Int) { self.x = x; self.y = y }
}

var a = PuntoValor(x: 0, y: 0)
var b = a          // copia independiente
b.x = 99
print(a.x)         // 0

let c = PuntoReferencia(x: 0, y: 0)
let d = c          // misma instancia
d.x = 99
print(c.x)         // 99, aunque c sea let`,
          caption: "Con `class`, `let` fija la referencia, no el contenido. Con `struct`, `let` congela todo el valor.",
        },
        { type: "h2", text: "Structs: mutating e inicializadores" },
        {
          type: "p",
          text: "Los structs reciben un **inicializador memberwise** gratuito con todas sus propiedades. Los métodos que modifican propiedades se marcan `mutating`, lo que deja claro en la firma qué operaciones cambian el valor, y solo pueden llamarse sobre un `var`. Esto hace que el razonamiento local sea sencillo: si recibes un struct como parámetro, nadie más puede cambiarlo a tus espaldas.",
        },
        {
          type: "code",
          lang: "swift",
          code: `struct Carrito {
    private(set) var items: [String: Int] = [:]

    mutating func agregar(_ sku: String, cantidad: Int = 1) {
        precondition(cantidad > 0, "cantidad inválida")
        items[sku, default: 0] += cantidad
    }

    var totalUnidades: Int { items.values.reduce(0, +) }   // propiedad calculada
}

var carrito = Carrito()
carrito.agregar("A-1", cantidad: 2)
print(carrito.totalUnidades)   // 2`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Copiar un `Array` de un millón de elementos no copia nada al principio: las colecciones estándar usan **copy-on-write**. Comparten el almacenamiento hasta que una de las copias se modifica; solo entonces se duplica.",
        },
        { type: "h2", text: "Clases: identidad y herencia" },
        {
          type: "p",
          text: "Usa `class` cuando necesites **identidad** (dos referencias deben ver el mismo objeto, como una conexión o un caché compartido), herencia, interoperabilidad con Objective-C o un `deinit` para liberar recursos. Las clases requieren inicializadores explícitos que asignen todas las propiedades. Marca tus clases como `final` salvo que estén diseñadas para heredarse: el compilador puede optimizar las llamadas y evitas herencias accidentales. Compara identidad con `===`.",
        },
        { type: "h2", text: "Enums con valores asociados" },
        {
          type: "p",
          text: "Los `enum` de Swift son mucho más que constantes: cada caso puede llevar **valores asociados** de distinto tipo, y pueden tener métodos, propiedades calculadas y conformar protocolos. Combinados con `switch` exhaustivo, son ideales para modelar estados que se excluyen entre sí, haciendo imposibles los estados inválidos.",
        },
        {
          type: "code",
          lang: "swift",
          code: `enum EstadoDescarga {
    case pendiente
    case descargando(progreso: Double)
    case completada(bytes: Int)
    case fallida(mensaje: String)

    var descripcion: String {
        switch self {
        case .pendiente: "En cola"
        case .descargando(let p): "Descargando \\(Int(p * 100))%"
        case .completada(let bytes): "Listo (\\(bytes) bytes)"
        case .fallida(let mensaje): "Error: \\(mensaje)"
        }
    }
}

enum Moneda: String, CaseIterable { case ars, mxn, usd }
print(Moneda.allCases.map(\\.rawValue))   // ["ars", "mxn", "usd"]
print(EstadoDescarga.descargando(progreso: 0.4).descripcion)`,
          caption: "Desde Swift 5.9, `switch` e `if` pueden usarse como expresiones que devuelven un valor.",
        },
        { type: "h2", text: "Cómo decidir" },
        {
          type: "list",
          items: [
            "**struct**: modelos de datos, valores de dominio, estado de vistas de SwiftUI. Es la opción por defecto.",
            "**enum**: alternativas cerradas, estados, resultados, errores, espacios de nombres sin instancias.",
            "**class**: identidad compartida, herencia, `deinit`, interoperabilidad con Objective-C y UIKit.",
            "**actor**: estado mutable compartido entre tareas concurrentes; lo verás en la lección de concurrencia.",
          ],
        },
        {
          type: "p",
          text: "Un error común es convertir todo en clases por costumbre de otros lenguajes. Eso trae aliasing (cambios inesperados desde otra referencia), necesidad de pensar en ciclos de memoria y problemas con concurrencia. Los tipos de valor, en cambio, son automáticamente seguros para enviarse entre tareas cuando todas sus propiedades también lo son.",
        },
        { type: "h2", text: "Igualdad e identidad" },
        {
          type: "p",
          text: "Los structs y enums pueden conformar `Equatable` y obtener `==` sintetizado por el compilador, lo que permite comparar valores por su contenido. En las clases, `==` solo existe si lo implementas, y `===` compara si dos referencias apuntan al mismo objeto. Esta diferencia importa en SwiftUI y en los tests: comparar dos structs con los mismos datos da `true`, mientras que dos instancias de una clase con los mismos datos siguen siendo objetos distintos.",
        },
      ],
      keyTakeaways: [
        "Los tipos de valor se copian; los de referencia se comparten. Empieza con `struct`.",
        "`mutating` marca qué métodos cambian un struct; `let` congela todo el valor.",
        "Copy-on-write hace baratas las copias de colecciones hasta que se modifican.",
        "Los enums con valores asociados y `switch` exhaustivo hacen imposibles los estados inválidos.",
      ],
    },

    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "swift-protocolos-y-extensiones",
      title: "Protocolos y extensiones: diseño orientado a protocolos",
      summary:
        "Define contratos con protocolos, añade comportamiento con extensiones e implementaciones por defecto, y entiende some frente a any en Swift.",
      skillId: "swift",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un **protocolo** define un contrato: propiedades y métodos que un tipo se compromete a ofrecer. Structs, enums, clases y actors pueden conformarlo, lo que permite compartir comportamiento sin herencia. Apple popularizó la idea de **programación orientada a protocolos**: construir abstracciones con protocolos y extensiones en lugar de jerarquías de clases.",
        },
        { type: "h2", text: "Definir y conformar" },
        {
          type: "code",
          lang: "swift",
          code: `protocol Notificador {
    var canal: String { get }
    func enviar(_ mensaje: String, a destinatario: String) async throws
}

struct NotificadorEmail: Notificador {
    let canal = "email"
    func enviar(_ mensaje: String, a destinatario: String) async throws {
        print("[\\(canal)] \\(destinatario): \\(mensaje)")
    }
}

struct NotificadorFalso: Notificador {      // útil en tests
    let canal = "falso"
    func enviar(_ mensaje: String, a destinatario: String) async throws {}
}`,
        },
        {
          type: "p",
          text: "Los protocolos de la biblioteca estándar son la base de todo: `Equatable` (igualdad), `Hashable` (claves de diccionario y sets), `Comparable` (orden), `Codable` (serialización), `Identifiable` (identidad en listas de SwiftUI) y `CustomStringConvertible` (texto legible). Para structs y enums el compilador **sintetiza** `Equatable`, `Hashable` y `Codable` automáticamente si todas sus propiedades los conforman.",
        },
        { type: "h2", text: "Extensiones" },
        {
          type: "p",
          text: "Una `extension` añade métodos, propiedades calculadas, inicializadores y conformidades a un tipo existente, incluso a tipos de la biblioteca estándar. Una práctica muy extendida es organizar cada conformidad en su propia extensión, para que el archivo se lea por secciones. Las extensiones no pueden añadir propiedades almacenadas.",
        },
        {
          type: "code",
          lang: "swift",
          code: `struct Producto { let nombre: String; let precioCentavos: Int }

extension Producto: CustomStringConvertible {
    var description: String { "\\(nombre) ($\\(precioCentavos / 100))" }
}

extension Collection {
    /// Acceso seguro por índice: nil en lugar de un fallo.
    subscript(seguro indice: Index) -> Element? {
        indices.contains(indice) ? self[indice] : nil
    }
}

let lista = [10, 20, 30]
print(lista[seguro: 5] ?? -1)   // -1`,
        },
        { type: "h2", text: "Implementaciones por defecto" },
        {
          type: "p",
          text: "Una extensión de protocolo puede proporcionar implementaciones por defecto. Cualquier tipo que conforme el protocolo recibe ese comportamiento gratis y puede sobrescribirlo. Con cláusulas `where` puedes limitar la extensión a ciertos tipos, por ejemplo solo cuando los elementos son `Numeric`.",
        },
        {
          type: "code",
          lang: "swift",
          code: `protocol Validable {
    var errores: [String] { get }
}

extension Validable {
    var esValido: Bool { errores.isEmpty }
}

extension Sequence where Element: Numeric {
    func suma() -> Element { reduce(0, +) }
}

print([1, 2, 3].suma())   // 6`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un método declarado **solo** en una extensión de protocolo (no en el protocolo) se despacha estáticamente. Si un tipo lo «sobrescribe» y lo llamas a través de una variable del tipo protocolo, se ejecuta la versión de la extensión. Declara en el protocolo todo lo que quieras que sea personalizable.",
        },
        { type: "h2", text: "some frente a any" },
        {
          type: "p",
          text: "`some Protocolo` es un **tipo opaco**: hay un tipo concreto específico que conforma el protocolo, el compilador lo conoce y puede optimizar, pero quien llama no lo ve. Es lo que usa SwiftUI en `var body: some View`. `any Protocolo` es un **existencial**: una caja que puede contener cualquier tipo que conforme el protocolo, incluso distintos tipos en una misma colección, a cambio de despacho dinámico y una posible asignación en el heap. Swift 6 exige escribir `any` explícitamente para que ese coste sea visible.",
        },
        {
          type: "code",
          lang: "swift",
          code: `func crearNotificador(produccion: Bool) -> any Notificador {
    if produccion { return NotificadorEmail() }            // tipos distintos: any
    return NotificadorFalso()
}

func notificadorPorDefecto() -> some Notificador {
    NotificadorEmail()                                      // siempre el mismo tipo: some
}

let todos: [any Notificador] = [NotificadorEmail(), NotificadorFalso()]`,
        },
        {
          type: "p",
          text: "Regla práctica: usa `some` (o genéricos) por defecto en parámetros y retornos, y `any` cuando necesites heterogeneidad real, como una lista de distintos notificadores o una dependencia que se elige en tiempo de ejecución.",
        },
        { type: "h2", text: "Protocolos para la inyección de dependencias" },
        {
          type: "p",
          text: "El uso más rentable de los protocolos en una app es desacoplar las capas. Si tu modelo de pantalla depende de `any ClienteAPI` en lugar de una clase concreta, en los tests le pasas una implementación falsa que responde al instante, y en las previsualizaciones de SwiftUI una que devuelve datos de ejemplo. Mantén esos protocolos pequeños y enfocados en lo que el consumidor necesita, no en todo lo que la implementación sabe hacer.",
        },
      ],
      keyTakeaways: [
        "Los protocolos definen contratos que conforman structs, enums, clases y actors.",
        "Las extensiones añaden comportamiento y conformidades; organiza el código por extensiones.",
        "Las implementaciones por defecto en extensiones de protocolo evitan repetir código.",
        "`some` es un tipo concreto oculto y eficiente; `any` es una caja dinámica para heterogeneidad.",
      ],
    },
    {
      slug: "swift-closures-y-colecciones",
      title: "Closures y colecciones en Swift",
      summary:
        "Closures, sintaxis abreviada, @escaping y listas de captura, y las colecciones Array, Dictionary y Set con map, filter, reduce y compañía.",
      skillId: "swift",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un **closure** es un bloque de código que puedes pasar como valor y que **captura** las variables del contexto donde se crea. Las funciones con nombre son un caso particular de closure. En Swift los usarás constantemente: para transformar colecciones, como callbacks, en APIs de SwiftUI y para ordenar con criterios propios.",
        },
        { type: "h2", text: "Sintaxis de closures" },
        {
          type: "code",
          lang: "swift",
          code: `let nombres = ["Zoe", "ana", "Bruno"]

// Forma completa
let ordenados1 = nombres.sorted(by: { (a: String, b: String) -> Bool in
    a.lowercased() < b.lowercased()
})

// Tipos inferidos, retorno implícito y closure final (trailing closure)
let ordenados2 = nombres.sorted { $0.lowercased() < $1.lowercased() }

// Una función u operador también sirve como closure
let ordenados3 = nombres.sorted(by: <)

// Key paths como funciones
let longitudes = nombres.map(\\.count)          // [3, 3, 5]`,
        },
        { type: "h2", text: "@escaping y captura" },
        {
          type: "p",
          text: "Por defecto, un closure pasado como parámetro **no escapa**: se ejecuta antes de que la función retorne. Si la función lo guarda para usarlo después (un callback, un manejador almacenado), el parámetro debe marcarse `@escaping`. Esa marca es una advertencia útil: un closure que escapa puede mantener vivos los objetos que captura, y dentro de él debes escribir `self.` explícitamente en clases, para que veas qué capturas.",
        },
        {
          type: "code",
          lang: "swift",
          code: `final class Temporizador {
    private var alTerminar: (() -> Void)?
    var segundos = 0

    func configurar(alTerminar: @escaping () -> Void) {
        self.alTerminar = alTerminar           // lo guarda: escapa
    }

    func iniciar() {
        segundos = 3
        alTerminar?()
    }
}

var contador = 0
let incrementar = { contador += 1 }   // captura la variable, no una copia
incrementar(); incrementar()
print(contador)                       // 2

let valorFijo = { [contador] in print("capturado: \\(contador)") }   // lista de captura: copia
contador = 100
valorFijo()                           // capturado: 2`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si un objeto guarda un closure que a su vez captura `self` de forma fuerte, se forma un ciclo de referencias y ninguno se libera. Usa `[weak self]` en closures que escapan y viven tanto como el objeto. Lo verás en detalle en la lección de ARC.",
        },
        { type: "h2", text: "Array, Dictionary y Set" },
        {
          type: "list",
          items: [
            "`Array<Element>` (`[Int]`): ordenado, acceso por índice O(1). Indexar fuera de rango detiene el programa; usa `first`, `last` o comprueba `indices`.",
            "`Dictionary<Key, Value>` (`[String: Int]`): búsqueda por clave O(1) en promedio, **sin orden garantizado**. Las claves deben ser `Hashable`.",
            "`Set<Element>`: elementos únicos sin orden, con `contains` O(1) y operaciones como `union`, `intersection` y `subtracting`.",
            "Las tres son tipos de valor con copy-on-write.",
          ],
        },
        { type: "h2", text: "Operaciones funcionales" },
        {
          type: "code",
          lang: "swift",
          code: `struct Venta { let vendedor: String; let monto: Int }

let ventas = [
    Venta(vendedor: "Ana", monto: 120), Venta(vendedor: "Luis", monto: 80),
    Venta(vendedor: "Ana", monto: 50), Venta(vendedor: "Eva", monto: 200),
]

let grandes = ventas.filter { $0.monto >= 100 }
let total = ventas.reduce(0) { $0 + $1.monto }                         // 450
let porVendedor = Dictionary(grouping: ventas, by: \\.vendedor)
let totales = ventas.reduce(into: [String: Int]()) { acc, v in
    acc[v.vendedor, default: 0] += v.monto
}
let ranking = totales.sorted { ($0.value, $1.key) > ($1.value, $0.key) }
    .map { "\\($0.key)=\\($0.value)" }                                  // Eva=200, Ana=170, Luis=80
let primeraGrande = ventas.first { $0.monto > 150 }?.vendedor          // Eva
let hayCeros = ventas.contains { $0.monto == 0 }`,
          caption: "Comparar tuplas permite ordenar por varios criterios: monto descendente y nombre ascendente.",
        },
        {
          type: "p",
          text: "`reduce(into:)` es preferible a `reduce` cuando acumulas en una colección, porque muta el acumulador en lugar de crear copias en cada paso. Para cadenas largas de transformaciones sobre colecciones grandes, `lazy` (`ventas.lazy.filter { }.map { }`) evita arrays intermedios, de forma similar a las secuencias de Kotlin.",
        },
        {
          type: "p",
          text: "Recuerda que los `String` de Swift son colecciones de `Character`, y cada `Character` es un **grafema** completo: `\"🇦🇷\".count` es 1. Por eso no puedes indexar un string con enteros (`s[3]` no compila); usa `s.index(s.startIndex, offsetBy: 3)`, o convierte a `Array(s)` si necesitas acceso aleatorio frecuente.",
        },
        { type: "h2", text: "Errores frecuentes con colecciones" },
        {
          type: "p",
          text: "Tres errores aparecen una y otra vez en code reviews. Primero, iterar un diccionario esperando un orden estable: si necesitas orden, ordena las claves. Segundo, buscar con `contains` o `firstIndex` dentro de un bucle sobre arrays grandes, lo que da complejidad cuadrática; construye antes un `Set` o un diccionario. Tercero, modificar un array mientras lo recorres por índice; en su lugar, usa `removeAll(where:)` o construye un array nuevo con `filter`.",
        },
      ],
      keyTakeaways: [
        "Los closures capturan variables por referencia; una lista de captura copia el valor.",
        "`@escaping` marca closures que sobreviven a la llamada y pueden crear ciclos.",
        "Usa `Dictionary(grouping:by:)`, `reduce(into:)` y `sorted` con tuplas para transformar datos.",
        "Los `String` son colecciones de grafemas: no se indexan con enteros.",
      ],
    },
    {
      slug: "swift-manejo-de-errores",
      title: "Manejo de errores: throws, typed throws y Result",
      summary:
        "Lanza y captura errores en Swift con throws, do-catch, try? y defer, aprovecha los typed throws de Swift 6 y decide cuándo usar Result u optionals.",
      skillId: "swift",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Swift tiene un modelo de errores explícito: una función que puede fallar se marca con `throws`, y quien la llama debe escribir `try`. No es un mecanismo de excepciones con coste oculto: en la práctica, un error lanzado es un valor de retorno especial, así que lanzar y capturar es barato. Lo importante es que el punto de fallo queda siempre visible en el código.",
        },
        { type: "h2", text: "Definir, lanzar y capturar" },
        {
          type: "code",
          lang: "swift",
          code: `enum ErrorRetiro: Error, Equatable {
    case montoInvalido
    case saldoInsuficiente(faltan: Int)
    case cuentaBloqueada
}

struct Cuenta {
    private(set) var saldo: Int
    var bloqueada = false

    mutating func retirar(_ monto: Int) throws(ErrorRetiro) {
        guard monto > 0 else { throw .montoInvalido }
        guard !bloqueada else { throw .cuentaBloqueada }
        guard monto <= saldo else { throw .saldoInsuficiente(faltan: monto - saldo) }
        saldo -= monto
    }
}

var cuenta = Cuenta(saldo: 100)
do {
    try cuenta.retirar(150)
} catch ErrorRetiro.saldoInsuficiente(let faltan) {
    print("Te faltan \\(faltan)")
} catch {
    print("Otro error: \\(error)")
}`,
          caption: "Con `throws(ErrorRetiro)` (typed throws, Swift 6) la firma declara exactamente qué tipo de error puede salir de `retirar`.",
        },
        {
          type: "p",
          text: "Cualquier tipo que conforme el protocolo `Error` puede lanzarse; los `enum` son la opción habitual porque enumeran los fallos posibles con sus datos. Un `throws` sin tipo equivale a `throws(any Error)`. Los **typed throws** son útiles en código interno o de bajo nivel donde los errores son un conjunto cerrado; para APIs públicas que pueden evolucionar, un `throws` sin tipo sigue siendo la recomendación general, porque añadir un nuevo tipo de error no rompe a quien te llama.",
        },
        { type: "h2", text: "try?, try! y propagación" },
        {
          type: "list",
          items: [
            "`try` propaga el error hacia arriba; la función que lo usa también debe ser `throws` o estar dentro de `do/catch`.",
            "`try?` convierte el resultado en optional: `nil` si falla. Útil cuando el motivo del error no importa, pero pierdes la información.",
            "`try!` detiene el programa si hay error. Igual que `!`, resérvalo para casos que de verdad son imposibles.",
            "`rethrows` declara que una función solo lanza si el closure que recibe lanza, como `map`.",
          ],
        },
        { type: "h2", text: "defer: limpieza garantizada" },
        {
          type: "p",
          text: "Un bloque `defer` se ejecuta al salir del ámbito actual, ya sea por `return`, por un error lanzado o por llegar al final. Es la forma idiomática de liberar recursos o restaurar estado sin repetir código en cada salida. Si hay varios `defer`, se ejecutan en orden inverso a su declaración.",
        },
        {
          type: "code",
          lang: "swift",
          code: `func procesarLote(_ ids: [Int], cerrojo: Cerrojo) throws -> Int {
    cerrojo.adquirir()
    defer { cerrojo.liberar() }        // se ejecuta pase lo que pase

    var procesados = 0
    for id in ids {
        guard id > 0 else { throw ErrorLote.idInvalido(id) }
        procesados += 1
    }
    return procesados
}

enum ErrorLote: Error { case idInvalido(Int) }
final class Cerrojo { func adquirir() {}; func liberar() {} }`,
        },
        { type: "h2", text: "Result y optionals" },
        {
          type: "p",
          text: "`Result<Success, Failure>` es un enum con `.success` y `.failure`. Antes de `async/await` era la forma estándar de devolver errores en callbacks. Hoy lo usarás sobre todo para **guardar** un resultado (por ejemplo, en el estado de una vista) o para pasarlo entre capas. Puedes convertir entre ambos mundos con `Result { try operacion() }` y `try resultado.get()`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Elige la herramienta por la información que necesita quien llama: optional si solo importa «hay o no hay», `throws` si importa por qué falló, `Result` si necesitas almacenar el éxito o el fallo como un valor.",
        },
        {
          type: "p",
          text: "Los errores de programación (un índice imposible, un estado que nunca debería ocurrir) no se modelan con `throws`: usa `precondition` o `fatalError` con un mensaje claro. Y nunca captures un error solo para ignorarlo con un `catch {}` vacío; como mínimo regístralo con contexto, y si no puedes manejarlo, propágalo.",
        },
        { type: "h2", text: "Errores y async" },
        {
          type: "p",
          text: "Las funciones asíncronas combinan ambas marcas en el orden `async throws`, y se llaman con `try await`. La cancelación de tareas se comunica lanzando `CancellationError`, así que un `catch` genérico también la captura: si haces limpieza o registras errores, distingue ese caso para no mostrar al usuario un mensaje de fallo cuando simplemente cerró la pantalla. En SwiftUI, guarda el último error en el estado del modelo y muestra una alerta o un mensaje en línea a partir de él.",
        },
      ],
      keyTakeaways: [
        "`throws` + `try` hacen visible cada punto de fallo; los enums modelan los errores.",
        "Los typed throws de Swift 6 sirven para conjuntos de errores cerrados; en APIs públicas suele bastar `throws`.",
        "`defer` garantiza la limpieza en cualquier salida del ámbito.",
        "`try?` pierde información; `try!` y `!` solo para lo imposible.",
      ],
    },
    {
      slug: "swift-swiftui-fundamentos",
      title: "SwiftUI: vistas, estado y flujo de datos",
      summary:
        "Fundamentos de SwiftUI: vistas declarativas, modificadores, @State, @Binding, @Observable y el entorno, con un ejemplo de lista y formulario.",
      skillId: "swift",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**SwiftUI** es el framework declarativo de Apple para construir interfaces en todas sus plataformas. En lugar de crear y modificar vistas paso a paso como en UIKit, describes cómo debe verse la interfaz **en función del estado**. Cuando el estado cambia, SwiftUI recalcula la descripción y actualiza solo lo necesario. La pregunta clave deja de ser «¿cómo cambio esta etiqueta?» y pasa a ser «¿de qué estado depende esta etiqueta?».",
        },
        { type: "h2", text: "Vistas y modificadores" },
        {
          type: "p",
          text: "Una vista es un `struct` que conforma `View` y tiene una propiedad `body`. Las vistas son livianas: SwiftUI las crea y descarta constantemente, así que no guardes en ellas trabajo costoso. Los **modificadores** (`.padding()`, `.font(.title)`, `.foregroundStyle(.secondary)`) devuelven una vista nueva que envuelve a la anterior, y por eso el orden importa: no es lo mismo aplicar fondo y luego padding que al revés.",
        },
        {
          type: "code",
          lang: "swift",
          code: `import SwiftUI

struct TarjetaProducto: View {
    let nombre: String
    let precio: Decimal

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(nombre).font(.headline)
            Text(precio, format: .currency(code: "MXN"))
                .foregroundStyle(.secondary)
        }
        .padding()
        .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 12))
    }
}

#Preview {
    TarjetaProducto(nombre: "Teclado", precio: 899)
}`,
        },
        { type: "h2", text: "Estado local con @State y @Binding" },
        {
          type: "p",
          text: "`@State` declara estado **propiedad de la vista**: SwiftUI lo almacena fuera del struct y lo conserva entre recreaciones. Márcalo `private`, porque solo la vista debe modificarlo. Cuando una vista hija necesita leer y escribir ese estado, recibe un `@Binding`, que se crea con el prefijo `$`. Así existe una única fuente de verdad.",
        },
        {
          type: "code",
          lang: "swift",
          code: `struct Contador: View {
    @State private var cantidad = 0

    var body: some View {
        VStack {
            Text("Cantidad: \\(cantidad)")
            Selector(valor: $cantidad)      // pasa un binding
        }
    }
}

struct Selector: View {
    @Binding var valor: Int

    var body: some View {
        Stepper("Ajustar", value: $valor, in: 0...10)
    }
}`,
        },
        { type: "h2", text: "Modelos con @Observable" },
        {
          type: "p",
          text: "Para estado de negocio compartido entre varias vistas, crea una clase marcada con la macro `@Observable` (framework Observation). SwiftUI registra qué propiedades lee cada vista y la redibuja solo cuando esas propiedades cambian, algo más eficiente que el antiguo `ObservableObject` con `@Published`. La vista que crea el modelo lo guarda con `@State`; las demás lo reciben como parámetro o a través del entorno con `.environment(modelo)` y `@Environment(Modelo.self)`.",
        },
        {
          type: "code",
          lang: "swift",
          code: `import Observation

@Observable @MainActor
final class ListaTareas {
    var tareas: [Tarea] = []
    var nuevoTitulo = ""

    func agregar() {
        let titulo = nuevoTitulo.trimmingCharacters(in: .whitespaces)
        guard !titulo.isEmpty else { return }
        tareas.append(Tarea(titulo: titulo))
        nuevoTitulo = ""
    }
}

struct Tarea: Identifiable { let id = UUID(); var titulo: String; var hecha = false }

struct PantallaTareas: View {
    @State private var modelo = ListaTareas()

    var body: some View {
        NavigationStack {
            List {
                ForEach($modelo.tareas) { $tarea in
                    Toggle(tarea.titulo, isOn: $tarea.hecha)
                }
            }
            .safeAreaInset(edge: .bottom) {
                HStack {
                    TextField("Nueva tarea", text: $modelo.nuevoTitulo)
                    Button("Agregar", action: modelo.agregar)
                }
                .padding()
            }
            .navigationTitle("Tareas")
        }
    }
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa `Identifiable` con un `id` estable en los elementos de `List` y `ForEach`. Usar índices como identidad provoca animaciones raras y estado que «salta» de una fila a otra al insertar o borrar.",
        },
        { type: "h2", text: "Trabajo asíncrono en vistas" },
        {
          type: "p",
          text: "El modificador `.task { }` lanza una tarea asíncrona cuando la vista aparece y la **cancela automáticamente** cuando desaparece, lo que lo hace ideal para cargar datos. Las vistas de SwiftUI están aisladas en el `MainActor`, así que el estado se actualiza siempre en el hilo principal. Mantén la lógica de negocio fuera de `body`, en el modelo, para poder probarla sin interfaz.",
        },
        {
          type: "list",
          items: [
            "`@State` para estado local de la vista; `@Binding` para compartirlo con hijas.",
            "`@Observable` para modelos compartidos; `@Environment` para inyectarlos en profundidad.",
            "`.task` para cargas asíncronas ligadas al ciclo de vida de la vista.",
            "`#Preview` para iterar el diseño sin ejecutar la app completa.",
          ],
        },
      ],
      keyTakeaways: [
        "SwiftUI es declarativo: la interfaz es una función del estado.",
        "El orden de los modificadores importa porque cada uno envuelve la vista anterior.",
        "`@State` y `@Binding` mantienen una única fuente de verdad para estado local.",
        "`@Observable` redibuja solo las vistas que leen las propiedades que cambian.",
      ],
    },

    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "swift-genericos-y-tipos-asociados",
      title: "Genéricos, tipos asociados y especialización",
      summary:
        "Genéricos en Swift: restricciones, cláusulas where, protocolos con associatedtype, tipos asociados primarios, some/any y cómo optimiza el compilador.",
      skillId: "swift",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Los genéricos son el motor de la biblioteca estándar de Swift: `Array<Element>`, `Dictionary<Key, Value>`, `Optional<Wrapped>` y casi todos los algoritmos de colecciones son genéricos. Bien usados, te permiten escribir código una vez para muchos tipos **sin perder seguridad ni rendimiento**, porque el compilador puede generar versiones especializadas para cada tipo concreto.",
        },
        { type: "h2", text: "Funciones y tipos genéricos" },
        {
          type: "code",
          lang: "swift",
          code: `func maximo<T: Comparable>(_ a: T, _ b: T) -> T { a >= b ? a : b }

struct Pila<Element> {
    private var elementos: [Element] = []
    mutating func apilar(_ e: Element) { elementos.append(e) }
    mutating func desapilar() -> Element? { elementos.popLast() }
    var cima: Element? { elementos.last }
    var estaVacia: Bool { elementos.isEmpty }
}

extension Pila: Equatable where Element: Equatable {}   // conformidad condicional

var p = Pila<Int>()
p.apilar(1); p.apilar(2)
print(p.desapilar() ?? 0, maximo("pera", "manzana"))   // 2 pera`,
          caption: "La conformidad condicional hace que `Pila<Int>` sea `Equatable`, pero `Pila<UIView>` no.",
        },
        { type: "h2", text: "Cláusulas where" },
        {
          type: "p",
          text: "Las cláusulas `where` expresan restricciones más ricas que un simple `T: Protocolo`: relaciones entre tipos asociados, igualdades de tipos o varias conformidades. Aparecen en funciones, extensiones y conformidades condicionales.",
        },
        {
          type: "code",
          lang: "swift",
          code: `func mismosElementos<A: Sequence, B: Sequence>(_ a: A, _ b: B) -> Bool
    where A.Element == B.Element, A.Element: Hashable {
    Set(a) == Set(b)
}

print(mismosElementos([1, 2, 2], Set([2, 1])))   // true`,
        },
        { type: "h2", text: "Protocolos con tipos asociados" },
        {
          type: "p",
          text: "Un protocolo puede declarar un `associatedtype`: un marcador de tipo que cada conformidad concreta decide. Así `Sequence` tiene `Element` y `Collection` tiene además `Index`. Desde Swift 5.7 puedes declarar **tipos asociados primarios** con sintaxis de ángulos (`protocol Repositorio<Entidad>`), lo que permite escribir `some Repositorio<Usuario>` o `any Repositorio<Usuario>` de forma legible.",
        },
        {
          type: "code",
          lang: "swift",
          code: `protocol Repositorio<Entidad> {
    associatedtype Entidad: Identifiable
    func buscar(id: Entidad.ID) async throws -> Entidad?
    func guardar(_ entidad: Entidad) async throws
}

struct Usuario: Identifiable { let id: Int; var nombre: String }

actor RepositorioEnMemoria: Repositorio {
    private var datos: [Int: Usuario] = [:]
    func buscar(id: Int) -> Usuario? { datos[id] }
    func guardar(_ u: Usuario) { datos[u.id] = u }
}

func renombrar(_ id: Int, a nombre: String, en repo: some Repositorio<Usuario>) async throws {
    guard var u = try await repo.buscar(id: id) else { return }
    u.nombre = nombre
    try await repo.guardar(u)
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Un método de actor que no es `async` ni `throws` puede satisfacer un requisito `async throws` de un protocolo: desde fuera del actor, la llamada se hace con `await` igualmente.",
        },
        { type: "h2", text: "Rendimiento: especialización frente a existenciales" },
        {
          type: "p",
          text: "Cuando llamas a una función genérica con un tipo concreto visible para el compilador, este puede **especializarla**: genera una versión para ese tipo, sin indirecciones, que luego puede incrustar (*inlining*). Con `any Protocolo`, en cambio, el valor vive en un contenedor existencial y cada llamada pasa por una tabla de testigos (*witness table*); si el valor no cabe en el buffer interno, se asigna en el heap. En rutas calientes, prefiere genéricos o `some`.",
        },
        {
          type: "list",
          items: [
            "Usa `some P` en parámetros (`func f(_ x: some P)`) como abreviatura de un genérico `<T: P>`.",
            "Usa `any P` cuando necesites colecciones heterogéneas o elegir la implementación en tiempo de ejecución.",
            "Entre módulos, marca con `@inlinable` las funciones genéricas públicas pequeñas que quieras que se especialicen en el módulo cliente.",
            "Activa *Whole Module Optimization* en release (es el valor por defecto en Xcode) para que el compilador vea más oportunidades.",
          ],
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "p",
          text: "Un clásico es intentar usar un protocolo con tipo asociado como tipo concreto sin `any` ni `some`, o esperar que un `[any Equatable]` permita comparar sus elementos entre sí: dos existenciales `Equatable` pueden contener tipos distintos, así que `==` no está disponible. Otro error es generalizar demasiado pronto: un genérico con cinco restricciones para un único uso es más difícil de leer que dos funciones concretas. Empieza concreto y extrae el genérico cuando aparezca el segundo caso real.",
        },
      ],
      keyTakeaways: [
        "Los genéricos dan reutilización sin perder seguridad; la conformidad condicional añade capacidades según el tipo.",
        "`where` expresa relaciones entre tipos asociados y restricciones múltiples.",
        "Los tipos asociados primarios permiten escribir `some Repositorio<Usuario>`.",
        "Genéricos y `some` se especializan; `any` implica despacho dinámico y posibles asignaciones.",
      ],
    },
    {
      slug: "swift-arc-y-gestion-de-memoria",
      title: "ARC y gestión de memoria: weak, unowned y ciclos",
      summary:
        "Cómo funciona ARC en Swift, por qué aparecen ciclos de referencias, cuándo usar weak o unowned y cómo encontrar fugas con Instruments.",
      skillId: "swift",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Swift gestiona la memoria de las instancias de clases (y actors) con **ARC**, *Automatic Reference Counting*. Cada instancia lleva un contador de referencias fuertes; el compilador inserta las operaciones de incremento y decremento, y cuando el contador llega a cero la instancia se libera inmediatamente y se ejecuta su `deinit`. No hay recolector de basura ni pausas: la liberación es determinista. A cambio, hay un problema que ARC no puede resolver solo: los **ciclos de referencias**.",
        },
        { type: "h2", text: "Un ciclo de referencias" },
        {
          type: "code",
          lang: "swift",
          code: `final class Cliente {
    let nombre: String
    var tarjeta: Tarjeta?
    init(nombre: String) { self.nombre = nombre }
    deinit { print("Cliente \\(nombre) liberado") }
}

final class Tarjeta {
    let numero: String
    unowned let titular: Cliente      // sin esto: ciclo Cliente <-> Tarjeta
    init(numero: String, titular: Cliente) { self.numero = numero; self.titular = titular }
    deinit { print("Tarjeta liberada") }
}

do {
    let ana = Cliente(nombre: "Ana")
    ana.tarjeta = Tarjeta(numero: "4111", titular: ana)
}   // imprime ambos deinit gracias a unowned`,
          caption: "Si `titular` fuera una referencia fuerte, cada objeto mantendría vivo al otro y ninguno se liberaría nunca.",
        },
        { type: "h2", text: "weak frente a unowned" },
        {
          type: "list",
          items: [
            "`weak`: no incrementa el contador; la referencia se vuelve `nil` automáticamente cuando el objeto se libera. Por eso siempre es un `var` opcional. Úsala cuando el objeto referenciado puede desaparecer antes, como un `delegate`.",
            "`unowned`: tampoco incrementa el contador, pero no es opcional. Si accedes después de que el objeto se liberó, el programa se detiene. Úsala solo cuando el objeto referenciado **siempre vive al menos tanto** como quien lo referencia, como una tarjeta respecto de su titular.",
            "Ante la duda, `weak`: el coste es desempaquetar un optional; el beneficio es no tener un fallo en producción.",
          ],
        },
        { type: "h2", text: "Ciclos con closures" },
        {
          type: "p",
          text: "La fuente más común de fugas en apps reales son los closures que escapan. Si un objeto guarda un closure (un callback, una suscripción de Combine, un manejador de un temporizador) y ese closure captura `self` de forma fuerte, se forma un ciclo. La solución es una **lista de captura** con `[weak self]`.",
        },
        {
          type: "code",
          lang: "swift",
          code: `final class PantallaPerfil {
    private var cargador: Cargador
    private(set) var nombre = ""

    init(cargador: Cargador) {
        self.cargador = cargador
        cargador.alCompletar = { [weak self] resultado in
            guard let self else { return }      // la pantalla ya no existe: no hacer nada
            self.nombre = resultado
        }
    }
}

final class Cargador {
    var alCompletar: ((String) -> Void)?
    func completar() { alCompletar?("Ana") }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "No todos los closures necesitan `[weak self]`. Un closure que no escapa (como el de `map`) o que se ejecuta una vez y se descarta (una animación corta) no crea un ciclo permanente. Usar `weak` en todas partes por reflejo complica el código; entiende quién retiene a quién.",
        },
        { type: "h2", text: "ARC y tipos de valor" },
        {
          type: "p",
          text: "Los structs y enums no tienen contador propio, pero si contienen referencias (una propiedad de tipo clase, un `Array` cuyo buffer está en el heap) esas referencias sí se cuentan al copiar el valor. Por eso un struct con muchas propiedades de tipo clase puede generar mucho tráfico de *retain/release* al copiarse. El compilador elimina muchas de esas operaciones redundantes en optimización, pero mantener los modelos como tipos de valor «puros» ayuda.",
        },
        { type: "h2", text: "Encontrar fugas" },
        {
          type: "list",
          items: [
            "El **Memory Graph Debugger** de Xcode muestra el grafo de objetos vivos y marca los ciclos con un icono de advertencia.",
            "**Instruments** con las plantillas Leaks y Allocations permite ver qué objetos crecen sin liberarse durante una sesión.",
            "Un `deinit` con un `print` o un log temporal es la prueba más rápida de que una pantalla se libera al cerrarla.",
            "En tests, puedes comprobar que un objeto se libera creando una referencia `weak` y verificando que sea `nil` al final.",
          ],
        },
        {
          type: "p",
          text: "Una pista de que tienes una fuga: abres y cierras la misma pantalla diez veces y la memoria sube de forma escalonada, o los observadores de notificaciones se ejecutan varias veces por evento. En Swift 6, los actors y las tareas también son objetos con referencias: una `Task` guardada en una propiedad que captura `self` fuertemente mantiene vivo el objeto hasta que termina, así que cancela las tareas largas en el momento adecuado.",
        },
      ],
      keyTakeaways: [
        "ARC libera de forma determinista cuando el contador de referencias fuertes llega a cero.",
        "Los ciclos de referencias fuertes nunca se liberan; rómpelos con `weak` o `unowned`.",
        "`weak` es opcional y se vuelve `nil`; `unowned` falla si el objeto ya no existe.",
        "Usa `[weak self]` en closures que escapan y se almacenan; verifica con el Memory Graph Debugger.",
      ],
    },
    {
      slug: "swift-concurrencia-async-await-y-actors",
      title: "Concurrencia en Swift 6: async/await, actors y Sendable",
      summary:
        "async/await, Task y TaskGroup, actors y MainActor, Sendable y la seguridad frente a data races del modo Swift 6, con cancelación y buenas prácticas.",
      skillId: "swift",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El modelo de concurrencia de Swift combina tres ideas: funciones **asíncronas** que se suspenden sin bloquear hilos, **concurrencia estructurada** con tareas que forman un árbol, y **aislamiento** con actors para que el estado mutable nunca se acceda desde dos hilos a la vez. En el modo de lenguaje Swift 6, el compilador comprueba todo esto en tiempo de compilación: una data race pasa a ser un error de compilación.",
        },
        { type: "h2", text: "async/await" },
        {
          type: "code",
          lang: "swift",
          code: `struct Perfil: Decodable, Sendable { let nombre: String }

func cargarPerfil(id: Int) async throws -> Perfil {
    let url = URL(string: "https://api.ejemplo.com/perfiles/\\(id)")!
    let (datos, respuesta) = try await URLSession.shared.data(from: url)
    guard (respuesta as? HTTPURLResponse)?.statusCode == 200 else {
        throw URLError(.badServerResponse)
    }
    return try JSONDecoder().decode(Perfil.self, from: datos)
}

func pantallaInicio() async throws -> String {
    async let perfil = cargarPerfil(id: 1)       // empiezan en paralelo
    async let otro = cargarPerfil(id: 2)
    let (a, b) = try await (perfil, otro)
    return "\\(a.nombre) y \\(b.nombre)"
}`,
          caption: "Cada `await` marca un posible punto de suspensión: mientras espera, el hilo atiende otro trabajo.",
        },
        { type: "h2", text: "Tareas y concurrencia estructurada" },
        {
          type: "list",
          items: [
            "`async let` crea tareas hijas para un número fijo de operaciones en paralelo.",
            "`withThrowingTaskGroup` crea un número dinámico de tareas hijas; si una falla, las demás se cancelan.",
            "`Task { }` crea una tarea no estructurada que hereda el actor y la prioridad del contexto; guarda su referencia si necesitas cancelarla.",
            "`Task.detached` no hereda nada; úsalo muy rara vez.",
          ],
        },
        {
          type: "code",
          lang: "swift",
          code: `func cargarTodos(_ ids: [Int]) async throws -> [Int: Perfil] {
    try await withThrowingTaskGroup(of: (Int, Perfil).self) { grupo in
        for id in ids {
            grupo.addTask {
                let perfil = try await cargarPerfil(id: id)
                return (id, perfil)
            }
        }
        var resultado: [Int: Perfil] = [:]
        for try await (id, perfil) in grupo {
            resultado[id] = perfil
        }
        return resultado
    }
}`,
        },
        {
          type: "p",
          text: "La **cancelación es cooperativa**: cancelar una tarea solo marca una bandera. Las APIs del sistema como `URLSession` o `Task.sleep` la respetan y lanzan `CancellationError`; en tus bucles largos debes comprobar `try Task.checkCancellation()` o `Task.isCancelled`.",
        },
        { type: "h2", text: "Actors" },
        {
          type: "p",
          text: "Un `actor` es un tipo de referencia que protege su estado mutable: solo una tarea a la vez ejecuta código aislado en el actor. Desde fuera, acceder a sus miembros requiere `await`, porque quizá haya que esperar el turno. `@MainActor` es un actor global ligado al hilo principal; las vistas de SwiftUI y el código de UI viven en él.",
        },
        {
          type: "code",
          lang: "swift",
          code: `actor CacheImagenes {
    private var cache: [URL: Data] = [:]
    private var enCurso: [URL: Task<Data, Error>] = [:]

    func datos(de url: URL) async throws -> Data {
        if let d = cache[url] { return d }
        if let tarea = enCurso[url] { return try await tarea.value }

        let tarea = Task { try await URLSession.shared.data(from: url).0 }
        enCurso[url] = tarea
        defer { enCurso[url] = nil }
        let d = try await tarea.value        // punto de suspensión: el estado puede cambiar
        cache[url] = d
        return d
    }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los actors son **reentrantes**: mientras un método espera en un `await`, otras llamadas pueden ejecutarse en el mismo actor. No asumas que el estado leído antes del `await` sigue igual después; vuelve a comprobarlo o registra el trabajo en curso, como hace el diccionario `enCurso`.",
        },
        { type: "h2", text: "Sendable y el modo Swift 6" },
        {
          type: "p",
          text: "`Sendable` marca los tipos que pueden cruzar de forma segura entre dominios de aislamiento (de una tarea a otra, hacia un actor). Los structs y enums cuyos miembros son `Sendable` lo son automáticamente cuando no son públicos; los actors siempre lo son; una clase solo puede serlo si es `final` y sus propiedades son `let` de tipos `Sendable`. En el modo Swift 6, pasar un valor no `Sendable` a otro dominio es un error. Los closures que cruzan dominios se marcan `@Sendable` o `sending`.",
        },
        {
          type: "list",
          items: [
            "Prefiere tipos de valor inmutables para los datos que viajan entre tareas.",
            "Aísla el estado mutable compartido en un actor o en `@MainActor`.",
            "Evita `@unchecked Sendable` salvo que protejas el estado con un `Mutex` del módulo `Synchronization` y lo documentes.",
            "Migra módulo a módulo: activa primero las comprobaciones completas como avisos y luego el modo Swift 6.",
          ],
        },
        {
          type: "p",
          text: "Las versiones Swift 6.x añadieron opciones para que el modelo sea más accesible, como aislar por defecto todo un módulo de app en el `MainActor`, de modo que el código es secuencial salvo donde pides concurrencia explícitamente. Es una buena opción para apps: la mayor parte del código trabaja con la UI y solo las tareas pesadas necesitan salir del hilo principal.",
        },
      ],
      keyTakeaways: [
        "`async/await` suspende sin bloquear; `async let` y task groups paralelizan de forma estructurada.",
        "La cancelación es cooperativa: comprueba `Task.checkCancellation()` en bucles largos.",
        "Los actors serializan el acceso a su estado, pero son reentrantes en cada `await`.",
        "En el modo Swift 6, `Sendable` y el aislamiento convierten las data races en errores de compilación.",
      ],
    },

    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "swift-testing-y-swift-package-manager",
      title: "Swift Package Manager y testing con Swift Testing",
      summary:
        "Organiza tu código en paquetes con Package.swift y escribe tests con Swift Testing (@Test, #expect) y XCTest, incluidos tests asíncronos.",
      skillId: "swift",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Una app o un servicio en Swift que crece necesita dos cosas para seguir siendo mantenible: **modularización**, para que cada parte compile y se pruebe por separado, y una buena **batería de tests**. Swift Package Manager resuelve lo primero y Swift Testing, el framework moderno de Apple incluido desde Swift 6, lo segundo.",
        },
        { type: "h2", text: "Anatomía de Package.swift" },
        {
          type: "code",
          lang: "swift",
          code: `// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "Pagos",
    platforms: [.iOS(.v17), .macOS(.v14)],
    products: [
        .library(name: "Pagos", targets: ["Pagos"]),
    ],
    dependencies: [
        .package(url: "https://github.com/apple/swift-log.git", from: "1.6.0"),
    ],
    targets: [
        .target(
            name: "Pagos",
            dependencies: [.product(name: "Logging", package: "swift-log")]
        ),
        .testTarget(name: "PagosTests", dependencies: ["Pagos"]),
    ]
)`,
          caption: "Con `swift-tools-version: 6.0` los targets usan el modo de lenguaje Swift 6 por defecto.",
        },
        {
          type: "list",
          items: [
            "Cada **target** es un módulo: su código vive en `Sources/<Target>` y sus tests en `Tests/<Target>Tests`.",
            "`from: \"1.6.0\"` acepta versiones compatibles según versionado semántico (hasta la siguiente mayor). `Package.resolved` fija las versiones exactas: versiónalo en apps.",
            "Divide una app grande en paquetes locales (Dominio, Red, Persistencia, UI): compilan en paralelo y los límites de módulo hacen cumplir la arquitectura.",
            "Usa el control de acceso: `internal` por defecto, `public` solo para la API del módulo y `package` para compartir entre módulos del mismo paquete.",
          ],
        },
        { type: "h2", text: "Swift Testing" },
        {
          type: "p",
          text: "Swift Testing usa macros en lugar de herencia: una función marcada con `@Test` es un test, y `#expect` evalúa una expresión y, si falla, muestra los valores de cada subexpresión. `#require` detiene el test si la condición no se cumple, útil para desempaquetar optionals. Los tests pueden ser `async` y `throws`, se ejecutan en paralelo por defecto y se agrupan en `@Suite`.",
        },
        {
          type: "code",
          lang: "swift",
          code: `import Testing
@testable import Pagos

@Suite("Cálculo de comisiones")
struct ComisionesTests {
    @Test func tarjetaCobraTresPorCiento() {
        #expect(comision(.tarjeta, centavos: 10_000) == 300)
    }

    @Test("Montos inválidos lanzan error", arguments: [0, -1, -500])
    func montosInvalidos(centavos: Int) {
        #expect(throws: ErrorPago.montoInvalido) {
            try validarMonto(centavos)
        }
    }

    @Test func cobroAsincrono() async throws {
        let pasarela = PasarelaFalsa(respuesta: true)
        let servicio = ServicioPagos(pasarela: pasarela)
        let estado = try await servicio.pagar(cliente: "ana", centavos: 900)
        #expect(estado == .aprobado)
        #expect(await pasarela.llamadas == 1)
    }
}`,
          caption: "Los tests parametrizados con `arguments:` ejecutan el mismo test con cada valor y reportan cada caso por separado.",
        },
        {
          type: "callout",
          tone: "info",
          text: "**XCTest** sigue siendo necesario para tests de UI (`XCUIApplication`) y de rendimiento con `measure`. Ambos frameworks conviven en el mismo target, así que puedes migrar poco a poco.",
        },
        { type: "h2", text: "Dobles de prueba con protocolos" },
        {
          type: "p",
          text: "Swift no tiene una librería de mocks dominante porque el lenguaje no facilita la reflexión en tiempo de ejecución. La práctica habitual es definir dependencias como protocolos y escribir **fakes** a mano. Si el fake guarda estado (como el número de llamadas) y se usa desde tareas concurrentes, conviértelo en un `actor` para que sea `Sendable`.",
        },
        {
          type: "code",
          lang: "swift",
          code: `protocol Pasarela: Sendable {
    func cobrar(cliente: String, centavos: Int) async throws -> Bool
}

actor PasarelaFalsa: Pasarela {
    let respuesta: Bool
    private(set) var llamadas = 0
    init(respuesta: Bool) { self.respuesta = respuesta }

    func cobrar(cliente: String, centavos: Int) async throws -> Bool {
        llamadas += 1
        return respuesta
    }
}`,
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Inyecta reloj, generadores de ids y red para que los tests sean deterministas.",
            "Mantén la lógica fuera de las vistas de SwiftUI para probarla sin interfaz.",
            "Ejecuta `swift test --parallel` o los planes de test de Xcode en CI, e incluye el **Thread Sanitizer** en al menos una configuración.",
            "Usa `@Test(.disabled(\"motivo\"))` o `.bug(...)` en lugar de comentar tests rotos, para que no se olviden.",
          ],
        },
        { type: "h2", text: "Tests en CI" },
        {
          type: "p",
          text: "En integración continua, ejecuta los tests en cada pull request con `swift test` en Linux para la lógica de paquetes y con `xcodebuild test` en un runner de macOS para las apps. Guarda en caché la carpeta `.build` y los paquetes resueltos para acelerar las ejecuciones. Si un test falla de forma intermitente, no lo reintentes en silencio: suele ser una condición de carrera real o una dependencia del reloj o de la red que conviene inyectar.",
        },
      ],
      keyTakeaways: [
        "`Package.swift` define productos, dependencias y targets; modulariza para compilar y probar por partes.",
        "Swift Testing usa `@Test`, `#expect` y `#require`, con tests parametrizados y en paralelo.",
        "XCTest sigue siendo la opción para UI tests y medición de rendimiento.",
        "Define dependencias como protocolos y usa fakes, convertidos en actors si tienen estado.",
      ],
    },
    {
      slug: "swift-seguridad-y-produccion",
      title: "Seguridad y producción en apps Swift",
      summary:
        "Protege datos con Keychain y cifrado, valida entradas con Codable, usa ATS, registra con os.Logger sin filtrar datos personales y diagnostica fallos.",
      skillId: "swift",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Swift elimina por diseño muchos errores de memoria que en C u Objective-C eran vulnerabilidades: no hay desbordamientos de buffer silenciosos, los accesos fuera de rango detienen el programa y la nulabilidad es explícita. Pero la seguridad de una app depende también de cómo guardas secretos, cómo hablas con la red, qué registras y cómo confías en los datos que recibes.",
        },
        { type: "h2", text: "Secretos y datos sensibles" },
        {
          type: "list",
          items: [
            "Guarda tokens y credenciales en el **Keychain**, nunca en `UserDefaults`, que se almacena como un archivo plist sin cifrar dentro del contenedor de la app.",
            "Elige la accesibilidad adecuada, por ejemplo `kSecAttrAccessibleWhenUnlockedThisDeviceOnly` para que el dato no viaje en copias de seguridad a otro dispositivo.",
            "Protege operaciones sensibles con **LocalAuthentication** (Face ID) y claves en el **Secure Enclave**.",
            "Todo lo que va dentro del binario puede extraerse: una clave de API privada en el código no es secreta. Las operaciones con secretos van en tu backend.",
          ],
        },
        {
          type: "code",
          lang: "swift",
          code: `import Foundation
import Security

enum ErrorKeychain: Error { case estado(OSStatus) }

func guardarToken(_ token: String, cuenta: String) throws {
    let base: [String: Any] = [
        kSecClass as String: kSecClassGenericPassword,
        kSecAttrService as String: "com.ejemplo.app.auth",
        kSecAttrAccount as String: cuenta,
    ]
    SecItemDelete(base as CFDictionary)        // reemplaza si ya existe

    var item = base
    item[kSecValueData as String] = Data(token.utf8)
    item[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly

    let estado = SecItemAdd(item as CFDictionary, nil)
    guard estado == errSecSuccess else { throw ErrorKeychain.estado(estado) }
}`,
        },
        {
          type: "p",
          text: "Para cifrar datos propios usa **CryptoKit** (`AES.GCM`, `ChaChaPoly`, `SHA256`, `HMAC`) en lugar de implementar algoritmos a mano. En Linux y servidores, el paquete `swift-crypto` ofrece la misma API.",
        },
        { type: "h2", text: "Red y validación de datos" },
        {
          type: "p",
          text: "**App Transport Security** (ATS) obliga a usar HTTPS con TLS moderno por defecto. No desactives ATS con `NSAllowsArbitraryLoads`; si un dominio heredado lo necesita, declara una excepción solo para ese dominio y planifica su eliminación. Para APIs de alto riesgo, valora el *certificate pinning*, con un plan de rotación para no dejar la app sin conexión. Trata cada respuesta del servidor y cada deep link como entrada no confiable.",
        },
        {
          type: "code",
          lang: "swift",
          code: `struct PedidoDTO: Decodable {
    let id: Int
    let cantidad: Int
    let email: String
}

struct Pedido {
    let id: Int
    let cantidad: Int
    let email: String

    init(validando dto: PedidoDTO) throws {
        guard dto.id > 0, (1...100).contains(dto.cantidad) else { throw ErrorValidacion.rango }
        guard dto.email.count <= 254, dto.email.contains("@") else { throw ErrorValidacion.email }
        id = dto.id; cantidad = dto.cantidad; email = dto.email
    }
}

enum ErrorValidacion: Error { case rango, email }

func manejar(enlace url: URL) -> Int? {
    guard url.scheme == "miapp", url.host() == "pedido",
          let id = Int(url.lastPathComponent), id > 0 else { return nil }
    return id                       // nunca ejecutes acciones sensibles sin confirmación
}`,
          caption: "`Codable` valida la forma; tus inicializadores de dominio validan el significado.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No muestres contenido remoto en un `WKWebView` con acceso a mensajes nativos sin validar el origen de cada mensaje, y no construyas comandos SQL con interpolación de strings si usas SQLite: usa sentencias preparadas con parámetros.",
        },
        { type: "h2", text: "Logs sin filtrar datos personales" },
        {
          type: "p",
          text: "Usa el **unified logging** de Apple con `os.Logger`. Sus interpolaciones son **privadas por defecto** para valores dinámicos en dispositivos de usuarios: los datos aparecen como `<private>` salvo que los marques como públicos explícitamente. Marca públicos solo identificadores no sensibles y nunca registres tokens, contraseñas ni datos de salud.",
        },
        {
          type: "code",
          lang: "swift",
          code: `import os

let log = Logger(subsystem: "com.ejemplo.app", category: "pagos")

func registrarCobro(pedidoId: Int, email: String, exito: Bool) {
    log.info("Cobro pedido \\(pedidoId, privacy: .public) resultado=\\(exito, privacy: .public)")
    log.debug("Cliente \\(email, privacy: .private(mask: .hash))")
}`,
        },
        { type: "h2", text: "Fallos y diagnóstico en producción" },
        {
          type: "list",
          items: [
            "Sube los **dSYM** de cada versión para que los informes de fallos de Xcode Organizer o de tu herramienta de crash reporting estén simbolizados.",
            "**MetricKit** entrega métricas de rendimiento, consumo de energía y diagnósticos de fallos y bloqueos de usuarios reales.",
            "Cada `!`, `try!` o índice fuera de rango es un posible cierre de la app: revísalos en code review.",
            "En servidores con Vapor o Hummingbird, usa `swift-log` y `swift-metrics` con un backend como OpenTelemetry, y ejecuta en contenedores con un usuario sin privilegios.",
          ],
        },
        {
          type: "p",
          text: "Por último, mantén las dependencias al día y revisa qué hace cada paquete de terceros: un SDK de analítica tiene el mismo acceso que tu propio código. Apple exige un **manifiesto de privacidad** (`PrivacyInfo.xcprivacy`) que declare los datos recopilados y las APIs sensibles que usas; mantenerlo honesto es parte de la seguridad de tus usuarios.",
        },
      ],
      keyTakeaways: [
        "Tokens y credenciales al Keychain; nada dentro del binario es secreto.",
        "Mantén ATS activo y trata respuestas del servidor y deep links como entrada no confiable.",
        "`Codable` valida la forma; los inicializadores de dominio validan el significado.",
        "`os.Logger` es privado por defecto: registra solo lo necesario y simboliza tus fallos.",
      ],
    },
  ],
};

export default track;
