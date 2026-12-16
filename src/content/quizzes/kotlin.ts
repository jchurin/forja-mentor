import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  // ── Nivel 1 ──
  {
    id: "kotlin-01",
    skillId: "kotlin",
    difficulty: 1,
    prompt: "¿Cuál es la diferencia entre `val` y `var` en Kotlin?",
    options: [
      "`val` es para números y `var` para cualquier tipo",
      "`val` es una referencia de solo lectura y `var` puede reasignarse",
      "`val` hace el objeto inmutable y `var` lo hace mutable",
      "No hay diferencia; son sinónimos",
    ],
    answer: 1,
    explanation:
      "`val` impide reasignar la referencia, pero el objeto al que apunta puede ser mutable (por ejemplo, una `MutableList`).",
  },
  {
    id: "kotlin-02",
    skillId: "kotlin",
    difficulty: 1,
    prompt: "¿Qué tipo debe tener una variable que puede contener `null` un texto?",
    options: ["`String`", "`Optional<String>`", "`String!`", "`String?`"],
    answer: 3,
    explanation:
      "En Kotlin los tipos anulables se marcan con `?`. `String!` es la notación del IDE para tipos de plataforma de Java, no algo que puedas declarar.",
  },
  {
    id: "kotlin-03",
    skillId: "kotlin",
    difficulty: 1,
    prompt: "¿Qué imprime `val nombre: String? = null; println(nombre ?: \"anónimo\")`?",
    options: ["anónimo", "null", "Lanza NullPointerException", "No compila"],
    answer: 0,
    explanation: "El operador Elvis `?:` devuelve el lado derecho cuando el izquierdo es `null`.",
  },
  {
    id: "kotlin-04",
    skillId: "kotlin",
    difficulty: 1,
    prompt: "¿Qué genera automáticamente una `data class`?",
    options: [
      "Solo un constructor vacío",
      "Getters y setters para todos los campos privados",
      "`equals`, `hashCode`, `toString`, `copy` y `componentN` a partir del constructor primario",
      "Una tabla de base de datos",
    ],
    answer: 2,
    explanation:
      "Las data classes generan esos miembros con las propiedades del constructor primario; las declaradas en el cuerpo no participan.",
  },
  {
    id: "kotlin-05",
    skillId: "kotlin",
    difficulty: 1,
    prompt: "¿Por qué Kotlin no tiene operador ternario `cond ? a : b`?",
    options: [
      "Porque se considera un antipatrón",
      "Porque `if` es una expresión que devuelve valor",
      "Porque se reemplaza por `?:`",
      "Sí lo tiene desde Kotlin 2.0",
    ],
    answer: 1,
    explanation: "Como `if` devuelve un valor, `val x = if (c) a else b` cumple la misma función.",
  },
  {
    id: "kotlin-06",
    skillId: "kotlin",
    difficulty: 1,
    prompt: "¿Qué imprime `for (i in 0 until 3) print(i)`?",
    options: ["0123", "123", "012", "0 1 2 3"],
    answer: 2,
    explanation: "`until` crea un rango semiabierto que excluye el límite superior.",
  },
  {
    id: "kotlin-07",
    skillId: "kotlin",
    difficulty: 1,
    prompt: "¿Qué archivo usa la configuración de Gradle con el Kotlin DSL?",
    options: ["`build.gradle`", "`pom.xml`", "`settings.gradle`", "`build.gradle.kts`"],
    answer: 3,
    explanation: "La extensión `.kts` indica un script en Kotlin; `build.gradle` sin extensión extra usa Groovy.",
  },

  // ── Nivel 2 ──
  {
    id: "kotlin-08",
    skillId: "kotlin",
    difficulty: 2,
    prompt: "¿Qué scope function devuelve el propio objeto y expone el objeto como `this`?",
    options: ["`apply`", "`let`", "`also`", "`run`"],
    answer: 0,
    explanation:
      "`apply` usa `this` y devuelve el objeto, ideal para configurar instancias. `also` también devuelve el objeto, pero lo expone como `it`.",
  },
  {
    id: "kotlin-09",
    skillId: "kotlin",
    difficulty: 2,
    prompt: "Tienes `sealed interface Estado` con tres implementaciones. ¿Qué ventaja da un `when (estado)` sin rama `else`?",
    options: [
      "Se ejecuta más rápido porque usa una tabla hash",
      "El compilador avisa si agregas un nuevo caso y olvidas manejarlo",
      "Permite que otros módulos añadan subclases",
      "Ninguna; `else` es obligatorio en `when`",
    ],
    answer: 1,
    explanation:
      "Con jerarquías sealed el compilador conoce todos los casos y exige exhaustividad en `when` usado como expresión.",
  },
  {
    id: "kotlin-10",
    skillId: "kotlin",
    difficulty: 2,
    prompt: "¿Cómo se resuelve la llamada a una función de extensión?",
    options: [
      "Dinámicamente, según el tipo real del objeto en tiempo de ejecución",
      "Por reflexión la primera vez que se llama",
      "Estáticamente, según el tipo declarado de la expresión",
      "Siempre gana la extensión sobre un método miembro con la misma firma",
    ],
    answer: 2,
    explanation:
      "Las extensiones son funciones estáticas con el receptor como parámetro; se eligen por el tipo estático y el miembro siempre gana.",
  },
  {
    id: "kotlin-11",
    skillId: "kotlin",
    difficulty: 2,
    prompt: "¿Qué imprime este código?\n\n`val r = (1..10).asSequence().map { it * 2 }.filter { it > 5 }.first()`\n`println(r)`",
    options: ["2", "12", "6", "20"],
    answer: 2,
    explanation:
      "Los dobles son 2, 4, 6…; el primero mayor que 5 es 6. Al ser una secuencia, solo se procesan los tres primeros elementos.",
  },
  {
    id: "kotlin-12",
    skillId: "kotlin",
    difficulty: 2,
    prompt: "¿Qué anotación necesitas para que Java vea sobrecargas de un constructor Kotlin con parámetros por defecto?",
    options: ["`@JvmStatic`", "`@JvmField`", "`@JvmName`", "`@JvmOverloads`"],
    answer: 3,
    explanation: "Java no entiende los valores por defecto; `@JvmOverloads` genera una sobrecarga por cada parámetro opcional.",
  },
  {
    id: "kotlin-13",
    skillId: "kotlin",
    difficulty: 2,
    prompt: "¿Qué devuelve `listOf(\"a\", \"bb\", \"cc\").groupBy { it.length }`?",
    options: [
      "`{1=[a], 2=[bb, cc]}`",
      "`{a=1, bb=2, cc=2}`",
      "`[[a], [bb, cc]]`",
      "`{1=1, 2=2}`",
    ],
    answer: 0,
    explanation: "`groupBy` crea un mapa de clave calculada a lista de elementos, conservando el orden de aparición.",
  },
  {
    id: "kotlin-14",
    skillId: "kotlin",
    difficulty: 2,
    prompt: "¿Qué ocurre al leer una propiedad `lateinit var` antes de asignarla?",
    options: [
      "Devuelve `null`",
      "Lanza `UninitializedPropertyAccessException`",
      "Devuelve el valor por defecto del tipo",
      "No compila",
    ],
    answer: 1,
    explanation: "`lateinit` evita el tipo anulable, pero acceder antes de inicializar lanza una excepción que nombra la propiedad.",
  },
  {
    id: "kotlin-15",
    skillId: "kotlin",
    difficulty: 2,
    prompt: "En un servicio, ¿por qué es mala idea usar `GlobalScope.launch` para tareas de una petición?",
    options: [
      "Porque siempre usa el hilo principal",
      "Porque no puede llamar funciones `suspend`",
      "Porque rompe la concurrencia estructurada: nadie la cancela y sus errores se pierden",
      "Porque es más lenta que `runBlocking`",
    ],
    answer: 2,
    explanation:
      "Una coroutine en `GlobalScope` no tiene padre: sobrevive a la petición, no se cancela con ella y no propaga fallos.",
  },

  // ── Nivel 3 ──
  {
    id: "kotlin-16",
    skillId: "kotlin",
    difficulty: 3,
    prompt: "¿Por qué `val animales: List<Animal> = listOf<Gato>()` compila pero `val m: MutableList<Animal> = mutableListOf<Gato>()` no?",
    options: [
      "Porque `List` está declarada como `List<out E>` (covariante) y `MutableList` es invariante",
      "Porque `listOf` hace un cast inseguro en tiempo de ejecución",
      "Porque `MutableList` usa `in E`",
      "Ambas compilan desde Kotlin 2.0",
    ],
    answer: 0,
    explanation:
      "Una lista de solo lectura solo produce elementos, así que es covariante; una mutable también los consume y debe ser invariante.",
  },
  {
    id: "kotlin-17",
    skillId: "kotlin",
    difficulty: 3,
    prompt: "¿Por qué una función con `<reified T>` debe ser `inline`?",
    options: [
      "Porque `reified` solo funciona con tipos primitivos",
      "Porque el cuerpo se copia en el sitio de llamada, donde el tipo concreto es conocido pese al borrado de tipos",
      "Porque las funciones inline se ejecutan en tiempo de compilación",
      "Es una convención de estilo, no un requisito",
    ],
    answer: 1,
    explanation:
      "En la JVM los genéricos se borran; al insertar el código en cada llamada, el compilador sustituye `T` por el tipo real.",
  },
  {
    id: "kotlin-18",
    skillId: "kotlin",
    difficulty: 3,
    prompt: "Dentro de una función `suspend` escribes `try { llamarApi() } catch (e: Exception) { log(e) }`. ¿Cuál es el problema?",
    options: [
      "No hay problema; es la forma recomendada",
      "`Exception` no captura errores de red",
      "Las funciones `suspend` no admiten `try/catch`",
      "Se traga la `CancellationException` y la coroutine sigue como si no la hubieran cancelado",
    ],
    answer: 3,
    explanation:
      "La cancelación se señala con `CancellationException`; si la capturas sin relanzarla, rompes la cancelación cooperativa.",
  },
  {
    id: "kotlin-19",
    skillId: "kotlin",
    difficulty: 3,
    prompt: "Dos llamadas `async` dentro de `coroutineScope` tardan 100 ms y 150 ms. Si llamas `await()` en ambas, ¿cuánto tarda aproximadamente el bloque y qué pasa si la primera falla?",
    options: [
      "250 ms; la segunda sigue ejecutándose",
      "150 ms; si una falla, se cancela la otra y el error se propaga",
      "150 ms; el error se ignora hasta llamar `await()` dos veces",
      "100 ms; `coroutineScope` devuelve el primer resultado",
    ],
    answer: 1,
    explanation:
      "Ambas corren en paralelo, así que el tiempo es el de la más lenta. Por la concurrencia estructurada, el fallo de un hijo cancela a sus hermanos.",
  },
  {
    id: "kotlin-20",
    skillId: "kotlin",
    difficulty: 3,
    prompt: "¿En cuál de estos casos un `Int` se encajona como `java.lang.Integer` en la JVM?",
    options: [
      "`val x: Int = 5` como variable local",
      "Un parámetro `n: Int` de una función normal",
      "Los elementos de un `IntArray`",
      "Los valores de un `Map<String, Int>`",
    ],
    answer: 3,
    explanation:
      "Los argumentos de tipo genérico siempre son objetos en la JVM; `IntArray` y los `Int` no anulables locales son primitivos.",
  },
  {
    id: "kotlin-21",
    skillId: "kotlin",
    difficulty: 3,
    prompt: "¿Qué diferencia hay entre un `flow { }` y un `MutableStateFlow`?",
    options: [
      "El `flow { }` es frío y ejecuta su bloque por cada colector; `StateFlow` es caliente y siempre tiene un valor actual",
      "Ambos son calientes, pero `StateFlow` es más rápido",
      "`flow { }` solo emite un valor; `StateFlow` emite varios",
      "`StateFlow` no puede observarse desde varios colectores",
    ],
    answer: 0,
    explanation:
      "Un flow frío no hace nada hasta que se colecta; `StateFlow` mantiene un estado compartido y emite el último valor a cada nuevo colector.",
  },
  {
    id: "kotlin-22",
    skillId: "kotlin",
    difficulty: 3,
    prompt: "En una app Android guardas una clave de API de un proveedor de pagos en `BuildConfig`. ¿Es seguro?",
    options: [
      "Sí, porque R8 ofusca las constantes",
      "Sí, si el APK se firma con la clave de release",
      "No: cualquier cosa incluida en el APK puede extraerse; la operación debe hacerse en tu backend",
      "Sí, siempre que la clave esté en Base64",
    ],
    answer: 2,
    explanation:
      "El APK está en manos del atacante; ofuscar o codificar no protege secretos. Las llamadas que requieren claves privadas deben pasar por un servidor.",
  },
];

export default questions;
