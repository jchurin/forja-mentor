import type { Track } from "../types";

const track: Track = {
  slug: "java",
  title: "Java de cero a producción",
  description:
    "Domina Java 21+ como lo usan los equipos profesionales: la JVM por dentro, POO moderna con records y sealed, colecciones, streams, concurrencia con hilos virtuales, testing, rendimiento y seguridad.",
  kind: "tecnologia",
  icon: "☕",
  skillIds: ["java"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "java-jvm-jdk-y-jit",
      title: "Cómo funciona Java: JVM, JDK y compilación JIT",
      summary:
        "Entiende qué pasa entre tu archivo .java y la CPU: javac, bytecode, la JVM, el compilador JIT y qué JDK instalar en 2026.",
      skillId: "java",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Java lleva casi tres décadas en producción y sigue siendo uno de los lenguajes más usados en backend, banca, telecomunicaciones y big data. Su secreto no es solo el lenguaje: es la **JVM** (Java Virtual Machine), un runtime que combina portabilidad, gestión automática de memoria y un compilador que optimiza tu código mientras se ejecuta. Antes de escribir una sola clase conviene tener claro este modelo mental, porque explica muchos comportamientos que verás después: el arranque más lento que en Go, el rendimiento excelente en servicios de larga duración y por qué los benchmarks ingenuos mienten.",
        },
        { type: "h2", text: "Del código fuente al bytecode" },
        {
          type: "p",
          text: "Escribes código en archivos `.java`. El compilador `javac` los transforma en archivos `.class` que contienen **bytecode**: instrucciones para una máquina abstracta, independientes del sistema operativo y la CPU. Ese bytecode es el mismo en Linux, macOS o Windows, y por eso un JAR compilado una vez corre en cualquier JVM compatible.",
        },
        {
          type: "code",
          lang: "java",
          code: `// Archivo: Main.java
public class Main {
    public static void main(String[] args) {
        String nombre = args.length > 0 ? args[0] : "mundo";
        System.out.println("Hola, " + nombre);
    }
}`,
          caption: "El punto de entrada clásico: un método public static void main.",
        },
        {
          type: "code",
          lang: "bash",
          code: `javac Main.java        # genera Main.class (bytecode)
java Main Ana          # la JVM carga y ejecuta la clase
java Main.java Ana     # modo "source launcher": compila en memoria y ejecuta
javap -c Main          # muestra el bytecode generado`,
          caption: "Desde Java 11 puedes ejecutar un archivo fuente directamente, ideal para scripts y pruebas rápidas.",
        },
        { type: "h2", text: "JDK, JRE y JVM: qué es cada cosa" },
        {
          type: "list",
          items: [
            "**JVM**: la máquina virtual que carga clases, verifica el bytecode, lo interpreta y compila, y gestiona la memoria con el recolector de basura.",
            "**JRE**: JVM más la biblioteca estándar. Ya no se distribuye por separado; hoy se construyen runtimes recortados con `jlink`.",
            "**JDK**: todo lo anterior más las herramientas de desarrollo: `javac`, `jar`, `jshell`, `jcmd`, `jfr`, `javadoc`, `jlink`.",
          ],
        },
        {
          type: "p",
          text: "Java publica una versión cada seis meses, y cada dos años una de ellas es **LTS** (soporte extendido): 17, 21 y 25 son las relevantes hoy. Para proyectos nuevos usa **Java 21 o 25**. Hay varias distribuciones gratuitas de OpenJDK prácticamente equivalentes, como Eclipse Temurin, Amazon Corretto o Microsoft Build of OpenJDK. Gestiona varias versiones en tu máquina con una herramienta como SDKMAN!.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa `jshell` para experimentar: es un REPL incluido en el JDK donde puedes probar expresiones como `List.of(3, 1, 2).stream().sorted().toList()` sin crear un proyecto.",
        },
        { type: "h2", text: "Interpretación y compilación JIT" },
        {
          type: "p",
          text: "Cuando la JVM arranca, empieza **interpretando** el bytecode instrucción por instrucción. Mientras tanto cuenta cuántas veces se ejecuta cada método y cada bucle. Cuando un fragmento se vuelve \"caliente\", el compilador **JIT** (Just-In-Time) lo traduce a código máquina nativo. HotSpot usa **compilación escalonada**: primero C1, que compila rápido con optimizaciones básicas, y luego C2, que tarda más pero aplica optimizaciones agresivas basadas en el perfil real de ejecución.",
        },
        {
          type: "list",
          items: [
            "**Inlining**: copia el cuerpo de métodos pequeños en quien los llama, eliminando el costo de la llamada; es la optimización más importante.",
            "**Análisis de escape**: si un objeto no sale de un método, puede evitar reservarlo en el heap.",
            "**Desvirtualización**: si en la práctica solo hay una implementación de una interfaz, la llamada se vuelve directa.",
            "**Desoptimización**: si una suposición deja de cumplirse (aparece una nueva subclase), la JVM descarta el código compilado y vuelve a interpretar.",
          ],
        },
        {
          type: "p",
          text: "Esto tiene consecuencias prácticas. Un servicio Java tarda un poco en alcanzar su rendimiento máximo (el famoso **warm-up**), así que medir la primera petición no dice nada. Por otro lado, el JIT conoce datos que un compilador anticipado no tiene, como qué ramas se toman de verdad. Si necesitas arranques de milisegundos, por ejemplo en funciones serverless, existen alternativas como **GraalVM Native Image** (compilación anticipada) o las mejoras de arranque del Proyecto Leyden, a cambio de restricciones con la reflexión y un build más lento.",
        },
        { type: "h2", text: "Carga de clases y el classpath" },
        {
          type: "p",
          text: "La JVM carga las clases bajo demanda, la primera vez que se usan, buscándolas en el **classpath** (o en el module path si usas módulos). Cuando ves `ClassNotFoundException` o `NoClassDefFoundError`, el problema casi siempre es el classpath: una dependencia que falta en el JAR o dos versiones de la misma librería. Por eso en la práctica nunca armarás el classpath a mano: de eso se encargan Maven o Gradle.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No confundas la versión con la que compilas con la versión en la que ejecutas. Compila con `--release 21` (o configúralo en Maven/Gradle) para que el bytecode sea compatible con la JVM de producción; si no, verás `UnsupportedClassVersionError`.",
        },
      ],
      keyTakeaways: [
        "`javac` compila a bytecode portable; la JVM lo interpreta y el JIT compila a nativo las partes calientes.",
        "El JDK incluye la JVM, la biblioteca estándar y herramientas como `javac`, `jshell`, `jcmd` y `jfr`.",
        "Usa una versión LTS (21 o 25) de una distribución OpenJDK como Temurin o Corretto.",
        "El warm-up del JIT explica por qué medir las primeras ejecuciones da resultados engañosos.",
      ],
    },
    {
      slug: "java-tipos-variables-y-control-de-flujo",
      title: "Tipos, variables y control de flujo en Java moderno",
      summary:
        "Primitivos y referencias, var, String y text blocks, switch como expresión y pattern matching: la sintaxis base de Java 21 bien explicada.",
      skillId: "java",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Java es un lenguaje de **tipado estático y fuerte**: cada variable tiene un tipo conocido en compilación y el compilador rechaza operaciones que no tienen sentido. Eso puede parecer burocrático al principio, pero es lo que permite refactorizar un proyecto de cientos de miles de líneas con confianza. Las versiones recientes además eliminaron mucha ceremonia: `var`, text blocks, `switch` como expresión y pattern matching hacen que el Java de hoy se vea muy distinto al de 2010.",
        },
        { type: "h2", text: "Primitivos y tipos de referencia" },
        {
          type: "p",
          text: "Hay ocho tipos **primitivos**: `byte`, `short`, `int`, `long`, `float`, `double`, `char` y `boolean`. Guardan el valor directamente, no pueden ser `null` y son muy eficientes. Todo lo demás son **tipos de referencia**: la variable guarda una referencia a un objeto en el heap. Cada primitivo tiene una clase envoltorio (`Integer`, `Long`, `Double`…) que se usa en colecciones genéricas, y Java convierte entre ambos automáticamente (**autoboxing**).",
        },
        {
          type: "code",
          lang: "java",
          code: `int edad = 30;                 // primitivo: 4 bytes, nunca null
long poblacion = 8_100_000_000L; // los guiones bajos mejoran la lectura
double precio = 19.99;         // ojo: punto flotante binario
Integer cantidad = null;       // referencia: puede ser null

int total = cantidad;          // NullPointerException al hacer unboxing

var clientes = new ArrayList<String>(); // el tipo se infiere: ArrayList<String>
var mensaje = "Hola";                    // String`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses `double` para dinero: `0.1 + 0.2` da `0.30000000000000004`. Usa `BigDecimal` (construido desde un `String`) o guarda centavos en un `long`.",
        },
        {
          type: "p",
          text: "`var` solo funciona en variables locales con inicializador, y el tipo sigue siendo estático: simplemente lo deduce el compilador. Úsalo cuando el tipo es obvio por el lado derecho; evítalo cuando oculta información, como en `var resultado = servicio.procesar();`.",
        },
        { type: "h2", text: "Strings: inmutables y con text blocks" },
        {
          type: "p",
          text: "`String` es inmutable: métodos como `toUpperCase` o `replace` devuelven un nuevo objeto. Compara siempre con `equals` y no con `==`, que compara referencias. Para construir textos en bucles usa `StringBuilder`, y para textos multilínea como SQL o JSON usa **text blocks**, delimitados por tres comillas dobles.",
        },
        {
          type: "code",
          lang: "java",
          code: `String sql = """
        SELECT id, nombre
        FROM clientes
        WHERE activo = true
        """;

String saludo = "Hola, %s. Tienes %d mensajes".formatted("Ana", 3);

if ("admin".equals(rol)) { /* evita NPE si rol es null */ }`,
        },
        { type: "h2", text: "Control de flujo y switch moderno" },
        {
          type: "p",
          text: "`if`, `for`, `while` y `do-while` funcionan como en C. El `for` mejorado (`for (var x : lista)`) recorre cualquier `Iterable` o array. La gran novedad es el `switch` con flechas, que es una **expresión** (devuelve un valor), no tiene caída accidental entre casos y, con enums o tipos sellados, exige cubrir todos los casos.",
        },
        {
          type: "code",
          lang: "java",
          code: `enum Dia { LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO, DOMINGO }

int horas = switch (dia) {
    case SABADO, DOMINGO -> 0;
    case VIERNES -> 6;
    default -> {
        int base = 8;
        yield base;        // yield devuelve el valor desde un bloque
    }
};

// Pattern matching con instanceof (Java 16+)
if (obj instanceof String s && !s.isBlank()) {
    System.out.println(s.length());
}

// Pattern matching en switch (Java 21)
String describir(Object o) {
    return switch (o) {
        case null -> "nulo";
        case Integer i when i > 100 -> "entero grande";
        case Integer i -> "entero " + i;
        case String s -> "texto de " + s.length() + " caracteres";
        default -> "otro: " + o.getClass().getSimpleName();
    };
}`,
          caption: "El switch de Java 21 admite patrones de tipo, guardas con when y el caso null.",
        },
        { type: "h2", text: "Operadores y trampas frecuentes" },
        {
          type: "list",
          items: [
            "La división entre enteros trunca: `7 / 2` es `3`. Usa `7 / 2.0` o convierte antes de dividir.",
            "Los enteros desbordan en silencio: `Integer.MAX_VALUE + 1` es negativo. Usa `long` o `Math.addExact` para detectar el desbordamiento.",
            "`&&` y `||` cortocircuitan; `&` y `|` evalúan ambos lados.",
            "Comparar wrappers con `==` funciona por casualidad entre -128 y 127 por la caché de `Integer.valueOf`; usa `equals`.",
            "Las variables locales deben inicializarse antes de usarse; los campos reciben valores por defecto (`0`, `false`, `null`).",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Las convenciones importan en equipo: `camelCase` para variables y métodos, `PascalCase` para clases, `UPPER_SNAKE_CASE` para constantes `static final`, y paquetes en minúsculas con dominio invertido, como `com.forja.pedidos`.",
        },
      ],
      keyTakeaways: [
        "Los primitivos guardan valores y no pueden ser null; los wrappers sí, y su unboxing puede lanzar NPE.",
        "Compara Strings con `equals`, usa text blocks para textos multilínea y `BigDecimal` o centavos para dinero.",
        "El `switch` moderno es una expresión, no tiene caída accidental y soporta patrones con `when`.",
        "`var` infiere el tipo en compilación: úsalo cuando el lado derecho ya lo deja claro.",
      ],
    },
    {
      slug: "java-clases-objetos-y-poo",
      title: "Clases, objetos y POO bien aplicada en Java",
      summary:
        "Encapsulación, constructores, herencia vs composición, equals y hashCode, static y final: la programación orientada a objetos que sí escala.",
      skillId: "java",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En Java todo el código vive dentro de clases. Una **clase** define estado (campos) y comportamiento (métodos), y un **objeto** es una instancia concreta creada con `new`. Lo difícil no es la sintaxis, sino diseñar clases que protejan sus invariantes, sean fáciles de probar y no se vuelvan una telaraña de herencia. En esta lección verás las herramientas y, sobre todo, los criterios para usarlas bien.",
        },
        { type: "h2", text: "Encapsulación e invariantes" },
        {
          type: "p",
          text: "Encapsular no es poner getters y setters a todo: es que el objeto **garantice sus reglas**. Una cuenta bancaria nunca debería tener saldo negativo, y eso solo se cumple si nadie puede modificar el campo directamente. Los campos van `private` y los cambios pasan por métodos con significado de negocio.",
        },
        {
          type: "code",
          lang: "java",
          code: `public final class Cuenta {
    private final String id;
    private long saldoCentavos;

    public Cuenta(String id, long saldoInicial) {
        if (saldoInicial < 0) {
            throw new IllegalArgumentException("saldo inicial negativo");
        }
        this.id = Objects.requireNonNull(id, "id");
        this.saldoCentavos = saldoInicial;
    }

    public void retirar(long monto) {
        if (monto <= 0) throw new IllegalArgumentException("monto inválido");
        if (monto > saldoCentavos) throw new SaldoInsuficienteException(id, monto);
        saldoCentavos -= monto;
    }

    public long saldo() { return saldoCentavos; }
    public String id() { return id; }
}`,
          caption: "El constructor valida y los métodos expresan operaciones de negocio, no setters genéricos.",
        },
        {
          type: "list",
          items: [
            "`private`: solo la propia clase. Es el valor por defecto que deberías elegir.",
            "Sin modificador (package-private): visible en el mismo paquete; útil para detalles internos de un módulo.",
            "`protected`: paquete y subclases.",
            "`public`: cualquiera. Todo lo público es un contrato que te costará cambiar.",
          ],
        },
        { type: "h2", text: "final, static y la inmutabilidad" },
        {
          type: "p",
          text: "Un campo `final` se asigna una sola vez; una clase `final` no se puede extender. Los objetos **inmutables** (todos sus campos `final` y sin exponer estado mutable) son seguros entre hilos, se pueden cachear y compartir sin miedo. `static` significa que el miembro pertenece a la clase, no a cada instancia: úsalo para constantes y funciones utilitarias puras, pero evita el estado global mutable en campos `static`, porque complica los tests y la concurrencia.",
        },
        { type: "h2", text: "equals, hashCode y toString" },
        {
          type: "p",
          text: "Por defecto, `equals` compara identidad (la misma referencia). Si dos objetos con los mismos datos deben considerarse iguales, sobrescribe `equals` **y** `hashCode`: el contrato dice que objetos iguales deben tener el mismo hash, y `HashMap` o `HashSet` dependen de ello. Para clases que son solo datos, un `record` genera los tres métodos correctamente; lo verás en la lección de records.",
        },
        {
          type: "code",
          lang: "java",
          code: `@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (!(o instanceof Producto otro)) return false;
    return sku.equals(otro.sku);
}

@Override
public int hashCode() {
    return Objects.hash(sku);
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "No uses campos mutables en `equals` y `hashCode` de objetos que guardas en un `HashSet` o como claves de un `HashMap`: si el campo cambia después de insertar, el objeto queda \"perdido\" en la cubeta equivocada.",
        },
        { type: "h2", text: "Herencia, polimorfismo y composición" },
        {
          type: "p",
          text: "La herencia (`extends`) permite que una subclase reutilice y especialice a su padre, y el **polimorfismo** hace que una variable de tipo `Notificador` ejecute el método de la subclase real. Pero la herencia acopla fuertemente: cualquier cambio en la clase base puede romper las hijas, y Java solo permite heredar de una clase. La recomendación clásica sigue vigente: **prefiere composición sobre herencia**. Recibe colaboradores por el constructor y delega en ellos; así puedes sustituirlos en tests y combinarlos libremente.",
        },
        {
          type: "code",
          lang: "java",
          code: `public interface Notificador {
    void enviar(String destino, String mensaje);
}

public final class ServicioPedidos {
    private final Notificador notificador;   // composición
    private final Clock reloj;

    public ServicioPedidos(Notificador notificador, Clock reloj) {
        this.notificador = notificador;
        this.reloj = reloj;
    }

    public void confirmar(Pedido p) {
        p.confirmar(Instant.now(reloj));
        notificador.enviar(p.email(), "Tu pedido " + p.id() + " fue confirmado");
    }
}`,
          caption: "Inyectar Clock y Notificador hace la clase determinista y fácil de probar.",
        },
        {
          type: "p",
          text: "Cuando sí uses herencia, diseña la clase base para ello o márcala `final`. Usa `@Override` siempre: el compilador te avisará si la firma no coincide. Y recuerda el principio de sustitución de Liskov: una subclase debe poder usarse donde se espera la base sin sorpresas.",
        },
      ],
      keyTakeaways: [
        "Encapsular es proteger invariantes: campos `private` y métodos con significado de negocio.",
        "Si sobrescribes `equals`, sobrescribe también `hashCode` con los mismos campos.",
        "Los objetos inmutables son más seguros y simples, especialmente con concurrencia.",
        "Prefiere composición e interfaces a jerarquías de herencia profundas.",
      ],
    },
    {
      slug: "java-maven-gradle-y-estructura-de-proyecto",
      title: "Maven, Gradle y la estructura de un proyecto Java",
      summary:
        "Cómo se organiza un proyecto Java real: estructura de carpetas, dependencias, scopes, ciclo de vida de Maven, Gradle con Kotlin DSL y builds reproducibles.",
      skillId: "java",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Ningún proyecto profesional compila con `javac` a mano. Las **herramientas de build** resuelven dependencias desde repositorios como Maven Central, compilan, ejecutan tests, empaquetan y publican artefactos. En el ecosistema Java dominan dos: **Maven**, declarativo y basado en convenciones, y **Gradle**, programable y con builds incrementales muy rápidos. Ambos usan la misma estructura de carpetas y los mismos repositorios, así que lo que aprendas en uno se transfiere al otro.",
        },
        { type: "h2", text: "La estructura estándar" },
        {
          type: "code",
          lang: "text",
          code: `pedidos/
├── pom.xml                  (o build.gradle.kts)
├── mvnw, .mvn/              (wrapper: fija la versión de Maven)
└── src/
    ├── main/
    │   ├── java/com/forja/pedidos/...
    │   └── resources/        (configuración, plantillas)
    └── test/
        ├── java/com/forja/pedidos/...
        └── resources/`,
        },
        {
          type: "p",
          text: "Los paquetes reflejan las carpetas. Organiza por **funcionalidad** (`pedidos`, `pagos`, `clientes`) antes que por capa técnica (`controllers`, `services`): el código que cambia junto queda junto y puedes usar la visibilidad de paquete para ocultar detalles.",
        },
        { type: "h2", text: "Maven: el pom.xml" },
        {
          type: "code",
          lang: "xml",
          code: `<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.forja</groupId>
  <artifactId>pedidos</artifactId>
  <version>1.0.0-SNAPSHOT</version>

  <properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>

  <dependencyManagement>
    <dependencies>
      <dependency>
        <groupId>org.junit</groupId>
        <artifactId>junit-bom</artifactId>
        <version>5.11.4</version>
        <type>pom</type>
        <scope>import</scope>
      </dependency>
    </dependencies>
  </dependencyManagement>

  <dependencies>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
</project>`,
          caption: "Un BOM (bill of materials) alinea versiones de una familia de librerías.",
        },
        {
          type: "p",
          text: "Maven organiza el trabajo en un **ciclo de vida** con fases ordenadas: `validate`, `compile`, `test`, `package`, `verify`, `install` y `deploy`. Ejecutar una fase ejecuta todas las anteriores, así que `./mvnw verify` compila, corre los tests unitarios, empaqueta y corre los de integración. Los **scopes** controlan dónde está cada dependencia: `compile` (por defecto, en todas partes), `provided` (la aporta el entorno), `runtime` (solo al ejecutar, como un driver JDBC) y `test`.",
        },
        { type: "h2", text: "Gradle con Kotlin DSL" },
        {
          type: "code",
          lang: "kotlin",
          code: `plugins {
    java
    application
}

java {
    toolchain { languageVersion = JavaLanguageVersion.of(21) }
}

repositories { mavenCentral() }

dependencies {
    implementation("com.fasterxml.jackson.core:jackson-databind:2.18.2")
    runtimeOnly("org.postgresql:postgresql:42.7.4")
    testImplementation(platform("org.junit:junit-bom:5.11.4"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

application { mainClass = "com.forja.pedidos.Main" }

tasks.test { useJUnitPlatform() }`,
          caption: "build.gradle.kts: las toolchains descargan y usan el JDK correcto automáticamente.",
        },
        {
          type: "p",
          text: "En Gradle, `implementation` equivale al scope `compile` pero sin filtrar la dependencia a quienes usen tu librería, lo que acelera la recompilación; `api` sí la expone. Gradle cachea resultados de tareas y solo rehace lo que cambió, por eso brilla en monorepos grandes. Maven gana en previsibilidad: un `pom.xml` se lee igual en cualquier empresa.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Versiona siempre el **wrapper** (`mvnw` o `gradlew`) en el repositorio. Así todo el equipo y el CI usan exactamente la misma versión de la herramienta, sin instalar nada.",
        },
        { type: "h2", text: "Dependencias transitivas y conflictos" },
        {
          type: "p",
          text: "Cada librería trae sus propias dependencias. Cuando dos piden versiones distintas de la misma, Maven elige la **más cercana** en el árbol y Gradle la **más alta**; ambas estrategias pueden romper en tiempo de ejecución con `NoSuchMethodError`. Diagnostica con `./mvnw dependency:tree` o `./gradlew dependencies`, y fija versiones con BOMs o `dependencyManagement`.",
        },
        {
          type: "list",
          items: [
            "Revisa vulnerabilidades conocidas con OWASP Dependency-Check, Dependabot, Renovate o el escaneo de tu plataforma.",
            "Evita rangos de versión dinámicos (`1.+`, `LATEST`): rompen la reproducibilidad.",
            "Empaqueta servicios como **fat JAR** (con todas las dependencias) o, mejor, en capas dentro de una imagen de contenedor.",
          ],
        },
        { type: "h2", text: "Comandos del día a día y proyectos multimódulo" },
        {
          type: "code",
          lang: "bash",
          code: `./mvnw clean verify               # build completo con tests, como en el CI
./mvnw -pl api -am test           # solo el módulo api y los módulos de los que depende
./mvnw versions:display-dependency-updates   # qué dependencias tienen versiones nuevas
./gradlew build --scan            # build con un informe detallado de tiempos
./gradlew :api:test --tests "*PedidoTest"    # un subconjunto de tests`,
        },
        {
          type: "p",
          text: "Cuando un sistema crece, se divide en **módulos**: por ejemplo `dominio`, `infraestructura` y `api`, cada uno con su propio `pom.xml` o `build.gradle.kts` y un proyecto padre que los agrupa. El **reactor** de Maven (o el grafo de tareas de Gradle) calcula el orden de construcción a partir de las dependencias entre módulos y falla si detecta un ciclo. Además de acelerar los builds, los módulos hacen cumplir la arquitectura: si `dominio` no declara una dependencia hacia `infraestructura`, el compilador impide que el código de negocio use la base de datos directamente.",
        },
      ],
      keyTakeaways: [
        "Maven y Gradle comparten estructura (`src/main/java`, `src/test/java`) y repositorios.",
        "Los scopes (`compile`, `runtime`, `test`; `implementation`, `testImplementation`) controlan dónde vive cada dependencia.",
        "Versiona el wrapper y usa BOMs para builds reproducibles y versiones alineadas.",
        "`dependency:tree` y `gradle dependencies` son tu primera herramienta ante conflictos de versiones.",
      ],
    },
    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "java-interfaces-records-y-sealed",
      title: "Interfaces, records y clases selladas",
      summary:
        "Modela dominios con Java moderno: interfaces con métodos default, records inmutables, jerarquías sealed y switch exhaustivo con pattern matching.",
      skillId: "java",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las versiones 14 a 21 de Java trajeron un cambio profundo en cómo se modelan los datos. Los **records** eliminan el código repetitivo de las clases de datos, las **clases selladas** permiten declarar jerarquías cerradas y el **pattern matching** permite procesarlas de forma segura. Juntos habilitan un estilo cercano a los tipos algebraicos de lenguajes funcionales, perfecto para representar estados, eventos y resultados de negocio.",
        },
        { type: "h2", text: "Interfaces: contratos con comportamiento opcional" },
        {
          type: "p",
          text: "Una interfaz define un contrato: qué operaciones ofrece un tipo, sin decir cómo. Una clase puede implementar varias. Desde Java 8 las interfaces admiten métodos `default` (con implementación) y `static`, y desde Java 9 métodos `private` para compartir lógica interna. Una interfaz con un único método abstracto es una **interfaz funcional** y puede implementarse con una lambda.",
        },
        {
          type: "code",
          lang: "java",
          code: `public interface Descuento {
    long aplicar(long precioCentavos);

    default Descuento luego(Descuento otro) {
        return precio -> otro.aplicar(this.aplicar(precio));
    }

    static Descuento porcentaje(int pct) {
        return precio -> precio - precio * pct / 100;
    }
}

Descuento black = Descuento.porcentaje(20).luego(p -> Math.max(0, p - 500));
long finalPrice = black.aplicar(10_000); // 7500`,
        },
        { type: "h2", text: "Records: datos inmutables sin ruido" },
        {
          type: "p",
          text: "Un `record` es una clase final cuyo estado son sus componentes. El compilador genera el constructor canónico, los accesores (`nombre()`, no `getNombre()`), `equals`, `hashCode` y `toString`. Puedes agregar métodos, campos `static` y un **constructor compacto** para validar o normalizar. Son ideales para DTOs, valores de dominio (`Email`, `Dinero`), claves compuestas de mapas y resultados de métodos.",
        },
        {
          type: "code",
          lang: "java",
          code: `public record Dinero(long centavos, String moneda) {
    public Dinero {                      // constructor compacto
        if (centavos < 0) throw new IllegalArgumentException("negativo");
        moneda = moneda.toUpperCase(Locale.ROOT);
    }

    public Dinero sumar(Dinero otro) {
        if (!moneda.equals(otro.moneda)) throw new IllegalArgumentException("monedas distintas");
        return new Dinero(centavos + otro.centavos, moneda);
    }
}

var a = new Dinero(1500, "usd");
var b = new Dinero(1500, "USD");
System.out.println(a.equals(b)); // true
System.out.println(a);           // Dinero[centavos=1500, moneda=USD]`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un record es **superficialmente** inmutable: si un componente es una `List` mutable, alguien puede modificarla. Copia defensivamente en el constructor compacto con `lista = List.copyOf(lista);`.",
        },
        { type: "h2", text: "Clases e interfaces selladas" },
        {
          type: "p",
          text: "Con `sealed` y `permits` declaras exactamente qué tipos pueden extender o implementar a otro. Cada subtipo permitido debe ser `final`, `sealed` o `non-sealed`. La ganancia no es solo de diseño: el compilador conoce todas las variantes y puede verificar que un `switch` las cubra todas, sin `default`. Si mañana agregas una variante, el código que no la maneja deja de compilar, que es justo lo que quieres.",
        },
        {
          type: "code",
          lang: "java",
          code: `public sealed interface ResultadoPago
        permits Aprobado, Rechazado, Pendiente {}

public record Aprobado(String autorizacion, Instant fecha) implements ResultadoPago {}
public record Rechazado(String motivo, boolean reintentable) implements ResultadoPago {}
public record Pendiente(Duration reintentarEn) implements ResultadoPago {}

String mensaje(ResultadoPago r) {
    return switch (r) {
        case Aprobado(var codigo, var fecha) -> "Pago aprobado: " + codigo;
        case Rechazado(var motivo, var reintentable) when reintentable ->
            "Rechazado (" + motivo + "), puedes reintentar";
        case Rechazado(var motivo, var ignorado) -> "Rechazado: " + motivo;
        case Pendiente(var espera) -> "Pendiente, reintenta en " + espera.toSeconds() + " s";
    };
}`,
          caption: "Record patterns (Java 21) desestructuran los componentes directamente en el case.",
        },
        { type: "h2", text: "Cuándo usar cada herramienta" },
        {
          type: "list",
          items: [
            "**Interfaz abierta**: cuando esperas implementaciones de terceros o plugins (un `Repositorio`, un `Notificador`).",
            "**Interfaz sellada + records**: cuando las variantes son parte de tu dominio y quieres exhaustividad (estados de pedido, eventos, respuestas).",
            "**Clase normal**: cuando hay estado mutable con invariantes, como una entidad con ciclo de vida.",
            "**Enum**: cuando las variantes no llevan datos distintos entre sí, solo un conjunto fijo de constantes.",
          ],
        },
        {
          type: "p",
          text: "Este estilo reemplaza muchos usos de `null` o de excepciones para flujos esperados: en lugar de devolver `null` o lanzar cuando un pago se rechaza, devuelves un `Rechazado` y el compilador obliga a quien llama a considerarlo. El resultado es un código donde los casos de error forman parte del tipo de retorno y quedan documentados en la firma del método, en vez de esconderse en la documentación o en un `catch` lejano.",
        },
      ],
      keyTakeaways: [
        "Las interfaces definen contratos; los métodos `default` permiten evolucionarlas sin romper implementaciones.",
        "Los records generan constructor, accesores, `equals`, `hashCode` y `toString`; valida en el constructor compacto.",
        "`sealed` + `permits` cierra una jerarquía y habilita `switch` exhaustivo sin `default`.",
        "Los record patterns desestructuran datos directamente en `switch` e `instanceof`.",
      ],
    },
    {
      slug: "java-genericos-y-colecciones",
      title: "Genéricos y el framework de colecciones",
      summary:
        "List, Set, Map y Deque a fondo, cuál elegir en cada caso, colecciones inmutables, genéricos con comodines y la regla PECS.",
      skillId: "java",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El framework de colecciones es la parte de la biblioteca estándar que más usarás. Elegir bien la estructura impacta directamente en el rendimiento y en la claridad: un `contains` sobre una `ArrayList` de un millón de elementos recorre la lista entera, mientras que en un `HashSet` es prácticamente inmediato. Y los **genéricos** son lo que permite que esas colecciones sean seguras en tipos sin casts.",
        },
        { type: "h2", text: "Las interfaces principales" },
        {
          type: "list",
          items: [
            "`List`: secuencia ordenada con índices y duplicados. Implementación por defecto: `ArrayList` (acceso por índice O(1), inserción al final O(1) amortizado).",
            "`Set`: sin duplicados. `HashSet` (sin orden, O(1)), `LinkedHashSet` (orden de inserción), `TreeSet` (ordenado, O(log n)).",
            "`Map`: pares clave-valor. `HashMap`, `LinkedHashMap` (orden de inserción o de acceso) y `TreeMap` (claves ordenadas, con `floorKey`, `headMap`, etc.).",
            "`Deque`: cola doble. `ArrayDeque` sirve como pila y como cola, y es más rápida que `Stack` y `LinkedList`.",
            "`PriorityQueue`: un heap binario; `poll` devuelve siempre el menor según su comparador.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Declara variables con la interfaz (`List<Pedido> pedidos = new ArrayList<>()`) y no con la implementación. Así puedes cambiar la implementación sin tocar el resto del código. `LinkedList` casi nunca es la mejor opción: tiene mala localidad de caché.",
        },
        { type: "h2", text: "Inmutables y operaciones útiles de Map" },
        {
          type: "code",
          lang: "java",
          code: `List<String> roles = List.of("ADMIN", "USER");      // inmutable, no admite null
Map<String, Integer> limites = Map.of("free", 10, "pro", 1000);
List<String> copia = List.copyOf(listaMutable);     // copia defensiva inmutable

Map<String, Integer> conteo = new HashMap<>();
for (String palabra : palabras) {
    conteo.merge(palabra, 1, Integer::sum);         // contar en una línea
}

Map<String, List<Pedido>> porCliente = new HashMap<>();
porCliente.computeIfAbsent(p.clienteId(), k -> new ArrayList<>()).add(p);

int limite = limites.getOrDefault(plan, 0);

// Java 21: colecciones secuenciadas
List<Integer> nums = new ArrayList<>(List.of(1, 2, 3));
nums.getFirst();      // 1
nums.getLast();       // 3
nums.reversed();      // vista invertida`,
          caption: "merge, computeIfAbsent y getOrDefault eliminan mucho código repetitivo.",
        },
        { type: "h2", text: "Genéricos: seguridad de tipos en compilación" },
        {
          type: "p",
          text: "Los genéricos parametrizan tipos: `List<Pedido>` solo acepta pedidos y devuelve pedidos sin cast. Puedes escribir tus propias clases y métodos genéricos, con **cotas** (`<T extends Comparable<T>>`) para exigir capacidades. Internamente Java usa **borrado de tipos** (type erasure): en tiempo de ejecución `List<String>` y `List<Integer>` son la misma clase, por eso no puedes hacer `new T()` ni `instanceof List<String>`.",
        },
        {
          type: "code",
          lang: "java",
          code: `public static <T extends Comparable<? super T>> T maximo(Collection<? extends T> items) {
    Iterator<? extends T> it = items.iterator();
    T max = it.next();
    while (it.hasNext()) {
        T actual = it.next();
        if (actual.compareTo(max) > 0) max = actual;
    }
    return max;
}

// PECS: Producer Extends, Consumer Super
static void copiar(List<? extends Number> origen, List<? super Number> destino) {
    for (Number n : origen) destino.add(n);
}`,
        },
        {
          type: "p",
          text: "Los comodines resuelven una sutileza: `List<Integer>` **no** es subtipo de `List<Number>`, aunque `Integer` sí lo sea de `Number`. Si lo fuera, podrías meter un `Double` en una lista de enteros. La regla **PECS** lo resume: si la colección te **produce** valores (lees de ella), usa `? extends T`; si la **consume** (escribes en ella), usa `? super T`.",
        },
        { type: "h2", text: "Orden: Comparable y Comparator" },
        {
          type: "code",
          lang: "java",
          code: `record Empleado(String nombre, String area, int salario) {}

empleados.sort(Comparator.comparing(Empleado::area)
        .thenComparing(Empleado::salario, Comparator.reverseOrder())
        .thenComparing(Empleado::nombre));`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`Arrays.asList` devuelve una lista de tamaño fijo respaldada por el array: `add` lanza `UnsupportedOperationException` y modificar el array modifica la lista. Para una lista mutable usa `new ArrayList<>(Arrays.asList(...))`.",
        },
        {
          type: "p",
          text: "Un detalle que evita errores sutiles: las claves de un `HashMap` o los elementos de un `HashSet` deben ser **inmutables** o, al menos, no cambiar los campos que usan `equals` y `hashCode` mientras están dentro. Los records y los `String` cumplen esto de forma natural, por eso son las claves ideales; para claves compuestas, define un `record ClaveVenta(String region, YearMonth mes)` en lugar de concatenar strings como `region + \"-\" + mes`.",
        },
        {
          type: "p",
          text: "Por último, modificar una colección mientras la recorres con un for-each lanza `ConcurrentModificationException`. Usa `removeIf`, el `remove()` del iterador o construye una nueva colección. Y si varios hilos comparten un mapa, no uses `HashMap`: usa `ConcurrentHashMap`.",
        },
      ],
      keyTakeaways: [
        "Elige la estructura por sus operaciones: `ArrayList`, `HashMap`, `HashSet` y `ArrayDeque` cubren la mayoría de los casos.",
        "`List.of`, `Map.of` y `List.copyOf` crean colecciones inmutables; ideales para valores compartidos.",
        "Los genéricos usan borrado de tipos; `List<Integer>` no es subtipo de `List<Number>`.",
        "PECS: `? extends` para leer de un productor, `? super` para escribir en un consumidor.",
      ],
    },
    {
      slug: "java-streams-y-lambdas",
      title: "Streams, lambdas y programación funcional en Java",
      summary:
        "Lambdas, referencias a métodos, interfaces funcionales y la API de Streams: filtrar, transformar, agrupar y cuándo un for es mejor opción.",
      skillId: "java",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las **lambdas** y la **API de Streams** cambiaron la forma de escribir Java desde la versión 8. Permiten expresar transformaciones de datos de forma declarativa: dices qué quieres (filtrar los pedidos pagados, agruparlos por cliente, sumar sus montos) en lugar de cómo recorrer y acumular. Bien usadas hacen el código más corto y legible; mal usadas producen cadenas crípticas difíciles de depurar.",
        },
        { type: "h2", text: "Lambdas e interfaces funcionales" },
        {
          type: "p",
          text: "Una lambda es una implementación compacta de una **interfaz funcional** (una interfaz con un solo método abstracto). El paquete `java.util.function` trae las más comunes, y una **referencia a método** (`String::length`) es una forma aún más corta cuando la lambda solo llama a un método existente.",
        },
        {
          type: "list",
          items: [
            "`Function<T, R>`: recibe T y devuelve R. Ejemplo: `Pedido::total`.",
            "`Predicate<T>`: devuelve `boolean`. Se combinan con `and`, `or` y `negate`.",
            "`Supplier<T>`: no recibe nada y produce un valor; útil para valores perezosos.",
            "`Consumer<T>`: recibe un valor y no devuelve nada, como `System.out::println`.",
            "`UnaryOperator<T>` y `BinaryOperator<T>`: variantes donde entrada y salida son del mismo tipo.",
          ],
        },
        {
          type: "p",
          text: "Las lambdas pueden capturar variables locales solo si son **efectivamente finales** (no se reasignan). Esta restricción evita condiciones de carrera sutiles cuando la lambda se ejecuta en otro hilo.",
        },
        { type: "h2", text: "Anatomía de un stream" },
        {
          type: "p",
          text: "Un stream tiene tres partes: una **fuente** (una colección, un array, `Stream.of`, `IntStream.range`, las líneas de un archivo), cero o más **operaciones intermedias** (`filter`, `map`, `flatMap`, `sorted`, `distinct`, `limit`) y una **operación terminal** (`toList`, `collect`, `count`, `reduce`, `forEach`, `anyMatch`). Las intermedias son **perezosas**: nada se ejecuta hasta la terminal, y entonces cada elemento atraviesa el pipeline completo de a uno, lo que permite cortocircuitar con `limit` o `findFirst`.",
        },
        {
          type: "code",
          lang: "java",
          code: `record Pedido(String cliente, String estado, long totalCentavos, List<String> items) {}

// Top 3 clientes por facturación de pedidos pagados
List<String> top = pedidos.stream()
        .filter(p -> p.estado().equals("PAGADO"))
        .collect(Collectors.groupingBy(Pedido::cliente,
                 Collectors.summingLong(Pedido::totalCentavos)))
        .entrySet().stream()
        .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
        .limit(3)
        .map(Map.Entry::getKey)
        .toList();

// Productos distintos vendidos, aplanando listas anidadas
Set<String> productos = pedidos.stream()
        .flatMap(p -> p.items().stream())
        .collect(Collectors.toCollection(TreeSet::new));

// Estadísticas en una sola pasada
LongSummaryStatistics stats = pedidos.stream()
        .mapToLong(Pedido::totalCentavos)
        .summaryStatistics();
System.out.println(stats.getAverage() + " " + stats.getMax());`,
          caption: "groupingBy con un colector descendente es el equivalente a GROUP BY de SQL.",
        },
        { type: "h2", text: "Colectores que debes conocer" },
        {
          type: "list",
          items: [
            "`toList()` (Java 16+): lista inmutable. `Collectors.toList()` devuelve una mutable sin garantía de tipo.",
            "`toMap(clave, valor)`: lanza `IllegalStateException` si hay claves duplicadas; pasa una función de fusión como tercer argumento.",
            "`groupingBy(clave, colectorDescendente)`: agrupa y luego cuenta (`counting`), suma (`summingLong`) o mapea (`mapping`).",
            "`partitioningBy(predicado)`: divide en dos grupos, `true` y `false`.",
            "`joining(\", \")`: concatena Strings con separador, prefijo y sufijo opcionales.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita efectos secundarios dentro de `map` o `filter` (modificar una lista externa, escribir en la base de datos). Los streams asumen funciones sin estado; con efectos secundarios el código se vuelve frágil y se rompe por completo al pasar a `parallelStream()`.",
        },
        { type: "h2", text: "Optional y streams primitivos" },
        {
          type: "p",
          text: "Operaciones como `findFirst`, `max` o `min` devuelven `Optional<T>` porque puede no haber resultado. Encadena `map`, `filter` y `orElse`/`orElseThrow` en lugar de llamar a `get()` sin comprobar. Para números usa `IntStream`, `LongStream` y `DoubleStream`: evitan el boxing y ofrecen `sum`, `average` y `summaryStatistics`.",
        },
        {
          type: "code",
          lang: "java",
          code: `String email = usuarios.stream()
        .filter(u -> u.id().equals(id))
        .findFirst()
        .map(Usuario::email)
        .orElseThrow(() -> new UsuarioNoEncontrado(id));

int sumaCuadrados = IntStream.rangeClosed(1, 10).map(x -> x * x).sum(); // 385`,
        },
        { type: "h2", text: "Cuándo NO usar streams" },
        {
          type: "p",
          text: "Un bucle `for` sigue siendo mejor cuando necesitas salir temprano con lógica compleja, manejar excepciones verificadas, modificar varias variables a la vez o cuando el stream requiere trucos como arrays de un elemento para acumular estado. Los streams paralelos solo convienen con muchos datos, operaciones costosas por elemento y sin bloqueos; usan el `ForkJoinPool` común compartido por toda la JVM, así que en un servidor web pueden perjudicar a otras tareas. Mide antes de paralelizar. Como regla práctica de legibilidad: si un pipeline necesita más de cinco o seis operaciones o un comentario para entenderse, extrae partes a métodos con nombre o vuelve a un bucle.",
        },
      ],
      keyTakeaways: [
        "Las lambdas implementan interfaces funcionales como `Function`, `Predicate`, `Supplier` y `Consumer`.",
        "Un stream es fuente + operaciones intermedias perezosas + una operación terminal.",
        "`groupingBy`, `toMap`, `partitioningBy` y `joining` resuelven la mayoría de agregaciones.",
        "Evita efectos secundarios en los streams y usa un `for` cuando la lógica es imperativa.",
      ],
    },
    {
      slug: "java-excepciones-e-io",
      title: "Excepciones, try-with-resources y E/S con NIO",
      summary:
        "Excepciones verificadas y no verificadas, cómo diseñar las tuyas, try-with-resources y lectura y escritura de archivos con java.nio.file.",
      skillId: "java",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Manejar errores bien es lo que separa un servicio robusto de uno que falla en silencio o expone trazas al usuario. Java tiene un sistema de excepciones con una particularidad única entre los lenguajes populares: las **excepciones verificadas**, que el compilador te obliga a manejar. Entender cuándo usar cada tipo, y cómo liberar recursos correctamente, es fundamental para trabajar con archivos, redes y bases de datos.",
        },
        { type: "h2", text: "La jerarquía" },
        {
          type: "list",
          items: [
            "`Throwable` es la raíz. Debajo están `Error` y `Exception`.",
            "`Error` (`OutOfMemoryError`, `StackOverflowError`): problemas graves de la JVM; no los captures salvo para registrar y terminar.",
            "`Exception` **verificadas** (`IOException`, `SQLException`): el compilador exige capturarlas o declararlas con `throws`.",
            "`RuntimeException` **no verificadas** (`IllegalArgumentException`, `NullPointerException`, `IllegalStateException`): errores de programación o de reglas de negocio; no requieren declaración.",
          ],
        },
        {
          type: "p",
          text: "La tendencia moderna, que siguen Spring y la mayoría de frameworks, es usar **excepciones no verificadas** para casi todo y reservar las verificadas para situaciones recuperables que quien llama realmente debe considerar. Las verificadas no se llevan bien con lambdas y obligan a declarar `throws` en cadenas largas de métodos.",
        },
        { type: "h2", text: "Captura, envoltura y buenas prácticas" },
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
}

public Config cargar(Path ruta) {
    try {
        return parser.parse(Files.readString(ruta));
    } catch (NoSuchFileException e) {
        return Config.porDefecto();                    // caso recuperable
    } catch (IOException e) {
        throw new UncheckedIOException("No se pudo leer " + ruta, e); // conserva la causa
    }
}`,
          caption: "Captura lo específico primero y, al envolver, pasa siempre la excepción original como causa.",
        },
        {
          type: "list",
          items: [
            "Nunca dejes un `catch` vacío: como mínimo registra el error con contexto.",
            "No captures `Exception` o `Throwable` genéricos en el medio del código; hazlo solo en los bordes (un manejador global).",
            "Incluye en el mensaje los datos que permiten diagnosticar (ids, rutas), pero nunca contraseñas ni tokens.",
            "Lanza temprano: valida los argumentos al inicio del método con `Objects.requireNonNull` o `IllegalArgumentException`.",
            "No uses excepciones para el control de flujo normal: son costosas porque capturan la traza de la pila.",
          ],
        },
        { type: "h2", text: "try-with-resources" },
        {
          type: "p",
          text: "Archivos, conexiones y sockets deben cerrarse siempre, incluso si hay un error. El bloque **try-with-resources** llama a `close()` automáticamente sobre cualquier `AutoCloseable`, en orden inverso a la apertura. Si el cuerpo y el `close()` lanzan excepciones, la del cierre se adjunta como **suprimida** en lugar de ocultar la original, algo que el viejo patrón con `finally` hacía mal.",
        },
        {
          type: "code",
          lang: "java",
          code: `try (var conn = dataSource.getConnection();
     var stmt = conn.prepareStatement("SELECT nombre FROM clientes WHERE id = ?")) {
    stmt.setLong(1, id);
    try (var rs = stmt.executeQuery()) {
        return rs.next() ? Optional.of(rs.getString("nombre")) : Optional.empty();
    }
} catch (SQLException e) {
    throw new DataAccessException("Error consultando cliente " + id, e);
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`Files.lines(ruta)` devuelve un stream que mantiene el archivo abierto. Úsalo siempre dentro de un try-with-resources; si no, tendrás fugas de descriptores de archivo en un servidor de larga duración.",
        },
        { type: "h2", text: "E/S moderna con java.nio.file" },
        {
          type: "p",
          text: "Para archivos usa la API `java.nio.file` (`Path`, `Files`) en lugar de la antigua `java.io.File`: los errores son más descriptivos y las operaciones más completas. Especifica siempre la codificación (`StandardCharsets.UTF_8`); desde Java 18 UTF-8 es la predeterminada, pero ser explícito evita sorpresas con versiones antiguas.",
        },
        {
          type: "code",
          lang: "java",
          code: `Path datos = Path.of("datos", "ventas.csv");

// Archivos pequeños: de una vez
String contenido = Files.readString(datos);
Files.writeString(Path.of("salida.txt"), "hola\n", StandardOpenOption.CREATE, StandardOpenOption.APPEND);

// Archivos grandes: línea por línea, sin cargar todo en memoria
try (Stream<String> lineas = Files.lines(datos)) {
    long total = lineas.skip(1)                    // saltar encabezado
            .map(l -> l.split(","))
            .mapToLong(c -> Long.parseLong(c[2]))
            .sum();
}

// Escritura segura: escribe en un temporal y renombra de forma atómica
Path tmp = Files.createTempFile(datos.getParent(), "ventas", ".tmp");
Files.writeString(tmp, nuevoContenido);
Files.move(tmp, datos, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);`,
        },
        {
          type: "p",
          text: "Si tu programa recibe rutas de usuarios, normalízalas y verifica que queden dentro del directorio permitido (`ruta.normalize().startsWith(base)`) para evitar ataques de **path traversal** como `../../etc/passwd`.",
        },
      ],
      keyTakeaways: [
        "Las verificadas obligan a manejar el error; las no verificadas (`RuntimeException`) son la opción habitual hoy.",
        "Al envolver una excepción, pasa la original como causa para no perder la traza.",
        "try-with-resources cierra recursos siempre y conserva las excepciones suprimidas.",
        "Usa `Path` y `Files`, especifica UTF-8 y lee archivos grandes en streaming.",
      ],
    },
    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "java-concurrencia-e-hilos-virtuales",
      title: "Concurrencia en Java: executors, CompletableFuture e hilos virtuales",
      summary:
        "Hilos, condiciones de carrera, executors, CompletableFuture y los hilos virtuales de Java 21: cómo escribir código concurrente correcto y escalable.",
      skillId: "java",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La concurrencia es uno de los puntos fuertes de Java y también una fuente clásica de errores difíciles de reproducir. Desde Java 21 el panorama cambió: los **hilos virtuales** permiten atender cientos de miles de tareas bloqueantes con código simple y secuencial, sin recurrir a programación reactiva. Pero siguen valiendo las reglas de siempre sobre memoria compartida, visibilidad y atomicidad.",
        },
        { type: "h2", text: "El problema: estado compartido" },
        {
          type: "p",
          text: "Cuando dos hilos leen y escriben el mismo dato sin coordinación hay una **condición de carrera**. `contador++` parece una operación, pero son tres: leer, sumar y escribir. Además, el **modelo de memoria de Java** permite que un hilo no vea las escrituras de otro si no hay una relación *happens-before*, que se establece con `synchronized`, `volatile`, locks, clases atómicas o al iniciar y unir hilos.",
        },
        {
          type: "code",
          lang: "java",
          code: `class Metricas {
    private final AtomicLong peticiones = new AtomicLong();          // atómico, sin lock
    private final LongAdder errores = new LongAdder();               // mejor con mucha contención
    private final ConcurrentHashMap<String, LongAdder> porRuta = new ConcurrentHashMap<>();
    private volatile boolean activo = true;                          // solo visibilidad

    void registrar(String ruta, boolean error) {
        peticiones.incrementAndGet();
        if (error) errores.increment();
        porRuta.computeIfAbsent(ruta, r -> new LongAdder()).increment();
    }
}`,
          caption: "Prefiere estructuras concurrentes de java.util.concurrent antes que synchronized manual.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`volatile` garantiza visibilidad, no atomicidad: `volatile int x; x++` sigue teniendo condición de carrera. Y nunca compartas `HashMap`, `ArrayList` o `SimpleDateFormat` entre hilos sin sincronización.",
        },
        { type: "h2", text: "Executors: no crees hilos a mano" },
        {
          type: "p",
          text: "Un `ExecutorService` separa **qué** ejecutar de **cómo**: gestiona un pool de hilos, una cola de tareas y el ciclo de vida. Envías tareas `Runnable` o `Callable` y recibes un `Future`. Desde Java 19, `ExecutorService` implementa `AutoCloseable`, y `close()` espera a que terminen las tareas.",
        },
        {
          type: "code",
          lang: "java",
          code: `try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
    List<Future<Reporte>> futuros = regiones.stream()
            .map(r -> pool.submit(() -> generarReporte(r)))
            .toList();
    for (Future<Reporte> f : futuros) {
        guardar(f.get(30, TimeUnit.SECONDS));   // con timeout, siempre
    }
} // close() espera a que terminen todas las tareas`,
        },
        { type: "h2", text: "CompletableFuture: composición asíncrona" },
        {
          type: "p",
          text: "`CompletableFuture` permite encadenar etapas asíncronas sin bloquear: `thenApply` transforma el resultado, `thenCompose` encadena otra operación asíncrona (como un `flatMap`), `thenCombine` une dos futuros independientes y `exceptionally` o `handle` manejan errores. `orTimeout` evita esperas infinitas.",
        },
        {
          type: "code",
          lang: "java",
          code: `CompletableFuture<Usuario> usuario = CompletableFuture.supplyAsync(() -> api.usuario(id), executor);
CompletableFuture<List<Pedido>> pedidos = CompletableFuture.supplyAsync(() -> api.pedidos(id), executor);

CompletableFuture<Perfil> perfil = usuario
        .thenCombine(pedidos, Perfil::new)            // en paralelo, luego se combinan
        .orTimeout(2, TimeUnit.SECONDS)
        .exceptionally(ex -> Perfil.degradado(id));    // respuesta de respaldo`,
          caption: "Pasa siempre un executor propio: el ForkJoinPool común no está pensado para E/S bloqueante.",
        },
        { type: "h2", text: "Hilos virtuales (Java 21)" },
        {
          type: "p",
          text: "Un hilo de plataforma tradicional se corresponde con un hilo del sistema operativo, reserva una pila de alrededor de 1 MB y cambiar de contexto es costoso; por eso los servidores limitaban sus pools a unos cientos. Un **hilo virtual** lo gestiona la JVM: es muy liviano y, cuando se bloquea en E/S, se **desmonta** de su hilo portador (*carrier*) para que este atienda otro hilo virtual. Puedes crear un hilo virtual por tarea, incluso millones, y escribir código bloqueante simple que escala como el asíncrono.",
        },
        {
          type: "code",
          lang: "java",
          code: `try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    IntStream.range(0, 10_000).forEach(i ->
        executor.submit(() -> {
            var respuesta = httpClient.send(peticion(i), BodyHandlers.ofString()); // bloquea sin costo
            procesar(respuesta.body());
            return null;
        }));
}

Thread.ofVirtual().name("worker-", 0).start(() -> tarea());`,
        },
        {
          type: "list",
          items: [
            "Úsalos para tareas **limitadas por E/S** (HTTP, base de datos, colas). Para cálculo intensivo de CPU no aportan: sigue usando un pool del tamaño de los núcleos.",
            "**No los reutilices en pools**: son baratos, crea uno por tarea. Para limitar la concurrencia hacia un recurso (p.ej. una API con cuota) usa un `Semaphore`.",
            "Cuidado con `ThreadLocal`: con millones de hilos, cachear objetos pesados por hilo dispara la memoria. Considera `ScopedValue` cuando esté disponible de forma estable.",
            "En Java 21, bloquear dentro de `synchronized` provoca **pinning** (el hilo virtual no se desmonta). Prefiere `ReentrantLock` allí; JDK 24 eliminó esta limitación.",
            "Tu pool de conexiones a la base de datos sigue siendo el cuello de botella: más hilos no crean más conexiones.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Diagnostica con `jcmd <pid> Thread.dump_to_file -format=json hilos.json`, que incluye hilos virtuales, y con JDK Flight Recorder, que registra eventos de pinning (`jdk.VirtualThreadPinned`).",
        },
      ],
      keyTakeaways: [
        "Las condiciones de carrera aparecen con estado compartido mutable; usa clases atómicas, `ConcurrentHashMap` o locks.",
        "`volatile` da visibilidad, no atomicidad.",
        "Usa `ExecutorService` y `CompletableFuture` con executors propios y timeouts, nunca hilos sueltos.",
        "Los hilos virtuales escalan tareas de E/S bloqueante; no los agrupes en pools y limita recursos con `Semaphore`.",
      ],
    },
    {
      slug: "java-memoria-y-garbage-collection",
      title: "Memoria de la JVM y garbage collection",
      summary:
        "Heap, stack y metaspace, cómo trabajan G1 y ZGC, cómo configurar la memoria en contenedores y cómo diagnosticar fugas y pausas largas.",
      skillId: "java",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "En Java no liberas memoria a mano: el **recolector de basura** (GC) detecta los objetos inalcanzables y recupera su espacio. Eso elimina categorías enteras de errores, como liberar dos veces o usar memoria ya liberada, pero no elimina los problemas de memoria: siguen existiendo fugas, pausas largas y contenedores que mueren por exceder su límite. Para operar servicios en producción necesitas un modelo mental claro de cómo la JVM usa la memoria.",
        },
        { type: "h2", text: "Las áreas de memoria" },
        {
          type: "list",
          items: [
            "**Heap**: donde viven todos los objetos. Lo gestiona el GC y se configura con `-Xms` (inicial) y `-Xmx` (máximo) o, mejor en contenedores, con `-XX:MaxRAMPercentage`.",
            "**Stack**: una por hilo; guarda los marcos de llamada con variables locales y referencias. La recursión demasiado profunda produce `StackOverflowError`.",
            "**Metaspace**: metadatos de las clases cargadas, fuera del heap. Crece con frameworks que generan clases dinámicamente.",
            "**Memoria nativa**: código compilado por el JIT, buffers directos (`ByteBuffer.allocateDirect`), estructuras del GC y pilas de hilos.",
          ],
        },
        {
          type: "p",
          text: "Un objeto es **alcanzable** si hay un camino de referencias desde una raíz (variables locales de hilos activos, campos `static`, referencias JNI). Todo lo demás es basura. Por eso una **fuga de memoria** en Java es casi siempre una referencia olvidada: un `Map` estático que funciona como caché sin límite, listeners que nunca se desregistran o un `ThreadLocal` que no se limpia en un pool de hilos.",
        },
        { type: "h2", text: "Recolección generacional y los recolectores actuales" },
        {
          type: "p",
          text: "La **hipótesis generacional** dice que la mayoría de los objetos muere joven. Los recolectores aprovechan esto separando la generación joven, que se limpia con frecuencia y rápido copiando los pocos sobrevivientes, de la generación vieja, que se recolecta con menos frecuencia.",
        },
        {
          type: "list",
          items: [
            "**G1** (predeterminado): divide el heap en regiones y prioriza las que tienen más basura. Busca pausas acotadas (por defecto, objetivo de 200 ms con `-XX:MaxGCPauseMillis`). La opción equilibrada para la mayoría de servicios.",
            "**ZGC**: hace casi todo el trabajo de forma concurrente con pausas de menos de un milisegundo incluso con heaps de terabytes. Java 21 añadió su modo generacional (`-XX:+UseZGC -XX:+ZGenerational`), que es el predeterminado desde JDK 23. Ideal cuando la latencia es crítica, a cambio de algo más de CPU.",
            "**Parallel GC**: maximiza el throughput con pausas más largas; útil en procesos batch.",
            "**Serial GC**: un solo hilo; la JVM lo elige sola en contenedores muy pequeños (menos de 2 CPU o de unos 1,8 GB de memoria).",
          ],
        },
        { type: "h2", text: "Memoria en contenedores" },
        {
          type: "p",
          text: "La JVM moderna detecta los límites de CPU y memoria del contenedor (cgroups), pero por defecto usa solo el 25 % de la memoria para el heap. Configura el porcentaje explícitamente y deja margen para la memoria fuera del heap: si el total del proceso supera el límite, el kernel lo mata con **OOMKilled** sin que veas un `OutOfMemoryError`.",
        },
        {
          type: "code",
          lang: "bash",
          code: `java \\
  -XX:MaxRAMPercentage=75 \\
  -XX:+UseG1GC \\
  -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp/dumps \\
  -Xlog:gc*:file=/tmp/gc.log:time,uptime:filecount=5,filesize=10m \\
  -jar app.jar`,
          caption: "Opciones razonables para un servicio en Kubernetes: heap relativo, volcado ante OOM y logs de GC rotados.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No copies ajustes de GC de un blog antiguo. Flags como `-XX:+UseConcMarkSweepGC` ya no existen (CMS se eliminó en Java 14) y muchas optimizaciones manuales empeoran a los recolectores modernos. Empieza por los valores por defecto y cambia solo con mediciones.",
        },
        { type: "h2", text: "Diagnóstico en la práctica" },
        {
          type: "code",
          lang: "bash",
          code: `jcmd <pid> GC.heap_info                  # uso actual del heap
jcmd <pid> GC.class_histogram | head -20 # qué clases ocupan más memoria
jcmd <pid> GC.heap_dump /tmp/heap.hprof  # volcado para analizar con Eclipse MAT
jcmd <pid> JFR.start duration=60s filename=/tmp/app.jfr   # perfil de bajo costo
jcmd <pid> VM.native_memory summary      # requiere -XX:NativeMemoryTracking=summary`,
        },
        {
          type: "p",
          text: "Para encontrar una fuga, toma dos volcados de heap separados en el tiempo y compáralos en Eclipse MAT o VisualVM: busca qué colecciones crecen y sigue la cadena de referencias hasta la raíz que las retiene. Para pausas, revisa el log de GC: si las recolecciones completas son frecuentes, el heap es pequeño para tu conjunto de datos vivos o hay una fuga. Reducir la **tasa de asignación** (menos objetos temporales en caminos calientes) suele mejorar más que ajustar flags.",
        },
      ],
      keyTakeaways: [
        "El heap guarda objetos; las pilas, metaspace y memoria nativa también cuentan para el límite del contenedor.",
        "Una fuga en Java es una referencia olvidada desde una raíz, típicamente cachés estáticas sin límite.",
        "G1 es el predeterminado equilibrado; ZGC generacional ofrece pausas submilisegundo.",
        "En contenedores usa `MaxRAMPercentage`, volcados ante OOM, logs de GC y JFR para diagnosticar.",
      ],
    },
    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "java-testing-junit-5-y-mockito",
      title: "Testing en Java con JUnit 5, AssertJ y Mockito",
      summary:
        "Tests unitarios claros con JUnit 5 y AssertJ, tests parametrizados, dobles de prueba con Mockito y una estrategia de testing sostenible.",
      skillId: "java",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Los tests son la red de seguridad que te permite cambiar código con confianza. En Java el estándar es **JUnit 5** (Jupiter) para estructurar y ejecutar pruebas, **AssertJ** para aserciones legibles y **Mockito** para reemplazar dependencias por dobles controlados. Lo importante no es la cantidad de tests, sino que verifiquen comportamiento, fallen por razones claras y sean rápidos.",
        },
        { type: "h2", text: "Un test bien estructurado" },
        {
          type: "code",
          lang: "java",
          code: `class CarritoTest {

    @Test
    @DisplayName("aplica el descuento cuando el total supera el umbral")
    void aplicaDescuentoSobreUmbral() {
        // Arrange
        var carrito = new Carrito(Descuento.porcentaje(10), 10_000);
        carrito.agregar(new Item("teclado", 12_000));

        // Act
        long total = carrito.total();

        // Assert
        assertThat(total).isEqualTo(10_800);
    }

    @Test
    void rechazaCantidadesNegativas() {
        var carrito = new Carrito(Descuento.ninguno(), 0);

        assertThatThrownBy(() -> carrito.agregar(new Item("mouse", -1)))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("precio");
    }
}`,
          caption: "Arrange-Act-Assert, nombres que describen el comportamiento y una idea por test.",
        },
        {
          type: "list",
          items: [
            "`@BeforeEach` y `@AfterEach` preparan y limpian por test; `@BeforeAll` una vez por clase (método `static`).",
            "`@Nested` agrupa escenarios relacionados dentro de una clase interna.",
            "`@Disabled` con un motivo, nunca tests comentados.",
            "`@Timeout` evita que un test colgado bloquee todo el pipeline.",
            "`@TempDir` inyecta un directorio temporal que se borra al terminar.",
          ],
        },
        {
          type: "p",
          text: "AssertJ brilla con colecciones y objetos: `assertThat(pedidos).extracting(Pedido::estado).containsExactly(\"PAGADO\", \"ENVIADO\")` o `assertThat(usuario).usingRecursiveComparison().ignoringFields(\"id\").isEqualTo(esperado)`. Los mensajes de error muestran exactamente qué difiere, lo que ahorra mucho tiempo cuando un test falla en el CI. Usa `assertAll` de JUnit o las *soft assertions* de AssertJ cuando quieras ver todos los fallos de un objeto a la vez en lugar de solo el primero.",
        },
        { type: "h2", text: "Tests parametrizados" },
        {
          type: "code",
          lang: "java",
          code: `@ParameterizedTest(name = "{0} es un email válido: {1}")
@CsvSource({
    "ana@correo.com, true",
    "ana@,           false",
    "@correo.com,    false",
    "'',             false"
})
void validaEmails(String email, boolean esperado) {
    assertThat(Email.esValido(email)).isEqualTo(esperado);
}`,
        },
        {
          type: "p",
          text: "Cada fila se reporta como un caso independiente, así sabes exactamente qué entrada falló. También existen `@ValueSource`, `@EnumSource` y `@MethodSource` para casos más complejos.",
        },
        { type: "h2", text: "Dobles de prueba con Mockito" },
        {
          type: "p",
          text: "Cuando la clase bajo prueba depende de una base de datos, una API externa o el reloj, sustituye esas dependencias por dobles. Un **stub** devuelve respuestas predefinidas (`when(...).thenReturn(...)`); un **mock** además permite verificar interacciones (`verify`). Gracias a la inyección por constructor, no necesitas ningún framework para pasarlos.",
        },
        {
          type: "code",
          lang: "java",
          code: `@ExtendWith(MockitoExtension.class)
class ServicioPedidosTest {

    @Mock PedidoRepository repo;
    @Mock Notificador notificador;
    Clock reloj = Clock.fixed(Instant.parse("2026-03-01T10:00:00Z"), ZoneOffset.UTC);

    @Test
    void confirmaYNotifica() {
        var pedido = Pedido.nuevo("p-1", "ana@correo.com");
        when(repo.buscar("p-1")).thenReturn(Optional.of(pedido));
        var servicio = new ServicioPedidos(repo, notificador, reloj);

        servicio.confirmar("p-1");

        assertThat(pedido.confirmadoEn()).isEqualTo(Instant.parse("2026-03-01T10:00:00Z"));
        verify(notificador).enviar(eq("ana@correo.com"), contains("p-1"));
        verifyNoMoreInteractions(notificador);
    }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "No simules lo que no te pertenece ni los objetos de valor: simular un `List` o un record es una señal de mal diseño. Y si un test necesita diez mocks, la clase tiene demasiadas responsabilidades; ese es el problema real.",
        },
        {
          type: "p",
          text: "Cuando necesites inspeccionar el argumento exacto que recibió un colaborador, usa un `ArgumentCaptor`: capturas el objeto en `verify(repo).guardar(captor.capture())` y luego haces aserciones normales sobre `captor.getValue()`. Mockito en modo estricto (el predeterminado con `MockitoExtension`) además falla si defines stubs que el test nunca usa, lo que mantiene los tests limpios. Para tipos `final` y métodos estáticos, Mockito 5 ya usa el *inline mock maker* por defecto, aunque simular estáticos suele indicar que conviene inyectar esa dependencia.",
        },
        { type: "h2", text: "Estrategia: qué probar y cómo" },
        {
          type: "list",
          items: [
            "**Unitarios** (la mayoría): lógica de dominio pura, milisegundos por test, sin red ni disco.",
            "**Integración**: repositorios contra una base de datos real en un contenedor con **Testcontainers**, clientes HTTP contra un servidor simulado (WireMock).",
            "**Pocos end-to-end**: los flujos críticos del negocio.",
            "Mide cobertura con **JaCoCo**, pero úsala para encontrar código sin probar, no como objetivo; la mutación con **PIT** revela tests que no verifican nada.",
            "Separa unitarios e integración en el build: Surefire corre `*Test` en `test` y Failsafe corre `*IT` en `verify`.",
          ],
        },
        {
          type: "p",
          text: "Un test inestable (flaky) es peor que no tener test, porque enseña al equipo a ignorar fallos. Las causas habituales son el reloj real, el orden de iteración de un `HashMap`, esperas con `Thread.sleep` y estado compartido entre tests. Inyecta un `Clock`, ordena antes de comparar y usa herramientas como Awaitility para condiciones asíncronas.",
        },
      ],
      keyTakeaways: [
        "Estructura cada test en Arrange-Act-Assert con nombres que describan el comportamiento.",
        "Usa `@ParameterizedTest` para cubrir muchos casos sin duplicar código.",
        "Mockito sustituye dependencias externas; la inyección por constructor hace innecesaria la magia.",
        "Combina muchos unitarios rápidos con tests de integración reales usando Testcontainers.",
      ],
    },
    {
      slug: "java-rendimiento-y-seguridad",
      title: "Rendimiento y seguridad en aplicaciones Java",
      summary:
        "Mide con JMH y Flight Recorder, evita los cuellos de botella típicos y protege tu app Java de inyección, deserialización y dependencias vulnerables.",
      skillId: "java",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Llevar Java a producción exige dos disciplinas complementarias: medir antes de optimizar y asumir que toda entrada externa es hostil. En ambos casos el error más común es actuar por intuición. Los equipos senior se apoyan en herramientas concretas: **JMH** y **JDK Flight Recorder** para el rendimiento, y prácticas y escáneres específicos para la seguridad.",
        },
        { type: "h2", text: "Medir bien: JMH y perfiles" },
        {
          type: "p",
          text: "Medir con `System.currentTimeMillis()` alrededor de un bucle es casi siempre engañoso: el JIT puede eliminar código cuyo resultado no se usa, el warm-up distorsiona las primeras iteraciones y el GC introduce ruido. **JMH** (Java Microbenchmark Harness), del propio equipo de OpenJDK, resuelve esos problemas con iteraciones de calentamiento, varias ejecuciones en procesos separados y `Blackhole` para consumir resultados.",
        },
        {
          type: "code",
          lang: "java",
          code: `@State(Scope.Benchmark)
@BenchmarkMode(Mode.AverageTime)
@OutputTimeUnit(TimeUnit.MICROSECONDS)
@Warmup(iterations = 3) @Measurement(iterations = 5) @Fork(2)
public class ConcatBenchmark {
    List<String> palabras = IntStream.range(0, 1_000).mapToObj(i -> "p" + i).toList();

    @Benchmark
    public String conStringBuilder() {
        var sb = new StringBuilder();
        for (String p : palabras) sb.append(p).append(',');
        return sb.toString();
    }

    @Benchmark
    public String conJoining() {
        return String.join(",", palabras);
    }
}`,
          caption: "Devolver el resultado evita que el JIT elimine el trabajo como código muerto.",
        },
        {
          type: "p",
          text: "Para entender un sistema completo, perfila en condiciones reales. **JDK Flight Recorder** (JFR) viene incluido, tiene un costo muy bajo (habitualmente alrededor del 1 %) y registra CPU, asignaciones, bloqueos, GC y E/S; abre las grabaciones con **JDK Mission Control**. **async-profiler** genera flame graphs precisos de CPU y memoria.",
        },
        { type: "h2", text: "Cuellos de botella típicos" },
        {
          type: "list",
          items: [
            "Consultas N+1 y llamadas remotas dentro de bucles: casi siempre pesan más que cualquier optimización de CPU.",
            "Concatenar Strings en bucles con `+`, autoboxing en caminos calientes (`List<Integer>` en vez de `int[]`) y expresiones regulares compiladas en cada llamada: guarda el `Pattern` en un campo `static final`.",
            "Logs costosos: usa marcadores de posición (`log.debug(\"id={}\", id)`) en lugar de concatenar.",
            "Pools mal dimensionados: conexiones de base de datos insuficientes o hilos de plataforma bloqueados en E/S.",
            "Excepciones como control de flujo: capturar la traza de la pila es caro.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Optimiza en este orden: algoritmo y estructura de datos, E/S (menos viajes y por lotes), asignaciones en caminos calientes y solo al final ajustes de la JVM. Y valida cada cambio con una medición.",
        },
        { type: "h2", text: "Seguridad: inyección y entradas no confiables" },
        {
          type: "p",
          text: "La vulnerabilidad más frecuente sigue siendo la **inyección**. Nunca construyas SQL, comandos del sistema, consultas LDAP o expresiones con concatenación de datos del usuario. Usa `PreparedStatement` con parámetros, o tu ORM con parámetros enlazados, y `ProcessBuilder` con una lista de argumentos en lugar de una línea de shell.",
        },
        {
          type: "code",
          lang: "java",
          code: `// MAL: inyección SQL
String sql = "SELECT * FROM usuarios WHERE email = '" + email + "'";

// BIEN: parámetros enlazados
try (var ps = conn.prepareStatement("SELECT id, nombre FROM usuarios WHERE email = ?")) {
    ps.setString(1, email);
    try (var rs = ps.executeQuery()) { /* ... */ }
}

// Contraseñas: nunca en texto plano ni con un hash rápido como SHA-256
// usa un algoritmo adaptativo (bcrypt, scrypt o Argon2), p.ej. vía Spring Security Crypto
String hash = passwordEncoder.encode(passwordPlano);

// Aleatoriedad para tokens: SecureRandom, nunca Random
byte[] token = new byte[32];
new SecureRandom().nextBytes(token);
String valor = Base64.getUrlEncoder().withoutPadding().encodeToString(token);`,
        },
        { type: "h2", text: "Riesgos propios del ecosistema Java" },
        {
          type: "list",
          items: [
            "**Deserialización nativa**: `ObjectInputStream.readObject` sobre datos no confiables permite ejecución remota de código mediante cadenas de gadgets. Usa JSON con tipos explícitos y, si no queda otra, un `ObjectInputFilter` con lista blanca.",
            "**Polimorfismo en Jackson**: no actives el tipado por defecto (`activateDefaultTyping`) con datos externos.",
            "**XML**: desactiva entidades externas (XXE) en los parsers (`XMLConstants.FEATURE_SECURE_PROCESSING` y deshabilitando DTDs).",
            "**Dependencias**: Log4Shell (CVE-2021-44228) demostró que una librería de logging puede comprometer un servidor. Escanea con OWASP Dependency-Check, Dependabot o Snyk y actualiza con frecuencia.",
            "**Secretos**: nunca en el código ni en el repositorio; inyéctalos por variables de entorno o un gestor de secretos, y no los registres en logs ni en `toString()`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Mantén la JVM actualizada: las actualizaciones trimestrales de OpenJDK corrigen vulnerabilidades del runtime y de TLS. Ejecutar un JDK sin parches durante años es un riesgo tan real como una dependencia vulnerable.",
        },
        {
          type: "p",
          text: "Finalmente, ejecuta tu aplicación con el mínimo privilegio: un usuario sin permisos de root en el contenedor, una imagen base mínima con solo el runtime necesario (puedes generarlo con `jlink`) y únicamente los puertos imprescindibles abiertos.",
        },
      ],
      keyTakeaways: [
        "Mide con JMH para microbenchmarks y con JFR o async-profiler en condiciones reales.",
        "Los mayores cuellos de botella suelen ser E/S: consultas N+1, llamadas remotas en bucles y pools mal dimensionados.",
        "Usa siempre parámetros enlazados, hashes adaptativos para contraseñas y `SecureRandom` para tokens.",
        "Evita la deserialización nativa de datos externos y escanea y actualiza dependencias y JDK.",
      ],
    },
  ],
};

export default track;
