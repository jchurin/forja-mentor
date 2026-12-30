import type { Lesson } from "../../types";

/** Kotlin (formato guiado), lecciones 17–24: Java, coroutines y producción. Plan: docs/curriculum/kotlin.md */
const lessons: Lesson[] = [
  // ───────────── 17 ─────────────
  {
    slug: "kotlin-interop-con-java",
    title: "Kotlin y Java en el mismo proyecto",
    summary: "Usa librerías Java desde Kotlin sin perder la seguridad frente a null, entiende los tipos de plataforma y expón tu código Kotlin cómodo para Java.",
    skillId: "kotlin",
    level: "intermedio",
    minutes: 8,
    module: "Proyectos reales",
    objective: "usar librerías Java desde Kotlin sin perder la seguridad frente a `null` y exponer código Kotlin cómodo para Java.",
    blocks: [
      {
        type: "p",
        text: "El backend de un banco tiene diez años de código Java. El equipo decide que todo lo nuevo se escribe en Kotlin, pero nadie va a reescribir lo viejo. Durante años van a convivir los dos lenguajes en el mismo proyecto, llamándose todo el tiempo. ¿Qué hay que saber para que esa frontera no se convierta en una fuente de bugs?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos países vecinos con una frontera abierta: la gente cruza sin pasaporte (sin capas intermedias). Pero cada país tiene sus reglas. En el lado de Kotlin, «puede faltar» se declara; en el lado de Java, no siempre. En el puesto fronterizo conviene revisar qué trae cada uno.",
      },
      { type: "h2", text: "Usar Java desde Kotlin" },
      {
        type: "code",
        lang: "kotlin",
        code: `import java.time.LocalDate
import java.util.PriorityQueue

fun main() {
    val hoy = LocalDate.now()
    println(hoy.dayOfWeek)                 // getDayOfWeek() se ve como propiedad

    val cola = PriorityQueue<Int>()      // clase de Java
    cola.add(5); cola.add(1)
    println(cola.poll())                   // 1

    val hilo = Thread { println("trabajo en otro hilo") }  // lambda en lugar de Runnable
    hilo.start()
}`,
      },
      {
        type: "list",
        items: [
          "Los `getAlgo()` y `setAlgo()` de Java se usan como propiedades: `hoy.dayOfWeek`.",
          "Donde Java espera una interfaz con un solo método, como `Runnable`, pasas una lambda.",
          "Kotlin no te obliga a capturar las excepciones verificadas de Java.",
        ],
      },
      {
        type: "term",
        term: "Tipo de plataforma",
        definition: "el tipo que recibe Kotlin de un método Java sin anotaciones de nulabilidad. El IDE lo muestra como `String!`: Kotlin no sabe si puede ser `null` y te deja tratarlo como quieras.",
      },
      {
        type: "p",
        text: "Ahí está el riesgo. Si un método Java devuelve `null` y tú lo usas como `String`, vuelve el viejo `NullPointerException`. La defensa es declarar el tipo en cuanto el valor cruza la frontera: `val nombre: String? = clienteJava.getNombre()`. Desde esa línea, el compilador vuelve a protegerte.",
      },
      {
        type: "check",
        question: "Una librería Java tiene `String buscarAlias(String id)`, que devuelve `null` si no existe. En Kotlin escribes `val alias = repo.buscarAlias(\"7\")` y después `alias.length`. ¿Qué pasa?",
        options: [
          "No compila, porque Kotlin trata todo valor que viene de Java como `String?` y te obliga a comprobarlo.",
          "Compila, y si el alias no existe, falla al ejecutar con un `NullPointerException`.",
          "Compila, y si el alias no existe, `alias.length` vale 0 en lugar de fallar.",
        ],
        answer: 1,
        explanation: "Sin anotaciones, el resultado es un tipo de plataforma y Kotlin no puede avisarte. Escribe `val alias: String? = repo.buscarAlias(\"7\")` y el compilador te obligará a manejar el `null`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si la librería Java usa anotaciones como `@Nullable` y `@NonNull` (de JSpecify, JetBrains o AndroidX), Kotlin las respeta y los tipos llegan correctos. Muchas librerías populares ya las incluyen.",
      },
      { type: "h2", text: "Usar Kotlin desde Java" },
      {
        type: "p",
        text: "En la otra dirección, Java ve tu código Kotlin un poco distinto. Las funciones de nivel superior de `Precios.kt` aparecen como métodos estáticos de una clase `PreciosKt`. Los parámetros por defecto no existen en Java. Para que la experiencia sea cómoda, hay anotaciones que generan lo que Java espera.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `class Descuento @JvmOverloads constructor(
    val porcentaje: Int,
    val tope: Long = Long.MAX_VALUE,
) {
    companion object {
        @JvmStatic fun ninguno() = Descuento(0)
    }
}`,
        caption: "Desde Java: `new Descuento(10)` funciona gracias a `@JvmOverloads`, y `Descuento.ninguno()` gracias a `@JvmStatic`.",
      },
      {
        type: "compare",
        caption: "Anotaciones para que Java use tu código Kotlin",
        columns: ["Anotación", "Qué genera"],
        rows: [
          { label: "Parámetros por defecto", values: ["`@JvmOverloads`", "Una versión del método por cada combinación de argumentos"] },
          { label: "Miembros de `companion object`", values: ["`@JvmStatic`", "Un método estático de verdad"] },
          { label: "Funciones de un archivo", values: ["`@file:JvmName(\"Precios\")`", "Renombra la clase `PreciosKt` a `Precios`"] },
        ],
      },
      {
        type: "try",
        prompt: "Al migrar una clase Java a Kotlin, el IDE la convierte automáticamente. Revisando el resultado ves varios `!!` y propiedades `String?`. ¿Qué harías antes de dar la migración por terminada?",
        answer: "Revisar cada `!!` y cada `?`: la conversión automática es conservadora y no sabe qué valores pueden faltar de verdad. Si un dato siempre existe, quita el `?`; si puede faltar, reemplaza el `!!` por `?:` o un `if`. Es el mejor momento para dejar los tipos fieles a la realidad.",
      },
      {
        type: "check",
        question: "Expones `fun items(): List<String>` desde Kotlin, y un módulo Java llama a `items().add(\"x\")`. ¿Qué puede pasar?",
        options: [
          "No compila en Java, porque el compilador de Kotlin marca la lista como de solo lectura en el bytecode.",
          "Compila: Java ve una `java.util.List` común, y puede fallar al ejecutar o cambiar una lista que creías estable.",
          "Funciona sin riesgo: Kotlin detecta la llamada desde Java y entrega automáticamente una copia mutable de la lista.",
        ],
        answer: 1,
        explanation: "Java no conoce la distinción de solo lectura de Kotlin. Si expones datos a Java, devuelve copias (`toList()`) o colecciones que de verdad no se puedan modificar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto terminas el módulo de proyectos reales. El siguiente es uno de los motivos por los que más se elige Kotlin: las coroutines, una forma de hacer muchas cosas a la vez sin bloquear la app ni el servidor.",
      },
    ],
    keyTakeaways: [
      "Kotlin y Java se llaman directamente; la migración puede ser gradual.",
      "Sin anotaciones de nulabilidad, Java entrega tipos de plataforma: declara `T?` en la frontera.",
      "`@JvmOverloads`, `@JvmStatic` y `@file:JvmName` hacen tu código cómodo desde Java.",
      "Java puede modificar listas de «solo lectura»: expón copias si hace falta.",
    ],
  },

  // ───────────── 18 ─────────────
  {
    slug: "kotlin-coroutines-suspend-launch-async",
    title: "Coroutines: esperar sin bloquear",
    summary: "Entiende qué es suspender, escribe funciones suspend y ejecuta trabajo en paralelo con launch, async y await dentro de un coroutineScope.",
    skillId: "kotlin",
    level: "avanzado",
    minutes: 9,
    module: "Concurrencia con coroutines",
    objective: "escribir funciones `suspend` y ejecutar trabajo en paralelo con `launch`, `async` y `await`.",
    blocks: [
      {
        type: "p",
        text: "La pantalla de inicio de una app de delivery muestra tu perfil y tus pedidos. Cada dato viene de un servidor y tarda unos cientos de milisegundos. Si la app se queda congelada esperando, el usuario cree que se colgó. Y si pides un dato y después el otro, esperas la suma de los dos tiempos.",
      },
      {
        type: "term",
        term: "Hilo",
        definition: "una línea de ejecución dentro de un programa. Un hilo hace una cosa a la vez; si se queda esperando una respuesta de red, no puede hacer otra cosa mientras tanto.",
      },
      {
        type: "term",
        term: "Coroutine",
        definition: "una tarea liviana que puede pausarse mientras espera algo (red, disco, un temporizador) y liberar el hilo para otras tareas. Puedes tener miles a la vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mesero de restaurante. Un mesero que se queda parado junto a la cocina esperando cada plato (un hilo bloqueado) atiende una mesa a la vez. Un buen mesero deja el pedido, atiende otras mesas y vuelve cuando el plato está listo. Eso es suspender: pausar sin quedarse quieto ocupando el lugar.",
      },
      { type: "h2", text: "Funciones suspend" },
      {
        type: "code",
        lang: "kotlin",
        code: `import kotlinx.coroutines.*

suspend fun cargarPerfil(id: Int): String {
    delay(100)                 // simula esperar al servidor, sin bloquear el hilo
    return "usuario-$id"
}

fun main() = runBlocking {
    val perfil = cargarPerfil(7)
    println(perfil)
}`,
      },
      {
        type: "p",
        text: "`suspend` marca una función que puede pausarse. Solo se puede llamar desde otra función `suspend` o desde una coroutine. `delay` es la versión que suspende de «esperar un rato»: libera el hilo. Las coroutines vienen en la librería `kotlinx.coroutines`, que agregas como dependencia en Gradle.",
      },
      {
        type: "p",
        text: "`runBlocking` crea una coroutine y bloquea el hilo actual hasta que termina. Sirve como puente en `main` y en algunos tests. En código de servidor o de una app, casi nunca: bloquear es justo lo que las coroutines quieren evitar.",
      },
      {
        type: "check",
        question: "Escribes `fun mostrar() { val p = cargarPerfil(1) }`, sin `suspend`. ¿Qué pasa?",
        options: [
          "Funciona igual, pero más lento, porque la llamada se ejecuta en el hilo principal sin pausar.",
          "No compila: una función `suspend` solo se llama desde otra `suspend` o desde una coroutine.",
          "Compila y el compilador bloquea el hilo automáticamente hasta que `cargarPerfil` termine.",
        ],
        answer: 1,
        explanation: "El compilador exige saber dónde puede pausarse el código. Para llamar a `cargarPerfil`, `mostrar` también tiene que ser `suspend`, o tienes que lanzar una coroutine con `launch` o `async`.",
      },
      { type: "h2", text: "Hacer dos cosas a la vez: async y launch" },
      {
        type: "code",
        lang: "kotlin",
        code: `suspend fun cargarPedidos(id: Int): List<String> { delay(150); return listOf("P-1") }

suspend fun pantallaInicio(id: Int): String = coroutineScope {
    val perfil = async { cargarPerfil(id) }       // arranca ya
    val pedidos = async { cargarPedidos(id) }     // arranca ya, en paralelo
    "\${perfil.await()}: \${pedidos.await().size} pedidos"   // ~150 ms, no 250
}

fun main() = runBlocking {
    println(pantallaInicio(7))
    val job = launch { repeat(3) { println("latido $it"); delay(50) } }
    job.join()                                    // espera a que termine
}`,
      },
      {
        type: "diagram",
        caption: "Con `async`, las dos cargas esperan a la vez: el total es el de la más lenta, no la suma.",
        layout: "nested",
        root: {
          label: "coroutineScope",
          sub: "termina cuando terminan sus hijas",
          children: [
            { label: "async: perfil", sub: "100 ms", highlight: true },
            { label: "async: pedidos", sub: "150 ms", highlight: true },
          ],
        },
      },
      {
        type: "compare",
        caption: "launch frente a async",
        columns: ["`launch`", "`async`"],
        rows: [
          { label: "Devuelve", values: ["Un `Job` (para esperar o cancelar)", "Un `Deferred<T>` con un resultado"] },
          { label: "Para obtener el resultado", values: ["No hay resultado", "`await()`"] },
          { label: "Uso típico", values: ["Guardar, enviar, registrar", "Cargar datos que necesitas después"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `async { a() }.await()` y en la línea siguiente `async { b() }.await()`. Cada `await` inmediato espera antes de arrancar la siguiente, y vuelves a sumar los tiempos. Arranca todas las tareas primero y espera los resultados después.",
      },
      {
        type: "try",
        prompt: "Tu pantalla carga perfil (100 ms), pedidos (150 ms) y promociones (300 ms), y las tres cargas son independientes. ¿Cuánto tarda aproximadamente si las haces una tras otra? ¿Y con `async` en paralelo?",
        answer: "Una tras otra: unos 550 ms, la suma. En paralelo con `async`: unos 300 ms, lo que tarda la más lenta. La diferencia crece con cada carga independiente que agregas.",
      },
      {
        type: "check",
        question: "Al tocar «Pagar», la app tiene que enviar un evento de analítica que no devuelve nada útil. ¿Qué usarías?",
        options: [
          "`async`, para tener el resultado.",
          "`launch`, porque no necesitas un resultado.",
          "`runBlocking`, para asegurarte de que se envió.",
        ],
        answer: 1,
        explanation: "`launch` es para trabajo que no devuelve un valor. `runBlocking` congelaría la pantalla hasta que el evento salga, justo lo que quieres evitar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Lanzar coroutines es fácil. Lo difícil es qué pasa cuando el usuario cierra la pantalla a mitad de la carga, o cuando una de las tareas falla. En la próxima lección vas a ver la idea que lo ordena todo: la concurrencia estructurada.",
      },
    ],
    keyTakeaways: [
      "Una coroutine puede pausarse mientras espera, sin bloquear el hilo.",
      "`suspend` marca funciones que pueden pausarse; solo se llaman desde coroutines o desde otras `suspend`.",
      "`async` + `await` dentro de un `coroutineScope` hace cargas en paralelo; `launch` es para trabajo sin resultado.",
      "Arranca todas las tareas antes de esperar sus resultados.",
    ],
  },

  // ───────────── 19 ─────────────
  {
    slug: "kotlin-concurrencia-estructurada-y-cancelacion",
    title: "Concurrencia estructurada, dispatchers y cancelación",
    summary: "Liga cada coroutine a un scope, elige Dispatchers.IO o Default, pon límites de tiempo y cancela sin tragarte la CancellationException.",
    skillId: "kotlin",
    level: "avanzado",
    minutes: 9,
    module: "Concurrencia con coroutines",
    objective: "ligar coroutines a un scope, elegir dispatcher, poner límites de tiempo y cancelar sin tragarte la `CancellationException`.",
    blocks: [
      {
        type: "p",
        text: "Un usuario abre la búsqueda, escribe «pizza» y antes de que lleguen los resultados vuelve atrás. Si la búsqueda sigue corriendo, gasta datos y batería, y cuando termina intenta mostrar resultados en una pantalla que ya no existe. Con hilos sueltos, este tipo de error es muy común. Las coroutines lo resuelven con una idea simple.",
      },
      {
        type: "term",
        term: "CoroutineScope",
        definition: "el «dueño» de un grupo de coroutines. Toda coroutine se lanza dentro de un scope, y si el scope se cancela, se cancelan todas las suyas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una excursión escolar. Cada docente es responsable de su grupo de chicos. El autobús no vuelve hasta que estén todos (el padre espera a sus hijos). Si se suspende la excursión, todos los grupos vuelven (cancelar al padre cancela a los hijos). Nadie queda olvidado en el museo.",
      },
      { type: "h2", text: "La regla: toda coroutine tiene un dueño" },
      {
        type: "list",
        items: [
          "Un padre no termina hasta que terminan todas sus coroutines hijas.",
          "Si cancelas al padre, se cancelan todas las hijas.",
          "Si una hija falla, cancela a sus hermanas y el error llega al padre.",
        ],
      },
      {
        type: "p",
        text: "A esto se le llama **concurrencia estructurada**. En Android usas los scopes que ya existen, como `viewModelScope`, que se cancela solo cuando se cierra la pantalla. En Ktor, cada petición HTTP ya corre dentro de un scope ligado a esa petición.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `GlobalScope.launch { }`. Esa coroutine no tiene dueño: nadie la cancela y sus errores se pierden. Si de verdad necesitas trabajo que sobreviva a una pantalla o a una petición, crea un scope propio de la aplicación, con `SupervisorJob()`, y ciérralo al apagar.",
      },
      {
        type: "check",
        question: "En un `coroutineScope` lanzas tres `async` para cargar datos y uno falla con una excepción. ¿Qué pasa con los otros dos?",
        options: [
          "Siguen y terminan normalmente, y solo se pierde el resultado del que falló.",
          "Se cancelan, y el error llega a quien llamó a `coroutineScope`.",
          "Se reinician automáticamente, junto con el que falló, hasta tres veces.",
        ],
        answer: 1,
        explanation: "Si una hija falla, el scope cancela a sus hermanas y propaga el error. Así no quedan tareas corriendo para una pantalla que de todas formas va a mostrar un error. Si quieres que las demás sigan, existe `supervisorScope`.",
      },
      { type: "h2", text: "Dispatchers: en qué hilos corre cada cosa" },
      {
        type: "term",
        term: "Dispatcher",
        definition: "decide en qué hilos se ejecuta una coroutine. Cambiarlo es como mandar una tarea al equipo adecuado: cálculos a un lado, esperas de disco o red a otro.",
      },
      {
        type: "compare",
        caption: "Los dispatchers más usados",
        columns: ["Dispatcher", "Para qué"],
        rows: [
          { label: "Cálculo intenso", values: ["`Dispatchers.Default`", "Ordenar, procesar imágenes, parsear un JSON grande"] },
          { label: "Esperas que bloquean", values: ["`Dispatchers.IO`", "Archivos, drivers de base de datos que bloquean (como JDBC)"] },
          { label: "Interfaz de Android", values: ["`Dispatchers.Main`", "Actualizar la pantalla"] },
        ],
      },
      {
        type: "code",
        lang: "kotlin",
        code: `suspend fun buscar(consulta: String): List<String> =
    withTimeoutOrNull(2_000) {                        // máximo 2 segundos
        withContext(Dispatchers.IO) { repositorio.buscarBloqueante(consulta) }
    } ?: emptyList()                                  // si se pasó del tiempo`,
        caption: "`withContext` cambia de dispatcher solo para ese bloque y vuelve al terminar.",
      },
      { type: "h2", text: "La cancelación es cooperativa" },
      {
        type: "p",
        text: "Cancelar no mata la coroutine de golpe: le avisa. Las funciones de la librería, como `delay` o `withContext`, revisan ese aviso y lanzan una `CancellationException` para cortar. Si escribes un bucle de cálculo largo, llama a `ensureActive()` de vez en cuando para que también se entere.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `suspend fun enviar(pedido: Pedido) {
    try {
        api.enviar(pedido)
    } catch (e: CancellationException) {
        throw e                           // nunca la tragues: deja que la cancelación siga
    } catch (e: IOException) {
        log.warn("No se pudo enviar \${pedido.id}", e)
    }
}`,
      },
      {
        type: "try",
        prompt: "Un compañero escribió `try { cargar() } catch (e: Exception) { mostrarError() }` dentro de una coroutine del `viewModelScope`. El usuario cierra la pantalla durante la carga. ¿Qué pasa y cómo lo arreglas?",
        answer: "La cancelación lanza una `CancellationException`, que también es una `Exception`: el `catch` la atrapa, la coroutine no se entera de que la cancelaron y llama a `mostrarError()` en una pantalla cerrada. Arreglo: capturar solo el error que esperas (como `IOException`) o relanzar la `CancellationException` antes del catch general.",
      },
      {
        type: "check",
        question: "Tienes que leer un archivo grande con la API bloqueante de Java dentro de una función `suspend`. ¿Qué haces?",
        options: [
          "Leerlo directamente: `suspend` ya evita bloquear.",
          "Envolver la lectura en `withContext(Dispatchers.IO) { }`.",
          "Usar `GlobalScope.launch` para que la lectura corra aparte sin frenar a nadie.",
        ],
        answer: 1,
        explanation: "`suspend` no convierte mágicamente una llamada bloqueante en no bloqueante. `Dispatchers.IO` tiene hilos preparados para esperar, así no frenas a los que hacen cálculo ni a la interfaz.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora cada coroutine devolvía un resultado y terminaba. Pero hay datos que llegan de a poco: la ubicación del repartidor, lo que el usuario va escribiendo, el estado de la pantalla. Para eso está Flow, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Toda coroutine vive en un scope: si el scope se cancela, se cancelan sus hijas.",
      "Evita `GlobalScope`; usa `viewModelScope`, el scope de la petición o uno propio de la app.",
      "`Dispatchers.IO` para esperas bloqueantes, `Default` para cálculo y `Main` para la interfaz.",
      "La cancelación es cooperativa: nunca te tragues la `CancellationException`.",
    ],
  },

  // ───────────── 20 ─────────────
  {
    slug: "kotlin-flow-y-stateflow",
    title: "Flow y StateFlow: datos que llegan con el tiempo",
    summary: "Crea y transforma un Flow, entiende por qué es frío, y expón el estado de una pantalla con StateFlow para que la interfaz siempre esté al día.",
    skillId: "kotlin",
    level: "avanzado",
    minutes: 9,
    module: "Concurrencia con coroutines",
    objective: "crear y transformar un `Flow`, y exponer estado de pantalla con `StateFlow`.",
    blocks: [
      {
        type: "p",
        text: "En una app de delivery, la ubicación del repartidor cambia cada pocos segundos y el mapa tiene que moverse con ella. Una función `suspend` devuelve un solo valor y termina. Aquí no hay «un» resultado: hay una serie de valores que llegan con el tiempo, y no sabes cuántos.",
      },
      {
        type: "term",
        term: "Flow",
        definition: "una serie de valores que se producen de a uno a lo largo del tiempo, de forma asíncrona. Quien lo consume los va recibiendo a medida que llegan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una función `suspend` es como pedir una pizza: esperas y llega una. Un `Flow` es como una suscripción a un canal de noticias: después de suscribirte, las noticias te llegan una a una mientras sigas conectado.",
      },
      { type: "h2", text: "Crear y consumir un Flow" },
      {
        type: "code",
        lang: "kotlin",
        code: `import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.*
fun ubicaciones(): Flow<Int> = flow {
    for (metros in listOf(900, 600, 250, 0)) {
        emit(metros)               // envía un valor
        delay(1_000)
    }
}

suspend fun seguirPedido() {
    ubicaciones()
        .filter { it < 500 }
        .map { "El repartidor está a $it m" }
        .collect { println(it) }   // recién aquí empieza a correr
}`,
      },
      {
        type: "p",
        text: "`flow { }` define cómo se producen los valores y `emit` envía cada uno. Los operadores `filter` y `map` funcionan como en las colecciones, pero sobre valores que todavía no llegaron. `collect` es la operación final: es una función `suspend` que recibe cada valor.",
      },
      {
        type: "term",
        term: "Flow frío",
        definition: "un flow que no hace nada hasta que alguien llama a `collect`, y que arranca desde cero para cada colector, como una película a pedido que empieza cuando le das play.",
      },
      {
        type: "check",
        question: "Defines `val f = ubicaciones()` pero nunca llamas a `collect`. ¿Cuántas veces se ejecuta el bloque `flow { }`?",
        options: [
          "Una vez, al crear `f`, y después los valores quedan guardados para quien los pida.",
          "Ninguna: un flow frío no corre hasta que alguien lo colecta.",
          "Cuatro veces, una por cada valor que emite el bloque.",
        ],
        answer: 1,
        explanation: "Crear el flow solo describe qué hacer. El código del bloque corre recién con `collect`, y corre de nuevo, desde el principio, por cada colector.",
      },
      { type: "h2", text: "StateFlow: el estado actual de una pantalla" },
      {
        type: "p",
        text: "Una pantalla necesita algo distinto: saber siempre **cuál es el estado ahora** (cargando, lista, error) y enterarse cuando cambia. Para eso existe `StateFlow`: un flow que siempre tiene un valor actual y avisa a todos los que lo escuchan cuando cambia. Es el reemplazo moderno de `LiveData` en Android.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `class ProductosViewModel(private val repo: Repositorio) : ViewModel() {
    private val _estado = MutableStateFlow<EstadoPantalla>(EstadoPantalla.Cargando)
    val estado: StateFlow<EstadoPantalla> = _estado.asStateFlow()
    fun cargar() {
        viewModelScope.launch {
            _estado.value = try {
                EstadoPantalla.Lista(repo.productos())
            } catch (e: IOException) {
                EstadoPantalla.Error("Sin conexión")
            }
        }
    }
}`,
        caption: "Mismo patrón que con colecciones: la versión mutable es privada y hacia afuera se expone de solo lectura.",
      },
      {
        type: "compare",
        caption: "Flow frío frente a StateFlow",
        columns: ["`Flow` (con `flow { }`)", "`StateFlow`"],
        rows: [
          { label: "¿Tiene valor actual?", values: ["No", "Sí, siempre (`.value`)"] },
          { label: "¿Corre sin colectores?", values: ["No", "Sí: existe aunque nadie escuche"] },
          { label: "Varios colectores", values: ["Cada uno arranca desde cero", "Todos ven el mismo estado"] },
          { label: "Uso típico", values: ["Una consulta, un stream de datos", "Estado de pantalla"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para convertir un flow frío en un `StateFlow` compartido existe `stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), valorInicial)`. Y para eventos sueltos que varios escuchan, como «mostrar un aviso», existe `SharedFlow`.",
      },
      {
        type: "try",
        prompt: "En un buscador, cada letra que escribe el usuario dispara una búsqueda. Si escribe «pizza» rápido, salen cinco búsquedas y la respuesta de «piz» podría llegar después que la de «pizza». ¿Qué comportamiento querrías del flow de búsquedas?",
        answer: "Esperar a que el usuario deje de escribir un momento antes de buscar (el operador `debounce`) y cancelar la búsqueda anterior cuando llega una nueva (operadores como `mapLatest` o `flatMapLatest`). Así solo importa la última consulta y no se muestran resultados viejos. Algunos de estos operadores piden una anotación de opt-in porque su API puede cambiar.",
      },
      {
        type: "check",
        question: "La pantalla de productos rota y se vuelve a dibujar. ¿Qué ve el usuario si el estado se expone con `StateFlow`?",
        options: [
          "Vuelve a «Cargando» y se repite la carga, porque la pantalla nueva empieza un flujo desde cero.",
          "El último estado, por ejemplo la lista ya cargada, porque `StateFlow` guarda el valor actual.",
          "Una pantalla vacía hasta que llegue un nuevo valor, porque `StateFlow` solo avisa de los cambios.",
        ],
        answer: 1,
        explanation: "El `ViewModel` sobrevive a la rotación y su `StateFlow` conserva el valor actual. La pantalla nueva empieza a colectar y recibe al instante la lista que ya estaba cargada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribes código concurrente como en un equipo real. Empieza el último módulo: llevarlo a producción. Lo primero es poder cambiar el código sin miedo, y para eso necesitas tests, incluidos tests de coroutines que no esperen segundos reales.",
      },
    ],
    keyTakeaways: [
      "Un `Flow` es una serie de valores asíncronos; `emit` los produce y `collect` los consume.",
      "Un flow creado con `flow { }` es frío: no corre hasta que alguien lo colecta.",
      "`StateFlow` siempre tiene un valor actual y es la forma moderna de exponer estado de pantalla.",
      "Expón `StateFlow` de solo lectura y guarda el `MutableStateFlow` como detalle privado.",
    ],
  },

  // ───────────── 21 ─────────────
  {
    slug: "kotlin-testing-con-kotlin-test-y-mockk",
    title: "Tests con kotlin.test, MockK y runTest",
    summary: "Escribe tests legibles con kotlin.test, reemplaza dependencias con fakes o MockK, prueba coroutines con tiempo virtual y rutas de Ktor en memoria.",
    skillId: "kotlin",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests legibles, reemplazar dependencias con fakes o MockK y probar coroutines con tiempo virtual.",
    blocks: [
      {
        type: "p",
        text: "Cambias una línea en el cálculo del envío gratis y, sin saberlo, rompes el descuento de los clientes mayoristas. Nadie lo nota hasta que llegan los reclamos. Un test automático lo habría detectado en segundos, antes de que el cambio saliera de tu computadora.",
      },
      {
        type: "term",
        term: "Test automático",
        definition: "un pequeño programa que ejecuta una parte de tu código con datos conocidos y comprueba que el resultado sea el esperado. Se corre con `./gradlew test`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Los tests son como la lista de control de un piloto antes de despegar: cada punto se revisa siempre igual, sin depender de la memoria de nadie. Si algo no está bien, el avión no despega.",
      },
      { type: "h2", text: "Tu primer test con kotlin.test" },
      {
        type: "code",
        lang: "kotlin",
        code: `import kotlin.test.*

class CarritoTest {
    @Test
    fun \`el total suma los precios por cantidad\`() {
        val carrito = Carrito()
        carrito.agregar(Item("A", 1_000), cantidad = 2)
        carrito.agregar(Item("B", 500))
        assertEquals(2_500, carrito.totalCentavos())
    }
    @Test
    fun \`no acepta cantidades negativas\`() {
        assertFailsWith<IllegalArgumentException> { Carrito().agregar(Item("A", 1), cantidad = -1) }
    }
}`,
      },
      {
        type: "p",
        text: "`kotlin.test` trae las anotaciones y comprobaciones: `assertEquals(esperado, real)` y `assertFailsWith`, que pasa si el bloque lanza esa excepción. En la JVM corre sobre JUnit. Los nombres entre comillas invertidas permiten describir el comportamiento en una frase; cuando un test falla, el reporte se lee solo.",
      },
      {
        type: "check",
        question: "Un test dice `assertEquals(2_500, carrito.totalCentavos())` y falla mostrando «expected 2500 but was 3000». ¿Qué significa?",
        options: [
          "El test está mal escrito, porque los números con guion bajo no se comparan bien, y hay que borrarlo.",
          "El código devolvió 3000 cuando se esperaba 2500: el error está en el código o en lo que espera el test.",
          "Gradle no encontró la clase `Carrito` y el test usó un valor por defecto en su lugar.",
        ],
        answer: 1,
        explanation: "Un test que falla te da una pista concreta. Primero revisa si la regla de negocio cambió; si no, el bug está en el código. Borrar el test solo esconde el problema.",
      },
      { type: "h2", text: "Reemplazar dependencias: fakes y MockK" },
      {
        type: "p",
        text: "Para probar un servicio de pagos no quieres cobrarle a una tarjeta real. Si el servicio depende de una interfaz `Pasarela`, en el test le pasas una versión de mentira. Puede ser un **fake** escrito a mano o un **mock** creado con **MockK**, una librería pensada para Kotlin que entiende clases finales y funciones `suspend`.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `class ServicioPagosTest {
    @Test
    fun \`informa rechazo de la pasarela\`() = runTest {
        val pasarela = mockk<Pasarela>()
        coEvery { pasarela.cobrar("ana", 900) } returns false   // "co" = para suspend

        val resultado = ServicioPagos(pasarela).pagar("ana", 900)

        assertEquals("rechazado", resultado)
        coVerify(exactly = 1) { pasarela.cobrar("ana", 900) }
    }
}`,
      },
      {
        type: "term",
        term: "Tiempo virtual",
        definition: "un reloj de mentira que usa `runTest`: un `delay(10_000)` se salta al instante, así puedes probar esperas y límites de tiempo sin que el test tarde.",
      },
      {
        type: "compare",
        caption: "¿Fake o mock?",
        columns: ["Fake escrito a mano", "Mock con MockK"],
        rows: [
          { label: "Qué es", values: ["Una implementación simple, como un repositorio en memoria", "Un objeto al que le dices qué responder"] },
          { label: "Conviene para", values: ["Colaboradores con lógica que usas en muchos tests", "Verificar una interacción: «se llamó una vez»"] },
          { label: "Riesgo", values: ["Mantenerlo al día con la interfaz", "Tests atados a detalles internos"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para probar rutas HTTP de **Ktor** (el framework web de JetBrains), `testApplication { }` levanta tu aplicación en memoria, sin abrir puertos, y te da un `client` para hacer peticiones reales. Para la base de datos, Testcontainers levanta una real en Docker.",
      },
      {
        type: "try",
        prompt: "Tu clase `Buscador` usa `Dispatchers.IO` escrito directamente dentro del código. En el test, los resultados llegan de forma impredecible. ¿Qué cambio de diseño lo arregla?",
        answer: "Recibir el dispatcher por el constructor: `class Buscador(private val io: CoroutineDispatcher = Dispatchers.IO)`. En el test le pasas un `StandardTestDispatcher` ligado a `runTest`, y todo corre con tiempo virtual y en un orden predecible. Lo mismo vale para el reloj y los generadores de ids.",
      },
      {
        type: "check",
        question: "Heredas un proyecto sin tests y tienes una tarde. ¿Por dónde empiezas?",
        options: [
          "Por tests de la interfaz gráfica de todas las pantallas.",
          "Por la lógica de negocio pura: precios, validaciones y descuentos.",
          "Por buscar 100 % de cobertura en un archivo cualquiera, para tener una métrica clara.",
        ],
        answer: 1,
        explanation: "La lógica de negocio es barata de probar y es donde un error cuesta más dinero. Los tests de interfaz son los más lentos y frágiles: déjalos para los flujos principales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests te dicen que el código hace lo que esperas. Falta asegurarte de que nadie pueda hacerle hacer lo que no esperas. En la próxima lección vas a ver la seguridad de un servicio Kotlin y de una app Android.",
      },
    ],
    keyTakeaways: [
      "`kotlin.test` con nombres entre comillas invertidas da tests que se leen como frases.",
      "Depende de interfaces para poder reemplazar colaboradores por fakes o mocks.",
      "MockK entiende clases finales y `suspend` (`coEvery`, `coVerify`).",
      "`runTest` usa tiempo virtual; inyecta dispatchers y reloj para tests predecibles.",
    ],
  },

  // ───────────── 22 ─────────────
  {
    slug: "kotlin-seguridad",
    title: "Seguridad en Kotlin: Ktor y Android",
    summary: "Valida entradas con value classes, evita la inyección SQL, no filtres errores internos, guarda secretos fuera del código y protege tu app Android.",
    skillId: "kotlin",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "validar entradas con tipos seguros, evitar inyecciones, manejar secretos y reconocer los riesgos propios de Android.",
    blocks: [
      {
        type: "p",
        text: "Kotlin elimina por diseño algunos errores, como los `null` inesperados. Pero un servicio de turnos médicos escrito en Kotlin puede filtrar los datos de todos sus pacientes igual que uno escrito en cualquier otro lenguaje. La seguridad depende de cómo tratas lo que entra a tu sistema y lo que guardas en él.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la recepción de un edificio de oficinas. Todo el que entra muestra su documento una vez, en la puerta. Adentro, nadie vuelve a preguntar. Si la recepción no revisa bien, la seguridad de todo el edificio se cae. En tu servicio, la recepción es el punto donde llegan los datos de afuera.",
      },
      { type: "h2", text: "Validar en la frontera con value classes" },
      {
        type: "term",
        term: "Value class",
        definition: "una clase que envuelve un único valor, como un `String`, para darle significado y reglas propias. En la mayoría de los casos el compilador la representa como el valor de adentro, sin costo extra.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `@JvmInline
value class Email private constructor(val valor: String) {
    companion object {
        fun crear(texto: String): Email? {
            val limpio = texto.trim().lowercase()
            val valido = limpio.length <= 254 && limpio.count { it == '@' } == 1 &&
                limpio.substringAfter('@').contains('.')
            return if (valido) Email(limpio) else null
        }
    }
}

data class Registro(val email: Email, val nombre: String)`,
      },
      {
        type: "p",
        text: "La única forma de crear un `Email` es `Email.crear`, que valida. Si tienes un `Email` en la mano, ya sabes que es válido: el resto del código no necesita volver a revisar. Además, el compilador no te deja pasar un `String` cualquiera donde se espera un `Email`.",
      },
      {
        type: "check",
        question: "Tu función `enviarFactura(email: Email, clienteId: Long)` recibe por error el nombre del cliente en lugar del email. ¿Qué pasa?",
        options: [
          "Se envía la factura a una dirección inválida.",
          "No compila: un `String` no es un `Email`.",
          "Falla al ejecutar con un error de formato.",
        ],
        answer: 1,
        explanation: "Ese es el poder de los tipos propios: con `email: String`, cualquier texto pasaría. Con `Email`, el compilador separa «un texto cualquiera» de «un email ya validado».",
      },
      { type: "h2", text: "Inyecciones: nunca interpoles datos del usuario" },
      {
        type: "term",
        term: "Inyección SQL",
        definition: "un ataque en el que alguien escribe código SQL dentro de un dato (por ejemplo, en un buscador) y tu servicio lo ejecuta contra la base de datos como si fuera parte de la consulta.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `// MAL: la plantilla mete el texto del usuario dentro del SQL
// conn.createStatement().executeQuery("SELECT * FROM turnos WHERE dni = '$dni'")

// BIEN: consulta con parámetros; el dato viaja aparte y nunca se ejecuta
fun turnosDe(conn: java.sql.Connection, dni: String): List<String> =
    conn.prepareStatement("SELECT fecha FROM turnos WHERE dni = ?").use { st ->
        st.setString(1, dni)
        st.executeQuery().use { rs ->
            buildList { while (rs.next()) add(rs.getString("fecha")) }
        }
    }`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las plantillas de texto de Kotlin son tan cómodas que es fácil usarlas para armar SQL, comandos de terminal o HTML. Nunca metas datos del usuario así: usa parámetros (JDBC, Exposed, jOOQ), listas de argumentos para comandos y el escapado del motor de plantillas.",
      },
      { type: "h2", text: "Errores, secretos y Android" },
      {
        type: "compare",
        caption: "Lo que conviene hacer en cada caso",
        columns: ["Riesgo", "Qué hacer"],
        rows: [
          { label: "Errores en la respuesta", values: ["Mostrar el detalle interno de un error al cliente", "En Ktor, `StatusPages`: 400 con mensaje claro para datos inválidos, 500 genérico para lo inesperado"] },
          { label: "Leer JSON", values: ["Deserializar clases arbitrarias", "kotlinx.serialization: solo crea clases marcadas con `@Serializable`"] },
          { label: "Secretos del servidor", values: ["Claves en el código o en el repositorio", "Variables de entorno o un gestor de secretos"] },
          { label: "App Android", values: ["Creer que una clave dentro de la app está oculta", "Todo lo que va en el APK se puede extraer: los secretos viven en tu backend"] },
        ],
      },
      {
        type: "list",
        items: [
          "Marca `android:exported=\"false\"` en los componentes que otras apps no deben abrir, y valida los datos que lleguen por intents.",
          "Guarda tokens con el **Android Keystore**, no en texto plano.",
          "Mantén las dependencias al día con Dependabot o Renovate: muchas vulnerabilidades vienen de librerías viejas.",
        ],
      },
      {
        type: "try",
        prompt: "Tu app Android llama directamente a una API de pagos y la clave secreta está en `BuildConfig`. Un compañero dice que «está segura porque el código se ofusca». ¿Qué le responderías y cómo lo cambiarías?",
        answer: "Ofuscar dificulta leer el código, pero la clave sigue dentro del APK y se puede extraer con herramientas gratuitas. Lo correcto es que la app llame a tu backend con la sesión del usuario, y que el backend, que guarda la clave en una variable de entorno o un gestor de secretos, hable con la API de pagos.",
      },
      {
        type: "check",
        question: "Un endpoint de Ktor falla con una excepción inesperada. ¿Qué debería recibir el cliente?",
        options: [
          "El mensaje completo de la excepción y el stack trace, para que pueda reportarlo.",
          "Un 500 con un mensaje genérico, mientras el detalle queda en los logs del servidor.",
          "Un 200 vacío, para no asustar al usuario.",
        ],
        answer: 1,
        explanation: "El detalle interno (rutas, consultas, versiones) ayuda a un atacante. El cliente recibe un mensaje genérico y el equipo ve el detalle completo en los logs. Un 200 escondería el error.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código es correcto y seguro. ¿Es rápido? En la próxima lección vas a ver dónde se esconden los costos en Kotlin, cuándo una secuencia gana a una lista y por qué hay que medir antes de optimizar.",
      },
    ],
    keyTakeaways: [
      "Valida en la frontera y trabaja adentro con tipos propios, como una `value class` `Email`.",
      "Nunca interpoles datos del usuario en SQL o comandos: usa consultas con parámetros.",
      "Responde errores inesperados con un 500 genérico y deja el detalle en los logs.",
      "Los secretos viven fuera del código; en Android, nada dentro del APK es secreto.",
    ],
  },

  // ───────────── 23 ─────────────
  {
    slug: "kotlin-rendimiento-y-secuencias",
    title: "Rendimiento: secuencias, boxing y medir",
    summary: "Decide cuándo usar Sequence en lugar de List, evita el boxing con IntArray y LongArray, elige bien la estructura y mide con JMH antes de optimizar.",
    skillId: "kotlin",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "decidir cuándo usar `Sequence`, evitar el boxing en código intensivo y medir con JMH antes de optimizar.",
    blocks: [
      {
        type: "p",
        text: "Un reporte nocturno procesa los movimientos de millones de clientes y tarda tanto que todavía corre cuando llega la gente a la oficina. Alguien propone reescribirlo entero «porque Kotlin es lento». Kotlin compila al mismo bytecode que Java y suele rendir igual. El problema casi siempre está en cómo se usan las colecciones y las estructuras de datos.",
      },
      { type: "h2", text: "Listas ansiosas y secuencias perezosas" },
      {
        type: "p",
        text: "Cada operación sobre una `List`, como `map` o `filter`, crea una lista nueva completa antes de pasar a la siguiente. Con cuatro pasos sobre un millón de elementos, son varias listas enormes que se crean y se tiran. Una `Sequence` procesa los elementos **de a uno** a través de toda la cadena.",
      },
      {
        type: "term",
        term: "Evaluación perezosa",
        definition: "hacer el trabajo recién cuando se necesita el resultado, y solo el necesario. Una secuencia no calcula nada hasta que una operación final, como `toList()` o `first()`, lo pide.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una lista es una cocina que pela todas las papas, después corta todas y después fríe todas. Una secuencia toma una papa, la pela, la corta y la fríe, y recién entonces toma la siguiente. Si solo necesitas tres porciones, la secuencia para después de tres papas.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `val primerosTres = (1..1_000_000).asSequence()
    .map { it.toLong() * it }
    .filter { it % 2 == 0L }
    .take(3)
    .toList()          // [4, 16, 36]: procesó solo 6 números, no un millón

val lineas = generateSequence(::readlnOrNull)    // fuente sin final conocido`,
      },
      {
        type: "check",
        question: "Tienes una lista de 20 productos y haces un `filter` seguido de un `map`. ¿Conviene pasar a secuencia?",
        options: [
          "Sí, las secuencias siempre son más rápidas, porque procesan cada elemento una sola vez.",
          "No hace falta: con pocos elementos la lista es más simple y suele ser igual de rápida.",
          "Sí, porque las listas no permiten encadenar operaciones sin copiar todo a un `Array`.",
        ],
        answer: 1,
        explanation: "Las secuencias tienen su propio costo por elemento. Ganan con datos grandes, cadenas largas, cortes tempranos (`first`, `take`) o fuentes infinitas. Para 20 productos, la lista está bien.",
      },
      { type: "h2", text: "Boxing: cuando un número se vuelve objeto" },
      {
        type: "term",
        term: "Boxing",
        definition: "envolver un número simple (como un `Int`) dentro de un objeto para poder guardarlo en lugares que solo aceptan objetos, como una `List<Int>` o un `Int?`. Cada envoltorio ocupa memoria extra.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `// List<Long> guarda cada número envuelto en un objeto
val distanciasLista = MutableList(1_000_000) { Long.MAX_VALUE }

// LongArray guarda números simples, uno al lado del otro
val distancias = LongArray(1_000_000) { Long.MAX_VALUE }
distancias[0] = 0L`,
      },
      {
        type: "p",
        text: "En código normal, esto no importa. En un bucle que corre millones de veces, como un algoritmo de rutas, `IntArray` y `LongArray` evitan millones de objetos y alivian al recolector de basura. Lo mismo con tipos anulables en contadores: un `Int?` también se envuelve.",
      },
      {
        type: "compare",
        caption: "Elegir la estructura correcta pesa más que cualquier truco",
        columns: ["Necesitas…", "Usa"],
        rows: [
          { label: "Saber si algo ya apareció", values: ["Buscar en una lista una y otra vez", "Un `Set`: responde sin recorrer todo"] },
          { label: "Buscar por id muchas veces", values: ["`find` dentro de un bucle", "Un `Map` armado una vez con `associateBy`"] },
          { label: "Sacar siempre el menor", values: ["Ordenar la lista en cada paso", "Una `PriorityQueue` de Java"] },
          { label: "Muchos números en un bucle", values: ["`List<Long>`", "`LongArray`"] },
        ],
      },
      { type: "h2", text: "Mide, no adivines" },
      {
        type: "p",
        text: "La JVM optimiza el código mientras corre, así que medir con dos llamadas a `System.nanoTime()` suele engañar: mides el «calentamiento», no el rendimiento real. Para comparar dos versiones de una función se usa **JMH** (con el plugin `kotlinx-benchmark`), y para encontrar el cuello de botella de una app, un profiler como JFR o el de IntelliJ.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: optimizar la sintaxis (cambiar un `map` por un `for`) cuando el reporte pasa el 90 % del tiempo esperando la base de datos. Mide primero: los cuellos de botella reales suelen estar en consultas, red o algoritmos, no en las lambdas.",
      },
      {
        type: "try",
        prompt: "En el ejercicio de la ruta más corta entre almacenes tienes que sacar una y otra vez el almacén con menor distancia acumulada. ¿Qué estructuras de esta lección usarías para las distancias y para la cola de pendientes?",
        answer: "Un `LongArray` para las distancias (empiezan en `Long.MAX_VALUE` y son muchos números en un bucle caliente) y una `PriorityQueue` de Java con un comparador por distancia para sacar siempre el menor sin reordenar. Así funciona el algoritmo de Dijkstra.",
      },
      {
        type: "check",
        question: "Un servicio tarda en responder y sospechas de una función que usa varias operaciones de colecciones. ¿Cuál es el primer paso?",
        options: [
          "Reescribir todas las lambdas como bucles `for`, que siempre son más rápidos.",
          "Medir con un profiler para ver dónde se va el tiempo realmente.",
          "Pasar todas las listas a secuencias, que evitan copias intermedias.",
        ],
        answer: 1,
        explanation: "Sin medir, puedes pasar días optimizando algo que no era el problema. El profiler te muestra dónde se va el tiempo y ahí atacas, con un benchmark antes y después para confirmar la mejora.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes resolver el ejercicio de la ruta más corta. Queda el último paso: sacar tu servicio de tu computadora y ponerlo a funcionar en un servidor, con todo lo que eso implica. Es la última lección de la ruta.",
      },
    ],
    keyTakeaways: [
      "Las operaciones sobre listas crean listas intermedias; las secuencias procesan de a un elemento.",
      "Usa `asSequence()` con datos grandes, cortes tempranos o fuentes infinitas, no por costumbre.",
      "`IntArray` y `LongArray` evitan el boxing en bucles intensivos.",
      "Elige bien la estructura y mide con JMH o un profiler antes de optimizar.",
    ],
    practice: ["kotlin-ruta-mas-corta-dijkstra"],
  },

  // ───────────── 24 ─────────────
  {
    slug: "kotlin-despliegue-y-errores-comunes",
    title: "Del código a producción",
    summary: "Empaqueta un servicio Ktor en un jar y un contenedor, configúralo con variables de entorno, agrega health checks y logs, y evita los errores más comunes.",
    skillId: "kotlin",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "empaquetar un servicio Ktor en un contenedor, configurarlo para producción y reconocer los errores más comunes de un equipo Kotlin.",
    blocks: [
      {
        type: "p",
        text: "Tu servicio de turnos funciona perfecto con `./gradlew run`. Ahora tiene que correr en un servidor de la nube, reiniciarse solo si se cae, leer la contraseña de la base de datos sin que esté en el código y avisar si algo anda mal. Entre «funciona en mi compu» y «funciona en producción» hay varios pasos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Llevar un servicio a producción es como abrir un local después de cocinar en casa. La receta es la misma, pero ahora necesitas una cocina armada igual en cualquier lugar (el contenedor), un cartel que diga «abierto» (el health check) y un cuaderno donde anotar lo que pasa (los logs).",
      },
      { type: "h2", text: "Del proyecto a un solo archivo" },
      {
        type: "term",
        term: "Fat jar",
        definition: "un único archivo `.jar` que contiene tu código y todas sus librerías. Para ejecutarlo solo necesitas Java: `java -jar servicio-all.jar`.",
      },
      {
        type: "code",
        lang: "kotlin",
        code: `fun main() {
    val puerto = System.getenv("PORT")?.toIntOrNull() ?: 8080
    embeddedServer(Netty, port = puerto, module = Application::module)
        .start(wait = true)
}

fun Application.module() {
    routing {
        get("/health") { call.respondText("ok") }
        // ... tus rutas
    }
}`,
        caption: "El puerto sale de una variable de entorno, con un valor por defecto para desarrollo.",
      },
      {
        type: "p",
        text: "Con el plugin de Gradle de Ktor, `./gradlew buildFatJar` genera el fat jar. Fíjate que la configuración no está escrita en el código: sale de **variables de entorno**. Así el mismo jar corre en tu máquina, en pruebas y en producción, cada uno con sus valores y sus secretos.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "un paquete con tu aplicación y todo lo que necesita para correr (Java, archivos, configuración), que se ejecuta igual en cualquier servidor. Docker es la herramienta más usada para crearlos.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM eclipse-temurin:21-jre
WORKDIR /app
COPY build/libs/turnos-all.jar app.jar
USER 1000
EXPOSE 8080
CMD ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]`,
      },
      {
        type: "p",
        text: "La imagen base trae solo lo necesario para ejecutar Java. `USER 1000` evita correr como administrador. `-XX:MaxRAMPercentage=75` le dice a la JVM que use como máximo el 75 % de la memoria del contenedor y deje lugar para lo demás.",
      },
      {
        type: "check",
        question: "Tu servicio necesita la contraseña de la base de datos. ¿Dónde debería estar?",
        options: [
          "En `application.conf`, dentro del repositorio, para que todo el equipo use la misma configuración.",
          "En una variable de entorno o un gestor de secretos que la plataforma inyecta al arrancar.",
          "Escrita en el Dockerfile como `ENV`, para que viaje con la imagen a cada servidor.",
        ],
        answer: 1,
        explanation: "Todo lo que está en el repositorio o en la imagen lo puede ver cualquiera con acceso a ellos, y queda en el historial. La plataforma de despliegue entrega el secreto al arrancar, sin que forme parte del código.",
      },
      { type: "h2", text: "Saber qué pasa en producción" },
      {
        type: "diagram",
        caption: "Lo que necesita un servicio para que la plataforma y el equipo sepan cómo está.",
        layout: "nested",
        root: {
          label: "Servicio en producción",
          children: [
            { label: "Health check", sub: "/health responde si está vivo", highlight: true },
            { label: "Logs estructurados", sub: "JSON con id de petición" },
            { label: "Métricas", sub: "Micrometer: tiempos y errores" },
            { label: "Apagado ordenado", sub: "termina lo que está atendiendo" },
          ],
        },
      },
      {
        type: "p",
        text: "La plataforma consulta el **health check** para saber si debe mandar tráfico o reiniciar el servicio. Los logs en formato JSON, con un id por petición (los plugins `CallId` y `CallLogging` de Ktor), permiten seguir un pedido de punta a punta. Y al apagar, el servidor debe terminar las peticiones en curso antes de cerrarse.",
      },
      { type: "h2", text: "Los errores más comunes de un equipo Kotlin" },
      {
        type: "list",
        items: [
          "`!!` y `lateinit` usados para «hacer que compile»: vuelven los cierres por `null`.",
          "`runBlocking` dentro de un servidor o de la interfaz: congela hilos que atienden a otros.",
          "`GlobalScope` y `catch (e: Exception)` que se tragan la cancelación.",
          "Tipos de plataforma de Java sin declarar como `T?` en la frontera.",
          "Llamadas bloqueantes (JDBC, archivos) fuera de `Dispatchers.IO`.",
        ],
      },
      {
        type: "try",
        prompt: "Revisas un pull request con `val usuario = repo.buscar(id)!!` dentro de una ruta de Ktor, y `runBlocking { enviarCorreo(usuario) }` en la línea siguiente. ¿Qué dos comentarios dejarías?",
        answer: "Primero: si el usuario no existe, `!!` lanza una excepción y el cliente recibe un 500; mejor `?: return@get call.respond(HttpStatusCode.NotFound)`. Segundo: la ruta ya corre en una coroutine, así que `runBlocking` bloquea un hilo del servidor sin necesidad; basta llamar a `enviarCorreo(usuario)` si es `suspend`, o lanzarlo en un scope de la aplicación si no debe demorar la respuesta.",
      },
      {
        type: "check",
        question: "Después de desplegar, el contenedor se reinicia cada pocos minutos y los logs dicen que se quedó sin memoria. ¿Qué revisas primero?",
        options: [
          "Que la JVM tenga un límite de memoria acorde al contenedor, con `MaxRAMPercentage`.",
          "Cambiar Netty por otro servidor web que consuma menos memoria en cada petición.",
          "Reescribir el servicio en otro lenguaje sin recolector de basura, como Rust o C++.",
        ],
        answer: 0,
        explanation: "Si la JVM intenta usar más memoria de la que tiene el contenedor, la plataforma lo mata. Ajustar el límite es lo primero; si sigue pasando, un profiler de memoria te dirá si hay una fuga.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta. Ya puedes escribir, testear, proteger y desplegar código Kotlin como en un equipo real. Para seguir, elige un camino: la ruta de Spring Boot para backend, o un proyecto propio con Ktor o Android donde aplicar todo junto.",
      },
    ],
    keyTakeaways: [
      "Un fat jar empaqueta tu código y sus librerías; un contenedor lo hace correr igual en cualquier lado.",
      "La configuración y los secretos llegan por variables de entorno, no por el código.",
      "Health check, logs estructurados, métricas y apagado ordenado son la base de un servicio en producción.",
      "Los errores típicos: `!!`, `runBlocking` en el servidor, `GlobalScope` y llamadas bloqueantes fuera de `Dispatchers.IO`.",
    ],
  },
];

export default lessons;
