import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) Null safety con toIntOrNull ──
  {
    id: "kotlin-lecturas-validas",
    skillId: "kotlin",
    kind: "io",
    language: "kotlin",
    title: "Lecturas válidas con toIntOrNull",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "Un sensor envía una lectura por línea, pero a veces llegan valores corruptos. Lee **todas las líneas** hasta el final de la entrada. Quita los espacios de cada línea e ignora las líneas vacías. Si la línea es un entero válido de tipo `Int`, cuéntala como válida y súmala; si no, cuéntala como inválida (incluye decimales y números que no caben en `Int`).",
      },
      {
        type: "p",
        text: "Imprime una sola línea con el formato `validos=V suma=S invalidos=I`. La suma puede superar el rango de `Int`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
10
20
abc
5
Salida:
validos=3 suma=35 invalidos=1`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "`generateSequence(::readLine)` produce las líneas hasta EOF y `toIntOrNull()` devuelve `null` si el texto no es un `Int` válido.",
      },
    ],
    hints: [
      "Acumula la suma en un `Long` para que no se desborde.",
      "Usa `trim()` antes de comprobar si la línea está vacía.",
    ],
    starterCode: `fun main() {
    var validos = 0
    var invalidos = 0
    var suma = 0L
    for (raw in generateSequence(::readLine)) {
        // tu código aquí
    }
    println("validos=$validos suma=$suma invalidos=$invalidos")
}
`,
    solution: `fun main() {
    var validos = 0
    var invalidos = 0
    var suma = 0L
    for (raw in generateSequence(::readLine)) {
        val linea = raw.trim()
        if (linea.isEmpty()) continue
        val n: Int? = linea.toIntOrNull()
        if (n == null) {
            invalidos++
        } else {
            validos++
            suma += n
        }
    }
    println("validos=$validos suma=$suma invalidos=$invalidos")
}
`,
    tests: [
      { name: "ejemplo", input: "10\n20\nabc\n5\n", expected: "validos=3 suma=35 invalidos=1\n" },
      { name: "negativos que se anulan", input: "-4\n4\n", expected: "validos=2 suma=0 invalidos=0\n" },
    ],
    hiddenTests: [
      { name: "entrada vacía", input: "", expected: "validos=0 suma=0 invalidos=0\n" },
      {
        name: "límite de Int y desborde",
        input: "2147483647\n2147483647\n2147483648\n",
        expected: "validos=2 suma=4294967294 invalidos=1\n",
      },
      { name: "decimales y espacios", input: "3.5\n7\n  8  \n", expected: "validos=2 suma=15 invalidos=1\n" },
      { name: "líneas en blanco", input: "\n\n1\n   \n", expected: "validos=1 suma=1 invalidos=0\n" },
    ],
  },

  // ── 2) Colecciones: frecuencia de palabras ──
  {
    id: "kotlin-frecuencia-de-palabras",
    skillId: "kotlin",
    kind: "io",
    language: "kotlin",
    title: "Las k palabras más frecuentes",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un entero `k` (k ≥ 1). La segunda línea trae un texto con palabras separadas por uno o más espacios (sin signos de puntuación). Cuenta las palabras **sin distinguir mayúsculas de minúsculas** (conviértelas a minúsculas) e imprime las `k` más frecuentes, una por línea, con el formato `palabra: n`.",
      },
      {
        type: "list",
        items: [
          "Ordena por frecuencia descendente y, en caso de empate, alfabéticamente (orden natural de `String`).",
          "Si hay menos de `k` palabras distintas, imprime todas.",
          "Si el texto no tiene palabras (o falta la segunda línea), imprime `sin palabras`.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
el gato y el perro y el raton
Salida:
el: 3
y: 2`,
      },
      {
        type: "callout",
        tone: "info",
        text: "`groupingBy { it }.eachCount()` cuenta ocurrencias y `compareByDescending<...> { }.thenBy { }` combina criterios de orden.",
      },
    ],
    hints: [
      "`split(\" \").filter { it.isNotEmpty() }` descarta los huecos que dejan los espacios repetidos.",
      "`lowercase()` no depende de la configuración regional del sistema.",
    ],
    starterCode: `fun main() {
    val k = readln().trim().toInt()
    val texto = readLine().orEmpty()
    // tu código aquí
}
`,
    solution: `fun main() {
    val k = readln().trim().toInt()
    val texto = readLine().orEmpty()
    val palabras = texto.lowercase().split(" ").filter { it.isNotEmpty() }
    if (palabras.isEmpty()) {
        println("sin palabras")
        return
    }
    palabras.groupingBy { it }.eachCount()
        .entries
        .sortedWith(compareByDescending<Map.Entry<String, Int>> { it.value }.thenBy { it.key })
        .take(k)
        .forEach { (palabra, n) -> println("$palabra: $n") }
}
`,
    tests: [
      { name: "ejemplo", input: "2\nel gato y el perro y el raton\n", expected: "el: 3\ny: 2\n" },
      { name: "mayúsculas y k grande", input: "3\nHola hola HOLA mundo\n", expected: "hola: 3\nmundo: 1\n" },
    ],
    hiddenTests: [
      { name: "empates alfabéticos", input: "3\nc b a c b a d\n", expected: "a: 2\nb: 2\nc: 2\n" },
      { name: "texto vacío", input: "5\n\n", expected: "sin palabras\n" },
      { name: "sin segunda línea", input: "1\n", expected: "sin palabras\n" },
      { name: "unicode", input: "2\nÁrbol árbol ÁRBOL ñandú\n", expected: "árbol: 3\nñandú: 1\n" },
      { name: "espacios múltiples", input: "1\n  uno   dos  uno \n", expected: "uno: 2\n" },
    ],
  },

  // ── 3) Data classes y agrupación con dinero exacto ──
  {
    id: "kotlin-totales-por-cliente",
    skillId: "kotlin",
    kind: "io",
    language: "kotlin",
    title: "Totales por cliente con data classes",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae `n`. Siguen `n` líneas con el formato `cliente,monto`, donde `monto` es un número decimal no negativo con hasta dos decimales. Puede haber espacios alrededor de cada campo. Descarta las líneas inválidas: sin exactamente una coma, con cliente vacío o con monto que no sea un número finito no negativo.",
      },
      {
        type: "p",
        text: "Imprime el total de cada cliente como `cliente: total` con **exactamente dos decimales**, ordenado por total descendente y, en empate, por nombre. Al final imprime `TOTAL: x` con la suma general (también con dos decimales).",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
ana,10.50
beto,5
ana,4.25
Salida:
ana: 14.75
beto: 5.00
TOTAL: 19.75`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Sumar `Double` acumula errores de redondeo y el formato de decimales puede depender de la configuración regional. Convierte cada monto a centavos (`Long`) con `Math.round(monto * 100)` y arma el texto tú mismo.",
      },
    ],
    hints: [
      "Modela cada línea con `data class Pedido(val cliente: String, val centavos: Long)` y una función que devuelva `Pedido?`.",
      "Para formatear: parte entera `c / 100` y centavos `(c % 100).toString().padStart(2, '0')`.",
    ],
    starterCode: `data class Pedido(val cliente: String, val centavos: Long)

fun parsearPedido(linea: String): Pedido? {
    // tu código aquí
    return null
}

fun main() {
    val n = readln().trim().toInt()
    val pedidos = List(n) { readLine().orEmpty() }.mapNotNull(::parsearPedido)
    println("TOTAL: 0.00")
}
`,
    solution: `data class Pedido(val cliente: String, val centavos: Long)

fun parsearPedido(linea: String): Pedido? {
    val partes = linea.split(",")
    if (partes.size != 2) return null
    val cliente = partes[0].trim()
    val monto = partes[1].trim().toDoubleOrNull() ?: return null
    if (cliente.isEmpty() || !monto.isFinite() || monto < 0) return null
    return Pedido(cliente, Math.round(monto * 100))
}

fun formato(centavos: Long): String =
    "\${centavos / 100}.\${(centavos % 100).toString().padStart(2, '0')}"

fun main() {
    val n = readln().trim().toInt()
    val pedidos = List(n) { readLine().orEmpty() }.mapNotNull(::parsearPedido)
    val totales: Map<String, Long> = pedidos
        .groupBy { it.cliente }
        .mapValues { (_, ps) -> ps.sumOf { it.centavos } }
    totales.entries
        .sortedWith(compareByDescending<Map.Entry<String, Long>> { it.value }.thenBy { it.key })
        .forEach { (cliente, total) -> println("$cliente: \${formato(total)}") }
    println("TOTAL: \${formato(totales.values.sum())}")
}
`,
    tests: [
      { name: "ejemplo", input: "3\nana,10.50\nbeto,5\nana,4.25\n", expected: "ana: 14.75\nbeto: 5.00\nTOTAL: 19.75\n" },
      {
        name: "empate y línea inválida",
        input: "4\ncaro,1\ndani,2\ncaro,1\neli,x\n",
        expected: "caro: 2.00\ndani: 2.00\nTOTAL: 4.00\n",
      },
    ],
    hiddenTests: [
      { name: "sin pedidos", input: "0\n", expected: "TOTAL: 0.00\n" },
      { name: "redondeo de flotantes", input: "3\nz,0.1\nz,0.2\nz,0.29\n", expected: "z: 0.59\nTOTAL: 0.59\n" },
      {
        name: "varias líneas inválidas",
        input: "4\nsin_coma\n,5\nana,-3\nana,7.5\n",
        expected: "ana: 7.50\nTOTAL: 7.50\n",
      },
      { name: "espacios alrededor", input: "2\n  luis , 3.10 \nluis,0.90\n", expected: "luis: 4.00\nTOTAL: 4.00\n" },
      {
        name: "montos grandes",
        input: "2\nx,99999999.99\ny,100000000\n",
        expected: "y: 100000000.00\nx: 99999999.99\nTOTAL: 199999999.99\n",
      },
    ],
  },

  // ── 4) Sealed interface: calculadora RPN ──
  {
    id: "kotlin-calculadora-rpn-sealed",
    skillId: "kotlin",
    kind: "io",
    language: "kotlin",
    title: "Calculadora RPN con sealed interface",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Cada línea de la entrada es una expresión en **notación polaca inversa** (RPN) con enteros y los operadores `+ - * /` separados por espacios. Evalúa cada línea e imprime su resultado en una línea propia. La división es entera y trunca hacia cero (como `/` en `Long`).",
      },
      {
        type: "p",
        text: "Imprime `error` si la expresión es inválida: un operador sin dos operandos, división por cero, un token desconocido, una línea vacía o si al final no queda exactamente un valor en la pila. Los números pueden ser negativos (`-3`) y caben en `Long`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3 4 + 2 *
10 3 -
Salida:
14
7`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Modela los tokens con `sealed interface Token` (`Num` y `Op`) y evalúa con un `when` exhaustivo. `ArrayDeque<Long>` funciona como pila.",
      },
    ],
    hints: [
      "`\"-3\".toLongOrNull()` es `-3`, pero `\"-\".toLongOrNull()` es `null`: así distingues números negativos del operador resta.",
      "Saca primero el operando derecho y luego el izquierdo.",
    ],
    starterCode: `sealed interface Token {
    data class Num(val valor: Long) : Token
    data class Op(val simbolo: Char) : Token
}

fun evaluar(linea: String): Long? {
    // tu código aquí
    return null
}

fun main() {
    for (linea in generateSequence(::readLine)) {
        println(evaluar(linea)?.toString() ?: "error")
    }
}
`,
    solution: `sealed interface Token {
    data class Num(val valor: Long) : Token
    data class Op(val simbolo: Char) : Token
}

fun tokenizar(raw: String): Token? {
    val n = raw.toLongOrNull()
    if (n != null) return Token.Num(n)
    return if (raw.length == 1 && raw[0] in "+-*/") Token.Op(raw[0]) else null
}

fun evaluar(linea: String): Long? {
    val pila = ArrayDeque<Long>()
    for (raw in linea.split(" ").filter { it.isNotEmpty() }) {
        when (val token = tokenizar(raw) ?: return null) {
            is Token.Num -> pila.addLast(token.valor)
            is Token.Op -> {
                if (pila.size < 2) return null
                val b = pila.removeLast()
                val a = pila.removeLast()
                val r = when (token.simbolo) {
                    '+' -> a + b
                    '-' -> a - b
                    '*' -> a * b
                    else -> if (b == 0L) return null else a / b
                }
                pila.addLast(r)
            }
        }
    }
    return if (pila.size == 1) pila.last() else null
}

fun main() {
    for (linea in generateSequence(::readLine)) {
        println(evaluar(linea)?.toString() ?: "error")
    }
}
`,
    tests: [
      { name: "ejemplo", input: "3 4 + 2 *\n10 3 -\n", expected: "14\n7\n" },
      { name: "errores básicos", input: "1 0 /\n1 +\n", expected: "error\nerror\n" },
    ],
    hiddenTests: [
      { name: "negativos y truncamiento", input: "-7 2 /\n-3 -4 *\n5 1 2 + 4 * + 3 -\n", expected: "-3\n12\n14\n" },
      { name: "sobran operandos", input: "1 2\n", expected: "error\n" },
      { name: "token desconocido", input: "2 x +\n2 3 ^\n", expected: "error\nerror\n" },
      { name: "línea vacía en medio", input: "1 2 +\n\n4\n", expected: "3\nerror\n4\n" },
      { name: "resultado grande", input: "1000000000 1000000000 *\n", expected: "1000000000000000000\n" },
    ],
  },

  // ── 5) Grafos: Dijkstra con PriorityQueue ──
  {
    id: "kotlin-ruta-mas-corta-dijkstra",
    skillId: "kotlin",
    kind: "io",
    language: "kotlin",
    title: "Ruta más corta entre almacenes (Dijkstra)",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Una empresa de logística tiene `n` almacenes numerados de 1 a `n` unidos por `m` caminos **bidireccionales** con un costo no negativo. La primera línea trae `n m`. Siguen `m` líneas `u v w` (camino entre `u` y `v` con costo `w`). La última línea trae `s t`.",
      },
      {
        type: "p",
        text: "Imprime el costo mínimo para ir de `s` a `t`, o `-1` si no hay camino. Puede haber caminos repetidos entre el mismo par de almacenes, y los costos acumulados pueden superar el rango de `Int`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
4 4
1 2 1
2 3 2
1 3 5
3 4 1
1 4
Salida:
4`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Usa `java.util.PriorityQueue` con un comparador por distancia y descarta las entradas obsoletas (`if (d > dist[u]) continue`). La complejidad es O((n + m) log n).",
      },
    ],
    hints: [
      "Representa el grafo como `List(n + 1) { mutableListOf<Pair<Int, Long>>() }`.",
      "Inicializa las distancias con `Long.MAX_VALUE` y usa `LongArray` para evitar boxing.",
    ],
    starterCode: `import java.util.PriorityQueue

fun leerEnteros(): List<Int> = readln().trim().split(" ").filter { it.isNotEmpty() }.map { it.toInt() }

fun main() {
    val (n, m) = leerEnteros()
    // tu código aquí
    println(-1)
}
`,
    solution: `import java.util.PriorityQueue

fun leerEnteros(): List<Int> = readln().trim().split(" ").filter { it.isNotEmpty() }.map { it.toInt() }

fun main() {
    val (n, m) = leerEnteros()
    val adyacencia = List(n + 1) { mutableListOf<Pair<Int, Long>>() }
    repeat(m) {
        val (u, v, w) = leerEnteros()
        adyacencia[u].add(v to w.toLong())
        adyacencia[v].add(u to w.toLong())
    }
    val (s, t) = leerEnteros()

    val dist = LongArray(n + 1) { Long.MAX_VALUE }
    dist[s] = 0L
    val cola = PriorityQueue<Pair<Long, Int>>(compareBy { it.first })
    cola.add(0L to s)
    while (cola.isNotEmpty()) {
        val (d, u) = cola.poll()
        if (d > dist[u]) continue
        for ((v, w) in adyacencia[u]) {
            val nd = d + w
            if (nd < dist[v]) {
                dist[v] = nd
                cola.add(nd to v)
            }
        }
    }
    println(if (dist[t] == Long.MAX_VALUE) -1L else dist[t])
}
`,
    tests: [
      { name: "ejemplo", input: "4 4\n1 2 1\n2 3 2\n1 3 5\n3 4 1\n1 4\n", expected: "4\n" },
      { name: "sin camino", input: "3 1\n1 2 7\n1 3\n", expected: "-1\n" },
    ],
    hiddenTests: [
      { name: "origen igual a destino", input: "2 1\n1 2 5\n2 2\n", expected: "0\n" },
      { name: "sin caminos, un almacén", input: "1 0\n1 1\n", expected: "0\n" },
      { name: "costos grandes", input: "3 2\n1 2 1000000000\n2 3 1000000000\n1 3\n", expected: "2000000000\n" },
      { name: "caminos repetidos", input: "2 3\n1 2 9\n1 2 4\n2 1 6\n1 2\n", expected: "4\n" },
      {
        name: "camino largo más barato",
        input: "5 6\n1 2 2\n1 3 10\n2 4 2\n4 3 2\n3 5 1\n4 5 10\n1 5\n",
        expected: "7\n",
      },
    ],
  },
];

export default exercises;
