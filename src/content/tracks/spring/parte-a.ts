import type { Lesson } from "../../types";

/** Spring Boot (formato guiado), lecciones 1–8: primeros pasos y tu primera API. Plan: docs/curriculum/spring.md */
const lessons: Lesson[] = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "spring-que-es-y-tu-primera-app",
    title: "Qué es Spring Boot y tu primera app",
    summary: "Qué problema resuelve Spring Boot, cómo se crea un proyecto con Spring Initializr y cómo responder tu primera petición HTTP.",
    skillId: "spring",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué hace Spring Boot por ti, crear un proyecto nuevo y levantar una app que responde en `http://localhost:8080`.",
    blocks: [
      {
        type: "p",
        text: "Imagina que trabajas en una app de delivery y te piden el backend en Java: recibir pedidos por internet, guardarlos en una base de datos y comprobar quién es cada usuario. Con Java puro, antes de escribir una sola regla del negocio tendrías que programar cómo escuchar conexiones, leer pedidos HTTP, convertir JSON y abrir conexiones a la base.",
      },
      {
        type: "p",
        text: "Ese trabajo es el mismo en casi todas las apps. Por eso existen herramientas que ya lo resuelven y te dejan concentrarte en lo que hace única a tu app.",
      },
      {
        type: "term",
        term: "Framework",
        definition: "un conjunto de código ya escrito que arma el esqueleto de tu programa. Tú completas las partes propias y el framework decide cuándo llamarlas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en abrir un restaurante. Puedes construir la cocina ladrillo por ladrillo, o alquilar un local con cocina equipada, gas y heladeras funcionando. Spring Boot es el local equipado: tú pones las recetas. La analogía tiene un límite: igual tienes que conocer la cocina para no quemarte, y eso es lo que aprenderás en esta ruta.",
      },
      { type: "h2", text: "Spring y Spring Boot" },
      {
        type: "p",
        text: "**Spring** es el framework más usado para backends en Java, con más de veinte años en bancos, tiendas online y gobiernos. Tiene módulos para la web, las bases de datos y la seguridad. **Spring Boot** se apoya en Spring y agrega decisiones por defecto razonables, para que una app arranque con muy poca configuración.",
      },
      {
        type: "term",
        term: "Servidor embebido",
        definition: "el programa que atiende las conexiones HTTP (en Spring Boot, Tomcat) viaja dentro de tu app. No instalas nada aparte: ejecutas tu app y ya escucha pedidos.",
      },
      {
        type: "check",
        question: "Tu equipo dice «el servicio está hecho en Spring Boot». ¿Qué significa en la práctica?",
        options: [
          "Que no está escrito en Java, sino en un lenguaje propio de Spring que se compila a JavaScript.",
          "Que es una app Java que usa Spring con la configuración por defecto de Boot y su propio servidor web adentro.",
          "Que necesita un servidor Tomcat instalado aparte en la máquina, donde se copia el archivo `.war` para que funcione.",
        ],
        answer: 1,
        explanation: "Spring Boot no es otro lenguaje: es Java con el framework Spring y decisiones por defecto ya tomadas. El servidor viene embebido, así que no hace falta instalar Tomcat por separado.",
      },
      { type: "h2", text: "Crear el proyecto" },
      {
        type: "p",
        text: "Los proyectos nuevos se crean con **Spring Initializr**, en `start.spring.io` o desde tu editor (IntelliJ IDEA y VS Code lo integran). Eliges Maven o Gradle, una versión de Java (Spring Boot 4 pide Java 17 o más; usa una versión LTS reciente, como 21 o 25) y las piezas que necesitas. Para una API, agrega **Spring Web**.",
      },
      {
        type: "p",
        text: "Descargas un zip con el proyecto listo. Adentro hay una clase principal y, si la completas como abajo, tu primera ruta web:",
      },
      {
        type: "code",
        lang: "java",
        code: `@SpringBootApplication
public class DeliveryApplication {
    public static void main(String[] args) {
        SpringApplication.run(DeliveryApplication.class, args);
    }
}

@RestController
class HolaController {
    @GetMapping("/hola")
    String hola() {
        return "¡Hola desde Spring Boot!";
    }
}`,
        caption: "La clase principal arranca todo; el controlador responde a GET /hola.",
      },
      {
        type: "p",
        text: "`@SpringBootApplication` marca la clase desde donde arranca la app. `SpringApplication.run` enciende Spring, crea tus objetos y levanta el servidor. `@RestController` le dice a Spring que esa clase atiende pedidos web, y `@GetMapping(\"/hola\")` conecta la dirección `/hola` con el método `hola`, cuyo resultado se envía como respuesta.",
      },
      {
        type: "term",
        term: "Anotación",
        definition: "una etiqueta que empieza con `@` y se pone sobre una clase o un método. No hace nada por sí sola: es información que Spring lee para saber qué hacer con ese código.",
      },
      {
        type: "diagram",
        caption: "El camino de un pedido: el navegador llega al servidor embebido, Spring elige tu método y devuelve lo que este retorna.",
        layout: "flow",
        nodes: [
          { label: "Navegador", sub: "GET /hola" },
          { label: "Tomcat embebido", sub: "puerto 8080" },
          { label: "Spring", sub: "busca quién atiende /hola" },
          { label: "Tu método hola()", highlight: true },
          { label: "Respuesta", sub: "¡Hola desde Spring Boot!" },
        ],
      },
      { type: "h2", text: "Ejecutar la app" },
      {
        type: "p",
        text: "Desde la carpeta del proyecto, ejecuta `./mvnw spring-boot:run` (con Gradle, `./gradlew bootRun`). El archivo `mvnw` es un **wrapper**: descarga la versión correcta de Maven, así todo el equipo usa la misma. Cuando en la consola aparezca que Tomcat escucha en el puerto 8080, abre `http://localhost:8080/hola`.",
      },
      {
        type: "try",
        prompt: "Agrega al controlador un segundo método que responda en `/adios` con el texto «¡Hasta luego!». ¿Qué tienes que escribir y qué dirección abrirías para probarlo?",
        answer: "Un método nuevo con `@GetMapping(\"/adios\")` que retorne «¡Hasta luego!». Reinicias la app y abres `http://localhost:8080/adios`. No hace falta registrarlo en ningún otro lado: Spring encuentra la anotación al arrancar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: el puerto 8080 ya está ocupado (por ejemplo, porque dejaste otra copia de la app corriendo) y el arranque falla con «Port 8080 was already in use». Cierra la otra app o cambia el puerto con `server.port=8081` en `application.properties`.",
      },
      {
        type: "check",
        question: "Abres `http://localhost:8080/hola` y el navegador dice que no se puede conectar. La consola muestra un error y la app terminó. ¿Qué revisas primero?",
        options: [
          "Que el navegador tenga JavaScript activado, porque sin eso no puede mostrar la respuesta de `hola`.",
          "El mensaje de error en la consola: la app no llegó a levantar el servidor, así que nada escucha en el 8080.",
          "Que el método `hola` retorne un número en lugar de un texto.",
        ],
        answer: 1,
        explanation: "«No se puede conectar» significa que nada escucha en ese puerto. Si la app terminó, el motivo está en la consola (un puerto ocupado, una configuración inválida). El navegador y el tipo de retorno no impiden la conexión.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Viste que Spring «crea tus objetos». Esa idea es el corazón de todo el framework y explica por qué el código Spring se ve como se ve. En la próxima lección vas a entender qué es la inyección de dependencias y qué problema resuelve.",
      },
    ],
    keyTakeaways: [
      "Spring Boot es Java con el framework Spring y decisiones por defecto que te ahorran la configuración repetitiva.",
      "El servidor web (Tomcat) viene embebido: ejecutas tu app y ya escucha pedidos HTTP.",
      "Los proyectos se crean con Spring Initializr y se ejecutan con `./mvnw spring-boot:run`.",
      "Las anotaciones como `@RestController` y `@GetMapping` le dicen a Spring qué hacer con tu código.",
    ],
  },
  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "spring-inyeccion-de-dependencias",
    title: "Inyección de dependencias: que otro arme tus objetos",
    summary: "Por qué tus clases no deberían crear sus propias dependencias con new, qué es la inyección por constructor y qué hace el contenedor de Spring.",
    skillId: "spring",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "reescribir una clase que usa `new` para sus dependencias de modo que las reciba por el constructor, y explicar por qué así se prueba mejor.",
    blocks: [
      {
        type: "p",
        text: "Tu app de delivery tiene un `ServicioPedidos` que confirma pedidos y le manda un correo al cliente. La primera versión crea todo lo que necesita adentro: un repositorio para la base de datos y un cliente de correo apuntando al servidor real de la empresa.",
      },
      {
        type: "code",
        lang: "java",
        code: `public class ServicioPedidos {
    // La clase elige y construye sus piezas
    private final PedidoRepository repo =
        new JdbcPedidoRepository("jdbc:postgresql://prod/pedidos");
    private final EmailSender email =
        new SmtpEmailSender("smtp.empresa.com");
}`,
        caption: "Funciona, pero cada prueba toca la base y el correo de producción.",
      },
      {
        type: "p",
        text: "¿Cómo pruebas `confirmar` sin escribir en la base de producción ni mandar correos reales? No puedes: la clase decidió por su cuenta qué usar. Y si mañana el correo pasa a otro proveedor, tienes que tocar esta clase aunque su lógica no cambió.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "otro objeto que una clase necesita para hacer su trabajo. Para `ServicioPedidos`, el repositorio y el cliente de correo son dependencias.",
      },
      { type: "h2", text: "La solución: recibir en lugar de crear" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cocinero de restaurante. No sale a comprar los tomates: se los entrega el proveedor del local. Si cambia el proveedor, el cocinero sigue cocinando igual. En las pruebas, puedes darle tomates de mentira para ver si sigue bien la receta.",
      },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "una forma de diseñar clases en la que cada una recibe sus dependencias desde afuera, normalmente por el constructor, en lugar de crearlas ella misma con `new`.",
      },
      {
        type: "code",
        lang: "java",
        code: `@Service
public class ServicioPedidos {
    private final PedidoRepository repo;
    private final EmailSender email;
    public ServicioPedidos(PedidoRepository repo, EmailSender email) {
        this.repo = repo;
        this.email = email;
    }

    public void confirmar(long id) {
        Pedido p = repo.buscar(id);
        p.confirmar();
        email.enviar(p.emailCliente(), "Tu pedido está confirmado");
    }
}`,
      },
      {
        type: "p",
        text: "Ahora la clase solo declara qué necesita: «para trabajar, dame un repositorio y algo que mande correos». Fíjate que los tipos son `PedidoRepository` y `EmailSender`, que son interfaces: no le importa si el correo sale por SMTP, por una API o por una versión falsa para pruebas.",
      },
      {
        type: "check",
        question: "Quieres probar `confirmar` sin base de datos ni correo real. Con la versión nueva, ¿qué haces?",
        options: [
          "Levantar una base de datos de producción solo para el test, y borrar los pedidos de prueba al final.",
          "Crear el servicio con `new ServicioPedidos(repoFalso, emailFalso)`, pasándole versiones de prueba.",
          "Copiar la clase y borrar las líneas que usan el correo.",
        ],
        answer: 1,
        explanation: "Como las dependencias llegan por el constructor, en el test le pasas implementaciones falsas. Pruebas la lógica real del servicio sin tocar nada externo y sin modificar la clase.",
      },
      { type: "h2", text: "¿Y quién llama al constructor?" },
      {
        type: "p",
        text: "Si cada clase recibe sus piezas, alguien tiene que crearlas y conectarlas en el orden correcto. En una app con cientos de clases, hacerlo a mano sería un caos. Ahí entra Spring.",
      },
      {
        type: "term",
        term: "Contenedor de Spring",
        definition: "la parte de Spring que, al arrancar la app, crea tus objetos, mira qué pide cada constructor y se los pasa. También se lo llama contenedor IoC o `ApplicationContext`.",
      },
      {
        type: "diagram",
        caption: "Spring crea primero las dependencias y después el servicio que las pide, pasándoselas por el constructor.",
        layout: "flow",
        nodes: [
          { label: "Spring arranca" },
          { label: "Crea el repositorio" },
          { label: "Crea el EmailSender" },
          { label: "Crea ServicioPedidos", sub: "le pasa ambos", highlight: true },
        ],
      },
      {
        type: "p",
        text: "A esto se le llama **inversión de control**: ya no es tu clase la que controla cómo se arman sus piezas, sino el framework. Tu código queda más chico y enfocado en el negocio. Si la clase tiene un único constructor, Spring lo usa sin que tengas que agregar ninguna anotación.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En internet verás `@Autowired` sobre un campo privado. Funciona, pero oculta qué necesita la clase, impide usar `final` y obliga a usar trucos para probarla. Usa siempre inyección por constructor, como en el ejemplo.",
      },
      {
        type: "try",
        prompt: "Un `ServicioFacturas` tiene adentro `private final Clock reloj = Clock.systemDefaultZone();` y por eso sus tests fallan según la hora del día. ¿Cómo lo arreglarías con lo que viste?",
        answer: "Haz que reciba el `Clock` por el constructor: `ServicioFacturas(Clock reloj)`. En producción Spring le pasa el reloj real; en el test le pasas `Clock.fixed(...)` con una fecha fija, y el resultado deja de depender de la hora.",
      },
      {
        type: "check",
        question: "Un compañero escribió un constructor con nueve parámetros. ¿Qué te está diciendo eso?",
        options: [
          "Que hay que pasar a inyección por campo para que se vea más corto.",
          "Que probablemente la clase hace demasiadas cosas y conviene dividirla.",
          "Nada: Spring no admite más de cinco parámetros, así que no va a arrancar.",
        ],
        answer: 1,
        explanation: "La inyección por constructor deja a la vista cuántas cosas usa una clase. Nueve dependencias suelen indicar varias responsabilidades mezcladas. Esconderlas con campos no arregla el diseño, y Spring no tiene ese límite de parámetros.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Spring necesita saber qué clases debe crear y cómo elegir cuando hay más de una opción. En la próxima lección vas a ver los **beans**, las anotaciones que los registran y los errores típicos que aparecen al arrancar.",
      },
    ],
    keyTakeaways: [
      "Una dependencia es otro objeto que tu clase necesita para trabajar.",
      "Con inyección de dependencias la clase recibe sus piezas por el constructor en lugar de crearlas con `new`.",
      "El contenedor de Spring crea los objetos y se los pasa a quien los pide.",
      "Inyectar por constructor hace explícitas las dependencias y permite probar con versiones falsas.",
    ],
  },
  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "spring-beans-y-estereotipos",
    title: "Beans: qué objetos crea Spring y cómo los elige",
    summary: "Registra beans con @Service, @Repository y métodos @Bean, resuelve cuál inyectar cuando hay varios y entiende los errores de arranque más comunes.",
    skillId: "spring",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "registrar tus clases como beans, elegir entre varios candidatos con `@Primary` o `@Qualifier` y leer los errores de arranque más comunes.",
    blocks: [
      {
        type: "p",
        text: "Spring promete crear tus objetos y conectarlos, pero no adivina. En tu proyecto hay clases que debe manejar, como `ServicioPedidos`, y otras que no, como un `Pedido` con los datos de una compra. ¿Cómo sabe cuáles crear? Y si hay dos formas de mandar correos, ¿cuál usa?",
      },
      {
        type: "term",
        term: "Bean",
        definition: "un objeto que crea y administra Spring. Tus servicios, controladores y repositorios son beans; los datos de un pedido concreto no lo son.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la nómina de una empresa. Las personas contratadas figuran en la lista y Recursos Humanos sabe a quién asignar a cada puesto. Un bean es alguien en esa lista. Un `Pedido` es más bien un formulario que los empleados llenan: se crea y se descarta todo el tiempo, no es parte del personal.",
      },
      { type: "h2", text: "Registrar beans con anotaciones" },
      {
        type: "p",
        text: "Al arrancar, Spring recorre el paquete de tu clase principal y todos sus subpaquetes buscando clases con ciertas anotaciones. Ese recorrido se llama **escaneo de componentes**. La anotación base es `@Component`, y hay versiones con nombre propio que dicen qué rol cumple la clase:",
      },
      {
        type: "list",
        items: [
          "`@Service`: lógica de negocio, como confirmar un pedido.",
          "`@Repository`: acceso a datos; además traduce errores de la base a excepciones de Spring.",
          "`@RestController`: atiende pedidos HTTP, como viste en la primera lección.",
          "`@Configuration`: una clase que declara beans con métodos, lo verás enseguida.",
        ],
      },
      {
        type: "term",
        term: "Estereotipo",
        definition: "cada una de las anotaciones que marcan el rol de un bean (`@Service`, `@Repository`, `@Controller`…). Todas registran la clase como bean; el nombre sirve para que el código se entienda.",
      },
      {
        type: "check",
        question: "Creaste `@Service class ServicioCupones` en el paquete `com.otra.cupones`, pero tu clase principal está en `com.delivery`. Al arrancar, Spring dice que no encuentra ningún bean `ServicioCupones`. ¿Por qué?",
        options: [
          "Porque `@Service` solo funciona en clases públicas, y `ServicioCupones` quedó con visibilidad de paquete.",
          "Porque el escaneo empieza en el paquete de la clase principal y `com.otra` está fuera de ese árbol.",
          "Porque falta escribir `@Autowired` en el constructor, sin eso Spring no registra la clase.",
        ],
        answer: 1,
        explanation: "Spring solo escanea el paquete de la clase con `@SpringBootApplication` y sus subpaquetes. Mueve la clase a algo como `com.delivery.cupones`. La visibilidad y `@Autowired` no tienen que ver con este error.",
      },
      { type: "h2", text: "Beans de clases que no son tuyas" },
      {
        type: "p",
        text: "A veces necesitas un bean de una clase que no puedes anotar porque viene de Java o de una librería, como `Clock`. Para eso escribes un método con `@Bean` dentro de una clase `@Configuration`. Lo que el método retorna se registra como bean.",
      },
      {
        type: "code",
        lang: "java",
        code: `@Configuration
public class RelojConfig {

    @Bean
    Clock reloj() {
        return Clock.systemUTC();   // ahora cualquier clase puede pedir un Clock
    }
}`,
      },
      { type: "h2", text: "Cuando hay más de un candidato" },
      {
        type: "p",
        text: "Supón que tienes dos clases que implementan `EmailSender`: una manda por SMTP y otra por una API externa. Si un constructor pide un `EmailSender`, Spring no sabe cuál elegir y no arranca. Tienes dos formas de resolverlo:",
      },
      {
        type: "code",
        lang: "java",
        code: `@Component
@Primary                       // la opción por defecto
class ApiEmailSender implements EmailSender { /* ... */ }

@Component("smtp")
class SmtpEmailSender implements EmailSender { /* ... */ }

@Service
class ServicioReportes {
    ServicioReportes(@Qualifier("smtp") EmailSender email) { /* ... */ }
}`,
        caption: "@Primary marca la opción por defecto; @Qualifier pide una concreta por nombre.",
      },
      {
        type: "p",
        text: "Con `@Primary`, quien pida un `EmailSender` sin más detalles recibe `ApiEmailSender`. Con `@Qualifier(\"smtp\")`, `ServicioReportes` pide explícitamente la de nombre «smtp». Si necesitas todas, puedes pedir `List<EmailSender>` y Spring te pasa una lista con cada una.",
      },
      {
        type: "compare",
        caption: "Los tres errores de arranque más comunes al conectar beans",
        columns: ["Qué dice el error", "Qué significa"],
        rows: [
          { label: "Falta un bean", values: ["`NoSuchBeanDefinitionException`", "Nadie registró un bean de ese tipo: falta una anotación o la clase está fuera del escaneo."] },
          { label: "Sobran candidatos", values: ["`NoUniqueBeanDefinitionException`", "Hay varios beans del tipo pedido: usa `@Primary` o `@Qualifier`."] },
          { label: "Ciclo", values: ["`BeanCurrentlyInCreationException`", "A necesita a B y B necesita a A. Es un problema de diseño: extrae la parte común a un tercer bean."] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Que la app falle al arrancar es una ventaja: Spring revisa todas las conexiones antes de atender a nadie. Lee el mensaje con calma; casi siempre dice qué parámetro de qué constructor no pudo resolver.",
      },
      {
        type: "check",
        question: "Agregaste `SmsNotificador` y `PushNotificador`, ambos implementan `Notificador`. Ahora la app no arranca. ¿Cuál es la solución más directa?",
        options: [
          "Borrar una de las dos clases, porque Spring solo admite una implementación por interfaz en toda la app.",
          "Marcar la opción habitual con `@Primary`, o pedir la que quieres con `@Qualifier` en el constructor.",
          "Cambiar el tipo del parámetro a `Object` para que acepte cualquiera.",
        ],
        answer: 1,
        explanation: "El error es `NoUniqueBeanDefinitionException`: hay dos candidatos válidos. Con `@Primary` o `@Qualifier` le dices a Spring cuál usar. Pedir `Object` empeoraría todo: habría cientos de candidatos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué crea Spring. Falta saber cuántas copias de cada bean crea y qué significa eso cuando cientos de usuarios usan la app a la vez. Es la causa de uno de los errores más peligrosos de Spring.",
      },
    ],
    keyTakeaways: [
      "Un bean es un objeto creado y administrado por Spring; los datos de negocio no son beans.",
      "`@Service`, `@Repository`, `@RestController` y `@Configuration` registran beans dentro del paquete de la clase principal.",
      "Con métodos `@Bean` registras objetos de clases que no puedes anotar.",
      "Con varios candidatos usa `@Primary`, `@Qualifier` o una `List`; los ciclos se resuelven rediseñando.",
    ],
    practice: ["spring-contenedor-di"],
  },
  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "spring-scopes-y-ciclo-de-vida",
    title: "Un solo objeto para todos: scopes y ciclo de vida",
    summary: "Por qué casi todos los beans son singleton, el bug de guardar datos de un usuario en un campo, y cómo inicializar y liberar recursos.",
    skillId: "spring",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "detectar estado compartido peligroso en un bean singleton y usar `@PostConstruct` y `@PreDestroy` para preparar y liberar recursos.",
    blocks: [
      {
        type: "p",
        text: "Un sábado a la noche, una clienta de tu app de delivery ve en su pantalla la dirección de otra persona. Nadie tocó la base de datos. El culpable es un campo en un servicio, y para entenderlo tienes que saber cuántas copias de cada bean crea Spring.",
      },
      {
        type: "term",
        term: "Singleton",
        definition: "un bean del que Spring crea una única copia al arrancar y se la entrega a todos los que la piden. Es el comportamiento por defecto.",
      },
      {
        type: "term",
        term: "Hilo",
        definition: "una línea de ejecución dentro del programa. El servidor atiende cada pedido HTTP en un hilo, y muchos hilos corren a la vez cuando hay muchos usuarios.",
      },
      { type: "h2", text: "Una copia, muchos usuarios a la vez" },
      {
        type: "callout",
        tone: "analogy",
        text: "Un bean singleton es como la pizarra de una cocina compartida por todos los cocineros. Si un cocinero anota ahí «mesa 4: sin sal» y otro la borra para escribir lo suyo, el primero cocina con el dato equivocado. Lo personal de cada pedido va en su propia comanda, no en la pizarra.",
      },
      {
        type: "code",
        lang: "java",
        code: `@Service
public class CalculadoraEnvio {
    private Direccion ultima;            // MAL: compartido por todos los hilos

    public Money calcular(Direccion d) {
        this.ultima = d;                 // otro pedido puede pisarlo aquí
        return tarifaPara(ultima);       // ...y usar la dirección ajena
    }
}`,
        caption: "Dos pedidos simultáneos comparten el campo `ultima`.",
      },
      {
        type: "p",
        text: "Como hay una sola `CalculadoraEnvio` para toda la app, dos pedidos que llegan a la vez escriben el mismo campo. Uno puede calcular con la dirección del otro. En tu computadora nunca falla, porque pruebas de a un pedido; en producción, con tráfico, falla de vez en cuando y es dificilísimo de reproducir.",
      },
      {
        type: "p",
        text: "La regla es simple: en un singleton, los campos guardan solo dependencias `final` o configuración que no cambia. Los datos de cada pedido viajan en parámetros y variables locales. Aquí bastaría con usar `d` directamente y borrar el campo.",
      },
      {
        type: "check",
        question: "¿Cuál de estos campos es seguro en un `@Service` singleton?",
        options: [
          "`private Usuario usuarioActual;` que se asigna al comienzo de cada pedido.",
          "`private final PedidoRepository repo;` que llega por el constructor.",
          "`private List<String> erroresDelPedido = new ArrayList<>();` que se llena al validar.",
        ],
        answer: 1,
        explanation: "Una dependencia `final` se asigna una vez y nadie la cambia, así que compartirla es seguro. Las otras dos guardan datos de un pedido en particular, que se mezclarían entre usuarios.",
      },
      { type: "h2", text: "Otros scopes" },
      {
        type: "p",
        text: "El **scope** de un bean define cuántas copias se crean. Además de `singleton`, existe `prototype` (una copia nueva cada vez que se la pide al contenedor) y, en apps web, `request` (una por pedido HTTP). Se usan poco: lo normal es diseñar servicios sin estado y pasar los datos por parámetro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Trampa común: inyectar un bean `prototype` en un singleton no te da una copia nueva por uso. La inyección ocurre una sola vez, al crear el singleton. Si de verdad necesitas una nueva cada vez, pide `ObjectProvider<MiBean>` y llama a `getObject()`.",
      },
      { type: "h2", text: "El ciclo de vida de un bean" },
      {
        type: "diagram",
        caption: "Spring crea el bean, le pasa sus dependencias, ejecuta tu inicialización, lo usa y al apagar te avisa para liberar recursos.",
        layout: "flow",
        nodes: [
          { label: "Crear", sub: "llama al constructor" },
          { label: "Inyectar", sub: "pasa dependencias" },
          { label: "@PostConstruct", sub: "tu preparación", highlight: true },
          { label: "En uso", sub: "atiende pedidos" },
          { label: "@PreDestroy", sub: "al apagar la app", highlight: true },
        ],
      },
      {
        type: "code",
        lang: "java",
        code: `@Component
public class CacheDeZonas {
    private final ZonaClient client;
    private volatile Map<String, Zona> zonas = Map.of();

    public CacheDeZonas(ZonaClient client) { this.client = client; }

    @PostConstruct
    void cargar() { zonas = Map.copyOf(client.todas()); }   // ya tiene su client

    @PreDestroy
    void cerrar() { client.cerrar(); }
}`,
      },
      {
        type: "p",
        text: "`@PostConstruct` corre después de que el bean recibió sus dependencias y antes de que alguien lo use. `@PreDestroy` corre cuando la app se apaga de forma ordenada. El mapa se reemplaza entero en vez de modificarse, y `volatile` asegura que todos los hilos vean la versión nueva.",
      },
      {
        type: "try",
        prompt: "Tu `@PostConstruct` llama a una API externa que tarda 40 segundos y a veces falla. ¿Qué efecto tiene eso sobre el arranque de la app?",
        answer: "El arranque espera esos 40 segundos y, si la API falla, la app entera no levanta. Conviene dejar la inicialización liviana: cargar de forma perezosa la primera vez que se usa, o hacerlo con reintentos después del arranque (por ejemplo, con un `ApplicationRunner`).",
      },
      {
        type: "check",
        question: "Tu bean abre una conexión a un servidor de archivos al iniciarse. ¿Dónde conviene cerrarla?",
        options: [
          "En el constructor, justo después de abrirla, para que la conexión no quede abierta mucho tiempo.",
          "En un método con `@PreDestroy`, que Spring llama cuando la app se apaga de forma ordenada.",
          "En ningún lado: Java la cierra sola cuando el bean deja de usarse.",
        ],
        answer: 1,
        explanation: "Un singleton vive mientras vive la app, así que el momento de liberar sus recursos es el apagado. `@PreDestroy` existe para eso. Cerrarla en el constructor la dejaría inútil, y confiar en que se cierre sola puede dejar conexiones colgadas del lado del servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora registraste beans propios. Pero tu app ya tenía un servidor web, un convertidor de JSON y más, sin que escribieras nada. En la próxima lección vas a ver de dónde salen: los starters y la autoconfiguración.",
      },
    ],
    keyTakeaways: [
      "Por defecto cada bean es singleton: una sola copia compartida por todos los pedidos a la vez.",
      "Nunca guardes datos de un pedido en campos de un singleton; usa parámetros y variables locales.",
      "Un `prototype` inyectado en un singleton no se renueva; usa `ObjectProvider` si lo necesitas.",
      "`@PostConstruct` prepara el bean y `@PreDestroy` libera recursos; evita trabajo pesado al arrancar.",
    ],
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "spring-starters-y-autoconfiguracion",
    title: "Starters y autoconfiguración: la magia explicada",
    summary: "Qué traen los starters, cómo decide Spring Boot qué configurar según tus dependencias, cómo reemplazar una pieza y cómo ver qué se configuró.",
    skillId: "spring",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "elegir los starters de un proyecto, explicar por qué agregar una dependencia «activa» funciones y reemplazar o ajustar algo autoconfigurado.",
    blocks: [
      {
        type: "p",
        text: "Agregaste el driver de PostgreSQL a tu proyecto y, de pronto, la app no arranca: dice que falta la dirección de la base de datos. No escribiste ni una línea de código nuevo. ¿Cómo sabe Spring Boot que querías una base de datos? La respuesta explica casi toda la «magia» del framework.",
      },
      {
        type: "term",
        term: "Starter",
        definition: "una dependencia que agrupa todas las librerías necesarias para una función, en versiones que funcionan bien juntas. Por ejemplo, `spring-boot-starter-webmvc` trae lo necesario para una API web.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un starter es como un combo de comida rápida: pides «el combo web» y te llega la hamburguesa, las papas y la bebida que combinan. No eliges cada ingrediente ni te preocupas de que no combinen. Si quieres cambiar las papas por ensalada, también puedes.",
      },
      { type: "h2", text: "Los starters en tu archivo de build" },
      {
        type: "code",
        lang: "xml",
        code: `<dependencies>
  <!-- API web: Spring MVC, Tomcat embebido y JSON -->
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
  </dependency>
  <!-- Herramientas para testear la capa web -->
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc-test</artifactId>
    <scope>test</scope>
  </dependency>
</dependencies>`,
        caption: "Sin números de versión: los fija Spring Boot por ti.",
      },
      {
        type: "p",
        text: "Fíjate que no hay números de versión. El proyecto hereda de `spring-boot-starter-parent`, una configuración base de Maven (en Gradle, el plugin de Spring Boot cumple ese papel), que fija versiones compatibles de cientos de librerías. Así evitas combinaciones que no funcionan juntas.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Spring Boot 4 dividió el framework en módulos más chicos. El starter web clásico, `spring-boot-starter-web`, pasó a llamarse `spring-boot-starter-webmvc`, y cada starter tiene su starter de test (como `spring-boot-starter-webmvc-test`). En proyectos con Spring Boot 3 vas a ver los nombres anteriores.",
      },
      {
        type: "check",
        question: "Tu proyecto usa `spring-boot-starter-parent`. Un compañero quiere agregar `jackson-databind` escribiendo una versión a mano, porque «así es más seguro». ¿Qué le dices?",
        options: [
          "Que está bien: escribir versiones a mano siempre es mejor, porque así nadie te cambia una librería.",
          "Que no hace falta y puede romper la compatibilidad: Spring Boot ya fija una versión probada con el resto.",
          "Que Jackson no se puede usar con Spring Boot, porque Boot trae su propio conversor de JSON.",
        ],
        answer: 1,
        explanation: "El parent fija versiones probadas en conjunto. Forzar otra versión a mano puede chocar con lo que esperan las demás librerías. Solo se pisa una versión con un buen motivo, como un parche de seguridad urgente.",
      },
      { type: "h2", text: "Autoconfiguración: configurar según lo que encuentra" },
      {
        type: "term",
        term: "Classpath",
        definition: "el conjunto de librerías que tu app tiene disponibles al ejecutarse. Cuando agregas una dependencia, sus clases pasan a estar en el classpath.",
      },
      {
        type: "term",
        term: "Autoconfiguración",
        definition: "beans que Spring Boot crea por su cuenta solo si se cumplen ciertas condiciones, por ejemplo, que haya un driver de base de datos en el classpath y que tú no hayas creado ya un bean de ese tipo.",
      },
      {
        type: "p",
        text: "Cada starter trae clases de configuración llenas de condiciones. Las dos más importantes son: «créalo solo si esta librería está en el classpath» (`@ConditionalOnClass`) y «créalo solo si el usuario no definió uno propio» (`@ConditionalOnMissingBean`).",
      },
      {
        type: "diagram",
        caption: "Al arrancar, cada autoconfiguración revisa sus condiciones; si se cumplen, crea los beans típicos.",
        layout: "flow",
        nodes: [
          { label: "Agregas el driver", sub: "postgresql al classpath" },
          { label: "¿Hay driver?", sub: "@ConditionalOnClass: sí" },
          { label: "¿Definiste uno?", sub: "@ConditionalOnMissingBean: no" },
          { label: "Spring crea la conexión", sub: "con tu configuración", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Esa es la explicación del problema inicial: al agregar el driver, Spring Boot intentó crear la conexión a la base y te pidió los datos que faltaban. La segunda condición es la que te da el control: si defines tu propio bean del mismo tipo, el automático no se crea.",
      },
      { type: "h2", text: "Ajustar, reemplazar y averiguar qué pasó" },
      {
        type: "list",
        items: [
          "**Ajustar**: casi todo se cambia con propiedades, como `server.port` o `spring.datasource.url`. Es la primera opción.",
          "**Reemplazar**: defines tu propio bean del mismo tipo y el autoconfigurado se retira.",
          "**Averiguar**: arranca con `--debug` y Spring Boot imprime qué configuró, qué descartó y por qué.",
        ],
      },
      {
        type: "try",
        prompt: "Tu app arranca sin conexión a la base aunque escribiste la URL. ¿Con qué herramienta de las de arriba investigarías primero, y qué buscarías?",
        answer: "Arrancaría con `--debug` y buscaría en el informe de condiciones la autoconfiguración del `DataSource`: si aparece entre las descartadas, dice qué condición falló (por ejemplo, que falta el driver en el classpath o que ya hay un bean definido).",
      },
      {
        type: "check",
        question: "Quieres que el JSON de tu API use un formato de fechas distinto. ¿Qué conviene hacer primero?",
        options: [
          "Reemplazar todo el convertidor de JSON por uno escrito desde cero, para tener control de cada campo.",
          "Buscar la propiedad o el punto de ajuste que ofrece Spring Boot y cambiar solo eso.",
          "Quitar el starter web para que no se autoconfigure nada.",
        ],
        answer: 1,
        explanation: "Ajustar con propiedades conserva el resto de la configuración por defecto. Reemplazar el bean entero te obliga a reconstruir todo lo que Spring Boot hacía bien, y quitar el starter te deja sin API.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya entiendes cómo arranca y se arma una app Spring Boot. Ahora toca lo que más vas a escribir en el día a día: controladores que reciben pedidos HTTP y devuelven JSON.",
      },
    ],
    keyTakeaways: [
      "Un starter agrupa las librerías de una función en versiones compatibles; Spring Boot fija las versiones.",
      "La autoconfiguración crea beans según lo que hay en el classpath y solo si tú no definiste uno.",
      "Primero ajusta con propiedades; reemplaza un bean solo si lo necesitas.",
      "`--debug` muestra qué se configuró, qué se descartó y por qué.",
    ],
  },
  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "spring-controladores-y-rutas",
    title: "Controladores y rutas: leer lo que pide el cliente",
    summary: "Mapea rutas con @GetMapping, lee datos con @PathVariable y @RequestParam, devuelve JSON y entiende cuándo responde Spring 404, 405 o 400.",
    skillId: "spring",
    level: "principiante",
    minutes: 8,
    module: "Tu primera API REST",
    objective: "escribir endpoints de lectura que reciben datos por la ruta y por la query string, y predecir qué método atiende cada petición.",
    blocks: [
      {
        type: "p",
        text: "La app móvil de delivery necesita mostrar un pedido y la lista de pedidos pendientes. Para eso le hace pedidos HTTP a tu backend, como `GET /api/pedidos/42` o `GET /api/pedidos?estado=PENDIENTE`. Tu trabajo es conectar cada una de esas direcciones con un método Java y devolver los datos.",
      },
      {
        type: "term",
        term: "Endpoint",
        definition: "una combinación de método HTTP y ruta que tu API atiende, como `GET /api/pedidos/{id}`. Es cada «puerta» por la que entran los pedidos a tu backend.",
      },
      {
        type: "term",
        term: "JSON",
        definition: "un formato de texto para intercambiar datos, como `{\"id\": 42, \"estado\": \"PENDIENTE\"}`. Es lo que casi todas las apps y webs esperan recibir de una API.",
      },
      { type: "h2", text: "Un controlador de lectura" },
      {
        type: "code",
        lang: "java",
        code: `@RestController
@RequestMapping("/api/pedidos")
class PedidoController {
    private final ServicioPedidos servicio;
    PedidoController(ServicioPedidos servicio) { this.servicio = servicio; }
    @GetMapping("/{id}")                      // GET /api/pedidos/42
    PedidoResponse obtener(@PathVariable long id) {
        return servicio.buscar(id);
    }

    @GetMapping                               // GET /api/pedidos?estado=PENDIENTE
    List<PedidoResponse> listar(@RequestParam(defaultValue = "PENDIENTE") Estado estado) {
        return servicio.listar(estado);
    }
}`,
      },
      {
        type: "p",
        text: "`@RequestMapping` en la clase pone un prefijo común. `{id}` en la ruta es un hueco: `@PathVariable long id` toma ese pedazo de la dirección y lo convierte en número. `@RequestParam` lee lo que viene después del `?`, y si no viene, usa el valor por defecto. Lo que retornas se convierte en JSON automáticamente.",
      },
      {
        type: "list",
        items: [
          "**Path variable** (`/pedidos/42`): identifica *cuál* recurso quieres.",
          "**Query param** (`?estado=PENDIENTE&pagina=2`): filtra, ordena o pagina una lista.",
        ],
      },
      {
        type: "check",
        question: "La app quiere los pedidos de la ciudad de Lima ordenados por fecha. ¿Cómo diseñarías la petición?",
        options: [
          "`GET /api/pedidos/Lima/fecha`, con dos path variables.",
          "`GET /api/pedidos?ciudad=Lima&orden=fecha`, con query params.",
          "`POST /api/pedidos/buscar` con la ciudad en la ruta y el orden en el cuerpo.",
        ],
        answer: 1,
        explanation: "Ciudad y orden no identifican un pedido concreto: filtran y ordenan una lista. Para eso son los query params. Las path variables quedan para identificar un recurso, como `/pedidos/42`.",
      },
      { type: "h2", text: "Cómo elige Spring el método" },
      {
        type: "callout",
        tone: "analogy",
        text: "Spring trabaja como un recepcionista con una lista de oficinas. Mira el método (GET, POST…) y la dirección de cada visita, y busca la oficina que mejor coincide. Si hay una oficina con el nombre exacto y otra que atiende «cualquier número», manda la visita a la del nombre exacto.",
      },
      {
        type: "diagram",
        caption: "El DispatcherServlet recibe todo, busca el método que coincide, convierte los datos y serializa tu respuesta a JSON.",
        layout: "flow",
        nodes: [
          { label: "GET /api/pedidos/42" },
          { label: "DispatcherServlet", sub: "la recepción de Spring" },
          { label: "Busca coincidencia", sub: "método + ruta" },
          { label: "obtener(42)", highlight: true },
          { label: "JSON de respuesta" },
        ],
      },
      {
        type: "p",
        text: "Si tienes `GET /api/pedidos/recientes` y `GET /api/pedidos/{id}`, la petición a `/recientes` va al primero, porque una parte fija es más específica que un hueco. Desde Spring Boot 3, `/api/pedidos/` con barra final **no** es lo mismo que `/api/pedidos`: elige una forma y úsala siempre.",
      },
      {
        type: "compare",
        caption: "Qué responde Spring cuando no encuentra una buena coincidencia",
        columns: ["Situación", "Respuesta"],
        rows: [
          { label: "Ninguna ruta coincide", values: ["`GET /api/clientes` y no existe ese controlador", "404 Not Found"] },
          { label: "La ruta existe, el método no", values: ["`DELETE /api/pedidos/42` sin `@DeleteMapping`", "405 Method Not Allowed"] },
          { label: "No se puede convertir el dato", values: ["`GET /api/pedidos/abc` cuando `id` es `long`", "400 Bad Request"] },
        ],
      },
      {
        type: "try",
        prompt: "Tienes `GET /api/pedidos/{id}` y `GET /api/pedidos/hoy`. ¿Qué método atiende `GET /api/pedidos/hoy`? ¿Y `GET /api/pedidos/hoy/`, con barra al final?",
        answer: "`/api/pedidos/hoy` lo atiende el método de `/hoy`, porque la parte fija gana sobre el hueco `{id}`. `/api/pedidos/hoy/` con barra final no coincide con ninguno en Spring Boot 3 o posterior, así que responde 404.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner lógica de negocio en el controlador (calcular precios, decidir estados). El controlador solo traduce HTTP a una llamada al servicio y de vuelta. Así la lógica se puede probar y reutilizar sin pasar por HTTP.",
      },
      {
        type: "check",
        question: "Un cliente llama a `POST /api/pedidos/42` y tu controlador solo tiene `@GetMapping(\"/{id}\")` para esa ruta. ¿Qué recibe?",
        options: [
          "404 Not Found, porque no existe ninguna ruta `POST` con ese id.",
          "405 Method Not Allowed, porque la ruta existe pero no para POST.",
          "200 OK, porque Spring usa el GET como alternativa cuando falta el POST.",
        ],
        answer: 1,
        explanation: "La ruta coincide con `/{id}`, pero ningún método acepta POST ahí. Spring responde 405 para que el cliente sepa que la dirección existe y el método es el equivocado. Nunca cambia de método por su cuenta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer. Ahora falta lo contrario: recibir datos para crear pedidos, responder con el código HTTP correcto y decidir qué forma tienen los datos que entran y salen de tu API.",
      },
    ],
    keyTakeaways: [
      "`@RestController` con `@GetMapping` conecta rutas con métodos; lo que retornas viaja como JSON.",
      "`@PathVariable` identifica un recurso; `@RequestParam` filtra, ordena o pagina.",
      "Una parte fija de la ruta gana sobre un hueco; la barra final cuenta como ruta distinta.",
      "Spring responde 404 si nada coincide, 405 si falta el método y 400 si no puede convertir un dato.",
    ],
    practice: ["spring-router-path-variables"],
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "spring-crear-recursos-dtos-y-codigos",
    title: "Crear y borrar: cuerpos JSON, DTOs y códigos de estado",
    summary: "Recibe JSON con @RequestBody, responde 201 al crear y 204 al borrar, y separa con DTOs lo que muestra tu API de cómo guardas los datos.",
    skillId: "spring",
    level: "principiante",
    minutes: 8,
    module: "Tu primera API REST",
    objective: "escribir endpoints que crean y borran recursos con los códigos HTTP correctos, usando records como DTOs de entrada y salida.",
    blocks: [
      {
        type: "p",
        text: "La app ya muestra pedidos; ahora tiene que crearlos. Cuando alguien toca «Confirmar pedido», el teléfono envía un JSON con el cliente y los productos. Tu API debe leerlo, crear el pedido y avisar claramente si salió bien, sin exponer datos que no corresponden.",
      },
      {
        type: "term",
        term: "DTO",
        definition: "un objeto simple que solo transporta datos entre tu API y el exterior (Data Transfer Object). Define exactamente qué campos entran y qué campos salen.",
      },
      {
        type: "code",
        lang: "java",
        code: `public record CrearPedidoRequest(long clienteId, List<Long> productos) {}

public record PedidoResponse(long id, String estado, long totalCentavos) {}

@PostMapping
ResponseEntity<PedidoResponse> crear(@RequestBody CrearPedidoRequest req) {
    PedidoResponse creado = servicio.crear(req);
    URI ubicacion = URI.create("/api/pedidos/" + creado.id());
    return ResponseEntity.created(ubicacion).body(creado);   // 201 + Location
}

@DeleteMapping("/{id}")
@ResponseStatus(HttpStatus.NO_CONTENT)                       // 204, sin cuerpo
void cancelar(@PathVariable long id) { servicio.cancelar(id); }`,
      },
      {
        type: "p",
        text: "`@RequestBody` le pide a Spring que lea el JSON del cuerpo y lo convierta en un `CrearPedidoRequest`. Los **records** de Java son ideales para DTOs: declaran los campos en una línea y no se pueden modificar. `ResponseEntity.created` responde 201 e incluye la cabecera `Location` con la dirección del pedido nuevo.",
      },
      { type: "h2", text: "El código de estado cuenta qué pasó" },
      {
        type: "term",
        term: "Código de estado",
        definition: "un número de tres cifras que acompaña cada respuesta HTTP y resume el resultado: los 2xx son éxito, los 4xx son errores del cliente y los 5xx, errores del servidor.",
      },
      {
        type: "compare",
        caption: "Los códigos que más vas a usar en una API",
        columns: ["Código", "Cuándo"],
        rows: [
          { label: "Leer o actualizar bien", values: ["200 OK", "La respuesta trae datos."] },
          { label: "Crear bien", values: ["201 Created", "Con `Location` apuntando al recurso nuevo."] },
          { label: "Hecho, nada que mostrar", values: ["204 No Content", "Por ejemplo, al borrar."] },
          { label: "Datos inválidos", values: ["400 Bad Request", "Falta un campo o tiene mal formato."] },
          { label: "No existe", values: ["404 Not Found", "El pedido 999 no está."] },
          { label: "Choque de estado", values: ["409 Conflict", "Cancelar un pedido ya entregado."] },
        ],
      },
      {
        type: "check",
        question: "Un cliente intenta cancelar un pedido que ya fue entregado. El pedido existe y los datos son válidos. ¿Qué código devolverías?",
        options: [
          "404 Not Found, porque un pedido entregado ya no se puede cancelar.",
          "409 Conflict, porque la petición choca con el estado actual del pedido.",
          "200 OK con un mensaje de error en el cuerpo, para que la app lo muestre.",
        ],
        answer: 1,
        explanation: "El pedido existe (no es 404) y la petición está bien formada (no es 400): el problema es su estado. 409 lo dice con precisión. Responder 200 con un error adentro confunde a las apps, que creen que todo salió bien.",
      },
      { type: "h2", text: "Por qué no devolver tus entidades" },
      {
        type: "p",
        text: "Más adelante vas a tener clases que representan las tablas de la base de datos. Es tentador devolverlas o recibirlas directo en el controlador. Es un error con consecuencias: el día que agregues una columna con datos internos, como un hash de contraseña, aparecerá en tu API sin que nadie lo note.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un DTO es como el formulario de un banco. El cliente completa solo los campos del formulario, no tiene acceso a la ficha interna de la cuenta. Y cuando el banco le responde, le manda un resumen, no la ficha entera con notas del personal.",
      },
      {
        type: "p",
        text: "El riesgo también va en la otra dirección. Si recibes la entidad `Usuario` directamente, un cliente malicioso puede enviar `\"rol\": \"ADMIN\"` en el JSON y Spring lo copiaría al objeto. A eso se le llama **asignación masiva**. Con un DTO de entrada, ese campo simplemente no existe.",
      },
      {
        type: "try",
        prompt: "Diseña el DTO de entrada para «registrar un repartidor» y el de salida. La tabla tiene id, nombre, teléfono, patente, contraseña (hash), rol y fecha de alta. ¿Qué campos van en cada uno?",
        answer: "Entrada: nombre, teléfono, patente y contraseña (en texto, para guardarla como hash). Sin id, rol ni fecha: los decide el servidor. Salida: id, nombre, teléfono, patente y fecha de alta. Nunca el hash de la contraseña ni el rol si el cliente no necesita verlo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Pon una versión en la ruta desde el principio (`/api/v1/pedidos`) y trata los DTOs de respuesta como un contrato. Agregar un campo no rompe a las apps que ya te usan; renombrar o quitar uno, sí.",
      },
      {
        type: "check",
        question: "Ya publicaste `PedidoResponse` y quieres renombrar `totalCentavos` a `total`. ¿Qué riesgo hay?",
        options: [
          "Ninguno: el JSON se ajusta solo en todas las apps, porque Jackson manda el nombre viejo y el nuevo.",
          "Las apps que leen `totalCentavos` ya no lo encuentran y fallan; agrega el nuevo y retira el viejo con aviso.",
          "Que Spring no permite renombrar campos de un record una vez que la API ya fue publicada.",
        ],
        answer: 1,
        explanation: "Las apps cliente están escritas esperando el nombre viejo. Un cambio así rompe a quienes no actualizaron. Lo seguro es agregar el campo nuevo, mantener el viejo un tiempo y avisar, o publicar una versión nueva de la API.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API acepta cualquier cosa que le manden: un pedido sin productos o con un cliente vacío pasaría derecho. En la próxima lección vas a validar las entradas para rechazarlas antes de que lleguen a tu lógica.",
      },
    ],
    keyTakeaways: [
      "`@RequestBody` convierte el JSON del cuerpo en un objeto; los records son ideales para DTOs.",
      "Responde 201 con `Location` al crear, 204 al borrar sin cuerpo y 409 ante un choque de estado.",
      "Nunca expongas ni recibas entidades: un DTO decide qué entra y qué sale, y evita la asignación masiva.",
      "Versiona la API y trata los DTOs de salida como un contrato con tus clientes.",
    ],
  },
  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "spring-validacion-de-entradas",
    title: "Validar lo que entra con Bean Validation",
    summary: "Rechaza datos inválidos con @Valid y anotaciones como @NotBlank, @Email y @Size, antes de que lleguen a tu lógica de negocio.",
    skillId: "spring",
    level: "principiante",
    minutes: 7,
    module: "Tu primera API REST",
    objective: "agregar reglas de validación a un DTO, activarlas con `@Valid` y distinguir una regla de formato de una regla de negocio.",
    blocks: [
      {
        type: "p",
        text: "Una mañana descubres pedidos con el email «hola», clientes de -3 años y nombres vacíos en tu base de datos. Nadie los cargó a propósito: una versión vieja de la app móvil tenía un error y tu API aceptó todo lo que llegó. Toda entrada que viene de afuera es sospechosa hasta que la revisas.",
      },
      {
        type: "term",
        term: "Bean Validation",
        definition: "el estándar de Java para declarar reglas sobre los datos con anotaciones, como `@NotBlank` o `@Email`. Spring Boot lo trae con `spring-boot-starter-validation`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la mesa de entradas de un trámite. Antes de que tu expediente llegue a la oficina que decide, alguien revisa que esté firmado, que tenga el documento y que la fecha sea válida. Si falta algo, te lo devuelven en el momento, sin hacer esperar a nadie más adentro.",
      },
      { type: "h2", text: "Declarar las reglas" },
      {
        type: "code",
        lang: "java",
        code: `public record RegistroRequest(
        @NotBlank @Size(max = 80) String nombre,
        @NotBlank @Email String email,
        @NotNull @Min(18) @Max(120) Integer edad,
        @Valid @NotNull DireccionRequest direccion) {}

@PostMapping("/api/v1/clientes")
ResponseEntity<Void> registrar(@Valid @RequestBody RegistroRequest req) {
    servicio.registrar(req);          // solo llega aquí si todo es válido
    return ResponseEntity.status(HttpStatus.CREATED).build();
}`,
        caption: "Las reglas viven en el DTO; @Valid en el parámetro las activa.",
      },
      {
        type: "p",
        text: "Cada anotación es una regla. `@Valid` en el parámetro del controlador le dice a Spring: «antes de llamar a mi método, revisa estas reglas». Si alguna falla, Spring responde 400 y tu método ni siquiera se ejecuta. El `@Valid` sobre `direccion` hace que también se revisen las reglas del objeto anidado.",
      },
      {
        type: "list",
        items: [
          "`@NotNull`: no puede faltar. `@NotEmpty`: además, no puede ser texto o lista vacía.",
          "`@NotBlank`: un texto con contenido real; rechaza también «   », solo espacios.",
          "`@Size`, `@Min`, `@Max`, `@Positive`, `@Email`, `@Past`, `@Pattern`: tamaño, rango y formato.",
        ],
      },
      {
        type: "check",
        question: "Un cliente envía `\"nombre\": \"   \"` (solo espacios). ¿Qué anotación lo rechaza?",
        options: [
          "`@NotNull`, porque un texto que tiene solo espacios cuenta como nulo.",
          "`@NotBlank`, porque exige al menos un carácter que no sea espacio.",
          "`@Size(max = 80)`, porque los espacios no cuentan como caracteres.",
        ],
        answer: 1,
        explanation: "`@NotNull` solo verifica que el campo exista, y «   » existe. `@Size(max = 80)` mide el largo, y tres espacios cumplen. `@NotBlank` es la única que rechaza textos vacíos o con solo espacios.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner las anotaciones en el DTO pero olvidar `@Valid` en el parámetro del controlador. No sale ningún error: las reglas simplemente no se revisan y todo pasa. Si tus validaciones «no funcionan», busca primero el `@Valid`.",
      },
      { type: "h2", text: "Reglas de formato y reglas de negocio" },
      {
        type: "p",
        text: "Bean Validation sirve para reglas que se pueden revisar mirando solo el dato: que el email tenga forma de email o que la edad esté entre 18 y 120. Las reglas que necesitan consultar algo, como «este email ya está registrado» o «no hay stock», pertenecen al servicio.",
      },
      {
        type: "compare",
        caption: "Dónde va cada regla",
        columns: ["Formato (en el DTO)", "Negocio (en el servicio)"],
        rows: [
          { label: "Ejemplo", values: ["El email tiene un `@` y un dominio", "El email no está registrado ya"] },
          { label: "Qué necesita", values: ["Solo el dato", "Consultar la base u otro sistema"] },
          { label: "Cómo se expresa", values: ["Anotaciones como `@Email`", "Una excepción de dominio, como `EmailYaRegistrado`"] },
          { label: "Respuesta típica", values: ["400 Bad Request", "409 Conflict o 422"] },
        ],
      },
      {
        type: "try",
        prompt: "Clasifica estas reglas de un pedido: (a) la cantidad de cada producto es mayor que cero, (b) el producto existe en el catálogo, (c) la nota para el repartidor tiene como máximo 200 caracteres, (d) el local está abierto a esta hora.",
        answer: "Formato, en el DTO: (a) con `@Positive` y (c) con `@Size(max = 200)`. Negocio, en el servicio: (b) necesita consultar el catálogo y (d) necesita los horarios del local y la hora actual.",
      },
      {
        type: "p",
        text: "También puedes validar datos sueltos, como `@PathVariable @Positive long id`. Y para reglas de formato propias, como un número de documento con dígito verificador, Bean Validation permite crear tu propia anotación con una clase que implementa `ConstraintValidator`.",
      },
      {
        type: "check",
        question: "Tu DTO tiene `@NotNull @Valid DireccionRequest direccion`, y `DireccionRequest` tiene `@NotBlank String calle`. Si llega una dirección con la calle vacía, ¿qué pasa?",
        options: [
          "Se acepta, porque `direccion` no es nula y Spring solo revisa el primer nivel del DTO.",
          "Se rechaza con 400, porque `@Valid` hace revisar también las reglas del objeto anidado.",
          "Se rechaza con 500, porque el objeto anidado está incompleto y Spring no sabe cómo convertirlo.",
        ],
        answer: 1,
        explanation: "Sin `@Valid` en el campo, solo se revisaría que la dirección exista. Con `@Valid`, la validación entra al objeto anidado y encuentra la calle vacía. Es un error del cliente, así que la respuesta es 400, no 500.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora tu API rechaza lo inválido, pero cada error tiene un formato distinto y una excepción inesperada podría mostrar detalles internos. En la próxima lección vas a dar respuestas de error claras y consistentes en toda la API.",
      },
    ],
    keyTakeaways: [
      "Toda entrada externa se valida en el borde de la API, antes de llegar a tu lógica.",
      "Las reglas se declaran con anotaciones en el DTO y se activan con `@Valid` en el parámetro.",
      "Si una regla falla, Spring responde 400 sin ejecutar tu método.",
      "Las reglas de formato van en el DTO; las que consultan datos van en el servicio.",
    ],
    practice: ["spring-validacion-de-dto"],
  },
];

export default lessons;
