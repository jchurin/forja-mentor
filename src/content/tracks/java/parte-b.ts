import type { Lesson } from "../../types";

/** Java (formato guiado), lecciones 9–16: tipos sellados, trabajar con datos y proyectos reales. Plan: docs/curriculum/java.md */
const lessons: Lesson[] = [
  {
    slug: "java-sealed-y-pattern-matching",
    title: "Tipos sellados y pattern matching",
    summary: "Modela variantes cerradas con sealed y records, y procésalas con un switch con patrones que el compilador revisa para que no olvides ningún caso.",
    skillId: "java",
    level: "intermedio",
    minutes: 8,
    module: "Pensar en objetos",
    objective: "modelar variantes cerradas con `sealed` y procesarlas con un `switch` exhaustivo con pattern matching.",
    blocks: [
      {
        type: "p",
        text: "Una pasarela de pagos responde de tres formas: aprobado (con un código de autorización), rechazado (con un motivo) o pendiente (con cuántos segundos esperar). Si devuelves `null` cuando se rechaza, o lanzas un error para el pendiente, alguien del equipo se va a olvidar de un caso. Java moderno permite que el compilador te obligue a manejarlos todos.",
      },
      {
        type: "term",
        term: "Tipo sellado",
        definition: "una interfaz o clase marcada `sealed` que declara la lista exacta de tipos que pueden implementarla. Nadie más puede sumarse.",
      },
      {
        type: "term",
        term: "Pattern matching",
        definition: "revisar de qué tipo es un valor y, en el mismo paso, sacar sus datos a variables. Evita las conversiones manuales.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un tipo sellado es como un formulario con casillas fijas: «aprobado», «rechazado», «pendiente». Quien lo procesa sabe que no puede llegar otra opción. Y si un día se agrega una casilla, todos los que procesan el formulario se enteran.",
      },
      { type: "h2", text: "Declarar las variantes" },
      {
        type: "code",
        lang: "java",
        code: `public sealed interface ResultadoPago permits Aprobado, Rechazado, Pendiente {}

public record Aprobado(String autorizacion) implements ResultadoPago {}
public record Rechazado(String motivo, boolean reintentable) implements ResultadoPago {}
public record Pendiente(int segundos) implements ResultadoPago {}`,
      },
      {
        type: "p",
        text: "`permits` enumera las únicas implementaciones posibles. Cada variante es un record con sus propios datos: el aprobado lleva un código; el rechazado, un motivo. Las variantes de un tipo sellado tienen que ser `final`, `sealed` o `non-sealed`; los records ya son `final`, así que encajan sin más.",
      },
      {
        type: "diagram",
        caption: "Un tipo sellado con tres variantes conocidas; cada una lleva datos distintos.",
        layout: "nested",
        root: {
          label: "ResultadoPago",
          sub: "sealed interface",
          children: [
            { label: "Aprobado", sub: "autorizacion" },
            { label: "Rechazado", sub: "motivo, reintentable" },
            { label: "Pendiente", sub: "segundos" },
          ],
        },
      },
      {
        type: "check",
        question: "Un compañero escribe `record Reembolsado(long monto) implements ResultadoPago {}` en otro archivo, sin tocar la interfaz. ¿Qué pasa?",
        options: [
          "Funciona: cualquier record puede implementar una interfaz.",
          "No compila: `Reembolsado` no está en la lista de `permits`.",
          "Compila, pero el `switch` lo ignora y cae en el `default`.",
        ],
        answer: 1,
        explanation: "Eso es lo que significa «sellado»: solo los tipos de `permits` pueden implementarla. Para sumar una variante hay que cambiar la interfaz, y eso hace visible el cambio a todo el equipo.",
      },
      { type: "h2", text: "Procesar con switch y patrones" },
      {
        type: "code",
        lang: "java",
        code: `String mensaje(ResultadoPago r) {
    return switch (r) {
        case Aprobado(String codigo) -> "Pago aprobado: " + codigo;
        case Rechazado(String motivo, boolean reintentable) when reintentable ->
                "Rechazado (" + motivo + "). Puedes reintentar.";
        case Rechazado(String motivo, boolean reintentable) -> "Rechazado: " + motivo;
        case Pendiente(int segundos) -> "Pendiente: reintenta en " + segundos + " s";
    };
}`,
      },
      {
        type: "p",
        text: "Cada `case` hace dos cosas a la vez: pregunta si `r` es de ese tipo y saca sus componentes a variables (`codigo`, `motivo`). `when` agrega una condición extra: el primer caso de `Rechazado` solo aplica si es reintentable. Los casos se revisan en orden, así que el más específico va primero.",
      },
      {
        type: "p",
        text: "Fíjate que no hay `default`. El compilador sabe que existen solo tres variantes y verifica que las cubras todas. Si mañana alguien agrega `Reembolsado` al `permits`, este `switch` deja de compilar hasta que lo manejes. Ese error es una buena noticia: aparece antes de llegar a producción.",
      },
      {
        type: "check",
        question: "Agregas `Reembolsado` al `permits` y creas su record. ¿Qué pasa con el `switch` de `mensaje`?",
        options: [
          "Sigue compilando y devuelve `null` para los reembolsos.",
          "Deja de compilar hasta que agregues un caso para `Reembolsado`.",
          "Compila, pero lanza un error cuando llega un reembolso en producción.",
        ],
        answer: 1,
        explanation: "Un `switch` sobre un tipo sellado sin `default` tiene que ser exhaustivo. Al aparecer una variante nueva deja de serlo, y el compilador te señala exactamente dónde falta manejarla.",
      },
      { type: "h2", text: "instanceof con patrones" },
      {
        type: "p",
        text: "La misma idea funciona con `instanceof` cuando te interesa un solo tipo. Ya no hace falta convertir a mano después de preguntar:",
      },
      {
        type: "code",
        lang: "java",
        code: `if (r instanceof Rechazado(String motivo, boolean reintentable) && reintentable) {
    programarReintento(motivo);
}

Object dato = leerCampo();
if (dato instanceof String texto && !texto.isBlank()) {
    System.out.println(texto.length());   // texto ya es un String
}`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "¿Enum o tipo sellado? Si las variantes no llevan datos propios (lunes, martes…), usa un enum. Si cada variante lleva datos distintos (un código, un motivo, un tiempo de espera), usa una interfaz sellada con records.",
      },
      {
        type: "try",
        prompt: "Modela `EstadoPedido` con dos variantes, `Preparando` (sin datos) y `Enviado` (con un código de seguimiento), y escribe un `switch` que devuelva «En preparación» o «Enviado con código X».",
        answer: "`sealed interface EstadoPedido permits Preparando, Enviado {}`, `record Preparando() implements EstadoPedido {}` y `record Enviado(String codigo) implements EstadoPedido {}`. Después: `return switch (e) { case Preparando p -> \"En preparación\"; case Enviado(String codigo) -> \"Enviado con código \" + codigo; };`. Sin `default`: el compilador verifica que estén las dos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner un `default` «por las dudas» en un `switch` sobre un tipo sellado. Así pierdes la ayuda del compilador: cuando aparezca una variante nueva, caerá en el `default` en silencio en lugar de avisarte.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esta lección cierras el modelado de objetos. Ahora toca trabajar con muchos datos a la vez: en la próxima lección vas a conocer las colecciones de Java, `List`, `Set` y `Map`.",
      },
    ],
    keyTakeaways: [
      "`sealed` + `permits` cierra la lista de variantes de un tipo.",
      "Records como variantes: cada una lleva sus propios datos.",
      "El `switch` con patrones saca los datos de cada variante y, sin `default`, obliga a cubrirlas todas.",
      "Una variante nueva rompe la compilación donde falta manejarla: el error aparece antes de producción.",
    ],
    practice: ["java-figuras-sealed-records"],
  },
  {
    slug: "java-colecciones-list-set-map",
    title: "Colecciones: List, Set y Map",
    summary: "Guarda grupos de datos con List, Set y Map: cuál elegir en cada caso, colecciones inmutables y cómo contar y agrupar con merge y computeIfAbsent.",
    skillId: "java",
    level: "principiante",
    minutes: 8,
    module: "Trabajar con datos",
    objective: "elegir entre `List`, `Set` y `Map` para un caso concreto, crear colecciones inmutables y contar elementos con `merge`.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online necesita guardar los pedidos del día en orden, saber qué categorías distintas se vendieron y encontrar el stock de un producto por su código en un instante. Un arreglo de tamaño fijo no sirve para nada de eso. Java trae colecciones listas para cada caso.",
      },
      {
        type: "term",
        term: "Colección",
        definition: "un objeto que guarda un grupo de elementos y crece según lo necesites. Las tres familias principales son `List`, `Set` y `Map`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una `List` es la fila del banco: hay un orden y alguien puede estar dos veces. Un `Set` es la lista de invitados de una fiesta: cada nombre aparece una sola vez. Un `Map` es la agenda de contactos: buscas por nombre (la clave) y encuentras el teléfono (el valor).",
      },
      { type: "h2", text: "Las tres familias" },
      {
        type: "code",
        lang: "java",
        code: `List<String> pedidos = new ArrayList<>();
pedidos.add("P-001");
pedidos.add("P-002");
pedidos.add("P-001");                      // admite duplicados
String primero = pedidos.get(0);           // por posición

Set<String> categorias = new HashSet<>();
categorias.add("libros");
categorias.add("libros");                  // ignorado: ya estaba
boolean hayLibros = categorias.contains("libros");

Map<String, Integer> stock = new HashMap<>();
stock.put("SKU-1", 12);
int unidades = stock.getOrDefault("SKU-9", 0);   // 0 si no existe`,
      },
      {
        type: "p",
        text: "Lo que va entre `<` y `>` es el tipo de los elementos: `List<String>` solo acepta textos. Las colecciones guardan objetos, por eso se usa `Integer` y no `int`. Fíjate también en el lado izquierdo: la variable se declara con la interfaz (`List`) y el objeto se crea con una implementación (`ArrayList`). Así puedes cambiar la implementación sin tocar el resto del código.",
      },
      {
        type: "term",
        term: "Clave",
        definition: "el dato por el que buscas en un `Map`, como el código de un producto. No se repite: si guardas otro valor con la misma clave, reemplaza al anterior.",
      },
      {
        type: "check",
        question: "Necesitas saber al instante si un correo ya está registrado entre dos millones de usuarios. ¿Qué colección usas?",
        options: [
          "Un `ArrayList<String>`, preguntando con `contains`.",
          "Un `HashSet<String>`.",
          "Un arreglo `String[]` recorrido con un for.",
        ],
        answer: 1,
        explanation: "`contains` en una lista revisa los elementos de a uno: con millones, es lento. Un `HashSet` usa el `hashCode` del texto para ir directo al cajón donde estaría, sin recorrer el resto.",
      },
      { type: "h2", text: "Cuál elegir" },
      {
        type: "compare",
        caption: "Las tres implementaciones que más vas a usar",
        columns: ["Qué guarda", "Buscar un elemento"],
        rows: [
          { label: "`ArrayList`", values: ["Secuencia en orden, con duplicados", "Lento: recorre de a uno (salvo por posición)"] },
          { label: "`HashSet`", values: ["Elementos únicos, sin orden", "Inmediato, con `contains`"] },
          { label: "`HashMap`", values: ["Pares clave → valor", "Inmediato, por clave con `get`"] },
        ],
      },
      { type: "h2", text: "Contar y agrupar con Map" },
      {
        type: "code",
        lang: "java",
        code: `Map<String, Integer> conteo = new HashMap<>();
for (String palabra : List.of("pan", "leche", "pan")) {
    conteo.merge(palabra, 1, Integer::sum);     // empieza en 1 o suma 1
}
// conteo: {pan=2, leche=1}

Map<String, List<String>> porCliente = new HashMap<>();
porCliente.computeIfAbsent("ana", k -> new ArrayList<>()).add("P-001");

for (var entrada : conteo.entrySet()) {
    System.out.println(entrada.getKey() + ": " + entrada.getValue());
}`,
      },
      {
        type: "p",
        text: "`merge` resuelve el patrón más común: si la clave no existe, guarda 1; si existe, suma. `computeIfAbsent` crea la lista de un cliente la primera vez y después la reutiliza. `Integer::sum` y `k -> new ArrayList<>()` son formas cortas de pasar una función: las vas a entender del todo en la próxima lección.",
      },
      { type: "h2", text: "Colecciones que no cambian" },
      {
        type: "p",
        text: "`List.of(...)`, `Set.of(...)` y `Map.of(...)` crean colecciones **inmutables**: si intentas agregarles algo, lanzan `UnsupportedOperationException`. Son ideales para valores fijos, como los roles posibles de una app, y para devolver datos sin que nadie los altere. `List.copyOf(otra)` crea una copia inmutable de cualquier lista.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: borrar elementos de una lista mientras la recorres con un for-each. Java lanza `ConcurrentModificationException`. Usa `lista.removeIf(p -> p.startsWith(\"X\"))`, que recorre y borra por ti sin problemas.",
      },
      {
        type: "try",
        prompt: "Tienes una `List<String> emails` con repetidos. ¿Cómo sabes cuántos correos distintos hay, en una sola línea?",
        answer: "`int distintos = new HashSet<>(emails).size();`. Al crear un `HashSet` a partir de la lista se descartan los repetidos, y `size()` dice cuántos quedaron.",
      },
      {
        type: "check",
        question: "Escribes `Map<String, Integer> precios = Map.of(\"pan\", 900);` y luego `precios.put(\"leche\", 1200);`. ¿Qué pasa?",
        options: [
          "Se agrega la leche al mapa, porque `put` siempre suma una clave nueva.",
          "Se lanza `UnsupportedOperationException`: `Map.of` crea un mapa inmutable.",
          "La leche reemplaza al pan, porque `Map.of` crea un mapa de un solo elemento.",
        ],
        answer: 1,
        explanation: "Las colecciones creadas con `of` no se pueden modificar. Si necesitas un mapa que cambie, créalo con `new HashMap<>(Map.of(\"pan\", 900))`: copia los datos en un mapa común.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste dos pistas de algo nuevo: `Integer::sum` y `k -> new ArrayList<>()`. Son lambdas y referencias a métodos, la forma de pasar comportamiento como si fuera un dato. Son el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`List` guarda en orden y con duplicados; `Set`, elementos únicos; `Map`, pares clave → valor.",
      "`ArrayList`, `HashSet` y `HashMap` cubren la mayoría de los casos; declara la variable con la interfaz.",
      "`merge`, `getOrDefault` y `computeIfAbsent` resuelven contar y agrupar sin código repetido.",
      "`List.of`, `Set.of` y `Map.of` crean colecciones inmutables.",
    ],
  },
  {
    slug: "java-lambdas-y-referencias-a-metodos",
    title: "Lambdas: pasar comportamiento como dato",
    summary: "Escribe lambdas y referencias a métodos, conoce Predicate, Function, Consumer y Supplier, y evita la trampa de las variables que cambian.",
    skillId: "java",
    level: "intermedio",
    minutes: 7,
    module: "Trabajar con datos",
    objective: "escribir lambdas y referencias a métodos, y reconocer las interfaces funcionales más usadas del JDK.",
    blocks: [
      {
        type: "p",
        text: "Una app de turnos médicos tiene que filtrar turnos de muchas formas: los de hoy, los de un médico, los cancelados. Si escribes un método por cada filtro, terminas con diez métodos casi iguales que solo cambian una condición. Sería mejor tener un único método `filtrar` y pasarle la condición como dato.",
      },
      {
        type: "term",
        term: "Lambda",
        definition: "una función corta sin nombre que puedes guardar en una variable o pasar a un método. Se escribe `parámetros -> resultado`.",
      },
      {
        type: "term",
        term: "Interfaz funcional",
        definition: "una interfaz con un solo método sin código, que hay que implementar. Cualquier lambda con la forma correcta puede ocupar su lugar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una lambda es como dejarle una nota a quien controla la entrada de un recital: «solo deja pasar a los que tengan entrada VIP». No le das una persona nueva: le das una regla, y esa persona la aplica a cada uno que llega.",
      },
      { type: "h2", text: "Pasar una condición" },
      {
        type: "code",
        lang: "java",
        code: `record Turno(String paciente, String medico, boolean cancelado) {}

static List<Turno> filtrar(List<Turno> turnos, Predicate<Turno> condicion) {
    List<Turno> resultado = new ArrayList<>();
    for (Turno t : turnos) {
        if (condicion.test(t)) resultado.add(t);
    }
    return resultado;
}

var deGomez = filtrar(turnos, t -> t.medico().equals("Gómez"));
var activos = filtrar(turnos, t -> !t.cancelado());`,
      },
      {
        type: "p",
        text: "`Predicate<Turno>` es una interfaz funcional del JDK: su único método, `test`, recibe un turno y devuelve un `boolean`. La lambda `t -> !t.cancelado()` es una implementación de ese método escrita en una línea. Con un solo `filtrar` cubres todos los filtros que se te ocurran.",
      },
      {
        type: "check",
        question: "¿Qué devuelve `filtrar(turnos, t -> t.cancelado())`?",
        options: [
          "Todos los turnos, marcados como cancelados.",
          "Solo los turnos cancelados.",
          "Solo los turnos que no están cancelados.",
        ],
        answer: 1,
        explanation: "`filtrar` se queda con los turnos para los que la condición da `true`. La lambda no modifica nada: solo responde la pregunta «¿este turno está cancelado?» para cada uno.",
      },
      { type: "h2", text: "Las interfaces funcionales más usadas" },
      {
        type: "compare",
        caption: "Interfaces de java.util.function que vas a ver todo el tiempo",
        columns: ["Recibe", "Devuelve", "Ejemplo"],
        rows: [
          { label: "`Predicate<T>`", values: ["Un T", "`boolean`", "`t -> t.cancelado()`"] },
          { label: "`Function<T, R>`", values: ["Un T", "Un R", "`t -> t.paciente()`"] },
          { label: "`Consumer<T>`", values: ["Un T", "Nada", "`t -> System.out.println(t)`"] },
          { label: "`Supplier<T>`", values: ["Nada", "Un T", "`() -> LocalDate.now()`"] },
        ],
      },
      {
        type: "p",
        text: "En la tabla, `T` y `R` representan tipos: en un `Predicate<Turno>`, `T` es `Turno`. No hace falta memorizarlas: el tipo del parámetro en la documentación te dice qué forma tiene que tener la lambda. `Comparator`, que vas a usar en la próxima lección para ordenar, también es una interfaz funcional.",
      },
      { type: "h2", text: "Referencias a métodos" },
      {
        type: "term",
        term: "Referencia a método",
        definition: "una forma más corta de escribir una lambda que solo llama a un método que ya existe: `Turno::paciente` equivale a `t -> t.paciente()`.",
      },
      {
        type: "code",
        lang: "java",
        code: `Function<Turno, String> nombre1 = t -> t.paciente();
Function<Turno, String> nombre2 = Turno::paciente;      // lo mismo, más corto

Consumer<String> imprimir = System.out::println;
imprimir.accept("Hola");                                 // imprime Hola

Predicate<String> vacio = String::isBlank;
Predicate<String> conTexto = vacio.negate();             // combina lógica`,
      },
      {
        type: "p",
        text: "Dos formas cubren casi todos los casos: `Clase::metodo` llama al método sobre el objeto que recibe (como `Turno::paciente`), y `objeto::metodo` llama al método de un objeto fijo (como `System.out::println`). Los predicados además se combinan con `and`, `or` y `negate`.",
      },
      {
        type: "try",
        prompt: "Convierte esta lambda en una referencia a método: `s -> s.toUpperCase()`.",
        answer: "`String::toUpperCase`. La lambda solo llama a un método del mismo objeto que recibe, así que se puede escribir con la forma `Clase::metodo`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una lambda puede usar variables locales de afuera solo si nunca se reasignan (se dice que son «efectivamente finales»). `int total = 0; lista.forEach(x -> total += x);` no compila. Para acumular, usa un bucle o los streams que vas a ver en dos lecciones.",
      },
      {
        type: "check",
        question: "Tienes `List<String> nombres` y quieres imprimir cada uno con `nombres.forEach(...)`. ¿Qué le pasas?",
        options: [
          "`System.out.println()`",
          "`System.out::println`",
          "`println(nombres)`",
        ],
        answer: 1,
        explanation: "`forEach` espera un `Consumer`: algo que recibe cada nombre. `System.out::println` es justo eso. En cambio, `System.out.println()` se ejecuta en ese momento, imprime una línea vacía y no devuelve nada que `forEach` pueda usar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con lambdas a mano, ordenar se vuelve sencillo. En la próxima lección vas a ordenar con `Comparator` y a conocer colecciones con un orden especial: colas, colas con prioridad y mapas ordenados.",
      },
    ],
    keyTakeaways: [
      "Una lambda es una función corta que pasas como dato: `parámetros -> resultado`.",
      "Las lambdas implementan interfaces funcionales como `Predicate`, `Function`, `Consumer` y `Supplier`.",
      "Una referencia a método (`Turno::paciente`) es una lambda más corta que llama a un método existente.",
      "Las lambdas solo pueden usar variables locales de afuera que no se reasignan.",
    ],
  },
  {
    slug: "java-ordenar-colas-y-mapas-ordenados",
    title: "Ordenar, colas y mapas con orden",
    summary: "Ordena con Comparator y criterios de desempate, usa ArrayDeque y PriorityQueue, y elige entre HashMap, LinkedHashMap y TreeMap según el orden que necesitas.",
    skillId: "java",
    level: "intermedio",
    minutes: 8,
    module: "Trabajar con datos",
    objective: "ordenar con `Comparator`, usar `ArrayDeque` y `PriorityQueue`, y elegir entre `HashMap`, `LinkedHashMap` y `TreeMap`.",
    blocks: [
      {
        type: "p",
        text: "Una app de delivery muestra los restaurantes ordenados por puntaje y, si empatan, por distancia. La cocina atiende los pedidos en el orden en que llegan, salvo los urgentes, que van primero. Y el buscador recuerda tus búsquedas recientes. Ordenar y elegir la estructura correcta es la mitad del trabajo con datos.",
      },
      {
        type: "term",
        term: "Comparator",
        definition: "un objeto que compara dos elementos y dice cuál va primero. Es una interfaz funcional, así que se arma con lambdas o referencias a métodos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `Comparator` es como el reglamento de un jurado: «primero, el puntaje más alto; si empatan, gana el que está más cerca». Puedes encadenar tantos criterios de desempate como necesites.",
      },
      { type: "h2", text: "Ordenar con Comparator" },
      {
        type: "code",
        lang: "java",
        code: `record Restaurante(String nombre, double puntaje, double km) {}

List<Restaurante> lista = new ArrayList<>(restaurantes);
lista.sort(Comparator.comparingDouble(Restaurante::puntaje).reversed()
        .thenComparingDouble(Restaurante::km));

List<String> nombres = new ArrayList<>(List.of("Pía", "ana", "Beto"));
nombres.sort(Comparator.naturalOrder());        // Beto, Pía, ana
nombres.sort(String.CASE_INSENSITIVE_ORDER);    // ana, Beto, Pía`,
      },
      {
        type: "p",
        text: "`comparingDouble(Restaurante::puntaje)` ordena por puntaje de menor a mayor; `reversed()` lo invierte, y `thenComparingDouble` desempata por distancia. El orden natural de los `String` pone las mayúsculas antes que las minúsculas: por eso «ana» queda última en el primer orden.",
      },
      {
        type: "check",
        question: "Con el comparador de restaurantes, ¿cuál sale primero: A (puntaje 4,5 a 3 km) o B (puntaje 4,5 a 1 km)?",
        options: [
          "A, porque estaba antes en la lista.",
          "B, porque empatan en puntaje y está más cerca.",
          "Cualquiera: en los empates el orden es al azar.",
        ],
        answer: 1,
        explanation: "El primer criterio (puntaje) empata, así que decide el segundo: menor distancia primero. Si todos los criterios empatan, `sort` mantiene el orden original, pero aquí la distancia desempata.",
      },
      {
        type: "p",
        text: "Una clase también puede tener un orden natural si implementa `Comparable`, con su método `compareTo`. `String`, los números y las fechas ya lo traen, por eso se ordenan sin pasar ningún comparador.",
      },
      { type: "h2", text: "Colas: ArrayDeque y PriorityQueue" },
      {
        type: "term",
        term: "Cola",
        definition: "una estructura donde los elementos esperan su turno. En una cola común sale primero el que llegó primero; en una pila, el último que entró.",
      },
      {
        type: "code",
        lang: "java",
        code: `Deque<String> pedidos = new ArrayDeque<>();
pedidos.offerLast("P-1");                  // llega al final
pedidos.offerLast("P-2");
String siguiente = pedidos.pollFirst();    // P-1: el más antiguo

Deque<String> historial = new ArrayDeque<>();   // usado como pila
historial.push("inicio");
historial.push("carrito");
String atras = historial.pop();            // carrito: el más reciente

PriorityQueue<Integer> urgencias = new PriorityQueue<>(List.of(5, 1, 3));
int masUrgente = urgencias.poll();         // 1: siempre el menor`,
      },
      {
        type: "p",
        text: "`ArrayDeque` sirve como cola y como pila, y es la opción recomendada frente a las clases viejas `Stack` y `LinkedList`. `PriorityQueue` entrega siempre el menor según su orden natural o según el `Comparator` que le pases, sin importar cuándo llegó cada elemento.",
      },
      { type: "h2", text: "Mapas con orden" },
      {
        type: "compare",
        caption: "Tres mapas, tres órdenes al recorrerlos",
        columns: ["Orden al recorrerlo", "Úsalo para"],
        rows: [
          { label: "`HashMap`", values: ["Ninguno garantizado", "Buscar por clave: la opción por defecto"] },
          { label: "`LinkedHashMap`", values: ["Orden de inserción (o de último acceso)", "Historiales y cachés LRU"] },
          { label: "`TreeMap`", values: ["Claves ordenadas", "Rangos, como «el precio más cercano por debajo de X»"] },
        ],
      },
      {
        type: "p",
        text: "Un `LinkedHashMap` creado con `new LinkedHashMap<>(16, 0.75f, true)` reordena las claves cada vez que las lees: la menos usada queda primera. Esa es la base de una **caché LRU**, que expulsa lo que hace más tiempo nadie usa. Si extiendes la clase y redefines `removeEldestEntry`, la expulsión ocurre sola al superar la capacidad.",
      },
      {
        type: "try",
        prompt: "Tienes un `Map<String, Integer>` con cuántas veces aparece cada palabra. ¿Cómo ordenarías sus entradas por cantidad descendente y, si empatan, alfabéticamente?",
        answer: "Copia las entradas a una lista, `var entradas = new ArrayList<>(mapa.entrySet());`, y ordénala con `entradas.sort(Map.Entry.<String, Integer>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey()));`. `comparingByValue` ordena por la cantidad y `comparingByKey` desempata por la palabra.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: confiar en el orden de un `HashMap` al recorrerlo. Puede parecer estable en tus pruebas y cambiar con otros datos o con otra versión de Java. Si el orden importa, usa `LinkedHashMap` o `TreeMap`, u ordena de forma explícita.",
      },
      {
        type: "check",
        question: "La cocina debe atender primero el pedido con la hora de entrega prometida más cercana, sin importar cuándo llegó. ¿Qué estructura usas?",
        options: [
          "Un `ArrayDeque` usado como cola, que atiende en el orden de llegada.",
          "Una `PriorityQueue` con un `Comparator` por hora prometida.",
          "Un `HashMap` con el pedido como clave y la hora como valor.",
        ],
        answer: 1,
        explanation: "Una cola común respeta el orden de llegada, y un `HashMap` no tiene orden. `PriorityQueue` siempre entrega el «menor» según el comparador: aquí, la hora prometida más cercana.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar, buscar y ordenar. En la próxima lección vas a combinar todo con streams: filtrar, transformar, agrupar y ordenar datos en una sola expresión que se lee casi como una frase.",
      },
    ],
    keyTakeaways: [
      "`Comparator.comparing(...)` arma el orden; `reversed` lo invierte y `thenComparing` desempata.",
      "`ArrayDeque` sirve como cola y como pila; `PriorityQueue` entrega siempre el menor.",
      "`LinkedHashMap` recuerda el orden de inserción o de acceso; `TreeMap` mantiene las claves ordenadas.",
      "Nunca dependas del orden de un `HashMap`: si importa, elige otra estructura u ordena.",
    ],
    practice: ["java-frecuencia-de-palabras", "java-cache-lru"],
  },
  {
    slug: "java-streams",
    title: "Streams: transformar colecciones paso a paso",
    summary: "Filtra, transforma y agrupa datos con la API de Streams, usa Optional cuando puede no haber resultado y aprende cuándo un for es mejor opción.",
    skillId: "java",
    level: "intermedio",
    minutes: 9,
    module: "Trabajar con datos",
    objective: "filtrar, transformar y agrupar datos con streams, usar `Optional` y reconocer cuándo un `for` es mejor.",
    blocks: [
      {
        type: "p",
        text: "El gerente de una tienda pide: «dame los tres clientes que más gastaron en pedidos pagados». Con bucles necesitas un mapa para sumar, una lista para ordenar y un contador para cortar en tres. Con streams describes el resultado paso a paso, casi como lo dijo el gerente.",
      },
      {
        type: "term",
        term: "Stream",
        definition: "una secuencia de elementos por la que haces pasar operaciones encadenadas: filtrar, transformar, ordenar, agrupar. No guarda datos: los procesa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un stream es una línea de montaje. Los elementos entran por un extremo, pasan por estaciones (filtrar, transformar, ordenar) y al final una última estación arma el resultado. Mientras no haya estación final, la línea no se pone en marcha.",
      },
      { type: "h2", text: "Fuente, pasos y resultado" },
      {
        type: "code",
        lang: "java",
        code: `record Pedido(String cliente, String estado, long total) {}

List<String> pagadosDeAna = pedidos.stream()          // fuente
        .filter(p -> p.estado().equals("PAGADO"))       // paso: filtra
        .filter(p -> p.cliente().equals("ana"))
        .map(p -> "Pedido de " + p.total())            // paso: transforma
        .toList();                                      // resultado

long grandes = pedidos.stream().filter(p -> p.total() > 10_000).count();
boolean hayEnormes = pedidos.stream().anyMatch(p -> p.total() > 100_000);`,
      },
      {
        type: "p",
        text: "Un stream tiene tres partes: una **fuente** (`lista.stream()`), operaciones intermedias como `filter`, `map` o `sorted`, y una operación terminal que produce el resultado: `toList`, `count`, `anyMatch` o `collect`. La lista original no cambia.",
      },
      {
        type: "term",
        term: "Operación terminal",
        definition: "el último paso de un stream, el que produce un resultado. Sin ella, las operaciones anteriores ni siquiera se ejecutan.",
      },
      {
        type: "diagram",
        caption: "Cada pedido recorre la línea completa; nada se ejecuta hasta que llega la operación terminal.",
        layout: "flow",
        nodes: [
          { label: "pedidos.stream()", sub: "fuente" },
          { label: "filter", sub: "solo PAGADO" },
          { label: "map", sub: "transforma" },
          { label: "toList()", sub: "operación terminal", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Escribes `pedidos.stream().filter(p -> { System.out.println(p); return true; });` y no se imprime nada. ¿Por qué?",
        options: [
          "Porque dentro de `filter` no se puede imprimir, solo devolver un booleano.",
          "Porque falta una operación terminal: sin ella, el stream no se ejecuta.",
          "Porque la lista seguramente está vacía y `filter` no tiene nada que recorrer.",
        ],
        answer: 1,
        explanation: "Las operaciones intermedias son perezosas: solo describen qué hacer. Recién cuando agregas algo como `toList()` o `count()`, los elementos empiezan a pasar por la línea.",
      },
      { type: "h2", text: "Agrupar: el GROUP BY de Java" },
      {
        type: "code",
        lang: "java",
        code: `Map<String, Long> totalPorCliente = pedidos.stream()
        .filter(p -> p.estado().equals("PAGADO"))
        .collect(Collectors.groupingBy(Pedido::cliente,
                 Collectors.summingLong(Pedido::total)));

List<String> top3 = totalPorCliente.entrySet().stream()
        .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
        .limit(3)
        .map(Map.Entry::getKey)
        .toList();`,
      },
      {
        type: "p",
        text: "`groupingBy` arma un mapa: la clave es el cliente y el valor, lo que diga el segundo colector; aquí, la suma de sus totales. Otros colectores útiles son `counting()` para contar, `averagingLong` para promediar y `joining(\", \")` para unir textos.",
      },
      {
        type: "p",
        text: "Después, las entradas del mapa se recorren con otro stream para ordenarlas por valor, quedarse con tres y extraer los nombres. El `<String, Long>` le indica a Java los tipos de la clave y del valor, que en esa posición no puede deducir solo.",
      },
      {
        type: "try",
        prompt: "Con la misma lista `pedidos`, escribe un stream que sume los totales de los pedidos en estado `CANCELADO`.",
        answer: "`long cancelado = pedidos.stream().filter(p -> p.estado().equals(\"CANCELADO\")).mapToLong(Pedido::total).sum();`. `mapToLong` pasa a un stream de números `long`, que ya trae `sum`, `average` y `max` sin convertir cada número en objeto.",
      },
      { type: "h2", text: "Optional: cuando puede no haber resultado" },
      {
        type: "code",
        lang: "java",
        code: `String email = usuarios.stream()
        .filter(u -> u.id().equals(id))
        .findFirst()                         // Optional<Usuario>
        .map(Usuario::email)
        .orElse("sin correo");`,
      },
      {
        type: "p",
        text: "`findFirst`, `max` y `min` devuelven un `Optional`: una caja que puede tener un valor o estar vacía. En lugar de devolver `null`, te obliga a decidir qué hacer si no hay nada, con `orElse`, `orElseThrow` o `ifPresent`. Evita llamar a `get()` sin comprobar antes.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los streams suponen funciones sin efectos secundarios: modificar una lista de afuera o guardar en la base de datos dentro de un `map` vuelve el código frágil. Y si un pipeline necesita un comentario para entenderse, un `for` clásico o un método con buen nombre suele ser más claro.",
      },
      {
        type: "check",
        question: "Un compañero usa `parallelStream()` para sumar una lista de 50 números, «para que vaya más rápido». ¿Qué le dirías?",
        options: [
          "Bien hecho: los streams paralelos siempre son más rápidos, sin importar cuántos datos tengan.",
          "Con tan pocos datos, repartir el trabajo entre hilos cuesta más que la suma: hay que medir.",
          "No compila: `parallelStream()` solo existe en listas de más de mil elementos.",
        ],
        answer: 1,
        explanation: "Un stream paralelo reparte el trabajo en un grupo de hilos que comparte toda la aplicación. Solo conviene con muchos datos y operaciones costosas por elemento, y siempre midiendo. Para 50 números, el secuencial gana.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya usaste muchas veces tipos como `List<Pedido>` o `Optional<Usuario>`. En la próxima lección vas a ver cómo funcionan esos genéricos por dentro y a escribir los tuyos.",
      },
    ],
    keyTakeaways: [
      "Un stream es fuente + operaciones intermedias + una operación terminal que dispara todo.",
      "`filter`, `map`, `sorted` y `limit` describen los pasos; `toList`, `count` y `collect` producen el resultado.",
      "`groupingBy` con un colector como `summingLong` es el equivalente a un GROUP BY de SQL.",
      "`Optional` obliga a decidir qué hacer si no hay resultado; usa un `for` cuando el stream se vuelve críptico.",
    ],
    practice: ["java-streams-resumen-de-ventas"],
  },
  {
    slug: "java-genericos",
    title: "Genéricos: código que sirve para cualquier tipo",
    summary: "Escribe clases y métodos genéricos, exige capacidades con cotas, entiende los comodines extends y super y el borrado de tipos.",
    skillId: "java",
    level: "intermedio",
    minutes: 8,
    module: "Trabajar con datos",
    objective: "leer y escribir clases y métodos genéricos, con cotas y comodines (`extends` y `super`).",
    blocks: [
      {
        type: "p",
        text: "Un equipo escribe una clase `Respuesta` para devolver datos desde su API: a veces trae un usuario, a veces una lista de pedidos, a veces un número. Sin genéricos tienen dos opciones malas: una clase por cada tipo, o una que guarda `Object` y obliga a convertir a mano, con riesgo de equivocarse y fallar al ejecutar.",
      },
      {
        type: "term",
        term: "Genérico",
        definition: "una clase o un método que recibe un tipo como parámetro, escrito entre `<` y `>`. `List<String>` es la lista genérica usada con el tipo `String`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un genérico es como una caja de envío con una etiqueta que dice qué lleva: «caja de libros». El mismo modelo de caja sirve para cualquier cosa, pero una vez etiquetada, el correo no te deja meter zapatos.",
      },
      { type: "h2", text: "Tu propia clase genérica" },
      {
        type: "code",
        lang: "java",
        code: `public record Respuesta<T>(T datos, String mensaje) {
    public static <T> Respuesta<T> ok(T datos) {
        return new Respuesta<>(datos, "ok");
    }
}

Respuesta<Usuario> r1 = Respuesta.ok(new Usuario("ana"));
Usuario u = r1.datos();                  // sin conversiones

Respuesta<List<Pedido>> r2 = Respuesta.ok(pedidos);
// Usuario mal = r2.datos();             // no compila: son pedidos`,
      },
      {
        type: "p",
        text: "`T` es un nombre provisorio para «el tipo que elija quien use la clase». Al escribir `Respuesta<Usuario>`, cada `T` pasa a ser `Usuario`. El método `ok` también es genérico: el `<T>` antes del tipo de retorno lo declara, y Java deduce cuál es a partir del argumento.",
      },
      {
        type: "check",
        question: "¿Qué ventaja tiene `Respuesta<Usuario>` frente a una clase que guarda `Object datos`?",
        options: [
          "Ocupa menos memoria, porque el genérico guarda solo los campos de `Usuario` y no un `Object`.",
          "El compilador verifica los tipos y no necesitas convertir a mano, con riesgo de equivocarte.",
          "Se ejecuta más rápido, porque la JVM conserva el tipo `Usuario` y evita revisar los datos.",
        ],
        answer: 1,
        explanation: "La ganancia es la seguridad: los errores de tipo aparecen al compilar, no en producción. En memoria y velocidad no hay diferencia, porque al ejecutar Java trabaja igual con los dos.",
      },
      { type: "h2", text: "Cotas: exigir capacidades" },
      {
        type: "code",
        lang: "java",
        code: `static <T extends Comparable<T>> T mayor(List<T> items) {
    T max = items.get(0);
    for (T item : items) {
        if (item.compareTo(max) > 0) max = item;
    }
    return max;
}

String s = mayor(List.of("pera", "uva", "kiwi"));   // uva
int n = mayor(List.of(4, 9, 2));                     // 9`,
      },
      {
        type: "p",
        text: "`T extends Comparable<T>` es una **cota**: el método acepta cualquier tipo, siempre que sepa compararse consigo mismo. Gracias a eso puede llamar a `compareTo`. Con una lista de objetos que no son comparables, ni siquiera compila.",
      },
      { type: "h2", text: "Comodines: extends y super" },
      {
        type: "p",
        text: "Aquí aparece una sorpresa: una `List<Integer>` **no** es una `List<Number>`, aunque todo `Integer` sea un `Number`. Si lo fuera, podrías meter un `Double` en una lista de enteros usando la variable de tipo `List<Number>`.",
      },
      {
        type: "term",
        term: "Comodín",
        definition: "el signo `?` en un tipo genérico, que significa «algún tipo». Con `extends` o `super` dices qué tipos aceptas.",
      },
      {
        type: "code",
        lang: "java",
        code: `static double sumar(List<? extends Number> numeros) {    // solo lee
    double total = 0;
    for (Number n : numeros) total += n.doubleValue();
    return total;
}

static void agregarCero(List<? super Integer> destino) {   // solo escribe
    destino.add(0);
}`,
      },
      {
        type: "p",
        text: "La regla para recordarlo: si la colección te **da** valores (solo lees), usa `? extends T`; si los **recibe** (solo escribes), usa `? super T`. En inglés se resume como PECS: *producer extends, consumer super*.",
      },
      {
        type: "compare",
        caption: "¿Qué listas acepta cada firma?",
        columns: ["`List<Integer>`", "`List<Double>`", "`List<Number>`"],
        rows: [
          { label: "`sumar(List<? extends Number>)`", values: ["Sí", "Sí", "Sí"] },
          { label: "`agregarCero(List<? super Integer>)`", values: ["Sí", "No", "Sí"] },
          { label: "`metodo(List<Number>)`", values: ["No", "No", "Sí"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Java borra los tipos genéricos al compilar (*type erasure*): al ejecutar, `List<String>` y `List<Integer>` son la misma clase. Por eso no puedes escribir `new T()` ni preguntar `instanceof List<String>`. Si necesitas el tipo al ejecutar, pásalo como parámetro, por ejemplo un `Class<T>`.",
      },
      {
        type: "check",
        question: "Quieres un método que imprima cualquier lista de números: `List<Integer>`, `List<Double>`, `List<Long>`. ¿Qué firma usas?",
        options: [
          "`imprimir(List<Number> lista)`, que acepta las tres",
          "`imprimir(List<? extends Number> lista)`",
          "`imprimir(List<? super Number> lista)`",
        ],
        answer: 1,
        explanation: "El método solo lee de la lista, así que es un productor: `? extends Number` acepta listas de cualquier subtipo de `Number`. `List<Number>` rechazaría una `List<Integer>`, y `? super Number` solo acepta `Number` u `Object`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con genéricos cierras el trabajo con datos. Ahora toca lo que pasa cuando algo sale mal: archivos que no existen, servicios que no responden, datos inválidos. En la próxima lección vas a manejar errores con excepciones.",
      },
    ],
    keyTakeaways: [
      "Un genérico recibe un tipo como parámetro y el compilador verifica que se use bien.",
      "Una cota (`T extends Comparable<T>`) exige que el tipo tenga ciertas capacidades.",
      "`List<Integer>` no es una `List<Number>`: usa `? extends` para leer y `? super` para escribir.",
      "Los genéricos se borran al compilar: no existen `new T()` ni `instanceof List<String>`.",
    ],
  },
  {
    slug: "java-excepciones",
    title: "Excepciones: cuando algo sale mal",
    summary: "Lanza y captura excepciones, distingue verificadas y no verificadas, crea las tuyas y envuelve errores sin perder la causa original.",
    skillId: "java",
    level: "intermedio",
    minutes: 8,
    module: "Proyectos reales",
    objective: "distinguir excepciones verificadas y no verificadas, crear las tuyas y envolver errores sin perder la causa.",
    blocks: [
      {
        type: "p",
        text: "Una app de pagos llama a un servicio externo y el servicio no responde. Si el error se «traga» en silencio, el cliente ve «pago exitoso» y el dinero nunca llega. Si el error explota sin control, el usuario ve un mensaje técnico incomprensible. Manejar bien los errores es una parte central del oficio.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un objeto que representa un error y que se lanza con `throw`. Interrumpe lo que se estaba haciendo y sube por los métodos hasta que alguien la captura con `catch`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una excepción es como una alarma de incendio: suena donde está el problema, pero la atiende quien está preparado, aunque esté en otro piso. Si nadie la atiende, se evacúa el edificio: el programa (o la petición que estaba atendiendo) termina con error.",
      },
      { type: "h2", text: "Lanzar y capturar" },
      {
        type: "code",
        lang: "java",
        code: `static int leerEdad(String texto) {
    try {
        int edad = Integer.parseInt(texto);
        if (edad < 0) throw new IllegalArgumentException("edad negativa: " + edad);
        return edad;
    } catch (NumberFormatException e) {
        throw new IllegalArgumentException("no es un número: " + texto, e);
    }
}`,
      },
      {
        type: "p",
        text: "`Integer.parseInt(\"abc\")` lanza `NumberFormatException`. El `catch` la atrapa y lanza otra más clara para quien llama, pasándole la original como **causa** (la `e` del final). Así, en los logs vas a ver las dos: qué pasó y por qué. Si necesitas que algo se ejecute pase lo que pase, existe el bloque `finally`.",
      },
      {
        type: "check",
        question: "¿Qué pasa al llamar a `leerEdad(\"-3\")`?",
        options: [
          "Devuelve -3, porque es un número entero válido.",
          "Lanza `IllegalArgumentException` con el mensaje «edad negativa: -3».",
          "Lanza `NumberFormatException`, porque `\"-3\"` no se puede convertir a `int`.",
        ],
        answer: 1,
        explanation: "\"-3\" sí es un número, así que `parseInt` funciona y el `catch` no interviene. Pero la validación siguiente detecta que es negativo y lanza la excepción con ese mensaje.",
      },
      { type: "h2", text: "Verificadas y no verificadas" },
      {
        type: "term",
        term: "Excepción verificada",
        definition: "una excepción que el compilador te obliga a capturar o a declarar con `throws`, como `IOException`. Las no verificadas heredan de `RuntimeException` y no lo exigen.",
      },
      {
        type: "diagram",
        caption: "La familia de las excepciones: lo que hereda de RuntimeException no obliga a declararse.",
        layout: "nested",
        root: {
          label: "Throwable",
          children: [
            { label: "Error", sub: "fallas graves: no se capturan" },
            {
              label: "Exception",
              sub: "verificadas, como IOException",
              children: [{ label: "RuntimeException", sub: "no verificadas", highlight: true }],
            },
          ],
        },
      },
      {
        type: "p",
        text: "La práctica moderna, que siguen Spring y la mayoría de los frameworks, es usar excepciones no verificadas para casi todo: argumentos inválidos, estados imposibles, reglas de negocio. Las verificadas aparecen sobre todo en la biblioteca estándar, al leer archivos o usar la red.",
      },
      {
        type: "compare",
        caption: "Verificadas frente a no verificadas",
        columns: ["Verificada", "No verificada"],
        rows: [
          { label: "El compilador", values: ["Obliga a capturarla o declararla", "No exige nada"] },
          { label: "Ejemplos", values: ["`IOException`, `SQLException`", "`IllegalArgumentException`, `IllegalStateException`"] },
          { label: "Con lambdas", values: ["Incómoda: no se puede lanzar libremente", "Sin problema"] },
          { label: "Úsala para", values: ["Casos que quien llama sí puede resolver", "La mayoría de los errores de tu app"] },
        ],
      },
      { type: "h2", text: "Tus propias excepciones" },
      {
        type: "code",
        lang: "java",
        code: `public class PedidoNoEncontradoException extends RuntimeException {
    private final String pedidoId;

    public PedidoNoEncontradoException(String pedidoId) {
        super("Pedido no encontrado: " + pedidoId);
        this.pedidoId = pedidoId;
    }

    public String pedidoId() { return pedidoId; }
}`,
      },
      {
        type: "p",
        text: "Una excepción con nombre de negocio dice mucho más que un `RuntimeException` genérico: quien la capture sabe exactamente qué pasó y tiene el dato (`pedidoId`) para responder, por ejemplo, con un error 404 en una API.",
      },
      {
        type: "list",
        items: [
          "Captura lo específico. `catch (Exception e)` va solo en los bordes, como un manejador global de la API.",
          "En los mensajes incluye ids y rutas, nunca contraseñas ni tokens.",
          "No uses excepciones para el flujo normal: son lentas, porque guardan toda la cadena de llamadas.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error más peligroso de esta lección: `catch (Exception e) { }`, un catch vacío. El programa sigue como si nada, con datos a medio guardar, y nadie se entera hasta que un cliente reclama. Si no sabes qué hacer con un error, no lo captures: déjalo subir.",
      },
      {
        type: "check",
        question: "Un método captura una `IOException` y lanza `new RuntimeException(\"falló la lectura\")` sin pasarle `e`. ¿Qué se pierde?",
        options: [
          "Nada: el mensaje «falló la lectura» alcanza para entender el problema en el log.",
          "La causa original: en el log no vas a ver qué archivo ni qué error ocurrió.",
          "El programa deja de compilar, porque falta declarar `throws IOException`.",
        ],
        answer: 1,
        explanation: "Sin la causa, la traza empieza en tu `throw` y se pierde toda la información del error real. Pasa siempre la excepción original como último argumento: `new RuntimeException(\"falló la lectura\", e)`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Uno de los lugares donde más errores aparecen es al leer y escribir archivos. En la próxima lección vas a trabajar con archivos y a cerrar recursos siempre, incluso cuando algo falla.",
      },
    ],
    keyTakeaways: [
      "Una excepción interrumpe el flujo y sube hasta que un `catch` la atiende.",
      "Las verificadas obligan a capturar o declarar; las no verificadas (`RuntimeException`) son la opción habitual.",
      "Crea excepciones con nombre de negocio y pasa siempre la original como causa al envolver.",
      "Nunca dejes un `catch` vacío: si no puedes resolver el error, déjalo subir.",
    ],
  },
  {
    slug: "java-archivos-y-try-with-resources",
    title: "Archivos y try-with-resources",
    summary: "Lee y escribe archivos con Path y Files, cierra recursos siempre con try-with-resources, procesa archivos grandes línea por línea y evita el path traversal.",
    skillId: "java",
    level: "intermedio",
    minutes: 7,
    module: "Proyectos reales",
    objective: "leer y escribir archivos con `Path` y `Files`, cerrar recursos con try-with-resources y procesar archivos grandes línea por línea.",
    blocks: [
      {
        type: "p",
        text: "Un servicio procesa cada noche un archivo de ventas de varios gigabytes. La primera versión lo cargaba entero en memoria y se caía. La segunda lo leía de a poco, pero no cerraba el archivo cuando había un error, y a los pocos días el servidor no podía abrir ni un archivo más. Leer archivos es fácil; hacerlo bien tiene dos reglas.",
      },
      {
        type: "term",
        term: "Recurso",
        definition: "algo que tu programa toma prestado del sistema y debe devolver: un archivo abierto, una conexión a la base de datos, una conexión de red. Si no lo cierras, se acumula.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un recurso es como un libro de la biblioteca: lo usas todo lo que necesites, pero hay que devolverlo. Si cada lector se olvida de devolver uno, en algún momento la biblioteca se queda sin libros para prestar.",
      },
      { type: "h2", text: "Archivos pequeños: Path y Files" },
      {
        type: "code",
        lang: "java",
        code: `Path ruta = Path.of("datos", "clientes.txt");

String todo = Files.readString(ruta);
List<String> lineas = Files.readAllLines(ruta);
Files.writeString(Path.of("salida.txt"), "hola\\n");
Files.writeString(Path.of("log.txt"), "otra línea\\n",
        StandardOpenOption.CREATE, StandardOpenOption.APPEND);
boolean existe = Files.exists(ruta);`,
      },
      {
        type: "p",
        text: "`Path` representa una ruta y `Files` reúne las operaciones. Son la API moderna, `java.nio.file`, que reemplaza a la vieja clase `File` y da mensajes de error más claros. Estos métodos abren y cierran el archivo por ti, y usan UTF-8 si no indicas otra codificación, así que las tildes y la ñ no se rompen.",
      },
      {
        type: "check",
        question: "Tienes que leer un archivo de configuración de 20 líneas. ¿Qué es lo más simple?",
        options: [
          "`Files.readAllLines(ruta)`.",
          "Abrir un stream de líneas y procesarlo dentro de un try-with-resources.",
          "Leer los bytes uno por uno en un bucle.",
        ],
        answer: 0,
        explanation: "Para archivos pequeños, cargar todo de una vez es lo más claro, y `readAllLines` se ocupa de abrir y cerrar. El procesamiento línea por línea vale la pena cuando el archivo es grande.",
      },
      { type: "h2", text: "try-with-resources: cerrar siempre" },
      {
        type: "term",
        term: "try-with-resources",
        definition: "un `try` que abre recursos entre paréntesis y los cierra automáticamente al terminar el bloque, haya error o no.",
      },
      {
        type: "code",
        lang: "java",
        code: `Path ventas = Path.of("ventas.csv");
long total;
try (Stream<String> lineas = Files.lines(ventas)) {     // se cierra solo
    total = lineas.skip(1)                                // salta el encabezado
            .map(linea -> linea.split(","))
            .mapToLong(campos -> Long.parseLong(campos[2]))
            .sum();
} catch (IOException e) {
    throw new UncheckedIOException("No se pudo leer " + ventas, e);
}`,
      },
      {
        type: "p",
        text: "`Files.lines` no carga el archivo entero: lo lee de a una línea mientras el stream avanza, así que sirve para archivos de gigabytes. A cambio, mantiene el archivo abierto, y por eso va dentro de un try-with-resources. Al salir del bloque, por éxito o por error, Java llama a `close()`.",
      },
      {
        type: "p",
        text: "Funciona con cualquier clase que implemente `AutoCloseable`: conexiones a bases de datos, lectores, clientes de red. Puedes abrir varios recursos separados por `;` y se cierran en orden inverso al de apertura.",
      },
      {
        type: "diagram",
        caption: "Pase lo que pase en el medio, close() se ejecuta antes de seguir.",
        layout: "flow",
        nodes: [
          { label: "Abrir el recurso", sub: "dentro de try (...)" },
          { label: "Usarlo", sub: "puede fallar" },
          { label: "close() automático", highlight: true },
          { label: "Sigue o propaga el error" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `Files.lines(ruta).count()` fuera de un try-with-resources. Funciona en tus pruebas, pero en un servidor que corre durante semanas cada llamada deja un archivo abierto, hasta que el sistema operativo dice basta.",
      },
      { type: "h2", text: "Rutas que vienen de usuarios" },
      {
        type: "p",
        text: "Si tu programa recibe un nombre de archivo desde afuera, por ejemplo en una API de descargas, alguien puede pedir `../../etc/passwd` para salir de la carpeta permitida. Ese ataque se llama **path traversal**. La defensa es normalizar la ruta y verificar que siga dentro de la carpeta base.",
      },
      {
        type: "code",
        lang: "java",
        code: `Path base = Path.of("/srv/descargas").toAbsolutePath().normalize();
Path pedida = base.resolve(nombreDelUsuario).normalize();
if (!pedida.startsWith(base)) {
    throw new SecurityException("Ruta fuera de la carpeta permitida");
}`,
      },
      {
        type: "try",
        prompt: "¿Qué hace el código de arriba si `nombreDelUsuario` es `../secreto.txt`?",
        answer: "`resolve` arma `/srv/descargas/../secreto.txt` y `normalize` lo convierte en `/srv/secreto.txt`. Esa ruta no empieza con `/srv/descargas`, así que se lanza la excepción y el archivo nunca se abre.",
      },
      {
        type: "check",
        question: "Un servicio debe procesar un CSV de 3 GB en un servidor con 512 MB de memoria. ¿Qué enfoque funciona?",
        options: [
          "`Files.readString` y después `split` por saltos de línea, para tener todo a mano.",
          "`Files.lines` dentro de un try-with-resources, procesando línea por línea.",
          "`Files.readAllLines`, que es más rápido y carga el archivo en una lista de líneas.",
        ],
        answer: 1,
        explanation: "`readString` y `readAllLines` cargan los 3 GB en memoria y el proceso se queda sin espacio. `Files.lines` lee de a una línea, así que la memoria usada no depende del tamaño del archivo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora todo tu código vive en pocos archivos y solo usa la biblioteca estándar. Los proyectos reales tienen cientos de archivos y dependen de librerías externas. En la próxima lección vas a organizarlos con Maven y Gradle.",
      },
    ],
    keyTakeaways: [
      "`Path` y `Files` son la forma moderna de trabajar con archivos; usan UTF-8 por defecto.",
      "Todo recurso abierto (archivo, conexión) se cierra con try-with-resources, incluso si hay error.",
      "Para archivos grandes, `Files.lines` lee línea por línea sin cargar todo en memoria.",
      "Normaliza las rutas que vienen de usuarios y verifica que sigan dentro de la carpeta permitida.",
    ],
  },
];

export default lessons;
