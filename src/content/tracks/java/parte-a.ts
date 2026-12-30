import type { Lesson } from "../../types";

/** Java (formato guiado), lecciones 1–8: primeros pasos y pensar en objetos. Plan: docs/curriculum/java.md */
const lessons: Lesson[] = [
  {
    slug: "java-que-es-y-tu-primer-programa",
    title: "Qué es Java y tu primer programa",
    summary: "Cómo un archivo .java se convierte en un programa que corre en cualquier sistema: JDK, javac, bytecode, la JVM y tu primer Hola mundo.",
    skillId: "java",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué hacen el JDK, `javac` y la JVM, y ejecutar tu primer programa en Java.",
    blocks: [
      {
        type: "p",
        text: "Un banco necesita que su sistema de transferencias funcione igual en los servidores Linux del centro de datos, en la laptop con Windows de quien lo programa y en la Mac de quien lo prueba. Escribir un programa distinto para cada sistema sería carísimo. Java nació para resolver justo eso: escribir el programa una vez y ejecutarlo en cualquier lado.",
      },
      {
        type: "p",
        text: "Hoy Java mueve sistemas de bancos, tiendas online, aerolíneas y apps de delivery. En esta lección vas a ver cómo funciona por dentro y vas a ejecutar tu primer programa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un adaptador de enchufe para viajes. Tu cargador (el programa) es siempre el mismo; lo que cambia es el adaptador de cada país (la JVM). Java traduce tu código una vez a un formato intermedio, y en cada sistema hay una JVM que lo hace funcionar en esa máquina. La analogía se queda corta en algo: la JVM, además de adaptar, optimiza tu programa mientras corre.",
      },
      {
        type: "term",
        term: "Bytecode",
        definition: "las instrucciones que produce el compilador de Java. No están escritas para un procesador concreto sino para la JVM, por eso son las mismas en Windows, Linux o macOS.",
      },
      {
        type: "term",
        term: "JVM (Java Virtual Machine)",
        definition: "el programa que lee el bytecode y lo ejecuta en tu computadora. También se encarga de liberar la memoria que tu programa ya no usa.",
      },
      { type: "h2", text: "Del archivo .java al programa corriendo" },
      {
        type: "p",
        text: "Escribes tu código en un archivo que termina en `.java`. El compilador, `javac`, lo revisa y lo traduce a bytecode, que guarda en un archivo `.class`. Después, el comando `java` arranca la JVM, que carga ese bytecode y lo ejecuta.",
      },
      {
        type: "diagram",
        caption: "Compilas una vez con javac; el mismo archivo .class corre en cualquier máquina que tenga una JVM.",
        layout: "flow",
        nodes: [
          { label: "Main.java", sub: "tu código" },
          { label: "javac", sub: "revisa y compila" },
          { label: "Main.class", sub: "bytecode" },
          { label: "JVM", sub: "lo ejecuta", highlight: true },
          { label: "Programa corriendo" },
        ],
      },
      {
        type: "check",
        question: "Compilaste tu programa en una laptop con Windows y obtuviste `Main.class`. Tu equipo quiere ejecutarlo en un servidor Linux. ¿Qué necesitan?",
        options: [
          "Volver a escribir el programa pensando en Linux, porque cada sistema usa otra sintaxis.",
          "Una JVM instalada en el servidor: el mismo `Main.class` sirve.",
          "Compilarlo otra vez con un compilador especial para Linux.",
        ],
        answer: 1,
        explanation: "El bytecode no depende del sistema operativo. Lo único que cambia de una máquina a otra es la JVM, que sí es específica de cada sistema y ya viene preparada para él.",
      },
      { type: "h2", text: "Tu primer programa" },
      {
        type: "code",
        lang: "java",
        code: `// Archivo: Main.java
public class Main {
    public static void main(String[] args) {
        String nombre = "Ana";
        System.out.println("Hola, " + nombre);
    }
}`,
        caption: "El programa más pequeño con la forma clásica que vas a ver en los proyectos de equipo.",
      },
      {
        type: "p",
        text: "Todo el código Java vive dentro de una **clase**; aquí se llama `Main` y tiene que coincidir con el nombre del archivo. El método `main` es la puerta de entrada: la JVM empieza a ejecutar desde ahí. `System.out.println` imprime una línea en la terminal. Las palabras `public` y `static` las vas a entender en las próximas lecciones; por ahora, son parte de la fórmula.",
      },
      {
        type: "code",
        lang: "bash",
        code: `javac Main.java     # compila: genera Main.class
java Main           # arranca la JVM y ejecuta la clase
java Main.java      # atajo: compila en memoria y ejecuta`,
      },
      {
        type: "p",
        text: "El tercer comando es cómodo para probar programas cortos. En proyectos reales nadie compila a mano: de eso se encargan herramientas como Maven o Gradle, que vas a conocer más adelante.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Desde Java 25 un archivo puede ser todavía más corto: `void main() { IO.println(\"Hola\"); }` funciona sin declarar la clase. Es ideal para aprender y para scripts, pero en el código de los equipos vas a ver casi siempre la forma clásica con `public class`.",
      },
      { type: "h2", text: "Qué instalar: el JDK" },
      {
        type: "term",
        term: "JDK (Java Development Kit)",
        definition: "el paquete que instalas para programar en Java. Trae la JVM, la biblioteca estándar de clases y herramientas como `javac` y `jshell`.",
      },
      {
        type: "p",
        text: "Java publica una versión nueva cada seis meses, y cada dos años una de ellas es **LTS** (soporte de largo plazo): recibe parches de seguridad durante años. Las LTS que más vas a ver en empresas son 21 y 25; para un proyecto nuevo, elige una de ellas.",
      },
      {
        type: "p",
        text: "El JDK es gratuito y lo distribuyen varias organizaciones a partir del mismo código abierto, llamado OpenJDK. Eclipse Temurin, Amazon Corretto y Microsoft Build of OpenJDK son prácticamente equivalentes: elige cualquiera.",
      },
      {
        type: "try",
        prompt: "Con el JDK instalado, abre una terminal y escribe `jshell`. Prueba `2 + 3`, después `\"hola\".toUpperCase()` y sal con `/exit`. ¿Para qué te sirve esto frente a crear un archivo?",
        answer: "`jshell` es una consola interactiva incluida en el JDK: evalúa cada línea al instante y muestra el resultado (`5` y `\"HOLA\"`). Sirve para experimentar sin crear archivos ni compilar. Para un programa que vas a guardar y compartir, sí necesitas un archivo `.java`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: tener dos versiones de Java instaladas, compilar con la nueva y ejecutar con una más vieja. El resultado es un `UnsupportedClassVersionError`. Revisa con `java -version` y `javac -version` que las dos coincidan.",
      },
      {
        type: "check",
        question: "Tu programa funciona en tu máquina, pero en la de tu compañera falla con `UnsupportedClassVersionError`. ¿Qué es lo más probable?",
        options: [
          "Su máquina ejecuta una JVM más vieja que el JDK con el que compilaste.",
          "El código tiene un error de sintaxis que solo aparece en otras máquinas.",
          "A su máquina le falta `jshell`.",
        ],
        answer: 0,
        explanation: "Ese error significa que el bytecode fue generado por un Java más nuevo que la JVM que intenta ejecutarlo. Los errores de sintaxis los detecta `javac` al compilar, no aparecen después.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo un archivo `.java` se convierte en un programa que corre. En la próxima lección vas a guardar datos en variables y a ver por qué Java te pide decir de qué tipo es cada una.",
      },
    ],
    keyTakeaways: [
      "`javac` compila tu código a bytecode, y la JVM lo ejecuta en cualquier sistema operativo.",
      "El JDK trae todo lo necesario para programar: la JVM, la biblioteca estándar, `javac` y `jshell`.",
      "Para proyectos nuevos usa una versión LTS (21 o 25) de una distribución de OpenJDK.",
      "Compila y ejecuta con la misma versión de Java para evitar `UnsupportedClassVersionError`.",
    ],
  },
  {
    slug: "java-variables-y-tipos",
    title: "Variables y tipos: primitivos y referencias",
    summary: "Guarda datos con el tipo correcto: int, long, double, boolean, var, la diferencia entre primitivos y referencias y tres trampas con números.",
    skillId: "java",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "declarar variables con el tipo adecuado, usar `var` y evitar las trampas de la división entera, el desbordamiento y el dinero en `double`.",
    blocks: [
      {
        type: "p",
        text: "Una app de delivery calcula el total de un pedido: tres empanadas a $1.250 cada una, más el envío. Si el programa guarda el precio en un tipo que redondea mal, el cliente paga de más o de menos. Java te obliga a decir qué tipo de dato es cada cosa, y eso evita muchos errores antes de ejecutar.",
      },
      {
        type: "term",
        term: "Tipo",
        definition: "la clase de valor que puede guardar una variable: un entero, un número con decimales, un texto, verdadero o falso. Define qué operaciones tienen sentido con ese valor.",
      },
      {
        type: "term",
        term: "Tipado estático",
        definition: "el compilador conoce el tipo de cada variable antes de ejecutar el programa y rechaza lo que no tiene sentido, como restarle un texto a un número.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los envases de una cocina: un frasco para líquidos, una caja para huevos. No guardas sopa en la caja de huevos. Cada variable de Java es un envase con forma fija: si dices que es un `int`, solo caben números enteros.",
      },
      { type: "h2", text: "Declarar variables" },
      {
        type: "code",
        lang: "java",
        code: `int cantidad = 3;                 // número entero
long envioCentavos = 80_000L;     // entero grande; el _ solo ayuda a leer
double distanciaKm = 2.7;         // número con decimales
boolean esPremium = false;        // verdadero o falso
char inicial = 'A';               // un solo carácter
String cliente = "Lucía";         // texto (no es primitivo)

var total = cantidad * 125_000L;  // el compilador deduce que es long`,
      },
      {
        type: "p",
        text: "Cada línea dice el tipo, el nombre y el valor inicial. `int` guarda enteros hasta unos 2.100 millones; `long`, enteros muchísimo más grandes (la `L` final marca el número como `long`). `double` guarda números con decimales y `boolean` guarda `true` o `false`.",
      },
      {
        type: "p",
        text: "`var` no crea una variable «sin tipo»: el compilador deduce el tipo mirando el lado derecho y lo deja fijo. Úsalo cuando el tipo se ve a simple vista; si no se ve, escríbelo para que quien lea tu código no tenga que adivinar.",
      },
      {
        type: "check",
        question: "Escribes `var precio = 10;` y en la línea siguiente `precio = 10.5;`. ¿Qué pasa?",
        options: [
          "Funciona: con `var` la variable acepta cualquier valor, como en JavaScript.",
          "No compila: `var` dedujo `int` y en un `int` no caben decimales.",
          "Compila, pero guarda 10 y descarta el 0,5 sin avisar.",
        ],
        answer: 1,
        explanation: "`var` decide el tipo una sola vez, al declarar. Como `10` es un entero, `precio` es `int` para siempre, y el compilador rechaza asignarle `10.5`.",
      },
      { type: "h2", text: "Primitivos y referencias" },
      {
        type: "term",
        term: "Primitivo",
        definition: "uno de los ocho tipos básicos de Java (`int`, `long`, `double`, `boolean`, `char`, `byte`, `short` y `float`). Guarda el valor directamente y nunca puede ser `null`.",
      },
      {
        type: "p",
        text: "Todo lo que no es primitivo es una **referencia**: la variable no guarda el objeto, sino la dirección donde está. `String`, las listas y tus propias clases son referencias. Una referencia puede valer `null`, que significa «no apunta a nada».",
      },
      {
        type: "p",
        text: "Cada primitivo tiene una versión objeto: `Integer` para `int`, `Long` para `long`, `Double` para `double`. Java convierte entre ambas automáticamente (eso se llama **autoboxing**), y ahí aparece una trampa clásica:",
      },
      {
        type: "code",
        lang: "java",
        code: `Integer descuento = null;   // referencia: puede no tener valor
int aplicado = descuento;   // compila, pero lanza NullPointerException`,
      },
      {
        type: "p",
        text: "La segunda línea compila, pero al ejecutarse falla: Java intenta sacar el `int` de un `Integer` que no existe. Si un valor puede faltar, decide qué hacer en ese caso antes de usarlo.",
      },
      { type: "h2", text: "Tres trampas con números" },
      {
        type: "list",
        items: [
          "**División entera:** `7 / 2` da `3`, porque los dos números son `int`. Escribe `7 / 2.0` si quieres `3.5`.",
          "**Desbordamiento:** si un `int` pasa de su máximo, salta a un número negativo sin avisar. Para contadores o montos grandes usa `long`.",
          "**Dinero en `double`:** algunos decimales no se pueden guardar exactos en `double`. Ahora mismo lo vas a comprobar.",
        ],
      },
      {
        type: "try",
        prompt: "En `jshell`, calcula `0.1 + 0.2` y después `10 + 20` (como si fueran centavos). ¿Cuál de las dos formas usarías para el total de un carrito?",
        answer: "`0.1 + 0.2` da `0.30000000000000004`: `double` guarda los decimales en binario y algunos, como 0,1, no tienen una representación exacta. `10 + 20` da exactamente `30` centavos. Para dinero, guarda centavos en un `long` o usa `BigDecimal`.",
      },
      {
        type: "compare",
        caption: "Tres formas de guardar el precio de un producto",
        columns: ["`double`", "`long` en centavos", "`BigDecimal`"],
        rows: [
          { label: "Exactitud", values: ["Puede redondear mal", "Exacta", "Exacta"] },
          { label: "Facilidad", values: ["Muy simple", "Simple: divides por 100 al mostrar", "Más verbosa"] },
          { label: "Cuándo usarla", values: ["Medidas, distancias, promedios", "Montos en una sola moneda", "Impuestos, tasas y divisiones con redondeo"] },
        ],
      },
      {
        type: "check",
        question: "Un sitio muy popular guarda su contador de visitas en un `int`, y un día el número aparece negativo. ¿Qué pasó?",
        options: [
          "La base de datos se corrompió y devolvió un valor basura al leer el contador.",
          "El contador superó el máximo de `int` y se desbordó: debería ser `long`.",
          "`int` no admite números de más de cuatro cifras y los guarda con signo cambiado.",
        ],
        answer: 1,
        explanation: "Al pasar de su máximo (algo más de 2.100 millones), un `int` vuelve a empezar desde el mínimo negativo, sin lanzar ningún error. Un `long` tiene muchísimo más margen. Si necesitas que el desbordamiento falle en voz alta, `Math.addExact` lanza una excepción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes números y valores lógicos. El tipo que más vas a usar, sin embargo, es el texto: en la próxima lección vas a ver cómo funciona `String` y por qué compararlo con `==` es un error clásico.",
      },
    ],
    keyTakeaways: [
      "Cada variable de Java tiene un tipo fijo que el compilador verifica antes de ejecutar.",
      "`var` deduce el tipo del lado derecho, pero la variable sigue teniendo un tipo fijo.",
      "Los primitivos guardan el valor y nunca son `null`; las referencias apuntan a objetos y pueden serlo.",
      "Cuidado con la división entera y el desbordamiento, y nunca guardes dinero en `double`.",
    ],
  },
  {
    slug: "java-strings-y-texto",
    title: "Texto en Java: String, comparación y text blocks",
    summary: "Trabaja con texto sin errores: por qué se compara con equals y no con ==, cómo armar mensajes con formatted y escribir textos largos con text blocks.",
    skillId: "java",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "comparar textos sin errores, armar mensajes con `formatted` y escribir textos de varias líneas con text blocks.",
    blocks: [
      {
        type: "p",
        text: "Un sistema de login compara el rol del usuario con «admin» para mostrarle el panel de administración. En las pruebas funciona, pero en producción a veces no deja entrar a un administrador real. El culpable es una sola línea: comparar textos con `==`.",
      },
      {
        type: "term",
        term: "String",
        definition: "el tipo de Java para guardar texto, como un nombre o un mensaje. Es un objeto (una referencia), no un primitivo.",
      },
      {
        type: "term",
        term: "Inmutable",
        definition: "que no se puede modificar después de creado. Cualquier «cambio» sobre un `String` en realidad crea un texto nuevo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `String` es como un mensaje impreso: no puedes borrarle una letra. Si quieres otro texto, imprimes una hoja nueva. Por eso `nombre.toUpperCase()` no cambia `nombre`: te devuelve una hoja nueva escrita en mayúsculas.",
      },
      { type: "h2", text: "Comparar textos: equals, no ==" },
      {
        type: "p",
        text: "Como `String` es una referencia, `==` pregunta si dos variables apuntan **al mismo objeto**, no si tienen las mismas letras. Dos textos iguales pueden ser objetos distintos, por ejemplo uno escrito en tu código y otro leído de un formulario.",
      },
      {
        type: "code",
        lang: "java",
        code: `String rol = leerRolDelFormulario();   // devuelve "admin" al ejecutar

boolean mismoObjeto = rol == "admin";           // puede dar false
boolean mismasLetras = rol.equals("admin");     // true
boolean seguro = "admin".equals(rol);           // tampoco falla si rol es null
boolean sinMayusculas = rol.equalsIgnoreCase("ADMIN");  // true`,
      },
      {
        type: "p",
        text: "`equals` compara letra por letra. La tercera forma es un buen hábito: si pones primero el texto fijo, no hay `NullPointerException` aunque `rol` haya llegado vacío (`null`). Simplemente da `false`.",
      },
      {
        type: "check",
        question: "Lees de un archivo la palabra `pagado` y la guardas en la variable `estado`. ¿Qué expresión te dice con seguridad si el pedido está pagado?",
        options: [
          "`estado == \"pagado\"`",
          "`\"pagado\".equals(estado)`",
          "`estado.toString() == \"pagado\"`",
        ],
        answer: 1,
        explanation: "`equals` compara el contenido, y con el texto fijo adelante tampoco falla si `estado` es `null`. `==` compara si son el mismo objeto, y un texto leído de un archivo casi nunca lo es. Un solo `=` no compara: asigna.",
      },
      { type: "h2", text: "Armar y transformar textos" },
      {
        type: "code",
        lang: "java",
        code: `String nombre = "  Lucía Pérez ";
String limpio = nombre.strip();                  // "Lucía Pérez"
String saludo = "Hola, %s. Tienes %d pedidos".formatted(limpio, 3);
boolean vacio = "   ".isBlank();                 // true
String[] partes = "ana,beto,caro".split(",");    // tres textos
int largo = limpio.length();                     // 11`,
      },
      {
        type: "p",
        text: "`strip` quita los espacios de los extremos. `formatted` reemplaza cada `%s` (texto) y `%d` (entero) por los valores que le pasas, en orden. `isBlank` dice si el texto está vacío o solo tiene espacios, y `split` lo corta en pedazos cada vez que encuentra el separador.",
      },
      {
        type: "p",
        text: "Si tienes que pegar muchos textos dentro de un bucle (los vas a ver en la próxima lección), usa `StringBuilder`: va agregando con `append` sobre el mismo objeto, en lugar de crear un `String` nuevo en cada vuelta.",
      },
      {
        type: "try",
        prompt: "Tienes `String email = \"  Ana@Correo.com \";`. ¿Qué métodos encadenarías para guardarlo sin espacios y en minúsculas?",
        answer: "`email = email.strip().toLowerCase(Locale.ROOT);`. `strip` quita los espacios y `toLowerCase` pasa todo a minúsculas; `Locale.ROOT` evita sorpresas en computadoras configuradas en idiomas con reglas especiales, como el turco. Fíjate en que hay que volver a asignar `email`: el texto original no cambia.",
      },
      { type: "h2", text: "Textos largos: text blocks" },
      {
        type: "p",
        text: "Una consulta SQL o un JSON de varias líneas, escrito con comillas normales, se llena de `\\n` y de signos `+`. Los **text blocks** empiezan y terminan con tres comillas dobles y respetan los saltos de línea tal como los escribes.",
      },
      {
        type: "code",
        lang: "java",
        code: `String consulta = """
        SELECT id, nombre
        FROM clientes
        WHERE activo = true
        """;`,
        caption: "Java quita la sangría común a todas las líneas, así el texto queda alineado a la izquierda.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: escribir `texto.toUpperCase();` y esperar que `texto` cambie. Como los `String` son inmutables, el resultado se pierde si no lo guardas: `texto = texto.toUpperCase();`.",
      },
      {
        type: "check",
        question: "Este código imprime `ana` en minúsculas: `String n = \"ana\"; n.toUpperCase(); System.out.println(n);`. ¿Por qué?",
        options: [
          "Porque `toUpperCase` solo funciona dentro de `jshell`, no en un programa compilado.",
          "Porque `toUpperCase` devuelve un `String` nuevo y el código no lo guardó.",
          "Porque `println` siempre imprime los textos en minúsculas, salvo que uses `printf`.",
        ],
        answer: 1,
        explanation: "Los `String` no cambian nunca. `toUpperCase` crea un texto nuevo, `ANA`, pero como nadie lo guarda en una variable, se descarta. `n` sigue apuntando a `ana`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con números y textos ya puedes guardar casi cualquier dato. Ahora falta que tu programa tome decisiones y repita trabajo: en la próxima lección vas a usar `if`, el `switch` moderno y los bucles.",
      },
    ],
    keyTakeaways: [
      "`String` es inmutable: sus métodos devuelven un texto nuevo que tienes que guardar.",
      "Compara textos con `equals` (mejor `\"fijo\".equals(variable)`), nunca con `==`.",
      "`strip`, `formatted`, `isBlank` y `split` resuelven la mayoría de las tareas con texto.",
      "Los text blocks (tres comillas) son la forma clara de escribir SQL o JSON de varias líneas.",
    ],
  },
  {
    slug: "java-decisiones-y-bucles",
    title: "Decisiones y bucles: if, switch y for",
    summary: "Haz que tu programa decida y repita: if con condiciones combinadas, enums, el switch moderno con flechas y los bucles for, for-each y while.",
    skillId: "java",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "tomar decisiones con `if` y el `switch` moderno, usar enums y repetir trabajo con `for` y `while`.",
    blocks: [
      {
        type: "p",
        text: "Un cine calcula el precio de la entrada: los menores pagan la mitad, los lunes hay descuento y los fines de semana cuesta más. Al cerrar el día, además, tiene que recorrer todas las ventas para sumar la recaudación. Decidir y repetir: con esas dos herramientas se escribe casi cualquier programa.",
      },
      { type: "h2", text: "Decidir con if" },
      {
        type: "code",
        lang: "java",
        code: `int edad = 70;
boolean esLunes = true;
long precio = 8_000;

if (edad < 12) {
    precio = precio / 2;
} else if (esLunes && edad >= 65) {
    precio = 5_000;
} else if (esLunes) {
    precio = 6_000;
}`,
      },
      {
        type: "p",
        text: "La condición va entre paréntesis y tiene que dar un `boolean`. `&&` significa «y», `||` significa «o» y `!` niega. Java revisa los `else if` en orden y ejecuta solo el primero que se cumple; si ninguno se cumple, `precio` queda como estaba.",
      },
      {
        type: "term",
        term: "Cortocircuito",
        definition: "cuando Java deja de evaluar una condición con `&&` o `||` porque ya sabe el resultado. Así, en `usuario != null && usuario.esPremium()`, si `usuario` es `null`, la segunda parte ni se ejecuta.",
      },
      {
        type: "check",
        question: "Con el código de arriba, ¿cuánto paga una persona de 70 años un lunes?",
        options: ["4.000", "5.000", "6.000", "8.000"],
        answer: 1,
        explanation: "La primera condición (`edad < 12`) es falsa. La segunda (`esLunes && edad >= 65`) es verdadera, así que `precio` pasa a 5.000 y Java ya no mira la tercera, aunque también se cumpliría.",
      },
      { type: "h2", text: "Enums y el switch moderno" },
      {
        type: "term",
        term: "Enum",
        definition: "un tipo con una lista cerrada de valores posibles, como los días de la semana o los estados de un pedido. El compilador no deja usar un valor que no esté en la lista.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un enum es como el panel de una máquina expendedora: solo puedes apretar los botones que existen. No hay forma de pedir un producto que no está en el panel, y si la máquina suma uno nuevo, aparece un botón más.",
      },
      {
        type: "code",
        lang: "java",
        code: `enum Dia { LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO, DOMINGO }

Dia dia = Dia.SABADO;
long precio = switch (dia) {
    case LUNES -> 6_000;
    case SABADO, DOMINGO -> 10_000;
    case MARTES, MIERCOLES, JUEVES, VIERNES -> 8_000;
};`,
      },
      {
        type: "p",
        text: "Este `switch` es una **expresión**: produce un valor que guardas en `precio`. Cada caso usa una flecha `->` y nunca «se cae» al siguiente. Como cubre todos los días, no necesita `default`: si mañana agregas un valor al enum, el compilador te marca el `switch` que no lo maneja.",
      },
      {
        type: "compare",
        caption: "El switch antiguo frente al moderno",
        columns: ["`case X:` con `break`", "`case X ->`"],
        rows: [
          { label: "Si olvidas el `break`", values: ["Sigue ejecutando el caso siguiente", "No existe ese problema"] },
          { label: "Devuelve un valor", values: ["No", "Sí, es una expresión"] },
          { label: "Casos sin cubrir", values: ["Pasan en silencio", "Con enums, no compila si falta alguno"] },
        ],
      },
      { type: "h2", text: "Repetir con for y while" },
      {
        type: "term",
        term: "Arreglo (array)",
        definition: "una fila de casilleros de tamaño fijo, todos del mismo tipo y numerados desde 0. En `ventas[0]` está el primer elemento.",
      },
      {
        type: "code",
        lang: "java",
        code: `long[] ventas = {8_000, 6_000, 10_000};

long total = 0;
for (long venta : ventas) {                 // for-each: cada elemento
    total += venta;
}

for (int i = 0; i < ventas.length; i++) {   // for clásico: con posición
    System.out.println("Venta " + (i + 1) + ": " + ventas[i]);
}

int intentos = 0;
while (intentos < 3 && !conectar()) {       // mientras falle, reintenta
    intentos++;
}`,
      },
      {
        type: "p",
        text: "El **for-each** es el más usado: recorre cada elemento sin que manejes posiciones. El `for` clásico sirve cuando necesitas el número de vuelta. `while` repite mientras la condición sea verdadera; encaja cuando no sabes de antemano cuántas vueltas hará, como reintentar una conexión con un método `conectar()` que devuelve si funcionó.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los índices empiezan en 0: en un arreglo de 3 elementos, el último es `ventas[2]`. Escribir `i <= ventas.length` en lugar de `i < ventas.length` lanza `ArrayIndexOutOfBoundsException` en la última vuelta.",
      },
      {
        type: "try",
        prompt: "Escribe un for-each que cuente cuántas ventas del arreglo `ventas` superan los 7.000.",
        answer: "`int caras = 0; for (long v : ventas) { if (v > 7_000) caras++; }`. Al terminar, `caras` vale 2: las ventas de 8.000 y 10.000. `caras++` es la forma corta de sumarle 1.",
      },
      {
        type: "check",
        question: "Un programa reintenta enviar un correo hasta que salga bien, como máximo 5 veces. ¿Qué bucle encaja mejor?",
        options: [
          "Un for-each sobre un arreglo de 5 elementos, que termina después del quinto intento.",
          "Un `while` que combine el contador de intentos y el resultado del envío.",
          "Un `switch` con 5 casos, uno por cada intento de envío del correo.",
        ],
        answer: 1,
        explanation: "No sabes cuántas vueltas hará: puede salir bien en la primera. `while` repite mientras se cumplan las dos cosas (quedan intentos y todavía falló). Un `switch` decide entre opciones, no repite.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tu programa decide y repite. Pronto vas a notar que copias el mismo cálculo en varios lugares. En la próxima lección vas a darle nombre a cada tarea con métodos, para que cada regla viva en un solo lugar.",
      },
    ],
    keyTakeaways: [
      "`if` y `else if` se evalúan en orden y se ejecuta solo el primer caso que se cumple.",
      "`&&` y `||` cortocircuitan: revisa primero que algo no sea `null` y después úsalo.",
      "El `switch` con flechas devuelve un valor y, con enums, obliga a cubrir todos los casos.",
      "Usa for-each para recorrer, `for` clásico si necesitas la posición y `while` si no sabes cuántas vueltas habrá.",
    ],
  },
  {
    slug: "java-metodos",
    title: "Métodos: dividir el programa en piezas",
    summary: "Escribe métodos con parámetros y return, entiende que Java pasa copias de los argumentos y usa la sobrecarga y buenos nombres.",
    skillId: "java",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "escribir métodos con parámetros y valor de retorno, y predecir qué pasa con los argumentos que les pasas.",
    blocks: [
      {
        type: "p",
        text: "Tu programa del cine ya calcula precios, pero el mismo cálculo aparece copiado en tres lugares: la taquilla, la app y el reporte del día. Un día cambia el descuento de los lunes y alguien actualiza dos copias y se olvida de la tercera. Los métodos existen para que cada regla viva en un solo lugar.",
      },
      {
        type: "term",
        term: "Método",
        definition: "un bloque de código con nombre que hace una tarea concreta. Lo escribes una vez y lo llamas desde donde lo necesites.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un método es como una receta con nombre, por ejemplo «salsa de tomate». Le das ingredientes (los parámetros), sigue sus pasos y te entrega un resultado. Quien la usa no necesita conocer los pasos: le alcanza con saber qué ingredientes pide y qué devuelve.",
      },
      { type: "h2", text: "Anatomía de un método" },
      {
        type: "code",
        lang: "java",
        code: `public class Cine {
    static long precioEntrada(int edad, boolean esLunes) {
        if (edad < 12) return 4_000;
        return esLunes ? 6_000 : 8_000;
    }

    public static void main(String[] args) {
        long ana = precioEntrada(30, true);    // 6000
        long tomi = precioEntrada(8, false);   // 4000
        System.out.println(ana + tomi);        // 10000
    }
}`,
      },
      {
        type: "p",
        text: "La línea `static long precioEntrada(int edad, boolean esLunes)` es la **firma**: dice que el método devuelve un `long`, se llama `precioEntrada` y pide dos datos. `return` entrega el resultado y termina el método en ese momento. Un método que no devuelve nada se declara `void`, como `main`.",
      },
      {
        type: "p",
        text: "`condicion ? a : b` es el **operador ternario**: vale `a` si la condición es verdadera y `b` si no. Y `static`, por ahora, significa que puedes llamar al método sin crear un objeto; en la próxima lección vas a ver qué cambia sin esa palabra.",
      },
      {
        type: "term",
        term: "Parámetro",
        definition: "una variable que el método recibe al ser llamado. En `precioEntrada(30, true)`, los valores 30 y `true` son los argumentos que llenan los parámetros `edad` y `esLunes`.",
      },
      {
        type: "check",
        question: "¿Qué imprime `System.out.println(precioEntrada(10, true));`?",
        options: ["4000", "6000", "8000"],
        answer: 0,
        explanation: "La primera línea del método revisa la edad: como 10 es menor que 12, devuelve 4.000 y termina ahí. El descuento de los lunes nunca llega a evaluarse.",
      },
      { type: "h2", text: "Java pasa copias" },
      {
        type: "p",
        text: "Cuando llamas a un método, Java le pasa una **copia** del valor de cada argumento. Con primitivos eso es simple: si el método cambia su parámetro, tu variable original no se entera.",
      },
      {
        type: "p",
        text: "Con referencias, lo que se copia es la dirección del objeto. El método no puede hacer que tu variable apunte a otro objeto, pero sí puede modificar el objeto al que apuntan los dos.",
      },
      {
        type: "code",
        lang: "java",
        code: `// Dentro de una clase, como Cine
static void duplicar(int n) { n = n * 2; }
static void ponerEnCero(int[] numeros) { numeros[0] = 0; }

int x = 5;
duplicar(x);            // x sigue valiendo 5

int[] datos = {7, 8};
ponerEnCero(datos);     // datos[0] ahora es 0: el arreglo es el mismo`,
      },
      {
        type: "diagram",
        caption: "El método recibe una copia de la dirección: las dos variables apuntan al mismo arreglo.",
        layout: "flow",
        nodes: [
          { label: "datos (tu variable)", sub: "dirección del arreglo" },
          { label: "numeros (parámetro)", sub: "copia de la dirección" },
          { label: "Arreglo {7, 8}", sub: "un solo objeto", highlight: true },
        ],
      },
      { type: "h2", text: "Sobrecarga y buenos nombres" },
      {
        type: "p",
        text: "Puedes tener varios métodos con el mismo nombre si reciben parámetros distintos; eso se llama **sobrecarga**. Por ejemplo, un `precioEntrada(int edad)` podría asumir que no es lunes y llamar a la versión de dos parámetros con `false`.",
      },
      {
        type: "list",
        items: [
          "Un método, una tarea: si el nombre necesita una «y», probablemente son dos métodos.",
          "Nombres con un verbo, en `camelCase`: `calcularTotal`, `enviarCorreo`.",
          "Pocos parámetros: más de cuatro suele indicar que falta agrupar datos en un objeto.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe un método `static boolean esPar(int n)` y úsalo para imprimir si 14 es par.",
        answer: "`static boolean esPar(int n) { return n % 2 == 0; }` y después `System.out.println(esPar(14));`, que imprime `true`. El operador `%` da el resto de la división: si al dividir por 2 el resto es 0, el número es par.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: declarar que un método devuelve `long` y olvidar el `return` en algún camino, por ejemplo dentro de un `if` sin `else`. El compilador lo rechaza con «missing return statement»: revisa que todos los caminos devuelvan algo.",
      },
      {
        type: "check",
        question: "El método `static void sumarUno(int contador) { contador++; }` se llama con tu variable `visitas`, que vale 10. ¿Cuánto vale `visitas` después?",
        options: [
          "11, porque el método suma uno a la variable",
          "10, porque el método trabajó sobre una copia",
          "0, porque el método es `void` y no devuelve nada",
        ],
        answer: 1,
        explanation: "`contador` es una copia del valor de `visitas`. Sumarle 1 a la copia no toca el original. Si quieres el nuevo valor, el método debe devolverlo (`return contador + 1;`) y tú guardarlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los métodos ordenan el código, pero los datos siguen sueltos. En la próxima lección vas a juntar datos y métodos en una clase, y vas a ver cómo un objeto puede proteger sus propias reglas.",
      },
    ],
    keyTakeaways: [
      "Un método tiene firma (tipo de retorno, nombre y parámetros) y un cuerpo; `return` entrega el resultado.",
      "Java siempre pasa copias: de los valores primitivos y de las direcciones de los objetos.",
      "Un método puede modificar un objeto que recibe, pero no la variable de quien lo llamó.",
      "Nombres con verbo, una tarea por método y pocos parámetros hacen el código fácil de leer.",
    ],
  },
  {
    slug: "java-clases-y-objetos",
    title: "Clases y objetos: datos que se cuidan solos",
    summary: "Crea tu primera clase: campos privados, un constructor que valida, métodos con significado y qué cambian final y static.",
    skillId: "java",
    level: "principiante",
    minutes: 8,
    module: "Pensar en objetos",
    objective: "escribir una clase con campos privados, un constructor que valida y métodos con significado de negocio.",
    blocks: [
      {
        type: "p",
        text: "Una billetera virtual guarda el saldo de cada usuario. Si cualquier parte del programa puede escribir `saldo = -5000`, tarde o temprano alguien lo hará por error, y la app mostrará un saldo imposible. La idea de las clases es que los datos se cuiden solos: solo cambian a través de operaciones que respetan las reglas.",
      },
      {
        type: "term",
        term: "Clase",
        definition: "el molde que describe qué datos guarda una cosa y qué se puede hacer con ella. Por ejemplo, la clase `Cuenta`.",
      },
      {
        type: "term",
        term: "Objeto",
        definition: "una cosa concreta creada a partir de una clase con `new`: la cuenta de Ana, la cuenta de Beto. Cada objeto tiene sus propios datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La clase es el plano de una casa y los objetos son las casas construidas con ese plano. Todas tienen la misma distribución, pero cada una tiene sus propios muebles: pintar la cocina de una no cambia las demás.",
      },
      { type: "h2", text: "Tu primera clase" },
      {
        type: "code",
        lang: "java",
        code: `public class Cuenta {
    private final String titular;
    private long saldoCentavos;
    public Cuenta(String titular, long saldoInicial) {
        if (saldoInicial < 0) throw new IllegalArgumentException("saldo negativo");
        this.titular = titular;
        this.saldoCentavos = saldoInicial;
    }
    public void retirar(long monto) {
        if (monto <= 0 || monto > saldoCentavos) throw new IllegalArgumentException("monto inválido");
        saldoCentavos -= monto;
    }
    public long saldo() { return saldoCentavos; }
    public String titular() { return titular; }
}`,
      },
      {
        type: "p",
        text: "Los **campos** (`titular` y `saldoCentavos`) son los datos de cada objeto. El **constructor** es el método con el mismo nombre que la clase: se ejecuta al crear el objeto y verifica que arranque en un estado correcto. `throw new IllegalArgumentException(...)` corta la operación con un error; lo verás a fondo en la lección de excepciones.",
      },
      {
        type: "p",
        text: "`this.titular` significa «el campo `titular` de este objeto», para distinguirlo del parámetro que se llama igual. Los métodos sin `static`, como `retirar`, trabajan sobre un objeto concreto: se llaman con `cuenta.retirar(...)`.",
      },
      {
        type: "code",
        lang: "java",
        code: `var cuentaAna = new Cuenta("Ana", 10_000);
cuentaAna.retirar(3_000);
System.out.println(cuentaAna.saldo());   // 7000
cuentaAna.saldoCentavos = -5;            // no compila: el campo es private`,
      },
      {
        type: "check",
        question: "La cuenta de Ana tiene 7.000 de saldo y alguien llama a `cuentaAna.retirar(50_000)`. ¿Qué pasa?",
        options: [
          "El saldo queda en -43.000 y la cuenta en rojo.",
          "Se lanza un error y el saldo sigue en 7.000.",
          "El saldo queda en 0 y se retira solo lo que había.",
        ],
        answer: 1,
        explanation: "`retirar` valida antes de modificar: como el monto supera el saldo, lanza la excepción y la línea que resta nunca se ejecuta. El objeto protege su regla de no quedar en negativo.",
      },
      { type: "h2", text: "Encapsular: private por defecto" },
      {
        type: "term",
        term: "Encapsular",
        definition: "esconder los datos de un objeto y permitir cambiarlos solo mediante métodos que respetan sus reglas.",
      },
      {
        type: "list",
        items: [
          "`private`: solo la propia clase. Es lo que deberías elegir para los campos.",
          "Sin modificador: visible para las clases del mismo paquete (la misma carpeta de código).",
          "`protected`: el paquete y las clases que heredan de esta.",
          "`public`: cualquiera. Todo lo público es una promesa que después cuesta cambiar.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: generar un getter y un setter para cada campo por costumbre. Un `setSaldo(long)` público deja que cualquiera ponga un saldo negativo y anula toda la protección. Ofrece operaciones con significado, como `depositar` y `retirar`, en lugar de setters genéricos.",
      },
      { type: "h2", text: "final y static" },
      {
        type: "p",
        text: "`final` en un campo significa que se asigna una sola vez, en el constructor: el titular de una cuenta no cambia. `static` significa que el miembro pertenece a la clase y no a cada objeto. Sirve para constantes, como `static final long LIMITE_DIARIO = 500_000;`, y para métodos utilitarios que no necesitan datos de ningún objeto.",
      },
      {
        type: "compare",
        caption: "Miembros de cada objeto frente a miembros static",
        columns: ["Sin `static`", "Con `static`"],
        rows: [
          { label: "Pertenece a", values: ["Cada objeto: cada cuenta tiene su saldo", "La clase: un único valor compartido"] },
          { label: "Se usa así", values: ["`cuentaAna.saldo()`", "`Cuenta.LIMITE_DIARIO`"] },
          { label: "Uso típico", values: ["Los datos de negocio", "Constantes y utilidades"] },
        ],
      },
      {
        type: "try",
        prompt: "Agrega a `Cuenta` un método `depositar(long monto)` que rechace montos de cero o negativos.",
        answer: "`public void depositar(long monto) { if (monto <= 0) throw new IllegalArgumentException(\"monto inválido\"); saldoCentavos += monto; }`. Primero validas y después cambias el estado: así el objeto nunca queda a medio modificar.",
      },
      {
        type: "check",
        question: "Un equipo guarda en un campo `static` el carrito de compras «del usuario actual». ¿Qué pasa cuando dos personas compran a la vez?",
        options: [
          "Nada: cada objeto tiene su propia copia del campo `static`, una por cada sesión.",
          "Comparten el mismo carrito, porque un campo `static` es uno solo para la clase.",
          "El programa no compila, porque un campo `static` no puede guardar un carrito.",
        ],
        answer: 1,
        explanation: "Un campo `static` existe una sola vez, no una por objeto. Todo lo que dependa de cada usuario (su carrito, su sesión) tiene que vivir en campos normales de un objeto propio de ese usuario.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Una clase sola resuelve un problema. Pero muchas veces quieres que distintas clases se usen de la misma forma: avisar por correo o por WhatsApp sin cambiar el resto del código. Para eso están las interfaces.",
      },
    ],
    keyTakeaways: [
      "Una clase define datos y operaciones; cada objeto creado con `new` tiene sus propios datos.",
      "El constructor valida que el objeto nazca en un estado correcto.",
      "Encapsular es proteger reglas: campos `private` y métodos con significado de negocio.",
      "`final` impide reasignar un campo; `static` hace que pertenezca a la clase y no a cada objeto.",
    ],
  },
  {
    slug: "java-interfaces-herencia-y-composicion",
    title: "Interfaces, herencia y composición",
    summary: "Usa interfaces para que distintas clases se usen igual, entiende el polimorfismo y la herencia, y aprende por qué conviene preferir la composición.",
    skillId: "java",
    level: "principiante",
    minutes: 9,
    module: "Pensar en objetos",
    objective: "definir una interfaz, implementarla de varias formas y decidir entre herencia y composición para un caso concreto.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online avisa a sus clientes cuando el pedido sale: hoy por correo, mañana quizás por WhatsApp, y en las pruebas no debería mandar nada real. Si el código de los pedidos está atado al correo, cada cambio obliga a tocarlo. Las interfaces permiten que ese código diga «avisa al cliente» sin saber cómo se hace.",
      },
      {
        type: "term",
        term: "Interfaz",
        definition: "un contrato que dice qué operaciones ofrece un tipo, sin decir cómo se hacen. Las clases que la implementan se comprometen a cumplirlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un enchufe de pared es una interfaz: define la forma y el voltaje. Lo que conectes (una lámpara, un cargador, una licuadora) decide qué hace con la electricidad. La pared no necesita saber qué aparato tiene enchufado.",
      },
      { type: "h2", text: "Una interfaz, varias implementaciones" },
      {
        type: "code",
        lang: "java",
        code: `public interface Notificador {
    void enviar(String destino, String mensaje);
}

public class NotificadorCorreo implements Notificador {
    @Override
    public void enviar(String destino, String mensaje) {
        System.out.println("Correo a " + destino + ": " + mensaje);
    }
}

public class NotificadorFalso implements Notificador {   // para pruebas
    @Override public void enviar(String destino, String mensaje) { }
}`,
      },
      {
        type: "p",
        text: "`implements Notificador` es la promesa de tener el método `enviar`. `@Override` le pide al compilador que verifique que de verdad estás cumpliendo un método del contrato: si escribes mal el nombre o los parámetros, no compila.",
      },
      {
        type: "term",
        term: "Polimorfismo",
        definition: "que una variable de tipo `Notificador` pueda guardar cualquier implementación, y que al llamar a `enviar` se ejecute la versión del objeto real.",
      },
      {
        type: "code",
        lang: "java",
        code: `Notificador aviso = new NotificadorCorreo();
aviso.enviar("ana@correo.com", "Tu pedido salió");   // versión de correo
aviso = new NotificadorFalso();
aviso.enviar("ana@correo.com", "Tu pedido salió");   // no hace nada`,
      },
      {
        type: "check",
        question: "Tienes `Notificador n = new NotificadorWhatsapp();` y llamas a `n.enviar(...)`. ¿Qué versión de `enviar` se ejecuta?",
        options: [
          "La de la interfaz `Notificador`, que no tiene código.",
          "La de `NotificadorWhatsapp`, porque es el objeto real.",
          "Ninguna: hay que declarar la variable como `NotificadorWhatsapp` para poder llamarla.",
        ],
        answer: 1,
        explanation: "El tipo de la variable dice qué métodos puedes llamar; el objeto real decide qué código corre. Eso es el polimorfismo: el resto del programa trabaja con `Notificador` sin saber cuál hay detrás.",
      },
      { type: "h2", text: "Herencia: extender una clase" },
      {
        type: "p",
        text: "Con `extends`, una clase hereda los campos y métodos de otra y puede redefinir algunos. Una clase solo puede heredar de **una** clase, pero puede implementar muchas interfaces.",
      },
      {
        type: "code",
        lang: "java",
        code: `public class Envio {
    public long costo(double km) { return 1_000 + Math.round(km * 300); }
}

public class EnvioExpress extends Envio {
    @Override
    public long costo(double km) { return super.costo(km) * 2; }
}`,
      },
      {
        type: "p",
        text: "`super.costo(km)` llama a la versión de la clase padre y `EnvioExpress` la duplica. Parece cómodo, y en casos pequeños lo es. Pero la herencia ata fuerte: si alguien cambia `Envio`, puede romper `EnvioExpress` sin haberla tocado.",
      },
      { type: "h2", text: "Preferir composición" },
      {
        type: "term",
        term: "Composición",
        definition: "construir un objeto a partir de otros que recibe y usa, en lugar de heredar de ellos. Es una relación «tiene un» en lugar de «es un».",
      },
      {
        type: "code",
        lang: "java",
        code: `public class ServicioPedidos {
    private final Notificador notificador;   // tiene un notificador

    public ServicioPedidos(Notificador notificador) {
        this.notificador = notificador;
    }

    public void despachar(String email, String idPedido) {
        notificador.enviar(email, "Tu pedido " + idPedido + " salió");
    }
}`,
      },
      {
        type: "p",
        text: "`ServicioPedidos` no hereda de nadie: recibe su notificador por el constructor. En producción le pasas el de correo; en las pruebas, el falso. Cambiar a WhatsApp no toca ni una línea de esta clase.",
      },
      {
        type: "compare",
        caption: "Herencia frente a composición",
        columns: ["Herencia (`extends`)", "Composición"],
        rows: [
          { label: "Relación", values: ["«Es un»: un envío express es un envío", "«Tiene un»: el servicio tiene un notificador"] },
          { label: "Cambiar el comportamiento", values: ["Requiere otra subclase", "Pasas otro objeto"] },
          { label: "Acoplamiento", values: ["Alto: depende del código del padre", "Bajo: depende solo de la interfaz"] },
          { label: "Cuándo usarla", values: ["Jerarquías pequeñas pensadas para eso", "La opción por defecto"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si una clase no fue pensada para heredarse, márcala `final`: nadie podrá extenderla por accidente. Las interfaces, además, pueden tener métodos `default` con código, útiles para sumar operaciones sin romper a las clases que ya las implementan.",
      },
      {
        type: "check",
        question: "Quieres avisar los pedidos por correo, WhatsApp o SMS, y elegir el canal al arrancar la app. ¿Qué diseño es más flexible?",
        options: [
          "Una clase `Pedido` con tres subclases: `PedidoCorreo`, `PedidoWhatsapp` y `PedidoSms`.",
          "Una interfaz `Notificador` con tres implementaciones, que el servicio recibe por el constructor.",
          "Un `if` en cada método que pregunte qué canal usar, leyendo la configuración cada vez.",
        ],
        answer: 1,
        explanation: "Con composición e interfaces, el canal es una pieza intercambiable. Las subclases mezclan dos ideas (pedido y canal) y se multiplican; los `if` repartidos obligan a tocar muchos lugares cuando aparece un canal nuevo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora tus objetos tienen comportamiento. Muchos otros solo transportan datos: una dirección, un monto, una respuesta. En la próxima lección vas a conocer los records y cómo decide Java si dos objetos son iguales.",
      },
    ],
    keyTakeaways: [
      "Una interfaz define qué se puede hacer; cada clase que la implementa decide cómo.",
      "Polimorfismo: el tipo de la variable dice qué puedes llamar y el objeto real decide qué código corre.",
      "La herencia (`extends`) reutiliza código, pero acopla fuerte a la clase padre.",
      "Prefiere composición: recibe colaboradores por el constructor y podrás cambiarlos sin tocar tu clase.",
    ],
  },
  {
    slug: "java-records-e-igualdad",
    title: "Records e igualdad: equals y hashCode",
    summary: "Cuándo dos objetos son iguales en Java, el contrato entre equals y hashCode, y cómo los records crean clases de datos inmutables en una línea.",
    skillId: "java",
    level: "intermedio",
    minutes: 8,
    module: "Pensar en objetos",
    objective: "modelar datos con `record`, validar en su constructor compacto y explicar cuándo dos objetos son «iguales» en Java.",
    blocks: [
      {
        type: "p",
        text: "Un sistema de envíos guarda direcciones. Dos clientes cargan exactamente la misma dirección y el sistema dice que son distintas; además, al guardarlas en un conjunto para quitar duplicados, quedan las dos. El problema no es la dirección: es cómo decide Java si dos objetos son «iguales».",
      },
      { type: "h2", text: "Mismo objeto o mismos datos" },
      {
        type: "p",
        text: "En una clase que escribes tú, `==` y `equals` preguntan por defecto lo mismo: ¿es **el mismo objeto**? Dos objetos con datos idénticos, creados con dos `new`, son distintos. Para que se comparen por contenido, la clase tiene que redefinir `equals`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Dos billetes de mil pesos son «iguales» para pagar, aunque sean dos papeles con números de serie distintos. `==` mira el número de serie; un `equals` bien escrito mira el valor. Tú decides qué significa «igual» en tu problema.",
      },
      {
        type: "term",
        term: "hashCode",
        definition: "un número que resume el contenido de un objeto. `HashMap` y `HashSet` lo usan para saber en qué «cajón» guardarlo y buscarlo rápido.",
      },
      {
        type: "p",
        text: "La regla de oro: si dos objetos son iguales según `equals`, tienen que devolver el mismo `hashCode`. Si redefines `equals` y olvidas `hashCode`, un `HashSet` puede guardar duplicados o no encontrar un objeto que sí está.",
      },
      {
        type: "check",
        question: "Redefiniste `equals` en `Direccion` para comparar calle y número, pero no `hashCode`. Guardas dos direcciones iguales en un `HashSet`. ¿Qué es lo más probable?",
        options: [
          "Guarda una sola, porque `HashSet` usa `equals` para descartar los repetidos.",
          "Guarda las dos: con hashes distintos, las busca en cajones distintos y no las compara.",
          "El programa no compila, porque falta redefinir `hashCode` junto con `equals`.",
        ],
        answer: 1,
        explanation: "El conjunto primero usa `hashCode` para elegir el cajón y solo compara con `equals` dentro de ese cajón. Si los hashes no coinciden, nunca llega a llamar a `equals`. Por eso siempre se redefinen los dos juntos.",
      },
      { type: "h2", text: "Records: datos sin código repetido" },
      {
        type: "term",
        term: "Record",
        definition: "una clase para datos inmutables. Declaras sus componentes y Java genera el constructor, los métodos para leerlos, `equals`, `hashCode` y `toString`.",
      },
      {
        type: "code",
        lang: "java",
        code: `public record Direccion(String calle, int numero, String ciudad) {
    public Direccion {                          // constructor compacto
        if (numero <= 0) throw new IllegalArgumentException("número inválido");
        calle = calle.strip();
    }
}

var a = new Direccion("Av. Corrientes ", 1234, "CABA");
var b = new Direccion("Av. Corrientes", 1234, "CABA");
System.out.println(a.equals(b));   // true: compara por contenido
System.out.println(a.calle());     // Av. Corrientes (sin "get")
System.out.println(a);             // Direccion[calle=Av. Corrientes, numero=1234, ciudad=CABA]`,
      },
      {
        type: "p",
        text: "Una línea reemplaza decenas de líneas de una clase escrita a mano. El **constructor compacto** (sin paréntesis) corre antes de guardar los valores: ahí validas y normalizas. Por eso `a` y `b` son iguales, aunque `a` llegó con un espacio de más.",
      },
      {
        type: "p",
        text: "Los componentes de un record son `final`: para «cambiar» uno, creas un record nuevo. Eso los hace ideales para valores que viajan por el programa sin que nadie los altere por accidente.",
      },
      {
        type: "compare",
        caption: "Clase normal frente a record",
        columns: ["Clase normal", "`record`"],
        rows: [
          { label: "equals y hashCode", values: ["Los escribes tú (si no, compara identidad)", "Generados, por contenido"] },
          { label: "Cambiar datos", values: ["Puede tener estado que cambia", "Inmutable: creas uno nuevo"] },
          { label: "Herencia", values: ["Puede extender otra clase", "No extiende clases; sí implementa interfaces"] },
          { label: "Ideal para", values: ["Entidades con reglas, como una cuenta", "Valores: dinero, direcciones, respuestas"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un record es inmutable solo en la superficie. Si un componente es una lista común, alguien puede agregarle elementos desde afuera. En el constructor compacto, reemplázala por una copia que no se puede modificar: `items = List.copyOf(items);`.",
      },
      {
        type: "try",
        prompt: "Escribe un record `Dinero` con `centavos` (long) y `moneda` (String) que rechace centavos negativos y guarde la moneda en mayúsculas.",
        answer: "`public record Dinero(long centavos, String moneda) { public Dinero { if (centavos < 0) throw new IllegalArgumentException(\"negativo\"); moneda = moneda.toUpperCase(Locale.ROOT); } }`. Con eso, `new Dinero(500, \"usd\")` y `new Dinero(500, \"USD\")` son iguales con `equals`.",
      },
      {
        type: "check",
        question: "Tienes `var d = new Direccion(\"Mitre\", 10, \"Rosario\");` y necesitas la misma dirección con el número 12. ¿Qué haces?",
        options: [
          "`d.numero = 12;`, porque los campos del record son públicos.",
          "`d.setNumero(12);`, el setter que Java genera para cada componente.",
          "Crear otra: `new Direccion(d.calle(), 12, d.ciudad())`.",
        ],
        answer: 2,
        explanation: "Los records no tienen setters y sus componentes son `final`. La forma de «cambiar» un valor es crear uno nuevo a partir del anterior, y el original queda intacto para quien lo estuviera usando.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los records brillan aún más en equipo con los tipos sellados: un pago puede estar aprobado, rechazado o pendiente, y cada estado lleva datos distintos. En la próxima lección vas a modelarlo y a procesarlo con un `switch` que no deja olvidar ningún caso.",
      },
    ],
    keyTakeaways: [
      "En tus clases, `equals` compara identidad hasta que lo redefines.",
      "Si dos objetos son iguales con `equals`, deben tener el mismo `hashCode`: redefínelos juntos.",
      "Un `record` genera constructor, accesores, `equals`, `hashCode` y `toString` por contenido.",
      "Valida y normaliza en el constructor compacto, y copia las listas para que sean inmutables.",
    ],
  },
];

export default lessons;
