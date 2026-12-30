import type { Lesson } from "../../types";

/** Kotlin (formato guiado), lecciones 9–16: trabajar con datos y proyectos reales. Plan: docs/curriculum/kotlin.md */
const lessons: Lesson[] = [
  // ───────────── 9 ─────────────
  {
    slug: "kotlin-lambdas-y-funciones-de-orden-superior",
    title: "Lambdas: pasar comportamiento como dato",
    summary: "Escribe lambdas, usa it y la lambda final fuera de paréntesis, lee tipos de función y pasa referencias a funciones con ::.",
    skillId: "kotlin",
    level: "intermedio",
    minutes: 8,
    module: "Trabajar con datos",
    objective: "escribir lambdas, usar `it`, la lambda final fuera de paréntesis y referencias a funciones.",
    blocks: [
      {
        type: "p",
        text: "Tienes una lista de pedidos y necesitas tres listados: los pagados, los de más de 10.000 pesos y los de Córdoba. Podrías escribir tres funciones casi idénticas que solo cambian en la condición. ¿Y si pudieras escribir el recorrido una vez y pasarle la condición como parámetro?",
      },
      {
        type: "term",
        term: "Lambda",
        definition: "una función sin nombre que escribes en el momento, entre llaves, para pasarla a otra función. Por ejemplo, `{ p -> p.pagado }`.",
      },
      {
        type: "term",
        term: "Función de orden superior",
        definition: "una función que recibe otra función como parámetro (o la devuelve). `filter` es una: recibe la condición que decide qué elementos se quedan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una máquina clasificadora de frutas. La máquina (la función de orden superior) siempre hace lo mismo: pasa cada fruta por la cinta. Lo que cambia es el filtro que le colocas (la lambda): «solo las maduras», «solo las grandes». No construyes una máquina nueva para cada criterio.",
      },
      { type: "h2", text: "Cómo se escribe una lambda" },
      {
        type: "code",
        lang: "kotlin",
        code: `data class Pedido(val id: Int, val total: Long, val pagado: Boolean)

val pedidos = listOf(Pedido(1, 5_000, true), Pedido(2, 12_000, false))

val pagados = pedidos.filter({ p -> p.pagado })     // forma completa
val grandes = pedidos.filter { it.total > 10_000 }  // forma idiomática

val esGrande: (Pedido) -> Boolean = { it.total > 10_000 }
val tambienGrandes = pedidos.filter(esGrande)`,
      },
      {
        type: "list",
        items: [
          "Entre llaves van los parámetros, una flecha `->` y el cuerpo. La última línea es lo que devuelve.",
          "Si la lambda tiene un solo parámetro, puedes omitirlo y llamarlo `it`.",
          "Si la lambda es el último argumento, va fuera de los paréntesis; si es el único, los paréntesis desaparecen.",
          "`(Pedido) -> Boolean` es el **tipo** de una función: recibe un `Pedido` y devuelve un `Boolean`.",
        ],
      },
      {
        type: "check",
        question: "¿Qué hace `pedidos.filter { !it.pagado }`?",
        options: [
          "Marca todos los pedidos como no pagados, cambiando `pagado` a `false` en cada uno.",
          "Devuelve una lista nueva con los pedidos que no están pagados.",
          "Borra de `pedidos` los que están pagados y deja la lista original más corta.",
        ],
        answer: 1,
        explanation: "`filter` no modifica la lista original: crea una nueva con los elementos para los que la lambda devuelve `true`. Aquí, los que tienen `pagado == false`.",
      },
      { type: "h2", text: "Escribir tus propias funciones de orden superior" },
      {
        type: "code",
        lang: "kotlin",
        code: `fun <T> medirTiempo(nombre: String, bloque: () -> T): T {
    val inicio = System.nanoTime()
    val resultado = bloque()
    println("$nombre tardó \${(System.nanoTime() - inicio) / 1_000_000} ms")
    return resultado
}

fun main() {
    val total = medirTiempo("suma") { (1..1_000_000).sumOf { it.toLong() } }
    println(total)
}`,
      },
      {
        type: "p",
        text: "`bloque: () -> T` es una función sin parámetros que devuelve algo de tipo `T` (cualquier tipo; lo verás en la lección de genéricos). Gracias a la lambda final, la llamada `medirTiempo(\"suma\") { ... }` parece una estructura propia del lenguaje. Así están hechas muchas APIs: `repeat(3) { }`, los archivos de Gradle o Jetpack Compose.",
      },
      {
        type: "term",
        term: "Referencia a función",
        definition: "una forma de pasar una función que ya existe sin escribir una lambda, con `::`. Por ejemplo, `lista.map(String::length)` o `generateSequence(::readlnOrNull)`.",
      },
      {
        type: "try",
        prompt: "Reescribe `nombres.map { it.uppercase() }` usando una referencia a función. Después piensa: ¿qué devuelve `listOf(\"ana\", \"leo\").map(String::length)`?",
        answer: "`nombres.map(String::uppercase)`. Y `listOf(\"ana\", \"leo\").map(String::length)` devuelve `[3, 3]`: aplica `length` a cada texto. Las referencias son útiles cuando la lambda solo llama a una función, sin agregar nada más.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Funciones como `filter`, `map` o `forEach` están marcadas como `inline`: el compilador copia el código de la lambda en el lugar de la llamada y no crea objetos extra. Un efecto curioso: dentro de esas lambdas, un `return` sale de la función que las contiene, no solo de la lambda.",
      },
      {
        type: "check",
        question: "Tienes `fun aplicarDescuento(precio: Long, regla: (Long) -> Long): Long = regla(precio)`. ¿Qué llamada devuelve el precio con un 10 % menos?",
        options: [
          "`aplicarDescuento(1000) { it * 0.9 }`",
          "`aplicarDescuento(1000) { it - it / 10 }`",
          "`aplicarDescuento({ it - it / 10 }, 1000)`",
        ],
        answer: 1,
        explanation: "La lambda debe recibir un `Long` y devolver un `Long`. `it * 0.9` da un `Double` y no compila; la tercera pone los argumentos en el orden equivocado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las lambdas son la llave de las colecciones de Kotlin. En la próxima lección vas a conocer las tres colecciones básicas, `List`, `Set` y `Map`, y una distinción que Kotlin toma muy en serio: solo lectura frente a mutable.",
      },
    ],
    keyTakeaways: [
      "Una lambda es una función sin nombre entre llaves; con un solo parámetro puedes usar `it`.",
      "La lambda final va fuera de los paréntesis, lo que permite APIs muy legibles.",
      "`(A) -> B` es el tipo de una función que recibe `A` y devuelve `B`.",
      "Con `::` pasas una función existente sin escribir una lambda.",
    ],
  },

  // ───────────── 10 ─────────────
  {
    slug: "kotlin-colecciones-list-set-map",
    title: "Colecciones: List, Set y Map",
    summary: "Elige entre List, Set y Map, distingue colecciones de solo lectura y mutables, y expón datos sin que nadie los cambie desde afuera.",
    skillId: "kotlin",
    level: "intermedio",
    minutes: 8,
    module: "Trabajar con datos",
    objective: "elegir entre `List`, `Set` y `Map`, distinguir solo lectura de mutable y exponer colecciones de forma segura.",
    blocks: [
      {
        type: "p",
        text: "Una app de eventos guarda tres cosas: las entradas vendidas en orden de compra, los correos de quienes ya recibieron el aviso (sin repetir) y el stock por sector del estadio. Son tres formas distintas de agrupar datos, y elegir mal hace el código lento o lleno de errores.",
      },
      {
        type: "term",
        term: "Colección",
        definition: "un objeto que agrupa varios valores, como una lista de pedidos o un conjunto de correos, y te deja recorrerlos, buscarlos o contarlos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una `List` es la fila de un banco: importa el orden y alguien puede estar dos veces. Un `Set` es la lista de invitados de una fiesta: cada nombre aparece una sola vez. Un `Map` es una agenda: buscas por nombre (la clave) y encuentras el teléfono (el valor).",
      },
      { type: "h2", text: "Las tres colecciones básicas" },
      {
        type: "code",
        lang: "kotlin",
        code: `val entradas = listOf("A-12", "B-03", "A-12")      // orden y repetidos
val avisados = setOf("ana@x.com", "leo@x.com")      // sin repetidos
val stock = mapOf("platea" to 120, "popular" to 0)  // clave -> valor

println(entradas[0])                 // A-12
println("ana@x.com" in avisados)     // true
println(stock["platea"])             // 120
println(stock["vip"])                // null: la clave no existe`,
      },
      {
        type: "p",
        text: "`to` arma un par clave-valor para el mapa. Buscar en un `Map` con `stock[\"vip\"]` devuelve `Int?`, porque la clave puede no existir: la null safety de la lección 5 vuelve a protegerte. Para un valor de respaldo, usa `stock[\"vip\"] ?: 0` o `stock.getOrDefault(\"vip\", 0)`.",
      },
      {
        type: "check",
        question: "Tienes que guardar los ids de productos que un usuario ya vio, para no recomendárselos de nuevo. Lo que más harás es preguntar «¿ya vio este?». ¿Qué colección conviene?",
        options: [
          "`List`, porque guarda el orden en que los vio.",
          "`Set`, porque no repite y responde «¿está?» muy rápido.",
          "`Map`, con el id como clave y `true` como valor, para buscar por clave.",
        ],
        answer: 1,
        explanation: "Un `Set` está pensado para preguntar si algo está, y lo hace rápido aunque tenga muchos elementos. En una `List`, `contains` revisa uno por uno. El `Map` funciona, pero el valor `true` no aporta nada.",
      },
      { type: "h2", text: "Solo lectura frente a mutable" },
      {
        type: "p",
        text: "`listOf`, `setOf` y `mapOf` crean colecciones de **solo lectura**: no tienen `add` ni `remove`. Si necesitas cambiarlas, usas `mutableListOf`, `mutableSetOf` y `mutableMapOf`. El tipo lo dice: `List<String>` no se modifica a través de esa referencia; `MutableList<String>`, sí.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `class Carrito {
    private val _items = mutableListOf<String>()
    val items: List<String> get() = _items     // afuera solo se lee

    fun agregar(sku: String) {
        require(sku.isNotBlank())
        _items += sku
    }
}`,
        caption: "El patrón más común: la colección mutable es privada y hacia afuera se expone como `List`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Solo lectura no es lo mismo que inmutable. `items` es una vista de `_items`: si el carrito agrega algo, quien tenga `items` verá el cambio. Si necesitas una foto fija, devuelve una copia con `_items.toList()`.",
      },
      {
        type: "compare",
        caption: "Crear colecciones",
        columns: ["Solo lectura", "Mutable"],
        rows: [
          { label: "Lista", values: ["`listOf(1, 2)`", "`mutableListOf(1, 2)`"] },
          { label: "Conjunto", values: ["`setOf(\"a\")`", "`mutableSetOf(\"a\")`"] },
          { label: "Mapa", values: ["`mapOf(\"k\" to 1)`", "`mutableMapOf(\"k\" to 1)`"] },
          { label: "Armar paso a paso", values: ["`buildList { add(1); add(2) }`", "No hace falta: la vas llenando"] },
        ],
      },
      {
        type: "try",
        prompt: "Un servicio necesita registrar cuántas veces se usó cada cupón de descuento. ¿Qué colección y qué tipo usarías? Escribe cómo sumarías un uso del cupón \"VERANO\".",
        answer: "Un `MutableMap<String, Int>`: `val usos = mutableMapOf<String, Int>()`. Para sumar un uso: `usos[\"VERANO\"] = (usos[\"VERANO\"] ?: 0) + 1`, o más corto, `usos.merge(\"VERANO\", 1) { a, b -> a + b }`. El `?: 0` cubre la primera vez, cuando la clave todavía no existe.",
      },
      {
        type: "check",
        question: "Una función recibe `fun imprimir(nombres: List<String>)`. ¿Puede agregar un nombre a la lista que le pasaron?",
        options: [
          "Sí, con `nombres.add(\"Ana\")`, porque Kotlin pasa las listas por referencia.",
          "No a través de `nombres`: `List` no tiene `add`.",
          "Sí, pero solo si la lista está vacía al llegar a la función.",
        ],
        answer: 1,
        explanation: "El tipo `List` solo expone operaciones de lectura, así que `add` no compila. Recibir `List` en vez de `MutableList` le dice a quien llama: «no voy a tocar tu lista».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar datos en colecciones. Ahora viene lo divertido: transformarlos. En la próxima lección vas a sumar, agrupar, contar y ordenar con unas pocas operaciones que usarás todos los días.",
      },
    ],
    keyTakeaways: [
      "`List` guarda orden y repetidos; `Set` no repite; `Map` busca valores por clave.",
      "Buscar en un `Map` devuelve un valor anulable: maneja la clave inexistente.",
      "`listOf` y compañía son de solo lectura; `mutableListOf` y compañía permiten cambios.",
      "Expón `List` hacia afuera y guarda la versión mutable como detalle privado.",
    ],
  },

  // ───────────── 11 ─────────────
  {
    slug: "kotlin-operaciones-de-colecciones",
    title: "Transformar colecciones: map, filter y groupBy",
    summary: "Filtra, transforma, suma, agrupa, cuenta y ordena datos con las operaciones de colecciones de Kotlin, sin escribir bucles a mano.",
    skillId: "kotlin",
    level: "intermedio",
    minutes: 9,
    module: "Trabajar con datos",
    objective: "filtrar, transformar, agrupar, contar y ordenar datos con las operaciones de la biblioteca estándar.",
    blocks: [
      {
        type: "p",
        text: "El dueño de una tienda pide un resumen de ventas: el total por vendedor, cuántas ventas hubo en cada región y los dos vendedores con más ventas. Con bucles `for`, variables acumuladoras y mapas auxiliares serían 30 líneas fáciles de equivocar. Con las operaciones de colecciones son unas pocas, y se leen como la pregunta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una línea de producción. Los datos entran por un extremo y pasan por estaciones: una descarta (filter), otra transforma (map), otra agrupa en cajas (groupBy). Cada estación hace una sola cosa y le pasa el resultado a la siguiente.",
      },
      { type: "h2", text: "Las operaciones básicas" },
      {
        type: "code",
        lang: "kotlin",
        code: `data class Venta(val vendedor: String, val region: String, val monto: Long)

val ventas = listOf(
    Venta("Ana", "norte", 120), Venta("Luis", "sur", 80),
    Venta("Ana", "sur", 50), Venta("Eva", "norte", 200),
)

val grandes = ventas.filter { it.monto >= 100 }        // descarta
val montos = ventas.map { it.monto }                   // transforma
val total = ventas.sumOf { it.monto }                  // 450
val hayEnorme = ventas.any { it.monto > 1_000 }        // false
val primeraDelSur = ventas.firstOrNull { it.region == "sur" }`,
      },
      {
        type: "list",
        items: [
          "`filter` deja solo los que cumplen la condición; `map` convierte cada elemento en otra cosa.",
          "`sumOf`, `count`, `maxByOrNull` resumen la colección en un valor.",
          "`any`, `all` y `none` responden sí o no; `firstOrNull` busca el primero y devuelve `null` si no hay.",
        ],
      },
      {
        type: "check",
        question: "¿Qué devuelve `ventas.filter { it.region == \"norte\" }.map { it.vendedor }`?",
        options: [
          "`[Ana, Eva]`",
          "`[Venta(Ana...), Venta(Eva...)]`",
          "`320`",
        ],
        answer: 0,
        explanation: "Primero se quedan las ventas del norte (Ana con 120, Eva con 200) y después `map` reemplaza cada venta por el nombre de su vendedor.",
      },
      { type: "h2", text: "Agrupar, contar y ordenar" },
      {
        type: "code",
        lang: "kotlin",
        code: `val totalPorVendedor: Map<String, Long> = ventas
    .groupBy { it.vendedor }                  // Ana -> [120, 50], ...
    .mapValues { (_, vs) -> vs.sumOf { it.monto } }

val ventasPorRegion: Map<String, Int> = ventas.groupingBy { it.region }.eachCount()

val ranking = totalPorVendedor.entries
    .sortedWith(compareByDescending<Map.Entry<String, Long>> { it.value }.thenBy { it.key })
    .take(2)
    .map { "\${it.key}: \${it.value}" }       // [Eva: 200, Ana: 170]`,
      },
      {
        type: "p",
        text: "`groupBy` arma un mapa: cada clave es el resultado de la lambda y cada valor, la lista de elementos con esa clave. `mapValues` transforma esas listas, aquí en una suma. `groupingBy { }.eachCount()` es el atajo para contar cuántos hay de cada uno.",
      },
      {
        type: "diagram",
        caption: "De la lista de ventas al total por vendedor, en dos pasos.",
        layout: "flow",
        nodes: [
          { label: "4 ventas", sub: "lista de Venta" },
          { label: "groupBy { vendedor }", sub: "Ana, Luis, Eva → listas", highlight: true },
          { label: "mapValues { suma }", sub: "Ana 170, Luis 80, Eva 200" },
        ],
      },
      {
        type: "p",
        text: "Para ordenar por varios criterios, `compareByDescending { }` define el primero y `.thenBy { }` desempata. `sortedBy` y `sortedWith` devuelven una lista nueva; la original queda igual. `take(2)` se queda con los dos primeros.",
      },
      {
        type: "try",
        prompt: "Con la lista `ventas`, ¿cómo obtendrías un mapa con el promedio de monto por región? Pista: combina `groupBy` con `mapValues` y `average`.",
        answer: "`ventas.groupBy { it.region }.mapValues { (_, vs) -> vs.map { it.monto }.average() }` da `{norte=160.0, sur=65.0}`. `average()` devuelve un `Double`. Es el mismo patrón de antes: agrupar y después resumir cada grupo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Errores típicos: escribir `filter { }.size` en lugar de `count { }`, o `filter { }.first()` en lugar de `first { }`: crean una lista intermedia sin necesidad. Y buscar con `find` dentro de un bucle sobre una lista grande: arma antes un mapa con `associateBy { it.id }` y busca por clave.",
      },
      {
        type: "check",
        question: "Quieres los tres productos más baratos de una lista, y si hay empate de precio, en orden alfabético. ¿Qué cadena es correcta?",
        options: [
          "`productos.sortedBy { it.precio }.take(3)`",
          "`productos.sortedWith(compareBy<Producto> { it.precio }.thenBy { it.nombre }).take(3)`",
          "`productos.take(3).sortedWith(compareBy<Producto> { it.precio }.thenBy { it.nombre })`",
        ],
        answer: 1,
        explanation: "La primera no desempata por nombre. La tercera toma los tres primeros de la lista original y recién después ordena, así que puede dejar afuera a los más baratos. El orden de las operaciones importa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes resolver los ejercicios de totales por cliente y de palabras más frecuentes. Muchas de estas operaciones son funciones de extensión: funciones que se «pegan» a tipos que no escribiste tú. En la próxima lección vas a crear las tuyas.",
      },
    ],
    keyTakeaways: [
      "`filter` descarta, `map` transforma y `sumOf`, `count` o `any` resumen.",
      "`groupBy` + `mapValues` agrupa y resume; `groupingBy { }.eachCount()` cuenta.",
      "`compareBy { }.thenBy { }` ordena por varios criterios.",
      "Las operaciones devuelven colecciones nuevas: el orden en que las encadenas importa.",
    ],
    practice: ["kotlin-totales-por-cliente", "kotlin-frecuencia-de-palabras"],
  },

  // ───────────── 12 ─────────────
  {
    slug: "kotlin-funciones-de-extension",
    title: "Funciones de extensión",
    summary: "Agrega funciones a tipos que no escribiste, como String o List, y entiende por qué se resuelven según el tipo declarado y no el real.",
    skillId: "kotlin",
    level: "intermedio",
    minutes: 7,
    module: "Trabajar con datos",
    objective: "agregar funciones a tipos existentes y explicar por qué se resuelven según el tipo declarado.",
    blocks: [
      {
        type: "p",
        text: "En tu app tienes que formatear precios en centavos como «$ 1.234,50» en diez pantallas distintas. Lo ideal sería escribir `precio.comoPesos()`, pero `Long` es un tipo de Kotlin y no puedes modificarlo. La salida clásica es una clase `Utilidades` con funciones estáticas. Kotlin tiene algo mejor.",
      },
      {
        type: "term",
        term: "Función de extensión",
        definition: "una función que se declara fuera de un tipo pero se llama como si fuera parte de él: `fun Long.comoPesos()` se usa como `precio.comoPesos()`.",
      },
      {
        type: "term",
        term: "Receptor",
        definition: "el objeto sobre el que se llama una función de extensión. En `precio.comoPesos()`, el receptor es `precio`, y dentro de la función se accede a él con `this`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ponerle un accesorio a un celular: una funda con soporte no cambia cómo está fabricado el teléfono, pero le agrega algo útil por fuera. La extensión no modifica la clase: solo te da una forma más cómoda de usarla.",
      },
      { type: "h2", text: "Cómo se escribe" },
      {
        type: "code",
        lang: "kotlin",
        code: `fun Long.comoPesos(): String {
    val pesos = this / 100
    val centavos = (this % 100).toString().padStart(2, '0')
    return "$ $pesos,$centavos"
}
fun String.esEmailBasico(): Boolean =
    count { it == '@' } == 1 && substringAfter('@').contains('.')

val <T> List<T>.segundoOrNull: T?
    get() = if (size >= 2) this[1] else null

fun main() {
    println(123_450L.comoPesos())             // $ 1234,50
    println("ana@correo.com".esEmailBasico()) // true
}`,
      },
      {
        type: "p",
        text: "Antes del nombre de la función va el tipo que extiendes y un punto. Dentro, `this` es el receptor, y puedes omitirlo: `count { }` en `esEmailBasico` es `this.count { }`. También hay **propiedades de extensión**, como `segundoOrNull`, que se calculan cada vez que se leen.",
      },
      {
        type: "check",
        question: "¿Qué imprime `\"hola\".esEmailBasico()`?",
        options: [
          "`false`",
          "Error de compilación, porque `String` no tiene ese método.",
          "`true`",
        ],
        answer: 0,
        explanation: "La extensión se puede llamar sobre cualquier `String`. \"hola\" no tiene ninguna `@`, así que la condición es falsa.",
      },
      { type: "h2", text: "Lo que una extensión no puede hacer" },
      {
        type: "p",
        text: "Por dentro, una extensión es una función común que recibe el objeto como primer parámetro. Por eso no puede leer miembros `private` de la clase, y se elige mirando el **tipo declarado** de la variable, no el tipo real del objeto en ese momento.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `open class Animal
class Gato : Animal()

fun Animal.sonido() = "..."
fun Gato.sonido() = "miau"

fun main() {
    val a: Animal = Gato()
    println(a.sonido())    // "...": se eligió por el tipo declarado (Animal)
}`,
      },
      {
        type: "compare",
        caption: "Función miembro frente a extensión",
        columns: ["Función miembro", "Función de extensión"],
        rows: [
          { label: "Dónde se declara", values: ["Dentro de la clase", "En cualquier archivo"] },
          { label: "Ve lo privado", values: ["Sí", "No"] },
          { label: "Se elige por", values: ["El tipo real del objeto", "El tipo declarado de la variable"] },
          { label: "Si hay conflicto de nombre", values: ["Gana siempre", "Se ignora"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: llenar el proyecto de extensiones sobre `String` o `Any` para todo. Se vuelven difíciles de encontrar y el autocompletado se llena de ruido. Úsalas para utilidades claras y del dominio, y agrúpalas en archivos con nombres que digan qué hay adentro, como `Precios.kt`.",
      },
      {
        type: "try",
        prompt: "Escribe una extensión `fun String.iniciales(): String` que, para \"ana maría lópez\", devuelva \"AML\". Usa operaciones de colecciones de la lección anterior.",
        answer: "`fun String.iniciales(): String = split(\" \").filter { it.isNotEmpty() }.joinToString(\"\") { it.first().uppercase() }`. `split` corta por espacios, `filter` descarta huecos y `joinToString` une la primera letra de cada palabra en mayúscula. Fíjate que `split` se llama sobre `this` sin escribirlo.",
      },
      {
        type: "check",
        question: "Una librería tiene `class Ticket { fun total(): Long }` y tú escribes `fun Ticket.total(): Long = 0`. ¿Qué pasa al llamar `ticket.total()`?",
        options: [
          "Se usa tu extensión, porque es más reciente y está en tu propio módulo.",
          "Se usa la función de la clase: el miembro siempre gana.",
          "Error de compilación por nombre duplicado.",
        ],
        answer: 1,
        explanation: "Las extensiones no pueden reemplazar comportamiento existente. Si el tipo ya tiene un miembro con la misma firma, se llama al miembro, y el IDE te avisa que la extensión queda «tapada».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Combinando extensiones y lambdas, la biblioteca estándar ofrece cinco funciones pequeñas que vas a ver en todo código Kotlin: `let`, `apply`, `also`, `run` y `with`. En la próxima lección aprendes a elegir entre ellas sin confundirte.",
      },
    ],
    keyTakeaways: [
      "Una extensión agrega una función a un tipo existente sin modificarlo: `fun Long.comoPesos()`.",
      "Dentro de la extensión, `this` es el receptor y puede omitirse.",
      "Se elige por el tipo declarado y no ve lo privado; si existe un miembro igual, gana el miembro.",
      "Úsalas para utilidades claras del dominio, no para todo.",
    ],
  },

  // ───────────── 13 ─────────────
  {
    slug: "kotlin-scope-functions",
    title: "Scope functions: let, apply, also, run y with",
    summary: "Aprende a elegir entre let, apply, also, run y with según cómo te refieres al objeto y qué devuelve, y evita anidarlas.",
    skillId: "kotlin",
    level: "intermedio",
    minutes: 7,
    module: "Trabajar con datos",
    objective: "elegir la scope function adecuada según cómo te refieres al objeto y qué devuelve.",
    blocks: [
      {
        type: "p",
        text: "Abres un archivo de un proyecto real y ves `usuario?.let { }`, `Request().apply { }` y `.also { log(it) }`. Son cinco funciones que se parecen mucho y que cualquier código Kotlin usa a diario. Bien usadas, ahorran líneas; mal usadas, nadie entiende a qué objeto se refiere cada línea.",
      },
      {
        type: "term",
        term: "Scope function",
        definition: "una función de la biblioteca estándar que ejecuta un bloque de código «en el contexto» de un objeto, para no repetir su nombre en cada línea.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en llevar el auto al taller. A veces lo dejas, lo arreglan y te devuelven el mismo auto (`apply`, `also`). Otras veces lo dejas para que te den un presupuesto: te devuelven otra cosa, un papel con un precio (`let`, `run`). La pregunta clave es: ¿qué me devuelven al final?",
      },
      { type: "h2", text: "Dos preguntas para elegir" },
      {
        type: "compare",
        caption: "Las cinco scope functions",
        columns: ["Dentro del bloque, el objeto es", "Devuelve"],
        rows: [
          { label: "`let`", values: ["`it`", "El resultado del bloque"] },
          { label: "`run`", values: ["`this`", "El resultado del bloque"] },
          { label: "`with(obj)`", values: ["`this`", "El resultado del bloque"] },
          { label: "`apply`", values: ["`this`", "El mismo objeto"] },
          { label: "`also`", values: ["`it`", "El mismo objeto"] },
        ],
      },
      {
        type: "p",
        text: "Con `this` accedes a los miembros sin nombrarlos, como si estuvieras dentro de la clase. Con `it` el objeto tiene nombre, útil cuando lo pasas a otra función. Y si devuelve el mismo objeto, puedes seguir encadenando.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `class Solicitud {
    var url = ""
    var metodo = "GET"
    val headers = mutableMapOf<String, String>()
}

val req = Solicitud().apply {              // configurar y devolver el objeto
    url = "https://api.tienda.com/pedidos"
    metodo = "POST"
    headers["Content-Type"] = "application/json"
}.also { println("Creada: \${it.metodo} \${it.url}") }   // efecto lateral

val email: String? = "ana@tienda.com"
val dominio = email?.let { it.substringAfter('@') } ?: "sin email"   // solo si no es null
val resumen = with(req) { "$metodo $url (\${headers.size} headers)" }`,
      },
      {
        type: "list",
        items: [
          "`apply`: configurar un objeto recién creado.",
          "`also`: hacer algo extra (un log, una validación) sin cortar la cadena.",
          "`?.let`: ejecutar algo solo si el valor no es `null`, o transformarlo.",
          "`run` y `with`: calcular un resultado usando varios miembros de un objeto.",
        ],
      },
      {
        type: "check",
        question: "Quieres crear un `Usuario`, asignarle nombre y email, y guardarlo en una variable. ¿Qué función encaja?",
        options: [
          "`let`, porque devuelve el resultado del bloque, que es el usuario configurado.",
          "`apply`, porque usa `this` y devuelve el mismo objeto ya configurado.",
          "`with`, porque no es una extensión y así no hace falta un objeto previo.",
        ],
        answer: 1,
        explanation: "`apply` está pensada para configurar: dentro escribes `nombre = ...` sin repetir el objeto, y al final te devuelve el mismo usuario. Con `let` tendrías que devolverlo a mano en la última línea.",
      },
      { type: "h2", text: "Cuándo no usarlas" },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: anidarlas. Un `let` dentro de un `apply` dentro de otro `let` mezcla varios `it` y `this`, y el lector pierde la pista de a qué objeto apunta cada uno. Si dudas, usa una variable local con buen nombre: es más larga y mucho más clara.",
      },
      {
        type: "p",
        text: "Otra señal de abuso es un `?.let { }` de diez líneas con varias ramas. Muchas veces se lee mejor un `if (x != null)` común: el smart cast hace el mismo trabajo. Las scope functions son para bloques cortos.",
      },
      {
        type: "try",
        prompt: "Reescribe este código con una scope function: `val lista = mutableListOf<String>()`, `lista.add(\"a\")`, `lista.add(\"b\")`, `println(lista.size)`, todo en una sola expresión que deje la lista en `lista`.",
        answer: "`val lista = mutableListOf<String>().apply { add(\"a\"); add(\"b\") }.also { println(it.size) }`. `apply` configura con `this` (por eso `add` va sin nombre) y devuelve la lista; `also` imprime sin cambiar lo que se guarda. Para listas también existe `buildList { }`.",
      },
      {
        type: "check",
        question: "¿Qué guarda `val n = \"kotlin\".also { println(it) }`?",
        options: [
          "`Unit`, porque `println` no devuelve nada.",
          "`\"kotlin\"`, porque `also` devuelve el mismo objeto.",
          "`6`, porque `also` devuelve la longitud del texto que recibe.",
        ],
        answer: 1,
        explanation: "`also` ignora lo que devuelve el bloque y devuelve siempre el objeto original. Con `let`, en cambio, `n` sería `Unit`, el resultado de `println`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste el módulo de datos. En el próximo módulo entras a los problemas de un proyecto real, y el primero es inevitable: qué hacer cuando algo sale mal. Vas a ver excepciones, validaciones y cómo modelar errores como valores.",
      },
    ],
    keyTakeaways: [
      "`apply` y `also` devuelven el mismo objeto; `let`, `run` y `with` devuelven el resultado del bloque.",
      "`this` deja usar los miembros sin nombrarlos; `it` le da un nombre al objeto.",
      "`apply` para configurar, `also` para efectos laterales, `?.let` para valores anulables.",
      "No las anides: si dudas, una variable local con nombre es más clara.",
    ],
  },

  // ───────────── 14 ─────────────
  {
    slug: "kotlin-errores-y-excepciones",
    title: "Errores: excepciones, require y resultados",
    summary: "Falla rápido con require, check y error, cierra recursos con use, captura con try como expresión y modela errores esperados con sealed.",
    skillId: "kotlin",
    level: "intermedio",
    minutes: 9,
    module: "Proyectos reales",
    objective: "fallar rápido con `require` y `check`, cerrar recursos con `use` y modelar errores esperados como valores.",
    blocks: [
      {
        type: "p",
        text: "Un usuario intenta retirar más dinero del que tiene en su billetera virtual. Otro día, un programador llama a la función de retiro con un monto negativo. Las dos cosas son «errores», pero no son iguales: uno es parte normal del negocio y el otro es un bug. Tratarlos igual lleva a código confuso.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "una señal que interrumpe el programa cuando algo sale mal. Sube por las funciones que se llamaron hasta que alguna la captura; si nadie lo hace, el programa termina.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una excepción es como la alarma de incendio de un edificio: corta todo lo que se estaba haciendo y la gente baja piso por piso hasta que alguien con autoridad decide qué hacer. Sirve para emergencias. No la usarías para avisar que se acabó el café: eso es un aviso normal.",
      },
      { type: "h2", text: "Fallar rápido ante errores de programación" },
      {
        type: "code",
        lang: "kotlin",
        code: `fun retirar(cuenta: Cuenta, monto: Long) {
    require(monto > 0) { "monto debe ser positivo: $monto" }    // IllegalArgumentException
    check(cuenta.activa) { "la cuenta está cerrada" }            // IllegalStateException
    // ...
}

fun dividir(a: Long, b: Long): Long =
    if (b == 0L) error("división por cero") else a / b`,
      },
      {
        type: "list",
        items: [
          "`require`: el argumento que te pasaron no tiene sentido.",
          "`check`: el objeto está en un estado en el que esto no debería pasar.",
          "`error(\"...\")`: lanza una excepción con tu mensaje en cualquier lugar.",
        ],
      },
      {
        type: "term",
        term: "Nothing",
        definition: "el tipo de algo que nunca termina normalmente, como `error()` o `throw`. Por eso `val n = x ?: error(\"falta\")` compila: si llega a `error`, nunca hay un valor que guardar.",
      },
      {
        type: "p",
        text: "Kotlin **no obliga** a capturar excepciones, a diferencia de Java con sus excepciones verificadas. Tú decides dónde manejarlas. Además, `try` es una expresión: `val n = try { s.toInt() } catch (e: NumberFormatException) { 0 }` guarda el número o un 0.",
      },
      {
        type: "check",
        question: "Una función `crearTurno(hora: Int)` recibe `hora = 27`. ¿Qué conviene usar?",
        options: [
          "`require(hora in 0..23) { \"hora inválida: $hora\" }`",
          "`check(hora in 0..23)`, porque valida cualquier condición del programa.",
          "Ignorarlo y guardar el turno igual; ya se validará al mostrarlo.",
        ],
        answer: 0,
        explanation: "El problema está en el argumento recibido, y para eso existe `require`. `check` es para el estado del objeto. Ignorarlo guarda datos imposibles que fallarán más tarde, lejos de la causa.",
      },
      { type: "h2", text: "Cerrar recursos con use" },
      {
        type: "code",
        lang: "kotlin",
        code: `import java.io.File

fun primeraLinea(ruta: String): String? =
    File(ruta).bufferedReader().use { it.readLine() }   // se cierra siempre`,
        caption: "`use` cierra el archivo al terminar el bloque, aunque haya una excepción en el medio.",
      },
      { type: "h2", text: "Errores esperados: mejor como valores" },
      {
        type: "p",
        text: "El saldo insuficiente no es un bug: pasa todos los días. Si lo lanzas como excepción, quien llama puede olvidarse de capturarlo. Mejor modelarlo con un tipo `sealed`, como en la lección 8, y el compilador obligará a manejar cada caso con `when`.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `sealed interface ResultadoRetiro {
    data class Ok(val saldoRestante: Long) : ResultadoRetiro
    data class SaldoInsuficiente(val faltan: Long) : ResultadoRetiro
    data object CuentaBloqueada : ResultadoRetiro
}

fun mensaje(r: ResultadoRetiro): String = when (r) {
    is ResultadoRetiro.Ok -> "Listo, te quedan \${r.saldoRestante}"
    is ResultadoRetiro.SaldoInsuficiente -> "Te faltan \${r.faltan}"
    ResultadoRetiro.CuentaBloqueada -> "Tu cuenta está bloqueada"
}`,
      },
      {
        type: "compare",
        caption: "¿Excepción o valor?",
        columns: ["Excepción", "Tipo sealed de resultado"],
        rows: [
          { label: "Para qué", values: ["Bugs y fallas inesperadas (red caída, dato imposible)", "Casos normales del negocio (saldo insuficiente, usuario no encontrado)"] },
          { label: "Si quien llama lo olvida", values: ["Se entera en producción", "No compila el `when`"] },
          { label: "Ejemplo", values: ["`require(monto > 0)`", "`ResultadoRetiro.SaldoInsuficiente`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con `runCatching { }`: es cómodo porque devuelve un `Result` con éxito o fallo, pero captura **cualquier** error, incluida la señal de cancelación de las coroutines (lo verás en la lección 19). Y nunca escribas un `catch (e: Exception)` que solo registra y sigue como si nada.",
      },
      {
        type: "try",
        prompt: "Estás evaluando expresiones de una calculadora: «3 4 +» está bien, «3 +» no tiene suficientes números y «3 0 /» divide por cero. ¿Cómo modelarías el resultado de evaluar una línea sin usar excepciones para los casos inválidos?",
        answer: "Con un tipo sellado: `sealed interface Evaluacion { data class Valor(val n: Long) : Evaluacion; data class Invalida(val motivo: String) : Evaluacion }`. Quien imprime hace `when` sobre el resultado y muestra el número o «error». Así, un caso inválido es un valor más, no una alarma. Es la idea del ejercicio de la calculadora RPN; para la pila de números te sirve un `ArrayDeque<Long>` con `addLast` y `removeLast`.",
      },
      {
        type: "check",
        question: "Tu servicio llama a una API externa que a veces no responde. ¿Qué hace un buen manejo del error?",
        options: [
          "`catch (e: Exception) { println(e) }` alrededor de la llamada y seguir como si nada hubiera pasado.",
          "Capturar el error específico donde puedas decidir algo (reintentar o avisar) y propagar el resto con contexto.",
          "No capturar nada nunca: Kotlin no tiene excepciones verificadas y el framework ya devuelve un error genérico.",
        ],
        answer: 1,
        explanation: "Capturar todo y seguir esconde fallas reales. No capturar nunca deja al usuario con una caída. Lo correcto es capturar donde tienes algo útil que hacer y, si no, dejar que suba con un mensaje que explique qué se estaba haciendo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes resolver la calculadora RPN. En la próxima lección vas a entender una pieza que viste de reojo varias veces, como en `List<String>` o en `Result<T>`: los genéricos, y las palabras `in` y `out` que aparecen en muchas firmas.",
      },
    ],
    keyTakeaways: [
      "`require` valida argumentos, `check` valida estado y `error()` lanza con tu mensaje.",
      "Kotlin no obliga a capturar excepciones, y `try` es una expresión.",
      "`use` cierra recursos aunque haya un error.",
      "Modela los errores esperados del negocio con tipos `sealed` y deja las excepciones para lo inesperado.",
    ],
    practice: ["kotlin-calculadora-rpn-sealed"],
  },

  // ───────────── 15 ─────────────
  {
    slug: "kotlin-genericos-y-varianza",
    title: "Genéricos y varianza: in, out y reified",
    summary: "Escribe código genérico con restricciones, entiende por qué List<Gato> sirve como List<Animal> gracias a out, y usa reified para conocer el tipo.",
    skillId: "kotlin",
    level: "avanzado",
    minutes: 9,
    module: "Proyectos reales",
    objective: "escribir funciones y clases genéricas, leer firmas con `in` y `out` y usar `reified` para conocer el tipo.",
    blocks: [
      {
        type: "p",
        text: "Escribiste una caché para guardar usuarios por id. Al mes necesitas otra para productos y otra para tarifas. Copiar la clase tres veces cambiando solo el tipo es tentador, pero cualquier bug tendrás que arreglarlo tres veces. ¿Cómo escribes una caché que sirva para cualquier tipo sin perder la seguridad de tipos?",
      },
      {
        type: "term",
        term: "Genérico",
        definition: "código que funciona con un tipo que se decide al usarlo. En `Cache<K, V>`, `K` y `V` son parámetros de tipo: quien crea la caché dice si son `Int` y `Usuario`, o `String` y `Producto`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un genérico es como un envase con etiqueta en blanco. El molde del frasco es siempre el mismo, pero al usarlo escribes «mermelada» o «aceitunas», y desde ese momento solo entra eso. No es una bolsa donde cabe cualquier cosa: la etiqueta se respeta.",
      },
      { type: "h2", text: "Funciones y clases genéricas" },
      {
        type: "code",
        lang: "kotlin",
        code: `fun <T : Comparable<T>> maximo(a: T, b: T): T = if (a >= b) a else b

class Cache<K : Any, V : Any>(private val capacidad: Int) {
    private val datos = LinkedHashMap<K, V>()

    operator fun get(clave: K): V? = datos[clave]
    operator fun set(clave: K, valor: V) {
        if (datos.size >= capacidad) datos.remove(datos.keys.first())
        datos[clave] = valor
    }
}

val usuarios = Cache<Int, String>(capacidad = 100)
// usuarios["uno"] = "Ana"     // no compila: la clave es Int`,
      },
      {
        type: "p",
        text: "`<T : Comparable<T>>` es una **restricción**: `T` puede ser cualquier tipo que se pueda comparar, como `Int` o `String`. `K : Any` prohíbe tipos anulables. Y `operator fun get` y `set` permiten usar la caché con corchetes, como un mapa.",
      },
      {
        type: "check",
        question: "¿Qué pasa con `maximo(3, \"siete\")`?",
        options: [
          "Devuelve \"siete\", porque Kotlin compara los dos como texto y es más largo.",
          "No compila: los dos argumentos deben ser del mismo tipo `T`.",
          "Devuelve 3, porque al mezclar tipos los números van primero.",
        ],
        answer: 1,
        explanation: "La firma dice que `a` y `b` son ambos de tipo `T`. Un `Int` y un `String` no comparten un `T` comparable, así que el compilador lo rechaza antes de ejecutar.",
      },
      { type: "h2", text: "Varianza: out produce, in consume" },
      {
        type: "p",
        text: "Si `Gato` es un `Animal`, ¿una `MutableList<Gato>` es una `MutableList<Animal>`? No. Si lo fuera, podrías meter un `Perro` en la lista de gatos a través de la referencia de animales. En cambio, `List<Gato>` sí sirve como `List<Animal>`: `List` solo deja leer, y leer un gato como animal es seguro.",
      },
      {
        type: "term",
        term: "Varianza",
        definition: "la regla que dice si un tipo genérico de un subtipo (como `List<Gato>`) puede usarse donde se pide el del tipo general (`List<Animal>`).",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `interface Fuente<out T> { fun siguiente(): T }     // solo devuelve T
interface Destino<in T> { fun enviar(valor: T) }    // solo recibe T

open class Animal(val nombre: String)
class Gato(nombre: String) : Animal(nombre)

fun registrar(f: Fuente<Animal>) = println(f.siguiente().nombre)

// object : Fuente<Gato> { } crea en el momento un objeto que cumple la interfaz
val gatos: Fuente<Gato> = object : Fuente<Gato> { override fun siguiente() = Gato("Michi") }
// registrar(gatos) compila gracias a out`,
      },
      {
        type: "compare",
        caption: "Los tres casos de varianza",
        columns: ["Declaración", "Se puede usar…"],
        rows: [
          { label: "`out T` (solo produce)", values: ["`List<out E>`, `Fuente<out T>`", "`Fuente<Gato>` donde piden `Fuente<Animal>`"] },
          { label: "`in T` (solo consume)", values: ["`Comparator<in T>`, `Destino<in T>`", "`Destino<Animal>` donde piden `Destino<Gato>`"] },
          { label: "Sin modificador", values: ["`MutableList<E>`", "Solo con el tipo exacto"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Regla para recordar: lo que sale es `out`, lo que entra es `in`. Si ves `List<*>`, es una lista de «algún tipo que no sé»: puedes leer elementos como `Any?`, pero no agregar nada.",
      },
      { type: "h2", text: "Tipos que se borran y reified" },
      {
        type: "p",
        text: "En la JVM, los tipos genéricos se **borran** al compilar: al ejecutar, una `List<String>` es solo una `List`. Por eso `x is List<String>` no compila. La salida es una función `inline` con `reified T`: el compilador copia el código en cada llamada y ahí sí conoce el tipo real.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `inline fun <reified T> List<Any>.soloDe(): List<T> = filter { it is T }.map { it as T }

val mezcla: List<Any> = listOf(1, "dos", 3.0, "cuatro")
println(mezcla.soloDe<String>())     // [dos, cuatro]`,
        caption: "La biblioteca estándar ya trae esta función: `filterIsInstance<T>()`.",
      },
      {
        type: "try",
        prompt: "Ktor recibe el cuerpo de una petición con `call.receive<Pedido>()` y kotlinx.serialization decodifica con `Json.decodeFromString<Pedido>(texto)`. Sin mirar la firma, ¿cómo crees que están declaradas para saber que tienen que crear un `Pedido`?",
        answer: "Son funciones `inline` con un parámetro `reified T`. Como el tipo no se borra en esas llamadas, la librería sabe que debe crear un `Pedido` sin que le pases `Pedido::class` aparte. Cuando veas `<reified T>` en una firma, sabes que la función es `inline`.",
      },
      {
        type: "check",
        question: "Escribes `fun imprimirTodos(animales: MutableList<Animal>)` y no te deja pasarle una `MutableList<Gato>`. La función solo lee. ¿Qué cambio es correcto?",
        options: [
          "Recibir `List<Animal>`, que es de solo lectura y covariante.",
          "Convertir la lista con `as MutableList<Animal>`.",
          "Cambiar `Gato` para que no herede de `Animal` y crear otra función para gatos.",
        ],
        answer: 0,
        explanation: "`List` está declarada con `out`, así que acepta `List<Gato>` donde se pide `List<Animal>`. Forzar con `as` engaña al compilador y abre la puerta a meter un perro entre los gatos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes las piezas del lenguaje para escribir código serio. Pero un proyecto real también necesita construirse, bajar librerías y correr tests. En la próxima lección vas a leer y modificar la configuración de Gradle de un proyecto Kotlin.",
      },
    ],
    keyTakeaways: [
      "Los genéricos permiten escribir una clase o función para muchos tipos sin perder seguridad.",
      "Las restricciones (`T : Comparable<T>`) limitan qué tipos se aceptan.",
      "`out` es para tipos que solo se producen y `in` para los que solo se consumen; sin modificador, el tipo es exacto.",
      "Los tipos genéricos se borran al ejecutar; `inline` + `reified` los recupera.",
    ],
  },

  // ───────────── 16 ─────────────
  {
    slug: "kotlin-gradle-y-dependencias",
    title: "Gradle: construir el proyecto y sumar librerías",
    summary: "Lee un build.gradle.kts, agrega dependencias con un version catalog, fija la JDK con jvmToolchain y conoce las tareas que usa un equipo.",
    skillId: "kotlin",
    level: "intermedio",
    minutes: 8,
    module: "Proyectos reales",
    objective: "leer un `build.gradle.kts`, agregar dependencias con un version catalog y fijar la versión de la JDK.",
    blocks: [
      {
        type: "p",
        text: "Te sumas a un equipo y te dicen: «clona el repo y corre los tests». El proyecto usa veinte librerías, cada una con su versión, y tiene que compilar igual en tu laptop, en la de tus compañeros y en el servidor de integración continua. Nadie las instala a mano: de eso se encarga Gradle.",
      },
      {
        type: "term",
        term: "Gradle",
        definition: "la herramienta que construye proyectos Kotlin y Android: descarga las librerías, compila, corre los tests y empaqueta la aplicación, siguiendo lo que dice un archivo de configuración.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "una librería de otra persona que tu proyecto usa, como Ktor o una librería de tests. Se identifica por grupo, nombre y versión.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Gradle es como el jefe de cocina con la receta impresa. La receta (`build.gradle.kts`) dice qué ingredientes comprar y de qué marca (las dependencias con su versión) y en qué orden cocinar. Cualquier cocinero que siga la receta obtiene el mismo plato.",
      },
      { type: "h2", text: "El archivo build.gradle.kts" },
      {
        type: "code",
        lang: "kotlin",
        code: `plugins {
    alias(libs.plugins.kotlin.jvm)
    application
}

kotlin { jvmToolchain(21) }            // todos compilan con la misma JDK

dependencies {
    implementation(libs.ktor.server.netty)
    implementation(libs.kotlinx.coroutines.core)
    testImplementation(kotlin("test"))
}

application { mainClass.set("tienda.MainKt") }
tasks.test { useJUnitPlatform() }`,
      },
      {
        type: "p",
        text: "El archivo está escrito en Kotlin (por eso termina en `.kts`), así que el IDE te autocompleta. `plugins` activa capacidades, como compilar Kotlin para la JVM. `dependencies` lista las librerías. `implementation` las usa el código de la app; `testImplementation`, solo los tests.",
      },
      {
        type: "check",
        question: "Agregas MockK, una librería para tests, como `implementation(libs.mockk)`. ¿Qué problema tiene?",
        options: [
          "Ninguno: `implementation` sirve para todo y Gradle descarta sola lo que no se usa.",
          "MockK termina empaquetada con la app de producción; debería ir en `testImplementation`.",
          "MockK no se puede declarar en Gradle; hay que copiar el `.jar` a mano en la carpeta `libs`.",
        ],
        answer: 1,
        explanation: "Lo que va en `implementation` viaja con tu aplicación. Una librería de tests en producción ocupa espacio y suma superficie de ataque sin aportar nada. `testImplementation` la deja disponible solo para los tests.",
      },
      { type: "h2", text: "Version catalog: las versiones en un solo lugar" },
      {
        type: "p",
        text: "¿De dónde sale `libs.ktor.server.netty`? De un **version catalog**: un archivo `gradle/libs.versions.toml` donde el equipo anota cada librería y su versión una sola vez. Si el proyecto tiene varios módulos, todos usan las mismas versiones y actualizar es cambiar una línea.",
      },
      {
        type: "code",
        lang: "toml",
        code: `[versions]
ktor = "3.3.0"

[libraries]
ktor-server-netty = { module = "io.ktor:ktor-server-netty", version.ref = "ktor" }

[plugins]
kotlin-jvm = { id = "org.jetbrains.kotlin.jvm", version = "2.2.20" }`,
        caption: "Los números de versión son de ejemplo: usa los que indique la documentación oficial al crear tu proyecto.",
      },
      {
        type: "diagram",
        caption: "Qué pasa cuando corres `./gradlew build`.",
        layout: "flow",
        nodes: [
          { label: "Lee la configuración", sub: "build.gradle.kts + catálogo" },
          { label: "Descarga dependencias", sub: "desde Maven Central" },
          { label: "Compila", sub: "Kotlin → bytecode", highlight: true },
          { label: "Corre los tests" },
          { label: "Empaqueta", sub: "un .jar listo" },
        ],
      },
      {
        type: "list",
        items: [
          "`./gradlew build`: compila, corre tests y empaqueta.",
          "`./gradlew test`: solo los tests.",
          "`./gradlew run`: ejecuta la app (con el plugin `application`).",
          "`./gradlew dependencies`: muestra qué librerías trajo cada una (útil ante conflictos).",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Usa siempre `./gradlew` (el Gradle Wrapper que viene en el repo) y no un Gradle instalado en tu máquina: así todos usan la misma versión. Y para librerías que generan código, el estándar actual es **KSP**; kapt, la herramienta anterior, está en modo mantenimiento.",
      },
      {
        type: "try",
        prompt: "Tu servicio funciona en tu laptop, pero en el servidor de integración continua falla con un error de versión de Java. ¿Qué línea del `build.gradle.kts` revisarías y por qué?",
        answer: "`kotlin { jvmToolchain(21) }`. Fija con qué JDK se compila el proyecto, sin depender de la que tenga instalada cada máquina; Gradle puede descargarla si falta. Si no está, cada máquina compila con su propia Java y aparecen diferencias como esta.",
      },
      {
        type: "check",
        question: "Dos módulos de tu proyecto usan Ktor y cada uno escribe su versión a mano. Uno se actualiza y el otro no. ¿Qué lo evita?",
        options: [
          "Copiar y pegar la versión con más cuidado y revisarla en cada pull request.",
          "Declarar la versión una vez en el version catalog y referenciarla desde ambos módulos.",
          "Usar `api` en lugar de `implementation`, para que un módulo herede la versión del otro.",
        ],
        answer: 1,
        explanation: "El catálogo centraliza las versiones: los módulos usan `libs.ktor...` y nadie escribe números a mano. `api` cambia otra cosa: si la dependencia se expone a quien use tu módulo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos proyectos Kotlin conviven con código Java, propio o de librerías. En la próxima lección vas a ver cómo se llaman entre sí y dónde se puede escapar un `null` en esa frontera.",
      },
    ],
    keyTakeaways: [
      "Gradle descarga librerías, compila, corre tests y empaqueta según `build.gradle.kts`.",
      "`implementation` es para la app; `testImplementation`, solo para los tests.",
      "El version catalog (`libs.versions.toml`) centraliza las versiones de todo el proyecto.",
      "`jvmToolchain` y `./gradlew` hacen que todos compilen igual.",
    ],
  },
];

export default lessons;
