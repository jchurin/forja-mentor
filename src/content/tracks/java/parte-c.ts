import type { Lesson } from "../../types";

/** Java (formato guiado), lecciones 17–24: el build y todo lo necesario para producción. Plan: docs/curriculum/java.md */
const lessons: Lesson[] = [
  {
    slug: "java-maven-gradle-y-dependencias",
    title: "Maven, Gradle y dependencias",
    summary: "Cómo se organiza un proyecto Java real: estructura de carpetas, dependencias y scopes, Maven frente a Gradle, conflictos de versiones y proyectos multimódulo.",
    skillId: "java",
    level: "intermedio",
    minutes: 9,
    module: "Proyectos reales",
    objective: "leer la estructura de un proyecto Java, agregar dependencias con el scope correcto y diagnosticar conflictos de versiones.",
    blocks: [
      {
        type: "p",
        text: "Tu proyecto ya necesita una librería para leer JSON, otra para conectarse a PostgreSQL y otra para los tests. Descargar cada archivo a mano y armar el comando de `javac` con todos ellos es inviable, y cada integrante del equipo terminaría con versiones distintas. Para eso existen las herramientas de build.",
      },
      {
        type: "term",
        term: "Herramienta de build",
        definition: "un programa que descarga las librerías que tu proyecto necesita, compila, corre los tests y empaqueta el resultado. En Java dominan Maven y Gradle.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "una librería externa que tu proyecto usa, identificada por grupo, nombre y versión, como `com.fasterxml.jackson.core:jackson-databind` más un número de versión.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una herramienta de build es como una lista de compras con entrega a domicilio: escribes qué necesitas y en qué versión, y alguien lo trae de un depósito central (Maven Central), igual para todo el equipo. Nadie va al supermercado por su cuenta.",
      },
      { type: "h2", text: "La estructura de un proyecto" },
      {
        type: "code",
        lang: "text",
        code: `pedidos/
├── pom.xml   (o build.gradle.kts)
├── mvnw      (wrapper: fija la versión de Maven)
└── src/
    ├── main/java/com/forja/pedidos/   ← tu código
    ├── main/resources/                ← configuración
    └── test/java/com/forja/pedidos/   ← tus tests`,
      },
      {
        type: "p",
        text: "Maven y Gradle usan la misma estructura de carpetas, así que lo que aprendas en uno sirve en el otro. Los **paquetes** (`com.forja.pedidos`) siguen las carpetas y se escriben con un dominio al revés. Conviene organizarlos por funcionalidad (`pedidos`, `pagos`) más que por capa técnica: el código que cambia junto queda junto.",
      },
      {
        type: "check",
        question: "Escribiste una clase de test, `PedidoTest.java`. ¿Dónde va?",
        options: [
          "En `src/main/java`, junto al código que prueba, para que compile con él.",
          "En `src/test/java`, en el mismo paquete que la clase que prueba.",
          "En la raíz del proyecto, al lado del archivo de build.",
        ],
        answer: 1,
        explanation: "El código de test vive en `src/test/java` y no se incluye en el artefacto final. Usar el mismo paquete le permite acceder a lo que la clase deja visible dentro del paquete.",
      },
      { type: "h2", text: "Declarar dependencias" },
      {
        type: "code",
        lang: "kotlin",
        code: `plugins { application }
java { toolchain { languageVersion = JavaLanguageVersion.of(25) } }
repositories { mavenCentral() }

dependencies {
    implementation("com.fasterxml.jackson.core:jackson-databind:2.18.2")
    runtimeOnly("org.postgresql:postgresql:42.7.4")
    testImplementation(platform("org.junit:junit-bom:6.0.3"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

application { mainClass = "com.forja.pedidos.Main" }
tasks.test { useJUnitPlatform() }`,
        caption: "build.gradle.kts. Las versiones son de ejemplo: usa las últimas estables. La toolchain descarga el JDK correcto.",
      },
      {
        type: "term",
        term: "Scope",
        definition: "la indicación de dónde se usa una dependencia: al compilar, solo al ejecutar o solo en los tests.",
      },
      {
        type: "p",
        text: "`implementation` está disponible al compilar y al ejecutar; `runtimeOnly`, solo al ejecutar (como el driver de la base de datos, que tu código no usa directamente); `testImplementation`, solo en los tests. El **BOM** (`platform(...)`) fija las versiones de toda una familia de librerías para que combinen entre sí.",
      },
      {
        type: "compare",
        caption: "Maven frente a Gradle",
        columns: ["Maven", "Gradle"],
        rows: [
          { label: "Archivo", values: ["`pom.xml` (XML)", "`build.gradle.kts` (Kotlin)"] },
          { label: "Estilo", values: ["Declarativo: se lee igual en cualquier empresa", "Programable y flexible"] },
          { label: "Velocidad", values: ["Correcta", "Builds incrementales: rehace solo lo que cambió"] },
          { label: "Scopes", values: ["`compile`, `runtime`, `test`, `provided`", "`implementation`, `runtimeOnly`, `testImplementation`"] },
          { label: "Comando típico", values: ["`./mvnw verify`", "`./gradlew build`"] },
        ],
      },
      {
        type: "check",
        question: "Agregas el driver de PostgreSQL. Lo usa el pool de conexiones al ejecutar, pero tu código nunca importa sus clases. ¿Qué scope le das en Gradle?",
        options: ["`implementation`", "`runtimeOnly`", "`testImplementation`"],
        answer: 1,
        explanation: "Si tu código no lo usa al compilar, no tiene por qué estar disponible ahí. `runtimeOnly` lo incluye al ejecutar y evita que alguien termine dependiendo de sus clases internas por accidente.",
      },
      { type: "h2", text: "Conflictos de versiones" },
      {
        type: "p",
        text: "Cada librería trae sus propias dependencias, llamadas **transitivas**. Si dos librerías piden versiones distintas de una tercera, la herramienta elige una: Maven, la más cercana en el árbol; Gradle, la más alta. A veces la elegida no es compatible, y al ejecutar aparece un `NoSuchMethodError` o un `ClassNotFoundException`.",
      },
      {
        type: "code",
        lang: "bash",
        code: `./mvnw dependency:tree      # árbol completo de dependencias (Maven)
./gradlew dependencies      # lo mismo en Gradle
./mvnw clean verify         # build completo con tests, como en el CI
./gradlew :api:test         # solo los tests del módulo api`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Versiona siempre el **wrapper** (`mvnw` o `gradlew`, con su carpeta) en el repositorio: así el equipo y el CI usan exactamente la misma versión de la herramienta, sin instalar nada. Y evita versiones dinámicas como `1.+`: el build de mañana podría traer algo distinto.",
      },
      { type: "h2", text: "Proyectos multimódulo" },
      {
        type: "p",
        text: "Cuando un sistema crece, se divide en **módulos**, por ejemplo `dominio`, `infraestructura` y `api`, cada uno con su archivo de build. La herramienta calcula el orden de compilación a partir de las dependencias entre módulos: primero los que no dependen de nadie. Si detecta un ciclo, falla.",
      },
      {
        type: "diagram",
        caption: "Cada módulo se compila después de los módulos de los que depende.",
        layout: "flow",
        nodes: [
          { label: "dominio", sub: "no depende de nadie" },
          { label: "infraestructura", sub: "usa dominio" },
          { label: "api", sub: "usa los dos", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Los módulos también protegen la arquitectura: si `dominio` no declara una dependencia hacia `infraestructura`, el compilador impide que el código de negocio use la base de datos directamente.",
      },
      {
        type: "try",
        prompt: "Tienes cuatro módulos: `app` depende de `web` y de `core`; `web` depende de `core`; `cli` depende de `core`, y `core` no depende de nadie. ¿En qué orden se pueden compilar?",
        answer: "Primero `core`, porque no depende de nadie. Después `cli` y `web`, en cualquier orden, porque solo necesitan `core`. Al final `app`. Un orden válido es `core`, `cli`, `web`, `app`. El ejercicio de esta lección te pide calcularlo con código.",
      },
      {
        type: "check",
        question: "El módulo `core` declara una dependencia hacia `api`, y `api` ya dependía de `core`. ¿Qué pasa al compilar?",
        options: [
          "Compila en cualquier orden, porque cada módulo se compila por separado.",
          "Falla: hay un ciclo y no existe un orden válido.",
          "La herramienta compila `api` dos veces, una antes y otra después de `core`.",
        ],
        answer: 1,
        explanation: "Para compilar `core` hace falta `api`, y para compilar `api` hace falta `core`: ninguno puede ir primero. Maven y Gradle detectan el ciclo y se detienen. La solución suele ser mover lo compartido a un módulo nuevo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con el proyecto organizado, empieza la parte de producción. La primera pregunta que aparece en un servidor real es qué pasa cuando muchas personas usan tu código al mismo tiempo: la concurrencia.",
      },
    ],
    keyTakeaways: [
      "Maven y Gradle descargan dependencias, compilan, corren tests y empaquetan con la misma estructura de carpetas.",
      "El scope dice dónde se usa cada dependencia: al compilar, al ejecutar o en los tests.",
      "Los conflictos de versiones se diagnostican con `dependency:tree` o `gradle dependencies` y se fijan con BOMs.",
      "En un proyecto multimódulo, cada módulo se compila después de sus dependencias, y los ciclos están prohibidos.",
    ],
    practice: ["java-orden-de-build-de-modulos"],
  },
  {
    slug: "java-concurrencia-y-estado-compartido",
    title: "Concurrencia: varios hilos, un mismo dato",
    summary: "Qué es una condición de carrera, por qué contador++ no es seguro y cómo corregirlo con clases atómicas, ConcurrentHashMap y ExecutorService.",
    skillId: "java",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "detectar una condición de carrera y corregirla con clases atómicas, `ConcurrentHashMap` o un `ExecutorService`.",
    blocks: [
      {
        type: "p",
        text: "Una página de entradas para un recital cuenta cuántas se vendieron. En las pruebas, con una persona comprando, el contador es exacto. El día de la venta, con miles de compras a la vez, marca menos entradas de las que realmente se vendieron. No hay ningún error en los logs: es una condición de carrera.",
      },
      {
        type: "term",
        term: "Hilo",
        definition: "una línea de ejecución dentro de tu programa. Un servidor usa muchos hilos a la vez para atender a varias personas al mismo tiempo.",
      },
      {
        type: "term",
        term: "Condición de carrera",
        definition: "un error que aparece cuando dos hilos leen y modifican el mismo dato a la vez, y el resultado depende de quién llega primero.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Dos cajeros comparten un cuaderno donde anotan el total de ventas. Los dos leen «100» al mismo tiempo, cada uno suma su venta y escribe «101». Se vendieron dos entradas, pero el cuaderno registra una. Eso es exactamente lo que le pasa a `vendidas++` con dos hilos.",
      },
      { type: "h2", text: "Por qué contador++ no es seguro" },
      {
        type: "code",
        lang: "java",
        code: `class Contador {
    private int vendidas = 0;
    void vender() { vendidas++; }       // leer, sumar, escribir: tres pasos
    int total() { return vendidas; }
}

var c = new Contador();
try (var pool = Executors.newFixedThreadPool(8)) {
    for (int i = 0; i < 10_000; i++) pool.submit(c::vender);
}                                        // close() espera a que terminen
System.out.println(c.total());           // muchas veces, menos de 10000`,
      },
      {
        type: "p",
        text: "Ocho hilos ejecutan `vender` diez mil veces en total. `vendidas++` parece una sola operación, pero son tres: leer el valor, sumarle uno y escribirlo. Si dos hilos leen a la vez, una de las sumas se pierde. Además, sin coordinación, un hilo puede no ver lo que escribió otro: Java solo garantiza esa visibilidad con herramientas específicas.",
      },
      {
        type: "check",
        question: "Con el código de arriba, ¿por qué el resultado cambia de una ejecución a otra?",
        options: [
          "Porque el pool pierde algunas tareas al cerrarse antes de que terminen todas.",
          "Porque dos hilos pueden leer el mismo valor y una de las sumas se pierde.",
          "Porque un `int` no admite números mayores a 9.999 y se reinicia al pasarse.",
        ],
        answer: 1,
        explanation: "El pool ejecuta todas las tareas, pero el incremento no es atómico. Cuántas sumas se pierden depende de cómo el sistema intercale los hilos, que cambia en cada ejecución. Por eso estos errores son tan difíciles de reproducir.",
      },
      { type: "h2", text: "Las herramientas seguras" },
      {
        type: "code",
        lang: "java",
        code: `class Metricas {
    private final AtomicLong vendidas = new AtomicLong();
    private final ConcurrentHashMap<String, LongAdder> porSector = new ConcurrentHashMap<>();

    void vender(String sector) {
        vendidas.incrementAndGet();                                      // atómico
        porSector.computeIfAbsent(sector, s -> new LongAdder()).increment();
    }

    synchronized void reiniciar() { /* un solo hilo a la vez aquí */ }
}`,
      },
      {
        type: "p",
        text: "`AtomicLong` hace la lectura, la suma y la escritura como un paso indivisible. `ConcurrentHashMap` es un mapa preparado para muchos hilos, y `LongAdder`, un contador que rinde mejor cuando muchísimos hilos suman a la vez. `synchronized` deja entrar a un solo hilo por vez a un método: sirve, pero si lo usas en todo, los hilos hacen fila y se pierde la ventaja.",
      },
      {
        type: "compare",
        caption: "Qué usar según el caso",
        columns: ["Herramienta", "Cuidado"],
        rows: [
          { label: "Contar", values: ["`AtomicLong` o `LongAdder`", "No uses un `int` o un `long` comunes"] },
          { label: "Mapa compartido", values: ["`ConcurrentHashMap`", "Un `HashMap` puede corromperse con varios hilos"] },
          { label: "Varias operaciones que van juntas", values: ["`synchronized` o `ReentrantLock`", "Mantén el bloque lo más corto posible"] },
          { label: "Datos que no cambian", values: ["Objetos inmutables (records, `List.of`)", "Ninguno: son seguros por naturaleza"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`volatile` garantiza que todos los hilos vean el último valor escrito, pero no hace atómica la operación: con `volatile int x;`, la línea `x++` sigue teniendo condición de carrera. Úsalo solo para banderas simples, como `volatile boolean activo`.",
      },
      { type: "h2", text: "Executors: no crees hilos a mano" },
      {
        type: "term",
        term: "ExecutorService",
        definition: "un administrador de hilos: le envías tareas y él decide qué hilo ejecuta cada una, con una cola para las que esperan. Se cierra con `close()`, que espera a que terminen.",
      },
      {
        type: "code",
        lang: "java",
        code: `try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
    List<Future<Reporte>> futuros = regiones.stream()
            .map(region -> pool.submit(() -> generarReporte(region)))
            .toList();
    for (Future<Reporte> f : futuros) {
        guardar(f.get(30, TimeUnit.SECONDS));   // espera el resultado, con límite
    }
}`,
      },
      {
        type: "p",
        text: "`submit` devuelve un `Future`: un comprobante para retirar el resultado cuando esté listo. `get` espera ese resultado; ponle siempre un tiempo máximo, para que una tarea colgada no bloquee todo para siempre. `ExecutorService` funciona con try-with-resources, así que nunca te olvidas de cerrarlo.",
      },
      {
        type: "try",
        prompt: "Tienes un `HashMap<String, Integer> visitas` que actualizan muchos hilos a la vez, uno por cada página vista. ¿Cómo lo arreglas?",
        answer: "Cámbialo por un `ConcurrentHashMap<String, Integer>` y actualiza con `visitas.merge(pagina, 1, Integer::sum)`, que en ese mapa es atómico. Si hay muchísimas escrituras, `ConcurrentHashMap<String, LongAdder>` con `computeIfAbsent(...).increment()` rinde mejor. Un `HashMap` compartido puede perder datos o quedar corrupto.",
      },
      {
        type: "check",
        question: "Un servicio crea un `new Thread(...)` por cada petición, y con mucho tráfico el servidor se queda sin memoria. ¿Qué cambio es el adecuado?",
        options: [
          "Darle más memoria al servidor, para que entren todos los hilos que se crean con el tráfico.",
          "Usar un `ExecutorService` que administre los hilos y encole las tareas que esperan.",
          "Marcar los hilos como `volatile`, para que la JVM libere su memoria al terminar cada petición.",
        ],
        answer: 1,
        explanation: "Cada hilo clásico consume bastante memoria, y crearlos sin límite termina mal con cualquier cantidad de memoria. Un executor controla cuántos hay a la vez. En la próxima lección vas a ver otra opción para tareas que esperan: los hilos virtuales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un pool limita cuántas tareas corren a la vez, y eso es un problema cuando la mayoría de los hilos solo espera respuestas de la red. En la próxima lección vas a conocer los hilos virtuales, que cambian esa cuenta.",
      },
    ],
    keyTakeaways: [
      "Dos hilos que modifican el mismo dato sin coordinación producen condiciones de carrera.",
      "`x++` no es atómico: usa `AtomicLong`, `LongAdder` o `ConcurrentHashMap`.",
      "`volatile` da visibilidad, no atomicidad; los objetos inmutables son seguros entre hilos.",
      "Usa un `ExecutorService` en lugar de crear hilos a mano, y espera resultados siempre con un límite de tiempo.",
    ],
  },
  {
    slug: "java-hilos-virtuales-y-completablefuture",
    title: "Hilos virtuales y tareas en paralelo",
    summary: "Atiende miles de tareas que esperan con hilos virtuales, limita recursos escasos con Semaphore y combina llamadas en paralelo con CompletableFuture.",
    skillId: "java",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "atender miles de tareas de espera con hilos virtuales y combinar llamadas en paralelo con `CompletableFuture`.",
    blocks: [
      {
        type: "p",
        text: "Un buscador de vuelos consulta 20 aerolíneas por cada búsqueda. Cada consulta tarda medio segundo, casi todo esperando la respuesta de la red. Con un pool de 200 hilos, en cuanto llegan diez búsquedas a la vez, todos los hilos están ocupados… esperando. El problema no es la CPU: son hilos caros que pasan el tiempo sin hacer nada.",
      },
      {
        type: "term",
        term: "Hilo de plataforma",
        definition: "el hilo clásico de Java, que corresponde a un hilo del sistema operativo. Es pesado: cada uno reserva bastante memoria y no puedes tener cientos de miles.",
      },
      {
        type: "term",
        term: "Hilo virtual",
        definition: "un hilo liviano que administra la JVM. Cuando se queda esperando (la red, la base de datos), libera el hilo real sobre el que corría para que atienda a otro. Puedes crear millones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. Con hilos de plataforma, cada mesero atiende una mesa y se queda parado al lado mientras la cocina prepara el plato. Con hilos virtuales, el mesero toma el pedido, atiende otras mesas y vuelve cuando el plato está listo. Funciona mientras lo que se espera es la cocina: si el trabajo lo hace el propio mesero, no hay ganancia.",
      },
      { type: "h2", text: "Un hilo virtual por tarea" },
      {
        type: "code",
        lang: "java",
        code: `try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    List<Future<Cotizacion>> futuros = aerolineas.stream()
            .map(a -> executor.submit(() -> consultar(a, busqueda)))   // espera sin costo
            .toList();
    for (var f : futuros) {
        resultados.add(f.get());
    }
}`,
      },
      {
        type: "p",
        text: "El código es igual al de un pool común: secuencial, fácil de leer y de depurar. La diferencia es que cada tarea tiene su propio hilo virtual y, mientras `consultar` espera la respuesta HTTP, el hilo real queda libre para otra tarea. Los hilos virtuales son estables desde Java 21.",
      },
      {
        type: "check",
        question: "¿En qué tarea aportan más los hilos virtuales?",
        options: [
          "Calcular el hash de diez millones de contraseñas, repartiendo el cálculo entre miles de hilos.",
          "Atender miles de peticiones que pasan casi todo el tiempo esperando a la base de datos.",
          "Ordenar una lista muy grande en memoria, partiéndola en trozos que se ordenan a la vez.",
        ],
        answer: 1,
        explanation: "Los hilos virtuales ganan cuando las tareas esperan. Si la tarea usa la CPU todo el tiempo, no hay espera que aprovechar: para eso sigue siendo mejor un pool con tantos hilos como núcleos tenga la máquina.",
      },
      { type: "h2", text: "Reglas para usarlos bien" },
      {
        type: "list",
        items: [
          "Úsalos para tareas que **esperan**: HTTP, base de datos, colas. Para cálculo puro, sigue con un pool del tamaño de los núcleos.",
          "No los guardes en un pool: son baratos, crea uno por tarea.",
          "Para limitar cuántas tareas usan a la vez un recurso escaso, como una API con cuota, usa un `Semaphore`.",
          "Más hilos no crean más conexiones: el pool de conexiones a la base de datos sigue siendo el límite.",
        ],
      },
      {
        type: "code",
        lang: "java",
        code: `private final Semaphore cupos = new Semaphore(10);   // máximo 10 a la vez

Cotizacion consultarConLimite(Aerolinea a) throws InterruptedException {
    cupos.acquire();                 // espera un cupo libre
    try {
        return consultar(a, busqueda);
    } finally {
        cupos.release();             // lo devuelve siempre
    }
}`,
      },
      {
        type: "p",
        text: "`acquire` espera hasta que haya un cupo libre y `release` lo devuelve dentro del `finally`, para que se libere aunque `consultar` falle. `InterruptedException` es la excepción verificada que Java lanza si alguien cancela un hilo mientras espera.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En Java 21, esperar dentro de un bloque `synchronized` dejaba al hilo virtual «clavado» a su hilo real (*pinning*) y se perdía la ventaja. Desde Java 24 eso ya no ocurre. Si tu equipo sigue en Java 21, prefiere `ReentrantLock` en el código que espera dentro de una sección sincronizada.",
      },
      { type: "h2", text: "CompletableFuture: combinar resultados" },
      {
        type: "p",
        text: "A veces necesitas dos datos independientes, como el usuario y sus pedidos, para armar una sola respuesta. `CompletableFuture` permite pedirlos en paralelo y decir qué hacer cuando lleguen, incluso qué responder si algo falla o tarda demasiado.",
      },
      {
        type: "code",
        lang: "java",
        code: `var usuario = CompletableFuture.supplyAsync(() -> api.usuario(id), executor);
var pedidos = CompletableFuture.supplyAsync(() -> api.pedidos(id), executor);

Perfil perfil = usuario
        .thenCombine(pedidos, Perfil::new)           // cuando estén los dos
        .orTimeout(2, TimeUnit.SECONDS)              // no esperar para siempre
        .exceptionally(error -> Perfil.basico(id))   // respuesta de respaldo
        .join();`,
      },
      {
        type: "p",
        text: "`supplyAsync` lanza cada llamada en el executor que le pases. `thenCombine` une los dos resultados, `orTimeout` corta si tardan demasiado y `exceptionally` define una respuesta de respaldo. Pasa siempre tu propio executor: el que usa por defecto es compartido por toda la aplicación y no está pensado para esperar la red.",
      },
      {
        type: "try",
        prompt: "La pantalla de inicio de un banco muestra el saldo, los últimos movimientos y las promociones, y cada dato tarda unos 300 ms. Si los pides uno detrás de otro, ¿cuánto tarda la pantalla? ¿Y en paralelo?",
        answer: "En secuencia, unos 900 ms: se suman los tres. En paralelo, con hilos virtuales o `CompletableFuture`, unos 300 ms: lo que tarde el más lento. Por eso conviene paralelizar las llamadas independientes que pasan el tiempo esperando.",
      },
      {
        type: "check",
        question: "Un compañero crea un pool fijo de 50 hilos virtuales para reutilizarlos, como hacía con los de plataforma. ¿Qué le dirías?",
        options: [
          "Está bien: reutilizar hilos siempre ahorra recursos, sean virtuales o de plataforma.",
          "No hace falta: que cree uno por tarea y, para limitar un recurso escaso, use un `Semaphore`.",
          "Que use 5.000 en el pool para que rinda más, ya que cada hilo virtual casi no ocupa memoria.",
        ],
        answer: 1,
        explanation: "Los pools existen porque los hilos de plataforma son caros. Los virtuales no lo son, y meterlos en un pool fijo vuelve a limitar la concurrencia sin ganar nada. El límite, si hace falta, va en el recurso que se protege.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Miles de tareas a la vez significan muchos objetos en memoria. En la próxima lección vas a ver cómo la JVM administra esa memoria, qué hace el recolector de basura y cómo se ve una fuga.",
      },
    ],
    keyTakeaways: [
      "Los hilos virtuales liberan el hilo real mientras esperan: ideales para tareas de red y base de datos.",
      "Crea un hilo virtual por tarea y limita los recursos escasos con un `Semaphore`, no con un pool.",
      "Para cálculo intensivo de CPU, sigue usando un pool del tamaño de los núcleos.",
      "`CompletableFuture` combina llamadas en paralelo con límite de tiempo y respuesta de respaldo.",
    ],
  },
  {
    slug: "java-memoria-y-garbage-collection",
    title: "Memoria de la JVM y garbage collection",
    summary: "Qué hace el recolector de basura, cómo se ve una fuga de memoria en Java, qué recolector elegir y cómo configurar la memoria en un contenedor.",
    skillId: "java",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "explicar qué hace el recolector de basura, reconocer una fuga de memoria y configurar la memoria de la JVM en un contenedor.",
    blocks: [
      {
        type: "p",
        text: "Un servicio funciona perfecto durante días y, de pronto, empieza a responder cada vez más lento hasta que se cae con `OutOfMemoryError`. Lo reinician y el ciclo vuelve a empezar. En Java no liberas memoria a mano, pero eso no significa que no puedas tener problemas de memoria.",
      },
      {
        type: "term",
        term: "Heap",
        definition: "la zona de memoria donde viven todos los objetos que creas con `new`. La administra la JVM.",
      },
      {
        type: "term",
        term: "Garbage collector (GC)",
        definition: "la parte de la JVM que encuentra los objetos que ya nadie usa y recupera su memoria automáticamente. En español, «recolector de basura».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El GC es como el personal de limpieza de un cine: al terminar la función, junta lo que quedó en las butacas vacías. Pero si alguien deja un abrigo «reservando» una butaca para siempre, nadie lo toca, porque está ocupada. Una fuga de memoria en Java es eso: objetos que nadie usa, pero que algo sigue reservando.",
      },
      { type: "h2", text: "Qué recoge el recolector" },
      {
        type: "p",
        text: "Un objeto sigue vivo mientras se pueda llegar a él desde una **raíz**: una variable local de un método en ejecución o un campo `static`, por ejemplo. Cuando nada lo referencia, es basura y el GC puede liberarlo. No tienes que hacer nada: ocurre solo, en segundo plano.",
      },
      {
        type: "p",
        text: "Por eso una fuga en Java casi siempre es una **referencia olvidada**: un mapa `static` usado como caché que crece sin límite, objetos que se registran en una lista de avisos y nunca se quitan, o un `ThreadLocal` que no se limpia.",
      },
      {
        type: "code",
        lang: "java",
        code: `public class CacheDePrecios {
    // Fuga: crece con cada producto consultado y nunca se vacía
    private static final Map<String, Precio> CACHE = new ConcurrentHashMap<>();

    public static Precio buscar(String sku) {
        return CACHE.computeIfAbsent(sku, CacheDePrecios::consultarBase);
    }
}`,
      },
      {
        type: "diagram",
        caption: "Mientras el campo static apunte al mapa, todo lo que el mapa guarda sigue vivo.",
        layout: "flow",
        nodes: [
          { label: "Campo static", sub: "una raíz" },
          { label: "Mapa CACHE", sub: "crece sin límite", highlight: true },
          { label: "Miles de precios", sub: "nadie los usa, pero siguen vivos" },
        ],
      },
      {
        type: "check",
        question: "¿Por qué la caché de arriba termina en `OutOfMemoryError` aunque haya un recolector de basura?",
        options: [
          "Porque el GC no funciona con mapas y nunca revisa los objetos guardados en un `HashMap`.",
          "Porque el campo `static` mantiene referenciado cada precio, y el GC solo libera lo que nadie usa.",
          "Porque `computeIfAbsent` duplica cada objeto que guarda, y la caché ocupa el doble de memoria.",
        ],
        answer: 1,
        explanation: "Para el GC, esos precios están en uso: se llega a ellos desde una raíz. La solución es una caché con límite, como el `LinkedHashMap` con expulsión LRU que viste antes o una librería de cachés como Caffeine.",
      },
      { type: "h2", text: "Generaciones y recolectores" },
      {
        type: "p",
        text: "La mayoría de los objetos muere joven: un texto temporal, los datos de una petición que ya terminó. Por eso los recolectores separan los objetos nuevos, que limpian seguido y rápido, de los que sobreviven mucho tiempo, que revisan con menos frecuencia.",
      },
      {
        type: "compare",
        caption: "Los recolectores que vas a encontrar",
        columns: ["Prioriza", "Cuándo elegirlo"],
        rows: [
          { label: "G1", values: ["Equilibrio entre pausas cortas y rendimiento", "La opción por defecto: sirve para casi todo"] },
          { label: "ZGC", values: ["Pausas casi imperceptibles, incluso con mucha memoria", "Servicios donde la latencia es crítica, a cambio de algo más de CPU"] },
          { label: "Parallel", values: ["Procesar lo máximo posible, con pausas más largas", "Procesos por lotes, como cierres nocturnos"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "No copies ajustes de GC de un blog antiguo: muchos flags ya no existen y otros empeoran a los recolectores modernos. Empieza con los valores por defecto y cambia algo solo después de medir.",
      },
      { type: "h2", text: "Memoria en contenedores" },
      {
        type: "p",
        text: "La JVM detecta el límite de memoria del contenedor, pero por defecto usa solo una cuarta parte para el heap. Además del heap, usa memoria para las pilas de los hilos, el código compilado y las clases cargadas. Si el total supera el límite del contenedor, el sistema mata el proceso (**OOMKilled**) sin que veas ningún `OutOfMemoryError`.",
      },
      {
        type: "code",
        lang: "bash",
        code: `java -XX:MaxRAMPercentage=75 \\
     -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp \\
     -Xlog:gc:file=/tmp/gc.log \\
     -jar app.jar

jcmd <pid> GC.heap_info                    # cuánto heap se usa ahora
jcmd <pid> GC.class_histogram | head -20   # qué clases ocupan más`,
      },
      {
        type: "p",
        text: "`MaxRAMPercentage=75` le da al heap el 75 % del límite y deja el resto para lo demás. `HeapDumpOnOutOfMemoryError` guarda una «foto» del heap si se agota, que puedes abrir con herramientas como Eclipse MAT para ver qué lo llenó. `jcmd` viene con el JDK y consulta un proceso en vivo por su número (`pid`).",
      },
      {
        type: "try",
        prompt: "La memoria de un servicio crece durante días. Tomas dos volcados del heap con un día de diferencia. ¿Qué buscarías al compararlos?",
        answer: "Qué clases o colecciones crecieron mucho entre uno y otro, y qué las mantiene referenciadas: la cadena de referencias hasta la raíz. Lo que crece sin parar y cuelga de un campo `static` o de un mapa sin límite es el principal sospechoso.",
      },
      {
        type: "check",
        question: "Un contenedor con límite de 1 GB corre la JVM con `-Xmx1g`, y Kubernetes lo reinicia con OOMKilled. ¿Qué pasó?",
        options: [
          "Seguro hay una fuga en el heap: si no, la JVM nunca pasaría de 1 GB en total.",
          "El heap puede ocupar todo el límite, y la memoria fuera del heap (hilos, clases) lo hace superar.",
          "El recolector de basura estaba apagado, porque con `-Xmx` fijo la JVM no lo arranca.",
        ],
        answer: 1,
        explanation: "`-Xmx1g` le permite al heap usar el GB entero, sin margen para el resto de la memoria de la JVM. Con `MaxRAMPercentage` (o un `-Xmx` menor que el límite) queda espacio para todo lo demás.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya entiendes cómo corre tu código en producción. Para cambiarlo sin miedo a romperlo necesitas una red de seguridad: en la próxima lección vas a escribir tests con JUnit y Mockito.",
      },
    ],
    keyTakeaways: [
      "El GC libera los objetos a los que ya no se puede llegar desde ninguna raíz.",
      "Una fuga en Java es una referencia olvidada, típicamente una caché `static` sin límite.",
      "G1 es el recolector por defecto y sirve para casi todo; ZGC prioriza pausas mínimas.",
      "En contenedores usa `MaxRAMPercentage` y deja margen para la memoria fuera del heap.",
    ],
  },
  {
    slug: "java-testing-junit-y-mockito",
    title: "Tests con JUnit y Mockito",
    summary: "Escribe tests claros con JUnit y AssertJ, cubre muchos casos con tests parametrizados, reemplaza dependencias con Mockito y arma una estrategia de testing.",
    skillId: "java",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests con JUnit, AssertJ y Mockito, incluidos tests parametrizados y dobles de prueba.",
    blocks: [
      {
        type: "p",
        text: "Un equipo cambia el cálculo de descuentos para una promoción. El código compila, lo prueban a mano con dos casos y lo publican. Al día siguiente descubren que los clientes sin descuento estaban pagando de más. Un test automático de pocas líneas lo habría detectado antes de publicar.",
      },
      {
        type: "term",
        term: "Test unitario",
        definition: "un pequeño programa que ejecuta una parte de tu código con datos conocidos y verifica el resultado. Corre en milisegundos, sin red ni base de datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Los tests son como el control de calidad de una fábrica: cada lote nuevo pasa por los mismos controles, y si una pieza falla, el lote no sale. Escribir el control cuesta una vez; te protege en cada cambio.",
      },
      { type: "h2", text: "Tu primer test con JUnit" },
      {
        type: "code",
        lang: "java",
        code: `class CarritoTest {
    @Test
    void aplicaDescuentoCuandoSuperaElUmbral() {
        var carrito = new Carrito(Descuento.porcentaje(10), 10_000);  // preparar
        carrito.agregar(new Item("teclado", 12_000));
        long total = carrito.total();                                  // actuar
        assertThat(total).isEqualTo(10_800);                           // verificar
    }
    @Test
    void rechazaPreciosNegativos() {
        var carrito = new Carrito(Descuento.ninguno(), 0);
        assertThatThrownBy(() -> carrito.agregar(new Item("mouse", -1)))
                .isInstanceOf(IllegalArgumentException.class);
    }
}`,
      },
      {
        type: "p",
        text: "**JUnit** es el framework estándar para escribir y ejecutar tests en Java; su versión actual, JUnit 6, mantiene la misma forma de escribirlos que JUnit 5 (llamada Jupiter). `@Test` marca cada método de prueba. `assertThat` viene de **AssertJ**, una librería de verificaciones que se lee como una frase y muestra exactamente qué difiere cuando algo falla.",
      },
      {
        type: "p",
        text: "Cada test sigue tres pasos: preparar los datos, actuar (llamar a lo que pruebas) y verificar. El nombre describe el comportamiento esperado: cuando falle en el CI, vas a saber qué se rompió sin abrir el código.",
      },
      {
        type: "check",
        question: "Un test se llama `test1` y verifica cinco cosas distintas de un pedido. ¿Cuál es el principal problema?",
        options: [
          "Ninguno: cuantas más verificaciones por test, mejor cubierto queda el pedido.",
          "Si falla, el nombre no dice qué se rompió, y mezcla varias ideas en un solo test.",
          "Los tests deben verificar una sola línea de código, y este recorre varias del pedido.",
        ],
        answer: 1,
        explanation: "Un buen test prueba una idea y su nombre la cuenta. Si mezcla cinco, el primer fallo oculta los demás y hay que leer el código para entender qué pasó.",
      },
      { type: "h2", text: "Muchos casos, un solo test" },
      {
        type: "code",
        lang: "java",
        code: `@ParameterizedTest
@CsvSource({
    "ana@correo.com, true",
    "ana@,           false",
    "@correo.com,    false"
})
void validaEmails(String email, boolean esperado) {
    assertThat(Email.esValido(email)).isEqualTo(esperado);
}`,
      },
      {
        type: "p",
        text: "`@ParameterizedTest` corre el mismo test con cada fila de datos y reporta cada una por separado: si falla, sabes exactamente qué entrada fue. Existen variantes como `@ValueSource`, para una lista simple de valores, y `@MethodSource`, para casos armados con código.",
      },
      { type: "h2", text: "Dobles de prueba con Mockito" },
      {
        type: "term",
        term: "Mock",
        definition: "un objeto falso que reemplaza a una dependencia real (una base de datos, una API, el correo) durante un test. Le dices qué responder y después verificas cómo lo usaron.",
      },
      {
        type: "code",
        lang: "java",
        code: `@ExtendWith(MockitoExtension.class)
class ServicioPedidosTest {
    @Mock PedidoRepository repo;
    @Mock Notificador notificador;

    @Test
    void despachaYNotifica() {
        when(repo.buscar("p-1")).thenReturn(Optional.of(new Pedido("p-1", "ana@correo.com")));
        var servicio = new ServicioPedidos(repo, notificador);

        servicio.despachar("p-1");

        verify(notificador).enviar(eq("ana@correo.com"), contains("p-1"));
    }
}`,
      },
      {
        type: "p",
        text: "`@Mock` crea objetos falsos de las interfaces. `when(...).thenReturn(...)` define qué responde el repositorio, y `verify` comprueba que se haya enviado el aviso correcto. Como `ServicioPedidos` recibe sus dependencias por el constructor (la composición que viste antes), pasarle dobles es trivial.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No simules todo. Los records y los objetos de valor se usan reales; simular una `List` es señal de mal diseño. Y si un test necesita diez mocks, la clase tiene demasiadas responsabilidades: ese es el problema de fondo.",
      },
      { type: "h2", text: "Qué probar y cómo" },
      {
        type: "list",
        items: [
          "**Muchos unitarios:** la lógica de negocio pura, en milisegundos.",
          "**Algunos de integración:** el repositorio contra una base de datos real en un contenedor, con **Testcontainers**.",
          "**Pocos de punta a punta:** los flujos críticos, como comprar y pagar.",
          "La cobertura (por ejemplo, con JaCoCo) sirve para encontrar código sin probar, no como meta en sí.",
        ],
      },
      {
        type: "try",
        prompt: "Un test pasa o falla según la hora a la que lo corres, porque el código usa `Instant.now()`. ¿Cómo lo vuelves estable?",
        answer: "Inyecta un `Clock` en la clase (por el constructor) y usa `Instant.now(reloj)`. En producción le pasas `Clock.systemUTC()`; en el test, `Clock.fixed(Instant.parse(\"2026-03-01T10:00:00Z\"), ZoneOffset.UTC)`. Así el test siempre ve la misma hora.",
      },
      {
        type: "check",
        question: "Tu repositorio usa consultas SQL específicas de PostgreSQL. ¿Cómo lo pruebas con más confianza?",
        options: [
          "Con un mock del repositorio que devuelva los mismos datos que la base real.",
          "Con un test de integración contra un PostgreSQL real levantado con Testcontainers.",
          "No hace falta probarlo: el SQL se prueba solo al desplegar, cuando corre contra la base real.",
        ],
        answer: 1,
        explanation: "Un mock del repositorio no ejecuta ninguna consulta, así que no detectaría un error de SQL. Testcontainers levanta la base real en un contenedor durante el test y la descarta al terminar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests puedes cambiar el código con confianza, incluso para hacerlo más rápido. En la próxima lección vas a aprender a medir el rendimiento de verdad, antes de optimizar nada.",
      },
    ],
    keyTakeaways: [
      "Un test prepara, actúa y verifica, y su nombre describe el comportamiento esperado.",
      "`@ParameterizedTest` cubre muchos casos sin duplicar código.",
      "Mockito reemplaza dependencias externas; la inyección por constructor lo hace simple.",
      "Combina muchos tests unitarios con algunos de integración reales usando Testcontainers.",
    ],
  },
  {
    slug: "java-rendimiento-medir-y-optimizar",
    title: "Rendimiento: medir antes de optimizar",
    summary: "Por qué la primera ejecución engaña (JIT y warm-up), cómo medir con JMH y Flight Recorder y qué optimizaciones rinden más en servicios Java reales.",
    skillId: "java",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "explicar el warm-up del JIT, medir con JMH y JFR y aplicar primero las optimizaciones que más rinden.",
    blocks: [
      {
        type: "p",
        text: "Un desarrollador mide un método con `System.currentTimeMillis()` antes y después de un bucle, ve que tarda 200 ms y pasa una tarde optimizándolo. En producción, el endpoint sigue igual de lento: casi todo el tiempo se iba en consultas a la base de datos. Optimizar sin medir es adivinar.",
      },
      {
        type: "term",
        term: "JIT",
        definition: "el compilador Just-In-Time de la JVM. Mientras tu programa corre, detecta las partes que más se ejecutan y las traduce a código máquina optimizado.",
      },
      {
        type: "term",
        term: "Warm-up",
        definition: "el período inicial en que la JVM todavía está interpretando y compilando tu código. En esos primeros momentos el programa es más lento que cuando ya «calentó».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La JVM es como un mesero nuevo: los primeros pedidos los anota despacio, pero en cuanto nota qué platos piden siempre, los resuelve de memoria y vuela. Medir solo los primeros pedidos te daría una idea equivocada de qué tan rápido trabaja.",
      },
      { type: "h2", text: "Por qué los cronómetros mienten" },
      {
        type: "p",
        text: "Al arrancar, la JVM interpreta el bytecode y cuenta qué métodos se usan más. Cuando uno se vuelve «caliente», el JIT lo compila con optimizaciones basadas en cómo se usa de verdad. Por eso la primera petición a un servicio es lenta y las siguientes, mucho más rápidas. Además, el JIT puede eliminar código cuyo resultado nadie usa, y tu medición termina cronometrando la nada.",
      },
      {
        type: "diagram",
        caption: "El mismo código se vuelve más rápido a medida que la JVM aprende cómo se usa.",
        layout: "flow",
        nodes: [
          { label: "Interpreta", sub: "arranque lento" },
          { label: "Detecta métodos calientes" },
          { label: "JIT compila", sub: "código optimizado", highlight: true },
          { label: "Velocidad máxima" },
        ],
      },
      {
        type: "check",
        question: "La primera llamada a un endpoint recién desplegado tarda 800 ms y las siguientes, 40 ms. ¿Qué explica la diferencia?",
        options: [
          "Un error del servidor en la primera llamada, que después se resuelve reintentando solo.",
          "El warm-up: al principio la JVM carga clases, interpreta y compila; luego corre optimizado.",
          "La red siempre es más lenta la primera vez, porque el router todavía no conoce la ruta.",
        ],
        answer: 1,
        explanation: "En la primera llamada se cargan clases, se abren conexiones y el código todavía se interpreta. Por eso no se mide con una sola ejecución, y en producción se calienta el servicio antes de mandarle tráfico.",
      },
      { type: "h2", text: "Medir bien: JMH y JFR" },
      {
        type: "code",
        lang: "java",
        code: `@State(Scope.Benchmark)
@Warmup(iterations = 3) @Measurement(iterations = 5) @Fork(2)
@BenchmarkMode(Mode.AverageTime) @OutputTimeUnit(TimeUnit.MICROSECONDS)
public class ConcatBenchmark {
    List<String> palabras = IntStream.range(0, 1_000).mapToObj(i -> "p" + i).toList();

    @Benchmark
    public String conJoin() { return String.join(",", palabras); }
    @Benchmark
    public String conMas() {
        String s = "";
        for (String p : palabras) s += p + ",";
        return s;
    }
}`,
      },
      {
        type: "p",
        text: "**JMH** es la herramienta oficial de OpenJDK para medir trozos pequeños de código: calienta la JVM antes de medir, repite en procesos separados y usa lo que devuelves para que el JIT no elimine el trabajo. Para entender un sistema completo, en cambio, necesitas un perfilador.",
      },
      {
        type: "term",
        term: "Perfilador (profiler)",
        definition: "una herramienta que observa tu programa mientras corre y te dice en qué se van el tiempo y la memoria, método por método.",
      },
      {
        type: "p",
        text: "**JDK Flight Recorder** (JFR) viene incluido en el JDK, tiene un costo muy bajo y se puede usar en producción: registra CPU, memoria, GC, bloqueos y esperas. Se activa en un proceso vivo con `jcmd <pid> JFR.start duration=60s filename=app.jfr`, y la grabación se abre con JDK Mission Control.",
      },
      { type: "h2", text: "Lo que más rinde, en orden" },
      {
        type: "list",
        ordered: true,
        items: [
          "**El algoritmo y la estructura de datos:** un `HashSet` en lugar de buscar en una lista cambia muchísimo el tiempo.",
          "**La entrada y salida:** menos viajes a la base de datos y a otras APIs.",
          "**Los objetos temporales en código caliente:** concatenar con `+` en bucles o compilar una expresión regular en cada llamada.",
          "**Recién al final, la JVM:** ajustar flags casi nunca es lo que más rinde.",
        ],
      },
      {
        type: "code",
        lang: "java",
        code: `// Lento: una consulta por pedido (el problema "N+1")
for (Pedido p : pedidos) {
    p.asignarCliente(clientes.buscarPorId(p.clienteId()));
}

// Rápido: una sola consulta para todos
Map<Long, Cliente> porId = clientes.buscarPorIds(idsDe(pedidos));
for (Pedido p : pedidos) p.asignarCliente(porId.get(p.clienteId()));`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Guarda las expresiones regulares compiladas en un campo `static final Pattern` y usa marcadores en los logs (`log.debug(\"id={}\", id)`) en lugar de concatenar. Son cambios pequeños que se notan en código que se ejecuta millones de veces.",
      },
      {
        type: "try",
        prompt: "Un endpoint lista 100 pedidos y tarda 3 segundos. JFR muestra que casi todo el tiempo espera a la base de datos, con 101 consultas por petición. ¿Qué optimizarías primero?",
        answer: "Las consultas: es el problema N+1, una consulta para la lista y una por cada pedido. Traer todos los clientes en una sola consulta (o con un JOIN) reduce 101 viajes a 2. Optimizar el código Java de ese endpoint apenas cambiaría el tiempo, porque casi todo es espera.",
      },
      {
        type: "check",
        question: "¿Qué medición es más confiable para comparar dos implementaciones de un mismo método?",
        options: [
          "Cronometrar una ejecución con `System.currentTimeMillis()`.",
          "Un benchmark de JMH, con calentamiento y varias repeticiones.",
          "Probar los dos en `jshell` y ver cuál «se siente» más rápido.",
        ],
        answer: 1,
        explanation: "Una sola ejecución mide sobre todo el warm-up y el ruido. JMH controla el calentamiento, repite la medición y evita que el JIT elimine el trabajo, así que la comparación es justa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un servicio rápido también tiene que ser seguro. En la próxima lección vas a ver los ataques más comunes contra aplicaciones Java y las defensas concretas para cada uno.",
      },
    ],
    keyTakeaways: [
      "El JIT optimiza el código mientras corre: las primeras ejecuciones siempre son más lentas.",
      "Mide trozos pequeños con JMH y sistemas completos con JDK Flight Recorder.",
      "Optimiza en orden: algoritmo, entrada y salida, objetos temporales y, al final, la JVM.",
      "Las consultas dentro de bucles (N+1) suelen pesar más que cualquier optimización de CPU.",
    ],
  },
  {
    slug: "java-seguridad",
    title: "Seguridad en Java",
    summary: "Evita la inyección SQL, guarda contraseñas con hashes adaptativos, genera tokens con SecureRandom y conoce los riesgos propios del ecosistema Java.",
    skillId: "java",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "corregir inyección SQL, guardar contraseñas y generar tokens de forma segura, y evitar la deserialización peligrosa.",
    blocks: [
      {
        type: "p",
        text: "En diciembre de 2021, una vulnerabilidad en Log4j, una librería de logs de Java usadísima, permitió a atacantes ejecutar código en servidores con solo lograr que se registrara un texto preparado. Los equipos afectados no habían escrito código inseguro: el problema estaba en una dependencia. La seguridad en Java tiene dos frentes: tu código y lo que traes de afuera.",
      },
      {
        type: "term",
        term: "Inyección",
        definition: "un ataque en el que datos del usuario se interpretan como parte de un comando, por ejemplo una consulta SQL. El atacante «inyecta» instrucciones propias.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La inyección es como un formulario de pedido donde el cliente, en el campo «nombre», escribe: «Juan. Y además entréguenle la caja fuerte». Si el empleado lee el formulario entero como instrucciones, obedece. Los parámetros separan datos de órdenes: el nombre siempre se trata como nombre.",
      },
      { type: "h2", text: "Inyección SQL: nunca concatenar" },
      {
        type: "code",
        lang: "java",
        code: `// MAL: si email es  ' OR '1'='1  devuelve todos los usuarios
String sql = "SELECT id, nombre FROM usuarios WHERE email = '" + email + "'";

// BIEN: el valor viaja aparte y nunca se interpreta como SQL
try (var ps = conexion.prepareStatement("SELECT id, nombre FROM usuarios WHERE email = ?")) {
    ps.setString(1, email);
    try (var rs = ps.executeQuery()) {
        while (rs.next()) procesar(rs.getLong("id"), rs.getString("nombre"));
    }
}`,
      },
      {
        type: "p",
        text: "`PreparedStatement` envía la consulta con un `?` y el valor por separado: aunque el usuario escriba comillas o código SQL, la base de datos lo trata como texto. Los ORM como Hibernate hacen lo mismo con sus parámetros. La regla vale también para comandos del sistema: usa `ProcessBuilder` con una lista de argumentos, nunca una línea armada con texto del usuario.",
      },
      {
        type: "check",
        question: "Un buscador arma `\"... WHERE nombre LIKE '%\" + texto + \"%'\"`. ¿Cómo lo corriges?",
        options: [
          "Quitando las comillas del texto con `replace` antes de pegarlo en la consulta.",
          "Usando un `PreparedStatement` con `LIKE ?` y pasando `\"%\" + texto + \"%\"` como parámetro.",
          "Validando que el texto tenga menos de 20 caracteres, así no entra una consulta completa.",
        ],
        answer: 1,
        explanation: "Filtrar caracteres a mano siempre deja algún caso afuera, y un texto corto también puede ser malicioso. Con el parámetro, los comodines `%` forman parte del valor y la base nunca interpreta el texto como SQL.",
      },
      { type: "h2", text: "Contraseñas y tokens" },
      {
        type: "code",
        lang: "java",
        code: `// Contraseñas: un hash lento y con sal; nunca texto plano ni SHA-256
PasswordEncoder encoder = new BCryptPasswordEncoder();   // Spring Security Crypto
String hash = encoder.encode(passwordPlano);
boolean coincide = encoder.matches(intento, hash);

// Tokens: SecureRandom, nunca Random
byte[] bytes = new byte[32];
new SecureRandom().nextBytes(bytes);
String token = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);`,
      },
      {
        type: "p",
        text: "Un hash rápido como SHA-256 permite a un atacante que robó la base probar muchísimas contraseñas por segundo. Los algoritmos adaptativos (bcrypt, scrypt, Argon2) son lentos a propósito y agregan una «sal» distinta por usuario. Y `java.util.Random` es predecible: para tokens de sesión, códigos de recuperación o claves, usa siempre `SecureRandom`.",
      },
      {
        type: "compare",
        caption: "Qué usar para cada cosa",
        columns: ["Inseguro", "Seguro"],
        rows: [
          { label: "Consultas", values: ["Concatenar texto en el SQL", "`PreparedStatement` con `?`"] },
          { label: "Contraseñas", values: ["Texto plano, MD5, SHA-256", "bcrypt, scrypt o Argon2"] },
          { label: "Tokens", values: ["`Random`, `Math.random()`", "`SecureRandom`"] },
          { label: "Datos que llegan de afuera", values: ["`ObjectInputStream.readObject`", "JSON leído en clases concretas"] },
        ],
      },
      { type: "h2", text: "Riesgos propios del ecosistema Java" },
      {
        type: "list",
        items: [
          "**Deserialización nativa:** `ObjectInputStream.readObject` sobre datos que vienen de afuera puede ejecutar código del atacante. Usa JSON con clases concretas.",
          "**XML:** desactiva las entidades externas (DTD) en los parsers para evitar ataques XXE, que leen archivos del servidor.",
          "**Dependencias:** escanéalas con Dependabot, Renovate u OWASP Dependency-Check y actualízalas seguido.",
          "**Secretos:** nunca en el código ni en el repositorio; léelos de variables de entorno o de un gestor de secretos, y no los registres en logs.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Mantén también el JDK actualizado: OpenJDK publica actualizaciones de seguridad cada tres meses, que corrigen fallas del runtime y de TLS. Un servidor con un JDK sin parches durante años es tan riesgoso como una dependencia vulnerable.",
      },
      {
        type: "try",
        prompt: "Un record `Usuario(String email, String passwordHash, String tokenSesion)` se registra en los logs con `log.info(\"login {}\", usuario)`. ¿Qué problema hay y cómo lo evitas?",
        answer: "El `toString` generado por el record incluye todos los componentes, así que el hash y el token terminan en los logs, donde los puede leer cualquiera con acceso. Redefine `toString` para mostrar solo el email, o registra únicamente lo necesario: `log.info(\"login {}\", usuario.email())`.",
      },
      {
        type: "check",
        question: "Un servicio recibe objetos Java serializados desde otra app por la red y los lee con `ObjectInputStream`. ¿Cuál es el riesgo principal?",
        options: [
          "Que la lectura sea lenta y bloquee el hilo mientras llegan objetos grandes por la red.",
          "Que un atacante envíe datos preparados que ejecuten código en el servidor al leerlos.",
          "Que se pierdan las tildes de los textos, porque la serialización no guarda la codificación.",
        ],
        answer: 1,
        explanation: "La deserialización nativa puede crear objetos de cualquier clase disponible y ejecutar su código mientras los arma. Con datos externos, eso le da al atacante una vía para ejecutar código. JSON leído en clases concretas no tiene ese problema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu servicio ya es correcto, rápido y seguro. Falta el último paso: empaquetarlo, configurarlo y ponerlo a correr en un servidor. Es el tema de la última lección de la ruta.",
      },
    ],
    keyTakeaways: [
      "Nunca concatenes datos del usuario en SQL ni en comandos: usa `PreparedStatement` y `ProcessBuilder`.",
      "Guarda contraseñas con bcrypt, scrypt o Argon2, y genera tokens con `SecureRandom`.",
      "No deserialices objetos Java que vienen de afuera; usa JSON con clases concretas.",
      "Escanea y actualiza dependencias y JDK, y mantén los secretos fuera del código y de los logs.",
    ],
  },
  {
    slug: "java-despliegue-y-errores-comunes",
    title: "Del código a producción",
    summary: "Empaqueta un servicio Java en un contenedor, configúralo con variables de entorno y reconoce los errores de despliegue más comunes y su solución.",
    skillId: "java",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "empaquetar un servicio Java en un contenedor, configurar la JVM para producción y reconocer los errores de despliegue más comunes.",
    blocks: [
      {
        type: "p",
        text: "Tu servicio pasa todos los tests en tu máquina. Lo subes al servidor y arranca con `UnsupportedClassVersionError`; lo arreglas, y aparece `ClassNotFoundException`; lo arreglas, y Kubernetes lo reinicia cada pocas horas por memoria. Ninguno es un error de tu lógica: son errores de despliegue, y casi todos se repiten de equipo en equipo.",
      },
      {
        type: "term",
        term: "Artefacto",
        definition: "el archivo que produce el build y que se despliega, normalmente un JAR. Contiene tu bytecode y, según cómo lo armes, también tus dependencias.",
      },
      {
        type: "term",
        term: "Imagen de contenedor",
        definition: "un paquete con tu aplicación y todo lo que necesita para correr (el runtime de Java, archivos, configuración) que se ejecuta igual en cualquier servidor con Docker o Kubernetes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Entregar solo el JAR es como mandar una receta: quien la recibe necesita los ingredientes y el horno correctos. Una imagen de contenedor es mandar la comida lista con su propio horno: llega igual a cualquier lado.",
      },
      { type: "h2", text: "Del build al contenedor" },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM eclipse-temurin:25-jdk AS build
WORKDIR /app
COPY . .
RUN ./mvnw -q package -DskipTests

FROM eclipse-temurin:25-jre
WORKDIR /app
RUN useradd --system app
USER app
COPY --from=build /app/target/pedidos.jar app.jar
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]`,
      },
      {
        type: "p",
        text: "El archivo tiene dos etapas. La primera usa una imagen con el JDK completo para compilar y empaquetar. La segunda parte de una imagen que solo trae el runtime (JRE), más pequeña, copia el JAR y lo ejecuta con un usuario sin privilegios. Los tests se omiten en este paso porque ya corrieron antes, en el CI.",
      },
      {
        type: "check",
        question: "¿Por qué la imagen final usa `eclipse-temurin:25-jre` y no la del JDK?",
        options: [
          "Porque el JRE ejecuta el código más rápido, ya que no carga el compilador en cada arranque.",
          "Para ejecutar no hacen falta compilador ni herramientas: la imagen pesa menos y expone menos.",
          "Porque el JDK no puede ejecutar archivos JAR, solo compilarlos a partir del código fuente.",
        ],
        answer: 1,
        explanation: "El JDK y el JRE ejecutan igual de rápido. Lo que cambia es todo lo que viene de más: cada herramienta que no se usa ocupa espacio y es una pieza más que un atacante podría aprovechar.",
      },
      { type: "h2", text: "Configurar sin recompilar" },
      {
        type: "p",
        text: "La misma imagen debe servir para pruebas y para producción. Lo que cambia entre entornos, como la dirección de la base de datos o las claves de otras APIs, se lee de **variables de entorno**, nunca del código:",
      },
      {
        type: "code",
        lang: "java",
        code: `String urlBase = System.getenv().getOrDefault("DB_URL", "jdbc:postgresql://localhost/pedidos");
String clave = Objects.requireNonNull(System.getenv("PAGOS_API_KEY"), "falta PAGOS_API_KEY");`,
      },
      {
        type: "p",
        text: "Si falta una variable obligatoria, es mucho mejor que el servicio falle al arrancar con un mensaje claro que descubrirlo con la primera compra de un cliente.",
      },
      { type: "h2", text: "Los errores de despliegue más comunes" },
      {
        type: "compare",
        caption: "Síntoma, causa habitual y solución",
        columns: ["Causa habitual", "Solución"],
        rows: [
          { label: "`UnsupportedClassVersionError`", values: ["Compilaste con un Java más nuevo que el del servidor", "Fija la versión con la toolchain o `--release` y usa la misma en la imagen"] },
          { label: "`ClassNotFoundException`", values: ["Falta una dependencia en el artefacto", "Empaqueta con la herramienta de build y revisa los scopes"] },
          { label: "`NoSuchMethodError`", values: ["Dos versiones de una librería en conflicto", "Revisa `dependency:tree` y fija versiones con un BOM"] },
          { label: "OOMKilled", values: ["Heap demasiado grande para el límite del contenedor", "`MaxRAMPercentage` y margen para la memoria fuera del heap"] },
          { label: "Primeras peticiones lentas", values: ["Warm-up del JIT y conexiones que se abren tarde", "Health checks de disponibilidad y calentar antes de recibir tráfico"] },
        ],
      },
      {
        type: "term",
        term: "Health check",
        definition: "una dirección, como `/health`, que la plataforma consulta para saber si tu servicio está vivo y listo para recibir tráfico.",
      },
      {
        type: "list",
        items: [
          "Logs a la salida estándar, en formato estructurado (JSON) y sin secretos.",
          "Health checks configurados en la plataforma.",
          "La misma versión de Java en el build, en los tests y en la imagen.",
          "Apagado ordenado: al recibir la señal de apagado, el servicio termina las peticiones en curso.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si necesitas arranques de milisegundos, como en funciones serverless, existe **GraalVM Native Image**, que compila tu app a un ejecutable nativo. A cambio, el build es más lento y la reflexión necesita configuración extra. Para servicios que corren todo el día, la JVM normal suele rendir igual o mejor.",
      },
      {
        type: "try",
        prompt: "Tu servicio en Kubernetes tiene un límite de 512 MB y arranca con `-Xmx512m`. Lo reinician cada pocas horas con OOMKilled, pero los logs no muestran ningún `OutOfMemoryError`. ¿Qué cambias?",
        answer: "El heap puede usar todo el límite, y la memoria fuera del heap (hilos, código compilado, clases) hace que el proceso se pase. Quita `-Xmx` y usa `-XX:MaxRAMPercentage=75`, o baja el heap, para dejar margen. Si después la memoria sigue creciendo, toma un volcado del heap y busca una fuga.",
      },
      {
        type: "check",
        question: "Después de desplegar, el servicio falla con `NoSuchMethodError` en una clase de Jackson, aunque compiló sin errores. ¿Qué revisas primero?",
        options: [
          "La versión de Java del servidor, que puede ser más vieja que la que usaste para compilar.",
          "El árbol de dependencias: quizás dos librerías traen versiones distintas de Jackson.",
          "Los permisos del usuario del contenedor, que pueden impedir leer el JAR de Jackson.",
        ],
        answer: 1,
        explanation: "`NoSuchMethodError` dice que el método existía al compilar, pero no en la versión que se cargó al ejecutar. Es la marca típica de un conflicto de dependencias transitivas: `dependency:tree` muestra quién trae cada versión.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Recorriste Java desde tu primer programa hasta un servicio en producción. El paso natural es Spring Boot, el framework con el que se construye la mayoría de los backends en Java: su ruta en Forja parte de todo lo que ya sabes.",
      },
    ],
    keyTakeaways: [
      "Una imagen en dos etapas compila con el JDK y ejecuta con un JRE más pequeño, con un usuario sin privilegios.",
      "La configuración que cambia entre entornos se lee de variables de entorno, y lo obligatorio falla al arrancar.",
      "Versiones de Java distintas, dependencias faltantes o en conflicto y heaps sin margen causan la mayoría de las fallas.",
      "Health checks, logs estructurados y apagado ordenado completan un despliegue profesional.",
    ],
  },
];

export default lessons;
