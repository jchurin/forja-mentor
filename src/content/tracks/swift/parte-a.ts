import type { Lesson } from "../../types";

/** Swift: Primeros pasos, Valores que pueden faltar y el inicio de Colecciones y texto (lecciones 1–8). Ver docs/curriculum/swift.md */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "swift-que-es-y-tu-primer-programa",
    title: "Qué es Swift y tu primer programa",
    summary: "Dónde se usa Swift, qué lo hace distinto y cómo crear, compilar y ejecutar tu primer programa con Swift Package Manager.",
    skillId: "swift",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: `explicar dónde se usa Swift, crear un proyecto con \`swift package init\` y ejecutarlo con \`swift run\`.`,
    blocks: [
      {
        type: "p",
        text: `Abres la app de tu banco en el iPhone, pagas con el reloj o pides comida desde una tablet. Muchas de esas apps están escritas en Swift, el lenguaje que creó Apple para sus dispositivos. Quieres hacer la tuya, pero no sabes por dónde empezar ni qué instalar.`,
      },
      {
        type: "p",
        text: `Swift nació para reemplazar a Objective-C, un lenguaje viejo donde un pequeño descuido podía cerrar la app de golpe. Su meta es que el compilador encuentre esos errores antes de que la app llegue a la gente. Hoy además es de código abierto: corre en Linux y Windows, y se usa también para servidores.`,
      },
      {
        type: "term",
        term: "Compilador",
        definition: `el programa que traduce tu código, antes de ejecutarlo, al idioma que entiende la computadora. En el camino revisa que no haya errores.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en el compilador como un corrector muy exigente que lee todo tu texto antes de publicarlo. Si escribiste algo ambiguo, no te deja imprimir hasta que lo aclares. Molesta un poco al principio, pero evita que tus lectores, los usuarios, encuentren el error por ti.`,
      },
      { type: "h2", text: "Las herramientas" },
      {
        type: "p",
        text: `Para apps de Apple vas a usar **Xcode**, el editor oficial, que solo funciona en Mac y trae simuladores de iPhone. Para aprender el lenguaje alcanza con la terminal: en Mac, Swift viene con Xcode; en Linux o Windows se instala desde \`swift.org\`. Compruébalo con \`swift --version\`.`,
      },
      {
        type: "term",
        term: "Swift Package Manager (SwiftPM)",
        definition: `la herramienta oficial que crea proyectos, descarga librerías de otras personas, compila y ejecuta tests. Viene incluida con Swift.`,
      },
      { type: "h2", text: "Tu primer programa" },
      {
        type: "p",
        text: `Abre la terminal, crea una carpeta y pídele a SwiftPM que arme un proyecto ejecutable. Te deja una carpeta \`Sources\` con un archivo \`main.swift\` y un \`Package.swift\` que describe el proyecto (lo verás al final de la ruta).`,
      },
      {
        type: "code",
        lang: "bash",
        code: `mkdir saludo && cd saludo
swift package init --type executable   # crea el proyecto
swift run                              # compila y ejecuta`,
      },
      {
        type: "p",
        text: `Ahora reemplaza el contenido de \`main.swift\` por estas líneas y vuelve a ejecutar \`swift run\`:`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let nombre = "Lucía"
print("Hola, \\(nombre)")   // Hola, Lucía
print("Tu nombre tiene \\(nombre.count) letras")`,
        caption: "En main.swift el código se ejecuta de arriba hacia abajo, sin necesidad de una función main.",
      },
      {
        type: "p",
        text: `\`print\` muestra texto en la terminal. Lo que va entre \`\\(\` y \`)\` dentro de las comillas se reemplaza por su valor: se llama **interpolación**. Así armas mensajes sin sumar pedazos de texto.`,
      },
      {
        type: "diagram",
        caption: "swift run hace dos cosas seguidas: compila (y revisa errores) y ejecuta el resultado.",
        layout: "flow",
        nodes: [
          { label: "main.swift", sub: "tu código" },
          { label: "Compilador", sub: "revisa y traduce", highlight: true },
          { label: "Ejecutable", sub: "programa nativo" },
          { label: "Terminal", sub: "Hola, Lucía" },
        ],
      },
      {
        type: "check",
        question: `Escribes \`print("Hola, \\(nombre)")\` pero olvidaste declarar \`nombre\`. ¿Cuándo te enteras del problema?`,
        options: [
          "Cuando un usuario abre la app y se cierra, porque Swift recién revisa los nombres al ejecutar.",
          `Al ejecutar \`swift run\`: el compilador se niega a compilar y te muestra el error.`,
          "Nunca: Swift imprime un texto vacío en lugar del nombre y sigue con el programa.",
        ],
        answer: 1,
        explanation: `Swift revisa todo antes de ejecutar. Una variable que no existe es un error de compilación, así que el programa ni siquiera arranca hasta que lo corriges.`,
      },
      { type: "h2", text: "Un lenguaje seguro a propósito" },
      {
        type: "p",
        text: `Swift se diseñó con tres metas: **seguridad** (detectar errores antes de ejecutar), **velocidad** (se traduce a código nativo, como C) y **claridad** (el código se lee casi como una frase). En el modo Swift 6, el compilador incluso revisa que dos partes del programa no pisen los mismos datos a la vez.`,
      },
      {
        type: "try",
        prompt: `Cambia el programa para que imprima tu nombre y tu ciudad en dos líneas, usando interpolación. ¿Qué pasa si escribes \`Print\` con mayúscula?`,
        answer: `Basta con dos llamadas, por ejemplo \`print("Hola, \\(nombre)")\` y \`print("Vivo en \\(ciudad)")\`. Con \`Print\` no compila: Swift distingue mayúsculas de minúsculas y no existe ninguna función llamada así.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico de principiante: pensar que necesitas un Mac para aprender Swift. Para el lenguaje, no: Linux o Windows sirven. El Mac con Xcode sí es obligatorio para compilar y publicar apps de iPhone.`,
      },
      {
        type: "check",
        question: `Una amiga quiere aprender Swift en su notebook con Linux y, más adelante, publicar una app de iPhone. ¿Qué le dirías?`,
        options: [
          "Que no puede aprender Swift sin un Mac, porque el compilador de Swift solo existe para macOS y para iOS.",
          "Que puede aprender el lenguaje en Linux, pero para publicar la app de iPhone necesitará un Mac con Xcode.",
          "Que en Linux Swift es otro lenguaje distinto, y lo que aprenda ahí no le servirá para el iPhone.",
        ],
        answer: 1,
        explanation: `El lenguaje es el mismo en todas las plataformas. Lo que es exclusivo de Apple son las herramientas para construir apps de iPhone, empezando por Xcode.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Usaste \`let\` sin saber bien qué es. En la próxima lección vas a ver la diferencia entre constantes y variables, y cómo Swift sabe el tipo de cada valor sin que se lo digas.`,
      },
    ],
    keyTakeaways: [
      "Swift es el lenguaje de Apple para sus apps, también de código abierto para Linux, Windows y servidores.",
      "El compilador revisa tu código antes de ejecutarlo y frena muchos errores a tiempo.",
      `\`swift package init\` crea un proyecto y \`swift run\` lo compila y ejecuta.`,
      `La interpolación \`\\(valor)\` mete valores dentro de un texto.`,
    ],
  },
  {
    slug: "swift-constantes-variables-y-tipos",
    title: "Constantes, variables y tipos",
    summary: "Cuándo usar let y cuándo var, cómo Swift infiere los tipos y por qué te obliga a convertir números de forma explícita.",
    skillId: "swift",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: `elegir entre \`let\` y \`var\`, leer el tipo que Swift infiere y convertir números de forma explícita.`,
    blocks: [
      {
        type: "p",
        text: `Estás programando el carrito de una tienda online. El precio de un producto no debería cambiar mientras el cliente compra, pero la cantidad sí. Si por error alguien modifica el precio en otra parte del código, el cliente paga de más. ¿Cómo le dices a Swift qué valores pueden cambiar?`,
      },
      {
        type: "term",
        term: "Constante",
        definition: `un nombre para un valor que, una vez asignado, no cambia nunca. En Swift se declara con \`let\`.`,
      },
      {
        type: "term",
        term: "Variable",
        definition: `un nombre para un valor que puede cambiar a lo largo del programa. Se declara con \`var\`.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una etiqueta escrita con marcador permanente (\`let\`) frente a una pizarra (\`var\`). La etiqueta deja claro que ese dato no se toca; la pizarra es para lo que vas actualizando. Si dudas, usa marcador: si después necesitas borrar, el compilador te avisa.`,
      },
      { type: "h2", text: "let por defecto" },
      {
        type: "code",
        lang: "swift",
        code: `let precio = 1500        // no cambia
var cantidad = 1         // puede cambiar
cantidad += 2            // ahora vale 3

// precio = 1200         // error: no se puede asignar a un 'let'
let total = precio * cantidad
print("Total: \\(total)") // Total: 4500`,
      },
      {
        type: "p",
        text: `La regla de los equipos Swift es simple: **usa \`let\` siempre que puedas**. Si declaras un \`var\` que nunca cambia, el compilador te sugiere convertirlo. Así, cuando lees código ajeno y ves \`var\`, sabes que ese valor se modifica en algún lado.`,
      },
      {
        type: "check",
        question: `Declaras \`let descuento = 10\` y más abajo escribes \`descuento = 15\`. ¿Qué pasa?`,
        options: [
          "El descuento pasa a valer 15.",
          "El programa no compila: una constante no puede reasignarse.",
          "Se crea una segunda constante con el mismo nombre que reemplaza a la primera.",
        ],
        answer: 1,
        explanation: `Esa es la protección que da \`let\`: el error aparece al compilar, no cuando un cliente ya pagó con el descuento equivocado. Si el valor debe cambiar, decláralo con \`var\`.`,
      },
      { type: "h2", text: "Tipos inferidos" },
      {
        type: "p",
        text: `Cada valor en Swift tiene un **tipo**: \`Int\` para enteros, \`Double\` para números con decimales, \`String\` para texto y \`Bool\` para verdadero o falso. No hace falta escribirlo: Swift lo deduce del valor. Si quieres ser explícito, lo anotas con dos puntos.`,
      },
      {
        type: "term",
        term: "Inferencia de tipos",
        definition: `la capacidad del compilador de deducir el tipo de un valor mirando cómo lo creaste, sin que lo escribas.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let ciudad = "Lima"              // String
let habitantes = 10_000_000      // Int (el _ solo ayuda a leer)
let temperatura = 18.5           // Double
let abierto = true               // Bool
var saldo: Double = 100          // anotado: es Double aunque escribas 100`,
      },
      { type: "h2", text: "Nada de conversiones a escondidas" },
      {
        type: "p",
        text: `En otros lenguajes puedes multiplicar un entero por un decimal y el resultado se acomoda solo. Swift no lo permite: \`precio * 1.21\` no compila si \`precio\` es \`Int\`. Tienes que convertir a mano con \`Double(precio)\`. Parece burocracia, pero evita perder decimales sin darte cuenta.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let precio = 1500                       // Int
let conIVA = Double(precio) * 1.21      // 1815.0
let redondeado = Int(conIVA)            // 1815 (corta los decimales)`,
      },
      {
        type: "compare",
        caption: "Qué hace Swift en situaciones que otros lenguajes resuelven en silencio",
        columns: ["Otros lenguajes", "Swift"],
        rows: [
          { label: "Int por Double", values: ["Convierte solo", "Error: conviertes tú"] },
          { label: "Un Int que se pasa del máximo", values: ["Puede dar un número sin sentido", "Detiene el programa"] },
          { label: "Variable sin valor inicial usada", values: ["Valor basura o nulo", "No compila"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Si una suma de \`Int\` supera el valor máximo, el programa **se detiene** en lugar de seguir con un número equivocado. Es mejor que cobrar un monto negativo, pero conviene saberlo: un contador que crece sin límite puede cerrar la app.`,
      },
      {
        type: "check",
        question: `Tienes \`let minutos = 90\` y quieres las horas con decimales (1,5). ¿Qué escribes?`,
        options: [
          `\`minutos / 60\``,
          `\`Double(minutos) / 60\``,
          `\`Int(minutos / 60.0)\``,
        ],
        answer: 1,
        explanation: `\`minutos / 60\` divide dos enteros y da 1, sin decimales. \`minutos / 60.0\` ni compila, porque mezcla \`Int\` y \`Double\`. Convertir primero a \`Double\` da 1.5.`,
      },
      {
        type: "try",
        prompt: `Declara el precio de un café (entero, en pesos) y la cantidad de cafés. Calcula el total con una propina del 10 % y muéstralo con \`print\`. ¿Cuáles de tus valores pueden ser \`let\`?`,
        answer: `Por ejemplo: \`let precio = 2500\`, \`let cafes = 2\`, \`let total = Double(precio * cafes) * 1.10\` y \`print("Total: \\(total)")\`. Todos pueden ser \`let\`: ninguno cambia después de calcularse.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya guardas valores. Ahora toca tomar decisiones con ellos: aplicar un descuento solo a ciertos clientes, repetir algo para cada producto. En la próxima lección vas a ver \`if\`, \`switch\` y los bucles de Swift.`,
      },
    ],
    keyTakeaways: [
      `\`let\` declara constantes y \`var\` variables; usa \`let\` siempre que puedas.`,
      "Swift infiere el tipo de cada valor, y puedes anotarlo con dos puntos cuando quieras ser explícito.",
      `No hay conversiones numéricas automáticas: escribe \`Double(x)\` o \`Int(x)\`.`,
      "Un entero que desborda detiene el programa en lugar de dar un resultado incorrecto.",
    ],
  },
  {
    slug: "swift-decisiones-bucles-y-rangos",
    title: "Decisiones, bucles y rangos",
    summary: "Toma decisiones con if y con un switch que obliga a cubrir todos los casos, y repite trabajo con for-in sobre rangos.",
    skillId: "swift",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: `controlar el flujo con \`if\`, un \`switch\` exhaustivo y bucles \`for-in\` sobre rangos.`,
    blocks: [
      {
        type: "p",
        text: `Una app de delivery cobra envío gratis desde cierto monto, cobra distinto según la distancia y repite el mismo cálculo para cada pedido del día. Todo programa real decide y repite. Swift tiene las herramientas clásicas, con algunas reglas que evitan errores muy comunes.`,
      },
      { type: "h2", text: "if: decidir entre dos caminos" },
      {
        type: "code",
        lang: "swift",
        code: `let monto = 12_000
let esSocio = true

if monto >= 10_000 || esSocio {
    print("Envío gratis")
} else {
    print("Envío: $1500")
}`,
      },
      {
        type: "p",
        text: `La condición debe ser un \`Bool\` de verdad: \`if monto\` no compila, porque un número no es verdadero ni falso. Las llaves son obligatorias aunque haya una sola línea. \`||\` significa «o», \`&&\` significa «y» y \`!\` niega.`,
      },
      {
        type: "term",
        term: "Rango",
        definition: `una secuencia de números entre dos extremos. \`1...5\` incluye el 5 (cerrado); \`0..<5\` llega hasta el 4 (semiabierto).`,
      },
      { type: "h2", text: "switch: un caso para cada posibilidad" },
      {
        type: "p",
        text: `Cuando hay más de dos caminos, \`switch\` es más claro que una cadena de \`if\`. En Swift tiene dos reglas que lo hacen muy seguro: debe cubrir **todos** los valores posibles (si no, agregas \`default\`) y cada caso termina solo, sin «caer» al siguiente.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let km = 7

switch km {
case 0:
    print("Retiro en el local")
case 1...3:
    print("Envío corto")
case 4..<10:
    print("Envío medio")
default:
    print("Envío largo")
}`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en el \`switch\` como las ventanillas de un banco con un cartel en cada una. Cada cliente va a una sola ventanilla, y el banco garantiza que siempre hay una para cualquier trámite, aunque sea la de «otros trámites» (\`default\`). Nadie queda sin atender.`,
      },
      {
        type: "check",
        question: `Escribes un \`switch\` sobre un \`Int\` con los casos \`0\` y \`1...10\`, sin \`default\`. ¿Qué pasa?`,
        options: [
          "Compila, y los números mayores que 10 no hacen nada.",
          "No compila: el switch no cubre todos los enteros posibles.",
          "Compila, pero el programa se detiene si llega un 11.",
        ],
        answer: 1,
        explanation: `Swift exige que el \`switch\` sea exhaustivo. Un \`Int\` puede valer muchísimo más que 10 o ser negativo, así que hace falta \`default\` (o casos que cubran todo).`,
      },
      {
        type: "p",
        text: `Un \`if\` o un \`switch\` también pueden **producir un valor** directamente, lo que evita declarar una variable y rellenarla en cada rama:`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let costo = if km <= 3 { 800 } else { 1500 }

let zona = switch km {
case 0...3: "centro"
default: "afueras"
}`,
      },
      { type: "h2", text: "Repetir con for-in y while" },
      {
        type: "p",
        text: `\`for-in\` recorre cualquier secuencia: un rango, una lista o los caracteres de un texto. \`while\` repite mientras una condición sea verdadera; úsalo cuando no sabes de antemano cuántas vueltas habrá.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `for pedido in 1...3 {
    print("Preparando pedido \\(pedido)")
}

for i in stride(from: 0, to: 10, by: 5) { print(i) }  // 0, 5

var intentos = 0
while intentos < 3 {
    intentos += 1
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico de principiante: confundir \`...\` con \`..<\`. Para recorrer las posiciones de una lista de 5 elementos usa \`0..<5\` (de 0 a 4). Con \`0...5\` intentas leer una sexta posición que no existe y el programa se detiene.`,
      },
      {
        type: "try",
        prompt: `Escribe un bucle que imprima los números del 1 al 15, pero que muestre «múltiplo de 5» en lugar del número cuando sea divisible por 5. Pista: el resto de una división es \`%\`.`,
        answer: `\`for n in 1...15 { if n % 5 == 0 { print("múltiplo de 5") } else { print(n) } }\`. Usamos \`1...15\` porque el 15 debe incluirse.`,
      },
      {
        type: "check",
        question: `Tu app procesa pedidos numerados del 1 al 20, ambos incluidos. ¿Qué bucle los recorre todos?`,
        options: [
          `\`for p in 1..<20\``,
          `\`for p in 1...20\``,
          `\`for p in 0...20\``,
        ],
        answer: 1,
        explanation: `\`1...20\` es un rango cerrado: incluye el 1 y el 20. \`1..<20\` se detiene en el 19 y \`0...20\` procesa un pedido 0 que no existe.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Cuando el mismo cálculo aparece en varios lugares, conviene ponerle nombre. En la próxima lección vas a escribir funciones con una característica muy propia de Swift: las etiquetas que hacen que cada llamada se lea como una frase.`,
      },
    ],
    keyTakeaways: [
      `La condición de un \`if\` debe ser un \`Bool\` y las llaves son obligatorias.`,
      `\`switch\` debe cubrir todos los casos y no cae al siguiente: no necesita \`break\`.`,
      `\`1...5\` incluye el 5; \`0..<5\` llega hasta el 4.`,
      `\`if\` y \`switch\` pueden producir un valor directamente.`,
    ],
  },
  {
    slug: "swift-funciones-y-etiquetas",
    title: "Funciones y etiquetas de argumento",
    summary: "Escribe funciones en Swift con etiquetas que se leen como frases, valores por defecto, varios resultados y parámetros inout.",
    skillId: "swift",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: `escribir funciones con etiquetas legibles, valores por defecto y parámetros \`inout\`.`,
    blocks: [
      {
        type: "p",
        text: `En tu app de turnos, calculas el precio final de un servicio en la pantalla de reserva, en la de confirmación y en el recibo. Un día cambia el impuesto y tienes que corregirlo en tres lugares; te olvidas de uno. Una función le pone nombre a ese cálculo y lo deja en un único sitio.`,
      },
      {
        type: "term",
        term: "Función",
        definition: `un bloque de código con nombre que recibe datos (parámetros), hace algo y puede devolver un resultado.`,
      },
      { type: "h2", text: "Llamadas que se leen como frases" },
      {
        type: "p",
        text: `En Swift, cada parámetro tiene una **etiqueta** que se escribe al llamar a la función. Así, en lugar de \`transferir(500, "ana", "luis")\`, que obliga a adivinar el orden, lees \`transferir(500, desde: "ana", hacia: "luis")\`.`,
      },
      {
        type: "term",
        term: "Etiqueta de argumento",
        definition: `el nombre que acompaña a cada valor al llamar a una función, como \`desde:\` en \`transferir(500, desde: "ana")\`. Puede ser distinto del nombre que se usa dentro.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `func precioFinal(de base: Double, impuesto: Double = 0.21) -> Double {
    base * (1 + impuesto)      // una sola expresión: el return es implícito
}

func saludar(_ nombre: String) {
    print("Hola, \\(nombre)")
}

let corte = precioFinal(de: 8000)                  // usa el impuesto por defecto
let tintura = precioFinal(de: 15000, impuesto: 0.1)
saludar("Ana")                                     // sin etiqueta gracias a _`,
      },
      {
        type: "list",
        items: [
          `\`de base: Double\`: \`de\` es la etiqueta al llamar y \`base\` el nombre dentro de la función.`,
          `\`impuesto: Double = 0.21\`: tiene valor por defecto, así que puedes omitirlo.`,
          `\`-> Double\`: la función devuelve un \`Double\`.`,
          `\`_ nombre\`: el guion bajo quita la etiqueta cuando la llamada ya se entiende sola.`,
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un formulario en papel. Cada casillero tiene un rótulo («Nombre», «Monto», «Fecha»), así nadie escribe el monto donde va la fecha. Las etiquetas de argumento son esos rótulos: te obligan a decir qué es cada dato al llamar a la función.`,
      },
      {
        type: "check",
        question: `Tienes \`func reservar(turno hora: Int, para cliente: String)\`. ¿Cuál es la llamada correcta?`,
        options: [
          `\`reservar(hora: 10, cliente: "Ana")\``,
          `\`reservar(turno: 10, para: "Ana")\``,
          `\`reservar(10, "Ana")\``,
        ],
        answer: 1,
        explanation: `Al llamar se usan las etiquetas externas (\`turno\`, \`para\`). Los nombres \`hora\` y \`cliente\` solo existen dentro de la función. Sin etiquetas no compila, porque no hay \`_\`.`,
      },
      { type: "h2", text: "Devolver varios valores y modificar parámetros" },
      {
        type: "p",
        text: `Una función puede devolver varios valores juntos en una **tupla**, un grupo pequeño de valores con nombre. Y si necesitas que la función cambie una variable de quien la llama, marcas el parámetro como \`inout\` y lo pasas con \`&\`, para que se vea en la llamada.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `func dividirCuenta(_ total: Int, entre personas: Int) -> (cadaUno: Int, sobra: Int) {
    (total / personas, total % personas)
}

let r = dividirCuenta(1000, entre: 3)
print(r.cadaUno, r.sobra)          // 333 1

func sumarPuntos(_ puntos: inout Int, cantidad: Int) { puntos += cantidad }
var misPuntos = 10
sumarPuntos(&misPuntos, cantidad: 5) // misPuntos ahora vale 15`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Los parámetros normales son constantes dentro de la función: escribir \`base = 0\` adentro no compila. Es a propósito: una función no puede cambiar tus datos a escondidas. Si de verdad lo necesitas, usa \`inout\`, pero prefiere devolver un valor nuevo.`,
      },
      {
        type: "try",
        prompt: `Escribe una función \`propina\` que reciba el total de una cuenta y un porcentaje con valor por defecto de 10, y devuelva el monto de la propina. Llámala de dos formas: con y sin porcentaje.`,
        answer: `\`func propina(sobre total: Double, porcentaje: Double = 10) -> Double { total * porcentaje / 100 }\`. Llamadas: \`propina(sobre: 5000)\` da 500 y \`propina(sobre: 5000, porcentaje: 15)\` da 750.`,
      },
      {
        type: "check",
        question: `Ves en el código \`aplicarDescuento(&carrito, porcentaje: 20)\`. ¿Qué te dice el \`&\`?`,
        options: [
          `Que \`carrito\` es opcional y la función puede recibir \`nil\` en su lugar.`,
          `Que la función puede modificar la variable \`carrito\` de quien llama.`,
          `Que \`carrito\` se copia y la original no cambia, aunque la función la modifique.`,
        ],
        answer: 1,
        explanation: `El \`&\` solo aparece con parámetros \`inout\`: avisa a quien lee que esa variable puede salir cambiada de la llamada.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `¿Qué devuelve una función que busca un cliente que no existe, o que convierte en número el texto «hola»? En la próxima lección conocerás los optionals, la idea más importante de Swift.`,
      },
    ],
    keyTakeaways: [
      "Las funciones ponen nombre a un cálculo y lo dejan en un único lugar.",
      `Las etiquetas hacen que las llamadas se lean como frases; \`_\` las quita cuando sobran.`,
      "Los parámetros pueden tener valores por defecto, y una tupla devuelve varios valores juntos.",
      `\`inout\` y \`&\` permiten modificar una variable de quien llama, de forma visible.`,
    ],
  },

  // ───────────────────────────── Valores que pueden faltar ─────────────────────────────
  {
    slug: "swift-opcionales-if-let",
    title: "Optionals: la caja que puede estar vacía",
    summary: "Qué es un optional, por qué Swift te obliga a abrirlo y cómo hacerlo con if let y ?? sin que tu app se cierre.",
    skillId: "swift",
    level: "principiante",
    minutes: 8,
    module: "Valores que pueden faltar",
    objective: `reconocer un optional, abrirlo con \`if let\` y darle un valor por defecto con \`??\`.`,
    blocks: [
      {
        type: "p",
        text: `Un usuario escribe su edad en un formulario. Tu código convierte ese texto en número… pero el usuario escribió «veinte». ¿Qué número devuelves? En muchos lenguajes, la respuesta es un valor «nulo» que más adelante, cuando nadie lo espera, hace caer la app. Es uno de los errores más comunes de la historia del software.`,
      },
      {
        type: "p",
        text: `Swift lo resuelve con una regla: un valor **nunca** puede faltar, salvo que su tipo lo diga. Un \`Int\` siempre tiene un número. Si el valor puede faltar, el tipo es \`Int?\`, y el compilador te obliga a revisar antes de usarlo.`,
      },
      {
        type: "term",
        term: "Optional",
        definition: `un tipo que puede contener un valor o estar vacío. Se escribe con un signo de pregunta: \`Int?\` es «un entero, o nada».`,
      },
      {
        type: "term",
        term: "nil",
        definition: `la palabra que representa «no hay valor». Solo puede guardarse en un optional.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un optional como una caja cerrada que te llega por correo. Puede traer un regalo o venir vacía. No puedes usar el regalo a través del cartón: primero tienes que abrir la caja y mirar. Swift no te deja olvidar ese paso.`,
      },
      { type: "h2", text: "De dónde salen los optionals" },
      {
        type: "code",
        lang: "swift",
        code: `let edad = Int("20")       // Int?: contiene 20
let error = Int("veinte")  // Int?: es nil

// let siguiente = edad + 1   // no compila: edad podría ser nil`,
      },
      {
        type: "p",
        text: `\`Int(texto)\` devuelve \`Int?\` porque la conversión puede fallar. Lo mismo pasa al leer una línea de la entrada con \`readLine()\` (puede no haber más líneas) o al buscar algo en una lista. El signo \`?\` es un aviso honesto: «esto puede faltar».`,
      },
      {
        type: "check",
        question: `Tienes \`let stock = Int(campoTexto)\`, y quieres sumarle 1. ¿Por qué \`stock + 1\` no compila?`,
        options: [
          `Porque \`stock\` es un \`String\`, ya que \`campoTexto\` es texto.`,
          `Porque \`stock\` es \`Int?\`: puede ser \`nil\` y hay que abrirlo antes de sumar.`,
          "Porque no se puede sumar 1 a una constante declarada con `let`; haría falta `var`.",
        ],
        answer: 1,
        explanation: `\`Int(...)\` devuelve un optional. Sumar a una caja que quizás está vacía no tiene sentido, así que Swift exige que primero compruebes si hay un número dentro.`,
      },
      { type: "h2", text: "Abrir la caja con if let" },
      {
        type: "p",
        text: `\`if let\` hace dos cosas a la vez: comprueba si hay valor y, si lo hay, te lo da ya abierto, con un tipo normal. Dentro de las llaves puedes usarlo sin miedo; si estaba vacío, se ejecuta el \`else\`.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let texto = "42"

if let numero = Int(texto) {
    print("El doble es \\(numero * 2)")   // numero es Int, no Int?
} else {
    print("'\\(texto)' no es un número")
}

let apodo: String? = nil
if let apodo { print("Hola, \\(apodo)") }   // forma corta: mismo nombre`,
      },
      {
        type: "diagram",
        caption: "if let abre la caja: si hay valor, entras al bloque con el valor ya listo; si está vacía, vas al else.",
        layout: "flow",
        nodes: [
          { label: "Int(\"42\")", sub: "Int? (caja)" },
          { label: "if let", sub: "¿hay valor?", highlight: true },
          { label: "Bloque if", sub: "numero: Int" },
          { label: "Bloque else", sub: "estaba vacía" },
        ],
      },
      { type: "h2", text: "Un valor por defecto con ??" },
      {
        type: "p",
        text: `Muchas veces, si falta el valor, ya sabes qué usar en su lugar. El operador \`??\` dice: «abre la caja; si está vacía, usa esto otro». El resultado ya no es optional.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let propina = Int(campoPropina) ?? 0      // Int, nunca nil

// Leer todas las líneas de la entrada hasta el final:
while let linea = readLine() {
    print("Leí: \\(linea)")
}`,
        caption: "while let repite mientras readLine() devuelva una línea; cuando se termina la entrada, devuelve nil y el bucle para.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico de principiante: usar \`?? 0\` en todas partes para que compile. Si el usuario escribió «veinte» como edad, guardar 0 esconde el problema. Usa \`??\` solo cuando el valor por defecto tenga sentido de verdad; si no, avisa al usuario.`,
      },
      {
        type: "try",
        prompt: `Te llegan los textos "15", "abc" y "7". Escribe un bucle que los convierta con \`Int(...)\`, sume los válidos y cuente los inválidos.`,
        answer: `\`var suma = 0; var invalidos = 0; for t in ["15", "abc", "7"] { if let n = Int(t) { suma += n } else { invalidos += 1 } }\`. Resultado: suma 22, inválidos 1.`,
      },
      {
        type: "check",
        question: `Una app de encuestas convierte la respuesta «¿cuántos hijos tienes?» con \`Int(respuesta) ?? 0\`. ¿Qué problema tiene?`,
        options: [
          "Ninguno: 0 es un buen valor por defecto para cualquier número que el usuario no escriba bien.",
          "Si alguien escribe algo inválido, se guarda como 0 hijos y no se distingue de quien respondió 0.",
          "No compila, porque `??` solo funciona con optionals de texto y `Int(respuesta)` devuelve un número.",
        ],
        answer: 1,
        explanation: `El valor por defecto mezcla dos situaciones distintas: «respondió cero» y «respondió mal». Aquí conviene \`if let\` y pedir que corrija la respuesta.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Con \`if let\`, el código válido queda dentro de llaves, y con varias validaciones se anida mucho. En la próxima lección verás \`guard\`, que valida al principio y deja el resto limpio, y el operador \`!\` que conviene evitar.`,
      },
    ],
    keyTakeaways: [
      `Un tipo con \`?\` (como \`Int?\`) puede contener un valor o \`nil\`; uno sin \`?\` siempre tiene valor.`,
      "Swift no te deja usar un optional sin abrirlo primero.",
      `\`if let\` abre el optional y te da el valor solo si existe.`,
      `\`??\` da un valor por defecto, pero úsalo solo cuando ese valor tenga sentido.`,
    ],
    practice: ["swift-tokens-validos"],
  },
  {
    slug: "swift-guard-y-encadenamiento-opcional",
    title: "guard, encadenamiento y el peligro de !",
    summary: "Valida datos al inicio con guard let, encadena accesos que pueden fallar con ?. y entiende por qué ! cierra apps.",
    skillId: "swift",
    level: "principiante",
    minutes: 8,
    module: "Valores que pueden faltar",
    objective: `validar datos al principio de una función con \`guard\`, encadenar accesos con \`?.\` y evitar cierres por \`!\`.`,
    blocks: [
      {
        type: "p",
        text: `Una función que registra usuarios recibe nombre, edad y correo como texto. Cada dato puede venir mal. Con \`if let\`, terminas con tres niveles de llaves y la lógica importante queda enterrada al fondo. Además, alguien del equipo se cansó y escribió \`Int(edad)!\`, y la app se cierra cuando un usuario escribe letras.`,
      },
      {
        type: "term",
        term: "guard",
        definition: `una instrucción que comprueba una condición y, si no se cumple, obliga a salir de la función. Si se cumple, el programa sigue con los valores ya validados.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en el control de acceso de un recital. En la puerta revisan la entrada y el documento; si algo falla, no pasas. Adentro, nadie vuelve a pedirte la entrada. \`guard\` es esa puerta: revisa todo al principio y, más adelante, el código trabaja tranquilo.`,
      },
      { type: "h2", text: "Validar primero con guard let" },
      {
        type: "code",
        lang: "swift",
        code: `func registrar(nombre: String, edadTexto: String) -> String {
    guard !nombre.isEmpty else {
        return "Falta el nombre"
    }
    guard let edad = Int(edadTexto), edad >= 18 else {
        return "Edad inválida o menor de 18"
    }
    // Aquí edad es Int y ya sabemos que es válida
    return "Registrado: \\(nombre), \\(edad) años"
}`,
      },
      {
        type: "p",
        text: `A diferencia de \`if let\`, el valor que abre \`guard let\` sigue disponible **después** del \`guard\`, hasta el final de la función. El bloque \`else\` tiene que salir sí o sí (con \`return\`, \`throw\`, \`break\` o \`continue\`); si te olvidas, no compila.`,
      },
      {
        type: "compare",
        caption: "if let y guard let resuelven lo mismo con estilos distintos",
        columns: ["if let", "guard let"],
        rows: [
          { label: "Dónde queda el valor", values: ["Solo dentro de las llaves", "Disponible hasta el final de la función"] },
          { label: "Si falta el valor", values: ["Va al else y sigue", "Debe salir de la función"] },
          { label: "Ideal para", values: ["Hacer algo extra si existe", "Validar requisitos al principio"] },
        ],
      },
      {
        type: "check",
        question: `Escribes \`guard let id = Int(texto) else { print("id inválido") }\`. ¿Qué dice el compilador?`,
        options: [
          "Nada: compila y sigue con `id` igual a 0, que es el valor por defecto de `Int`.",
          `Error: el \`else\` de un \`guard\` debe salir del ámbito, por ejemplo con \`return\`.`,
          `Error: \`guard\` no puede abrir optionals; para eso existe solo \`if let\`.`,
        ],
        answer: 1,
        explanation: `La garantía de \`guard\` es que, si el código sigue, el valor existe. Por eso el \`else\` está obligado a salir: agrega \`return\` (o \`throw\`, \`continue\`, \`break\`).`,
      },
      { type: "h2", text: "Encadenar con ?." },
      {
        type: "p",
        text: `A veces el dato está varios pasos adentro y cualquier paso puede faltar: un pedido puede no tener cliente, y el cliente puede no tener dirección. Con \`?.\` avanzas mientras haya valor; si algo falta, toda la expresión da \`nil\`, sin cerrarse.`,
      },
      {
        type: "term",
        term: "Encadenamiento opcional (optional chaining)",
        definition: `acceder a algo dentro de un optional con \`?.\`. Si en algún paso no hay valor, el resultado completo es \`nil\`.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `struct Direccion { var ciudad: String }
struct Cliente { var direccion: Direccion? }
struct Pedido { var cliente: Cliente? }

let pedido = Pedido(cliente: Cliente(direccion: nil))
let ciudad = pedido.cliente?.direccion?.ciudad     // String?: aquí es nil
print(ciudad ?? "Sin dirección")                  // Sin dirección`,
        caption: "Un struct agrupa datos con nombre; lo verás en detalle más adelante.",
      },
      { type: "h2", text: "El operador ! y por qué evitarlo" },
      {
        type: "p",
        text: `\`!\` abre la caja a la fuerza: si hay valor, lo devuelve; si está vacía, **cierra la app** en ese instante. Es una de las causas más frecuentes de cierres en apps de iPhone. Úsalo solo cuando un valor vacío signifique un error de programación tuyo, nunca con datos que vienen del usuario o de internet. No lo confundas con el \`!\` que va delante de una condición, como \`!nombre.isEmpty\`: ese solo significa «no».`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Si de verdad algo no puede faltar, deja escrito por qué: \`guard let url = URL(string: base) else { fatalError("URL base mal escrita") }\`. Cierra igual, pero el mensaje dice exacto qué pasó. Verás también variables declaradas con \`!\` en lugar de \`?\` en código viejo: se abren solas y fallan igual si están vacías.`,
      },
      {
        type: "try",
        prompt: `Reescribe esto sin \`!\` y sin cerrar la app: \`let precio = Int(textoPrecio)!\` dentro de una función que devuelve \`String\`. Si el precio es inválido, debe devolver "Precio inválido".`,
        answer: `\`guard let precio = Int(textoPrecio) else { return "Precio inválido" }\`. A partir de ahí, \`precio\` es un \`Int\` normal hasta el final de la función.`,
      },
      {
        type: "check",
        question: `Una app de mensajería lee el nombre de un contacto que llega del servidor con \`contacto.nombre!\`. En producción se cierra a algunos usuarios. ¿Cuál es el mejor arreglo?`,
        options: [
          `Cambiar \`!\` por \`?\` y seguir usando el resultado como si fuera texto normal.`,
          `Usar \`contacto.nombre ?? "Sin nombre"\` o un \`guard let\` que maneje el caso vacío.`,
          "Pedirle al servidor que nunca mande contactos sin nombre.",
        ],
        answer: 1,
        explanation: `Los datos de la red pueden venir incompletos aunque el servidor «prometa» lo contrario. La app debe manejar la ausencia: un valor por defecto que tenga sentido o una salida temprana con \`guard\`.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes manejar un valor que puede faltar. Ahora toca manejar muchos valores juntos: listas de productos, conjuntos de etiquetas. En la próxima lección conocerás los arrays y los sets.`,
      },
    ],
    keyTakeaways: [
      `\`guard let\` valida al principio y deja el valor disponible hasta el final de la función.`,
      `El \`else\` de un \`guard\` está obligado a salir.`,
      `\`?.\` avanza mientras haya valor y da \`nil\` si algún paso falta.`,
      `\`!\` cierra la app si el valor falta: nunca lo uses con datos del usuario o de la red.`,
    ],
  },

  // ───────────────────────────── Colecciones y texto ─────────────────────────────
  {
    slug: "swift-arrays-y-sets",
    title: "Arrays y sets",
    summary: "Guarda listas ordenadas con Array, evita el cierre por índice fuera de rango y usa Set para buscar rápido sin repetidos.",
    skillId: "swift",
    level: "principiante",
    minutes: 7,
    module: "Colecciones y texto",
    objective: `guardar listas con \`Array\`, evitar el cierre por índice fuera de rango y usar \`Set\` para buscar rápido sin repetidos.`,
    blocks: [
      {
        type: "p",
        text: `Tu tienda tiene un carrito con los productos que el cliente va agregando, en el orden en que los eligió. También tiene una lista de códigos de cupón ya usados, donde lo único que importa es saber si un código está o no. Son dos problemas distintos, y Swift tiene una colección para cada uno.`,
      },
      {
        type: "term",
        term: "Array",
        definition: `una lista ordenada de valores del mismo tipo, donde cada uno tiene una posición numerada desde 0. \`[String]\` es un array de textos.`,
      },
      {
        type: "term",
        term: "Índice",
        definition: `el número de posición de un elemento dentro de un array. El primero es el 0, el segundo el 1, y así.`,
      },
      { type: "h2", text: "Arrays: listas en orden" },
      {
        type: "code",
        lang: "swift",
        code: `var carrito = ["yerba", "galletas"]
carrito.append("café")               // agrega al final
carrito.insert("leche", at: 0)       // agrega al principio

print(carrito[1])                    // yerba
print(carrito.count)                 // 4
print(carrito.contains("café"))      // true
carrito.remove(at: 0)                // quita "leche"

for (i, producto) in carrito.enumerated() {
    print("\\(i + 1). \\(producto)")
}`,
      },
      {
        type: "p",
        text: `Un array declarado con \`let\` no se puede modificar: ni agregar ni quitar elementos. Con \`var\`, sí. Todos los elementos deben ser del mismo tipo: Swift no te deja mezclar textos y números en un \`[String]\`.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Pedir un índice que no existe, como \`carrito[10]\` en un array de 4 elementos, **cierra el programa**. Para el primero y el último usa \`carrito.first\` y \`carrito.last\`: devuelven un optional, que es \`nil\` si el array está vacío.`,
      },
      {
        type: "check",
        question: `Tienes \`let pedidos: [String] = []\` (vacío) y escribes \`print(pedidos[0])\`. ¿Qué pasa?`,
        options: [
          "Imprime un texto vacío, que es el valor por defecto de un `String`.",
          "El programa se detiene: no hay ningún elemento en la posición 0.",
          "No compila, porque el compilador ve que el array está vacío.",
        ],
        answer: 1,
        explanation: `El compilador no sabe cuántos elementos tendrá el array al ejecutarse, así que compila. Al ejecutar, leer una posición inexistente detiene el programa. \`pedidos.first\` devolvería \`nil\` sin cerrar nada.`,
      },
      { type: "h2", text: "Copias: cada variable tiene su propio array" },
      {
        type: "p",
        text: `Si asignas un array a otra variable, obtienes una **copia independiente**: modificar una no cambia la otra. Swift no copia todo de verdad hasta que alguna de las dos cambia, así que esto es barato. Vas a entender el porqué en la lección de structs.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `var original = [1, 2, 3]
var copia = original
copia.append(4)
print(original)   // [1, 2, 3]: no cambió`,
      },
      { type: "h2", text: "Sets: sin repetidos y sin orden" },
      {
        type: "p",
        text: `Para los cupones usados no importa el orden ni hay repetidos: solo importa preguntar «¿ya se usó este?». Un \`Set\` está hecho para eso. Responde \`contains\` casi al instante aunque tenga un millón de elementos, mientras que un array tiene que revisar uno por uno.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Un array es una fila de personas: tienen orden y, para encontrar a alguien, recorres la fila. Un set es la lista de invitados de una fiesta en manos de un portero con buena memoria: no hay orden ni nombres repetidos, pero responde al instante si alguien está invitado.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `var usados: Set<String> = ["VERANO10", "BIENVENIDA"]
usados.insert("VERANO10")             // ya estaba: no se duplica
print(usados.count)                   // 2
print(usados.contains("BIENVENIDA"))  // true

let deAna: Set = ["yerba", "café"]
let deLuis: Set = ["café", "té"]
print(deAna.intersection(deLuis))     // ["café"]: lo que compraron ambos`,
      },
      {
        type: "compare",
        caption: "Cuándo usar cada colección",
        columns: ["Array", "Set"],
        rows: [
          { label: "Orden", values: ["Se mantiene", "No hay orden garantizado"] },
          { label: "Repetidos", values: ["Permitidos", "Imposibles"] },
          { label: "¿Contiene X?", values: ["Revisa uno por uno", "Casi instantáneo"] },
          { label: "Ejemplo", values: ["Carrito, historial de mensajes", "Cupones usados, etiquetas"] },
        ],
      },
      {
        type: "try",
        prompt: `Tienes la lista de correos de inscriptos a un curso, con repetidos: \`["ana@x.com", "luis@x.com", "ana@x.com"]\`. ¿Cómo sabes cuántas personas distintas se inscribieron?`,
        answer: `Conviértela en un set y cuenta: \`Set(correos).count\` da 2. El set descarta los repetidos automáticamente.`,
      },
      {
        type: "check",
        question: `Una app de chat guarda los mensajes de una conversación y debe mostrarlos en el orden en que llegaron. ¿Qué colección usarías?`,
        options: [
          "Un Set, porque busca más rápido y además ordena los mensajes por fecha de llegada.",
          "Un Array, porque mantiene el orden y permite mensajes repetidos («ok», «ok»).",
          "Cualquiera de las dos: el orden lo decide la pantalla al dibujar la lista.",
        ],
        answer: 1,
        explanation: `El orden es lo esencial aquí, y dos mensajes pueden tener el mismo texto. Un set perdería el orden y fusionaría los repetidos.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Falta un caso muy común: buscar un dato por un nombre, como el stock de cada producto o el precio de cada código. Para eso existen los diccionarios, el tema de la próxima lección.`,
      },
    ],
    keyTakeaways: [
      "Un array guarda valores en orden, con posiciones numeradas desde 0.",
      `Leer un índice que no existe cierra el programa; \`first\` y \`last\` devuelven optionals.`,
      "Asignar un array a otra variable crea una copia independiente.",
      "Un set no tiene orden ni repetidos y responde muy rápido si contiene algo.",
    ],
  },
  {
    slug: "swift-diccionarios",
    title: "Diccionarios: buscar por clave",
    summary: "Cuenta y busca datos por clave con diccionarios de Swift, maneja claves ausentes con optionals y recórrelos en un orden predecible.",
    skillId: "swift",
    level: "principiante",
    minutes: 7,
    module: "Colecciones y texto",
    objective: "contar y buscar datos con un diccionario, manejar claves ausentes y recorrerlo en orden.",
    blocks: [
      {
        type: "p",
        text: `Un almacén quiere saber el stock de cada producto. Con un array de pares tendrías que recorrerlo entero cada vez que preguntas por la yerba. Lo que necesitas es ir directo: dar el nombre del producto y obtener su cantidad, como quien busca una palabra en el diccionario.`,
      },
      {
        type: "term",
        term: "Diccionario",
        definition: `una colección de pares clave-valor: cada clave aparece una sola vez y te lleva directo a su valor. \`[String: Int]\` asocia textos con enteros.`,
      },
      {
        type: "term",
        term: "Clave",
        definition: `el dato con el que buscas dentro de un diccionario, como el nombre de un producto. Debe ser único.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en los casilleros de un gimnasio. Cada casillero tiene un número único (la clave) y adentro hay una mochila (el valor). Con el número vas directo, sin abrir los demás. Si pides un número que no existe, no hay mochila: por eso un diccionario siempre responde con un optional.`,
      },
      { type: "h2", text: "Leer y escribir" },
      {
        type: "code",
        lang: "swift",
        code: `var stock = ["yerba": 12, "café": 5]

stock["té"] = 8                    // agrega una clave nueva
stock["café"] = 4                  // reemplaza el valor
stock["yerba"] = nil               // borra la clave

let cafe = stock["café"]           // Int?: 4
let mate = stock["mate"] ?? 0      // no existe: 0
print(stock.count)                 // 2`,
      },
      {
        type: "p",
        text: `Leer \`stock["café"]\` devuelve \`Int?\`, porque esa clave podría no existir. Todo lo que aprendiste de optionals aplica aquí: \`if let\`, \`guard let\` o \`??\`. Asignar \`nil\` a una clave la elimina del diccionario.`,
      },
      {
        type: "check",
        question: `Tienes \`let precios = ["pan": 900]\`. ¿Qué tipo tiene \`precios["leche"]\` y cuánto vale?`,
        options: [
          `\`Int\`, y vale 0.`,
          `\`Int?\`, y vale \`nil\`.`,
          "El programa se detiene porque la clave no existe.",
        ],
        answer: 1,
        explanation: `A diferencia de un índice fuera de rango en un array, una clave ausente no cierra nada: el diccionario devuelve \`nil\`, y el tipo \`Int?\` te obliga a manejarlo.`,
      },
      { type: "h2", text: "Contar con un valor por defecto" },
      {
        type: "p",
        text: `Contar cosas es el uso más común. Para sumar 1 a una clave que quizás todavía no existe, Swift tiene un atajo: \`[clave, default: 0]\`. Si la clave no está, la crea con 0 y le suma.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let votos = ["sí", "no", "sí", "sí", "abstención"]
var conteo: [String: Int] = [:]      // diccionario vacío

for voto in votos {
    conteo[voto, default: 0] += 1
}
print(conteo["sí"] ?? 0)             // 3`,
      },
      {
        type: "diagram",
        caption: "Con default: 0, la primera vez que aparece una clave se crea con 0 y enseguida se le suma 1.",
        layout: "flow",
        nodes: [
          { label: "Llega \"sí\"", sub: "¿existe la clave?" },
          { label: "No existe", sub: "se crea con 0" },
          { label: "+= 1", sub: "\"sí\": 1", highlight: true },
          { label: "Llega otro \"sí\"", sub: "\"sí\": 2" },
        ],
      },
      { type: "h2", text: "Recorrer en orden" },
      {
        type: "p",
        text: `Un diccionario **no tiene orden**: si lo recorres dos veces, o en dos ejecuciones distintas, las claves pueden salir en otro orden. Si vas a mostrar un listado o comparar resultados en un test, ordena primero las claves.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `for (producto, cantidad) in stock {
    print(producto, cantidad)          // orden impredecible
}

for producto in stock.keys.sorted() {
    print(producto, stock[producto]!)  // orden alfabético
}`,
        caption: "Aquí el ! es seguro: la clave sale del propio diccionario, así que existe.",
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: escribir un programa que imprime un diccionario «en el orden en que lo cargué» y que funciona en tu computadora pero falla en el servidor. Ese orden nunca estuvo garantizado. Ordena las claves o usa un array si el orden importa.`,
      },
      {
        type: "try",
        prompt: `Dada la frase "el sol y el mar y el cielo", cuenta cuántas veces aparece cada palabra e imprime el resultado en orden alfabético. Pista: \`frase.split(separator: " ")\` separa las palabras.`,
        answer: `\`var c: [String: Int] = [:]; for p in frase.split(separator: " ") { c[String(p), default: 0] += 1 }; for k in c.keys.sorted() { print(k, c[k]!) }\`. Sale: cielo 1, el 3, mar 1, sol 1, y 2.`,
      },
      {
        type: "check",
        question: `Una app de encuestas guarda las respuestas en un diccionario y un test compara el texto impreso con "a b c". A veces pasa y a veces falla. ¿Por qué?`,
        options: [
          "Porque el test está mal escrito: compara textos con `==` y debería usar `contains`.",
          "Porque el diccionario no garantiza el orden al recorrerlo: hay que ordenar las claves antes.",
          "Porque Swift borra claves al azar cuando el diccionario crece y necesita reservar más memoria.",
        ],
        answer: 1,
        explanation: `El orden de recorrido de un diccionario puede cambiar entre ejecuciones. Un test que depende de ese orden es frágil; ordenando las claves, el resultado es siempre el mismo.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya tienes arrays, sets y diccionarios. El siguiente paso es transformarlos sin bucles largos: filtrar, convertir, sumar y ordenar con una línea. En la próxima lección conocerás los closures.`,
      },
    ],
    keyTakeaways: [
      "Un diccionario asocia claves únicas con valores y te lleva directo al valor.",
      `Leer una clave devuelve un optional: \`nil\` si no existe, sin cerrar el programa.`,
      `\`dic[clave, default: 0] += 1\` es la forma idiomática de contar.`,
      "El orden de un diccionario no está garantizado: ordena las claves si lo necesitas.",
    ],
  },
];

export default lessons;
