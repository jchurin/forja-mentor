import type { Track } from "../types";

const track: Track = {
  slug: "kotlin",
  title: "Kotlin de cero a producción",
  description:
    "Domina Kotlin 2 con null safety, funciones de orden superior, clases selladas, coroutines y Flow, y llévalo a producción en backend con Ktor o en Android.",
  kind: "tecnologia",
  icon: "🟣",
  skillIds: ["kotlin"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "kotlin-introduccion-y-herramientas",
      title: "Kotlin 2: modelo mental, herramientas y primer programa",
      summary:
        "Qué es Kotlin 2, dónde se ejecuta, cómo instalarlo con Gradle o IntelliJ y la sintaxis base: val, var, inferencia y plantillas de texto.",
      skillId: "kotlin",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Kotlin es un lenguaje con tipado estático creado por JetBrains que compila principalmente a bytecode de la JVM, pero también a JavaScript, WebAssembly y binarios nativos mediante **Kotlin Multiplatform**. Desde 2019 es el lenguaje preferido para Android y hoy se usa muchísimo en backend con Spring Boot y Ktor. Su promesa es simple: ser tan expresivo como un lenguaje de scripting, tan seguro como un lenguaje con tipos fuertes y totalmente interoperable con Java.",
        },
        { type: "h2", text: "Qué cambió con Kotlin 2" },
        {
          type: "p",
          text: "Kotlin 2.0 estabilizó el compilador **K2**, reescrito desde cero. Para ti como desarrollador significa compilaciones notablemente más rápidas, un análisis de tipos más inteligente (los smart casts funcionan en más casos) y una base común para todas las plataformas. Las versiones 2.x posteriores siguen añadiendo mejoras pequeñas pero útiles, como las condiciones `guard` dentro de `when` o la interpolación con varios signos de dólar. Si empiezas hoy, empieza directamente con Kotlin 2.",
        },
        { type: "h2", text: "Herramientas que vas a usar" },
        {
          type: "list",
          items: [
            "**IntelliJ IDEA** o **Android Studio**: el soporte de Kotlin es de primera porque lo hace el mismo equipo que crea el lenguaje.",
            "**Gradle** con el **Kotlin DSL** (`build.gradle.kts`): el sistema de construcción estándar. Maven también funciona, pero es menos común en proyectos nuevos.",
            "**kotlinc**: el compilador de línea de comandos, útil para scripts y para experimentar. Los archivos `.main.kts` permiten scripting con dependencias.",
            "**Kotlin Playground** y el REPL del IDE para probar fragmentos sin crear un proyecto.",
          ],
        },
        {
          type: "code",
          lang: "kotlin",
          code: `// build.gradle.kts mínimo para una app de consola
plugins {
    kotlin("jvm") version "2.1.0"
    application
}

repositories { mavenCentral() }

kotlin { jvmToolchain(21) }

application { mainClass.set("MainKt") }`,
          caption: "El nombre de clase `MainKt` sale del archivo `Main.kt`: las funciones de nivel superior se compilan dentro de una clase con ese nombre.",
        },
        { type: "h2", text: "val, var e inferencia de tipos" },
        {
          type: "p",
          text: "En Kotlin declaras con `val` (referencia de solo lectura, como `final` en Java) o con `var` (reasignable). La regla de los equipos profesionales es clara: **usa `val` por defecto** y pasa a `var` solo cuando realmente necesitas reasignar. El compilador infiere el tipo a partir del valor inicial, pero puedes escribirlo explícitamente cuando mejore la legibilidad o en APIs públicas.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `fun main() {
    val nombre = "Lucía"          // String inferido
    var intentos: Int = 0         // tipo explícito
    intentos += 1

    val precio = 19.99
    println("Hola, $nombre. Intentos: $intentos")
    println("Con IVA: \${precio * 1.21}")

    val nivel = if (intentos > 3) "alto" else "bajo"   // if es una expresión
    val mensaje = when {
        intentos == 0 -> "sin intentos"
        intentos < 3 -> "pocos"
        else -> "muchos"
    }
    println("$nivel / $mensaje")

    for (i in 1..3) print("$i ")          // rango cerrado: 1 2 3
    for (i in 0 until 3) print("$i ")     // semiabierto: 0 1 2
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`val` no significa inmutable: una `val lista = mutableListOf(1)` no se puede reasignar, pero su contenido sí cambia. La inmutabilidad real depende del tipo del objeto.",
        },
        { type: "h2", text: "Expresiones en lugar de sentencias" },
        {
          type: "p",
          text: "Una diferencia clave frente a Java es que `if`, `when` y `try` son **expresiones**: devuelven un valor. Por eso Kotlin no tiene operador ternario; no lo necesita. `when` reemplaza al `switch` y es mucho más potente: acepta rangos (`in 1..10`), comprobaciones de tipo (`is String`) y condiciones arbitrarias. Cuando se usa como expresión sobre un tipo sellado o un enum, el compilador exige que cubras todos los casos.",
        },
        {
          type: "p",
          text: "Las **plantillas de texto** (`$variable` y `\${expresión}`) sustituyen a la concatenación. Para textos largos están los *raw strings* con triple comilla, que respetan saltos de línea y se limpian con `trimIndent()`. Los números tienen tipos concretos (`Int`, `Long`, `Double`) y **no hay conversiones implícitas**: para pasar un `Int` a `Long` escribes `x.toLong()`. Parece incómodo al principio, pero elimina una familia entera de errores sutiles.",
        },
        { type: "h2", text: "Cómo leer entrada estándar" },
        {
          type: "p",
          text: "En programas de consola usarás `readln()`, que devuelve la línea o lanza una excepción si no hay más entrada, y `readLine()`, que devuelve `String?` y vale `null` al final. Para leer todas las líneas hasta el final, `generateSequence(::readLine)` produce una secuencia perezosa muy idiomática. Lo usarás en los ejercicios de esta ruta.",
        },
      ],
      keyTakeaways: [
        "Kotlin 2 usa el compilador K2: más rápido y con mejor inferencia; empieza directamente con él.",
        "Usa `val` por defecto y `var` solo cuando necesites reasignar.",
        "`if`, `when` y `try` son expresiones que devuelven valor; no hay ternario porque no hace falta.",
        "No hay conversiones numéricas implícitas: usa `toLong()`, `toDouble()`, etc.",
        "Gradle con Kotlin DSL (`build.gradle.kts`) es la forma estándar de construir proyectos.",
      ],
    },
    {
      slug: "kotlin-tipos-y-null-safety",
      title: "Tipos y null safety en Kotlin",
      summary:
        "Aprende el sistema de tipos de Kotlin: tipos anulables, operadores ?. ?: y !!, smart casts y cómo eliminar los NullPointerException de tu código.",
      skillId: "kotlin",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Tony Hoare llamó a la referencia nula su «error de mil millones de dólares». Kotlin ataca ese problema desde el sistema de tipos: **un `String` nunca puede ser `null`**; si un valor puede faltar, su tipo es `String?`. El compilador lleva la cuenta y no te deja usar un valor anulable como si no lo fuera. El resultado es que los `NullPointerException` pasan de ser errores en producción a errores de compilación.",
        },
        { type: "h2", text: "La jerarquía de tipos" },
        {
          type: "list",
          items: [
            "`Any` es la raíz de todos los tipos no anulables; `Any?` es la raíz absoluta.",
            "`Unit` es el tipo de las funciones que no devuelven nada útil (equivale a `void`, pero es un valor real).",
            "`Nothing` es el tipo de las expresiones que nunca terminan normalmente, como `throw` o `TODO()`. Es subtipo de todo, por eso `val x: Int = y ?: throw Error()` compila.",
            "Los tipos numéricos (`Int`, `Long`, `Double`, `Boolean`, `Char`) se compilan a primitivos de la JVM cuando es posible y se encajonan (*boxing*) cuando son anulables o genéricos.",
          ],
        },
        { type: "h2", text: "Las herramientas para manejar null" },
        {
          type: "code",
          lang: "kotlin",
          code: `data class Direccion(val ciudad: String?)
data class Usuario(val nombre: String, val direccion: Direccion?)

fun ciudadDe(usuario: Usuario?): String {
    // ?. llamada segura: si algo es null, toda la cadena vale null
    val ciudad: String? = usuario?.direccion?.ciudad

    // ?: operador Elvis: valor por defecto si la izquierda es null
    return ciudad ?: "desconocida"
}

fun longitud(texto: String?): Int {
    if (texto == null) return 0
    return texto.length            // smart cast: aquí texto es String
}

fun parsearEdad(raw: String): Int {
    val edad = raw.toIntOrNull() ?: throw IllegalArgumentException("Edad inválida: $raw")
    require(edad in 0..150) { "Edad fuera de rango: $edad" }
    return edad
}

fun main() {
    println(ciudadDe(Usuario("Ana", Direccion(null))))   // desconocida
    println(longitud(null))                                // 0
    val correo: String? = "ana@ejemplo.com"
    correo?.let { println("Enviando a $it") }              // solo si no es null
}`,
        },
        {
          type: "p",
          text: "El operador `!!` convierte un `T?` en `T` y lanza `NullPointerException` si el valor es `null`. Úsalo como un grito: «estoy seguro de que aquí no hay null y prefiero fallar rápido». En código de producción, cada `!!` debería tener una justificación clara; casi siempre hay una alternativa mejor con `?:`, `let`, `requireNotNull` o reestructurando el flujo.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los **tipos de plataforma** (`String!` en los mensajes del IDE) aparecen al llamar código Java sin anotaciones de nulabilidad. Kotlin no sabe si pueden ser null y te deja tratarlos como quieras. Decláralos explícitamente como `String?` en la frontera con Java para recuperar la seguridad.",
        },
        { type: "h2", text: "Smart casts y comprobaciones de tipo" },
        {
          type: "p",
          text: "Cuando compruebas `x is String` o `x != null`, el compilador «recuerda» el resultado dentro del bloque y convierte automáticamente el tipo: eso es un **smart cast**. Funciona con variables locales y con propiedades `val` sin getter personalizado del mismo módulo. No funciona con `var` de clase, porque otro hilo podría cambiar el valor entre la comprobación y el uso; en ese caso copia el valor a una `val` local. El compilador K2 amplió los casos en que el smart cast se aplica, por ejemplo después de comprobaciones combinadas con `||` o dentro de lambdas que se ejecutan en el momento.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `fun describir(valor: Any): String = when (valor) {
    is Int -> "entero: \${valor + 1} es su siguiente"
    is String -> "texto de \${valor.length} caracteres"
    is List<*> -> "lista con \${valor.size} elementos"
    else -> "otra cosa"
}

class Sesion { var token: String? = null }

fun usar(sesion: Sesion) {
    val token = sesion.token ?: return   // copia local: smart cast seguro
    println(token.uppercase())
}`,
        },
        { type: "h2", text: "lateinit y lazy" },
        {
          type: "p",
          text: "A veces una propiedad no puede inicializarse en el constructor, pero sabes que estará lista antes de usarla (inyección de dependencias, `onCreate` en Android, `@BeforeEach` en tests). Para eso existe `lateinit var`, que evita declarar el tipo como anulable; si la lees antes de asignarla obtienes una excepción clara. Para valores costosos que solo quieres calcular la primera vez que se usan está `val x by lazy { ... }`, que por defecto es seguro entre hilos.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "Abusar de `!!` para «hacer que compile». Estás reintroduciendo los NPE que Kotlin quería eliminar.",
            "Hacer todos los campos anulables «por si acaso». Modela la realidad: si un usuario siempre tiene nombre, el tipo es `String`.",
            "Olvidar que `toInt()` lanza excepción con texto inválido; para entrada de usuario prefiere `toIntOrNull()`.",
            "Comparar con `==` pensando en referencias: en Kotlin `==` llama a `equals` y `===` compara identidad.",
          ],
        },
      ],
      keyTakeaways: [
        "`T` nunca es null; `T?` sí. El compilador obliga a manejar el caso nulo.",
        "Combina `?.`, `?:` y `let` para flujos legibles; reserva `!!` para invariantes que de verdad conoces.",
        "Los smart casts funcionan con valores estables; copia propiedades `var` a una `val` local.",
        "Declara la nulabilidad explícita en la frontera con Java para evitar tipos de plataforma.",
      ],
    },
    {
      slug: "kotlin-funciones-lambdas-y-extensiones",
      title: "Funciones, lambdas y funciones de extensión",
      summary:
        "Argumentos por defecto y con nombre, funciones de extensión, lambdas, funciones de orden superior e inline: el estilo funcional de Kotlin.",
      skillId: "kotlin",
      level: "principiante",
      minutes: 17,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Las funciones son ciudadanas de primera clase en Kotlin: pueden vivir en el nivel superior de un archivo (sin clase contenedora), pasarse como argumentos, devolverse y guardarse en variables. Dominar las funciones es dominar la mitad del lenguaje, porque la biblioteca estándar entera está construida sobre ellas.",
        },
        { type: "h2", text: "Argumentos por defecto y con nombre" },
        {
          type: "p",
          text: "En Java se usan sobrecargas o el patrón builder para parámetros opcionales. En Kotlin basta con valores por defecto y argumentos con nombre, que además documentan la llamada. Úsalos sobre todo cuando hay varios parámetros del mismo tipo: `crearUsuario(\"ana\", true, false)` no se entiende; `crearUsuario(\"ana\", admin = true, activo = false)` sí.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `fun conectar(
    host: String,
    puerto: Int = 5432,
    timeoutMs: Long = 3_000,
    tls: Boolean = true,
): String = "\${if (tls) "tls" else "tcp"}://$host:$puerto (timeout \${timeoutMs}ms)"

fun main() {
    println(conectar("db.interna"))
    println(conectar("db.interna", tls = false, puerto = 6543))
}`,
          caption: "Funciones de una sola expresión con `=`; la coma final es válida y facilita los diffs.",
        },
        { type: "h2", text: "Funciones de extensión" },
        {
          type: "p",
          text: "Una **función de extensión** añade un método a un tipo existente sin heredar ni modificarlo: `fun String.esEmail(): Boolean`. Por dentro es una función estática que recibe el objeto como primer parámetro, así que **se resuelve de forma estática** según el tipo declarado, no el tipo real en tiempo de ejecución, y no puede acceder a miembros privados. Son ideales para utilidades de dominio y para que el código se lea de izquierda a derecha.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `fun String.esEmailBasico(): Boolean =
    count { it == '@' } == 1 && substringAfter('@').contains('.')

val <T> List<T>.segundoOrNull: T?
    get() = if (size >= 2) this[1] else null

fun Int.pesos(): String = "$" + toString().reversed().chunked(3).joinToString(".").reversed()

fun main() {
    println("ana@ejemplo.com".esEmailBasico())   // true
    println(listOf(1).segundoOrNull)             // null
    println(1234567.pesos())                     // $1.234.567
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Si una clase tiene un método miembro con la misma firma que una extensión, **gana siempre el miembro**. Las extensiones no sobrescriben comportamiento; solo lo añaden.",
        },
        { type: "h2", text: "Lambdas y funciones de orden superior" },
        {
          type: "p",
          text: "Una lambda se escribe entre llaves: `{ x: Int -> x * 2 }`. Si solo tiene un parámetro puedes usar el nombre implícito `it`. Una **función de orden superior** recibe o devuelve funciones; su tipo se escribe como `(Int) -> String`. Cuando la lambda es el último argumento, va fuera de los paréntesis (*trailing lambda*), lo que permite APIs que parecen sintaxis propia del lenguaje, como `repeat(3) { ... }` o los builders de Gradle y Compose.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `fun <T> reintentar(veces: Int, bloque: () -> T): T {
    var ultimo: Throwable? = null
    repeat(veces) { intento ->
        try {
            return bloque()
        } catch (e: Exception) {
            ultimo = e
            println("Intento \${intento + 1} falló: \${e.message}")
        }
    }
    throw IllegalStateException("Agotados $veces intentos", ultimo)
}

fun main() {
    var llamadas = 0
    val resultado = reintentar(3) {
        llamadas++
        if (llamadas < 2) error("servicio no disponible")
        "ok tras $llamadas llamadas"
    }
    println(resultado)

    val duplicar: (Int) -> Int = { it * 2 }
    val referencia = String::length          // referencia a función
    println(listOf("a", "abc").map(referencia).map(duplicar))   // [2, 6]
}`,
        },
        { type: "h2", text: "inline, reified y retornos no locales" },
        {
          type: "p",
          text: "Cada lambda normalmente crea un objeto. Marcar una función de orden superior como `inline` hace que el compilador copie su cuerpo y el de la lambda en el sitio de la llamada: sin objeto, sin llamada virtual. Por eso `map`, `filter` o `forEach` son `inline`. Como efecto lateral, dentro de una lambda inline un `return` sale de la función externa (**retorno no local**), que es justo lo que pasa en `reintentar`: el `return bloque()` sale de `reintentar` aunque esté dentro de `repeat`.",
        },
        {
          type: "p",
          text: "`inline` también habilita los parámetros de tipo `reified`: como el código se copia, el tipo concreto se conoce en el sitio de la llamada y puedes escribir `inline fun <reified T> List<Any>.deTipo() = filterIsInstance<T>()`. No marques como `inline` funciones grandes ni funciones que no reciben lambdas: inflas el bytecode sin ganar nada.",
        },
      ],
      keyTakeaways: [
        "Prefiere argumentos por defecto y con nombre antes que sobrecargas o builders.",
        "Las extensiones se resuelven estáticamente y no acceden a miembros privados; el miembro siempre gana.",
        "Con la lambda final fuera de paréntesis se construyen APIs expresivas tipo DSL.",
        "`inline` elimina el coste de las lambdas, permite `reified` y retornos no locales.",
      ],
    },

    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "kotlin-clases-data-sealed-y-object",
      title: "Clases, data classes, sealed y object",
      summary:
        "Modela tu dominio en Kotlin con clases y propiedades, data classes, jerarquías sealed con when exhaustivo, object, companion, enum y value classes.",
      skillId: "kotlin",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Kotlin reduce drásticamente el código ceremonial de la programación orientada a objetos. Un constructor primario, propiedades con getters generados y clases finales por defecto hacen que modelar un dominio sea rápido y, sobre todo, seguro. En esta lección verás qué herramienta usar para cada tipo de modelo.",
        },
        { type: "h2", text: "Clases y propiedades" },
        {
          type: "p",
          text: "Las clases son `final` por defecto: para heredar debes marcarlas `open`, igual que los métodos sobrescribibles. Es una decisión deliberada, porque la herencia accidental es una fuente de fragilidad. Las propiedades declaradas en el constructor primario con `val` o `var` generan campo, getter y (si es `var`) setter. El bloque `init` sirve para validar invariantes al construir.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `class Cuenta(val titular: String, saldoInicial: Long = 0) {
    var saldo: Long = saldoInicial
        private set                     // lectura pública, escritura privada

    init {
        require(titular.isNotBlank()) { "El titular es obligatorio" }
        require(saldoInicial >= 0) { "Saldo inicial negativo" }
    }

    fun depositar(monto: Long) {
        require(monto > 0) { "Monto inválido: $monto" }
        saldo += monto
    }
}`,
        },
        { type: "h2", text: "Data classes" },
        {
          type: "p",
          text: "Una `data class` genera `equals`, `hashCode`, `toString`, `copy` y funciones `componentN` para desestructurar, a partir de las propiedades del constructor primario. Úsalas para valores: DTOs, eventos, resultados, claves de mapas. Combínalas con `val` para que sean inmutables y usa `copy` para crear versiones modificadas sin mutar el original.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `data class Producto(val sku: String, val nombre: String, val precioCentavos: Long)

fun main() {
    val p = Producto("A-1", "Teclado", 4_999)
    val rebajado = p.copy(precioCentavos = 3_999)
    val (sku, nombre) = rebajado          // desestructuración
    println("$sku $nombre")
    println(p == p.copy())                // true: igualdad estructural
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las propiedades declaradas en el cuerpo de una data class no participan en `equals` ni en `copy`. Y si usas una data class con `var` como clave de un `HashMap` y la mutas, su `hashCode` cambia y la entrada se «pierde».",
        },
        { type: "h2", text: "Jerarquías sealed y when exhaustivo" },
        {
          type: "p",
          text: "Una `sealed class` o `sealed interface` declara una jerarquía cerrada: todas sus subclases directas se conocen en tiempo de compilación (mismo módulo y paquete). Así, un `when` sobre ella no necesita `else` y, si mañana agregas un caso, el compilador marcará cada `when` que no lo maneje. Es la forma idiomática de modelar estados de pantalla, resultados de operaciones o mensajes de dominio.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `sealed interface Pago {
    data class Tarjeta(val ultimos4: String) : Pago
    data class Transferencia(val cbu: String) : Pago
    data object Efectivo : Pago
}

fun comision(pago: Pago, montoCentavos: Long): Long = when (pago) {
    is Pago.Tarjeta -> montoCentavos * 3 / 100
    is Pago.Transferencia -> 0
    Pago.Efectivo -> 50
}`,
        },
        { type: "h2", text: "object, companion object y enum" },
        {
          type: "list",
          items: [
            "`object Config { ... }` declara un **singleton** inicializado de forma perezosa y segura entre hilos. `data object` añade un `toString` legible, ideal en jerarquías sealed.",
            "`companion object` agrupa miembros asociados a la clase (fábricas, constantes). Se accede como `Clase.miembro`; Kotlin no tiene `static`.",
            "`enum class` sirve cuando los casos son un conjunto fijo de constantes sin datos distintos por instancia. Tiene `entries` (preferible a `values()`) y puede tener propiedades y métodos.",
            "`object : Interfaz { ... }` crea un objeto anónimo, el equivalente a las clases anónimas de Java.",
          ],
        },
        { type: "h2", text: "Value classes" },
        {
          type: "p",
          text: "`@JvmInline value class Email(val valor: String)` envuelve un único valor y, en la mayoría de los casos, el compilador lo representa como el tipo subyacente: tienes **seguridad de tipos sin coste de asignación**. Así no confundes un `UsuarioId` con un `PedidoId` aunque ambos sean `Long`. Puedes validar en `init`. Ten en cuenta que se encajonan cuando se usan como genéricos o anulables.",
        },
        {
          type: "p",
          text: "Elegir bien es una cuestión de intención: `data class` para valores con varios campos, `sealed` para alternativas cerradas, `enum` para constantes, `object` para singletons sin estado mutable compartido y `value class` para tipos semánticos sobre primitivos. Evita los singletons con estado mutable global: complican los tests y generan condiciones de carrera.",
        },
      ],
      keyTakeaways: [
        "Las clases son finales por defecto; `open` es una decisión explícita.",
        "Data classes con `val` y `copy` para modelar valores inmutables.",
        "`sealed` + `when` sin `else` hace que el compilador detecte casos olvidados.",
        "`object` para singletons, `companion object` en lugar de `static`, `value class` para tipos semánticos baratos.",
      ],
    },
    {
      slug: "kotlin-colecciones-y-secuencias",
      title: "Colecciones y secuencias en Kotlin",
      summary:
        "List, Set y Map de solo lectura y mutables, las operaciones funcionales más útiles y cuándo usar Sequence para procesar datos de forma perezosa.",
      skillId: "kotlin",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La biblioteca de colecciones de Kotlin es probablemente la parte que más usarás día a día. Se apoya en las colecciones de Java en la JVM, pero añade una separación clara entre interfaces de solo lectura y mutables, y más de cien operaciones funcionales bien diseñadas.",
        },
        { type: "h2", text: "Solo lectura frente a mutable" },
        {
          type: "p",
          text: "`List<T>`, `Set<T>` y `Map<K, V>` son interfaces de **solo lectura**: no tienen `add` ni `remove`. Sus variantes `MutableList`, `MutableSet` y `MutableMap` sí. Ojo: solo lectura no es inmutable; una `List` puede ser una vista de una `MutableList` que otra parte del código modifica. Expón tipos de solo lectura en tus APIs y mantén la versión mutable privada.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `class Carrito {
    private val _items = mutableListOf<String>()
    val items: List<String> get() = _items     // vista de solo lectura

    fun agregar(sku: String) { _items += sku }
}

val numeros = listOf(3, 1, 4, 1, 5)
val unicos = setOf(3, 1, 4)
val stock = mapOf("teclado" to 3, "mouse" to 0)
val buffer = buildList {
    add("inicio")
    addAll(listOf("a", "b"))
}`,
        },
        { type: "h2", text: "Operaciones que usarás a diario" },
        {
          type: "code",
          lang: "kotlin",
          code: `data class Venta(val vendedor: String, val region: String, val monto: Long)

val ventas = listOf(
    Venta("Ana", "norte", 120), Venta("Luis", "sur", 80),
    Venta("Ana", "sur", 50), Venta("Eva", "norte", 200),
)

val totalPorVendedor: Map<String, Long> =
    ventas.groupBy { it.vendedor }.mapValues { (_, vs) -> vs.sumOf { it.monto } }

val conteoPorRegion: Map<String, Int> = ventas.groupingBy { it.region }.eachCount()

val top = ventas.sortedByDescending { it.monto }.take(2).map { it.vendedor }  // [Eva, Ana]

val (grandes, chicas) = ventas.partition { it.monto >= 100 }

val porId = ventas.associateBy { "\${it.vendedor}-\${it.region}" }

val ranking = totalPorVendedor.entries
    .sortedWith(compareByDescending<Map.Entry<String, Long>> { it.value }.thenBy { it.key })
    .joinToString { "\${it.key}=\${it.value}" }      // Eva=200, Ana=170, Luis=80`,
        },
        {
          type: "list",
          items: [
            "`map`, `filter`, `mapNotNull` y `flatMap` transforman; `fold` y `reduce` acumulan.",
            "`firstOrNull`, `singleOrNull`, `any`, `all` y `none` consultan sin recorrer más de lo necesario.",
            "`groupBy`, `associateBy`, `groupingBy().eachCount()` y `partition` reorganizan datos.",
            "`zip`, `windowed` y `chunked` combinan o dividen en bloques.",
            "`sortedBy`, `sortedWith(compareBy(...).thenBy(...))` ordenan de forma estable.",
          ],
        },
        { type: "h2", text: "Secuencias: evaluación perezosa" },
        {
          type: "p",
          text: "Cada operación sobre una `List` es **ansiosa**: crea una lista intermedia completa. Con tres o cuatro pasos sobre un millón de elementos eso son varios millones de objetos temporales. Una `Sequence` procesa los elementos **uno a uno** a través de toda la cadena y solo cuando una operación terminal (`toList`, `first`, `sum`, `count`) lo pide. Además puede cortar antes: `first { }` deja de procesar en cuanto encuentra un resultado.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `val primerosCuadradosPares = (1..1_000_000).asSequence()
    .map { it.toLong() * it }
    .filter { it % 2 == 0L }
    .take(3)
    .toList()                    // [4, 16, 36]; procesa solo 6 elementos

val lineas: Sequence<String> = generateSequence(::readLine)   // lee hasta EOF
val fibonacci = generateSequence(0L to 1L) { (a, b) -> b to a + b }.map { it.first }`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Las secuencias no siempre son más rápidas. Para colecciones pequeñas o una sola operación, la lista es más simple y suele ganar. Usa `asSequence()` cuando haya cadenas largas, datos grandes, cortocircuito o fuentes infinitas.",
        },
        { type: "h2", text: "Arrays y rendimiento" },
        {
          type: "p",
          text: "`Array<Int>` es un array de objetos `Integer` encajonados; `IntArray`, `LongArray` y `DoubleArray` se compilan a arrays primitivos. En código numérico intensivo la diferencia es enorme. Para listas en general, `ArrayList` (lo que devuelve `mutableListOf`) es la opción por defecto; `ArrayDeque` de Kotlin funciona como pila y cola eficiente; `LinkedHashMap` (el de `mutableMapOf`) conserva el orden de inserción, algo que muchos olvidan y que hace los resultados deterministas.",
        },
        {
          type: "p",
          text: "Un error común es encadenar `filter { }.size` o `filter { }.first()`: usa `count { }` y `first { }` directamente. Otro es llamar `list.contains(x)` dentro de un bucle sobre una lista grande, que da complejidad cuadrática; convierte primero a `toSet()`.",
        },
        { type: "h2", text: "Elegir la colección correcta" },
        {
          type: "p",
          text: "Antes de escribir una cadena de operaciones, pregúntate qué consulta harás más a menudo. Si buscas por clave, construye un `Map` una sola vez con `associateBy` en lugar de llamar a `find` en cada iteración. Si necesitas saber si algo ya apareció, usa un `Set`. Si el orden importa y hay inserciones en ambos extremos, `ArrayDeque`. Y si solo recorres una vez, una lista simple basta. Esta decisión pesa mucho más en el rendimiento que cualquier micro-optimización de sintaxis.",
        },
      ],
      keyTakeaways: [
        "Expón `List`/`Map` de solo lectura y guarda las versiones mutables como detalle privado.",
        "`groupBy`, `associateBy`, `partition` y `sortedWith` resuelven la mayoría de transformaciones.",
        "Las `Sequence` son perezosas: útiles con datos grandes, cortocircuito o fuentes infinitas.",
        "Usa `IntArray`/`LongArray` en código numérico para evitar boxing.",
      ],
    },
    {
      slug: "kotlin-scope-functions-y-excepciones",
      title: "Scope functions y manejo de errores",
      summary:
        "Cuándo usar let, run, with, apply y also, y cómo manejar errores en Kotlin con excepciones, require, check, use, runCatching y tipos de resultado.",
      skillId: "kotlin",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las **scope functions** son cinco funciones de la biblioteca estándar que ejecutan un bloque en el contexto de un objeto. Son pequeñas, pero mal usadas producen código ilegible. La diferencia entre ellas se reduce a dos preguntas: ¿cómo me refiero al objeto dentro del bloque (`this` o `it`)? y ¿qué devuelve (el objeto o el resultado del bloque)?",
        },
        { type: "h2", text: "La tabla que conviene memorizar" },
        {
          type: "list",
          items: [
            "`let`: objeto como `it`, devuelve el resultado del bloque. Uso típico: `valor?.let { ... }` para ejecutar algo solo si no es null, o transformar.",
            "`run`: objeto como `this`, devuelve el resultado. Útil para calcular algo con varios miembros del objeto.",
            "`with(obj) { }`: igual que `run`, pero no es extensión; se lee como «con este objeto, haz...».",
            "`apply`: objeto como `this`, **devuelve el objeto**. Ideal para configurar una instancia recién creada.",
            "`also`: objeto como `it`, **devuelve el objeto**. Para efectos laterales como logging o validación sin romper la cadena.",
          ],
        },
        {
          type: "code",
          lang: "kotlin",
          code: `data class Request(var url: String = "", var metodo: String = "GET", val headers: MutableMap<String, String> = mutableMapOf())

val req = Request().apply {
    url = "https://api.ejemplo.com/pedidos"
    metodo = "POST"
    headers["Content-Type"] = "application/json"
}.also { println("Construida: \${it.metodo} \${it.url}") }

val longitudDominio: Int? = req.url
    .substringAfter("://", missingDelimiterValue = "")
    .takeIf { it.isNotEmpty() }
    ?.let { it.substringBefore('/').length }

val resumen = with(req) { "$metodo $url (\${headers.size} headers)" }`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita anidar scope functions. Dos `let` dentro de un `apply` con `it` y `this` mezclados obligan al lector a rastrear a qué objeto apunta cada nombre. Si dudas, usa una variable local con nombre: es más largo y más claro.",
        },
        { type: "h2", text: "Excepciones en Kotlin" },
        {
          type: "p",
          text: "Kotlin **no tiene excepciones verificadas** (*checked*): no hay `throws` obligatorio y el compilador no te fuerza a capturar nada. La experiencia en Java mostró que las checked exceptions tienden a capturarse y silenciarse. A cambio, la responsabilidad de documentar y manejar errores es tuya. `try` es una expresión, así que puedes escribir `val n = try { s.toInt() } catch (e: NumberFormatException) { 0 }`.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `fun transferir(origen: Cuenta, destino: Cuenta, monto: Long) {
    require(monto > 0) { "monto debe ser positivo" }            // IllegalArgumentException
    check(origen.activa) { "la cuenta de origen está cerrada" }   // IllegalStateException
    // ...
}

class Cuenta(val activa: Boolean)

fun primeraLinea(ruta: String): String? =
    java.io.File(ruta).bufferedReader().use { it.readLine() }   // cierra siempre el recurso

fun parsearPuerto(raw: String): Result<Int> = runCatching {
    raw.toInt().also { require(it in 1..65_535) { "puerto fuera de rango" } }
}

fun main() {
    parsearPuerto("80800")
        .onSuccess { println("Puerto $it") }
        .onFailure { println("Error: \${it.message}") }
    val puerto = parsearPuerto("8080").getOrDefault(80)
    println(puerto)
}`,
        },
        { type: "h2", text: "Errores esperados frente a errores de programación" },
        {
          type: "p",
          text: "Una buena práctica es distinguir dos categorías. Los **errores de programación** (un argumento inválido, un estado imposible) deben fallar rápido con `require`, `check` o `error()`. Los **errores esperados del dominio** (saldo insuficiente, usuario no encontrado) suelen modelarse mejor como valores: un tipo `sealed` con casos de éxito y de fallo, de modo que el compilador obligue a manejarlos con `when`.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `sealed interface ResultadoRetiro {
    data class Ok(val saldoRestante: Long) : ResultadoRetiro
    data class SaldoInsuficiente(val faltan: Long) : ResultadoRetiro
    data object CuentaBloqueada : ResultadoRetiro
}`,
        },
        {
          type: "p",
          text: "Cuidado con `runCatching`: captura **cualquier** `Throwable`, incluida la `CancellationException` que usan las coroutines para cancelar. Si la usas dentro de una función `suspend`, vuelve a lanzar la cancelación o usa un `try/catch` específico. Y nunca captures `Exception` solo para registrar y continuar como si nada: o lo manejas, o lo propagas con contexto.",
        },
        { type: "h2", text: "Guía rápida para code review" },
        {
          type: "p",
          text: "Cuando revises código, desconfía de tres patrones: un `?.let { }` largo que en realidad es un `if (x != null)` con varias ramas, un `apply` que además calcula y devuelve otra cosa, y un `catch (e: Exception)` que solo registra. Para el primero, un `if` con smart cast suele ser más claro. Para el segundo, separa la configuración del cálculo. Para el tercero, decide si el error es recuperable; si no lo es, deja que se propague hasta una capa que pueda responder al usuario o reintentar, y añade contexto con una excepción propia que envuelva la causa original.",
        },
      ],
      keyTakeaways: [
        "`apply`/`also` devuelven el objeto; `let`/`run`/`with` devuelven el resultado del bloque.",
        "No anides scope functions: la legibilidad es lo primero.",
        "Kotlin no tiene checked exceptions; usa `require` y `check` para fallar rápido.",
        "Modela errores de dominio con tipos `sealed`; `runCatching` captura también la cancelación.",
      ],
    },
    {
      slug: "kotlin-interop-java-y-gradle-kotlin-dsl",
      title: "Interoperabilidad con Java y Gradle Kotlin DSL",
      summary:
        "Llama Java desde Kotlin y viceversa con @JvmStatic, @JvmOverloads y anotaciones de nulabilidad, y configura proyectos con build.gradle.kts.",
      skillId: "kotlin",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Una de las razones del éxito de Kotlin es que puedes adoptarlo **archivo por archivo** en un proyecto Java existente. Ambos lenguajes compilan a bytecode y se llaman mutuamente sin capas intermedias. Pero hay detalles que conviene conocer para que la frontera sea limpia en las dos direcciones.",
        },
        { type: "h2", text: "Usar Java desde Kotlin" },
        {
          type: "list",
          items: [
            "Los getters y setters de Java se ven como propiedades: `persona.getNombre()` se escribe `persona.nombre`.",
            "Las interfaces funcionales de Java (SAM) aceptan lambdas: `executor.submit { trabajo() }`.",
            "Los tipos sin anotaciones de nulabilidad llegan como **tipos de plataforma**. Si la librería usa `@Nullable`/`@NonNull` (JSpecify, JetBrains, AndroidX), Kotlin las respeta.",
            "Los métodos que lanzan checked exceptions se llaman sin `try`; tú decides si capturar.",
            "Los nombres de Java que coinciden con palabras reservadas de Kotlin se escapan con backticks; el caso típico es el método `when` de Mockito.",
          ],
        },
        { type: "h2", text: "Usar Kotlin desde Java" },
        {
          type: "p",
          text: "Desde Java, el código Kotlin se ve un poco distinto a como lo escribiste. Las funciones de nivel superior de `Utilidades.kt` aparecen como métodos estáticos de `UtilidadesKt` (puedes renombrar con `@file:JvmName`). Los parámetros por defecto no existen en Java, así que necesitas `@JvmOverloads` para generar sobrecargas. Los miembros de `companion object` requieren `@JvmStatic` para ser estáticos de verdad, y `@JvmField` expone una propiedad como campo público sin getter.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `@file:JvmName("Precios")
package tienda

class Descuento @JvmOverloads constructor(
    val porcentaje: Int,
    val tope: Long = Long.MAX_VALUE,
) {
    companion object {
        @JvmStatic fun ninguno() = Descuento(0)
        const val MAXIMO = 90                  // constante en tiempo de compilación
    }

    @Throws(IllegalArgumentException::class)  // visible para el compilador de Java
    fun aplicar(centavos: Long): Long {
        require(centavos >= 0)
        return centavos - minOf(centavos * porcentaje / 100, tope)
    }
}

fun redondear(centavos: Long): Long = (centavos + 50) / 100 * 100`,
          caption: "Desde Java: `Descuento.ninguno()`, `new Descuento(10)` y `Precios.redondear(1234)`.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Kotlin agrega comprobaciones de nulos en los parámetros públicos no anulables. Si Java pasa `null` a una función Kotlin que espera `String`, falla de inmediato con un mensaje que nombra el parámetro, en lugar de un NPE misterioso más adelante.",
        },
        { type: "h2", text: "Gradle Kotlin DSL" },
        {
          type: "p",
          text: "El Kotlin DSL de Gradle (`build.gradle.kts`) es hoy el formato por defecto para proyectos nuevos, también en Android. Frente a Groovy aporta autocompletado, navegación y errores en tiempo de compilación del script. Combínalo con un **version catalog** (`gradle/libs.versions.toml`) para centralizar versiones y compartirlas entre módulos.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `// build.gradle.kts de un servicio Ktor
plugins {
    alias(libs.plugins.kotlin.jvm)
    alias(libs.plugins.kotlin.serialization)
    alias(libs.plugins.ktor)
}

group = "com.ejemplo"
version = "1.4.0"

kotlin {
    jvmToolchain(21)
    compilerOptions {
        allWarningsAsErrors.set(true)
        freeCompilerArgs.add("-Xjsr305=strict")   // trata anotaciones JSR-305 como estrictas
    }
}

dependencies {
    implementation(libs.ktor.server.netty)
    implementation(libs.ktor.server.content.negotiation)
    implementation(libs.ktor.serialization.kotlinx.json)
    implementation(libs.logback.classic)
    testImplementation(libs.ktor.server.test.host)
    testImplementation(kotlin("test"))
}

tasks.test { useJUnitPlatform() }`,
        },
        { type: "h2", text: "Buenas prácticas de construcción" },
        {
          type: "list",
          items: [
            "Fija la JDK con `jvmToolchain` para que todos compilen igual, en local y en CI.",
            "Usa `implementation` en lugar de `api` salvo que el tipo forme parte de tu API pública: acelera la compilación incremental.",
            "Activa el **configuration cache** y el **build cache** de Gradle; en proyectos grandes ahorran minutos.",
            "En proyectos multi-módulo, extrae la configuración común a *convention plugins* en `build-logic` en lugar de copiar bloques.",
            "Los procesadores de anotaciones deben usar **KSP** en lugar de kapt: es mucho más rápido y kapt está en modo mantenimiento.",
          ],
        },
        {
          type: "p",
          text: "Al migrar un proyecto Java, empieza por los tests o por clases nuevas, convierte con la herramienta del IDE y luego revisa a mano: la conversión automática abusa de `!!` y de tipos anulables. Es el momento ideal para pensar qué valores pueden faltar de verdad.",
        },
        { type: "h2", text: "Colecciones y nulabilidad en la frontera" },
        {
          type: "p",
          text: "Hay dos detalles más que conviene vigilar. Primero, las colecciones de solo lectura de Kotlin se ven en Java como `java.util.List` normales, así que el código Java puede llamar a `add` sobre ellas y obtener una `UnsupportedOperationException` o, peor, mutar una lista que creías estable; si expones datos a Java, devuelve copias o colecciones inmutables. Segundo, cuando Kotlin llama a una API Java que devuelve un valor que puede ser nulo, asigna el resultado a una variable con tipo explícito `String?`: así el compilador vuelve a protegerte desde la primera línea.",
        },
      ],
      keyTakeaways: [
        "Kotlin y Java se llaman sin capas intermedias; la migración puede ser gradual.",
        "`@JvmOverloads`, `@JvmStatic`, `@JvmField` y `@file:JvmName` hacen tu API cómoda desde Java.",
        "Las anotaciones de nulabilidad en Java eliminan los tipos de plataforma.",
        "`build.gradle.kts` con version catalog, toolchain fija y KSP es la configuración moderna.",
      ],
    },

    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "kotlin-genericos-y-varianza",
      title: "Genéricos y varianza: in, out y reified",
      summary:
        "Genéricos en Kotlin: restricciones con where, varianza de declaración con in y out, proyecciones de tipo, star projection, erasure y reified.",
      skillId: "kotlin",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Los genéricos permiten escribir código que funciona con muchos tipos sin perder seguridad. La sintaxis básica es sencilla, pero la **varianza** es donde muchos desarrolladores se atascan. Entenderla te permite diseñar APIs flexibles y leer las firmas de la biblioteca estándar y de las coroutines sin miedo.",
        },
        { type: "h2", text: "Genéricos y restricciones" },
        {
          type: "code",
          lang: "kotlin",
          code: `fun <T : Comparable<T>> maximo(a: T, b: T): T = if (a >= b) a else b

fun <T> copiarOrdenado(items: List<T>): List<T>
    where T : CharSequence, T : Comparable<T> = items.sorted()

class Cache<K : Any, V : Any>(private val capacidad: Int) {
    private val datos = LinkedHashMap<K, V>()
    operator fun get(clave: K): V? = datos[clave]
    operator fun set(clave: K, valor: V) {
        if (datos.size >= capacidad) datos.remove(datos.keys.first())
        datos[clave] = valor
    }
}`,
          caption: "`T : Any` prohíbe que el tipo genérico sea anulable; por defecto el límite superior es `Any?`.",
        },
        { type: "h2", text: "El problema de la varianza" },
        {
          type: "p",
          text: "Si `Gato` es subtipo de `Animal`, ¿es `MutableList<Gato>` subtipo de `MutableList<Animal>`? No: si lo fuera, podrías añadir un `Perro` a una lista de gatos a través de la referencia de animales. Por eso los genéricos son **invariantes** por defecto. Pero `List<Gato>` sí es subtipo de `List<Animal>` en Kotlin, porque `List` solo permite leer: está declarada como `List<out E>`.",
        },
        {
          type: "list",
          items: [
            "`out T` (**covarianza**): la clase solo *produce* `T` (lo devuelve). `Productor<Gato>` es subtipo de `Productor<Animal>`.",
            "`in T` (**contravarianza**): la clase solo *consume* `T` (lo recibe). `Comparator<Animal>` sirve donde se pide `Comparator<Gato>`.",
            "Sin modificador (**invarianza**): la clase produce y consume `T`, como `MutableList<T>`.",
            "Regla mnemotécnica: el productor sale (*out*), el consumidor entra (*in*).",
          ],
        },
        {
          type: "code",
          lang: "kotlin",
          code: `interface Fuente<out T> { fun siguiente(): T }
interface Sumidero<in T> { fun enviar(valor: T) }

open class Animal(val nombre: String)
class Gato(nombre: String) : Animal(nombre)

fun registrarTodos(fuente: Fuente<Animal>) = println(fuente.siguiente().nombre)

fun main() {
    val gatos: Fuente<Gato> = object : Fuente<Gato> { override fun siguiente() = Gato("Michi") }
    registrarTodos(gatos)                        // OK gracias a out

    val logAnimales: Sumidero<Animal> = object : Sumidero<Animal> {
        override fun enviar(valor: Animal) = println("log: \${valor.nombre}")
    }
    val logGatos: Sumidero<Gato> = logAnimales   // OK gracias a in
    logGatos.enviar(Gato("Tom"))
}`,
        },
        { type: "h2", text: "Varianza en el sitio de uso y star projection" },
        {
          type: "p",
          text: "Cuando la clase es invariante pero tu función solo lee o solo escribe, puedes declarar la varianza en el uso: `fun copiar(desde: Array<out Any>, hacia: Array<in Any>)`. Es el equivalente a los comodines `? extends` y `? super` de Java. La **star projection** `List<*>` significa «una lista de algún tipo que no conozco»: puedes leer elementos como `Any?`, pero no escribir. Es útil para funciones que no dependen del tipo concreto.",
        },
        { type: "h2", text: "Erasure y reified" },
        {
          type: "p",
          text: "En la JVM los argumentos de tipo se **borran** al compilar: en tiempo de ejecución, una `List<String>` es solo una `List`. Por eso `x is List<String>` no compila y no puedes hacer `T::class` en una función genérica normal. La salida es una función `inline` con `reified T`: como el cuerpo se copia en cada llamada, el compilador sustituye `T` por el tipo real.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `inline fun <reified T> Iterable<*>.soloDe(): List<T> = filterIsInstance<T>()

inline fun <reified T : Any> nombreDeTipo(): String = T::class.simpleName ?: "anónimo"

fun main() {
    val mezcla = listOf(1, "dos", 3.0, "cuatro")
    println(mezcla.soloDe<String>())       // [dos, cuatro]
    println(nombreDeTipo<Map<String, Int>>())  // Map
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Librerías como kotlinx.serialization, Ktor (`call.receive<Pedido>()`) o Koin usan `reified` para que escribas el tipo una sola vez. Cuando veas `<reified T>` en una firma, sabes que la función es inline.",
        },
        { type: "h2", text: "Consejos de diseño" },
        {
          type: "p",
          text: "Declara `out` en tus interfaces de solo lectura (repositorios que devuelven, eventos, resultados) y el compilador te avisará si alguien intenta añadir un método que consuma `T`. Prefiere restricciones simples; si necesitas tres cláusulas `where`, probablemente la abstracción es demasiado genérica. Y recuerda que `Nothing` es subtipo de todo: gracias a `out`, una `List<Nothing>` encaja en cualquier `List<T>`, y así la biblioteca estándar comparte una única lista vacía para todos los tipos.",
        },
      ],
      keyTakeaways: [
        "Los genéricos son invariantes por defecto; `out` produce, `in` consume.",
        "`List<out E>` permite usar `List<Gato>` como `List<Animal>`; `MutableList` no.",
        "La varianza en el sitio de uso y `*` cubren clases invariantes.",
        "El borrado de tipos impide `is List<String>`; `inline` + `reified` lo resuelve.",
      ],
    },
    {
      slug: "kotlin-coroutines-y-flow",
      title: "Coroutines y Flow: concurrencia estructurada",
      summary:
        "Funciones suspend, launch y async, dispatchers, cancelación y concurrencia estructurada, más Flow y StateFlow para flujos de datos en Android y Ktor.",
      skillId: "kotlin",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Las **coroutines** son la respuesta de Kotlin a la programación asíncrona. Permiten escribir código que espera (red, base de datos, temporizadores) con aspecto secuencial, sin callbacks ni bloquear hilos. Una coroutine es muy liviana: puedes lanzar cientos de miles, porque cuando se suspende libera el hilo para otra tarea. El lenguaje aporta la palabra clave `suspend`; todo lo demás vive en la librería `kotlinx.coroutines`.",
        },
        { type: "h2", text: "suspend, launch y async" },
        {
          type: "code",
          lang: "kotlin",
          code: `import kotlinx.coroutines.*

data class Perfil(val nombre: String)
data class Pedido(val id: Int)

suspend fun cargarPerfil(id: Int): Perfil { delay(100); return Perfil("usuario-$id") }
suspend fun cargarPedidos(id: Int): List<Pedido> { delay(150); return listOf(Pedido(1)) }

suspend fun pantallaInicio(id: Int): String = coroutineScope {
    val perfil = async { cargarPerfil(id) }      // ambas en paralelo
    val pedidos = async { cargarPedidos(id) }
    "\${perfil.await().nombre}: \${pedidos.await().size} pedidos"   // ~150 ms, no 250
}

fun main() = runBlocking {
    println(pantallaInicio(7))
    val job = launch { repeat(3) { println("latido $it"); delay(50) } }
    job.join()
}`,
        },
        {
          type: "list",
          items: [
            "Una función `suspend` solo puede llamarse desde otra `suspend` o desde una coroutine.",
            "`launch` inicia una coroutine que no devuelve valor (devuelve un `Job`); `async` devuelve un `Deferred<T>` que se lee con `await()`.",
            "`runBlocking` bloquea el hilo actual: úsalo en `main` y en algunos tests, nunca dentro de código de servidor o de UI.",
            "`withContext(Dispatchers.IO) { ... }` cambia de dispatcher para una sección y vuelve al terminar.",
          ],
        },
        { type: "h2", text: "Concurrencia estructurada" },
        {
          type: "p",
          text: "Toda coroutine vive dentro de un `CoroutineScope`, y los scopes forman un árbol. Un padre no termina hasta que terminan sus hijos; si un hijo falla, el error cancela a sus hermanos y se propaga al padre; si cancelas al padre, se cancelan todos los hijos. Esto elimina las tareas «huérfanas» que siguen ejecutándose cuando ya nadie espera su resultado. En Android usas `viewModelScope` o `lifecycleScope`; en Ktor, cada petición ya corre en una coroutine ligada a su ciclo de vida.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`GlobalScope.launch` rompe la concurrencia estructurada: la coroutine no tiene dueño, nadie la cancela y sus errores se pierden. Si necesitas trabajo que sobreviva a una petición, crea un scope propio con `SupervisorJob()` gestionado por tu aplicación.",
        },
        { type: "h2", text: "Dispatchers y cancelación" },
        {
          type: "p",
          text: "`Dispatchers.Default` usa tantos hilos como núcleos y es para trabajo de CPU. `Dispatchers.IO` tiene un pool elástico para operaciones bloqueantes (JDBC, archivos). `Dispatchers.Main` es el hilo de UI en Android. La cancelación es **cooperativa**: las funciones de `kotlinx.coroutines` como `delay` o `withContext` comprueban si la coroutine fue cancelada y lanzan `CancellationException`. En un bucle de CPU largo debes llamar a `ensureActive()` o `yield()`. Nunca silencies `CancellationException` con un `catch (e: Exception)` genérico sin relanzarla.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `suspend fun buscarConLimite(consulta: String): List<String> =
    withTimeoutOrNull(2_000) {
        withContext(Dispatchers.IO) { repositorioBloqueante(consulta) }
    } ?: emptyList()

fun repositorioBloqueante(q: String): List<String> = listOf(q)`,
        },
        { type: "h2", text: "Flow: secuencias asíncronas" },
        {
          type: "p",
          text: "Un `Flow<T>` es a las coroutines lo que una `Sequence` es al código síncrono: un flujo de valores que se emiten a lo largo del tiempo. Un flow construido con `flow { }` es **frío**: no hace nada hasta que alguien llama a `collect`, y cada colector ejecuta el bloque desde cero. Los operadores (`map`, `filter`, `debounce`, `flatMapLatest`, `combine`) componen transformaciones, y `flowOn` cambia el dispatcher de la parte de arriba.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `import kotlinx.coroutines.flow.*

class BuscadorViewModel(private val api: suspend (String) -> List<String>) {
    private val consulta = MutableStateFlow("")

    val resultados: Flow<List<String>> = consulta
        .debounce(300)                      // espera a que el usuario deje de teclear
        .map { it.trim() }
        .filter { it.length >= 2 }
        .distinctUntilChanged()
        .mapLatest { api(it) }              // cancela la búsqueda anterior

    fun alEscribir(texto: String) { consulta.value = texto }
}`,
        },
        {
          type: "p",
          text: "`StateFlow` es un flow **caliente** que siempre tiene un valor actual; es el reemplazo moderno de `LiveData` para estado de UI. `SharedFlow` emite eventos a varios colectores. Para convertir un flow frío en uno caliente compartido usa `stateIn` o `shareIn` con un scope, por ejemplo `stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())`. En Ktor, un flow puede alimentar respuestas en streaming o WebSockets de forma natural.",
        },
      ],
      keyTakeaways: [
        "`suspend` permite esperar sin bloquear hilos; `async` + `await` paraleliza dentro de un `coroutineScope`.",
        "La concurrencia estructurada liga cada coroutine a un scope: evita `GlobalScope`.",
        "La cancelación es cooperativa; nunca te tragues `CancellationException`.",
        "`Flow` es frío y perezoso; `StateFlow` y `SharedFlow` son calientes y sirven para estado y eventos.",
      ],
    },
    {
      slug: "kotlin-rendimiento-e-internals",
      title: "Rendimiento e internals de Kotlin en la JVM",
      summary:
        "Qué genera el compilador de Kotlin: boxing, lambdas, inline, value classes, colecciones y cómo medir de verdad con JMH y profilers.",
      skillId: "kotlin",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Kotlin en la JVM rinde prácticamente igual que Java: compila al mismo bytecode y aprovecha el mismo JIT. Las diferencias de rendimiento aparecen cuando las abstracciones cómodas del lenguaje ocultan asignaciones de memoria. Conocer qué genera el compilador te permite escribir código expresivo sin sorpresas en las rutas críticas.",
        },
        { type: "h2", text: "Boxing: cuándo un Int deja de ser primitivo" },
        {
          type: "p",
          text: "Un `Int` se compila a `int` primitivo siempre que puede. Pero se **encajona** como `java.lang.Integer` cuando es anulable (`Int?`), cuando se usa como argumento de tipo genérico (`List<Int>`, `Map<String, Int>`) o en `Array<Int>`. Cada encajonado puede crear un objeto en el heap. En un bucle caliente con millones de iteraciones, esto se nota en el recolector de basura.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `// Encajona cada elemento: List<Int> almacena Integer
fun sumaLista(xs: List<Int>): Long = xs.fold(0L) { acc, x -> acc + x }

// Sin boxing: IntArray es int[] en la JVM
fun sumaArray(xs: IntArray): Long {
    var total = 0L
    for (x in xs) total += x
    return total
}

// Evita Int? en contadores calientes; usa un valor centinela si tiene sentido
fun indiceDe(xs: IntArray, objetivo: Int): Int {
    for (i in xs.indices) if (xs[i] == objetivo) return i
    return -1
}`,
        },
        { type: "h2", text: "Lambdas, inline y objetos ocultos" },
        {
          type: "list",
          items: [
            "Una lambda pasada a una función **no inline** se compila a un objeto (o a `invokedynamic` desde Kotlin 2.0). Si captura variables, se crea una instancia nueva en cada llamada.",
            "Las funciones `inline` de la biblioteca estándar (`map`, `filter`, `let`, `apply`, `forEach`) no crean objetos para la lambda.",
            "Capturar una `var` local en una lambda obliga a envolverla en un `Ref` mutable; prefiere `val`.",
            "`for (i in 0 until n)` y `for (x in array)` se compilan a bucles indexados simples; no crean un objeto `IntRange`.",
          ],
        },
        { type: "h2", text: "Propiedades, lazy y objetos" },
        {
          type: "p",
          text: "Cada propiedad pública genera un getter, pero el JIT los aplana sin coste. `by lazy` usa sincronización por defecto (`LazyThreadSafetyMode.SYNCHRONIZED`); si solo accedes desde un hilo, `lazy(LazyThreadSafetyMode.NONE)` es más barato. `const val` se inserta directamente en el bytecode, mientras que un `val` en un `companion object` implica un acceso a campo. Las data classes generan `equals` y `hashCode` que recorren todos los campos: en estructuras muy grandes o con listas anidadas, ese coste aparece en los `HashMap`.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Las `value class` evitan la asignación cuando se usan con su tipo concreto, pero se encajonan al usarse como `Any`, como genérico o como anulable. Mide antes de asumir que son gratis en todas partes.",
        },
        { type: "h2", text: "Colecciones y cadenas" },
        {
          type: "p",
          text: "Las operaciones funcionales ansiosas sobre listas crean colecciones intermedias. Para un `filter` seguido de `map` sobre cien elementos no importa; para cadenas largas sobre millones de elementos, usa `asSequence()` o un bucle. Construye textos con `buildString { }` en lugar de concatenar en un bucle. Si conoces el tamaño final, `ArrayList(capacidad)` o `HashMap(capacidad)` evitan redimensionados. Y elige la estructura correcta: `contains` en una lista es O(n), en un `HashSet` es O(1) amortizado.",
        },
        { type: "h2", text: "Mide, no adivines" },
        {
          type: "p",
          text: "La JVM optimiza agresivamente en tiempo de ejecución: inlining, eliminación de asignaciones por *escape analysis*, desenrollado de bucles. Un micro-benchmark ingenuo con `System.nanoTime()` mide sobre todo el calentamiento del JIT. Usa **JMH** (con el plugin `kotlinx-benchmark` o `me.champeau.jmh`) para micro-benchmarks y un profiler como **async-profiler**, **JFR** o el de IntelliJ para encontrar los cuellos de botella reales, que casi siempre están en E/S, consultas a base de datos o algoritmos, no en la sintaxis.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `import org.openjdk.jmh.annotations.*
import java.util.concurrent.TimeUnit

@State(Scope.Benchmark)
@BenchmarkMode(Mode.AverageTime)
@OutputTimeUnit(TimeUnit.MICROSECONDS)
open class SumaBenchmark {
    private val lista = List(100_000) { it }
    private val array = IntArray(100_000) { it }

    @Benchmark fun lista(): Long = lista.fold(0L) { a, x -> a + x }
    @Benchmark fun array(): Long { var t = 0L; for (x in array) t += x; return t }
}`,
          caption: "Las clases de benchmark deben ser `open` porque JMH genera subclases.",
        },
        {
          type: "p",
          text: "En Android el panorama cambia un poco: el código pasa por **R8**, que reduce, ofusca y optimiza el bytecode, y por ART en lugar de HotSpot. Ahí conviene usar **Baseline Profiles** para que las rutas de arranque se compilen por adelantado y **Macrobenchmark** para medir el inicio y el desplazamiento de la UI.",
        },
      ],
      keyTakeaways: [
        "`Int?`, genéricos y `Array<Int>` encajonan; usa `IntArray` y tipos no anulables en rutas calientes.",
        "Las funciones `inline` de la biblioteca estándar no crean objetos para sus lambdas.",
        "Usa secuencias o bucles en cadenas largas sobre datos grandes, y la estructura de datos adecuada.",
        "Mide con JMH y profilers; los cuellos reales suelen ser E/S y algoritmos.",
      ],
    },

    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "kotlin-testing-con-kotlin-test-y-mockk",
      title: "Testing en Kotlin: kotlin.test, JUnit 5, MockK y coroutines",
      summary:
        "Escribe tests mantenibles en Kotlin con kotlin.test y JUnit 5, dobles de prueba con MockK, tests de coroutines con runTest y tests de Ktor.",
      skillId: "kotlin",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "El ecosistema de testing de Kotlin se apoya en JUnit 5 de la JVM y añade piezas propias que hacen los tests más expresivos. Un buen conjunto de tests te permite refactorizar con confianza, y en Kotlin el compilador ya elimina muchos errores (nulos, casos olvidados en `when`), así que tus tests pueden centrarse en la lógica de negocio.",
        },
        { type: "h2", text: "kotlin.test sobre JUnit 5" },
        {
          type: "p",
          text: "La librería `kotlin.test` ofrece anotaciones y aserciones independientes de la plataforma (`assertEquals`, `assertTrue`, `assertFailsWith`, `assertNotNull` con smart cast). En la JVM se ejecuta sobre JUnit 5 con `useJUnitPlatform()`. Los nombres de test entre backticks permiten describir el comportamiento en lenguaje natural.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `import kotlin.test.*

class CarritoTest {
    private lateinit var carrito: Carrito

    @BeforeTest
    fun preparar() { carrito = Carrito() }

    @Test
    fun \`el total suma los precios de los items\`() {
        carrito.agregar(Item("A", 1_000), cantidad = 2)
        carrito.agregar(Item("B", 500))
        assertEquals(2_500, carrito.totalCentavos())
    }

    @Test
    fun \`no acepta cantidades negativas\`() {
        val error = assertFailsWith<IllegalArgumentException> {
            carrito.agregar(Item("A", 1_000), cantidad = -1)
        }
        assertContains(error.message.orEmpty(), "cantidad")
    }
}

data class Item(val sku: String, val precio: Long)
class Carrito {
    private val lineas = mutableMapOf<Item, Int>()
    fun agregar(item: Item, cantidad: Int = 1) {
        require(cantidad > 0) { "cantidad inválida: $cantidad" }
        lineas[item] = (lineas[item] ?: 0) + cantidad
    }
    fun totalCentavos(): Long = lineas.entries.sumOf { (i, c) -> i.precio * c }
}`,
        },
        { type: "h2", text: "Dobles de prueba con MockK" },
        {
          type: "p",
          text: "Las clases de Kotlin son finales por defecto, lo que complica a Mockito. **MockK** se diseñó para Kotlin: simula clases finales, objetos, funciones de extensión y funciones `suspend`. Aun así, la mejor práctica es depender de interfaces y preferir *fakes* simples escritos a mano para colaboradores con lógica, reservando los mocks para verificar interacciones con sistemas externos.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `import io.mockk.*
import kotlinx.coroutines.test.runTest
import kotlin.test.*

interface Pasarela { suspend fun cobrar(cliente: String, centavos: Long): Boolean }

class ServicioPagos(private val pasarela: Pasarela) {
    suspend fun pagar(cliente: String, centavos: Long): String =
        if (pasarela.cobrar(cliente, centavos)) "aprobado" else "rechazado"
}

class ServicioPagosTest {
    @Test
    fun \`informa rechazo de la pasarela\`() = runTest {
        val pasarela = mockk<Pasarela>()
        coEvery { pasarela.cobrar("ana", 900) } returns false

        assertEquals("rechazado", ServicioPagos(pasarela).pagar("ana", 900))
        coVerify(exactly = 1) { pasarela.cobrar("ana", 900) }
    }
}`,
        },
        { type: "h2", text: "Testing de coroutines y Flow" },
        {
          type: "p",
          text: "`runTest` de `kotlinx-coroutines-test` ejecuta el test con un **tiempo virtual**: un `delay(10_000)` se salta al instante, así que puedes probar timeouts y debounces sin esperar. Inyecta los dispatchers en tus clases (en lugar de usar `Dispatchers.IO` directamente) para poder reemplazarlos por un `StandardTestDispatcher`. Para Flow, la librería **Turbine** permite escribir `flow.test { assertEquals(1, awaitItem()) }` de forma muy legible.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "En Android, reemplaza `Dispatchers.Main` en tests con `Dispatchers.setMain(StandardTestDispatcher())` y restáuralo con `resetMain()` al terminar. Una regla de JUnit o una extensión lo hace por ti en cada clase.",
        },
        { type: "h2", text: "Tests de integración con Ktor" },
        {
          type: "p",
          text: "Ktor incluye `testApplication`, que levanta tu módulo en memoria sin abrir puertos y te da un cliente HTTP para hacer peticiones reales a las rutas. Es rápido y prueba la serialización, los plugins y la validación juntos. Para bases de datos, **Testcontainers** levanta un PostgreSQL real en Docker; evita H2 como sustituto si en producción usas PostgreSQL, porque las diferencias de dialecto ocultan errores.",
        },
        {
          type: "list",
          items: [
            "Una aserción lógica por test y nombres que describan el comportamiento esperado.",
            "Tests deterministas: inyecta reloj (`java.time.Clock`), generadores de ids y dispatchers.",
            "Pruebas de propiedades con **Kotest** para funciones puras con muchos casos de entrada.",
            "Mide la cobertura con **Kover**, pero no la conviertas en el objetivo: cubre las ramas que importan.",
          ],
        },
        { type: "h2", text: "Qué probar primero" },
        {
          type: "p",
          text: "Si heredas un proyecto sin tests, no intentes cubrirlo todo. Empieza por la lógica de dominio pura (cálculos de precios, validaciones, transiciones de estado), que es barata de probar y es donde un error cuesta más dinero. Después añade tests de integración para las rutas HTTP críticas y las consultas a la base de datos. Deja los tests de UI para los flujos principales, porque son los más lentos y frágiles. Cada error que llegue a producción merece un test que lo reproduzca antes de corregirlo.",
        },
      ],
      keyTakeaways: [
        "`kotlin.test` sobre JUnit 5 con nombres en backticks da tests legibles.",
        "MockK entiende clases finales y `suspend`; aun así, prefiere interfaces y fakes simples.",
        "`runTest` usa tiempo virtual; inyecta dispatchers y reloj para tests deterministas.",
        "`testApplication` de Ktor y Testcontainers dan tests de integración realistas.",
      ],
    },
    {
      slug: "kotlin-seguridad-y-produccion-ktor-android",
      title: "Seguridad y buenas prácticas en producción con Ktor y Android",
      summary:
        "Valida entradas, serializa de forma segura, gestiona secretos, protege tu API Ktor y tu app Android, y añade logs y métricas útiles en producción.",
      skillId: "kotlin",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Kotlin elimina por diseño algunas clases de errores, como los NPE o los `when` incompletos, pero no te protege de inyecciones SQL, secretos filtrados o deserialización peligrosa. La seguridad sigue dependiendo de cómo diseñes las fronteras de tu sistema. Esta lección recorre las prácticas más importantes en los dos contextos donde más se usa Kotlin: servicios backend con Ktor o Spring y aplicaciones Android.",
        },
        { type: "h2", text: "Valida en la frontera y modela tipos seguros" },
        {
          type: "p",
          text: "Toda entrada externa (cuerpo HTTP, parámetros, mensajes de una cola, intents de Android) es hostil hasta que se demuestre lo contrario. Convierte los DTOs de entrada en tipos de dominio validados lo antes posible, y a partir de ahí trabaja solo con esos tipos. Las `value class` con validación en `init` son ideales: si existe un `Email`, ya es válido.",
        },
        {
          type: "code",
          lang: "kotlin",
          code: `import kotlinx.serialization.Serializable

@JvmInline
value class Email(val valor: String) {
    init {
        require(valor.length <= 254 && Regex("^[^@\\\\s]+@[^@\\\\s]+\\\\.[^@\\\\s]+$").matches(valor)) {
            "email inválido"
        }
    }
}

@Serializable
data class RegistroRequest(val email: String, val nombre: String)

data class Registro(val email: Email, val nombre: String)

fun RegistroRequest.validar(): Registro {
    require(nombre.length in 1..100) { "nombre debe tener entre 1 y 100 caracteres" }
    return Registro(Email(email.trim().lowercase()), nombre.trim())
}`,
        },
        { type: "h2", text: "Serialización y consultas seguras" },
        {
          type: "list",
          items: [
            "Prefiere **kotlinx.serialization**: solo deserializa clases marcadas con `@Serializable`, sin reflexión arbitraria. Evita la serialización nativa de Java (`ObjectInputStream`) con datos no confiables: es una vía clásica de ejecución remota de código.",
            "Configura `Json { ignoreUnknownKeys = true }` de forma consciente y limita el tamaño del cuerpo de las peticiones.",
            "Usa consultas parametrizadas siempre (Exposed, jOOQ, JDBC con `PreparedStatement`). Una plantilla de texto como `\"... WHERE id = $id\"` en SQL es una inyección esperando a ocurrir.",
            "No expongas entidades de base de datos directamente en las respuestas: crea DTOs de salida para no filtrar campos como hashes de contraseñas.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las plantillas de texto de Kotlin son tan cómodas que es fácil usarlas para construir SQL, comandos de shell o HTML. Nunca interpoles datos del usuario en esos contextos: usa parámetros, listas de argumentos y escapado del motor de plantillas.",
        },
        { type: "h2", text: "Proteger un servicio Ktor" },
        {
          type: "code",
          lang: "kotlin",
          code: `fun Application.module() {
    install(ContentNegotiation) { json(Json { ignoreUnknownKeys = true }) }
    install(StatusPages) {
        exception<IllegalArgumentException> { call, e ->
            call.respond(HttpStatusCode.BadRequest, mapOf("error" to (e.message ?: "petición inválida")))
        }
        exception<Throwable> { call, e ->
            call.application.log.error("Error no controlado", e)
            call.respond(HttpStatusCode.InternalServerError, mapOf("error" to "error interno"))
        }
    }
    install(Authentication) {
        jwt("api") {
            verifier(JwtConfig.verifier)          // valida firma, emisor y audiencia
            validate { cred -> cred.payload.subject?.let { JWTPrincipal(cred.payload) } }
        }
    }
    routing {
        authenticate("api") {
            post("/registros") {
                val registro = call.receive<RegistroRequest>().validar()
                call.respond(HttpStatusCode.Created, mapOf("email" to registro.email.valor))
            }
        }
    }
}`,
          caption: "Errores de validación como 400 con mensaje claro; errores inesperados como 500 sin filtrar detalles internos.",
        },
        { type: "h2", text: "Secretos y dependencias" },
        {
          type: "p",
          text: "Los secretos (claves de API, contraseñas de base de datos, claves de firma JWT) se leen de variables de entorno o de un gestor de secretos, nunca del repositorio ni de `application.conf` versionado. En Android, recuerda que **todo lo que va en el APK puede extraerse**: una clave en `BuildConfig` no es secreta. Las operaciones que requieren secretos deben hacerse en tu backend. Activa la verificación de dependencias de Gradle (`gradle/verification-metadata.xml`) y un escáner como Dependabot o Renovate para actualizar librerías con vulnerabilidades conocidas.",
        },
        { type: "h2", text: "Android: superficie de ataque propia" },
        {
          type: "list",
          items: [
            "Marca `android:exported=\"false\"` en actividades, servicios y receivers que no deban abrirse desde otras apps, y valida los datos de los intents que sí recibas.",
            "Guarda tokens con **Jetpack DataStore** cifrado mediante claves del **Android Keystore**; no en `SharedPreferences` en texto plano.",
            "Usa solo HTTPS y una `network_security_config` que prohíba tráfico en claro.",
            "Activa **R8** en builds de release para reducir y ofuscar, y no registres datos personales en `Logcat`.",
          ],
        },
        { type: "h2", text: "Observabilidad" },
        {
          type: "p",
          text: "En producción necesitas saber qué pasa sin adjuntar un depurador. Usa logs estructurados (SLF4J con Logback en formato JSON) con un identificador de petición propagado; en Ktor el plugin `CallId` lo genera y `CallLogging` lo añade al MDC. Expón métricas con **Micrometer** (plugin `MicrometerMetrics`) y trazas con **OpenTelemetry**, que tiene instrumentación para Ktor y coroutines. Define *health checks* separados para disponibilidad y preparación, y configura el apagado ordenado para terminar las peticiones en curso antes de detener el proceso.",
        },
      ],
      keyTakeaways: [
        "Convierte entradas externas en tipos de dominio validados lo antes posible.",
        "kotlinx.serialization y consultas parametrizadas; nunca interpoles datos del usuario en SQL o comandos.",
        "Los secretos viven fuera del código; en Android, nada dentro del APK es secreto.",
        "StatusPages, autenticación, logs estructurados, métricas y trazas son la base de un servicio Ktor en producción.",
      ],
    },
  ],
};

export default track;
