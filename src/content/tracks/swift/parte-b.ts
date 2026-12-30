import type { Lesson } from "../../types";

/** Swift: fin de Colecciones y texto, Tus propios tipos y el inicio de Cuando algo falla (lecciones 9–16). Ver docs/curriculum/swift.md */
const lessons: Lesson[] = [
  // ───────────────────────────── Colecciones y texto ─────────────────────────────
  {
    slug: "swift-closures-map-filter-y-reduce",
    title: "Closures: map, filter y reduce",
    summary: "Pasa código como valor con closures y transforma colecciones con map, filter, reduce, sorted y compactMap en una línea.",
    skillId: "swift",
    level: "principiante",
    minutes: 9,
    module: "Colecciones y texto",
    objective: `pasar código como valor y transformar colecciones con \`map\`, \`filter\`, \`reduce\`, \`sorted\` y \`compactMap\`.`,
    blocks: [
      {
        type: "p",
        text: `Tienes la lista de ventas del día y te piden tres cosas: las ventas mayores a $10.000, el total vendido y los nombres de los clientes en orden alfabético. Con bucles \`for\` escribirías tres bloques casi iguales, cada uno con su variable auxiliar. Swift permite decir **qué** quieres en lugar de **cómo** recorrer.`,
      },
      {
        type: "term",
        term: "Closure",
        definition: `un bloque de código sin nombre que puedes guardar en una constante o pasar a una función, para que esa función lo ejecute cuando lo necesite.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en dejarle instrucciones a la persona que clasifica la correspondencia: «separa las cartas que vienen del banco». Tú no recorres la pila; das la regla y ella la aplica a cada carta. Un closure es esa regla escrita en una nota: se la pasas a \`filter\` y \`filter\` la aplica a cada elemento.`,
      },
      { type: "h2", text: "De la forma larga a la corta" },
      {
        type: "code",
        lang: "swift",
        code: `let montos = [12_000, 3_500, 25_000, 8_000]

// Forma completa: parámetros, tipo de retorno e "in"
let grandes1 = montos.filter({ (m: Int) -> Bool in
    return m > 10_000
})

// Forma habitual: closure al final, tipos inferidos y $0
let grandes = montos.filter { $0 > 10_000 }   // [12000, 25000]`,
      },
      {
        type: "p",
        text: `Las dos versiones hacen lo mismo. En la corta, Swift deduce los tipos; como el closure tiene una sola expresión, no hace falta \`return\`; y \`$0\` es el primer parámetro (\`$1\`, el segundo). Cuando el closure es el último argumento, va fuera de los paréntesis: se llama **closure final** (*trailing closure*).`,
      },
      {
        type: "check",
        question: `¿Qué devuelve \`[5, 12, 30].filter { $0 > 10 }\`?`,
        options: [
          `\`true\`, porque hay números mayores que 10 en el array.`,
          `\`[12, 30]\`: los elementos para los que el closure da \`true\`.`,
          `\`[false, true, true]\`, el resultado de la regla en cada elemento.`,
        ],
        answer: 1,
        explanation: `\`filter\` aplica la regla a cada elemento y se queda con los que la cumplen. Si quisieras saber solo si hay alguno, usarías \`contains { $0 > 10 }\`.`,
      },
      { type: "h2", text: "Las cinco transformaciones que usarás siempre" },
      {
        type: "code",
        lang: "swift",
        code: `struct Venta { let cliente: String; let monto: Int }
let ventas = [Venta(cliente: "Luis", monto: 12_000),
              Venta(cliente: "Ana", monto: 3_500),
              Venta(cliente: "Ana", monto: 25_000)]

let clientes = ventas.map { $0.cliente }             // ["Luis", "Ana", "Ana"]
let total = ventas.reduce(0) { $0 + $1.monto }       // 40500
let porMonto = ventas.sorted { $0.monto > $1.monto } // mayor a menor
let nombres = Set(clientes).sorted()                 // ["Ana", "Luis"]
let numeros = ["10", "x", "7"].compactMap { Int($0) } // [10, 7]
let porCliente = Dictionary(grouping: ventas) { $0.cliente }`,
      },
      {
        type: "compare",
        caption: "Qué hace cada transformación con una colección",
        columns: ["Recibe en el closure", "Devuelve"],
        rows: [
          { label: "map", values: ["Un elemento", "Un array con cada resultado"] },
          { label: "filter", values: ["Un elemento", "Los elementos que dieron true"] },
          { label: "reduce", values: ["Acumulado y elemento", "Un solo valor final"] },
          { label: "sorted(by:)", values: ["Dos elementos", "Un array ordenado"] },
          { label: "compactMap", values: ["Un elemento", "Los resultados que no son nil"] },
        ],
      },
      {
        type: "p",
        text: `\`reduce(0)\` empieza con 0 y, para cada venta, suma su monto al acumulado (\`$0\`). \`compactMap\` es \`map\` más un filtro de optionals: convierte y descarta lo que dio \`nil\`. Y \`Dictionary(grouping:)\` arma un diccionario que agrupa los elementos según la clave que devuelve el closure.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Cuando el closure solo lee una propiedad, puedes usar un **key path**: \`ventas.map(\\.cliente)\` equivale a \`ventas.map { $0.cliente }\`. Se lee «el camino hasta \`cliente\`».`,
      },
      {
        type: "try",
        prompt: `Con \`let precios = [1200, 800, 4500, 300]\`, obtén en una línea la suma de los precios mayores a 1000, aplicando un 10 % de descuento a cada uno.`,
        answer: `\`precios.filter { $0 > 1000 }.map { Double($0) * 0.9 }.reduce(0, +)\` da 5130.0. Las transformaciones se encadenan: cada una recibe el resultado de la anterior. \`+\` también sirve como closure.`,
      },
      { type: "h2", text: "Closures que recuerdan" },
      {
        type: "p",
        text: `Un closure puede usar variables que estaban a su alrededor cuando lo creaste: se dice que las **captura**. Es útil para contadores o callbacks, y es también la fuente de un problema de memoria que verás en la lección de ARC.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `var clics = 0
let registrarClic = { clics += 1 }   // captura la variable clics
registrarClic()
registrarClic()
print(clics)                         // 2`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: encadenar diez transformaciones en una sola línea «porque se puede». Si nadie del equipo entiende la línea al leerla, divídela en pasos con nombres (\`let pagadas = …\`, \`let totales = …\`). Además, buscar con \`contains\` dentro de un \`filter\` sobre arrays grandes es lentísimo: convierte antes en un \`Set\`.`,
      },
      {
        type: "check",
        question: `Una app de delivery recibe códigos de pedido como texto, algunos mal escritos, y necesita la lista de los que son números válidos. ¿Qué transformación usarías?`,
        options: [
          `\`map { Int($0) }\`, que devuelve \`[Int]\` y descarta los inválidos.`,
          `\`compactMap { Int($0) }\`, que convierte y descarta los inválidos.`,
          `\`filter { Int($0) }\`, que se queda con los textos que son números.`,
        ],
        answer: 1,
        explanation: `\`map\` devolvería \`[Int?]\` con \`nil\` mezclados. \`filter\` necesita un \`Bool\`, no un \`Int?\`. \`compactMap\` hace las dos cosas: convierte y se queda solo con los que funcionaron.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Hasta ahora trataste al texto como algo simple. Pero «🇦🇷» o «é» esconden sorpresas: Swift cuenta los caracteres como los ve una persona, no como los guarda la computadora. Es el tema de la próxima lección.`,
      },
    ],
    keyTakeaways: [
      "Un closure es código sin nombre que se pasa como valor; `$0` es su primer parámetro.",
      `\`map\` transforma, \`filter\` selecciona, \`reduce\` resume y \`sorted\` ordena.`,
      `\`compactMap\` convierte y descarta los \`nil\`; \`Dictionary(grouping:)\` agrupa.`,
      "Los closures capturan las variables de su alrededor.",
    ],
    practice: ["swift-orden-de-tareas-topologico"],
  },
  {
    slug: "swift-strings-y-caracteres",
    title: "Strings y caracteres",
    summary: "Cómo Swift maneja el texto: caracteres como los ve una persona, acentos y emojis, por qué no se indexa con enteros y cómo transformarlo.",
    skillId: "swift",
    level: "principiante",
    minutes: 8,
    module: "Colecciones y texto",
    objective: "recorrer, comparar y transformar texto con acentos y emojis sin romperlo.",
    blocks: [
      {
        type: "p",
        text: `Tu app limita los nombres de usuario a 10 caracteres. Una usuaria se llama «Zoë» y agrega una bandera, «Zoë🇦🇷». En otros lenguajes ese texto puede medir 4, 5 o hasta 8, según cómo se cuente. Swift responde lo que respondería una persona: 4.`,
      },
      {
        type: "term",
        term: "Character",
        definition: `en Swift, lo que una persona percibe como un solo símbolo: una letra, una letra con tilde, un emoji o una bandera, aunque por dentro ocupe varios códigos.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un collar de cuentas. Algunas cuentas son simples; otras son un dije armado con varias piezas pegadas, como una bandera hecha de dos letras especiales. Swift cuenta dijes completos, no piezas sueltas. Por eso «🇦🇷» mide 1, aunque esté hecho de dos códigos.`,
      },
      { type: "h2", text: "Un String es una colección de Character" },
      {
        type: "code",
        lang: "swift",
        code: `let nombre = "Zoë🇦🇷"
print(nombre.count)               // 4
print(nombre.utf8.count)          // 12: los bytes que ocupa guardado

for letra in nombre {
    print(letra)                  // Z, o, ë, 🇦🇷
}
print(nombre.uppercased())        // ZOË🇦🇷
print(nombre.hasPrefix("Zo"))     // true`,
      },
      {
        type: "p",
        text: `Como un \`String\` es una colección, todo lo que aprendiste funciona con él: \`for-in\`, \`filter\`, \`map\`, \`contains\`, \`reversed\`. Y cada elemento es un \`Character\`, que sabe responder cosas como \`isLetter\`, \`isNumber\` o \`isWhitespace\`.`,
      },
      {
        type: "check",
        question: `¿Cuánto vale \`"café".count\` en Swift?`,
        options: [
          "5, porque la é ocupa dos bytes y `count` cuenta bytes.",
          "4: Swift cuenta caracteres como los ve una persona.",
          "Depende de la computadora y de su configuración de idioma.",
        ],
        answer: 1,
        explanation: `La «é» es un solo \`Character\` aunque ocupe más de un byte guardada. \`count\` cuenta caracteres percibidos; si necesitas los bytes, existe \`.utf8.count\`.`,
      },
      { type: "h2", text: "Por qué no puedes escribir texto[3]" },
      {
        type: "p",
        text: `Como cada carácter puede ocupar un tamaño distinto, Swift no sabe dónde empieza el cuarto sin recorrer los tres anteriores. Para no esconder ese costo, \`texto[3]\` **no compila**. Tienes tres alternativas, según lo que necesites:`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let codigo = "AR-2026-XL"

let primero = codigo.first                 // Character?: "A"
let inicio = codigo.prefix(2)              // "AR"
let cuarto = codigo[codigo.index(codigo.startIndex, offsetBy: 3)] // "2"

let letras = Array(codigo)                 // [Character]: aquí sí letras[3]
let partes = codigo.split(separator: "-")  // ["AR", "2026", "XL"]
let anio = Int(partes[1])                  // 2026`,
      },
      {
        type: "list",
        items: [
          `\`first\`, \`last\`, \`prefix\` y \`suffix\` cubren la mayoría de los casos.`,
          `\`index(_:offsetBy:)\` avanza posiciones de forma explícita.`,
          `\`Array(texto)\` te da un array de caracteres si necesitas muchos accesos por número.`,
        ],
      },
      {
        type: "term",
        term: "Substring",
        definition: `un pedazo de un String que comparte la memoria del original, como los que devuelven \`split\` o \`prefix\`. Conviértelo con \`String(pedazo)\` si lo vas a guardar.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: guardar en una propiedad un \`Substring\` sacado de un texto enorme, como un archivo entero. Mientras ese pedacito exista, todo el texto original sigue en memoria. Conviértelo a \`String\` antes de guardarlo.`,
      },
      { type: "h2", text: "Comparar y transformar" },
      {
        type: "p",
        text: `Dos textos son iguales con \`==\` si tienen los mismos caracteres. Para ignorar mayúsculas, compara versiones en minúsculas. Y como un \`String\` es una colección, puedes invertirlo u ordenar sus letras y volver a armar un texto con \`String(...)\`.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let frase = "Anita lava la tina"
let limpia = frase.lowercased().filter { $0.isLetter }   // "anitalavalatina"
let esPalindromo = limpia == String(limpia.reversed())   // true

let firma = String("roma".sorted())                      // "amor"
print(firma == String("mora".sorted()))                  // true: anagramas

let mensaje = """
    Hola, \\(frase.count) caracteres.
    Texto de varias líneas.
    """`,
        caption: "Las triples comillas crean texto de varias líneas; la sangría del cierre se descuenta.",
      },
      {
        type: "try",
        prompt: `Escribe una expresión que cuente cuántas vocales tiene "Murciélago", sin importar mayúsculas ni tildes de la e. Pista: usa \`filter\` y un \`Set\` de vocales.`,
        answer: `\`let vocales: Set<Character> = ["a", "e", "é", "i", "o", "u"]\` y luego \`"Murciélago".lowercased().filter { vocales.contains($0) }.count\` da 5 (u, i, é, a, o).`,
      },
      {
        type: "check",
        question: `Una app de mensajería corta las vistas previas con \`Array(texto).prefix(20)\`, y otra con un método que cuenta bytes. ¿Cuál puede mostrar un emoji partido en un cuadrado raro?`,
        options: [
          "La que usa `Array(texto)`, porque Swift cuenta los emojis como varios caracteres sueltos.",
          "La que corta por bytes, porque puede cortar a mitad de un carácter que ocupa varios bytes.",
          "Ninguna: Swift no deja cortar un texto a mitad de un emoji, sea por bytes o por caracteres.",
        ],
        answer: 1,
        explanation: `\`Array(texto)\` trabaja con \`Character\` completos, así que nunca parte un emoji. Cortar por bytes puede dejar medio carácter, que se ve como un símbolo roto.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya manejas los tipos que trae Swift. Ahora vas a crear los tuyos: un \`Producto\`, un \`Pedido\`, un \`Carrito\`. En la próxima lección conocerás los structs, la herramienta favorita del lenguaje para modelar datos.`,
      },
    ],
    keyTakeaways: [
      `Un \`String\` es una colección de \`Character\`, y cada uno es un símbolo como lo ve una persona.`,
      `\`count\` cuenta caracteres reales: «🇦🇷» mide 1.`,
      `No se indexa con enteros: usa \`first\`, \`prefix\`, \`index(_:offsetBy:)\` o \`Array(texto)\`.`,
      `\`split\` y \`prefix\` devuelven \`Substring\`: conviértelo a \`String\` para guardarlo.`,
    ],
    practice: ["swift-palindromos-unicode", "swift-agrupar-anagramas"],
  },

  // ───────────────────────────── Tus propios tipos ─────────────────────────────
  {
    slug: "swift-structs-tipos-de-valor",
    title: "Structs: tipos de valor",
    summary: "Modela tus datos con structs: propiedades, inicializador automático, métodos mutating y por qué asignar un struct crea una copia.",
    skillId: "swift",
    level: "principiante",
    minutes: 8,
    module: "Tus propios tipos",
    objective: `modelar datos con un \`struct\`, agregarle métodos \`mutating\` y predecir qué pasa al copiarlo.`,
    blocks: [
      {
        type: "p",
        text: `Tu tienda maneja productos con nombre, precio y stock. Guardarlos en tres arrays separados funciona hasta que alguien ordena uno y se olvida de los otros: el precio de la yerba queda al lado del nombre del café. Lo que necesitas es un tipo propio que mantenga esos datos juntos.`,
      },
      {
        type: "term",
        term: "Struct",
        definition: `un tipo que defines tú para agrupar datos con nombre (propiedades) y las operaciones sobre ellos (métodos).`,
      },
      {
        type: "term",
        term: "Tipo de valor",
        definition: `un tipo que se copia al asignarlo o pasarlo a una función: cada variable tiene su propia copia independiente. Los structs lo son.`,
      },
      { type: "h2", text: "Tu primer struct" },
      {
        type: "code",
        lang: "swift",
        code: `struct Producto {
    let nombre: String
    var precio: Int
    var stock: Int = 0                        // valor por defecto
    var disponible: Bool { stock > 0 }        // propiedad calculada

    mutating func vender(_ unidades: Int) {
        stock -= unidades
    }
}

var yerba = Producto(nombre: "Yerba", precio: 3200)  // init automático
yerba.stock = 10
yerba.vender(3)
print(yerba.stock, yerba.disponible)               // 7 true`,
      },
      {
        type: "list",
        items: [
          `Swift crea solo un **inicializador** con todas las propiedades, en orden: \`Producto(nombre:precio:stock:)\`. Las que tienen valor por defecto se pueden omitir.`,
          `\`disponible\` no se guarda: se calcula cada vez que la lees.`,
          `\`mutating\` avisa que el método cambia el struct. Solo puede llamarse sobre un \`var\`.`,
        ],
      },
      {
        type: "check",
        question: `Declaras \`let cafe = Producto(nombre: "Café", precio: 5000, stock: 4)\` y escribes \`cafe.vender(1)\`. ¿Qué pasa?`,
        options: [
          "El stock baja a 3, porque `stock` es `var` aunque `cafe` sea `let`.",
          `No compila: \`cafe\` es \`let\`, y en un struct eso congela todas sus propiedades.`,
          `Compila, pero \`vender\` no hace nada porque el método trabaja sobre una copia de \`cafe\`.`,
        ],
        answer: 1,
        explanation: `Con structs, \`let\` hace inmutable el valor completo, incluidas las propiedades \`var\`. Por eso los métodos \`mutating\` exigen una variable.`,
      },
      { type: "h2", text: "Asignar es copiar" },
      {
        type: "p",
        text: `Esta es la idea más importante de la lección. Cuando asignas un struct a otra variable, o lo pasas a una función, Swift entrega una **copia**. Cambiar la copia no toca el original. \`Int\`, \`String\`, \`Array\` y \`Dictionary\` también son structs: por eso se comportaban así.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una fotocopia de un formulario. Si le das una fotocopia a tu compañero y él la llena con otros datos, tu original sigue intacto. Con un struct, cada variable tiene su propia hoja. Lo que verás en la próxima lección, las clases, son lo contrario: una sola hoja compartida.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `var original = Producto(nombre: "Té", precio: 1800, stock: 5)
var oferta = original          // copia
oferta.precio = 1500

print(original.precio)         // 1800: no cambió
print(oferta.precio)           // 1500`,
      },
      {
        type: "diagram",
        caption: "Al asignar un struct, cada variable queda con su propio valor independiente.",
        layout: "nested",
        root: {
          label: "Memoria de tu programa",
          children: [
            { label: "original", sub: "Té · $1800 · stock 5" },
            { label: "oferta", sub: "Té · $1500 · stock 5", highlight: true },
          ],
        },
      },
      {
        type: "p",
        text: `¿No es lento copiar todo? No: Swift usa un truco llamado **copy-on-write** en sus colecciones. Las dos variables comparten los datos hasta que una cambia; recién ahí se copia. Tú escribes código como si cada uno tuviera su copia, y pagas solo cuando hace falta.`,
      },
      {
        type: "try",
        prompt: `Escribe una función \`aplicarDescuento(_ p: Producto) -> Producto\` que devuelva el producto con un 10 % menos de precio. ¿Cambia el producto original que le pasaste?`,
        answer: `\`func aplicarDescuento(_ p: Producto) -> Producto { var nuevo = p; nuevo.precio = p.precio * 9 / 10; return nuevo }\`. El original no cambia: la función recibe una copia y devuelve otra.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Protege los datos con control de acceso: \`private(set) var stock\` permite leer el stock desde afuera, pero solo los métodos del propio struct pueden cambiarlo. Así nadie pone un stock negativo por error.`,
      },
      {
        type: "check",
        question: `En una app de carrito, la pantalla de resumen recibe una copia del struct \`Carrito\` y vacía sus productos para «limpiar». ¿Qué pasa con el carrito de la pantalla principal?`,
        options: [
          "Se vacía también, porque es el mismo carrito en memoria.",
          "No cambia: la pantalla de resumen trabajó con su propia copia.",
          "La app se cierra por modificar una copia de un struct en otra pantalla.",
        ],
        answer: 1,
        explanation: `Los structs se copian al pasarse. Esto evita una clase entera de errores: nadie puede cambiar tus datos «a tus espaldas» desde otra parte del código.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `A veces sí quieres que dos partes de la app vean exactamente el mismo objeto, como una única sesión de usuario. Para eso existen las clases, que funcionan al revés que los structs. Es el tema de la próxima lección.`,
      },
    ],
    keyTakeaways: [
      "Un struct agrupa propiedades y métodos en un tipo propio, con un inicializador automático.",
      "Asignar o pasar un struct crea una copia independiente.",
      `\`mutating\` marca los métodos que cambian el struct; un \`let\` congela todo el valor.`,
      "Copy-on-write hace que esas copias sean baratas hasta que algo cambia.",
    ],
  },
  {
    slug: "swift-clases-y-referencias",
    title: "Clases: tipos de referencia",
    summary: "Qué cambia con una clase: identidad compartida, inicializadores, herencia y final. Y cómo decidir entre class y struct.",
    skillId: "swift",
    level: "principiante",
    minutes: 8,
    module: "Tus propios tipos",
    objective: "explicar en qué se diferencia una clase de un struct y decidir cuál usar en cada caso.",
    blocks: [
      {
        type: "p",
        text: `Tu app de música tiene un reproductor. La pantalla principal, la barra de abajo y el widget de la pantalla bloqueada muestran la canción actual. Si cada uno tuviera su propia copia, al pausar en uno los otros seguirían «sonando». Aquí no quieres copias: quieres que todos miren **el mismo** reproductor.`,
      },
      {
        type: "term",
        term: "Clase",
        definition: `un tipo propio, parecido a un struct, cuyas instancias se comparten: al asignarla a otra variable, ambas apuntan al mismo objeto.`,
      },
      {
        type: "term",
        term: "Tipo de referencia",
        definition: `un tipo donde las variables guardan una «dirección» al objeto, no el objeto. Varias variables pueden apuntar al mismo.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Un struct es una fotocopia; una clase es un documento compartido en la nube. Si le pasas el enlace a tu compañero y él cambia algo, tú lo ves cambiado. No hay dos documentos: hay dos enlaces al mismo.`,
      },
      { type: "h2", text: "Una clase en código" },
      {
        type: "code",
        lang: "swift",
        code: `final class Reproductor {
    var cancion: String
    var sonando = false

    init(cancion: String) {          // las clases necesitan su init
        self.cancion = cancion
    }

    func alternar() { sonando.toggle() }   // sin mutating
}

let principal = Reproductor(cancion: "Gracias a la vida")
let widget = principal               // misma instancia, no una copia
widget.alternar()
print(principal.sonando)             // true`,
      },
      {
        type: "list",
        items: [
          `Las clases no reciben un inicializador automático: escribes \`init\` y asignas cada propiedad con \`self.\`.`,
          `Los métodos no llevan \`mutating\`: pueden cambiar el objeto aunque la variable sea \`let\`.`,
          `\`let\` fija a qué objeto apuntas, no su contenido.`,
        ],
      },
      {
        type: "check",
        question: `Con la clase \`Reproductor\`, haces \`let a = Reproductor(cancion: "X")\`, \`let b = a\` y luego \`b.cancion = "Y"\`. ¿Cuánto vale \`a.cancion\`?`,
        options: [
          `"X", porque \`b\` es una copia independiente.`,
          `"Y": \`a\` y \`b\` apuntan al mismo objeto.`,
          `No compila, porque \`b\` es \`let\` y no se puede cambiar.`,
        ],
        answer: 1,
        explanation: `Con clases, asignar comparte. Y \`let\` solo impide que \`b\` pase a apuntar a otro reproductor; el contenido del objeto sí se puede cambiar.`,
      },
      { type: "h2", text: "Identidad y herencia" },
      {
        type: "p",
        text: `Como varias variables pueden apuntar al mismo objeto, las clases tienen **identidad**: \`===\` pregunta «¿son el mismo objeto?», no «¿tienen los mismos datos?». Además, una clase puede **heredar** de otra y redefinir sus métodos con \`override\`.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `class Notificacion {
    func texto() -> String { "Tienes un aviso" }
}
final class NotificacionPago: Notificacion {
    override func texto() -> String { "Recibiste un pago" }
}

let a = Reproductor(cancion: "X")
let b = Reproductor(cancion: "X")
print(a === b)          // false: mismos datos, distintos objetos`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Marca tus clases como \`final\` salvo que las diseñes para heredar. Nadie podrá heredar por accidente y el compilador puede generar código más rápido. En Swift, la herencia se usa poco: los protocolos, que verás pronto, cubren casi todos esos casos.`,
      },
      { type: "h2", text: "Cómo decidir" },
      {
        type: "compare",
        caption: "struct o class: la recomendación de Apple es empezar con struct",
        columns: ["struct", "class"],
        rows: [
          { label: "Al asignar", values: ["Se copia", "Se comparte"] },
          { label: "Identidad (===)", values: ["No tiene", "Sí"] },
          { label: "Herencia", values: ["No", "Sí"] },
          { label: "Ejemplos típicos", values: ["Producto, Pedido, Dirección", "Reproductor, conexión, modelo de pantalla compartido"] },
        ],
      },
      {
        type: "p",
        text: `La regla práctica: **empieza con \`struct\`**. Pasa a \`class\` cuando necesites que varias partes vean el mismo objeto, cuando uses frameworks de Apple que lo exigen (como \`UIViewController\` en UIKit), o cuando el objeto representa algo único, como una conexión abierta.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico de quien viene de Java o C#: hacer todo con clases por costumbre. Llegan los cambios «fantasma»: una pantalla modifica un pedido y otra lo ve alterado sin saber por qué. Con structs, ese error no puede pasar.`,
      },
      {
        type: "try",
        prompt: `Para cada caso, decide struct o class: (1) la dirección de envío de un pedido, (2) la sesión del usuario conectado que usan todas las pantallas, (3) un mensaje de chat.`,
        answer: `(1) struct: es un dato; si alguien la edita en un formulario, no debería cambiar pedidos viejos. (2) class: todas las pantallas deben ver la misma sesión. (3) struct: un mensaje es un valor que no cambia.`,
      },
      {
        type: "check",
        question: `En una app bancaria, la pantalla de transferencia recibe la \`Cuenta\` y resta el monto de su saldo para mostrar una vista previa. Al volver, el saldo del inicio también bajó, aunque la transferencia no se hizo. ¿Qué probablemente es \`Cuenta\`?`,
        options: [
          `Un struct, porque los structs comparten los mismos datos entre todas las pantallas.`,
          `Una clase: la vista previa modificó el mismo objeto que usa el inicio.`,
          `Un enum con valores asociados que guarda el saldo de cada pantalla.`,
        ],
        answer: 1,
        explanation: `Ese cambio «a distancia» es el sello de un tipo de referencia. Con un struct, la vista previa habría trabajado sobre su copia y el inicio seguiría intacto.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Structs y clases agrupan datos que van juntos. Pero ¿cómo modelas algo que es **una cosa u otra**, como un pago que está pendiente, aprobado o rechazado? La respuesta son los enums de Swift, mucho más potentes que en otros lenguajes.`,
      },
    ],
    keyTakeaways: [
      "Una clase se comparte al asignarla: varias variables pueden apuntar al mismo objeto.",
      `Las clases necesitan un \`init\` propio y \`let\` no impide cambiar su contenido.`,
      `\`===\` compara identidad; marca las clases \`final\` si no son para heredar.`,
      "Empieza con struct y usa class cuando necesites identidad compartida.",
    ],
  },
  {
    slug: "swift-enums-con-valores-asociados",
    title: "Enums con valores asociados",
    summary: "Modela estados que se excluyen con enums: casos simples, valores asociados con datos y un switch que te obliga a manejarlos todos.",
    skillId: "swift",
    level: "intermedio",
    minutes: 8,
    module: "Tus propios tipos",
    objective: `modelar estados que se excluyen con un \`enum\` y manejarlos todos con un \`switch\` exhaustivo.`,
    blocks: [
      {
        type: "p",
        text: `Un pago puede estar pendiente, aprobado (con un número de operación) o rechazado (con un motivo). Si lo modelas con un struct con \`estado: String\`, \`numeroOperacion: Int?\` y \`motivo: String?\`, nada impide un pago «aprobado» con motivo de rechazo, o un estado escrito «aprovado». Necesitas un tipo donde los estados imposibles no se puedan ni escribir.`,
      },
      {
        type: "term",
        term: "Enum (enumeración)",
        definition: `un tipo con una lista cerrada de casos posibles. Un valor del enum es siempre exactamente uno de esos casos.`,
      },
      {
        type: "term",
        term: "Valor asociado",
        definition: `un dato que acompaña a un caso concreto de un enum, como el motivo de un pago rechazado. Cada caso puede llevar datos distintos.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un semáforo: siempre está en rojo, amarillo o verde, nunca en dos a la vez ni en «violeta». Un enum de Swift es un semáforo donde, además, cada luz puede traer una nota pegada: el verde dice cuántos segundos dura, el rojo dice por qué se detuvo el tránsito.`,
      },
      { type: "h2", text: "Casos simples y valores crudos" },
      {
        type: "code",
        lang: "swift",
        code: `enum Moneda: String, CaseIterable {
    case ars, clp, mxn, usd
}

let elegida = Moneda.mxn
print(elegida.rawValue)                  // "mxn"
let otra = Moneda(rawValue: "clp")       // Moneda?: .clp
print(Moneda.allCases.count)             // 4`,
      },
      {
        type: "p",
        text: `\`: String\` le da a cada caso un **valor crudo** (\`rawValue\`), útil para guardarlo o mandarlo a un servidor. Crear un caso desde un texto devuelve un optional, porque el texto puede no coincidir con ningún caso. \`CaseIterable\` te regala \`allCases\`, la lista de todos los casos.`,
      },
      {
        type: "check",
        question: `Un servidor manda la moneda como "eur" y tu código hace \`Moneda(rawValue: "eur")\`. ¿Qué obtienes?`,
        options: [
          "Un error de compilación, porque \"eur\" no está en el enum.",
          `\`nil\`, porque "eur" no es ningún caso del enum.`,
          `\`Moneda.usd\`, el primer caso, que actúa como valor por defecto.`,
        ],
        answer: 1,
        explanation: `El texto viene de afuera y puede no coincidir, así que el resultado es \`Moneda?\`. Tu código debe decidir qué hacer con una moneda desconocida, igual que con cualquier optional.`,
      },
      { type: "h2", text: "Casos con datos" },
      {
        type: "code",
        lang: "swift",
        code: `enum EstadoPago {
    case pendiente
    case aprobado(operacion: Int)
    case rechazado(motivo: String)
}

func mensaje(para estado: EstadoPago) -> String {
    switch estado {
    case .pendiente: "Procesando tu pago…"
    case .aprobado(let operacion): "¡Listo! Operación \\(operacion)"
    case .rechazado(let motivo): "No se pudo cobrar: \\(motivo)"
    }
}
print(mensaje(para: .rechazado(motivo: "fondos insuficientes")))`,
      },
      {
        type: "p",
        text: `Cada caso lleva solo los datos que le corresponden: es imposible tener un número de operación en un pago rechazado. En el \`switch\`, \`let operacion\` saca el dato del caso. Como Swift ya sabe que el valor es \`EstadoPago\`, puedes escribir \`.pendiente\` sin el nombre del tipo.`,
      },
      {
        type: "diagram",
        caption: "Un EstadoPago es exactamente uno de tres casos, y cada caso trae sus propios datos.",
        layout: "nested",
        root: {
          label: "EstadoPago",
          children: [
            { label: ".pendiente", sub: "sin datos" },
            { label: ".aprobado", sub: "operacion: Int", highlight: true },
            { label: ".rechazado", sub: "motivo: String" },
          ],
        },
      },
      { type: "h2", text: "El switch exhaustivo te cuida" },
      {
        type: "p",
        text: `Si mañana agregas \`case reembolsado\` al enum, todos los \`switch\` que no lo manejan dejan de compilar. El compilador te lleva de la mano a cada lugar que debes actualizar. Por eso conviene **no** usar \`default\` con tus propios enums: perderías ese aviso.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: modelar estados con texto (\`estado == "aprobado"\`) o con varios \`Bool\` (\`estaCargando\`, \`huboError\`). Aparecen combinaciones imposibles, como cargando y con error a la vez. Un enum con un caso por estado elimina ese problema de raíz.`,
      },
      {
        type: "try",
        prompt: `Modela con un enum los comandos de un inventario: agregar un producto con una cantidad, quitar un producto con una cantidad y consultar un producto. Luego escribe la firma de una función que reciba una línea de texto y devuelva el comando, o \`nil\` si la línea es inválida.`,
        answer: `\`enum Comando { case agregar(String, Int); case quitar(String, Int); case consultar(String) }\` y \`func parsear(_ linea: String) -> Comando?\`. Dentro, separas con \`split\`, revisas la primera palabra con un \`switch\` y conviertes la cantidad con \`Int(...)\`.`,
      },
      {
        type: "check",
        question: `Una app de delivery muestra el estado del pedido con dos variables: \`enCamino: Bool\` y \`entregado: Bool\`. Un bug hace que aparezca «en camino» y «entregado» a la vez. ¿Cuál es la mejor solución?`,
        options: [
          "Agregar un `if` que revise que no estén las dos en `true` antes de mostrar el estado.",
          `Reemplazarlas por un enum \`EstadoPedido\` con casos \`.preparando\`, \`.enCamino\` y \`.entregado\`.`,
          "Usar un `String` con el nombre del estado, como \"en camino\" o \"entregado\", en una sola variable.",
        ],
        answer: 1,
        explanation: `Con dos \`Bool\` hay cuatro combinaciones y una no tiene sentido. Con un enum, el pedido está en un solo estado a la vez y el compilador lo garantiza. Un \`String\` permitiría errores de tipeo.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya tienes structs, clases y enums. ¿Qué pasa si quieres que tipos distintos compartan una capacidad, como «se puede enviar por notificación»? Para eso existen los protocolos, el tema de la próxima lección.`,
      },
    ],
    keyTakeaways: [
      "Un enum tiene una lista cerrada de casos y su valor es siempre exactamente uno.",
      `Los valores crudos (\`rawValue\`) sirven para guardar o enviar el caso como texto o número.`,
      "Los valores asociados dan a cada caso sus propios datos y vuelven imposibles los estados inválidos.",
      `Evita \`default\` en tus enums para que el compilador te avise al agregar casos.`,
    ],
    practice: ["swift-inventario-con-enums"],
  },
  {
    slug: "swift-protocolos-contratos-y-extensiones",
    title: "Protocolos y extensiones",
    summary: "Define contratos con protocolos, haz que structs y clases los cumplan, agrega comportamiento con extensiones y prueba con implementaciones falsas.",
    skillId: "swift",
    level: "intermedio",
    minutes: 9,
    module: "Tus propios tipos",
    objective: "definir un protocolo, hacer que varios tipos lo cumplan y agregar comportamiento con extensiones.",
    blocks: [
      {
        type: "p",
        text: `Tu app avisa a los usuarios por correo, por notificación push y por SMS. El código que decide «hay que avisar» no debería saber cómo funciona cada canal. Y en los tests, no quieres mandar correos de verdad. Necesitas describir **qué** hace un notificador, sin atarte a **cuál** es.`,
      },
      {
        type: "term",
        term: "Protocolo",
        definition: `una lista de requisitos (propiedades y métodos) que un tipo se compromete a cumplir. Describe una capacidad, no cómo se implementa.`,
      },
      {
        type: "term",
        term: "Conformar un protocolo",
        definition: `declarar que un tipo cumple un protocolo e implementar todos sus requisitos. El compilador revisa que no falte ninguno.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un enchufe de pared. No le importa si conectas una lámpara, un cargador o una licuadora: solo exige que la ficha tenga la forma correcta. Un protocolo es la forma del enchufe; cada tipo que lo conforma es un aparato distinto que encaja.`,
      },
      { type: "h2", text: "Definir y cumplir un contrato" },
      {
        type: "code",
        lang: "swift",
        code: `protocol Notificador {
    var canal: String { get }
    func enviar(_ mensaje: String, a usuario: String)
}

struct NotificadorEmail: Notificador {
    let canal = "email"
    func enviar(_ mensaje: String, a usuario: String) {
        print("Correo a \\(usuario): \\(mensaje)")
    }
}

func avisarPago(con notificador: some Notificador) {
    notificador.enviar("Recibimos tu pago", a: "ana@ejemplo.com")
}`,
      },
      {
        type: "p",
        text: `\`{ get }\` pide una propiedad que se pueda leer. \`avisarPago\` acepta \`some Notificador\`: cualquier tipo que cumpla el protocolo. Funciona igual con correo, push o un notificador falso para tests. En la próxima lección verás en detalle qué significa \`some\`.`,
      },
      {
        type: "check",
        question: `Declaras \`struct NotificadorSMS: Notificador\` pero solo escribes la propiedad \`canal\`, sin el método \`enviar\`. ¿Qué pasa?`,
        options: [
          "Compila, y `enviar` no hace nada hasta que lo implementes.",
          "No compila: el tipo no cumple todos los requisitos del protocolo.",
          "Compila, pero la app se cierra al llamar a `enviar` por primera vez.",
        ],
        answer: 1,
        explanation: `Conformar un protocolo es una promesa que el compilador verifica. Si falta un requisito, te dice exactamente cuál y hasta ofrece agregar el esqueleto.`,
      },
      { type: "h2", text: "Protocolos que ya conoces sin saberlo" },
      {
        type: "p",
        text: `La biblioteca de Swift está llena de protocolos. Lo mejor: para structs y enums, el compilador puede escribir la implementación por ti si todas sus propiedades ya los cumplen.`,
      },
      {
        type: "list",
        items: [
          `\`Equatable\`: permite comparar con \`==\`.`,
          `\`Hashable\`: permite usarlo como clave de diccionario o elemento de un \`Set\`.`,
          `\`Comparable\`: permite ordenar con \`<\` y \`sorted()\`.`,
          `\`Codable\`: permite convertirlo a JSON y desde JSON.`,
        ],
      },
      {
        type: "code",
        lang: "swift",
        code: `struct Etiqueta: Hashable, Codable {
    let nombre: String
    let color: String
}

let favoritas: Set<Etiqueta> = [Etiqueta(nombre: "urgente", color: "rojo")]
print(Etiqueta(nombre: "urgente", color: "rojo") == favoritas.first)  // true`,
        caption: "Basta con declarar Hashable y Codable: el compilador genera ==, el hash y la conversión a JSON.",
      },
      { type: "h2", text: "Extensiones: agregar sin tocar el original" },
      {
        type: "p",
        text: `Una \`extension\` agrega métodos, propiedades calculadas o conformidades a un tipo que ya existe, incluso a \`String\` o \`Int\`. Si extiendes un **protocolo**, puedes dar una implementación por defecto que reciben gratis todos los tipos que lo cumplen.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `extension Int {
    var enPesos: String { "$\\(self)" }
}
print(1500.enPesos)                     // $1500

extension Notificador {
    func enviarBienvenida(a usuario: String) {   // gratis para todos
        enviar("¡Bienvenido a la app!", a: usuario)
    }
}`,
      },
      {
        type: "term",
        term: "Doble de prueba (fake)",
        definition: `una implementación falsa de una dependencia, usada en tests para no tocar servicios reales como el correo o la red.`,
      },
      {
        type: "try",
        prompt: `Escribe un \`NotificadorFalso\` que cumpla \`Notificador\` y, en lugar de enviar, guarde los mensajes en un array para poder revisarlos en un test. ¿Debe ser struct o clase?`,
        answer: `\`final class NotificadorFalso: Notificador { let canal = "falso"; var enviados: [String] = []; func enviar(_ m: String, a u: String) { enviados.append(m) } }\`. Una clase simplifica: el método puede modificar \`enviados\` sin \`mutating\` y el test ve el mismo objeto que usó el código.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: crear un protocolo enorme con veinte métodos «por si acaso». Cada tipo que lo cumpla, incluidos los fakes, tendrá que implementarlos todos. Diseña protocolos pequeños, con lo que el código que los usa realmente necesita.`,
      },
      {
        type: "check",
        question: `Tu pantalla de checkout depende de \`ServicioPagos\`, una clase que llama a la pasarela real. Los tests cobran de verdad y son lentos. ¿Qué cambio resuelve el problema?`,
        options: [
          "Agregar un `if` dentro de `ServicioPagos` que detecte si se está ejecutando un test y, en ese caso, no cobre.",
          "Hacer que checkout dependa de un protocolo Pasarela y, en los tests, pasarle una implementación falsa.",
          "Borrar los tests de checkout y probar los pagos a mano antes de cada versión.",
        ],
        answer: 1,
        explanation: `Depender de un protocolo en lugar de una clase concreta permite cambiar la implementación según el contexto: la real en la app, una falsa e instantánea en los tests y otra con datos de ejemplo en las vistas previas.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Viste \`some Notificador\` sin detenerte. En la próxima lección vas a entender los genéricos, la diferencia entre \`some\` y \`any\`, y cómo escribir una función que sirve para muchos tipos sin perder seguridad.`,
      },
    ],
    keyTakeaways: [
      "Un protocolo describe una capacidad; el compilador verifica que cada tipo cumpla todos sus requisitos.",
      `Para structs y enums, \`Equatable\`, \`Hashable\` y \`Codable\` se generan solos.`,
      "Las extensiones agregan comportamiento a tipos existentes y pueden dar implementaciones por defecto a un protocolo.",
      "Depender de protocolos pequeños permite usar implementaciones falsas en los tests.",
    ],
  },
  {
    slug: "swift-genericos-some-y-any",
    title: "Genéricos, some y any",
    summary: "Escribe funciones y tipos que sirven para muchos tipos con genéricos, agrega restricciones y decide entre some y any.",
    skillId: "swift",
    level: "intermedio",
    minutes: 9,
    module: "Tus propios tipos",
    objective: `escribir una función genérica con restricciones y elegir entre \`some\` y \`any\`.`,
    blocks: [
      {
        type: "p",
        text: `Escribiste una función que devuelve el mayor de dos enteros. Ahora necesitas lo mismo para precios con decimales y para fechas. Copiar la función tres veces con distinto tipo funciona, pero cada arreglo hay que repetirlo tres veces. ¿Y si la función pudiera decir «sirvo para cualquier tipo que se pueda comparar»?`,
      },
      {
        type: "term",
        term: "Genérico",
        definition: `código que usa un tipo marcador, como \`T\`, en lugar de un tipo concreto. Quien lo usa decide qué tipo real ocupa ese lugar.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un molde para tortas. El molde define la forma, pero no si la torta es de chocolate o de vainilla: eso lo decides al usarlo. Un genérico es ese molde. Y una restricción es la etiqueta del molde: «sirve para masas que se puedan hornear».`,
      },
      { type: "h2", text: "Una función, muchos tipos" },
      {
        type: "code",
        lang: "swift",
        code: `func mayor<T: Comparable>(_ a: T, _ b: T) -> T {
    a > b ? a : b
}

print(mayor(3, 9))              // 9
print(mayor(19.9, 4.5))         // 19.9
print(mayor("pera", "manzana")) // pera (orden alfabético)`,
      },
      {
        type: "p",
        text: `\`<T: Comparable>\` declara un tipo marcador \`T\` con una **restricción**: tiene que cumplir \`Comparable\`. Gracias a eso, dentro de la función puedes usar \`>\`. Si alguien intenta llamarla con un tipo que no se puede comparar, el error aparece al compilar, no al ejecutar.`,
      },
      {
        type: "term",
        term: "Restricción",
        definition: `un requisito sobre el tipo marcador de un genérico, como «debe cumplir Comparable». Habilita usar las capacidades de ese protocolo.`,
      },
      {
        type: "check",
        question: `Tienes \`func mayor<T: Comparable>(_ a: T, _ b: T) -> T\`. ¿Qué pasa con \`mayor(3, "tres")\`?`,
        options: [
          "Devuelve \"tres\", porque los textos son mayores.",
          `No compila: \`a\` y \`b\` deben ser del mismo tipo \`T\`.`,
          "Convierte el 3 en texto y compara.",
        ],
        answer: 1,
        explanation: `El mismo \`T\` aparece en los dos parámetros, así que ambos deben ser del mismo tipo. Swift no convierte entre tipos por su cuenta.`,
      },
      { type: "h2", text: "Tipos genéricos" },
      {
        type: "p",
        text: `También puedes crear tipos genéricos. De hecho, ya los usaste: \`Array<Element>\`, \`Dictionary<Key, Value>\` y \`Optional<Wrapped>\` lo son. \`[Int]\` es solo una forma corta de escribir \`Array<Int>\`.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `struct Pila<Elemento> {
    private var items: [Elemento] = []
    mutating func apilar(_ x: Elemento) { items.append(x) }
    mutating func desapilar() -> Elemento? { items.popLast() }
}

var historial = Pila<String>()
historial.apilar("inicio")
historial.apilar("carrito")
print(historial.desapilar() ?? "-")   // carrito`,
        caption: "Una pila de pantallas visitadas: la última que entra es la primera que sale, como el botón «atrás».",
      },
      { type: "h2", text: "some y any" },
      {
        type: "p",
        text: `Cuando un parámetro o resultado es «algo que cumple un protocolo», tienes dos opciones. \`some Notificador\` significa «un tipo concreto, siempre el mismo, que el compilador conoce». \`any Notificador\` significa «una caja que puede contener cualquier notificador, distinto cada vez».`,
      },
      {
        type: "compare",
        caption: "some frente a any",
        columns: ["some Protocolo", "any Protocolo"],
        rows: [
          { label: "Qué tipo hay dentro", values: ["Uno concreto y fijo", "Cualquiera, puede variar"] },
          { label: "Mezclar tipos en un array", values: ["No", "Sí: [any Notificador]"] },
          { label: "Rendimiento", values: ["El compilador optimiza", "Un pequeño costo extra"] },
          { label: "Cuándo usarlo", values: ["Por defecto", "Cuando de verdad necesitas mezclar"] },
        ],
      },
      {
        type: "code",
        lang: "swift",
        code: `// Distintos tipos en una misma lista: necesitas any
let canales: [any Notificador] = [NotificadorEmail(), NotificadorPush()]  // dos tipos distintos
for c in canales { c.enviar("Mantenimiento a las 22 h", a: "todos") }

// Un único tipo conocido: some alcanza y es más eficiente
func avisar(_ n: some Notificador) { n.enviar("Hola", a: "ana") }`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: escribir genéricos para todo desde el primer día. Una función genérica con cinco restricciones para un solo uso es más difícil de leer que una concreta. Empieza concreto y generaliza cuando aparezca el segundo caso real.`,
      },
      {
        type: "try",
        prompt: `Escribe una función genérica \`contar\` que reciba un array de cualquier tipo que se pueda usar como clave de diccionario y devuelva cuántas veces aparece cada elemento.`,
        answer: `\`func contar<T: Hashable>(_ items: [T]) -> [T: Int] { var c: [T: Int] = [:]; for x in items { c[x, default: 0] += 1 }; return c }\`. La restricción es \`Hashable\` porque las claves de un diccionario deben serlo.`,
      },
      {
        type: "check",
        question: `En una app de pagos, la configuración decide al ejecutar si usar la pasarela de Mercado Pago o la de Stripe, y guarda la elegida en una propiedad. ¿Cómo declaras esa propiedad?`,
        options: [
          `\`var pasarela: some Pasarela\`, porque \`some\` siempre es más eficiente y acepta cualquiera de las dos.`,
          `\`var pasarela: any Pasarela\`, porque el tipo concreto se elige al ejecutar y puede ser uno u otro.`,
          `\`var pasarela: Pasarela<T>\`, con \`T\` elegido por la configuración al arrancar.`,
        ],
        answer: 1,
        explanation: `\`some\` exige un único tipo conocido al compilar. Aquí el tipo depende de una decisión en tiempo de ejecución, así que hace falta la caja flexible de \`any\`.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya puedes diseñar tus propios tipos con todas las herramientas de Swift. Ahora toca lo que pasa cuando algo sale mal: un archivo que no existe, un saldo insuficiente, una red caída. En la próxima lección verás cómo Swift maneja los errores.`,
      },
    ],
    keyTakeaways: [
      "Un genérico usa un tipo marcador que se reemplaza por un tipo real al usarlo.",
      "Las restricciones, como `T: Comparable`, habilitan capacidades y se verifican al compilar.",
      `\`Array\`, \`Dictionary\` y \`Optional\` son tipos genéricos.`,
      `Usa \`some\` por defecto y \`any\` cuando necesites mezclar tipos distintos.`,
    ],
  },

  // ───────────────────────────── Cuando algo falla ─────────────────────────────
  {
    slug: "swift-errores-throws-y-do-catch",
    title: "Errores: throws, try y do-catch",
    summary: "Lanza errores con datos, captúralos con do-catch, limpia con defer y elige entre optional, throws y Result según el caso.",
    skillId: "swift",
    level: "intermedio",
    minutes: 9,
    module: "Cuando algo falla",
    objective: `lanzar errores con datos, capturarlos con \`do-catch\`, limpiar con \`defer\` y elegir entre optional, \`throws\` y \`Result\`.`,
    blocks: [
      {
        type: "p",
        text: `Un usuario intenta transferir $50.000 y la operación falla. ¿Fue por saldo insuficiente, por una cuenta bloqueada o por un monto negativo? Si tu función solo devuelve \`nil\`, la app solo puede decir «algo salió mal». El usuario necesita saber qué pasó para poder resolverlo.`,
      },
      {
        type: "term",
        term: "Error",
        definition: `en Swift, un valor que describe por qué falló una operación. Cualquier tipo que cumpla el protocolo \`Error\` sirve; lo habitual es un enum.`,
      },
      {
        type: "term",
        term: "Lanzar (throw)",
        definition: `interrumpir una función y entregar un error a quien la llamó, en lugar de un resultado normal.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un pedido a una cocina. Si falta un ingrediente, el cocinero no manda un plato vacío: vuelve y avisa «no hay tomate». Tú decides qué hacer: cambiar el plato o avisarle al cliente. \`throw\` es ese aviso, y \`catch\` es quien lo recibe y decide.`,
      },
      { type: "h2", text: "Lanzar y capturar" },
      {
        type: "code",
        lang: "swift",
        code: `enum ErrorTransferencia: Error {
    case montoInvalido
    case saldoInsuficiente(faltan: Int)
}

func transferir(_ monto: Int, saldo: Int) throws -> Int {
    guard monto > 0 else { throw ErrorTransferencia.montoInvalido }
    guard monto <= saldo else {
        throw ErrorTransferencia.saldoInsuficiente(faltan: monto - saldo)
    }
    return saldo - monto
}`,
      },
      {
        type: "p",
        text: `\`throws\` en la firma avisa que la función puede fallar. Quien la llama **debe** escribir \`try\`, así cada punto de fallo queda visible al leer el código. Para manejar el error, envuelves la llamada en \`do-catch\`:`,
      },
      {
        type: "code",
        lang: "swift",
        code: `do {
    let nuevoSaldo = try transferir(50_000, saldo: 30_000)
    print("Listo. Te quedan \\(nuevoSaldo)")
} catch ErrorTransferencia.saldoInsuficiente(let faltan) {
    print("Te faltan $\\(faltan)")
} catch {
    print("No se pudo transferir: \\(error)")   // cualquier otro error
}`,
      },
      {
        type: "diagram",
        caption: "Si una línea con try falla, el resto del do se salta y el error va al primer catch que coincida.",
        layout: "flow",
        nodes: [
          { label: "do", sub: "try transferir(...)" },
          { label: "throw", sub: "saldoInsuficiente", highlight: true },
          { label: "catch", sub: "el que coincide" },
          { label: "Sigue el programa", sub: "después del do-catch" },
        ],
      },
      {
        type: "check",
        question: `Llamas a \`transferir(100, saldo: 500)\` sin \`try\`. ¿Qué pasa?`,
        options: [
          "Funciona normalmente, porque el monto es válido y no hay nada que pueda fallar.",
          `No compila: una función marcada con \`throws\` exige \`try\` al llamarla.`,
          "Compila, y si falla devuelve `nil` en lugar del resultado.",
        ],
        answer: 1,
        explanation: `El compilador no mira si en este caso concreto fallaría: la firma dice que puede fallar, así que exige \`try\`. Es lo que hace que ningún fallo pase inadvertido.`,
      },
      { type: "h2", text: "try?, try! y defer" },
      {
        type: "list",
        items: [
          `\`try?\` convierte el resultado en optional: \`nil\` si falla. Úsalo cuando el motivo no importa.`,
          `\`try!\` cierra la app si falla. Igual que \`!\`, solo para lo que de verdad es imposible.`,
          `Si tu función no maneja el error, márcala también \`throws\` y usa \`try\`: el error sube a quien la llamó.`,
        ],
      },
      {
        type: "p",
        text: `\`defer\` programa un bloque para que se ejecute **al salir** del ámbito, pase lo que pase: por un \`return\`, por un error o por llegar al final. Es la forma de no olvidarte de cerrar un archivo o apagar un indicador de carga.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `func cargarReporte() throws -> String {
    mostrarCargando(true)
    defer { mostrarCargando(false) }     // se ejecuta aunque haya error
    let datos = try leerArchivo("reporte.csv")
    return datos.uppercased()
}`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Desde Swift 6 puedes declarar exactamente qué error lanza una función: \`throws(ErrorTransferencia)\`. Así el \`catch\` ya sabe el tipo. Sirve para código interno con errores cerrados; en APIs que otros usan, un \`throws\` simple da más libertad para agregar errores después.`,
      },
      { type: "h2", text: "Optional, throws o Result" },
      {
        type: "compare",
        caption: "Elige según cuánta información necesita quien llama",
        columns: ["Cómo se escribe", "Cuándo usarlo"],
        rows: [
          { label: "Optional", values: ["T?", "Solo importa si hay o no hay valor"] },
          { label: "throws", values: ["throws -> T", "Importa por qué falló"] },
          { label: "Result", values: ["Result<T, E>", "Necesitas guardar el éxito o el error como un valor"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: escribir \`catch { }\` vacío para que compile. El error desaparece y nadie se entera de que los pagos fallan. Como mínimo, regístralo; si no puedes manejarlo ahí, deja que suba con \`throws\`.`,
      },
      {
        type: "try",
        prompt: `Una función \`leerConfig()\` lanza un error si el archivo no existe. Si falta, tu app debe usar una configuración por defecto, sin importar el motivo. Escríbelo en una línea.`,
        answer: `\`let config = (try? leerConfig()) ?? Config.porDefecto\`. \`try?\` convierte el fallo en \`nil\` y \`??\` pone el valor por defecto. Aquí está bien perder el motivo porque no cambia la decisión.`,
      },
      {
        type: "check",
        question: `En una app bancaria, el botón «Pagar» llama a \`try? pagar(factura)\` y no muestra nada si da \`nil\`. Los usuarios se quejan de pagos que «no hacen nada». ¿Qué cambiarías?`,
        options: [
          `Cambiar \`try?\` por \`try!\` para que el error sea más visible y el usuario sepa que falló.`,
          `Usar \`do-catch\` y mostrar un mensaje distinto según el error (saldo, red, factura vencida).`,
          "Reintentar el pago en un bucle hasta que funcione, así el usuario no tiene que volver a tocar.",
        ],
        answer: 1,
        explanation: `\`try?\` tira justo la información que el usuario necesita. \`try!\` cerraría la app, y reintentar a ciegas puede cobrar dos veces. Con \`do-catch\` explicas qué pasó y qué puede hacer.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Hay un tipo de problema que no lanza errores: una pantalla que cierras y queda en memoria para siempre. En la próxima lección verás cómo Swift libera memoria con ARC y cómo evitar las fugas más comunes.`,
      },
    ],
    keyTakeaways: [
      `\`throws\` avisa que una función puede fallar y \`try\` marca cada llamada que puede hacerlo.`,
      `\`do-catch\` maneja el error, y un \`catch\` puede extraer los datos del caso.`,
      `\`defer\` garantiza la limpieza al salir, haya error o no.`,
      `Optional si solo importa si hay valor, \`throws\` si importa el motivo, \`Result\` para guardarlo.`,
    ],
  },
];

export default lessons;
