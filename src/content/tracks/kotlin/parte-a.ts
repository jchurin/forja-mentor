import type { Lesson } from "../../types";

/** Kotlin (formato guiado), lecciones 1–8: primeros pasos y modelar con clases. Plan: docs/curriculum/kotlin.md */
const lessons: Lesson[] = [
  // ───────────── 1 ─────────────
  {
    slug: "kotlin-que-es-y-tu-primer-programa",
    title: "Qué es Kotlin y tu primer programa",
    summary: "Dónde se ejecuta Kotlin, por qué lo eligen Android y muchos backends, qué herramientas usa un equipo y cómo correr tu primer programa.",
    skillId: "kotlin",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar dónde se ejecuta Kotlin, qué herramientas usa un equipo y correr tu primer programa con `fun main`.",
    blocks: [
      {
        type: "p",
        text: "Una app de delivery tiene dos partes: la app Android que abre el cliente y el servidor que recibe los pedidos. Durante años, muchas empresas escribieron ambas en Java. Funcionaba, pero el código era largo y los cierres inesperados por valores vacíos eran el pan de cada día.",
      },
      {
        type: "p",
        text: "Kotlin nació para resolver eso sin tirar lo que ya existía: un lenguaje más corto y más seguro que corre en el mismo lugar que Java y puede usar todas sus librerías.",
      },
      {
        type: "term",
        term: "JVM (Java Virtual Machine)",
        definition: "el programa que ejecuta código compilado para Java en cualquier sistema operativo. Kotlin compila a ese mismo formato, por eso corre donde corre Java.",
      },
      {
        type: "term",
        term: "Compilador",
        definition: "el programa que revisa tu código y lo traduce a un formato que la máquina puede ejecutar. Si encuentra un error de tipos, se niega a traducir y te avisa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en Kotlin como un idioma nuevo que habla en la misma ciudad que Java. Usa las mismas calles (la JVM), los mismos negocios (las librerías de Java) y puede conversar con los vecinos que hablan Java. Lo que cambia es que se expresa más corto y con reglas que evitan malentendidos.",
      },
      { type: "h2", text: "Dónde se usa Kotlin" },
      {
        type: "list",
        items: [
          "**Android:** Google lo recomienda como primer lenguaje para apps nuevas.",
          "**Backend:** servicios con Spring Boot o con **Ktor**, un framework web hecho por los creadores de Kotlin.",
          "**Multiplataforma:** con Kotlin Multiplatform se comparte lógica entre Android, iOS, web y escritorio.",
        ],
      },
      {
        type: "p",
        text: "Lo crea JetBrains, la empresa de IntelliJ IDEA. La versión actual es Kotlin 2, que estrenó un compilador nuevo y más rápido llamado K2. Si empiezas hoy, empieza directamente con Kotlin 2.",
      },
      {
        type: "check",
        question: "Tu equipo tiene un servidor escrito en Java y quiere empezar a escribir las partes nuevas en Kotlin. ¿Qué pasa con las librerías Java que ya usan?",
        options: [
          "Hay que reescribirlas en Kotlin antes de empezar, porque Kotlin no entiende bytecode Java.",
          "Kotlin puede usarlas directamente, porque ambos corren sobre la JVM.",
          "Solo funcionan si el servidor se pasa a Android, que es donde Kotlin es el lenguaje oficial.",
        ],
        answer: 1,
        explanation: "Kotlin compila al mismo formato que Java y llama a código Java sin capas intermedias. Por eso los equipos adoptan Kotlin de a poco, archivo por archivo.",
      },
      { type: "h2", text: "Tu primer programa" },
      {
        type: "p",
        text: "Un programa de Kotlin empieza en una función llamada `main`. No necesitas crear una clase para contenerla, como en Java: la escribes directamente en un archivo `Main.kt`.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `// Main.kt
fun main() {
    println("Hola, Forja")
    val pedidos = 3
    println("Tienes $pedidos pedidos pendientes")
}`,
        caption: "`fun` declara una función; `println` imprime una línea; `$pedidos` mete el valor dentro del texto.",
      },
      {
        type: "p",
        text: "`fun main()` es la puerta de entrada. `println` escribe en la consola y salta de línea. `val pedidos = 3` guarda un valor, y `$pedidos` lo inserta dentro del texto. Fíjate que no hay punto y coma al final: en Kotlin no hace falta.",
      },
      { type: "h2", text: "Las herramientas de un equipo real" },
      {
        type: "compare",
        caption: "Qué herramienta usar para qué",
        columns: ["Herramienta", "Para qué sirve"],
        rows: [
          { label: "Probar algo rápido", values: ["Kotlin Playground (en el navegador)", "Escribir y correr fragmentos sin instalar nada"] },
          { label: "Programar a diario", values: ["IntelliJ IDEA o Android Studio", "Editor con autocompletado y avisos de errores"] },
          { label: "Construir el proyecto", values: ["Gradle", "Compila, baja librerías y corre los tests"] },
        ],
      },
      {
        type: "try",
        prompt: "Abre el Kotlin Playground en tu navegador (búscalo como «Kotlin Playground»), pega el programa de arriba y cambia el número de pedidos. Después borra las comillas de cierre del primer texto y vuelve a ejecutar. ¿Qué pasa?",
        answer: "Con el número cambiado, el mensaje muestra el nuevo valor. Sin las comillas de cierre el programa ni siquiera arranca: el compilador marca el error antes de ejecutar. Esa es una idea central de Kotlin: muchos errores se detectan al compilar, no cuando la app ya está en manos de usuarios.",
      },
      {
        type: "check",
        question: "Escribiste `fun main()` en un archivo `Main.kt`, pero tu compañero dice que falta «la clase que contiene al main». ¿Quién tiene razón?",
        options: [
          "Tu compañero: todo código de Kotlin debe estar dentro de una clase.",
          "Tú: en Kotlin las funciones pueden vivir directamente en el archivo.",
          "Ninguno: `main` debe llamarse `Main` con mayúscula.",
        ],
        answer: 1,
        explanation: "Kotlin permite funciones de nivel superior, fuera de cualquier clase. El compilador las agrupa por dentro en una clase con el nombre del archivo (`MainKt`), pero tú no tienes que escribirla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste `val` en acción. En la próxima lección vas a entender la diferencia entre `val` y `var`, los tipos de números y por qué Kotlin no convierte un número en otro sin que se lo pidas.",
      },
    ],
    keyTakeaways: [
      "Kotlin compila para la JVM, así que corre donde corre Java y usa sus librerías.",
      "Se usa sobre todo en Android y en backend con Spring Boot o Ktor.",
      "Un programa empieza en `fun main()`, que puede vivir fuera de cualquier clase.",
      "El compilador detecta muchos errores antes de ejecutar el programa.",
    ],
  },

  // ───────────── 2 ─────────────
  {
    slug: "kotlin-val-var-y-tipos",
    title: "val, var y tipos básicos",
    summary: "Guarda datos con val y var, elige entre Int, Long y Double, arma textos con plantillas y evita las trampas de las conversiones numéricas.",
    skillId: "kotlin",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "declarar valores con `val` y `var`, elegir el tipo numérico adecuado y armar textos con plantillas.",
    blocks: [
      {
        type: "p",
        text: "Estás programando el carrito de una tienda online. Necesitas guardar el nombre del cliente, que no cambia durante la compra, y la cantidad de productos, que sube cada vez que agrega algo. ¿Cómo le dices al lenguaje cuál dato puede cambiar y cuál no?",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un nombre que apunta a un valor guardado en memoria, como `total` o `nombre`. Te permite usar ese valor después sin repetirlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en etiquetas pegadas a cajas. Una etiqueta `val` está pegada con pegamento: siempre apunta a la misma caja. Una etiqueta `var` es un imán: puedes moverla a otra caja cuando quieras. Ojo: el pegamento fija la etiqueta, no lo que hay dentro de la caja.",
      },
      { type: "h2", text: "val por defecto, var cuando hace falta" },
      {
        type: "code",
        lang: "kotlin",
        code: `fun main() {
    val cliente = "Lucía"       // no se puede reasignar
    var productos = 0           // sí se puede
    productos += 2

    // cliente = "Ana"          // error de compilación
    val precio: Double = 19.99  // tipo escrito a mano
    println("$cliente lleva $productos productos")
    println("Total: \${productos * precio}")
}`,
      },
      {
        type: "p",
        text: "`val` crea un valor que no se reasigna; `var`, uno que sí. Los equipos profesionales usan `val` por defecto y pasan a `var` solo cuando de verdad hace falta: así es más fácil saber qué cambia en el programa.",
      },
      {
        type: "term",
        term: "Inferencia de tipos",
        definition: "cuando el compilador deduce el tipo de un valor mirando con qué lo inicializas. Si escribes `val n = 3`, sabe que `n` es un número entero sin que lo digas.",
      },
      {
        type: "p",
        text: "En la línea del precio el tipo está escrito a mano (`: Double`). Es opcional, pero ayuda cuando el valor inicial no deja claro el tipo. Dentro de un texto, `$nombre` inserta una variable y `\${...}` inserta el resultado de una cuenta. A eso se le llama **plantilla de texto**.",
      },
      {
        type: "check",
        question: "Declaras `val carrito = mutableListOf(\"pan\")` y después haces `carrito.add(\"leche\")`. ¿Qué pasa?",
        options: [
          "Error de compilación: `val` no deja cambiar nada, ni la variable ni el contenido de la lista.",
          "Funciona: `val` impide reasignar la etiqueta, pero la lista misma puede cambiar.",
          "Funciona, pero `carrito` pasa a ser `var` en silencio al ver el `add`.",
        ],
        answer: 1,
        explanation: "`val` fija a qué objeto apunta el nombre, no si ese objeto puede cambiar por dentro. Una lista mutable sigue aceptando elementos. Que algo sea inmutable de verdad depende de su tipo.",
      },
      { type: "h2", text: "Los tipos que usarás todos los días" },
      {
        type: "compare",
        caption: "Tipos básicos de Kotlin",
        columns: ["Tipo", "Para qué", "Ejemplo"],
        rows: [
          { label: "Números enteros", values: ["`Int`", "Cantidades, edades, índices", "`val stock = 25`"] },
          { label: "Enteros grandes", values: ["`Long`", "Ids, sumas que pueden crecer mucho", "`val vistas = 3_000_000_000L`"] },
          { label: "Con decimales", values: ["`Double`", "Medidas, promedios", "`val km = 4.7`"] },
          { label: "Sí o no", values: ["`Boolean`", "Estados, condiciones", "`val activo = true`"] },
          { label: "Texto", values: ["`String`", "Nombres, mensajes", "`val ciudad = \"Lima\"`"] },
        ],
      },
      {
        type: "p",
        text: "Kotlin **no convierte números por su cuenta**. Si tienes un `Int` y lo necesitas como `Long`, escribes `x.toLong()`. Al principio parece incómodo, pero evita errores silenciosos, como perder decimales o desbordar un número sin darte cuenta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: guardar dinero en `Double`. Los decimales en binario no son exactos y `0.1 + 0.2` no da exactamente `0.3`. Para precios, guarda centavos en un `Long` (`1999L` son 19,99) o usa `BigDecimal`.",
      },
      {
        type: "try",
        prompt: "Escribe un texto de varias líneas con triple comilla (`\"\"\"`) que muestre un ticket con el nombre del cliente y el total. Pista: termina la cadena con `.trimIndent()`.",
        answer: "Algo como: `val ticket = \"\"\"` en una línea, después `Cliente: $cliente` y `Total: $total` en líneas propias, y al final `\"\"\".trimIndent()`. Las triples comillas respetan los saltos de línea y `trimIndent()` quita la sangría común, así el texto queda prolijo aunque el código esté indentado.",
      },
      {
        type: "check",
        question: "Una app cuenta las reproducciones de un video viral, que ya superan los tres mil millones. ¿Qué tipo conviene?",
        options: [
          "`Int`, porque es un número entero.",
          "`Long`, porque `Int` no llega a esa cantidad.",
          "`Double`, porque admite números más grandes.",
        ],
        answer: 1,
        explanation: "`Int` llega a algo más de dos mil millones. `Long` admite enteros mucho más grandes sin perder exactitud. `Double` también llega lejos, pero pierde precisión con enteros muy grandes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con valores y tipos ya puedes guardar datos. En la próxima lección vas a tomar decisiones con `if` y `when` y a repetir trabajo con bucles, y vas a ver algo que sorprende a quien viene de otros lenguajes: en Kotlin, un `if` devuelve un valor.",
      },
    ],
    keyTakeaways: [
      "Usa `val` por defecto y `var` solo cuando necesites reasignar.",
      "`val` fija la referencia, no el contenido: una lista mutable en un `val` puede cambiar.",
      "Kotlin no convierte números implícitamente: usa `toLong()`, `toDouble()` y similares.",
      "Las plantillas `$nombre` y `\${expresión}` arman textos sin concatenar.",
    ],
  },

  // ───────────── 3 ─────────────
  {
    slug: "kotlin-if-when-y-bucles",
    title: "Decisiones y bucles: if, when y rangos",
    summary: "Toma decisiones con if y when usados como expresiones, recorre rangos con for y until, y repite con while sin caer en errores de borde.",
    skillId: "kotlin",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "tomar decisiones con `if` y `when` usados como expresiones y repetir trabajo con `for`, rangos y `while`.",
    blocks: [
      {
        type: "p",
        text: "Una app de envíos cobra distinto según la distancia: gratis hasta 2 km, una tarifa fija hasta 10 km y otra mayor después. Además, cada noche tiene que recorrer todos los pedidos del día para armar un resumen. Decidir y repetir: eso hace casi cualquier programa.",
      },
      {
        type: "term",
        term: "Expresión",
        definition: "un trozo de código que produce un valor, como `2 + 3` o `precio * 2`. Puedes guardarlo en una variable o pasarlo a una función.",
      },
      { type: "h2", text: "if devuelve un valor" },
      {
        type: "p",
        text: "En Kotlin, `if` es una expresión: el resultado de la rama que se ejecuta se puede guardar directamente. Por eso Kotlin no tiene el operador ternario `? :` de otros lenguajes; no le hace falta.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `fun costoEnvio(km: Double): Int {
    val costo = if (km <= 2.0) 0 else 1500
    return costo
}

fun tarifa(km: Double): String = when {
    km <= 2.0 -> "gratis"
    km <= 10.0 -> "estándar"
    else -> "larga distancia"
}`,
      },
      {
        type: "p",
        text: "`when` es el `switch` de Kotlin, pero más potente. Evalúa las condiciones de arriba hacia abajo y usa la primera que se cumple. La rama `else` cubre todo lo demás. Al usarlo como expresión, el compilador exige que siempre haya un resultado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en `when` como el clasificador de cartas de un correo: mira cada sobre y lo manda a la primera bandeja que le corresponde. La bandeja `else` es la de «otros destinos». Si faltara, algunas cartas no tendrían adónde ir, y el compilador no te deja dejar cartas sin bandeja.",
      },
      {
        type: "check",
        question: "Con la función `tarifa` de arriba, ¿qué devuelve `tarifa(2.0)`?",
        options: [
          "\"estándar\", porque 2 es menor que 10 y `when` elige la rama más amplia.",
          "\"gratis\", porque `when` usa la primera condición que se cumple.",
          "Las dos cosas a la vez, porque 2.0 cumple ambas condiciones.",
        ],
        answer: 1,
        explanation: "2.0 cumple `km <= 2.0` y también `km <= 10.0`, pero `when` se queda con la primera rama verdadera y no mira las demás. El orden de las ramas importa.",
      },
      { type: "h2", text: "when con valores, rangos y tipos" },
      {
        type: "code",
        lang: "kotlin",
        code: `fun describirNota(nota: Int): String = when (nota) {
    10 -> "perfecto"
    in 7..9 -> "aprobado"
    in 0..6 -> "desaprobado"
    else -> "nota inválida"
}`,
      },
      {
        type: "term",
        term: "Rango",
        definition: "una serie de valores consecutivos entre dos extremos. `1..5` incluye del 1 al 5; `0 until 5` va del 0 al 4, sin el último.",
      },
      { type: "h2", text: "Repetir con for y while" },
      {
        type: "code",
        lang: "kotlin",
        code: `val pedidos = listOf("A-1", "A-2", "A-3")

for (p in pedidos) println("Procesando $p")

for (i in 1..3) print("$i ")          // 1 2 3
for (i in 0 until 3) print("$i ")     // 0 1 2
for (i in 10 downTo 0 step 5) print("$i ")   // 10 5 0

var intentos = 0
while (intentos < 3) intentos++`,
      },
      {
        type: "p",
        text: "`for (p in pedidos)` recorre cada elemento de la lista. Con rangos recorres números: `..` incluye el final, `until` no, `downTo` cuenta hacia atrás y `step` salta de a varios. `while` repite mientras la condición sea verdadera.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: recorrer índices con `0..lista.size`. El último índice válido es `size - 1`, así que ese rango se pasa por uno y el programa falla. Usa `0 until lista.size`, `lista.indices` o, mejor, recorre los elementos directamente.",
      },
      {
        type: "try",
        prompt: "Escribe un `when` sin argumento que reciba la temperatura en grados y devuelva «helada» si es menor que 0, «fresco» entre 0 y 17, y «agradable» en otro caso. ¿En qué orden pones las ramas?",
        answer: "`val clima = when { temp < 0 -> \"helada\"; temp < 18 -> \"fresco\"; else -> \"agradable\" }` (en el código real, cada rama va en su línea). El orden importa: primero la condición más restrictiva. Si pusieras `temp < 18` primero, una temperatura de -5 diría «fresco».",
      },
      {
        type: "check",
        question: "Quieres imprimir los números del 1 al 10 inclusive. ¿Qué bucle es correcto?",
        options: [
          "`for (i in 1 until 10)`",
          "`for (i in 1..10)`",
          "`for (i in 0..10)`",
        ],
        answer: 1,
        explanation: "`1..10` incluye ambos extremos. `1 until 10` se detiene en 9 y `0..10` empieza en 0.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya decides y repites. Cuando un programa crece, lo mismo se repite en varios lugares. En la próxima lección vas a agrupar código en funciones, con parámetros por defecto y con nombre, una de las comodidades más queridas de Kotlin.",
      },
    ],
    keyTakeaways: [
      "`if` y `when` son expresiones: su resultado se guarda directamente.",
      "`when` usa la primera rama verdadera; el orden de las condiciones importa.",
      "`..` incluye el final; `until` lo excluye; `downTo` y `step` cambian el sentido y el salto.",
      "Para recorrer índices usa `indices` o `until`, nunca `0..size`.",
    ],
  },

  // ───────────── 4 ─────────────
  {
    slug: "kotlin-funciones",
    title: "Funciones: parámetros por defecto y con nombre",
    summary: "Agrupa código en funciones con parámetros por defecto, argumentos con nombre y cuerpo de una sola expresión, y entiende qué es Unit.",
    skillId: "kotlin",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "escribir funciones con valores por defecto, argumentos con nombre y cuerpo de una sola expresión.",
    blocks: [
      {
        type: "p",
        text: "En tu app de reservas, el cálculo del precio aparece en la pantalla de pago, en el correo de confirmación y en el panel del dueño. Si lo copias en los tres lugares y mañana cambia la regla del descuento, tendrás que acordarte de cambiarlo tres veces. Tarde o temprano, uno queda viejo.",
      },
      {
        type: "term",
        term: "Función",
        definition: "un bloque de código con nombre que recibe datos (parámetros), hace algo y puede devolver un resultado. Se escribe una vez y se usa donde haga falta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una función es como una receta: tiene ingredientes (parámetros), pasos (el cuerpo) y un plato final (el valor de retorno). Los valores por defecto son el «si no te dicen nada, usa sal fina»: la receta funciona igual aunque no lo especifiques.",
      },
      { type: "h2", text: "Cómo se escribe una función" },
      {
        type: "code",
        lang: "kotlin",
        code: `fun precioFinal(base: Long, descuento: Int): Long {
    return base - base * descuento / 100
}

// Mismo resultado, en una sola expresión
fun precioFinalCorto(base: Long, descuento: Int): Long =
    base - base * descuento / 100

fun main() {
    println(precioFinal(10_000, 15))   // 8500
}`,
      },
      {
        type: "p",
        text: "`fun` abre la función; después vienen el nombre, los parámetros con su tipo y, tras los dos puntos, el tipo que devuelve. Si el cuerpo es una sola expresión, puedes reemplazar las llaves y el `return` por un `=`. El guion bajo en `10_000` solo ayuda a leer el número.",
      },
      {
        type: "check",
        question: "¿Qué devuelve `precioFinal(2_000, 50)`?",
        options: ["50", "1000", "2000"],
        answer: 1,
        explanation: "Calcula 2000 − 2000 × 50 / 100 = 2000 − 1000 = 1000.",
      },
      { type: "h2", text: "Parámetros por defecto y con nombre" },
      {
        type: "p",
        text: "Muchas funciones tienen parámetros que casi siempre valen lo mismo. En vez de escribir varias versiones de la función, Kotlin te deja darles un valor por defecto. Y al llamarla, puedes nombrar los argumentos para que se entienda qué es cada uno.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `fun enviarCorreo(
    destino: String,
    asunto: String = "Tu reserva",
    copiaAlDueno: Boolean = false,
    urgente: Boolean = false,
) {
    println("A $destino: $asunto (copia=$copiaAlDueno, urgente=$urgente)")
}

fun main() {
    enviarCorreo("ana@correo.com")
    enviarCorreo("ana@correo.com", urgente = true)
}`,
      },
      {
        type: "compare",
        caption: "La misma llamada, sin y con nombres",
        columns: ["Sin nombres", "Con nombres"],
        rows: [
          { label: "Llamada", values: ["`enviarCorreo(d, \"Hola\", true, false)`", "`enviarCorreo(d, \"Hola\", copiaAlDueno = true)`"] },
          { label: "¿Se entiende?", values: ["Hay que abrir la función para saber qué es cada `true`", "Se lee sola"] },
          { label: "Si cambia el orden de los parámetros", values: ["Puede romperse sin aviso", "Sigue funcionando"] },
        ],
      },
      {
        type: "term",
        term: "Unit",
        definition: "el tipo de las funciones que no devuelven nada útil, como `enviarCorreo`. No hace falta escribirlo: si no pones tipo de retorno en una función con llaves, es `Unit`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "La coma después del último parámetro (`urgente: Boolean = false,`) es válida. Los equipos la usan porque, al agregar un parámetro nuevo, el cambio afecta una sola línea.",
      },
      {
        type: "try",
        prompt: "Escribe una función `saludo` que reciba un `nombre` y un `idioma` con valor por defecto \"es\", y devuelva \"Hola, Ana\" o \"Hello, Ana\" según el idioma. Hazla de una sola expresión.",
        answer: "`fun saludo(nombre: String, idioma: String = \"es\"): String = if (idioma == \"en\") \"Hello, $nombre\" else \"Hola, $nombre\"`. Se llama como `saludo(\"Ana\")` o `saludo(\"Ana\", idioma = \"en\")`. Fíjate que el `if` funciona como expresión, como viste en la lección anterior.",
      },
      {
        type: "check",
        question: "Tienes `fun crearUsuario(nombre: String, admin: Boolean, activo: Boolean)`. En el código ves `crearUsuario(\"leo\", true, false)`. ¿Qué mejora pedirías en una revisión de código?",
        options: [
          "Usar argumentos con nombre: `crearUsuario(\"leo\", admin = true, activo = false)`.",
          "Cambiar los `Boolean` por `Int` (0 y 1) para que la llamada se lea más clara.",
          "Nada: el orden de los parámetros ya lo explica y la firma está a un clic en el IDE.",
        ],
        answer: 0,
        explanation: "Dos `Boolean` seguidos son fáciles de confundir. Con nombres, la llamada se explica sola y un intercambio accidental se nota enseguida.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora viene la lección más importante de esta etapa: qué pasa cuando un dato puede faltar. Es la característica que hizo famoso a Kotlin, porque convierte uno de los errores más comunes de la programación en un aviso del compilador.",
      },
    ],
    keyTakeaways: [
      "Una función agrupa código con nombre para escribirlo una vez y usarlo en muchos lugares.",
      "Con `=` escribes funciones de una sola expresión, sin llaves ni `return`.",
      "Los valores por defecto evitan escribir varias versiones de la misma función.",
      "Los argumentos con nombre hacen legibles las llamadas, sobre todo con varios `Boolean`.",
    ],
  },

  // ───────────── 5 ─────────────
  {
    slug: "kotlin-null-safety",
    title: "Null safety: cuando un valor puede faltar",
    summary: "Maneja datos que pueden faltar con tipos anulables, ?., ?: y smart casts, evita el !! y lee entrada sin que el programa se caiga.",
    skillId: "kotlin",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "manejar valores que pueden faltar con `?`, `?.`, `?:` y smart casts, y leer entrada sin que el programa se caiga.",
    blocks: [
      {
        type: "p",
        text: "Un formulario de registro tiene un campo opcional: «segundo teléfono». Mucha gente lo deja vacío. Si el programa intenta usar ese teléfono como si existiera, en muchos lenguajes la app se cierra de golpe. Ese error es tan común que su creador lo llamó «el error de mil millones de dólares».",
      },
      {
        type: "term",
        term: "null",
        definition: "el valor que significa «aquí no hay nada». Un teléfono que el usuario no cargó, un cliente que no se encontró en la base de datos.",
      },
      {
        type: "p",
        text: "Kotlin ataca el problema desde los tipos: un `String` **nunca** puede ser `null`. Si un dato puede faltar, su tipo lleva un signo de pregunta: `String?`. El compilador lleva la cuenta y no te deja usar un `String?` como si fuera seguro.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos tipos de cajas de un envío. La caja `String` viene siempre con algo adentro. La caja `String?` lleva un cartel: «puede venir vacía, revísala antes de usar». El compilador es el empleado que no te deja abrirla sin revisar el cartel.",
      },
      { type: "h2", text: "Las herramientas para lo que puede faltar" },
      {
        type: "code",
        lang: "kotlin",
        code: `data class Usuario(val nombre: String, val telefono2: String?)

fun contacto(u: Usuario): String {
    // u.telefono2.length         // no compila: puede ser null
    val largo = u.telefono2?.length     // Int? (null si no hay teléfono)
    val tel = u.telefono2 ?: "sin segundo teléfono"
    return "$tel ($largo dígitos)"
}

fun digitos(tel: String?): Int {
    if (tel == null) return 0
    return tel.length                   // aquí tel ya es String
}`,
      },
      {
        type: "list",
        items: [
          "`?.` (**llamada segura**): si el valor es `null`, el resultado entero es `null` en vez de fallar.",
          "`?:` (**operador Elvis**): «si lo de la izquierda es `null`, usa lo de la derecha».",
          "`if (tel == null) return 0`: después de comprobarlo, el compilador ya sabe que `tel` no es `null`.",
        ],
      },
      {
        type: "term",
        term: "Smart cast",
        definition: "cuando el compilador recuerda una comprobación que hiciste (como `tel != null` o `x is String`) y te deja usar el valor con el tipo más preciso sin convertirlo a mano.",
      },
      {
        type: "check",
        question: "`val ciudad: String? = null`. ¿Qué vale `ciudad?.uppercase() ?: \"DESCONOCIDA\"`?",
        options: [
          "La app falla porque `ciudad` es null.",
          "`\"DESCONOCIDA\"`",
          "`null`",
        ],
        answer: 1,
        explanation: "`ciudad?.uppercase()` da `null` sin fallar, y el Elvis reemplaza ese `null` por el texto de respaldo.",
      },
      { type: "h2", text: "El operador !!: el botón de pánico" },
      {
        type: "p",
        text: "`!!` le dice al compilador: «confía en mí, esto no es `null`». Si te equivocas, el programa falla con un `NullPointerException`, justo el error que Kotlin quería evitar. Úsalo solo cuando un `null` signifique un error de programación y prefieras que todo se detenga.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: poner `!!` para «hacer que compile». Cada `!!` es una posible caída en producción. Casi siempre hay una alternativa mejor: `?:` con un valor por defecto, un `if` que lo compruebe o cambiar el tipo para que no sea anulable.",
      },
      { type: "h2", text: "Leer entrada sin caerse" },
      {
        type: "p",
        text: "Lo que escribe un usuario o lo que llega en un archivo puede ser cualquier cosa. `\"42\".toInt()` funciona, pero `\"abc\".toInt()` lanza una excepción. La versión segura es `toIntOrNull()`, que devuelve `Int?`: un número si se pudo convertir, `null` si no.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `fun main() {
    // readlnOrNull() devuelve null cuando no hay más líneas
    val lineas = generateSequence(::readlnOrNull)
    for (linea in lineas) {
        val n = linea.trim().toIntOrNull()
        if (n == null) println("ignoro: $linea")
        else println("número: $n")
    }
}`,
        caption: "`generateSequence(::readlnOrNull)` lee línea por línea hasta el final de la entrada.",
      },
      {
        type: "try",
        prompt: "Un sensor manda las lecturas \"12\", \"x9\" y \" 7 \". Siguiendo el código de arriba, ¿qué imprime el programa para cada una?",
        answer: "\"12\" → «número: 12». \"x9\" → «ignoro: x9», porque no es un entero válido y `toIntOrNull()` devuelve `null`. \" 7 \" → «número: 7», porque `trim()` quita los espacios antes de convertir.",
      },
      {
        type: "check",
        question: "Tu compañero modeló `data class Cliente(val nombre: String?, val email: String?)`, aunque el negocio exige ambos datos para registrarse. ¿Qué le sugerirías?",
        options: [
          "Dejarlo así: anulable es más seguro «por si acaso» algún día falta un dato.",
          "Usar `String` sin `?`: si el dato siempre existe, el tipo debe decirlo.",
          "Mantener el `?` y usar `!!` cada vez que se lea el nombre o el email.",
        ],
        answer: 1,
        explanation: "Hacer todo anulable obliga a comprobar `null` en todas partes y oculta lo que el negocio garantiza. Los tipos deben reflejar la realidad: `?` solo donde un dato puede faltar de verdad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto terminas los primeros pasos. Ya puedes resolver el ejercicio de lecturas válidas. En el próximo módulo vas a modelar datos más ricos con clases, empezando por cómo se escriben y cómo protegen sus propios datos.",
      },
    ],
    keyTakeaways: [
      "`String` nunca es `null`; `String?` sí, y el compilador te obliga a manejarlo.",
      "`?.` evita la caída devolviendo `null`; `?:` da un valor de respaldo.",
      "Después de comprobar `x != null`, el smart cast te deja usar `x` como no anulable.",
      "Evita `!!` y prefiere `toIntOrNull()` para convertir entradas de usuario.",
    ],
    practice: ["kotlin-lecturas-validas"],
  },

  // ───────────── 6 ─────────────
  {
    slug: "kotlin-clases-y-propiedades",
    title: "Clases y propiedades",
    summary: "Escribe clases con constructor primario, valida en init, protege propiedades con private set y usa interfaces, lateinit, lazy y companion object.",
    skillId: "kotlin",
    level: "principiante",
    minutes: 8,
    module: "Modelar con clases",
    objective: "escribir una clase con constructor primario, validación en `init`, propiedades protegidas, una interfaz y un `companion object`.",
    blocks: [
      {
        type: "p",
        text: "En una billetera virtual, el saldo de una cuenta nunca debería ser negativo ni cambiarse desde cualquier parte del código. Si cualquiera puede escribir `cuenta.saldo = -500`, tarde o temprano alguien lo hará por error. Necesitas que la cuenta cuide sus propios datos.",
      },
      {
        type: "term",
        term: "Clase",
        definition: "un molde que define qué datos tiene una cosa (propiedades) y qué puede hacer (funciones). Cada cuenta concreta creada con ese molde es un objeto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una clase es como el contrato de una cuenta bancaria: dice qué datos tiene y qué operaciones permite. Cada cliente tiene su propia cuenta (un objeto), y nadie puede cambiar el saldo directamente: tiene que pasar por la ventanilla (las funciones), que revisa que la operación tenga sentido.",
      },
      { type: "h2", text: "Una clase que se cuida sola" },
      {
        type: "code",
        lang: "kotlin",
        code: `class Cuenta(val titular: String, saldoInicial: Long = 0) {
    var saldo: Long = saldoInicial
        private set              // se lee desde afuera, se cambia solo adentro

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
      {
        type: "p",
        text: "Lo que va entre paréntesis junto al nombre es el **constructor primario**. Si un parámetro lleva `val` o `var`, se convierte en propiedad. El bloque `init` corre al crear el objeto: ideal para validar. `require` lanza un error con tu mensaje si la condición es falsa.",
      },
      {
        type: "term",
        term: "Propiedad",
        definition: "un dato que pertenece a un objeto, como `titular` o `saldo`. Kotlin genera por ti el código para leerla y, si es `var`, para cambiarla.",
      },
      {
        type: "check",
        question: "Con la clase `Cuenta` de arriba, alguien escribe `cuenta.saldo = 1_000_000` fuera de la clase. ¿Qué pasa?",
        options: [
          "Funciona, porque `saldo` es `var`.",
          "No compila, porque el `set` de `saldo` es privado.",
          "Compila, pero `require` lo rechaza al ejecutar.",
        ],
        answer: 1,
        explanation: "`private set` deja leer el saldo desde cualquier lado, pero solo el código de la propia clase puede cambiarlo. Desde afuera, la única forma es `depositar`, que valida el monto.",
      },
      { type: "h2", text: "Interfaces y herencia" },
      {
        type: "p",
        text: "Una **interfaz** define qué puede hacer algo sin decir cómo. Varias clases pueden cumplirla a su manera. En Kotlin, además, las clases son `final` por defecto: nadie puede heredar de ellas salvo que las marques con `open`. Es una decisión deliberada para evitar herencias accidentales.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `interface Notificador {
    fun enviar(mensaje: String)
}

class NotificadorSms(private val numero: String) : Notificador {
    override fun enviar(mensaje: String) = println("SMS a $numero: $mensaje")
}

class Pedido private constructor(val id: String) {
    companion object {
        fun nuevo(): Pedido = Pedido("P-" + System.currentTimeMillis())
    }
}`,
      },
      {
        type: "p",
        text: "Kotlin no tiene la palabra `static`. Lo que pertenece a la clase y no a cada objeto va en un `companion object`. Es el lugar típico de las **fábricas**: con el constructor privado, la única forma de crear un `Pedido` es `Pedido.nuevo()`.",
      },
      {
        type: "compare",
        caption: "Propiedades que no se pueden inicializar al construir",
        columns: ["`lateinit var`", "`val ... by lazy { }`"],
        rows: [
          { label: "Para qué", values: ["Algo que se asigna después, antes de usarse (tests, Android)", "Algo costoso que se calcula la primera vez que se usa"] },
          { label: "Si lo usas antes de tiempo", values: ["Error claro: «not initialized»", "No pasa: se calcula en ese momento"] },
          { label: "Ejemplo", values: ["`lateinit var repo: Repositorio`", "`val config by lazy { leerArchivo() }`"] },
        ],
      },
      {
        type: "try",
        prompt: "Agrega a `Cuenta` una función `retirar(monto: Long)` que impida dejar el saldo negativo. ¿Qué usarías para rechazar el retiro?",
        answer: "Por ejemplo: `fun retirar(monto: Long) { require(monto > 0) { \"Monto inválido\" }; check(monto <= saldo) { \"Saldo insuficiente\" }; saldo -= monto }`. `require` valida el argumento; `check` valida el estado del objeto. Como `saldo` tiene `private set`, nadie puede saltarse esta regla desde afuera.",
      },
      {
        type: "check",
        question: "Quieres que `NotificadorEmail` herede de una clase `NotificadorBase` que escribiste tú, y el compilador dice «This type is final». ¿Qué falta?",
        options: [
          "Marcar `NotificadorBase` con `open`.",
          "Marcar `NotificadorEmail` con `final`.",
          "Mover `NotificadorBase` a un `companion object`.",
        ],
        answer: 0,
        explanation: "Las clases de Kotlin son finales por defecto. Para permitir herencia hay que declararlo con `open`, y también con `open` cada función que se pueda sobrescribir. Muchas veces, una interfaz es una opción más simple.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchas clases no tienen comportamiento: solo transportan datos, como un producto o un mensaje. Para ellas Kotlin tiene un atajo que te ahorra decenas de líneas: las data classes.",
      },
    ],
    keyTakeaways: [
      "El constructor primario con `val`/`var` declara propiedades en una sola línea.",
      "Valida al construir con `init` y `require`; protege datos con `private set`.",
      "Las clases son `final` por defecto: `open` permite heredar; las interfaces definen qué se puede hacer.",
      "`companion object` reemplaza a `static`; `lateinit` y `lazy` resuelven inicializaciones tardías.",
    ],
  },

  // ───────────── 7 ─────────────
  {
    slug: "kotlin-data-classes",
    title: "Data classes: valores con igualdad",
    summary: "Modela datos con data class: igualdad por contenido, toString legible, copy para versiones modificadas, desestructuración y la diferencia entre == y ===.",
    skillId: "kotlin",
    level: "principiante",
    minutes: 7,
    module: "Modelar con clases",
    objective: "modelar datos con `data class`, crear versiones modificadas con `copy` y explicar la diferencia entre `==` y `===`.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda recibe el mismo producto dos veces desde dos sistemas distintos: mismo código, mismo nombre, mismo precio. Para el negocio son el mismo producto. Pero con una clase común, Kotlin dice que son distintos, porque son dos objetos diferentes en memoria.",
      },
      {
        type: "term",
        term: "Igualdad estructural",
        definition: "considerar iguales dos objetos cuando su contenido es igual, aunque sean copias distintas en memoria. Es lo que comprueba `==` en Kotlin.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos billetes de 1000 pesos. Son objetos físicos distintos, cada uno con su número de serie, pero para pagar valen exactamente lo mismo. Una data class es un billete: importa lo que vale, no cuál ejemplar tienes en la mano.",
      },
      { type: "h2", text: "Qué te regala una data class" },
      {
        type: "code",
        lang: "kotlin",
        code: `data class Producto(val sku: String, val nombre: String, val precioCentavos: Long)

fun main() {
    val a = Producto("A-1", "Teclado", 4_999)
    val b = Producto("A-1", "Teclado", 4_999)

    println(a == b)        // true: mismo contenido
    println(a === b)       // false: son dos objetos distintos
    println(a)             // Producto(sku=A-1, nombre=Teclado, precioCentavos=4999)

    val rebajado = a.copy(precioCentavos = 3_999)
    val (sku, nombre) = rebajado          // desestructuración
    println("$sku $nombre")
}`,
      },
      {
        type: "list",
        items: [
          "`==` compara contenido (llama a `equals`); `===` compara si es el mismo objeto.",
          "`toString` legible: ideal para logs y para depurar.",
          "`copy` crea una versión nueva cambiando solo lo que indicas; el original no cambia.",
          "Desestructuración: `val (sku, nombre) = producto` saca las propiedades en orden.",
        ],
      },
      {
        type: "check",
        question: "Dos pedidos llegan con los mismos datos y los guardas en un `setOf(p1, p2)`. `Pedido` es una `data class`. ¿Cuántos elementos tiene el conjunto?",
        options: [
          "Dos, porque son dos objetos.",
          "Uno, porque la data class los considera iguales.",
          "Ninguno: los conjuntos no aceptan data classes.",
        ],
        answer: 1,
        explanation: "Un `Set` no guarda repetidos y decide qué es repetido con `equals` y `hashCode`, que la data class genera a partir del contenido. Con una clase común serían dos elementos.",
      },
      { type: "h2", text: "Inmutables con val y copy" },
      {
        type: "p",
        text: "Las data classes brillan cuando todas sus propiedades son `val`. En lugar de modificar un producto, creas uno nuevo con `copy`. Así nadie cambia un dato «por debajo» mientras otra parte del programa lo está usando.",
      },
      {
        type: "diagram",
        caption: "`copy` no toca el original: crea un objeto nuevo con un cambio.",
        layout: "flow",
        nodes: [
          { label: "Producto original", sub: "precio 4999" },
          { label: "copy(precio = 3999)", highlight: true },
          { label: "Producto nuevo", sub: "precio 3999; el original sigue igual" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos trampas: solo las propiedades del constructor participan en `==`, `toString` y `copy`; las que declares en el cuerpo se ignoran. Y si usas como clave de un `Map` una data class con `var` y después la cambias, su `hashCode` cambia y el mapa «pierde» la entrada.",
      },
      {
        type: "try",
        prompt: "Modela un `Turno` de peluquería con cliente, servicio y hora (como texto). Después crea una versión del mismo turno con la hora cambiada sin modificar el original.",
        answer: "`data class Turno(val cliente: String, val servicio: String, val hora: String)`. Luego `val t1 = Turno(\"Ana\", \"corte\", \"10:00\")` y `val t2 = t1.copy(hora = \"11:30\")`. `t1` sigue a las 10:00; `t2` es un turno nuevo con todo igual salvo la hora.",
      },
      {
        type: "check",
        question: "¿Cuándo NO conviene una data class?",
        options: [
          "Para un mensaje que viaja entre la app y el servidor.",
          "Para una `Conexion` a la base de datos que abre y cierra sockets.",
          "Para la clave compuesta de un mapa, como (ciudad, fecha).",
        ],
        answer: 1,
        explanation: "Una conexión tiene identidad y comportamiento: dos conexiones con la misma configuración no son «la misma». Las data classes son para valores, como mensajes o claves.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con data classes modelas cosas que tienen datos. Pero muchas veces un valor es «una de varias opciones»: un pago con tarjeta, con transferencia o en efectivo. En la próxima lección vas a ver cómo Kotlin te ayuda a no olvidar ninguna opción.",
      },
    ],
    keyTakeaways: [
      "Una `data class` genera `equals`, `hashCode`, `toString`, `copy` y desestructuración.",
      "`==` compara contenido; `===` compara si es el mismo objeto.",
      "Usa `val` y `copy` para que tus datos sean inmutables.",
      "Solo cuentan las propiedades del constructor primario.",
    ],
  },

  // ───────────── 8 ─────────────
  {
    slug: "kotlin-sealed-enum-y-object",
    title: "Alternativas cerradas: sealed, enum y object",
    summary: "Modela opciones fijas con sealed interface, enum class y object, y deja que un when exhaustivo te avise cuando olvidas un caso.",
    skillId: "kotlin",
    level: "intermedio",
    minutes: 9,
    module: "Modelar con clases",
    objective: "elegir entre `sealed`, `enum` y `object` para modelar casos fijos y procesarlos con un `when` exhaustivo.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda acepta tarjeta, transferencia y efectivo. El cálculo de comisiones, el correo de confirmación y el reporte contable tratan cada medio distinto. Un día el negocio agrega «billetera virtual». ¿Cómo encuentras todos los lugares del código que hay que actualizar sin olvidar ninguno?",
      },
      {
        type: "term",
        term: "Jerarquía sellada (sealed)",
        definition: "un tipo cuyas variantes están todas declaradas en el mismo lugar y nadie puede agregar otras desde afuera. El compilador conoce la lista completa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el menú de un restaurante impreso. Los platos son esos y no otros. Si el cocinero agrega uno al menú, el sistema de la cocina avisa en cada estación: «hay un plato nuevo que no sabes preparar». Eso hace el compilador con `sealed`: avisa en cada `when` que no contempla la variante nueva.",
      },
      { type: "h2", text: "sealed + when: el compilador no te deja olvidar" },
      {
        type: "code",
        lang: "kotlin",
        code: `sealed interface Pago {
    data class Tarjeta(val ultimos4: String) : Pago
    data class Transferencia(val cbu: String) : Pago
    data object Efectivo : Pago
}

fun comision(pago: Pago, monto: Long): Long = when (pago) {
    is Pago.Tarjeta -> monto * 3 / 100
    is Pago.Transferencia -> 0
    Pago.Efectivo -> 50
}`,
      },
      {
        type: "p",
        text: "Cada variante puede tener datos propios: la tarjeta guarda sus últimos cuatro dígitos; la transferencia, el número de cuenta. El `when` no lleva `else`, porque el compilador sabe que esas son todas las opciones. Dentro de cada rama, gracias al smart cast, `pago` ya tiene el tipo exacto.",
      },
      {
        type: "check",
        question: "Agregas `data class Billetera(val proveedor: String) : Pago` y no tocas `comision`. ¿Qué pasa?",
        options: [
          "Compila y la comisión de la billetera es 0.",
          "No compila: el `when` ya no cubre todos los casos.",
          "Compila, pero falla al ejecutar con una billetera.",
        ],
        answer: 1,
        explanation: "Como el `when` es exhaustivo y no tiene `else`, el compilador marca el error en cada lugar que no maneja `Billetera`. Esa es la gracia: el compilador encuentra los lugares por ti.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: agregar `else -> 0` «para que compile». Con eso desactivas la protección: la próxima variante caerá en el `else` en silencio y nadie se enterará hasta ver el reporte contable mal.",
      },
      { type: "h2", text: "enum y object: los otros casos fijos" },
      {
        type: "code",
        lang: "kotlin",
        code: `enum class EstadoPedido(val visibleAlCliente: Boolean) {
    PENDIENTE(true), EN_PREPARACION(true), ENVIADO(true), FRAUDE_REVISION(false);
}

object Configuracion {
    val moneda = "ARS"
}

fun main() {
    for (e in EstadoPedido.entries) println("$e -> \${e.visibleAlCliente}")
    println(Configuracion.moneda)
}`,
      },
      {
        type: "p",
        text: "Un `enum class` es una lista fija de constantes, todas con la misma forma. `entries` te da la lista para recorrerla. Un `object` es una clase de la que existe un único ejemplar, creado la primera vez que se usa. A ese patrón se le llama **singleton**.",
      },
      {
        type: "compare",
        caption: "¿Cuál uso?",
        columns: ["Herramienta", "Cuándo"],
        rows: [
          { label: "Opciones sin datos propios", values: ["`enum class`", "Estados de un pedido, días de la semana"] },
          { label: "Opciones con datos distintos", values: ["`sealed interface`", "Medios de pago, resultados de una operación, estados de pantalla"] },
          { label: "Un único ejemplar", values: ["`object`", "Una configuración fija o una variante sin datos (`data object`)"] },
        ],
      },
      {
        type: "try",
        prompt: "Modela el estado de una pantalla que carga productos: puede estar cargando, mostrar una lista de productos o mostrar un mensaje de error. ¿`enum` o `sealed`? Escribe las variantes.",
        answer: "`sealed`, porque las variantes llevan datos distintos: `sealed interface EstadoPantalla { data object Cargando : EstadoPantalla; data class Lista(val productos: List<String>) : EstadoPantalla; data class Error(val mensaje: String) : EstadoPantalla }`. Un `enum` no podría guardar la lista en un caso y el mensaje en otro.",
      },
      {
        type: "check",
        question: "Un compañero creó `object Carrito` con una lista mutable de productos para guardar lo que agrega cada usuario en el servidor. ¿Cuál es el problema?",
        options: [
          "Ninguno: `object` es la forma recomendada de guardar estado compartido entre todas las peticiones.",
          "Hay un solo ejemplar para todo el servidor: todos los usuarios compartirían el mismo carrito.",
          "Los `object` no pueden tener listas mutables adentro; hay que declararla como `Array` fijo.",
        ],
        answer: 1,
        explanation: "Un `object` es único en todo el programa. Usarlo con estado mutable compartido mezcla datos de distintos usuarios, genera errores entre hilos y complica los tests. Úsalo para cosas sin estado o de solo lectura.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes modelar datos. Empieza la etapa de trabajar con ellos: filtrar, transformar, agrupar. Para eso primero necesitas una pieza que está en todas partes en Kotlin: las lambdas, o cómo pasar un trozo de código como si fuera un dato.",
      },
    ],
    keyTakeaways: [
      "`sealed` declara todas las variantes en un solo lugar; el compilador conoce la lista.",
      "Un `when` sin `else` sobre un tipo sellado te avisa cuando falta manejar una variante.",
      "`enum class` para constantes con la misma forma; `sealed` cuando cada caso lleva datos distintos.",
      "`object` crea un único ejemplar: úsalo sin estado mutable compartido.",
    ],
  },
];

export default lessons;
