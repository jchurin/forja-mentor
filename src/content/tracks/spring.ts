import type { Track } from "../types";

const track: Track = {
  slug: "spring",
  title: "Spring Boot 3 de cero a producción",
  description:
    "Construye APIs profesionales con Spring Boot 3: inyección de dependencias, configuración, REST, validación, JPA y transacciones, seguridad con JWT, testing con Testcontainers y observabilidad.",
  kind: "tecnologia",
  icon: "🌱",
  skillIds: ["spring"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "spring-ioc-e-inyeccion-de-dependencias",
      title: "Inversión de control e inyección de dependencias en Spring",
      summary:
        "El corazón de Spring: qué es el contenedor IoC, cómo funciona la inyección por constructor y cómo resuelve Spring qué bean inyectar.",
      skillId: "spring",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Spring es el framework más usado para construir backends en Java, y todo en él se apoya en una idea: la **inversión de control** (IoC). En lugar de que tus clases creen sus dependencias con `new`, un **contenedor** las crea, las conecta y gestiona su ciclo de vida. Tus clases solo declaran qué necesitan. Esta idea, aparentemente simple, es la que permite cambiar una base de datos por otra, sustituir un cliente HTTP por un doble en los tests o añadir transacciones y seguridad sin tocar tu lógica de negocio.",
        },
        { type: "h2", text: "El problema que resuelve" },
        {
          type: "code",
          lang: "java",
          code: `// Sin IoC: la clase decide y construye sus dependencias
public class ServicioPedidos {
    private final PedidoRepository repo = new JdbcPedidoRepository("jdbc:postgresql://prod/db");
    private final EmailSender email = new SmtpEmailSender("smtp.empresa.com");
    // ¿Cómo lo pruebas sin una base de datos ni un servidor SMTP reales?
}`,
        },
        {
          type: "p",
          text: "Esta clase está acoplada a implementaciones concretas, a URLs de producción y a la forma de construir cada pieza. No puedes probarla aisladamente ni reutilizarla con otra configuración. La solución es la **inyección de dependencias**: la clase recibe sus colaboradores desde fuera, normalmente por el constructor, y depende de interfaces en lugar de clases concretas.",
        },
        { type: "h2", text: "Inyección por constructor" },
        {
          type: "code",
          lang: "java",
          code: `@Service
public class ServicioPedidos {
    private final PedidoRepository repo;
    private final EmailSender email;

    // Con un único constructor, @Autowired es opcional
    public ServicioPedidos(PedidoRepository repo, EmailSender email) {
        this.repo = repo;
        this.email = email;
    }

    public Pedido confirmar(long id) {
        Pedido p = repo.findById(id).orElseThrow(() -> new PedidoNoEncontrado(id));
        p.confirmar();
        email.enviar(p.emailCliente(), "Pedido confirmado");
        return p;
    }
}

@Repository
class JpaPedidoRepository implements PedidoRepository { /* ... */ }

@Component
class SmtpEmailSender implements EmailSender { /* ... */ }`,
          caption: "Las anotaciones de estereotipo registran las clases como beans; Spring resuelve el constructor.",
        },
        {
          type: "p",
          text: "Al arrancar, Spring escanea los paquetes en busca de clases anotadas con `@Component` o sus especializaciones (`@Service`, `@Repository`, `@Controller`, `@RestController`, `@Configuration`). Cada una se convierte en un **bean**: un objeto gestionado por el `ApplicationContext`. Para crear `ServicioPedidos`, el contenedor ve que necesita un `PedidoRepository` y un `EmailSender`, busca beans de esos tipos, los crea primero si hace falta y los pasa al constructor.",
        },
        {
          type: "list",
          items: [
            "**Por constructor** (recomendada): permite campos `final`, hace explícitas las dependencias y la clase se puede instanciar en un test sin Spring.",
            "**Por setter**: para dependencias opcionales o reconfigurables, poco común.",
            "**Por campo** (`@Autowired` sobre el campo): corta, pero oculta dependencias, impide `final` y obliga a usar reflexión en los tests. Evítala en código de producción.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si un constructor tiene siete u ocho parámetros, la inyección por constructor te está avisando de algo: la clase tiene demasiadas responsabilidades. Divídela en lugar de esconder el problema con inyección por campo.",
        },
        { type: "h2", text: "Beans definidos con @Bean" },
        {
          type: "p",
          text: "Cuando no puedes anotar la clase (porque viene de una librería) o necesitas lógica para construirla, declara un método `@Bean` dentro de una clase `@Configuration`. El nombre del método es el nombre del bean y sus parámetros también se inyectan.",
        },
        {
          type: "code",
          lang: "java",
          code: `@Configuration
public class ClientesConfig {

    @Bean
    Clock reloj() {
        return Clock.systemUTC();
    }

    @Bean
    RestClient pagosClient(RestClient.Builder builder, PagosProperties props) {
        return builder.baseUrl(props.url()).build();
    }
}`,
        },
        { type: "h2", text: "Cuando hay más de un candidato" },
        {
          type: "p",
          text: "Si existen dos beans que implementan `EmailSender`, Spring no sabe cuál inyectar y el arranque falla con `NoUniqueBeanDefinitionException`. Resuélvelo marcando uno como `@Primary`, eligiendo explícitamente con `@Qualifier(\"smtpEmailSender\")` en el parámetro, o inyectando `List<EmailSender>` si quieres todos (útil para patrones como cadenas de validadores o estrategias). Si no existe ninguno, el error es `NoSuchBeanDefinitionException`, y el mensaje de arranque indica exactamente qué parámetro de qué constructor no pudo satisfacerse.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Spring Boot prohíbe por defecto las dependencias circulares (A necesita B y B necesita A). Si aparece una, es casi siempre un problema de diseño: extrae la parte común a un tercer bean en lugar de reactivarlas.",
        },
        {
          type: "p",
          text: "La recompensa de este diseño llega en los tests: `new ServicioPedidos(repoEnMemoria, emailFalso)` funciona sin arrancar Spring, en milisegundos, y cada dependencia es explícita en la firma del constructor.",
        },
      ],
      keyTakeaways: [
        "IoC: el contenedor crea y conecta los objetos; tus clases solo declaran lo que necesitan.",
        "Usa inyección por constructor con campos `final`; evita `@Autowired` en campos.",
        "Los estereotipos (`@Service`, `@Repository`…) y los métodos `@Bean` registran beans.",
        "Con varios candidatos usa `@Primary`, `@Qualifier` o inyecta una `List`.",
      ],
    },
    {
      slug: "spring-beans-scopes-y-ciclo-de-vida",
      title: "Beans, scopes y ciclo de vida en Spring",
      summary:
        "Singleton, prototype y request; el ciclo de vida de un bean, @PostConstruct, proxies y por qué tus beans deben ser seguros entre hilos.",
      skillId: "spring",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Saber que Spring crea tus objetos es el primer paso; el segundo es entender **cuántas** instancias crea, **cuándo** y **qué** hace con ellas antes de entregártelas. Muchos errores sutiles en aplicaciones Spring, como datos de un usuario que aparecen en la petición de otro o anotaciones que \"no funcionan\", se explican con estos conceptos.",
        },
        { type: "h2", text: "Scopes: cuántas instancias" },
        {
          type: "list",
          items: [
            "`singleton` (por defecto): una única instancia por contenedor, compartida por todas las peticiones y todos los hilos.",
            "`prototype`: una instancia nueva cada vez que se solicita el bean al contenedor.",
            "`request`: una instancia por petición HTTP (solo en aplicaciones web).",
            "`session`: una instancia por sesión HTTP.",
            "`application`: una por `ServletContext`, similar a singleton en la práctica.",
          ],
        },
        {
          type: "p",
          text: "Como casi todos tus beans son singleton y un servidor atiende muchas peticiones en paralelo, **un bean singleton no debe guardar estado mutable de una petición** en sus campos. Los campos deben ser dependencias `final` o datos de configuración inmutables. El estado de la petición vive en variables locales y parámetros.",
        },
        {
          type: "code",
          lang: "java",
          code: `@Service
public class CalculadoraEnvio {
    private Direccion ultimaDireccion;   // MAL: compartido por todos los hilos

    public Money calcular(Direccion d) {
        this.ultimaDireccion = d;        // otra petición puede sobrescribirla
        return tarifaPara(ultimaDireccion);
    }
}`,
          caption: "Un bug clásico: estado de la petición en un campo de un singleton.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Inyectar un bean `prototype` en un singleton no da una instancia nueva por uso: la inyección ocurre una sola vez al crear el singleton. Si necesitas una nueva cada vez, inyecta `ObjectProvider<MiBean>` y llama a `getObject()`.",
        },
        { type: "h2", text: "El ciclo de vida de un bean" },
        {
          type: "list",
          ordered: true,
          items: [
            "Spring lee las **definiciones** de beans (escaneo de componentes, métodos `@Bean`, autoconfiguración).",
            "Ejecuta los `BeanFactoryPostProcessor`, que pueden modificar definiciones (así se resuelven los placeholders de propiedades).",
            "**Instancia** cada bean resolviendo sus dependencias de constructor.",
            "Inyecta propiedades y dependencias restantes.",
            "Ejecuta los `BeanPostProcessor` antes y después de la inicialización: aquí se crean los **proxies** para `@Transactional`, `@Async` o `@Cacheable`.",
            "Llama a los métodos de inicialización (`@PostConstruct`, `afterPropertiesSet`).",
            "Al cerrar el contexto, llama a los métodos de destrucción (`@PreDestroy`), solo para singletons.",
          ],
        },
        {
          type: "code",
          lang: "java",
          code: `@Component
public class CacheDeTarifas {
    private final TarifaClient client;
    private volatile Map<String, Tarifa> tarifas = Map.of();

    public CacheDeTarifas(TarifaClient client) {
        this.client = client;
    }

    @PostConstruct
    void cargar() {                     // después de la inyección, antes de usarse
        tarifas = Map.copyOf(client.todas());
    }

    @PreDestroy
    void liberar() {
        client.cerrar();
    }
}`,
        },
        { type: "h2", text: "Proxies: la magia explicada" },
        {
          type: "p",
          text: "Cuando anotas un método con `@Transactional`, Spring no modifica tu clase: crea un **proxy** que la envuelve, normalmente una subclase generada con CGLIB. Los demás beans reciben el proxy, que abre la transacción, delega en tu objeto real y luego hace commit o rollback. Esto tiene consecuencias importantes: las anotaciones solo funcionan en métodos invocados **desde fuera** del bean (una llamada vía `this` no pasa por el proxy), en métodos que se pueden sobrescribir (no `private` ni `final`) y en objetos creados por Spring, no con `new`.",
        },
        { type: "h2", text: "Inicialización perezosa y eventos" },
        {
          type: "p",
          text: "Por defecto los singletons se crean al arrancar, lo cual es bueno: los errores de configuración aparecen inmediatamente y no en la primera petición de un usuario. `@Lazy` o `spring.main.lazy-initialization=true` difieren la creación, lo que acelera el arranque en desarrollo pero esconde errores. Si necesitas ejecutar algo cuando la aplicación está completamente lista, escucha el evento `ApplicationReadyEvent` con `@EventListener`, o implementa `ApplicationRunner` para tareas de arranque.",
        },
        {
          type: "p",
          text: "Si de verdad necesitas datos por petición accesibles desde varios beans (por ejemplo, el tenant actual), declara un bean con `@RequestScope`: Spring inyecta un proxy que, en cada invocación, delega en la instancia de la petición en curso. Aun así, pasar el dato como parámetro suele ser más explícito y fácil de probar.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Evita trabajo pesado o llamadas remotas en `@PostConstruct`: retrasan el arranque y, si fallan, impiden que la aplicación levante. Para cargas que pueden fallar, usa un `ApplicationRunner` con reintentos o una carga perezosa con caché.",
        },
      ],
      keyTakeaways: [
        "El scope por defecto es singleton: una instancia compartida por todos los hilos.",
        "Nunca guardes estado de una petición en campos de un singleton.",
        "Los `BeanPostProcessor` crean proxies; por eso `@Transactional` falla en llamadas internas vía `this`.",
        "Usa `@PostConstruct` y `@PreDestroy` para inicializar y liberar recursos, sin trabajo pesado.",
      ],
    },
    {
      slug: "spring-boot-autoconfiguracion-y-starters",
      title: "Spring Boot: starters y autoconfiguración",
      summary:
        "Qué agrega Spring Boot sobre Spring: starters, autoconfiguración condicional, el servidor embebido y cómo saber qué se configuró y por qué.",
      skillId: "spring",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Spring Framework te da el contenedor y los módulos (web, datos, seguridad), pero configurarlos a mano requería mucho código. **Spring Boot** añade una capa de opiniones razonables: dependencias agrupadas en **starters**, **autoconfiguración** que crea los beans típicos según lo que encuentra en el classpath y un **servidor embebido** para que tu aplicación sea un JAR ejecutable. Spring Boot 3 requiere Java 17 como mínimo, usa Jakarta EE (`jakarta.*` en lugar de `javax.*`) y funciona muy bien con Java 21.",
        },
        { type: "h2", text: "Crear un proyecto" },
        {
          type: "p",
          text: "La forma estándar es **Spring Initializr** (start.spring.io o integrado en tu IDE): eliges Maven o Gradle, la versión de Java y los starters. El proyecto generado hereda de `spring-boot-starter-parent` o aplica el plugin de Gradle, que fijan versiones compatibles de cientos de librerías, así que casi nunca escribes números de versión.",
        },
        {
          type: "code",
          lang: "xml",
          code: `<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>      <!-- Spring MVC + Tomcat + Jackson -->
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId> <!-- Hibernate + Spring Data -->
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
  </dependency>
  <dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>     <!-- JUnit 5, AssertJ, Mockito -->
    <scope>test</scope>
  </dependency>
</dependencies>`,
        },
        {
          type: "code",
          lang: "java",
          code: `@SpringBootApplication
public class PedidosApplication {
    public static void main(String[] args) {
        SpringApplication.run(PedidosApplication.class, args);
    }
}`,
          caption: "La clase principal va en el paquete raíz: el escaneo de componentes empieza ahí.",
        },
        {
          type: "p",
          text: "`@SpringBootApplication` combina tres anotaciones: `@SpringBootConfiguration` (es una clase de configuración), `@ComponentScan` (escanea su paquete y subpaquetes) y `@EnableAutoConfiguration` (activa la autoconfiguración). Si pones una clase `@Service` fuera de ese árbol de paquetes, Spring no la encontrará.",
        },
        { type: "h2", text: "Cómo funciona la autoconfiguración" },
        {
          type: "p",
          text: "Cada starter trae clases de autoconfiguración listadas en `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`. Son clases `@AutoConfiguration` normales, pero llenas de **condiciones** que deciden si aplicarse:",
        },
        {
          type: "list",
          items: [
            "`@ConditionalOnClass(DataSource.class)`: solo si la clase está en el classpath (por eso agregar un driver \"activa\" la base de datos).",
            "`@ConditionalOnMissingBean`: solo si tú no definiste ya un bean de ese tipo. Es el mecanismo que te permite **reemplazar** cualquier pieza.",
            "`@ConditionalOnProperty(name = \"app.cache.enabled\", havingValue = \"true\")`: según una propiedad.",
            "`@ConditionalOnWebApplication`: solo en aplicaciones web.",
          ],
        },
        {
          type: "code",
          lang: "java",
          code: `@AutoConfiguration
@ConditionalOnClass(ObjectMapper.class)
public class JacksonLikeAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    ObjectMapper objectMapper() {
        return new ObjectMapper().findAndRegisterModules();
    }
}`,
          caption: "Versión simplificada del patrón: si defines tu propio ObjectMapper, este no se crea.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para ajustar lo autoconfigurado, prefiere propiedades (`spring.jackson.*`) o beans *customizer* (`Jackson2ObjectMapperBuilderCustomizer`) antes que reemplazar el bean completo: así conservas el resto de la configuración por defecto.",
        },
        { type: "h2", text: "Saber qué pasó: el informe de condiciones" },
        {
          type: "p",
          text: "Cuando algo se configura (o no) de forma inesperada, arranca con `--debug` o `debug=true`: Spring Boot imprime el **informe de condiciones**, con cada autoconfiguración aplicada (*positive matches*) y descartada (*negative matches*) y el motivo. Con Actuator, el endpoint `/actuator/conditions` muestra lo mismo en una aplicación en ejecución, y `/actuator/beans` lista todos los beans. Si necesitas desactivar una autoconfiguración concreta, usa `@SpringBootApplication(exclude = ...)` o la propiedad `spring.autoconfigure.exclude`.",
        },
        { type: "h2", text: "Servidor embebido y JAR ejecutable" },
        {
          type: "p",
          text: "Con `spring-boot-starter-web`, la aplicación incluye Tomcat embebido; puedes cambiarlo por Jetty o Undertow excluyendo el starter de Tomcat. El plugin de Spring Boot empaqueta un **JAR ejecutable** con todas las dependencias, que arrancas con `java -jar app.jar`. Para aplicaciones reactivas existe `spring-boot-starter-webflux` sobre Netty, pero con hilos virtuales (`spring.threads.virtual.enabled=true`) el modelo clásico de Spring MVC escala muy bien para la mayoría de las APIs, con un código mucho más simple.",
        },
        {
          type: "p",
          text: "Durante el desarrollo, agrega `spring-boot-devtools`: reinicia la aplicación automáticamente al recompilar, usando dos class loaders para que el reinicio tarde poco, y desactiva cachés de plantillas. Devtools se desactiva solo al ejecutar un JAR empaquetado, así que no llega a producción. También puedes usar `spring-boot-docker-compose`: si hay un `compose.yaml` en el proyecto, Spring Boot levanta los servicios (por ejemplo PostgreSQL) al arrancar y configura la conexión automáticamente, sin que tengas que escribir ninguna URL ni contraseña en tu configuración local.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Si migras de Spring Boot 2, el cambio más visible es `javax.*` → `jakarta.*`. La herramienta OpenRewrite tiene recetas que automatizan gran parte de la migración.",
        },
      ],
      keyTakeaways: [
        "Los starters agrupan dependencias compatibles; el parent o el plugin fijan sus versiones.",
        "La autoconfiguración es condicional: `@ConditionalOnClass`, `@ConditionalOnMissingBean`, `@ConditionalOnProperty`.",
        "Defines tu propio bean para reemplazar uno autoconfigurado; usa customizers para solo ajustarlo.",
        "`--debug` y `/actuator/conditions` explican qué se configuró y por qué.",
      ],
    },
    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "spring-configuracion-y-perfiles",
      title: "Configuración externa, @ConfigurationProperties y perfiles",
      summary:
        "application.yml, orden de precedencia, @ConfigurationProperties tipadas y validadas, perfiles por entorno y cómo manejar secretos sin exponerlos.",
      skillId: "spring",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Una misma imagen de tu aplicación debe poder correr en desarrollo, staging y producción cambiando solo la configuración. Es uno de los principios de las aplicaciones *twelve-factor*, y Spring Boot lo implementa con un sistema de **configuración externa** muy completo: archivos, variables de entorno, argumentos y gestores de secretos se combinan en un único `Environment` con reglas de precedencia claras.",
        },
        { type: "h2", text: "application.yml y precedencia" },
        {
          type: "code",
          lang: "yaml",
          code: `spring:
  application:
    name: pedidos-api
  datasource:
    url: jdbc:postgresql://localhost:5432/pedidos
    username: pedidos
    password: \${DB_PASSWORD}
server:
  port: 8080
app:
  pagos:
    url: https://sandbox.pagos.example.com
    timeout: 2s
    reintentos: 3`,
          caption: "Los placeholders se resuelven contra otras propiedades o variables de entorno.",
        },
        {
          type: "p",
          text: "Spring Boot lee propiedades de muchas fuentes y las de mayor prioridad sobrescriben a las de menor. De menor a mayor, las más relevantes son: `application.yml` dentro del JAR, archivos específicos de perfil como `application-prod.yml`, archivos externos junto al JAR o en `config/`, **variables de entorno**, propiedades del sistema (`-D`) y **argumentos de línea de comandos**. Gracias al **relaxed binding**, la variable de entorno `APP_PAGOS_TIMEOUT` sobrescribe `app.pagos.timeout`.",
        },
        { type: "h2", text: "Propiedades tipadas con @ConfigurationProperties" },
        {
          type: "p",
          text: "Puedes leer propiedades sueltas con `@Value(\"${app.pagos.url}\")`, pero para grupos de configuración es mucho mejor un **record** con `@ConfigurationProperties`: tienes tipos (incluidos `Duration` y `DataSize`), validación al arrancar, autocompletado en el IDE y un solo lugar donde ver todo lo configurable.",
        },
        {
          type: "code",
          lang: "java",
          code: `@ConfigurationProperties(prefix = "app.pagos")
@Validated
public record PagosProperties(
        @NotNull URI url,
        @NotNull Duration timeout,
        @Min(0) @Max(10) int reintentos) {}

@SpringBootApplication
@ConfigurationPropertiesScan          // registra los records anotados
public class PedidosApplication { /* ... */ }

@Service
class ClientePagos {
    private final RestClient client;

    ClientePagos(RestClient.Builder builder, PagosProperties props) {
        this.client = builder.baseUrl(props.url().toString()).build();
    }
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Con `@Validated`, una configuración inválida (un timeout ausente, un número fuera de rango) hace fallar el arranque con un mensaje claro. Es mucho mejor que descubrirlo con la primera petición en producción.",
        },
        { type: "h2", text: "Perfiles" },
        {
          type: "p",
          text: "Un **perfil** agrupa configuración y beans para un entorno o una capacidad. Lo activas con `spring.profiles.active` (por ejemplo, la variable `SPRING_PROFILES_ACTIVE=prod`). La configuración específica puede ir en `application-prod.yml` o en el mismo archivo como documentos separados por `---` con `spring.config.activate.on-profile`.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `spring:
  application:
    name: pedidos-api
logging:
  level:
    root: INFO
---
spring:
  config:
    activate:
      on-profile: dev
  jpa:
    show-sql: true
logging:
  level:
    com.forja: DEBUG
---
spring:
  config:
    activate:
      on-profile: prod
  datasource:
    url: \${DB_URL}
    username: \${DB_USER}
    password: \${DB_PASSWORD}`,
          caption: "Un solo archivo multidocumento: base común más ajustes por perfil.",
        },
        {
          type: "p",
          text: "También puedes condicionar beans con `@Profile(\"dev\")`, por ejemplo para un `EmailSender` que solo escribe en el log. Úsalo con moderación: si el comportamiento cambia mucho entre perfiles, lo que pruebas en staging deja de parecerse a producción. Los grupos de perfiles (`spring.profiles.group.prod=prod-db,prod-observabilidad`) ayudan a componer configuraciones sin duplicar.",
        },
        { type: "h2", text: "Secretos" },
        {
          type: "list",
          items: [
            "Nunca guardes contraseñas, claves de API ni tokens en `application.yml` versionado; usa placeholders.",
            "En Kubernetes, monta los secretos como variables de entorno o como archivos con `spring.config.import=configtree:/run/secrets/`.",
            "Con un gestor de secretos (Vault, AWS Secrets Manager, Azure Key Vault), usa la integración de Spring Cloud correspondiente con `spring.config.import`.",
            "No expongas `/actuator/env` ni `/actuator/configprops` en producción: muestran la configuración (Boot 3 enmascara los valores por defecto, pero no te confíes).",
          ],
        },
        {
          type: "p",
          text: "Un consejo práctico para equipos: documenta la configuración que tu servicio necesita en un solo lugar. Si agregas `spring-boot-configuration-processor` como dependencia opcional, el build genera metadatos a partir de tus records `@ConfigurationProperties`, y el IDE ofrece autocompletado y documentación de tus propias claves en `application.yml`, igual que con las de Spring. Combinado con la validación al arrancar, una persona nueva en el equipo puede saber qué variables de entorno definir sin leer el código y sin descubrirlo por prueba y error en cada despliegue, que es exactamente el tipo de fricción que hace lentos a los equipos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Desde Spring Boot 2.4 la clave correcta en documentos de perfil es `spring.config.activate.on-profile`. La antigua `spring.profiles` dentro de un documento ya no es válida en Boot 3 y es una causa frecuente de configuraciones que se ignoran en silencio.",
        },
      ],
      keyTakeaways: [
        "Las variables de entorno y los argumentos sobrescriben `application.yml`; el relaxed binding traduce `APP_X_Y` a `app.x.y`.",
        "Agrupa configuración en records `@ConfigurationProperties` validados con `@Validated`.",
        "Activa perfiles con `SPRING_PROFILES_ACTIVE` y separa documentos con `spring.config.activate.on-profile`.",
        "Los secretos llegan por entorno o gestores de secretos, nunca versionados.",
      ],
    },
    {
      slug: "spring-controladores-rest",
      title: "APIs REST con @RestController",
      summary:
        "Diseña endpoints REST con Spring MVC: mapeos, path variables, query params, cuerpos JSON, códigos de estado, paginación y clientes HTTP con RestClient.",
      skillId: "spring",
      level: "intermedio",
      minutes: 19,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La mayoría de los servicios Spring Boot exponen una API HTTP. Spring MVC lo hace con un modelo muy directo: el `DispatcherServlet` recibe cada petición, busca el método de controlador cuyo mapeo coincide, convierte los parámetros y el cuerpo, invoca tu método y serializa el resultado a JSON con Jackson. Tu trabajo es diseñar bien los recursos, los códigos de estado y los contratos de entrada y salida.",
        },
        { type: "h2", text: "Un controlador completo" },
        {
          type: "code",
          lang: "java",
          code: `@RestController
@RequestMapping("/api/v1/pedidos")
class PedidoController {
    private final ServicioPedidos servicio;

    PedidoController(ServicioPedidos servicio) {
        this.servicio = servicio;
    }

    @GetMapping("/{id}")
    PedidoResponse obtener(@PathVariable long id) {
        return PedidoResponse.de(servicio.buscar(id));
    }

    @GetMapping
    Page<PedidoResponse> listar(@RequestParam(defaultValue = "PENDIENTE") EstadoPedido estado,
                                @PageableDefault(size = 20, sort = "creadoEn") Pageable pageable) {
        return servicio.listar(estado, pageable).map(PedidoResponse::de);
    }

    @PostMapping
    ResponseEntity<PedidoResponse> crear(@Valid @RequestBody CrearPedidoRequest req,
                                         UriComponentsBuilder uri) {
        Pedido p = servicio.crear(req);
        URI location = uri.path("/api/v1/pedidos/{id}").buildAndExpand(p.id()).toUri();
        return ResponseEntity.created(location).body(PedidoResponse.de(p));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void cancelar(@PathVariable long id) {
        servicio.cancelar(id);
    }
}`,
          caption: "201 con Location al crear, 204 sin cuerpo al borrar, paginación con Pageable.",
        },
        { type: "h2", text: "De dónde salen los datos" },
        {
          type: "list",
          items: [
            "`@PathVariable`: segmentos de la ruta, como el `id` de `/pedidos/{id}`. Identifican el recurso.",
            "`@RequestParam`: parámetros de la query string, para filtros, orden y paginación.",
            "`@RequestBody`: el cuerpo JSON, deserializado a un objeto (idealmente un record).",
            "`@RequestHeader`: cabeceras, como `Idempotency-Key` o `If-Match`.",
            "`Pageable`: Spring Data lo construye desde `?page=0&size=20&sort=creadoEn,desc`.",
          ],
        },
        {
          type: "p",
          text: "Dentro de los controladores no pongas lógica de negocio: su trabajo es traducir HTTP a llamadas de servicio y de vuelta. Spring convierte tipos automáticamente: un `long`, un `UUID`, un `LocalDate` o un enum en la ruta funcionan sin código adicional. Si la conversión falla (por ejemplo `/pedidos/abc` con un `long`), responde 400. Si la ruta no existe, 404; si existe pero no con ese método HTTP, 405.",
        },
        { type: "h2", text: "DTOs: no expongas tus entidades" },
        {
          type: "p",
          text: "Devolver entidades JPA directamente parece cómodo, pero acopla tu API a tu esquema de base de datos, puede filtrar campos sensibles (como un hash de contraseña), provoca consultas perezosas inesperadas al serializar y permite **asignación masiva**: un cliente que envía `\"rol\": \"ADMIN\"` en el cuerpo podría modificar campos que no debería. Usa records como DTOs de entrada y salida y mapea explícitamente.",
        },
        {
          type: "code",
          lang: "java",
          code: `public record CrearPedidoRequest(
        @NotNull Long clienteId,
        @NotEmpty List<@Valid LineaRequest> lineas) {}

public record PedidoResponse(long id, String estado, long totalCentavos, Instant creadoEn) {
    static PedidoResponse de(Pedido p) {
        return new PedidoResponse(p.id(), p.estado().name(), p.totalCentavos(), p.creadoEn());
    }
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Versiona la API desde el principio (`/api/v1`) y trata los DTOs de respuesta como un contrato: agregar campos es compatible, pero renombrar o quitar campos rompe a tus clientes.",
        },
        { type: "h2", text: "Códigos de estado y semántica HTTP" },
        {
          type: "list",
          items: [
            "`200 OK` para lecturas y actualizaciones con cuerpo; `201 Created` con cabecera `Location` al crear; `204 No Content` sin cuerpo.",
            "`400` para entradas inválidas, `401` sin autenticación, `403` sin permiso, `404` si el recurso no existe y `409 Conflict` ante conflictos de estado o versión.",
            "`GET`, `PUT` y `DELETE` deben ser **idempotentes**: repetirlos produce el mismo efecto. Para `POST` críticos, como pagos, acepta una cabecera `Idempotency-Key` y guarda el resultado de la primera ejecución.",
            "Usa sustantivos en plural para los recursos (`/pedidos/42/lineas`) y deja que el método HTTP exprese la acción, en lugar de rutas como `/crearPedido` o `/pedidos/borrar/42`.",
          ],
        },
        { type: "h2", text: "Consumir otras APIs con RestClient" },
        {
          type: "p",
          text: "Desde Spring Framework 6.1, `RestClient` es el cliente HTTP síncrono recomendado, con una API fluida similar a `WebClient` pero sin programación reactiva. `RestTemplate` sigue funcionando, pero está en modo mantenimiento. Configura siempre timeouts: un servicio externo lento sin timeout puede agotar tus hilos o conexiones.",
        },
        {
          type: "code",
          lang: "java",
          code: `@Bean
RestClient inventarioClient(RestClient.Builder builder) {
    var factory = new SimpleClientHttpRequestFactory();
    factory.setConnectTimeout(Duration.ofSeconds(1));
    factory.setReadTimeout(Duration.ofSeconds(2));
    return builder.baseUrl("https://inventario.interno").requestFactory(factory).build();
}

Stock stock = inventarioClient.get()
        .uri("/stock/{sku}", sku)
        .retrieve()
        .onStatus(status -> status.value() == 404, (req, res) -> { throw new SkuNoExiste(sku); })
        .body(Stock.class);`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Spring Boot 3 ya no trata `/pedidos/` igual que `/pedidos`: la coincidencia de barra final está desactivada por defecto. Define una sola forma canónica para tus rutas.",
        },
      ],
      keyTakeaways: [
        "`@RestController` + `@GetMapping`/`@PostMapping` mapean rutas; Jackson serializa los retornos.",
        "Usa `@PathVariable` para identificar recursos y `@RequestParam` o `Pageable` para filtrar y paginar.",
        "Devuelve 201 con `Location` al crear y 204 al borrar; usa records como DTOs, nunca entidades.",
        "Consume APIs con `RestClient` configurando siempre timeouts.",
      ],
    },
    {
      slug: "spring-validacion-y-manejo-de-errores",
      title: "Validación con Bean Validation y manejo global de errores",
      summary:
        "Valida entradas con @Valid y Jakarta Validation, crea restricciones propias y devuelve errores consistentes con @RestControllerAdvice y ProblemDetail.",
      skillId: "spring",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Toda entrada externa es sospechosa. Validarla en el borde de la aplicación evita que datos inválidos lleguen a tu dominio o a la base de datos, y devolver errores claros y consistentes hace que tu API sea agradable de consumir. Spring Boot integra **Jakarta Bean Validation** (con Hibernate Validator) y un mecanismo de manejo global de excepciones que, combinados, resuelven ambos problemas con muy poco código.",
        },
        { type: "h2", text: "Restricciones declarativas" },
        {
          type: "code",
          lang: "java",
          code: `public record RegistroRequest(
        @NotBlank @Size(max = 80) String nombre,
        @NotBlank @Email String email,
        @NotNull @Min(18) @Max(120) Integer edad,
        @NotBlank @Size(min = 12, max = 128) String password,
        @Pattern(regexp = "^[A-Z]{2}$", message = "debe ser un código ISO de 2 letras") String pais,
        @Valid @NotNull DireccionRequest direccion) {}

@PostMapping("/registro")
ResponseEntity<Void> registrar(@Valid @RequestBody RegistroRequest req) { /* ... */ }`,
          caption: "Agrega spring-boot-starter-validation; @Valid en el parámetro activa la validación.",
        },
        {
          type: "list",
          items: [
            "`@NotNull` rechaza `null`; `@NotEmpty` además rechaza strings y colecciones vacías; `@NotBlank` rechaza strings solo con espacios.",
            "`@Size`, `@Min`, `@Max`, `@Positive`, `@Past`, `@Future` y `@Pattern` cubren la mayoría de las reglas de formato.",
            "`@Valid` sobre un campo valida en cascada objetos anidados y elementos de listas (`List<@Valid LineaRequest>`).",
            "Los grupos de validación permiten reglas distintas para crear y actualizar, aunque a menudo es más claro usar dos DTOs.",
          ],
        },
        {
          type: "p",
          text: "Si el cuerpo no cumple, Spring lanza `MethodArgumentNotValidException` **antes** de ejecutar tu método y responde 400. Para validar parámetros sueltos (`@PathVariable @Positive long id`), Spring Framework 6.1 aplica validación de métodos integrada y lanza `HandlerMethodValidationException`. En servicios, `@Validated` en la clase activa la validación de los parámetros de sus métodos.",
        },
        { type: "h2", text: "Restricciones personalizadas" },
        {
          type: "code",
          lang: "java",
          code: `@Target({ElementType.FIELD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = CuitValidator.class)
public @interface Cuit {
    String message() default "CUIT inválido";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

public class CuitValidator implements ConstraintValidator<Cuit, String> {
    @Override
    public boolean isValid(String valor, ConstraintValidatorContext ctx) {
        if (valor == null) return true;               // la nulidad la decide @NotNull
        return valor.matches("\\\\d{11}") && digitoVerificadorOk(valor);
    }
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Bean Validation es para reglas de **formato** que no requieren consultar nada. Las reglas de **negocio** (\"el email ya está registrado\", \"no hay stock\") pertenecen al servicio y se expresan con excepciones de dominio.",
        },
        {
          type: "p",
          text: "Los mensajes por defecto de las restricciones se pueden traducir y personalizar en un archivo `ValidationMessages.properties`, o en el atributo `message` de cada anotación. Mantén mensajes orientados a quien consume la API, sin detalles de implementación, y en el idioma que esperan tus clientes.",
        },
        { type: "h2", text: "Manejo global con @RestControllerAdvice y ProblemDetail" },
        {
          type: "p",
          text: "En lugar de capturar excepciones en cada controlador, centraliza la traducción de errores a respuestas HTTP en una clase `@RestControllerAdvice`. Spring 6 incorpora `ProblemDetail`, que implementa el estándar **RFC 9457** (Problem Details for HTTP APIs) con el tipo de contenido `application/problem+json`. Extender `ResponseEntityExceptionHandler` te da el manejo estándar de los errores propios de Spring MVC.",
        },
        {
          type: "code",
          lang: "java",
          code: `@RestControllerAdvice
class ManejadorErrores extends ResponseEntityExceptionHandler {
    private static final Logger log = LoggerFactory.getLogger(ManejadorErrores.class);

    @ExceptionHandler(PedidoNoEncontrado.class)
    ProblemDetail noEncontrado(PedidoNoEncontrado ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        pd.setTitle("Pedido no encontrado");
        pd.setType(URI.create("https://api.forja.dev/errores/pedido-no-encontrado"));
        return pd;
    }

    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex, HttpHeaders headers,
            HttpStatusCode status, WebRequest request) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(status, "La solicitud tiene campos inválidos");
        Map<String, String> errores = new TreeMap<>();
        ex.getBindingResult().getFieldErrors()
          .forEach(e -> errores.putIfAbsent(e.getField(), e.getDefaultMessage()));
        pd.setProperty("errores", errores);
        return ResponseEntity.status(status).body(pd);
    }

    @ExceptionHandler(Exception.class)
    ProblemDetail inesperado(Exception ex) {
        log.error("Error no controlado", ex);           // detalle completo solo en el log
        return ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR,
                "Ocurrió un error inesperado");
    }
}`,
          caption: "Errores con el mismo formato en toda la API, y sin filtrar detalles internos en los 500.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca devuelvas trazas de pila, mensajes de SQL ni nombres de clases internas al cliente: dan pistas a un atacante. Mantén `server.error.include-stacktrace=never` (el valor por defecto) y registra el detalle en el log con un identificador de correlación.",
        },
        {
          type: "p",
          text: "Con `spring.mvc.problemdetails.enabled=true`, incluso las respuestas de error que genera Spring por su cuenta (404, 405, 415) usan el formato `ProblemDetail`, de modo que tus clientes reciben siempre la misma estructura.",
        },
      ],
      keyTakeaways: [
        "`@Valid` + anotaciones de Jakarta Validation rechazan entradas inválidas con 400 antes de tu código.",
        "Crea restricciones propias con `@Constraint` y `ConstraintValidator` para reglas de formato.",
        "Centraliza errores en un `@RestControllerAdvice` que devuelva `ProblemDetail` (RFC 9457).",
        "No filtres trazas ni detalles internos: regístralos en el log, no en la respuesta.",
      ],
    },
    {
      slug: "spring-data-jpa-y-transacciones",
      title: "Spring Data JPA y transacciones",
      summary:
        "Entidades JPA, repositorios de Spring Data, consultas derivadas y con @Query, proyecciones, migraciones con Flyway y cómo funciona @Transactional.",
      skillId: "spring",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La mayoría de los servicios necesitan persistir datos en una base relacional. **JPA** (Jakarta Persistence) es el estándar de mapeo objeto-relacional, **Hibernate** su implementación más usada y **Spring Data JPA** elimina el código repetitivo de los repositorios. Juntos son muy productivos, pero esconden mucho comportamiento: entender el contexto de persistencia y las transacciones es lo que te evita los problemas típicos de rendimiento y consistencia.",
        },
        { type: "h2", text: "Entidades" },
        {
          type: "code",
          lang: "java",
          code: `@Entity
@Table(name = "pedidos")
public class Pedido {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cliente_id")
    private Cliente cliente;

    @OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<LineaPedido> lineas = new ArrayList<>();

    @Enumerated(EnumType.STRING)
    private EstadoPedido estado = EstadoPedido.PENDIENTE;

    @Version
    private long version;                 // bloqueo optimista

    protected Pedido() {}                 // requerido por JPA

    public void agregarLinea(LineaPedido l) {
        lineas.add(l);
        l.asignarPedido(this);            // mantiene ambos lados de la relación
    }
}`,
          caption: "Relaciones LAZY, enums como texto y @Version para detectar escrituras concurrentes.",
        },
        {
          type: "list",
          items: [
            "Usa `FetchType.LAZY` en `@ManyToOne` y `@OneToOne` (por defecto son `EAGER`) y carga relaciones explícitamente cuando las necesites.",
            "Guarda los enums con `EnumType.STRING`: con `ORDINAL`, reordenar el enum corrompe los datos.",
            "`@Version` hace que dos actualizaciones concurrentes del mismo registro fallen con `OptimisticLockException` en lugar de pisarse.",
            "Las entidades no son records: JPA necesita un constructor sin argumentos y estado mutable. Los records son perfectos para DTOs y proyecciones.",
          ],
        },
        { type: "h2", text: "Repositorios" },
        {
          type: "code",
          lang: "java",
          code: `public interface PedidoRepository extends JpaRepository<Pedido, Long> {

    List<Pedido> findByEstadoAndCreadoEnAfter(EstadoPedido estado, Instant desde);   // derivada

    Optional<Pedido> findByIdAndClienteId(Long id, Long clienteId);

    @Query("""
           select new com.forja.pedidos.ResumenCliente(p.cliente.id, count(p), sum(p.totalCentavos))
           from Pedido p
           where p.estado = :estado
           group by p.cliente.id
           """)
    List<ResumenCliente> resumenPorCliente(@Param("estado") EstadoPedido estado);   // proyección DTO

    Page<Pedido> findByClienteId(Long clienteId, Pageable pageable);

    @Modifying
    @Query("update Pedido p set p.estado = 'EXPIRADO' where p.estado = 'PENDIENTE' and p.creadoEn < :limite")
    int expirarAnteriores(@Param("limite") Instant limite);
}`,
        },
        {
          type: "p",
          text: "Spring Data genera la implementación en tiempo de arranque: deriva consultas del nombre del método, valida las `@Query` JPQL y te da `save`, `findById`, `findAll` con paginación y más. Todas las consultas usan parámetros enlazados, así que no hay riesgo de inyección SQL mientras no concatenes strings en consultas nativas.",
        },
        {
          type: "p",
          text: "Recuerda que `save` sobre una entidad nueva con id generado hace un `INSERT`, pero sobre una con id asignado manualmente hace primero un `SELECT` para decidir entre insertar o actualizar.",
        },
        { type: "h2", text: "Esquema y migraciones" },
        {
          type: "p",
          text: "No uses `spring.jpa.hibernate.ddl-auto=update` fuera de prototipos: no es reproducible y puede perder datos. Gestiona el esquema con migraciones versionadas usando **Flyway** o **Liquibase** (scripts como `V1__crear_pedidos.sql` en `db/migration`), que Spring Boot ejecuta al arrancar, y deja `ddl-auto=validate` para que Hibernate verifique que las entidades coinciden con el esquema.",
        },
        { type: "h2", text: "@Transactional" },
        {
          type: "p",
          text: "Una transacción agrupa operaciones que deben aplicarse todas o ninguna. Coloca `@Transactional` en los métodos de **servicio** que representan un caso de uso. Dentro de una transacción, las entidades cargadas están **gestionadas**: si modificas sus campos, Hibernate detecta el cambio (*dirty checking*) y emite el `UPDATE` al hacer commit, sin llamar a `save`.",
        },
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
        inventario.reservar(p.lineas());     // si lanza RuntimeException, rollback de todo
        p.confirmar();                       // dirty checking: UPDATE al hacer commit
    }

    @Transactional(readOnly = true)
    public Page<PedidoResponse> listar(EstadoPedido estado, Pageable pageable) {
        return pedidos.findByEstado(estado, pageable).map(PedidoResponse::de);
    }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Por defecto, `@Transactional` hace rollback solo ante `RuntimeException` y `Error`. Una excepción **verificada** provoca **commit** de lo hecho hasta ese momento. Usa `@Transactional(rollbackFor = Exception.class)` o excepciones de dominio no verificadas.",
        },
        {
          type: "p",
          text: "`readOnly = true` permite a Hibernate omitir el dirty checking y a algunos drivers enrutar la consulta a una réplica. Mantén las transacciones cortas: nunca hagas llamadas HTTP lentas dentro de una transacción, porque retienes una conexión del pool y bloqueos en la base de datos mientras esperas.",
        },
      ],
      keyTakeaways: [
        "Mapea relaciones como `LAZY`, enums como `STRING` y usa `@Version` para el bloqueo optimista.",
        "Spring Data deriva consultas de los nombres; usa `@Query` y proyecciones a DTO para casos complejos.",
        "Gestiona el esquema con Flyway o Liquibase y `ddl-auto=validate`.",
        "`@Transactional` en servicios: rollback por defecto solo con excepciones no verificadas.",
      ],
    },
    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "spring-security-jwt-oauth2-y-csrf",
      title: "Spring Security: JWT, OAuth2 y CSRF",
      summary:
        "Configura Spring Security 6 con SecurityFilterChain, protege una API con JWT como resource server, autoriza por roles y entiende cuándo necesitas CSRF.",
      skillId: "spring",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Spring Security es potente pero tiene fama de difícil, sobre todo porque mucha documentación en internet corresponde a versiones antiguas. En Spring Boot 3 (Spring Security 6) la configuración se hace declarando un bean `SecurityFilterChain` con un DSL de lambdas; `WebSecurityConfigurerAdapter` ya no existe. Entender el modelo, una **cadena de filtros** que se ejecuta antes de tus controladores, hace que todo lo demás encaje.",
        },
        { type: "h2", text: "El modelo: autenticación y autorización" },
        {
          type: "list",
          items: [
            "**Autenticación**: ¿quién eres? Un filtro extrae credenciales (sesión, cabecera `Authorization`, certificado) y produce un `Authentication` en el `SecurityContext`.",
            "**Autorización**: ¿puedes hacer esto? Se decide por URL (`authorizeHttpRequests`) o por método (`@PreAuthorize`).",
            "Con solo agregar el starter, **todo** queda protegido por defecto con un usuario generado. Es una buena base: tú abres explícitamente lo público.",
          ],
        },
        { type: "h2", text: "Una API protegida con JWT" },
        {
          type: "p",
          text: "En arquitecturas modernas, la autenticación la gestiona un **servidor de autorización** OAuth2/OpenID Connect (Keycloak, Auth0, Okta, Entra ID, Spring Authorization Server) que emite **JWT** firmados. Tu API actúa como **resource server**: no gestiona contraseñas, solo valida los tokens. Spring descarga las claves públicas (JWKS) del emisor y verifica localmente firma, emisor y expiración en cada petición.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://auth.forja.dev/realms/forja
          audiences: pedidos-api`,
        },
        {
          type: "code",
          lang: "java",
          code: `@Configuration
@EnableMethodSecurity
class SecurityConfig {

    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/actuator/health/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/catalogo/**").permitAll()
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated())
            .oauth2ResourceServer(oauth -> oauth.jwt(jwt -> jwt
                .jwtAuthenticationConverter(rolesDesdeClaim())))
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .csrf(csrf -> csrf.disable())     // API stateless con Bearer token: ver abajo
            .build();
    }

    private JwtAuthenticationConverter rolesDesdeClaim() {
        var authorities = new JwtGrantedAuthoritiesConverter();
        authorities.setAuthoritiesClaimName("roles");
        authorities.setAuthorityPrefix("ROLE_");
        var converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(authorities);
        return converter;
    }
}`,
          caption: "Las reglas se evalúan en orden: de la más específica a la más general, terminando en anyRequest.",
        },
        { type: "h2", text: "Autorización a nivel de método" },
        {
          type: "code",
          lang: "java",
          code: `@PreAuthorize("hasRole('ADMIN') or #clienteId == authentication.token.claims['cliente_id']")
public List<Pedido> pedidosDe(long clienteId) { /* ... */ }

@GetMapping("/me")
PerfilResponse yo(@AuthenticationPrincipal Jwt jwt) {
    return perfiles.buscar(jwt.getSubject());
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Autorizar solo por URL no basta para evitar **IDOR** (acceso a objetos de otros usuarios). Comprueba siempre en el servicio o en la consulta que el recurso pertenece al usuario autenticado, por ejemplo con `findByIdAndClienteId`.",
        },
        { type: "h2", text: "CSRF: cuándo sí y cuándo no" },
        {
          type: "p",
          text: "El ataque **CSRF** (Cross-Site Request Forgery) aprovecha que el navegador adjunta automáticamente las cookies a cualquier petición hacia tu dominio, incluso si la inicia una página maliciosa. Si tu aplicación autentica con **cookies de sesión** (una app web tradicional o un frontend que usa sesión), necesitas protección CSRF, que Spring Security activa por defecto con un token que el atacante no puede leer. Si tu API es **stateless** y la credencial viaja en la cabecera `Authorization: Bearer`, que el navegador no añade por su cuenta, el ataque no aplica y es razonable desactivarla.",
        },
        {
          type: "list",
          items: [
            "Para SPAs con sesión en cookie, usa `CookieCsrfTokenRepository.withHttpOnlyFalse()` y envía el token en la cabecera `X-XSRF-TOKEN`.",
            "Marca las cookies de sesión como `HttpOnly`, `Secure` y `SameSite=Lax` o `Strict`.",
            "Configura CORS con orígenes explícitos; nunca `allowedOrigins(\"*\")` junto con credenciales.",
            "Si guardas tokens en el navegador, recuerda que `localStorage` es accesible desde cualquier script: un XSS los roba.",
          ],
        },
        {
          type: "p",
          text: "Cuando tu aplicación es el **cliente** que inicia sesión con un proveedor externo (por ejemplo, \"Iniciar sesión con Google\" en una app web), usa `spring-boot-starter-oauth2-client` y `oauth2Login()`: Spring implementa el flujo de código de autorización con PKCE y guarda los tokens en la sesión del servidor, sin exponerlos al navegador.",
        },
        { type: "h2", text: "Contraseñas y buenas prácticas" },
        {
          type: "p",
          text: "Si tu aplicación sí gestiona usuarios y contraseñas, usa `PasswordEncoderFactories.createDelegatingPasswordEncoder()`, que usa bcrypt por defecto y permite migrar algoritmos guardando un prefijo como `{bcrypt}`. Limita los intentos de login, no reveles si falló el usuario o la contraseña y registra los eventos de autenticación. Nunca implementes tu propia criptografía ni tu propio formato de tokens.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para depurar, activa `logging.level.org.springframework.security=TRACE` en desarrollo: verás qué filtro decidió qué y por qué una petición recibió 401 (no autenticado) o 403 (autenticado sin permiso).",
        },
      ],
      keyTakeaways: [
        "En Spring Security 6 se configura un bean `SecurityFilterChain` con lambdas; todo está protegido por defecto.",
        "Como resource server, Spring valida JWT localmente con las claves JWKS del emisor.",
        "Autoriza por URL y por método con `@PreAuthorize`, y verifica la propiedad de los recursos para evitar IDOR.",
        "CSRF es necesario con cookies de sesión; con Bearer tokens stateless puede desactivarse.",
      ],
    },
    {
      slug: "spring-rendimiento-jpa-proxies-y-propagacion",
      title: "Patrones avanzados: N+1, proxies, propagación y caché",
      summary:
        "Los problemas que aparecen con carga real: consultas N+1, auto-invocación de proxies, propagación de transacciones, open-in-view, caché e hilos virtuales.",
      skillId: "spring",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Una aplicación Spring puede funcionar perfectamente en desarrollo y derrumbarse con carga real. Casi siempre por las mismas causas: demasiadas consultas, transacciones mal delimitadas, conexiones retenidas y anotaciones que no se aplican donde creías. Esta lección reúne los patrones que un ingeniero senior revisa primero cuando un servicio Spring va lento o se comporta de forma extraña.",
        },
        { type: "h2", text: "El problema N+1" },
        {
          type: "p",
          text: "Cargas 100 pedidos con una consulta y luego, al recorrerlos, accedes a `pedido.getCliente().getNombre()`. Como la relación es `LAZY`, Hibernate lanza una consulta por cada pedido: 1 + 100 consultas. Con latencias de red de un milisegundo ya son 100 ms desperdiciados por petición. Cambiar la relación a `EAGER` no lo soluciona: solo lo mueve a todas las demás consultas.",
        },
        {
          type: "code",
          lang: "java",
          code: `public interface PedidoRepository extends JpaRepository<Pedido, Long> {

    // Opción 1: JOIN FETCH en JPQL
    @Query("select p from Pedido p join fetch p.cliente where p.estado = :estado")
    List<Pedido> conClientePorEstado(@Param("estado") EstadoPedido estado);

    // Opción 2: EntityGraph sobre una consulta derivada
    @EntityGraph(attributePaths = {"cliente", "lineas"})
    List<Pedido> findByCreadoEnAfter(Instant desde);

    // Opción 3: proyección a DTO, sin entidades gestionadas
    @Query("select new com.forja.pedidos.PedidoListado(p.id, c.nombre, p.totalCentavos) " +
           "from Pedido p join p.cliente c where p.estado = :estado")
    List<PedidoListado> listado(@Param("estado") EstadoPedido estado);
}`,
        },
        {
          type: "p",
          text: "Para detectarlo, activa en desarrollo `spring.jpa.properties.hibernate.generate_statistics=true` o usa herramientas que cuentan consultas por petición. Cuidado al combinar `JOIN FETCH` de colecciones con paginación: Hibernate pagina en memoria y lo advierte en el log. En esos casos, pagina primero los ids y luego carga las relaciones, o usa `hibernate.default_batch_fetch_size` para agrupar las cargas perezosas en lotes.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`spring.jpa.open-in-view` está activado por defecto y Spring Boot lo advierte al arrancar. Mantiene la sesión abierta hasta que se escribe la respuesta, así que la serialización JSON puede disparar consultas N+1 ocultas y retener la conexión. En APIs, ponlo en `false` y carga lo necesario dentro del servicio.",
        },
        { type: "h2", text: "Proxies y auto-invocación" },
        {
          type: "p",
          text: "`@Transactional`, `@Cacheable`, `@Async` y `@PreAuthorize` funcionan mediante proxies. Si un método del bean llama a otro método anotado del **mismo** bean, la llamada va directa por `this` y el proxy no interviene: la anotación se ignora en silencio. Las soluciones son mover el método a otro bean (lo más limpio), usar `TransactionTemplate` para delimitar la transacción programáticamente o, en casos puntuales, inyectar el propio bean de forma perezosa.",
        },
        {
          type: "code",
          lang: "java",
          code: `@Service
class ImportadorService {
    private final TransactionTemplate tx;
    private final PedidoRepository repo;

    ImportadorService(PlatformTransactionManager tm, PedidoRepository repo) {
        this.tx = new TransactionTemplate(tm);
        this.repo = repo;
    }

    public ResultadoImportacion importar(List<FilaCsv> filas) {
        int ok = 0, errores = 0;
        for (List<FilaCsv> lote : Lotes.de(filas, 500)) {
            try {
                tx.executeWithoutResult(status -> repo.saveAll(mapear(lote)));  // una tx por lote
                ok += lote.size();
            } catch (DataIntegrityViolationException e) {
                errores += lote.size();
            }
        }
        return new ResultadoImportacion(ok, errores);
    }
}`,
          caption: "TransactionTemplate: transacciones explícitas cuando las anotaciones no encajan.",
        },
        { type: "h2", text: "Propagación de transacciones" },
        {
          type: "list",
          items: [
            "`REQUIRED` (por defecto): se une a la transacción existente o crea una. Si un método interno marca rollback, toda la transacción externa también lo hará (`UnexpectedRollbackException` si intentas hacer commit).",
            "`REQUIRES_NEW`: suspende la actual y abre una independiente. Útil para auditoría que debe persistir aunque falle la operación principal, pero usa **una segunda conexión** del pool: con mucha carga puede provocar bloqueos por agotamiento del pool.",
            "`NESTED`: usa savepoints dentro de la misma transacción JDBC; permite deshacer solo una parte.",
            "`MANDATORY` y `NEVER`: afirman que debe existir o no una transacción; útiles para hacer explícitas las expectativas.",
          ],
        },
        { type: "h2", text: "Caché e hilos virtuales" },
        {
          type: "p",
          text: "Con `@EnableCaching` y `@Cacheable(\"tarifas\")`, Spring guarda el resultado de un método según sus argumentos. Usa un proveedor con expiración y tamaño máximo, como Caffeine en memoria o Redis si varias instancias deben compartirla, e invalida con `@CacheEvict` al modificar. Por otro lado, con Java 21 basta `spring.threads.virtual.enabled=true` para que Tomcat y las tareas `@Async` usen hilos virtuales. Eso multiplica la concurrencia de peticiones bloqueantes, pero recuerda que el pool de conexiones a la base de datos (HikariCP, 10 conexiones por defecto) pasa a ser el límite real: dimensiónalo y mide.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de optimizar, mide: Actuator con Micrometer expone tiempos por endpoint (`http.server.requests`) y métricas del pool (`hikaricp.connections.pending`). Si hay conexiones pendientes, el problema está en la base de datos o en transacciones demasiado largas, no en la CPU.",
        },
      ],
      keyTakeaways: [
        "Resuelve N+1 con `JOIN FETCH`, `@EntityGraph`, proyecciones a DTO o batch fetching, no con `EAGER`.",
        "Desactiva `open-in-view` en APIs y carga los datos dentro del servicio.",
        "Las anotaciones basadas en proxies no se aplican en llamadas internas vía `this`; usa otro bean o `TransactionTemplate`.",
        "`REQUIRES_NEW` aísla transacciones pero consume otra conexión; con hilos virtuales, el pool es el límite.",
      ],
    },
    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "spring-testing-slices-y-testcontainers",
      title: "Testing en Spring Boot: slices, @SpringBootTest y Testcontainers",
      summary:
        "Prueba cada capa con la herramienta adecuada: tests unitarios puros, @WebMvcTest, @DataJpaTest, @SpringBootTest y bases de datos reales con Testcontainers.",
      skillId: "spring",
      level: "avanzado",
      minutes: 21,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Spring Boot ofrece un soporte de testing excelente, pero es fácil abusar de él: si cada test levanta el contexto completo, la suite tarda minutos y el equipo deja de ejecutarla. La clave es elegir el **alcance** adecuado para cada prueba: unitarios sin Spring para la lógica, **test slices** para cada capa y unos pocos tests de integración completos contra infraestructura real con **Testcontainers**.",
        },
        { type: "h2", text: "Unitarios: sin Spring" },
        {
          type: "p",
          text: "Gracias a la inyección por constructor, tus servicios son clases normales: instáncialos con `new` pasando dobles de Mockito o implementaciones falsas. Son los tests más rápidos y deberían ser la mayoría. `spring-boot-starter-test` ya incluye JUnit 5, AssertJ, Mockito, JsonPath y Awaitility.",
        },
        { type: "h2", text: "Slices: cargar solo una capa" },
        {
          type: "code",
          lang: "java",
          code: `@WebMvcTest(PedidoController.class)
class PedidoControllerTest {

    @Autowired MockMvc mvc;
    @MockitoBean ServicioPedidos servicio;      // Spring Boot 3.4+: reemplaza a @MockBean

    @Test
    void devuelve404CuandoNoExiste() throws Exception {
        when(servicio.buscar(99L)).thenThrow(new PedidoNoEncontrado(99L));

        mvc.perform(get("/api/v1/pedidos/99"))
           .andExpect(status().isNotFound())
           .andExpect(content().contentType(MediaType.APPLICATION_PROBLEM_JSON))
           .andExpect(jsonPath("$.title").value("Pedido no encontrado"));
    }

    @Test
    void rechazaCuerpoInvalido() throws Exception {
        mvc.perform(post("/api/v1/pedidos")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"clienteId": null, "lineas": []}
                    """))
           .andExpect(status().isBadRequest())
           .andExpect(jsonPath("$.errores.clienteId").exists());
    }
}`,
          caption: "@WebMvcTest carga controladores, filtros, advices y Jackson, sin servicios ni base de datos.",
        },
        {
          type: "list",
          items: [
            "`@WebMvcTest`: capa web. Prueba mapeos, validación, serialización, códigos de estado y seguridad de las rutas.",
            "`@DataJpaTest`: entidades y repositorios, con transacción y rollback automático por test.",
            "`@JsonTest`: solo la serialización JSON de tus DTOs.",
            "`@RestClientTest`: tus clientes HTTP contra un servidor simulado.",
            "Para seguridad, `spring-security-test` aporta `@WithMockUser` y `jwt()` para simular tokens en MockMvc.",
          ],
        },
        { type: "h2", text: "Bases de datos reales con Testcontainers" },
        {
          type: "p",
          text: "Probar repositorios contra H2 en memoria parece cómodo, pero H2 no se comporta como PostgreSQL o MySQL: tipos, funciones, bloqueos y restricciones difieren, y los errores aparecen recién en producción. **Testcontainers** arranca la base de datos real en un contenedor Docker durante los tests. Desde Spring Boot 3.1, `@ServiceConnection` configura automáticamente la conexión, sin propiedades manuales.",
        },
        {
          type: "code",
          lang: "java",
          code: `@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Testcontainers
class PedidoRepositoryTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:17-alpine");

    @Autowired PedidoRepository repo;
    @Autowired TestEntityManager em;

    @Test
    void resumePorCliente() {
        var ana = em.persist(new Cliente("Ana"));
        em.persist(Pedido.pagado(ana, 1_500));
        em.persist(Pedido.pagado(ana, 2_500));
        em.flush();

        assertThat(repo.resumenPorCliente(EstadoPedido.PAGADO))
            .singleElement()
            .satisfies(r -> assertThat(r.totalCentavos()).isEqualTo(4_000));
    }
}`,
          caption: "Las migraciones de Flyway se ejecutan sobre el contenedor, así que también validas el esquema.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Spring cachea el contexto entre clases de test con la misma configuración. Cada combinación distinta de `@MockitoBean`, perfiles o propiedades crea un contexto nuevo: estandariza una clase base de integración para reutilizarlo y acelerar la suite.",
        },
        { type: "h2", text: "Qué prueba cada nivel" },
        {
          type: "p",
          text: "Una buena suite de un servicio Spring típico se ve así: cientos de tests unitarios de reglas de negocio que corren en segundos; tests `@WebMvcTest` que cubren cada endpoint con sus casos de error y las reglas de seguridad (`401` sin token, `403` con un rol insuficiente); tests `@DataJpaTest` con Testcontainers para cada consulta no trivial, especialmente las `@Query` y las que dependen de índices o restricciones únicas; y un puñado de tests de punta a punta. Si un error llega a producción, escribe primero el test que lo reproduce en el nivel más bajo posible y luego corrígelo: así la suite crece justo donde el código es más frágil.",
        },
        { type: "h2", text: "@SpringBootTest: el flujo completo" },
        {
          type: "p",
          text: "`@SpringBootTest` levanta la aplicación entera. Con `webEnvironment = RANDOM_PORT` arranca el servidor real en un puerto libre y puedes llamarlo con `TestRestTemplate` o `RestClient`. Resérvalo para unos pocos flujos críticos de punta a punta: crear un pedido, confirmarlo y verificar el resultado en la base de datos y en los eventos publicados. Testcontainers también ofrece módulos para Kafka, RabbitMQ, Redis y LocalStack.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita `@DirtiesContext` salvo que sea imprescindible: destruye el contexto cacheado y multiplica el tiempo de la suite. Si los tests se interfieren, limpia los datos entre tests en lugar de reconstruir Spring.",
        },
        {
          type: "p",
          text: "Por último, en desarrollo local puedes reutilizar las mismas definiciones de contenedores: con `SpringApplication.from(PedidosApplication::main).with(ContainersConfig.class).run(args)` en una clase de test, ejecutas la aplicación con una base de datos real sin instalar nada más que Docker.",
        },
      ],
      keyTakeaways: [
        "La lógica se prueba sin Spring; los slices (`@WebMvcTest`, `@DataJpaTest`) cargan solo una capa.",
        "Usa `@MockitoBean` (Boot 3.4+) para sustituir beans en el contexto de test.",
        "Testcontainers con `@ServiceConnection` prueba contra la base de datos real, no contra H2.",
        "Reserva `@SpringBootTest` para pocos flujos de punta a punta y cuida la caché de contextos.",
      ],
    },
    {
      slug: "spring-actuator-observabilidad-y-despliegue",
      title: "Actuator, observabilidad y despliegue de Spring Boot",
      summary:
        "Health checks y probes, métricas con Micrometer y Prometheus, trazas con OpenTelemetry, logs estructurados e imágenes de contenedor listas para Kubernetes.",
      skillId: "spring",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Un servicio en producción tiene que poder responder a tres preguntas en todo momento: ¿está vivo y listo para recibir tráfico?, ¿cómo se está comportando? y, cuando algo falla, ¿dónde y por qué? Spring Boot responde con **Actuator** para health checks y endpoints operativos, **Micrometer** para métricas y trazas, y soporte para **logs estructurados**. Sumado a un buen empaquetado en contenedores, tienes todo lo necesario para operar con confianza.",
        },
        { type: "h2", text: "Actuator y health checks" },
        {
          type: "code",
          lang: "yaml",
          code: `management:
  endpoints:
    web:
      exposure:
        include: health,info,prometheus
  endpoint:
    health:
      probes:
        enabled: true
      show-details: when-authorized
  server:
    port: 8081            # puerto de gestión separado, no expuesto públicamente
spring:
  lifecycle:
    timeout-per-shutdown-phase: 20s
server:
  shutdown: graceful`,
          caption: "Expone solo lo necesario, separa el puerto de gestión y habilita el apagado ordenado.",
        },
        {
          type: "p",
          text: "Con las probes activadas, Actuator expone `/actuator/health/liveness` y `/actuator/health/readiness`. **Liveness** indica si el proceso debe reiniciarse; **readiness** si puede recibir tráfico. No incluyas dependencias externas como la base de datos en liveness: si la base de datos cae, reiniciar todos tus pods no la arregla y empeora la situación. Sí puedes incluirlas en readiness. Con `server.shutdown=graceful`, al recibir `SIGTERM` la aplicación deja de aceptar peticiones nuevas y termina las que están en curso.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca expongas `include: \"*\"` en producción. Endpoints como `env`, `heapdump`, `threaddump` o `loggers` revelan secretos, datos de memoria o permiten cambiar el comportamiento en caliente. Si necesitas alguno, protégelo con Spring Security y un puerto interno.",
        },
        { type: "h2", text: "Métricas con Micrometer" },
        {
          type: "p",
          text: "Micrometer es una fachada de métricas (como SLF4J para logs) que exporta a Prometheus, Datadog, OTLP y otros. Spring Boot registra automáticamente métricas de JVM (memoria, GC, hilos), HTTP (`http.server.requests` con latencias por endpoint y estado), pool de conexiones, caché y más. Con `micrometer-registry-prometheus`, el endpoint `/actuator/prometheus` queda listo para ser recolectado.",
        },
        {
          type: "code",
          lang: "java",
          code: `@Service
class ServicioPagos {
    private final Counter rechazos;
    private final ObservationRegistry observations;

    ServicioPagos(MeterRegistry registry, ObservationRegistry observations) {
        this.rechazos = Counter.builder("pagos.rechazados")
                .description("Pagos rechazados por el proveedor")
                .tag("proveedor", "acme")
                .register(registry);
        this.observations = observations;
    }

    Resultado cobrar(Cobro c) {
        return Observation.createNotStarted("pagos.cobro", observations)
                .lowCardinalityKeyValue("moneda", c.moneda())
                .observe(() -> {
                    Resultado r = proveedor.cobrar(c);
                    if (r.rechazado()) rechazos.increment();
                    return r;
                });   // genera métrica de tiempo y un span de traza a la vez
    }
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Las etiquetas (tags) deben tener **baja cardinalidad**: moneda, estado o endpoint, nunca el id del usuario o del pedido. Cada combinación de valores crea una serie temporal nueva y puede saturar tu sistema de métricas.",
        },
        { type: "h2", text: "Trazas distribuidas y logs" },
        {
          type: "p",
          text: "Con `micrometer-tracing-bridge-otel` y un exportador OTLP, cada petición recibe un **trace id** que se propaga a las llamadas salientes de `RestClient` y a los mensajes, y que puedes ver en Jaeger, Tempo o tu plataforma de observabilidad. Spring Boot añade el trace id y el span id a los logs automáticamente. Desde Spring Boot 3.4 puedes emitir **logs estructurados** en JSON con `logging.structured.format.console=ecs` (o `logstash`, `gelf`), lo que facilita buscar y correlacionar en herramientas como Elasticsearch o Loki.",
        },
        { type: "h2", text: "Empaquetar y desplegar" },
        {
          type: "code",
          lang: "dockerfile",
          code: `FROM eclipse-temurin:21-jdk AS build
WORKDIR /app
COPY . .
RUN ./mvnw -q package -DskipTests && \\
    java -Djarmode=tools -jar target/*.jar extract --layers --launcher --destination extracted

FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system --uid 1001 app
COPY --from=build /app/extracted/dependencies/ ./
COPY --from=build /app/extracted/spring-boot-loader/ ./
COPY --from=build /app/extracted/snapshot-dependencies/ ./
COPY --from=build /app/extracted/application/ ./
USER 1001
EXPOSE 8080 8081
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "org.springframework.boot.loader.launch.JarLauncher"]`,
          caption: "Capas separadas: las dependencias cambian poco y se cachean entre builds.",
        },
        {
          type: "list",
          items: [
            "Alternativa sin Dockerfile: `./mvnw spring-boot:build-image` genera una imagen optimizada con Cloud Native Buildpacks.",
            "Ejecuta como usuario sin privilegios y con una imagen JRE mínima; escanea la imagen en el CI.",
            "Configura todo por variables de entorno y secretos del orquestador; la misma imagen viaja por todos los entornos.",
            "Para arranques muy rápidos (serverless, escalado agresivo) evalúa GraalVM Native Image con `spring-boot-starter-parent` y el perfil `native`, o CDS para acelerar el arranque de la JVM.",
            "Aplica las migraciones de base de datos de forma compatible hacia atrás para poder desplegar sin downtime y volver atrás si hace falta.",
          ],
        },
      ],
      keyTakeaways: [
        "Expón solo `health`, `info` y `prometheus`; usa un puerto de gestión interno y nunca `*`.",
        "Liveness no debe depender de servicios externos; readiness sí puede.",
        "Micrometer unifica métricas y trazas; mantén las etiquetas de baja cardinalidad.",
        "Empaqueta en capas, ejecuta sin root y configura con variables de entorno y apagado ordenado.",
      ],
    },
  ],
};

export default track;
