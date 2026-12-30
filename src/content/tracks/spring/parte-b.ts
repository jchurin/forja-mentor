import type { Lesson } from "../../types";

/** Spring Boot (formato guiado), lecciones 9–16: errores, otras APIs, configuración y datos. Plan: docs/curriculum/spring.md */
const lessons: Lesson[] = [
  // ───────────────────────── 9 ─────────────────────────
  {
    slug: "spring-errores-con-problemdetail",
    title: "Errores claros y seguros con ProblemDetail",
    summary: "Centraliza el manejo de errores con @RestControllerAdvice, responde siempre con el formato estándar ProblemDetail y no filtres detalles internos.",
    skillId: "spring",
    level: "principiante",
    minutes: 7,
    module: "Tu primera API REST",
    objective: "convertir excepciones de tu app en respuestas HTTP consistentes con `@RestControllerAdvice` y `ProblemDetail`, sin mostrar detalles internos.",
    blocks: [
      {
        type: "p",
        text: "El equipo de la app móvil se queja: cuando un pedido no existe, a veces reciben un 500 con una traza enorme de Java (la lista de métodos por los que pasó el error), y cuando faltan datos reciben un formato distinto en cada endpoint. No saben qué mostrarle al usuario. Además, esa traza le cuenta a cualquiera qué librerías y qué tablas usas.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un objeto que Java lanza cuando algo sale mal, como un pedido que no existe. Corta lo que se estaba haciendo y sube hasta que alguien la atrapa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el mostrador de reclamos de una tienda. Sea cual sea el problema, el cliente recibe la misma planilla: qué pasó, un código y qué puede hacer. Lo que ocurrió en el depósito queda en el registro interno, no en la planilla que se lleva el cliente.",
      },
      { type: "h2", text: "Un solo lugar para todos los errores" },
      {
        type: "term",
        term: "ProblemDetail",
        definition: "la clase de Spring que arma respuestas de error con el formato estándar «problem details» (RFC 9457): campos como `status`, `title` y `detail` en un JSON de tipo `application/problem+json`.",
      },
      {
        type: "code",
        lang: "java",
        code: `@RestControllerAdvice
class ManejadorErrores {
    private static final Logger log = LoggerFactory.getLogger(ManejadorErrores.class);
    @ExceptionHandler(PedidoNoEncontrado.class)
    ProblemDetail noEncontrado(PedidoNoEncontrado ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        pd.setTitle("Pedido no encontrado");
        return pd;
    }
    @ExceptionHandler(Exception.class)
    ProblemDetail inesperado(Exception ex) {
        log.error("Error no controlado", ex);             // el detalle, solo en el log
        return ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);
    }
}`,
      },
      {
        type: "p",
        text: "`@RestControllerAdvice` marca una clase que atiende errores de **todos** los controladores. Cada método con `@ExceptionHandler` dice qué excepción maneja. Así, el servicio solo lanza `PedidoNoEncontrado` y no sabe nada de HTTP: es este manejador el que la traduce a un 404 con un título claro.",
      },
      {
        type: "p",
        text: "El último método es la red de seguridad: atrapa cualquier error que no previste, guarda el detalle completo en el log para que tu equipo lo investigue y al cliente le responde solo «500, error interno», sin trazas.",
      },
      {
        type: "check",
        question: "¿Por qué conviene que `ServicioPedidos` lance `PedidoNoEncontrado` en vez de retornar un `ResponseEntity` con 404?",
        options: [
          "Porque los servicios no pueden importar clases de Spring, y `ResponseEntity` es parte de Spring Web.",
          "Porque así el servicio no depende de HTTP: sirve a un controlador, un proceso o un test, y el manejador arma la respuesta.",
          "Porque las excepciones son más rápidas que los retornos y evitan crear un objeto de respuesta por pedido.",
        ],
        answer: 1,
        explanation: "Separar responsabilidades permite reutilizar el servicio fuera de la web. El servicio expresa qué pasó en términos del negocio y el manejador global lo traduce a HTTP. No tiene que ver con velocidad ni con una prohibición técnica.",
      },
      { type: "h2", text: "Errores de validación con el mismo formato" },
      {
        type: "p",
        text: "Para que los errores que Spring genera solo (el 400 de la validación, un 404 de ruta inexistente, un 405) también usen `ProblemDetail`, activa `spring.mvc.problemdetails.enabled=true`. Si además quieres listar qué campo falló, tu manejador puede extender `ResponseEntityExceptionHandler` y agregar una propiedad `errores` con `pd.setProperty`.",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "type": "about:blank",
  "title": "Bad Request",
  "status": 400,
  "detail": "La solicitud tiene campos inválidos",
  "errores": { "email": "debe ser una dirección de correo válida" }
}`,
        caption: "La app móvil siempre recibe la misma estructura y puede mostrar el campo con problemas.",
      },
      {
        type: "try",
        prompt: "Tu servicio lanza `StockInsuficiente` cuando un producto se agotó. Escribe (en palabras o en código) qué agregarías al manejador y qué código de estado elegirías.",
        answer: "Un método `@ExceptionHandler(StockInsuficiente.class)` que retorne `ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage())` con un título como «Sin stock». 409 encaja porque el pedido es válido pero choca con el estado actual del inventario.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca devuelvas trazas de pila, mensajes de SQL ni nombres de clases internas: le dan pistas a un atacante. Spring Boot no incluye la traza por defecto (`server.error.include-stacktrace=never`); no lo cambies en producción y registra el detalle en el log.",
      },
      {
        type: "check",
        question: "En producción, un cliente recibe un 500. ¿Qué debería contener la respuesta?",
        options: [
          "La traza completa de la excepción, para que el cliente pueda reportar el error con precisión.",
          "Un mensaje genérico con el formato `ProblemDetail`; el detalle queda en el log del servidor.",
          "La consulta SQL que falló, para que el cliente sepa qué dato corregir.",
        ],
        answer: 1,
        explanation: "Un 500 es un problema del servidor que el cliente no puede corregir. Mostrar la traza o el SQL expone detalles internos. Lo correcto es un mensaje genérico para el cliente y el detalle completo, con un identificador, en el log.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya recibe, valida y responde bien. Pero casi ningún backend vive aislado: tu app de delivery tiene que consultar a un proveedor de pagos y a un servicio de mapas. En la próxima lección vas a llamar a otras APIs con `RestClient`.",
      },
    ],
    keyTakeaways: [
      "`@RestControllerAdvice` centraliza la traducción de excepciones a respuestas HTTP.",
      "Los servicios lanzan excepciones del negocio; el manejador decide el código de estado.",
      "`ProblemDetail` da a todos los errores el mismo formato estándar.",
      "Ante errores inesperados, mensaje genérico al cliente y detalle completo solo en el log.",
    ],
  },
  // ───────────────────────── 10 ─────────────────────────
  {
    slug: "spring-consumir-apis-con-restclient",
    title: "Llamar a otras APIs con RestClient",
    summary: "Consume APIs externas con RestClient, configura timeouts para que un proveedor lento no tumbe tu app y maneja sus errores.",
    skillId: "spring",
    level: "intermedio",
    minutes: 7,
    module: "Tu primera API REST",
    objective: "llamar a una API externa con `RestClient`, configurar timeouts y convertir sus errores en excepciones de tu app.",
    blocks: [
      {
        type: "p",
        text: "Para calcular el costo de envío, tu backend le pregunta a un servicio de mapas la distancia entre el local y el cliente. Un viernes, ese servicio empieza a tardar un minuto en responder. Al rato, tu app entera deja de atender pedidos, aunque el resto funciona bien. ¿Cómo un servicio ajeno tumbó el tuyo?",
      },
      {
        type: "term",
        term: "Cliente HTTP",
        definition: "el código que hace pedidos HTTP a otra API, como lo hace un navegador, pero desde tu backend. En Spring, el cliente recomendado para código normal es `RestClient`.",
      },
      {
        type: "term",
        term: "Timeout",
        definition: "el tiempo máximo que aceptas esperar una respuesta. Si se supera, la llamada se corta con un error en lugar de esperar para siempre.",
      },
      { type: "h2", text: "Crear y usar un RestClient" },
      {
        type: "code",
        lang: "java",
        code: `@Bean
RestClient mapasClient(RestClient.Builder builder) {
    var factory = new SimpleClientHttpRequestFactory();
    factory.setConnectTimeout(Duration.ofSeconds(1));   // para conectar
    factory.setReadTimeout(Duration.ofSeconds(2));      // para recibir la respuesta
    return builder.baseUrl("https://mapas.example.com").requestFactory(factory).build();
}

Distancia d = mapasClient.get()
        .uri("/distancia?desde={a}&hasta={b}", origen, destino)
        .retrieve()
        .body(Distancia.class);      // el JSON se convierte en un record Distancia`,
      },
      {
        type: "p",
        text: "Spring Boot te da un `RestClient.Builder` ya configurado. Con él creas un bean con la dirección base del proveedor y los timeouts. Para llamar, encadenas: el método (`get`), la ruta con sus valores (`uri`), `retrieve` para ejecutar y `body` para convertir el JSON en tu record. Los `{a}` y `{b}` se reemplazan de forma segura.",
      },
      {
        type: "check",
        question: "¿Por qué la ruta usa `{a}` y `{b}` en lugar de concatenar `\"/distancia?desde=\" + origen`?",
        options: [
          "Porque Java no permite concatenar textos dentro de `uri`, y el compilador marca un error en esa línea.",
          "Porque así RestClient codifica bien los valores: espacios, acentos o un `&` en la dirección no rompen la URL.",
          "Porque con llaves la llamada se vuelve asíncrona y no bloquea el hilo mientras espera la respuesta.",
        ],
        answer: 1,
        explanation: "Una dirección como «Av. Corrientes 1234 & Callao» rompería la URL si se concatena tal cual. Con plantillas, RestClient codifica cada valor correctamente. No tiene que ver con asincronía.",
      },
      { type: "h2", text: "Por qué los timeouts son obligatorios" },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina una mesa de atención con diez empleados. Cada uno llama por teléfono a un proveedor y queda esperando en línea. Si el proveedor no atiende y nadie cuelga, en pocos minutos los diez están colgados al teléfono y nadie atiende al público. Un timeout es la regla de «si en dos segundos no contestan, corta».",
      },
      {
        type: "p",
        text: "Eso pasó el viernes: cada pedido a tu app quedaba esperando al servicio de mapas, ocupando un hilo y a veces una conexión a la base. Cuando se agotaron, tu app dejó de responder. Con un timeout corto, la llamada falla rápido, tu app responde un error controlado y sigue atendiendo lo demás.",
      },
      {
        type: "diagram",
        caption: "Con timeout, una dependencia lenta produce un error rápido y controlado en lugar de bloquear tu app.",
        layout: "flow",
        nodes: [
          { label: "Tu API", sub: "calcula el envío" },
          { label: "Servicio de mapas", sub: "tarda 60 s" },
          { label: "Timeout a los 2 s", highlight: true },
          { label: "Plan B", sub: "tarifa fija o error 503" },
        ],
      },
      { type: "h2", text: "Cuando el otro responde con error" },
      {
        type: "p",
        text: "Si el proveedor responde 4xx o 5xx, `retrieve` lanza una excepción de Spring. Con `onStatus` puedes convertir un caso concreto en una excepción de tu negocio, que después tu manejador global traduce a HTTP como viste en la lección anterior.",
      },
      {
        type: "code",
        lang: "java",
        code: `Distancia d = mapasClient.get()
        .uri("/distancia?desde={a}&hasta={b}", origen, destino)
        .retrieve()
        .onStatus(s -> s.value() == 404, (req, res) -> {
            throw new DireccionInvalida(destino);   // excepción de tu dominio
        })
        .body(Distancia.class);`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Vas a ver `RestTemplate` en código antiguo: sigue funcionando, pero está en modo mantenimiento y el recomendado es `RestClient`. Spring también permite declarar una interfaz con `@GetExchange` y que Spring genere la implementación; es útil cuando llamas a muchos endpoints del mismo proveedor.",
      },
      {
        type: "try",
        prompt: "El servicio de mapas falla por timeout. ¿Qué le conviene hacer a tu app de delivery: rechazar el pedido, o seguir con un plan B? Piensa uno razonable.",
        answer: "Depende del negocio, pero un plan B razonable es usar una tarifa de envío fija por zona y marcar el pedido para revisión, o mostrar «no pudimos calcular el envío, intenta en un minuto» con un 503. Lo importante es decidirlo a propósito, no dejar que el error se propague como un 500 genérico.",
      },
      {
        type: "check",
        question: "Tu `RestClient` no tiene timeouts y el proveedor de pagos deja de responder. ¿Qué es lo más probable que pase?",
        options: [
          "Spring corta la llamada automáticamente a los pocos segundos y le responde un error claro al cliente.",
          "Los pedidos se acumulan esperando, se agotan los hilos o conexiones y tu app deja de responder también.",
          "Solo falla el pago; el resto de la app sigue igual de rápido, porque cada pedido usa su propio hilo aparte.",
        ],
        answer: 1,
        explanation: "Sin un timeout configurado, la espera puede ser muy larga o indefinida según el cliente subyacente. Cada pedido retenido ocupa recursos, y cuando se agotan, tu app entera cae. Por eso el timeout se configura siempre, a propósito.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Escribiste la dirección del proveedor directamente en el código. En producción será otra, y la clave de acceso no puede estar en el repositorio. En la próxima lección vas a sacar esos valores a la configuración.",
      },
    ],
    keyTakeaways: [
      "`RestClient` es el cliente HTTP recomendado para llamar a otras APIs desde Spring.",
      "Usa plantillas como `{id}` en la URI para que los valores se codifiquen bien.",
      "Configura siempre timeouts: una dependencia lenta sin límite puede tumbar tu app.",
      "Convierte los errores del proveedor en excepciones de tu dominio con `onStatus`.",
    ],
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    slug: "spring-configuracion-y-propiedades",
    title: "Configuración: application.yml y propiedades tipadas",
    summary: "Saca la configuración del código con application.yml, entiende qué fuente gana y agrupa valores en records @ConfigurationProperties validados.",
    skillId: "spring",
    level: "intermedio",
    minutes: 8,
    module: "Configuración",
    objective: "mover valores del código a `application.yml`, sobrescribirlos con variables de entorno y leerlos con un record `@ConfigurationProperties` validado.",
    blocks: [
      {
        type: "p",
        text: "Tu app usa la dirección del servicio de mapas de pruebas, pero en producción es otra. La URL de la base de datos también cambia, igual que el puerto. Si cada valor está escrito en el código, para cambiar de entorno hay que recompilar, y tarde o temprano alguien sube a producción la configuración de pruebas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un electrodoméstico con perillas. El mismo horno funciona en cualquier cocina; lo que cambia es dónde pones la perilla. La configuración externa son esas perillas: el mismo programa compilado corre en tu compu, en pruebas y en producción, y solo cambian los valores.",
      },
      {
        type: "term",
        term: "Propiedad",
        definition: "un par nombre-valor de configuración, como `server.port=8080`. Los nombres usan puntos para agruparse: `app.mapas.url` es la URL dentro del grupo `app.mapas`.",
      },
      { type: "h2", text: "El archivo application.yml" },
      {
        type: "code",
        lang: "yaml",
        code: `spring:
  application:
    name: delivery-api
server:
  port: 8080
app:
  mapas:
    url: https://sandbox.mapas.example.com
    timeout: 2s
    reintentos: 3`,
        caption: "src/main/resources/application.yml: la sangría marca los grupos.",
      },
      {
        type: "p",
        text: "Spring Boot lee `application.yml` (o `application.properties`, que es lo mismo en otro formato) al arrancar. Las claves bajo `spring` y `server` son de Spring; las de `app` son tuyas, y puedes inventar las que necesites. Un valor como `2s` se puede leer directamente como una duración.",
      },
      { type: "h2", text: "Quién gana cuando hay varias fuentes" },
      {
        type: "p",
        text: "Spring Boot junta propiedades de muchas fuentes. Si la misma clave aparece en dos, gana la de mayor prioridad. De menor a mayor, las más usadas son: el `application.yml` de adentro del JAR, archivos de configuración externos, las **variables de entorno** y los argumentos de línea de comandos.",
      },
      {
        type: "diagram",
        caption: "De abajo hacia arriba, cada fuente pisa a la anterior. Las variables de entorno sobrescriben el archivo empaquetado.",
        layout: "flow",
        nodes: [
          { label: "application.yml", sub: "dentro del JAR" },
          { label: "Archivo externo", sub: "config/ junto al JAR" },
          { label: "Variables de entorno", sub: "APP_MAPAS_URL", highlight: true },
          { label: "Argumentos", sub: "--server.port=9090" },
        ],
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor que el sistema operativo o la plataforma (Docker, Kubernetes, tu proveedor de nube) le da al programa al arrancarlo, fuera del código.",
      },
      {
        type: "p",
        text: "Para pasar `app.mapas.url` como variable de entorno, se escribe en mayúsculas y con guiones bajos: `APP_MAPAS_URL`. Spring hace la traducción solo. Así, la misma app empaquetada recibe la URL de producción desde la plataforma, sin tocar el archivo.",
      },
      {
        type: "check",
        question: "El `application.yml` dice `server.port: 8080`, pero la plataforma define `SERVER_PORT=9000`. ¿En qué puerto arranca la app?",
        options: [
          "8080, porque el archivo es la configuración oficial y pisa lo que venga del entorno.",
          "9000, porque las variables de entorno tienen más prioridad que el archivo empaquetado.",
          "No arranca, porque hay dos valores distintos para el mismo puerto y Spring no sabe cuál usar.",
        ],
        answer: 1,
        explanation: "Las variables de entorno sobrescriben a `application.yml`. Es justamente lo que permite usar la misma app en entornos distintos. Tener la clave en dos fuentes no es un error: hay un orden de prioridad.",
      },
      { type: "h2", text: "Leer la configuración con un record" },
      {
        type: "code",
        lang: "java",
        code: `@ConfigurationProperties(prefix = "app.mapas")
@Validated
public record MapasProperties(
        @NotNull URI url,
        @NotNull Duration timeout,
        @Min(0) @Max(10) int reintentos) {}

@SpringBootApplication
@ConfigurationPropertiesScan        // registra los records anotados
public class DeliveryApplication { /* ... */ }`,
      },
      {
        type: "p",
        text: "`@ConfigurationProperties` llena el record con todo lo que está bajo `app.mapas`, convirtiendo cada valor a su tipo: `URI`, `Duration`, `int`. Después cualquier bean lo pide por constructor, como cualquier dependencia. Con `@Validated`, si falta la URL o los reintentos son 50, la app **no arranca** y te dice por qué.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Existe `@Value(\"\${app.mapas.url}\")` para leer una propiedad suelta, y lo verás seguido. Para grupos de valores, el record es mejor: tiene tipos, validación y un solo lugar donde ver todo lo configurable.",
      },
      {
        type: "try",
        prompt: "Tu app necesita configurar el proveedor de pagos: URL, clave de API y si usa modo de prueba. Propón las claves en `application.yml` y el record correspondiente.",
        answer: "Claves bajo `app.pagos`: `url`, `api-key` y `modo-prueba`. Record: `@ConfigurationProperties(prefix = \"app.pagos\") @Validated record PagosProperties(@NotNull URI url, @NotBlank String apiKey, boolean modoPrueba)`. La clave de API no se escribe en el archivo: llega por variable de entorno, como verás en la próxima lección.",
      },
      {
        type: "check",
        question: "Olvidaste definir `app.mapas.url` en producción. ¿Qué es mejor que pase?",
        options: [
          "Que la app arranque y falle recién cuando alguien pida un envío, así el resto sigue funcionando.",
          "Que la app no arranque y el despliegue falle con un mensaje que nombre la propiedad faltante.",
          "Que la app use una URL de prueba por defecto sin avisar.",
        ],
        answer: 1,
        explanation: "Fallar al arrancar es mucho mejor: el despliegue se detiene antes de recibir tráfico y el mensaje dice qué falta. Eso logra `@Validated` en el record. Usar en silencio una URL de prueba en producción es el peor escenario.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes sobrescribir valores con variables de entorno. En la próxima lección vas a organizar la configuración por entorno con perfiles y a manejar contraseñas y claves sin que terminen en el repositorio.",
      },
    ],
    keyTakeaways: [
      "La configuración vive fuera del código, en `application.yml` y otras fuentes.",
      "Las variables de entorno sobrescriben al archivo; `APP_MAPAS_URL` corresponde a `app.mapas.url`.",
      "Agrupa valores en un record `@ConfigurationProperties` con tipos reales.",
      "Con `@Validated`, una configuración inválida impide arrancar y dice qué falta.",
    ],
  },
  // ───────────────────────── 12 ─────────────────────────
  {
    slug: "spring-perfiles-y-secretos",
    title: "Perfiles por entorno y secretos fuera del código",
    summary: "Separa la configuración de desarrollo y producción con perfiles, usa archivos multidocumento y maneja contraseñas sin versionarlas.",
    skillId: "spring",
    level: "intermedio",
    minutes: 7,
    module: "Configuración",
    objective: "activar un perfil por entorno, escribir un `application.yml` con secciones por perfil y llevar los secretos a variables de entorno.",
    blocks: [
      {
        type: "p",
        text: "En tu compu quieres ver cada consulta SQL en la consola y usar una base local. En producción, logs más discretos y la base real. Y la contraseña de esa base... alguien la escribió en `application.yml` y la subió al repositorio. Ahora la conoce cualquiera que tenga acceso al código, incluso ex empleados.",
      },
      {
        type: "term",
        term: "Perfil",
        definition: "un nombre (como `dev` o `prod`) que agrupa configuración para un entorno. Activas uno o más al arrancar y Spring aplica su configuración encima de la común.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un perfil es como los modos de una cámara de fotos. La cámara es la misma, pero el modo «noche» cambia varios ajustes a la vez. Activas el perfil `prod` y cambian juntos la base, los logs y lo que haga falta.",
      },
      { type: "h2", text: "Un archivo, varias secciones" },
      {
        type: "code",
        lang: "yaml",
        code: `spring:
  application:
    name: delivery-api
---
spring.config.activate.on-profile: dev
spring:
  jpa:
    show-sql: true
---
spring.config.activate.on-profile: prod
spring:
  datasource:
    url: \${DB_URL}
    password: \${DB_PASSWORD}`,
        caption: "Las líneas --- separan documentos. Cada uno se aplica solo con su perfil.",
      },
      {
        type: "p",
        text: "La primera sección vale siempre. Las demás se aplican solo si su perfil está activo, y pisan los valores comunes. `\${DB_PASSWORD}` es un **placeholder**: un hueco que Spring llena al arrancar con la variable de entorno del mismo nombre. El archivo dice «aquí va la contraseña», pero no la contiene.",
      },
      {
        type: "p",
        text: "Para activar un perfil, define la variable de entorno `SPRING_PROFILES_ACTIVE=prod` en la plataforma, o pasa `--spring.profiles.active=dev` al arrancar. También puedes separar los perfiles en archivos como `application-prod.yml`; el efecto es el mismo.",
      },
      {
        type: "check",
        question: "Arrancas la app con `SPRING_PROFILES_ACTIVE=prod`. ¿Qué secciones del archivo de arriba se aplican?",
        options: [
          "Solo la sección de `prod`.",
          "La sección común y la de `prod`; la de `dev` se ignora.",
          "Todas, en orden, porque están en el mismo archivo y la última gana.",
        ],
        answer: 1,
        explanation: "La sección sin perfil siempre se aplica, y la de `prod` se suma encima. La de `dev` solo se aplicaría si ese perfil estuviera activo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En tutoriales viejos verás `spring.profiles: prod` dentro de una sección. Ya no es válido: desde hace años la clave correcta es `spring.config.activate.on-profile`. Con la clave vieja, la sección se ignora en silencio o falla al arrancar.",
      },
      { type: "h2", text: "Secretos: nunca en el repositorio" },
      {
        type: "term",
        term: "Secreto",
        definition: "un dato que da acceso a algo: contraseñas, claves de API, tokens. Si se filtra, alguien puede entrar a tus sistemas como si fuera tu app.",
      },
      {
        type: "list",
        items: [
          "En el archivo solo van placeholders como `\${DB_PASSWORD}`, nunca el valor.",
          "La plataforma de despliegue (Docker, Kubernetes, tu nube) entrega el valor como variable de entorno.",
          "Para más control, usa un gestor de secretos (Vault, AWS Secrets Manager, Azure Key Vault) que se integra con `spring.config.import`.",
          "Si un secreto llegó al repositorio, cámbialo: borrar el archivo no lo borra del historial.",
        ],
      },
      {
        type: "compare",
        caption: "Qué va en cada lugar",
        columns: ["application.yml (en el repo)", "Variables de entorno o gestor de secretos"],
        rows: [
          { label: "Ejemplos", values: ["Nombre de la app, timeouts, niveles de log", "Contraseñas, claves de API, URLs con credenciales"] },
          { label: "Quién lo ve", values: ["Todo el equipo", "Solo la plataforma y quien la administra"] },
          { label: "Si cambia", values: ["Nuevo commit", "Se actualiza en la plataforma, sin tocar código"] },
        ],
      },
      {
        type: "try",
        prompt: "En un `application.yml` encuentras `api-key: sk_live_9f8e...` para el proveedor de pagos, ya subido al repositorio hace un mes. Enumera los pasos para arreglarlo.",
        answer: "1) Generar una clave nueva en el proveedor y revocar la vieja, porque ya hay que darla por filtrada. 2) Reemplazar el valor en el archivo por `\${PAGOS_API_KEY}`. 3) Cargar la clave nueva en la plataforma como variable de entorno o en el gestor de secretos. 4) Revisar los registros del proveedor por usos sospechosos.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Usa los perfiles para cambiar **valores**, no comportamiento. Si en `dev` el código hace cosas muy distintas que en `prod`, lo que pruebas deja de parecerse a lo que corre en producción.",
      },
      {
        type: "check",
        question: "Un compañero propone guardar la contraseña de producción en `application-prod.yml` «porque ese archivo solo se usa en producción». ¿Qué le respondes?",
        options: [
          "Que está bien, porque Spring solo lo lee con el perfil `prod` y nadie más puede abrir ese archivo.",
          "Que no: el archivo igual queda en el repositorio y en el JAR, y cualquiera con acceso al código ve la clave.",
          "Que está bien si el archivo tiene un nombre difícil de adivinar y lo excluyes de los logs de arranque.",
        ],
        answer: 1,
        explanation: "El perfil decide cuándo se *aplica* el archivo, no quién puede *leerlo*. Si está versionado o empaquetado, el secreto está expuesto. Los secretos llegan por variables de entorno o un gestor de secretos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya sabe a qué base conectarse según el entorno. Ahora vas a guardar y leer datos de verdad: en la próxima lección vas a convertir tus clases Java en tablas con JPA.",
      },
    ],
    keyTakeaways: [
      "Un perfil agrupa configuración por entorno; se activa con `SPRING_PROFILES_ACTIVE`.",
      "En un archivo multidocumento, cada sección se aplica con `spring.config.activate.on-profile`.",
      "Los secretos nunca van en el repositorio: usa placeholders y variables de entorno o un gestor de secretos.",
      "Si un secreto se filtró, cámbialo; borrarlo del archivo no alcanza.",
    ],
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    slug: "spring-jpa-entidades",
    title: "Guardar datos con JPA: tus clases como tablas",
    summary: "Qué es un ORM, cómo se mapea una clase a una tabla con @Entity y las decisiones que evitan problemas: relaciones LAZY, enums como texto y @Version.",
    skillId: "spring",
    level: "intermedio",
    minutes: 8,
    module: "Datos con JPA",
    objective: "escribir una entidad JPA con id, relación y enum bien mapeados, y explicar por qué una relación debe cargarse de forma perezosa.",
    blocks: [
      {
        type: "p",
        text: "Tus pedidos viven en memoria y se pierden cada vez que reinicias la app. Necesitas guardarlos en una base de datos relacional, como PostgreSQL. Escribir a mano cada `INSERT` y convertir cada fila en objeto es repetitivo y fácil de hacer mal. Para eso existe una herramienta que hace la traducción por ti.",
      },
      {
        type: "term",
        term: "ORM",
        definition: "una herramienta que traduce entre objetos de tu programa y filas de tablas (mapeo objeto-relacional). Guardas un objeto y genera el SQL; consultas y te devuelve objetos.",
      },
      {
        type: "term",
        term: "JPA",
        definition: "el estándar de Java para ORM (Jakarta Persistence). Define anotaciones como `@Entity`. **Hibernate** es la implementación que usa Spring Boot por defecto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un ORM es como un traductor en una reunión: tú hablas en objetos y la base de datos en tablas. Es cómodo, pero un traductor puede hacer más pedidos de los que imaginas si no sabes cómo trabaja. Por eso, más adelante, vas a aprender a vigilar qué SQL se genera.",
      },
      { type: "h2", text: "Una entidad" },
      {
        type: "code",
        lang: "java",
        code: `@Entity
@Table(name = "pedidos")
public class Pedido {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Cliente cliente;

    @Enumerated(EnumType.STRING)
    private EstadoPedido estado = EstadoPedido.PENDIENTE;

    @Version private long version;
    protected Pedido() {}            // JPA lo necesita
}`,
        caption: "Necesitas el starter spring-boot-starter-data-jpa y el driver de tu base.",
      },
      {
        type: "p",
        text: "`@Entity` dice que esta clase se guarda en una tabla. `@Id` marca la clave primaria, y `@GeneratedValue` deja que la base asigne el número. `@ManyToOne` expresa «muchos pedidos pertenecen a un cliente»: en la tabla es una columna `cliente_id`, y en Java es un objeto `Cliente`.",
      },
      {
        type: "term",
        term: "Entidad",
        definition: "una clase marcada con `@Entity` cuyas instancias corresponden a filas de una tabla. A diferencia de un DTO, representa cómo guardas los datos, no lo que muestra tu API.",
      },
      {
        type: "check",
        question: "¿Por qué las entidades JPA no se escriben como records, si los records son tan cómodos?",
        options: [
          "Porque los records no pueden tener anotaciones como `@Entity` o `@Id` sobre sus componentes.",
          "Porque JPA necesita un constructor sin argumentos y poder modificar los campos, y los records son inmutables.",
          "Porque los records son más lentos para guardar en una base, ya que se copian enteros en cada cambio.",
        ],
        answer: 1,
        explanation: "Hibernate crea el objeto vacío y luego llena sus campos, y detecta cambios modificándolos. Los records no permiten eso. Por eso los records se usan para DTOs y las entidades son clases comunes.",
      },
      { type: "h2", text: "Tres decisiones que evitan dolores de cabeza" },
      {
        type: "list",
        items: [
          "**Relaciones `LAZY`**: el cliente se carga recién cuando lo usas. `@ManyToOne` por defecto es `EAGER` (lo trae siempre) y eso multiplica las consultas.",
          "**Enums como texto** (`EnumType.STRING`): se guarda «PENDIENTE». Con el modo por defecto se guarda la posición (0, 1, 2) y reordenar el enum corrompe los datos.",
          "**`@Version`**: si dos personas modifican el mismo pedido a la vez, la segunda recibe un error en lugar de pisar en silencio el cambio de la primera.",
        ],
      },
      {
        type: "try",
        prompt: "Tu enum es `PENDIENTE, ENTREGADO` y se guarda por posición. Alguien agrega `EN_CAMINO` en el medio: `PENDIENTE, EN_CAMINO, ENTREGADO`. ¿Qué pasa con los pedidos que ya estaban guardados como entregados?",
        answer: "Estaban guardados como 1 (la posición de `ENTREGADO`). Ahora la posición 1 es `EN_CAMINO`, así que todos los pedidos entregados aparecen de golpe «en camino». Con `EnumType.STRING` se guarda el nombre y agregar valores no rompe nada.",
      },
      {
        type: "diagram",
        caption: "Una relación LAZY no trae al cliente hasta que el código lo necesita.",
        layout: "flow",
        nodes: [
          { label: "Cargas un Pedido", sub: "SELECT de pedidos" },
          { label: "Cliente LAZY", sub: "todavía sin cargar" },
          { label: "Llamas getCliente().nombre()", highlight: true },
          { label: "Ahora sí", sub: "SELECT del cliente" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar entidades como respuesta de la API. Al convertirse a JSON, se leen todas las relaciones LAZY, lo que dispara consultas ocultas y puede exponer campos internos. Convierte siempre la entidad a un DTO en el servicio.",
      },
      {
        type: "check",
        question: "Dos operadores editan la nota del mismo pedido a la vez. La entidad tiene `@Version`. ¿Qué pasa al guardar el segundo?",
        options: [
          "Se guarda el segundo cambio y el primero se pierde sin aviso, porque gana el último que guarda.",
          "El segundo guardado falla con un error de bloqueo optimista, porque el pedido cambió desde que lo leyó.",
          "La base mezcla las dos notas automáticamente y guarda un texto con ambos cambios juntos.",
        ],
        answer: 1,
        explanation: "Con `@Version`, Hibernate incluye el número de versión al actualizar. Si otro cambió el registro antes, la versión no coincide y la operación falla. Tu app puede avisar «el pedido cambió, recarga» en lugar de perder datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes la entidad. Para guardarla y consultarla no vas a escribir SQL a mano: Spring Data genera los repositorios por ti. Eso es lo que verás en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un ORM traduce entre objetos y tablas; en Spring Boot es JPA con Hibernate.",
      "`@Entity` mapea una clase a una tabla y `@Id` marca la clave primaria.",
      "Usa relaciones `LAZY`, enums con `EnumType.STRING` y `@Version` contra escrituras concurrentes.",
      "Las entidades no salen por la API: conviértelas a DTOs.",
    ],
  },
  // ───────────────────────── 14 ─────────────────────────
  {
    slug: "spring-repositorios-y-consultas",
    title: "Repositorios de Spring Data: consultas sin SQL repetitivo",
    summary: "Usa JpaRepository para guardar y buscar, escribe consultas derivadas del nombre del método, consultas con @Query y paginación con Pageable.",
    skillId: "spring",
    level: "intermedio",
    minutes: 8,
    module: "Datos con JPA",
    objective: "declarar un repositorio, escribir consultas derivadas y con `@Query`, y paginar resultados de forma segura.",
    blocks: [
      {
        type: "p",
        text: "Necesitas guardar pedidos, buscarlos por id, listar los pendientes de un cliente y mostrar el historial de a 20 por página. Cada una de esas operaciones, escrita a mano con SQL, son varias líneas casi iguales. Spring Data te deja declarar solo *qué* quieres, y él escribe el resto.",
      },
      {
        type: "term",
        term: "Repositorio",
        definition: "un objeto cuyo único trabajo es guardar y buscar entidades. En Spring Data lo declaras como una interfaz y Spring genera la implementación al arrancar.",
      },
      { type: "h2", text: "Un repositorio en tres líneas" },
      {
        type: "code",
        lang: "java",
        code: `public interface PedidoRepository extends JpaRepository<Pedido, Long> {

    List<Pedido> findByClienteIdAndEstado(Long clienteId, EstadoPedido estado);

    Optional<Pedido> findByIdAndClienteId(Long id, Long clienteId);

    Page<Pedido> findByEstado(EstadoPedido estado, Pageable pageable);
}`,
        caption: "Sin implementación: Spring la genera a partir de los nombres.",
      },
      {
        type: "p",
        text: "`JpaRepository<Pedido, Long>` ya trae `save`, `findById`, `findAll`, `deleteById` y más: `Pedido` es la entidad y `Long` el tipo de su id. Los métodos que agregas son **consultas derivadas**: Spring lee el nombre, `findBy` + `ClienteId` + `And` + `Estado`, y arma la consulta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como pedir en una cafetería con un código: «grande, con leche de almendras, sin azúcar». No le explicas al barista cómo preparar el café; el nombre del pedido ya lo dice todo. El límite: si el pedido es muy raro, conviene escribirlo con detalle, y eso es `@Query`.",
      },
      {
        type: "check",
        question: "¿Qué consulta genera Spring Data para `findByEstadoAndTotalCentavosGreaterThan(EstadoPedido e, long minimo)`?",
        options: [
          "Pedidos cuyo estado es `e` o cuyo total es mayor que `minimo`.",
          "Pedidos cuyo estado es `e` y cuyo total es mayor que `minimo`.",
          "No compila: los nombres de métodos no pueden tener condiciones.",
        ],
        answer: 1,
        explanation: "`And` combina condiciones con «y», y `GreaterThan` significa «mayor que». Para «o», el nombre usaría `Or`. Si el nombre no corresponde a un campo real, la app falla al arrancar, lo que te avisa temprano.",
      },
      { type: "h2", text: "Consultas más complejas con @Query" },
      {
        type: "code",
        lang: "java",
        code: `@Query("""
       select new com.delivery.ResumenCliente(p.cliente.id, count(p), sum(p.totalCentavos))
       from Pedido p
       where p.estado = :estado
       group by p.cliente.id
       """)
List<ResumenCliente> resumenPorCliente(@Param("estado") EstadoPedido estado);`,
      },
      {
        type: "p",
        text: "Cuando el nombre se vuelve kilométrico, escribe la consulta con `@Query`. El lenguaje es **JPQL**: se parece a SQL, pero habla de entidades y campos de Java (`Pedido`, `p.cliente.id`), no de tablas y columnas. Con `select new` el resultado va directo a un record, sin cargar entidades completas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los parámetros como `:estado` se envían separados de la consulta, y eso te protege de la inyección SQL. Nunca armes una consulta concatenando texto que llega del usuario, ni siquiera en consultas nativas con `nativeQuery = true`.",
      },
      { type: "h2", text: "Paginación" },
      {
        type: "p",
        text: "Devolver «todos los pedidos» funciona con 50 y explota con 5 millones. Un parámetro `Pageable` hace que la consulta traiga solo una página. En el controlador, Spring lo arma solo a partir de la URL: `?page=0&size=20&sort=creadoEn,desc`.",
      },
      {
        type: "code",
        lang: "java",
        code: `@GetMapping
PagedModel<PedidoResponse> listar(@RequestParam EstadoPedido estado,
                                  @PageableDefault(size = 20) Pageable pageable) {
    Page<PedidoResponse> pagina = servicio.listar(estado, pageable);
    return new PagedModel<>(pagina);     // JSON estable: contenido + datos de la página
}`,
      },
      {
        type: "p",
        text: "`PagedModel` envuelve la página con un formato de JSON estable: la lista y un bloque con número de página, tamaño y total. Es preferible a devolver el `Page` directamente, cuyo formato interno puede cambiar entre versiones.",
      },
      {
        type: "try",
        prompt: "La app muestra el historial de un cliente, el más reciente primero, de a 10. Escribe el método del repositorio y la URL que mandaría la app para la tercera página.",
        answer: "Repositorio: `Page<Pedido> findByClienteId(Long clienteId, Pageable pageable);`. URL: `GET /api/v1/clientes/7/pedidos?page=2&size=10&sort=creadoEn,desc`. Las páginas empiezan en 0, así que la tercera es `page=2`.",
      },
      {
        type: "check",
        question: "Un cliente pide `GET /api/v1/pedidos/58`. ¿Qué método del repositorio protege mejor contra que vea pedidos ajenos?",
        options: [
          "`findById(58)`, y confiar en que la app del cliente solo muestra los enlaces a sus propios pedidos.",
          "`findByIdAndClienteId(58, idDelClienteAutenticado)`, que solo encuentra el pedido si es suyo.",
          "`findAll()` y filtrar en el controlador.",
        ],
        answer: 1,
        explanation: "La app puede ser modificada por cualquiera y mandar cualquier id. Incluir al dueño en la consulta hace que un pedido ajeno simplemente no se encuentre (404). `findAll` además cargaría toda la tabla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Spring Data necesita que las tablas existan con la forma correcta. ¿Quién las crea y cómo cambian cuando agregas un campo? En la próxima lección vas a gestionar el esquema con migraciones.",
      },
    ],
    keyTakeaways: [
      "Un repositorio de Spring Data es una interfaz; Spring genera la implementación al arrancar.",
      "`JpaRepository` trae las operaciones básicas; los nombres como `findByEstado` generan consultas.",
      "Usa `@Query` con JPQL y parámetros para consultas complejas; nunca concatenes texto del usuario.",
      "Pagina siempre las listas con `Pageable` y devuelve un formato estable como `PagedModel`.",
    ],
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    slug: "spring-migraciones-con-flyway",
    title: "Migraciones con Flyway: cambiar la base sin miedo",
    summary: "Por qué no dejar que Hibernate cree las tablas, cómo versionar el esquema con scripts de Flyway y cómo hacer cambios compatibles hacia atrás.",
    skillId: "spring",
    level: "intermedio",
    minutes: 7,
    module: "Datos con JPA",
    objective: "crear y versionar el esquema de la base con scripts de Flyway y planificar un cambio de columna sin romper la versión que está en producción.",
    blocks: [
      {
        type: "p",
        text: "Agregaste un campo `propina` a `Pedido`. En tu compu, Hibernate creó la columna solo. En producción nadie la creó y la app falla. Peor: otro compañero renombró una columna con la misma opción automática y Hibernate creó una nueva vacía, dejando los datos viejos huérfanos.",
      },
      {
        type: "term",
        term: "Esquema",
        definition: "la estructura de la base de datos: qué tablas hay, qué columnas tiene cada una, de qué tipo y qué restricciones las protegen.",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un script SQL numerado que lleva el esquema de una versión a la siguiente, como «V3: agregar la columna propina». Se aplica una sola vez y queda registrada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las migraciones son como el historial de remodelaciones de una casa: «2025: se agregó un baño; 2026: se amplió la cocina». Cualquiera puede construir una copia exacta siguiendo la lista en orden, y nadie tira una pared sin dejarlo anotado.",
      },
      { type: "h2", text: "Flyway en Spring Boot" },
      {
        type: "code",
        lang: "sql",
        code: `-- src/main/resources/db/migration/V1__crear_pedidos.sql
create table pedidos (
    id          bigint generated always as identity primary key,
    cliente_id  bigint not null references clientes(id),
    estado      varchar(20) not null,
    version     bigint not null default 0
);

-- src/main/resources/db/migration/V2__agregar_propina.sql
alter table pedidos add column propina_centavos bigint not null default 0;`,
      },
      {
        type: "p",
        text: "Con el starter `spring-boot-starter-flyway` (en Spring Boot 4 ya no alcanza con agregar `flyway-core`), al arrancar la app Flyway mira la carpeta `db/migration`, compara con una tabla donde registra lo aplicado y ejecuta solo los scripts nuevos, en orden de versión. El nombre importa: `V`, número, dos guiones bajos y una descripción.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `spring:
  jpa:
    hibernate:
      ddl-auto: validate    # Hibernate revisa, no modifica`,
        caption: "Flyway crea el esquema; Hibernate solo verifica que coincida con tus entidades.",
      },
      {
        type: "p",
        text: "Con `ddl-auto: validate`, si una entidad tiene un campo sin columna, la app no arranca y te dice cuál falta. Las opciones `update` y `create` están bien para un prototipo de una tarde, nunca para una base con datos reales.",
      },
      {
        type: "check",
        question: "Ya se aplicó `V2__agregar_propina.sql` en producción y descubres un error en ese script. ¿Qué haces?",
        options: [
          "Editas `V2` y vuelves a desplegar.",
          "Escribes un `V3` que corrige el problema; los scripts aplicados no se tocan.",
          "Borras la tabla de historial de Flyway para que vuelva a ejecutar todo.",
        ],
        answer: 1,
        explanation: "Flyway guarda una suma de control de cada script aplicado. Si editas `V2`, la próxima vez detecta el cambio y se niega a arrancar. Las correcciones siempre van en una migración nueva. Borrar el historial podría re-ejecutar todo sobre datos reales.",
      },
      { type: "h2", text: "Cambios que no rompen producción" },
      {
        type: "p",
        text: "Durante un despliegue, por unos minutos conviven la versión vieja y la nueva de tu app contra la misma base. Si la migración renombra una columna de golpe, la versión vieja empieza a fallar. Por eso los cambios delicados se hacen en pasos.",
      },
      {
        type: "diagram",
        caption: "Renombrar una columna sin cortar el servicio: cada paso es compatible con la versión anterior de la app.",
        layout: "flow",
        nodes: [
          { label: "1. Agregar columna nueva", sub: "la vieja sigue" },
          { label: "2. App escribe en ambas", sub: "y copia los datos" },
          { label: "3. App lee la nueva", highlight: true },
          { label: "4. Borrar la vieja", sub: "en un despliegue posterior" },
        ],
      },
      {
        type: "try",
        prompt: "Necesitas que la columna `telefono` pase a ser obligatoria (`not null`), pero hay clientes viejos sin teléfono. ¿En qué orden harías los cambios?",
        answer: "Primero, una versión de la app que exija teléfono a los clientes nuevos. Luego, una migración que complete los vacíos con un valor acordado o que resuelva esos registros. Recién al final, otra migración que agregue `not null`. Si la agregas primero, falla porque hay filas que no la cumplen.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Prueba las migraciones contra el mismo motor que usas en producción. En la lección de testing vas a usar Testcontainers para que los tests corran tus scripts de Flyway sobre un PostgreSQL real.",
      },
      {
        type: "check",
        question: "¿Por qué `ddl-auto: update` es peligroso en producción?",
        options: [
          "Porque es más lento que Flyway al arrancar y, con muchas tablas, la app tarda minutos en levantar.",
          "Porque cambia el esquema sin historial ni revisión y no sabe renombrar: puede dejar datos huérfanos o entornos distintos.",
          "Porque borra todas las tablas cada vez que arranca y las vuelve a crear vacías a partir de las entidades.",
        ],
        answer: 1,
        explanation: "`update` intenta adivinar los cambios: agrega cosas, pero no renombra ni migra datos, y nadie revisa lo que hace. Cada entorno puede terminar distinto. No borra todo al arrancar; eso hace `create`, que es todavía peor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya guardas y consultas datos sobre un esquema versionado. Pero ¿qué pasa si confirmar un pedido requiere varias escrituras y una falla a la mitad? En la próxima lección vas a agruparlas en transacciones.",
      },
    ],
    keyTakeaways: [
      "El esquema se versiona con migraciones: scripts SQL numerados que se aplican una sola vez.",
      "En Spring Boot 4 agrega `spring-boot-starter-flyway`; los scripts van en `db/migration`.",
      "Usa `ddl-auto: validate`; nunca `update` ni `create` con datos reales.",
      "Nunca edites una migración aplicada y haz los cambios delicados en pasos compatibles.",
    ],
  },
  // ───────────────────────── 16 ─────────────────────────
  {
    slug: "spring-transacciones",
    title: "Transacciones: todo o nada con @Transactional",
    summary: "Agrupa operaciones con @Transactional, entiende el dirty checking, la trampa del rollback con excepciones verificadas y por qué mantenerlas cortas.",
    skillId: "spring",
    level: "intermedio",
    minutes: 8,
    module: "Datos con JPA",
    objective: "delimitar un caso de uso con `@Transactional` y predecir si una excepción provoca rollback o commit.",
    blocks: [
      {
        type: "p",
        text: "Confirmar un pedido implica dos cosas: descontar el stock y cambiar el estado del pedido. Un día se descuenta el stock y, justo después, falla la actualización del pedido. Resultado: el producto figura como vendido, pero el pedido sigue pendiente. Tus datos quedaron a medias.",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de operaciones sobre la base de datos que se aplican todas juntas o ninguna. Si algo falla en el medio, se deshace lo hecho hasta ese momento.",
      },
      {
        type: "term",
        term: "Commit y rollback",
        definition: "commit es confirmar la transacción: los cambios quedan guardados. Rollback es cancelarla: la base vuelve a como estaba antes de empezar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una transferencia bancaria es el ejemplo clásico. Sacar dinero de una cuenta y ponerlo en otra son dos pasos, pero nadie aceptaría que se haga solo el primero. O pasan los dos, o el banco deshace todo como si no hubieras intentado nada.",
      },
      { type: "h2", text: "@Transactional en el servicio" },
      {
        type: "code",
        lang: "java",
        code: `@Service
public class ServicioPedidos {
    private final PedidoRepository pedidos;
    private final InventarioService inventario;
    ServicioPedidos(PedidoRepository pedidos, InventarioService inventario) {
        this.pedidos = pedidos;
        this.inventario = inventario;
    }
    @Transactional
    public void confirmar(long id) {
        Pedido p = pedidos.findById(id).orElseThrow(() -> new PedidoNoEncontrado(id));
        inventario.descontar(p.lineas());     // si lanza, se deshace todo
        p.confirmar();                        // sin save(): se guarda al hacer commit
    }
}`,
      },
      {
        type: "p",
        text: "`@Transactional` abre una transacción al entrar al método y hace commit al salir. Si sale con una excepción no verificada, hace rollback. Va en los métodos del **servicio** que representan un caso de uso completo, no en cada método del repositorio.",
      },
      {
        type: "p",
        text: "¿Por qué no hay `save`? Dentro de una transacción, las entidades que cargaste están **gestionadas**: Hibernate recuerda cómo estaban y, al hacer commit, compara y escribe los cambios. A eso se le llama *dirty checking*.",
      },
      {
        type: "check",
        question: "Dentro de un método `@Transactional`, cargas un pedido y llamas a `p.setNota(\"Timbre roto\")`, sin llamar a `save`. ¿Se guarda la nota?",
        options: [
          "No: sin `save` nunca se escribe nada, aunque el método tenga `@Transactional`.",
          "Sí: la entidad está gestionada y Hibernate escribe el cambio al hacer commit.",
          "Solo si la entidad tiene `@Version`.",
        ],
        answer: 1,
        explanation: "Es el dirty checking: Hibernate detecta qué cambió en las entidades gestionadas y emite el `UPDATE` al confirmar. Fuera de una transacción, en cambio, la modificación no se guardaría.",
      },
      { type: "h2", text: "La trampa: excepciones verificadas" },
      {
        type: "p",
        text: "En Java hay excepciones **no verificadas** (heredan de `RuntimeException`) y **verificadas** (heredan de `Exception` y el compilador te obliga a declararlas). Por defecto, `@Transactional` hace rollback solo con las no verificadas. Con una verificada, ¡hace commit de lo que se hizo hasta ese momento!",
      },
      {
        type: "compare",
        caption: "Qué hace @Transactional según la excepción",
        columns: ["Excepción", "Resultado por defecto"],
        rows: [
          { label: "No verificada", values: ["`SaldoInsuficiente extends RuntimeException`", "Rollback"] },
          { label: "Verificada", values: ["`CuentaNoEncontrada extends Exception`", "Commit de lo ya hecho"] },
          { label: "Verificada con ajuste", values: ["`@Transactional(rollbackFor = Exception.class)`", "Rollback"] },
          { label: "Atrapada dentro del método", values: ["`try { ... } catch (...) { }`", "Commit: la transacción no se entera"] },
        ],
      },
      {
        type: "try",
        prompt: "Una transacción hace dos transferencias: A→B por 30 (bien) y luego B→C, pero C no existe y se lanza `CuentaNoEncontrada extends Exception`. Sin `rollbackFor`, ¿cómo quedan los saldos?",
        answer: "La primera transferencia queda guardada, porque la excepción es verificada y por defecto provoca commit de lo ya hecho. A tiene 30 menos y B 30 más, aunque la operación completa falló. Con `rollbackFor = Exception.class`, o haciendo que la excepción herede de `RuntimeException`, se desharía todo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Mantén las transacciones cortas. Mientras están abiertas, retienen una conexión a la base y a veces bloquean filas. Nunca llames a una API externa lenta dentro de una transacción: si tarda 10 segundos, la conexión queda ocupada esos 10 segundos.",
      },
      {
        type: "p",
        text: "Para métodos que solo leen, usa `@Transactional(readOnly = true)`: le avisa a Hibernate que no necesita vigilar cambios, lo que ahorra trabajo, y algunos sistemas pueden enviar esas consultas a una copia de la base solo para lectura.",
      },
      {
        type: "check",
        question: "Tu método `@Transactional` atrapa una excepción con `catch` y solo la escribe en el log. ¿Qué pasa con los cambios previos?",
        options: [
          "Se deshacen, porque hubo una excepción dentro del método aunque se haya atrapado.",
          "Se confirman: para Spring el método terminó bien, porque la excepción no salió de él.",
          "La app se detiene hasta que alguien revise el log y confirme a mano los cambios que quedaron pendientes.",
        ],
        answer: 1,
        explanation: "Spring solo ve las excepciones que salen del método. Si la atrapas y no la vuelves a lanzar, la transacción termina normal y hace commit. Por eso no se debe «tragar» una excepción dentro de una transacción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "`@Transactional` parece magia, pero tiene reglas: hay casos en los que se ignora sin avisar. En la próxima lección vas a ver cómo funciona por dentro y cómo evitar esa trampa.",
      },
    ],
    keyTakeaways: [
      "Una transacción aplica todas sus operaciones o ninguna: commit o rollback.",
      "`@Transactional` va en métodos de servicio que representan un caso de uso completo.",
      "Por defecto hay rollback solo con excepciones no verificadas; usa `rollbackFor` si hace falta.",
      "Las entidades gestionadas se guardan solas al hacer commit; mantén las transacciones cortas.",
    ],
    practice: ["spring-rollback-transaccional"],
  },
];

export default lessons;
