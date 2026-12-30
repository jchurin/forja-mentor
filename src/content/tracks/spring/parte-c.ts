import type { Lesson } from "../../types";

/** Spring Boot (formato guiado), lecciones 17–24: proxies, seguridad y producción. Plan: docs/curriculum/spring.md */
const lessons: Lesson[] = [
  // ───────────────────────── 17 ─────────────────────────
  {
    slug: "spring-proxies-y-propagacion",
    title: "Proxies: por qué a veces @Transactional no hace nada",
    summary: "Cómo funcionan @Transactional, @Cacheable y @Async por dentro, la trampa de la auto-invocación y cómo elegir la propagación de una transacción.",
    skillId: "spring",
    level: "intermedio",
    minutes: 8,
    module: "Datos con JPA",
    objective: "explicar qué es el proxy de un bean, detectar una llamada que se salta `@Transactional` y elegir entre `REQUIRED` y `REQUIRES_NEW`.",
    blocks: [
      {
        type: "p",
        text: "Escribiste un importador de pedidos desde un archivo CSV. El método `importarTodo` llama, para cada lote, a `importarLote`, que tiene `@Transactional`. Un lote falla a la mitad y, sorpresa, la mitad de sus filas quedó guardada. La anotación estaba ahí, pero no hizo nada. No es un error de Spring: es cómo funciona por dentro.",
      },
      {
        type: "term",
        term: "Proxy",
        definition: "un objeto intermediario que Spring pone delante de tu bean. Recibe cada llamada, hace un trabajo extra (abrir una transacción, consultar una caché) y luego llama a tu método real.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un proxy es como la secretaria de un gerente. Las llamadas de afuera pasan por ella, que anota la cita y prepara la sala antes de pasarlas. Pero si el gerente se habla a sí mismo («después reviso esto»), la secretaria ni se entera. Las llamadas internas no pasan por el proxy.",
      },
      { type: "h2", text: "Cómo funciona @Transactional por dentro" },
      {
        type: "diagram",
        caption: "Los demás beans reciben el proxy, no tu objeto. El proxy abre la transacción, llama a tu método y decide commit o rollback.",
        layout: "flow",
        nodes: [
          { label: "Controlador", sub: "llama a confirmar()" },
          { label: "Proxy", sub: "abre la transacción", highlight: true },
          { label: "Tu ServicioPedidos", sub: "ejecuta confirmar()" },
          { label: "Proxy", sub: "commit o rollback", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Spring no modifica tu clase. Al crear el bean, si ve anotaciones como `@Transactional`, `@Cacheable` o `@Async`, crea un proxy (normalmente una subclase generada) y entrega ese proxy a quien pida el bean. De ahí salen tres reglas:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Solo funciona en llamadas **desde otro bean**; una llamada vía `this` va directo a tu objeto.",
          "El método no puede ser `private` ni `final`: el proxy no puede sobrescribirlo.",
          "Solo funciona en objetos creados por Spring, nunca en uno hecho con `new`.",
        ],
      },
      {
        type: "check",
        question: "En el importador, `importarTodo()` llama a `this.importarLote(lote)`, que tiene `@Transactional`. ¿Por qué no hubo rollback?",
        options: [
          "Porque `@Transactional` solo funciona en controladores, no en métodos de servicios como `importarLote`.",
          "Porque la llamada fue interna (vía `this`), no pasó por el proxy y nunca se abrió una transacción.",
          "Porque los archivos CSV no admiten transacciones.",
        ],
        answer: 1,
        explanation: "La anotación es leída por el proxy, y el proxy solo intercepta llamadas que vienen desde afuera del bean. Una llamada a `this` lo esquiva por completo: el método corrió sin transacción.",
      },
      { type: "h2", text: "Cómo arreglarlo" },
      {
        type: "p",
        text: "La solución más limpia es mover el método a otro bean: un `ImportadorDeLotes` con `importarLote` transaccional, que el importador recibe por constructor. Si prefieres manejar la transacción a mano, Spring ofrece `TransactionTemplate`:",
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

    void importarTodo(List<List<Pedido>> lotes) {
        for (List<Pedido> lote : lotes) {
            tx.executeWithoutResult(status -> repo.saveAll(lote));  // una transacción por lote
        }
    }
}`,
      },
      {
        type: "p",
        text: "`executeWithoutResult` abre una transacción, ejecuta el bloque y hace commit, o rollback si el bloque lanza. Aquí no hay proxy de por medio, así que no hay trampa de auto-invocación.",
      },
      { type: "h2", text: "Propagación: transacciones dentro de transacciones" },
      {
        type: "term",
        term: "Propagación",
        definition: "la regla que decide qué hace un método `@Transactional` cuando lo llaman desde otro que ya tiene una transacción abierta: unirse a ella o abrir una propia.",
      },
      {
        type: "compare",
        caption: "Las dos propagaciones que más vas a usar",
        columns: ["REQUIRED (por defecto)", "REQUIRES_NEW"],
        rows: [
          { label: "Qué hace", values: ["Se une a la transacción que ya existe, o crea una", "Pausa la actual y abre una independiente"] },
          { label: "Si falla el método interno", values: ["Se deshace todo, también lo de afuera", "Solo se deshace lo interno"] },
          { label: "Costo", values: ["Una conexión", "Una conexión más mientras dura"] },
          { label: "Uso típico", values: ["Casi todo", "Registro de auditoría que debe quedar aunque falle lo principal"] },
        ],
      },
      {
        type: "try",
        prompt: "Quieres registrar «intento de pago fallido» en una tabla de auditoría, aunque el pago falle y se haga rollback. ¿Qué propagación usarías para el método que guarda la auditoría, y en qué bean lo pondrías?",
        answer: "`@Transactional(propagation = Propagation.REQUIRES_NEW)` en un bean aparte, como `AuditoriaService`. Así el registro se confirma en su propia transacción aunque la del pago haga rollback. Tiene que estar en otro bean: si está en el mismo y lo llamas con `this`, el proxy no interviene.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`REQUIRES_NEW` usa una segunda conexión a la base mientras la primera sigue abierta. Con mucho tráfico, todas las peticiones pueden quedarse esperando una conexión libre. Úsalo solo cuando de verdad necesites independencia.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos `@Cacheable` funciona como esperas?",
        options: [
          "Sobre un método `private` del mismo servicio, para que nadie de afuera pueda saltarse la caché.",
          "Sobre un método público de `TarifasService`, llamado desde `ServicioPedidos`, que lo recibe por constructor.",
          "Sobre un método público de un objeto creado con `new TarifasService()` dentro del servicio de pedidos.",
        ],
        answer: 1,
        explanation: "`@Cacheable` también funciona con un proxy. Solo se aplica en un método que el proxy puede interceptar (no `private`), llamado desde otro bean, sobre un objeto que creó Spring.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API guarda datos con cuidado, pero cualquiera puede llamarla. En la próxima lección vas a ver cómo funciona Spring Security y cómo decidir quién puede usar cada endpoint.",
      },
    ],
    keyTakeaways: [
      "`@Transactional`, `@Cacheable` y `@Async` funcionan con un proxy que envuelve tu bean.",
      "El proxy no intercepta llamadas vía `this`, métodos `private` u objetos creados con `new`.",
      "Para arreglarlo, mueve el método a otro bean o usa `TransactionTemplate`.",
      "`REQUIRED` se une a la transacción actual; `REQUIRES_NEW` abre otra y consume una conexión más.",
    ],
  },
  // ───────────────────────── 18 ─────────────────────────
  {
    slug: "spring-security-filtros-y-reglas",
    title: "Spring Security: quién eres y qué puedes hacer",
    summary: "Cómo funciona la cadena de filtros de Spring Security, la diferencia entre 401 y 403, reglas por ruta con SecurityFilterChain y contraseñas con bcrypt.",
    skillId: "spring",
    level: "intermedio",
    minutes: 8,
    module: "Seguridad",
    objective: "configurar un `SecurityFilterChain` con rutas públicas, autenticadas y de administrador, y distinguir un 401 de un 403.",
    blocks: [
      {
        type: "p",
        text: "Cualquiera que conozca la dirección de tu API puede pedir `GET /api/v1/admin/reportes` y ver las ventas del día. Necesitas que el catálogo sea público, que los pedidos requieran iniciar sesión y que los reportes sean solo para administradores. Spring Security resuelve eso, pero antes tienes que entender dos preguntas distintas.",
      },
      {
        type: "term",
        term: "Autenticación",
        definition: "comprobar quién eres: con una contraseña, un token o una sesión. Responde la pregunta «¿quién hace esta petición?».",
      },
      {
        type: "term",
        term: "Autorización",
        definition: "decidir si quien ya se identificó puede hacer lo que pide. Responde «¿esta persona puede ver los reportes?».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En un edificio de oficinas, en la recepción muestras tu documento y te dan una tarjeta: eso es autenticación. Después, la tarjeta abre algunos pisos y otros no: eso es autorización. Que la tarjeta no abra el piso 10 no significa que no sepan quién eres.",
      },
      { type: "h2", text: "Una cadena de filtros antes de tus controladores" },
      {
        type: "term",
        term: "Filtro",
        definition: "un código que revisa cada petición HTTP antes de que llegue a tu controlador. Puede dejarla pasar, modificarla o cortarla con un error.",
      },
      {
        type: "diagram",
        caption: "Spring Security es una fila de filtros: si alguno corta, la petición ni siquiera llega a tu controlador.",
        layout: "flow",
        nodes: [
          { label: "Petición HTTP" },
          { label: "¿Quién eres?", sub: "lee token o sesión" },
          { label: "¿Puedes?", sub: "revisa las reglas", highlight: true },
          { label: "Tu controlador" },
        ],
      },
      {
        type: "p",
        text: "Con solo agregar `spring-boot-starter-security`, **todo** queda protegido con un usuario generado al arrancar. Parece molesto, pero es la base correcta: empiezas cerrado y abres a propósito lo que es público. Lo opuesto, abierto por defecto, termina siempre con algún endpoint olvidado.",
      },
      {
        type: "code",
        lang: "java",
        code: `@Configuration
class SecurityConfig {
    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.GET, "/api/v1/catalogo/**").permitAll()
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated())
            .httpBasic(Customizer.withDefaults())
            .build();
    }
}`,
        caption: "Las reglas se leen en orden: de la más específica a la más general.",
      },
      {
        type: "p",
        text: "Cada `requestMatchers` describe un grupo de rutas y qué se exige: `permitAll` (cualquiera), `hasRole(\"ADMIN\")` (un rol) o `authenticated` (haber iniciado sesión). `anyRequest().authenticated()` al final cierra todo lo que no mencionaste. `httpBasic` es el método de autenticación más simple; en la próxima lección lo cambiarás por tokens.",
      },
      {
        type: "check",
        question: "Pusiste `.anyRequest().authenticated()` **antes** de `.requestMatchers(\"/api/v1/catalogo/**\").permitAll()`. ¿Qué pasa?",
        options: [
          "Nada: Spring reordena las reglas automáticamente y aplica primero las más específicas, como el catálogo.",
          "Spring Security falla al arrancar: `anyRequest` tiene que ser la última regla, porque después ninguna otra se evaluaría.",
          "El catálogo queda público y lo demás protegido, porque `permitAll` siempre tiene prioridad sobre el resto.",
        ],
        answer: 1,
        explanation: "Las reglas se evalúan en orden y gana la primera que coincide. Como `anyRequest` coincide con todo, Spring Security detecta que las reglas siguientes nunca se aplicarían y se niega a arrancar. Por eso va siempre al final.",
      },
      { type: "h2", text: "401 y 403 no son lo mismo" },
      {
        type: "compare",
        caption: "Los dos errores de seguridad",
        columns: ["401 Unauthorized", "403 Forbidden"],
        rows: [
          { label: "Significa", values: ["No sé quién eres", "Sé quién eres y no tienes permiso"] },
          { label: "Ejemplo", values: ["Petición sin token o con token vencido", "Un repartidor pide `/admin/reportes`"] },
          { label: "Qué hace la app", values: ["Pide iniciar sesión de nuevo", "Muestra «no tienes acceso»"] },
        ],
      },
      { type: "h2", text: "Si guardas contraseñas" },
      {
        type: "p",
        text: "Si tu app gestiona sus propios usuarios, nunca guardes la contraseña tal cual. Guarda un **hash**: una transformación que no se puede revertir, lenta a propósito para frenar a quien intente adivinar. Spring trae `PasswordEncoderFactories.createDelegatingPasswordEncoder()`, que hoy usa bcrypt y guarda un prefijo como `{bcrypt}` para poder migrar de algoritmo en el futuro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No inventes tu propio sistema de seguridad ni tu propio cifrado. Usa lo que trae Spring Security. Y en el mensaje de error del login no digas si falló el usuario o la contraseña: eso ayuda a un atacante a descubrir qué cuentas existen.",
      },
      {
        type: "try",
        prompt: "Escribe las reglas para tu app de delivery: el catálogo y `POST /api/v1/registro` son públicos; `/api/v1/repartidores/**` es solo para el rol REPARTIDOR; el resto requiere sesión.",
        answer: "En orden: `.requestMatchers(HttpMethod.GET, \"/api/v1/catalogo/**\").permitAll()`, `.requestMatchers(HttpMethod.POST, \"/api/v1/registro\").permitAll()`, `.requestMatchers(\"/api/v1/repartidores/**\").hasRole(\"REPARTIDOR\")` y al final `.anyRequest().authenticated()`.",
      },
      {
        type: "check",
        question: "Un usuario con sesión iniciada, pero sin rol ADMIN, pide `GET /api/v1/admin/reportes`. ¿Qué responde Spring Security?",
        options: [
          "401, porque no es administrador y no tiene acceso.",
          "403, porque sabe quién es pero no tiene el permiso.",
          "404, para ocultar que la ruta de administración existe.",
        ],
        answer: 1,
        explanation: "La autenticación funcionó: Spring sabe quién es. Falla la autorización, y eso es un 403. Un 401 significaría que no se pudo identificar a quien pide.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las apps móviles y las webs modernas no mandan usuario y contraseña en cada petición: mandan un token. En la próxima lección vas a proteger tu API con JWT y a entender cuándo hace falta la protección CSRF.",
      },
    ],
    keyTakeaways: [
      "Autenticación es saber quién eres; autorización, qué puedes hacer.",
      "Spring Security es una cadena de filtros que corre antes de tus controladores y protege todo por defecto.",
      "En `SecurityFilterChain` las reglas van de la más específica a la más general, con `anyRequest` al final.",
      "401 es «no sé quién eres» y 403 «no tienes permiso»; las contraseñas se guardan con bcrypt.",
    ],
  },
  // ───────────────────────── 19 ─────────────────────────
  {
    slug: "spring-security-jwt-y-csrf",
    title: "Proteger la API con JWT y entender CSRF",
    summary: "Valida tokens JWT como resource server, autoriza por método con @PreAuthorize, evita que un usuario vea datos ajenos y decide cuándo necesitas CSRF.",
    skillId: "spring",
    level: "avanzado",
    minutes: 9,
    module: "Seguridad",
    objective: "configurar tu API como resource server que valida JWT, verificar que cada recurso pertenece a quien lo pide y decidir si necesitas protección CSRF.",
    blocks: [
      {
        type: "p",
        text: "Tu app de delivery tiene app móvil, web y un panel para locales. Cada uno no debería guardar contraseñas ni mandarlas en cada pedido. Lo habitual es que un servicio especializado inicie la sesión y entregue un token, y que tu API solo verifique ese token en cada petición.",
      },
      {
        type: "term",
        term: "JWT",
        definition: "un token (JSON Web Token) con datos sobre el usuario, como su id y sus roles, firmado digitalmente por quien lo emitió. Cualquiera puede leerlo, pero nadie puede modificarlo sin que la firma deje de coincidir.",
      },
      {
        type: "term",
        term: "Servidor de autorización",
        definition: "el servicio que inicia la sesión de los usuarios y emite los tokens, como Keycloak, Auth0, Okta o Entra ID. Tu API no maneja contraseñas: confía en sus firmas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un JWT es como una pulsera de un festival. La entrega la boletería después de revisar tu entrada; los guardias de cada escenario solo miran la pulsera, sin llamar a la boletería. El límite de la analogía: un JWT no se puede «cortar» antes de que venza, por eso se emiten con vencimientos cortos.",
      },
      { type: "h2", text: "Tu API como resource server" },
      {
        type: "code",
        lang: "yaml",
        code: `spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://auth.delivery.example.com/realms/delivery`,
        caption: "Requiere spring-boot-starter-oauth2-resource-server.",
      },
      {
        type: "p",
        text: "Con esa propiedad, Spring descarga del emisor sus claves públicas y valida cada token localmente: la firma, que lo emitió quien dice y que no esté vencido. Si algo falla, responde 401 sin llegar a tu código. En la configuración de seguridad lo activas así:",
      },
      {
        type: "code",
        lang: "java",
        code: `@Bean
SecurityFilterChain api(HttpSecurity http) throws Exception {
    return http
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated())
        .oauth2ResourceServer(oauth -> oauth.jwt(Customizer.withDefaults()))
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .csrf(csrf -> csrf.disable())    // API sin cookies: ver más abajo
        .build();
}`,
      },
      {
        type: "p",
        text: "`STATELESS` significa que el servidor no guarda sesiones: cada petición trae su token en la cabecera `Authorization: Bearer ...` y se valida desde cero. Eso permite tener varias copias de tu API sin compartir nada entre ellas.",
      },
      {
        type: "check",
        question: "Un atacante toma un JWT válido de un usuario común y cambia el rol a ADMIN dentro del token. ¿Qué pasa cuando lo envía a tu API?",
        options: [
          "Entra como administrador, porque el token dice ADMIN y Spring confía en lo que trae.",
          "Recibe 401: al cambiar el contenido, la firma ya no coincide y Spring rechaza el token.",
          "Recibe 403, porque tu API consulta la base en cada pedido y ve que el usuario no es admin.",
        ],
        answer: 1,
        explanation: "La firma cubre todo el contenido del token. Modificar cualquier dato invalida la firma, y sin la clave privada del emisor el atacante no puede volver a firmarlo. Por eso tu API puede confiar en los datos del token sin consultar nada.",
      },
      { type: "h2", text: "El riesgo que las reglas por ruta no ven" },
      {
        type: "p",
        text: "La regla `authenticated()` deja pasar a cualquier usuario con token. Si un cliente pide `GET /api/v1/pedidos/58` y tu código hace `findById(58)`, verá el pedido de otra persona. Ese error se llama **IDOR** y es de los más comunes en APIs reales.",
      },
      {
        type: "code",
        lang: "java",
        code: `@GetMapping("/api/v1/pedidos/{id}")
PedidoResponse obtener(@PathVariable long id, @AuthenticationPrincipal Jwt jwt) {
    long clienteId = Long.parseLong(jwt.getClaimAsString("cliente_id"));
    return servicio.buscarDe(clienteId, id);   // usa findByIdAndClienteId
}

@PreAuthorize("hasRole('ADMIN')")              // regla en el método del servicio
public void reembolsar(long pedidoId) { /* ... */ }`,
        caption: "@PreAuthorize requiere @EnableMethodSecurity en una clase de configuración.",
      },
      {
        type: "p",
        text: "`@AuthenticationPrincipal Jwt jwt` te da el token ya validado. El id del cliente sale del token, nunca de un parámetro que envía el usuario. `@PreAuthorize` pone una regla sobre un método concreto, útil cuando la misma operación se llama desde varios lugares.",
      },
      { type: "h2", text: "CSRF: cuándo sí y cuándo no" },
      {
        type: "p",
        text: "El ataque **CSRF** aprovecha que el navegador adjunta las cookies de tu dominio a cualquier petición, aunque la inicie una página maliciosa. Si tu app usa sesión en cookie, una web ajena podría hacer que el navegador de tu usuario envíe «transferir dinero» con su sesión. Spring Security activa la protección CSRF por defecto.",
      },
      {
        type: "compare",
        caption: "Cuándo necesitas protección CSRF",
        columns: ["Sesión en cookie", "Token en la cabecera Authorization"],
        rows: [
          { label: "Quién la envía", values: ["El navegador, automáticamente", "Tu código, a propósito"] },
          { label: "Riesgo CSRF", values: ["Sí: una web ajena puede provocar el envío", "No: una web ajena no puede agregar la cabecera"] },
          { label: "Qué hacer", values: ["Dejar CSRF activado", "Se puede desactivar"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si tu frontend corre en otro dominio, configura CORS (la lista de sitios web que el navegador deja llamar a tu API) con los orígenes exactos. Nunca uses `*` junto con credenciales. Y guardar el token en `localStorage` lo expone a cualquier script de la página: si un atacante logra inyectar uno (un ataque XSS), lo roba.",
      },
      {
        type: "try",
        prompt: "Tu panel para locales es una web tradicional que inicia sesión con una cookie de sesión. Tu app móvil usa JWT en la cabecera. ¿Desactivarías CSRF en las dos?",
        answer: "No. En el panel con cookie de sesión, CSRF debe seguir activado, porque el navegador manda la cookie solo. En la API que usa la app móvil con `Authorization: Bearer`, se puede desactivar. Si conviven en la misma app, se usan dos `SecurityFilterChain` distintas, cada una para sus rutas.",
      },
      {
        type: "check",
        question: "¿Cuál de estos endpoints tiene un riesgo de IDOR?",
        options: [
          "`GET /api/v1/catalogo/12`, público, que muestra un producto.",
          "`GET /api/v1/facturas/{id}`, que exige token y busca con `findById(id)`.",
          "`GET /api/v1/facturas/{id}`, que busca con `findByIdAndClienteId(id, clienteDelToken)`.",
        ],
        answer: 1,
        explanation: "Exigir token no basta: cualquier usuario autenticado podría probar ids hasta encontrar facturas ajenas. El catálogo es público a propósito, y la tercera opción filtra por el dueño que viene del token validado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una API completa y protegida. Para cambiarla sin miedo necesitas tests que te avisen cuando algo se rompe. En la próxima lección vas a escribir tests rápidos, desde la lógica pura hasta la capa web.",
      },
    ],
    keyTakeaways: [
      "Como resource server, tu API valida la firma, el emisor y el vencimiento de cada JWT sin guardar sesiones.",
      "Toma la identidad del token validado y filtra por dueño en las consultas para evitar IDOR.",
      "`@PreAuthorize` agrega reglas en métodos concretos con `@EnableMethodSecurity`.",
      "CSRF es necesario con cookies de sesión; con tokens en la cabecera se puede desactivar.",
    ],
  },
  // ───────────────────────── 20 ─────────────────────────
  {
    slug: "spring-testing-unitarios-y-slices",
    title: "Tests rápidos: unitarios y slices con @WebMvcTest",
    summary: "Prueba la lógica sin Spring en milisegundos y la capa web con @WebMvcTest, MockMvc y @MockitoBean, sin base de datos ni servidor.",
    skillId: "spring",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "escribir un test unitario de un servicio sin Spring y un test `@WebMvcTest` que verifica códigos de estado y JSON de un controlador.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo tiene una suite de tests en la que cada uno arranca la app entera. Tarda doce minutos, así que nadie la corre antes de subir cambios. Los errores aparecen en producción. El problema no es tener tests, sino que cada test cargue mucho más de lo que necesita.",
      },
      {
        type: "term",
        term: "Test unitario",
        definition: "un test que prueba una sola clase aislada, reemplazando sus dependencias por versiones falsas. Corre en milisegundos.",
      },
      {
        type: "term",
        term: "Mock",
        definition: "un objeto falso que imita a una dependencia: le dices qué responder y después puedes comprobar cómo lo llamaron. En Java se crean con Mockito.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Probar un servicio sin Spring es como probar el motor de un auto en un banco de pruebas: no necesitas carrocería, ruedas ni ruta. Los tests de la app entera son la prueba en ruta: valen mucho, pero son lentos y caros, así que haces pocas.",
      },
      { type: "h2", text: "Unitarios: sin Spring" },
      {
        type: "code",
        lang: "java",
        code: `class ServicioPedidosTest {
    PedidoRepository repo = mock(PedidoRepository.class);
    InventarioService inventario = mock(InventarioService.class);
    ServicioPedidos servicio = new ServicioPedidos(repo, inventario);
    @Test
    void confirmarCambiaElEstado() {
        Pedido p = Pedido.pendiente(42L);
        when(repo.findById(42L)).thenReturn(Optional.of(p));

        servicio.confirmar(42L);

        assertThat(p.estado()).isEqualTo(EstadoPedido.CONFIRMADO);
        verify(inventario).descontar(p.lineas());
    }
}`,
      },
      {
        type: "p",
        text: "Gracias a la inyección por constructor, el servicio se crea con `new` y mocks. `when(...).thenReturn(...)` define qué responde el repositorio falso; `assertThat` comprueba el resultado y `verify` confirma que se llamó al inventario. No hay Spring, ni base, ni red. Estos tests deberían ser la mayoría.",
      },
      {
        type: "check",
        question: "¿Qué cosa **no** puede detectar el test unitario de arriba?",
        options: [
          "Que `confirmar` no cambie el estado del pedido después de validar el pago.",
          "Que el endpoint responda 404 en lugar de 200 cuando el pedido no existe.",
          "Que `confirmar` se olvide de descontar el inventario.",
        ],
        answer: 1,
        explanation: "El test unitario prueba la lógica del servicio, no la traducción a HTTP. Los códigos de estado, las rutas y el JSON se prueban en la capa web, que es lo que viene ahora.",
      },
      { type: "h2", text: "Slices: cargar solo la capa web" },
      {
        type: "term",
        term: "Test slice",
        definition: "un test que arranca solo una «rebanada» de Spring, por ejemplo la capa web, sin servicios reales ni base de datos. Es más rápido que arrancar la app entera.",
      },
      {
        type: "code",
        lang: "java",
        code: `@WebMvcTest(PedidoController.class)
class PedidoControllerTest {
    @Autowired MockMvc mvc;
    @MockitoBean ServicioPedidos servicio;     // reemplaza al bean real por un mock

    @Test
    void devuelve404SiNoExiste() throws Exception {
        when(servicio.buscar(99L)).thenThrow(new PedidoNoEncontrado(99L));

        mvc.perform(get("/api/v1/pedidos/99"))
           .andExpect(status().isNotFound())
           .andExpect(jsonPath("$.title").value("Pedido no encontrado"));
    }
}`,
        caption: "En Spring Boot 4 necesitas spring-boot-starter-webmvc-test con scope test.",
      },
      {
        type: "p",
        text: "`@WebMvcTest` carga tus controladores, tu manejador de errores, la conversión a JSON y la seguridad, pero no los servicios. `@MockitoBean` pone un mock en lugar de `ServicioPedidos`. `MockMvc` simula peticiones HTTP sin abrir un puerto, y `jsonPath` revisa campos del JSON de respuesta.",
      },
      {
        type: "list",
        items: [
          "`@WebMvcTest`: rutas, validación, códigos de estado, JSON y reglas de seguridad.",
          "`@DataJpaTest`: entidades, repositorios y consultas (lo verás en la próxima lección).",
          "`@JsonTest`: solo la conversión de tus DTOs a JSON.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "En código anterior a Spring Boot 3.4 verás `@MockBean`. Fue reemplazado por `@MockitoBean`, que hace lo mismo. Para probar reglas de seguridad, `spring-security-test` permite simular un usuario con `@WithMockUser` o un token con `jwt()`.",
      },
      {
        type: "try",
        prompt: "Escribe (en palabras o en código) un test `@WebMvcTest` que compruebe que `POST /api/v1/pedidos` con un cuerpo sin `clienteId` responde 400.",
        answer: "`mvc.perform(post(\"/api/v1/pedidos\").contentType(MediaType.APPLICATION_JSON).content(\"{\\\"productos\\\": [1]}\")).andExpect(status().isBadRequest());`. No hace falta configurar el mock: la validación rechaza el cuerpo antes de llamar al servicio.",
      },
      {
        type: "check",
        question: "Quieres probar que un repartidor recibe 403 al pedir `/api/v1/admin/reportes`. ¿Qué tipo de test conviene?",
        options: [
          "Un test unitario del servicio de reportes.",
          "Un `@WebMvcTest` con un usuario simulado con rol REPARTIDOR.",
          "Uno que arranque la app completa con una base de datos real.",
        ],
        answer: 1,
        explanation: "Las reglas de seguridad viven en la capa web, y `@WebMvcTest` la carga junto con Spring Security. El test unitario no pasa por los filtros, y arrancar la app completa con base real es mucho más lento sin aportar nada aquí.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Falta probar lo que más falla en producción: las consultas y las migraciones contra una base de datos real. En la próxima lección vas a usar Testcontainers para eso.",
      },
    ],
    keyTakeaways: [
      "La lógica se prueba sin Spring, con `new` y mocks: son los tests más rápidos y deberían ser mayoría.",
      "`@WebMvcTest` carga solo la capa web y prueba rutas, validación, JSON y seguridad.",
      "`@MockitoBean` reemplaza un bean real por un mock dentro del test.",
      "En Spring Boot 4 cada módulo tiene su starter de test, como `spring-boot-starter-webmvc-test`.",
    ],
  },
  // ───────────────────────── 21 ─────────────────────────
  {
    slug: "spring-testing-integracion-testcontainers",
    title: "Tests con base real: Testcontainers y @SpringBootTest",
    summary: "Prueba repositorios y migraciones contra un PostgreSQL real con Testcontainers, usa @SpringBootTest para pocos flujos completos y acelera la suite.",
    skillId: "spring",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "escribir un test `@DataJpaTest` contra una base real con Testcontainers y decidir qué flujos merecen un `@SpringBootTest`.",
    blocks: [
      {
        type: "p",
        text: "Tus tests de repositorio pasan en verde con H2, una base en memoria. En producción, con PostgreSQL, una consulta falla porque usa una función que H2 interpreta distinto. Los tests te dieron confianza falsa: probaban contra una base que no es la tuya.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "un programa empaquetado con todo lo que necesita para correr, aislado del resto de tu computadora. Con Docker puedes levantar un PostgreSQL real en segundos y borrarlo después.",
      },
      {
        type: "term",
        term: "Testcontainers",
        definition: "una librería que, durante los tests, levanta contenedores con servicios reales (bases de datos, colas, caches) y los elimina al terminar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Probar con H2 es como ensayar una obra de teatro en tu living: sirve para aprender la letra, pero no te enteras de que el escenario real tiene una columna en el medio. Testcontainers te presta el escenario real para cada ensayo.",
      },
      { type: "h2", text: "Un repositorio contra PostgreSQL real" },
      {
        type: "code",
        lang: "java",
        code: `@DataJpaTest
@Testcontainers
class PedidoRepositoryTest {
    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:17-alpine");

    @Autowired PedidoRepository repo;

    @Test
    void encuentraSoloLosPedidosDelCliente() {
        // guardar pedidos de dos clientes y verificar findByIdAndClienteId...
    }
}`,
        caption: "Necesitas Docker en tu máquina y en el CI.",
      },
      {
        type: "p",
        text: "`@DataJpaTest` carga solo lo de JPA: entidades, repositorios y Flyway. `@Container` levanta PostgreSQL antes de los tests. `@ServiceConnection` le pasa a Spring la dirección y la contraseña del contenedor, sin que escribas nada. Como esa base viene de un contenedor, `@DataJpaTest` no la cambia por una en memoria. En tutoriales viejos verás además `@AutoConfigureTestDatabase(replace = Replace.NONE)`: con `@ServiceConnection` ya no hace falta.",
      },
      {
        type: "p",
        text: "Hay un beneficio extra: como Flyway corre al arrancar, cada ejecución aplica tus migraciones sobre una base vacía. Si un script tiene un error, el test falla en tu compu y no en el despliegue. Cada test corre en una transacción que se deshace al final, así que no se ensucian entre sí.",
      },
      {
        type: "check",
        question: "¿Cuál es la principal ventaja de Testcontainers frente a H2 para probar repositorios?",
        options: [
          "Que los tests corren más rápido, porque cada contenedor arranca en memoria y no escribe nada al disco.",
          "Que pruebas contra el mismo motor de base que usas en producción, con sus tipos, funciones y restricciones reales.",
          "Que no hace falta tener Docker instalado, porque Testcontainers trae su propia base embebida en el JAR.",
        ],
        answer: 1,
        explanation: "Testcontainers es algo más lento que H2 y necesita Docker. Lo que gana es fidelidad: las consultas, las migraciones y las restricciones se comportan como en producción, así que los errores aparecen en el test.",
      },
      { type: "h2", text: "@SpringBootTest: pocos y para lo crítico" },
      {
        type: "p",
        text: "`@SpringBootTest` arranca la app completa: controladores, servicios, seguridad y base. Es el test más cercano a la realidad y también el más lento. Resérvalo para unos pocos flujos de punta a punta, como «crear un pedido, confirmarlo y verificar el stock».",
      },
      {
        type: "diagram",
        caption: "Muchos tests rápidos abajo, pocos tests completos arriba. Cada nivel prueba lo que los otros no ven.",
        layout: "nested",
        root: {
          label: "Suite de tests",
          children: [
            { label: "Unitarios", sub: "cientos · milisegundos" },
            { label: "Slices", sub: "@WebMvcTest, @DataJpaTest" },
            { label: "@SpringBootTest", sub: "pocos · flujos críticos", highlight: true },
          ],
        },
      },
      {
        type: "callout",
        tone: "tip",
        text: "Spring reutiliza el contexto entre clases de test con la misma configuración. Cada combinación distinta de `@MockitoBean`, perfiles o propiedades crea un contexto nuevo, y cada uno cuesta segundos. Una clase base común para los tests de integración acelera mucho la suite.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Evita `@DirtiesContext`: obliga a reconstruir Spring y multiplica el tiempo de la suite. Si los tests se pisan los datos, límpialos entre tests en lugar de reiniciar todo.",
      },
      {
        type: "try",
        prompt: "Tu suite tiene 300 tests y tarda 15 minutos porque casi todos usan `@SpringBootTest`. Propón cómo repartirlos.",
        answer: "Pasar a unitarios todo lo que prueba reglas de negocio (la mayoría). Mover a `@WebMvcTest` lo que prueba rutas, validación y códigos de estado, y a `@DataJpaTest` con Testcontainers lo que prueba consultas. Dejar `@SpringBootTest` solo para un puñado de flujos críticos, con una configuración común para que reutilicen el contexto.",
      },
      {
        type: "check",
        question: "¿Qué tipo de test elegirías para verificar una consulta `@Query` con `group by` sobre PostgreSQL?",
        options: [
          "Un test unitario con un mock del repositorio.",
          "Un `@DataJpaTest` con Testcontainers.",
          "Un `@WebMvcTest` del controlador que la usa.",
        ],
        answer: 1,
        explanation: "Con un mock del repositorio, la consulta ni siquiera se ejecuta. El `@WebMvcTest` tampoco toca la base. Para saber si la consulta es correcta hay que correrla contra el motor real, y eso hace `@DataJpaTest` con Testcontainers.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app está probada. Ahora vas a ver por qué una app que vuela en tu compu puede arrastrarse con tráfico real, y los ajustes que más impacto tienen en el rendimiento de Spring.",
      },
    ],
    keyTakeaways: [
      "Probar con H2 da falsa confianza; Testcontainers levanta la base real en un contenedor.",
      "`@ServiceConnection` conecta Spring al contenedor sin configuración manual.",
      "Tus migraciones de Flyway se prueban en cada ejecución de `@DataJpaTest`.",
      "Usa `@SpringBootTest` solo en pocos flujos críticos y cuida la reutilización del contexto.",
    ],
  },
  // ───────────────────────── 22 ─────────────────────────
  {
    slug: "spring-rendimiento-n-mas-1-y-conexiones",
    title: "Rendimiento: N+1, conexiones e hilos virtuales",
    summary: "Detecta y corrige el problema N+1, desactiva open-in-view, entiende el pool de conexiones y activa hilos virtuales y caché con criterio.",
    skillId: "spring",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "detectar consultas N+1 y corregirlas con `JOIN FETCH` o proyecciones, y explicar por qué el pool de conexiones suele ser el límite real.",
    blocks: [
      {
        type: "p",
        text: "La pantalla «mis pedidos» tarda 4 segundos en producción. En tu compu responde al instante. Activas el log de SQL y ves 101 consultas para mostrar una lista de 100 pedidos. No escribiste ningún bucle de consultas: lo hizo Hibernate por ti, en silencio.",
      },
      {
        type: "term",
        term: "Problema N+1",
        definition: "cuando para mostrar N elementos se hace 1 consulta para la lista y luego 1 consulta más por cada elemento, para cargar una relación. 100 pedidos, 101 consultas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ir al supermercado con una lista de 100 productos y volver a casa después de comprar cada uno. Cada viaje es corto, pero 100 viajes suman. Lo sensato es comprar todo en un solo viaje: eso hace un `JOIN FETCH`.",
      },
      { type: "h2", text: "De dónde sale y cómo se arregla" },
      {
        type: "p",
        text: "La relación `cliente` es `LAZY`, como debe ser. Cargas 100 pedidos con una consulta y luego, al armar los DTOs, llamas a `pedido.getCliente().getNombre()`. Cada una de esas llamadas dispara una consulta. Cambiar a `EAGER` no lo soluciona: solo traslada el costo a todas las consultas de pedidos.",
      },
      {
        type: "code",
        lang: "java",
        code: `// Opción 1: traer la relación en la misma consulta
@Query("select p from Pedido p join fetch p.cliente where p.estado = :estado")
List<Pedido> conCliente(@Param("estado") EstadoPedido estado);

// Opción 2: lo mismo, declarado sobre una consulta derivada
@EntityGraph(attributePaths = "cliente")
List<Pedido> findByEstado(EstadoPedido estado);

// Opción 3: solo las columnas que la pantalla necesita, directo a un record
@Query("select new com.delivery.PedidoListado(p.id, c.nombre, p.totalCentavos) " +
       "from Pedido p join p.cliente c where p.estado = :estado")
List<PedidoListado> listado(@Param("estado") EstadoPedido estado);`,
      },
      {
        type: "p",
        text: "Las tres hacen una sola consulta. `join fetch` y `@EntityGraph` traen las entidades con su relación ya cargada. La proyección a un record es la más liviana para listados: trae solo tres columnas y no crea entidades que Hibernate tenga que vigilar.",
      },
      {
        type: "check",
        question: "Ves en el log 1 consulta de pedidos y luego 50 consultas iguales a la tabla `productos`, una por pedido. ¿Qué haces?",
        options: [
          "Cambiar la relación a `EAGER` para que los productos se carguen siempre, en cualquier consulta de pedidos.",
          "Traer los productos en la misma consulta con `join fetch` o `@EntityGraph`, o usar una proyección con lo necesario.",
          "Agregar más memoria al servidor y un índice en `productos`, para que las 50 consultas vayan más rápido.",
        ],
        answer: 1,
        explanation: "Es un N+1 clásico. `EAGER` lo traslada a todas las consultas, y la memoria no cambia la cantidad de viajes a la base. La solución es cargar la relación en una sola consulta cuando realmente se necesita.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Spring Boot activa `spring.jpa.open-in-view` por defecto y lo advierte al arrancar. Mantiene la conexión a la base abierta hasta que se escribe la respuesta, así que convertir a JSON puede disparar N+1 ocultos. En APIs, ponlo en `false` y carga lo necesario dentro del servicio.",
      },
      { type: "h2", text: "El pool de conexiones es el cuello de botella" },
      {
        type: "term",
        term: "Pool de conexiones",
        definition: "un grupo de conexiones a la base ya abiertas que la app reutiliza, porque abrir una nueva cada vez es lento. Spring Boot usa HikariCP, que por defecto tiene 10.",
      },
      {
        type: "p",
        text: "Si cada pedido HTTP retiene una conexión 2 segundos (por un N+1, o una transacción que espera a una API externa), con 10 conexiones atiendes como mucho 5 pedidos por segundo. El resto espera. Agrandar el pool ayuda poco: la base también tiene un límite de conexiones. Lo que funciona es usarlas menos tiempo.",
      },
      {
        type: "term",
        term: "Hilos virtuales",
        definition: "hilos muy livianos de Java 21 en adelante. Permiten atender miles de pedidos que esperan a la red o a la base sin gastar un hilo pesado por cada uno.",
      },
      {
        type: "p",
        text: "Con `spring.threads.virtual.enabled=true`, Tomcat atiende cada pedido en un hilo virtual. Tu app soporta muchas más esperas simultáneas con el mismo código. Pero ojo: si cada pedido necesita la base, sigues limitado por las 10 conexiones. Los hilos virtuales no arreglan consultas lentas, solo esperas baratas.",
      },
      {
        type: "try",
        prompt: "Activas hilos virtuales y ahora llegan 2.000 pedidos simultáneos al endpoint de pedidos, que usa la base. El pool tiene 10 conexiones. ¿Qué observas en la métrica `hikaricp.connections.pending` y qué conclusión sacas?",
        answer: "Verías muchas conexiones pendientes: cientos de pedidos esperando una de las 10. La conclusión es que el límite real es la base, no los hilos. Hay que acortar el tiempo de cada consulta y transacción (corregir N+1, sacar llamadas externas de la transacción) o usar caché para no ir a la base.",
      },
      {
        type: "p",
        text: "Para datos que se leen mucho y cambian poco, como las tarifas de envío, `@Cacheable(\"tarifas\")` guarda el resultado del método y evita ir a la base. Usa un proveedor con vencimiento y tamaño máximo (Caffeine en memoria, o Redis si varias copias de la app deben compartirla) e invalida con `@CacheEvict` al modificar.",
      },
      {
        type: "check",
        question: "Antes de optimizar, ¿qué conviene hacer?",
        options: [
          "Activar todas las optimizaciones conocidas por las dudas, empezando por cachear cada endpoint y cada consulta.",
          "Medir: tiempos por endpoint, cantidad de consultas y conexiones pendientes, para saber dónde está el problema real.",
          "Reescribir el servicio en programación reactiva, que es más rápida en cualquier tipo de carga.",
        ],
        answer: 1,
        explanation: "Sin medir, es fácil optimizar lo que no importa. Actuator y Micrometer te dan tiempos por endpoint (`http.server.requests`) y el estado del pool. Con esos datos sabes si el problema es la base, una API externa o tu propio código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Acabas de ver métricas como `http.server.requests` y `hikaricp.connections.pending`. En la próxima lección vas a ver de dónde salen: Actuator, health checks, métricas y trazas para saber qué pasa en producción.",
      },
    ],
    keyTakeaways: [
      "N+1 es una consulta por elemento al cargar una relación; se corrige con `JOIN FETCH`, `@EntityGraph` o proyecciones.",
      "`EAGER` no es la solución, y `open-in-view` conviene desactivarlo en APIs.",
      "El pool de conexiones suele ser el límite real: usa cada conexión el menor tiempo posible.",
      "Los hilos virtuales abaratan las esperas, pero no arreglan consultas lentas; mide antes de optimizar.",
    ],
  },
  // ───────────────────────── 23 ─────────────────────────
  {
    slug: "spring-actuator-y-observabilidad",
    title: "Actuator y observabilidad: saber qué pasa en producción",
    summary: "Health checks de liveness y readiness, qué endpoints de Actuator exponer, métricas con Micrometer, trazas y logs estructurados.",
    skillId: "spring",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "configurar Actuator con health checks seguros, exponer métricas para Prometheus y explicar qué aporta cada señal: logs, métricas y trazas.",
    blocks: [
      {
        type: "p",
        text: "Son las 21:00 de un viernes y los pedidos no avanzan. ¿La app está caída o lenta? ¿Es la base, el proveedor de pagos o tu código? Si la única forma de saberlo es conectarse al servidor y leer el log a mano, vas a perder la noche. Una app en producción tiene que poder contar cómo está.",
      },
      {
        type: "term",
        term: "Observabilidad",
        definition: "la capacidad de entender qué pasa dentro de tu app mirando lo que emite hacia afuera: logs, métricas y trazas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el tablero de un auto. El velocímetro y la temperatura son las métricas; la luz de «revisar motor» es el health check; y el informe del mecánico, que reconstruye qué pasó en un viaje, se parece a una traza. Sin tablero, te enteras del problema cuando el auto se detiene.",
      },
      { type: "h2", text: "Actuator y los health checks" },
      {
        type: "code",
        lang: "yaml",
        code: `management:
  endpoints:
    web:
      exposure:
        include: health,info,prometheus   # solo lo necesario
  endpoint:
    health:
      probes:
        enabled: true
      show-details: when-authorized
  server:
    port: 8081                            # puerto interno, no público`,
        caption: "Requiere spring-boot-starter-actuator.",
      },
      {
        type: "p",
        text: "**Actuator** agrega endpoints operativos a tu app. El más importante es `/actuator/health`, que responde si la app está sana. Con las probes activadas aparecen dos variantes que usan plataformas como Kubernetes para decidir qué hacer con cada copia de tu app.",
      },
      {
        type: "compare",
        caption: "Las dos preguntas que la plataforma le hace a tu app",
        columns: ["Liveness", "Readiness"],
        rows: [
          { label: "Pregunta", values: ["¿Sigue viva o hay que reiniciarla?", "¿Puede recibir tráfico ahora?"] },
          { label: "Si dice que no", values: ["La plataforma la reinicia", "Deja de mandarle pedidos, sin reiniciar"] },
          { label: "¿Incluye la base de datos?", values: ["No", "Puede incluirla"] },
        ],
      },
      {
        type: "check",
        question: "La base de datos se cae y tu liveness incluye un chequeo de la base. ¿Qué pasa?",
        options: [
          "Nada grave: la plataforma espera a que vuelva la base y mientras tanto deja las copias como están.",
          "Todas las copias fallan el liveness y la plataforma las reinicia una y otra vez, sin arreglar la base y empeorándolo.",
          "La base se reinicia automáticamente, porque el liveness de la app también controla el contenedor de la base.",
        ],
        answer: 1,
        explanation: "Reiniciar tu app no arregla la base caída. Si liveness depende de la base, la plataforma entra en un ciclo de reinicios. Las dependencias externas van en readiness, que solo saca la copia del tráfico mientras tanto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca expongas `include: \"*\"` en producción. Endpoints como `env`, `heapdump` o `loggers` muestran configuración, contenido de la memoria o permiten cambiar la app en caliente. Expón solo lo necesario, en un puerto interno, y protege lo demás con Spring Security.",
      },
      { type: "h2", text: "Métricas, trazas y logs" },
      {
        type: "term",
        term: "Métrica",
        definition: "un número que se mide a lo largo del tiempo, como pedidos por segundo, tiempo de respuesta o conexiones ocupadas. Sirve para ver tendencias y disparar alertas.",
      },
      {
        type: "p",
        text: "Spring Boot usa **Micrometer** para las métricas y registra solas las de la JVM, las de HTTP (`http.server.requests`, con tiempos por endpoint) y las del pool de conexiones. Con `micrometer-registry-prometheus`, el endpoint `/actuator/prometheus` las deja listas para Prometheus y Grafana, dos herramientas muy usadas para guardar métricas y graficarlas.",
      },
      {
        type: "code",
        lang: "java",
        code: `@Service
class ServicioPagos {
    private final Counter rechazos;

    ServicioPagos(MeterRegistry registry) {
        this.rechazos = Counter.builder("pagos.rechazados")
                .tag("proveedor", "acme")        // etiqueta con pocos valores posibles
                .register(registry);
    }

    void registrarRechazo() { rechazos.increment(); }
}`,
        caption: "Una métrica propia del negocio: cuántos pagos rechaza el proveedor.",
      },
      {
        type: "p",
        text: "Las **trazas** siguen un pedido a través de varios servicios con un identificador único, el *trace id*. Spring Boot 4 trae `spring-boot-starter-opentelemetry` para exportarlas, y agrega el trace id a cada línea de log. Así, desde un error en el log saltas a la traza completa. Con `logging.structured.format.console`, los logs salen en JSON y se buscan por campo.",
      },
      {
        type: "try",
        prompt: "Quieres medir los pagos rechazados por cliente y propones la etiqueta `.tag(\"clienteId\", id)`. ¿Por qué es mala idea? ¿Qué etiqueta usarías?",
        answer: "Cada valor distinto de una etiqueta crea una serie de datos nueva. Con un id por cliente tendrías millones de series y saturarías el sistema de métricas. Usa etiquetas con pocos valores posibles, como proveedor, moneda o motivo de rechazo. Para investigar un cliente concreto, usa los logs o las trazas.",
      },
      {
        type: "check",
        question: "Un cliente dice que su pago de las 20:14 falló. ¿Qué señal te ayuda más a reconstruir qué pasó con ese pedido puntual?",
        options: [
          "La métrica de pagos rechazados por minuto, filtrada justo en el minuto de las 20:14.",
          "Los logs y la traza de ese pedido, encontrados por su trace id o el id del pedido.",
          "El health check de liveness de ese momento, que dice si la app estaba viva.",
        ],
        answer: 1,
        explanation: "Las métricas muestran tendencias generales, no casos individuales, y el health check solo dice si la app está viva. Para un caso puntual necesitas los logs de ese pedido y su traza, que muestra por qué servicios pasó y dónde falló.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo mirar tu app en producción. Falta llevarla hasta ahí: empaquetarla, desplegarla de forma segura y conocer los errores que más se repiten en equipos que usan Spring.",
      },
    ],
    keyTakeaways: [
      "Actuator agrega health checks y endpoints operativos; expón solo `health`, `info` y `prometheus`.",
      "Liveness decide reinicios y no debe depender de la base; readiness decide si recibe tráfico.",
      "Micrometer registra métricas de HTTP, JVM y pool; usa etiquetas con pocos valores posibles.",
      "Trazas y logs estructurados con trace id permiten reconstruir un pedido puntual.",
    ],
    practice: ["spring-application-yml-perfiles"],
  },
  // ───────────────────────── 24 ─────────────────────────
  {
    slug: "spring-despliegue-y-errores-comunes",
    title: "Desplegar Spring Boot y los errores más comunes",
    summary: "Empaqueta tu app en una imagen de contenedor, configúrala para apagarse en orden y repasa los errores que más se repiten en equipos con Spring.",
    skillId: "spring",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "construir una imagen de contenedor para una app Spring Boot, prepararla para producción y reconocer los errores más comunes antes de que lleguen ahí.",
    blocks: [
      {
        type: "p",
        text: "Tu app funciona y está probada. Ahora tiene que correr en la nube, en varias copias, actualizarse sin cortar pedidos y arrancar igual en cualquier máquina. «En mi compu anda» deja de ser suficiente: necesitas un paquete que lleve todo lo necesario y que se comporte bien cuando la plataforma lo enciende y lo apaga.",
      },
      {
        type: "term",
        term: "JAR ejecutable",
        definition: "el archivo que genera Spring Boot con tu código, todas sus dependencias y el servidor embebido. Se ejecuta con `java -jar app.jar`.",
      },
      {
        type: "term",
        term: "Imagen de contenedor",
        definition: "un paquete con tu app, Java y lo mínimo del sistema operativo, que corre igual en tu compu, en el CI y en la nube. Se construye, por ejemplo, con un `Dockerfile`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una imagen es como un contenedor de barco: no importa qué lleva adentro, cualquier puerto sabe cargarlo y descargarlo. Construir la imagen en capas es como ordenar la carga: lo que casi nunca cambia (las librerías) va abajo y no se vuelve a mover en cada viaje.",
      },
      { type: "h2", text: "Una imagen en capas" },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM eclipse-temurin:25-jdk AS build
WORKDIR /app
COPY . .
RUN ./mvnw -q package -DskipTests && \\
    java -Djarmode=tools -jar target/*.jar extract --layers --launcher --destination extracted
FROM eclipse-temurin:25-jre
WORKDIR /app
RUN useradd --system --uid 1001 app
COPY --from=build /app/extracted/dependencies/ ./
COPY --from=build /app/extracted/spring-boot-loader/ ./
COPY --from=build /app/extracted/snapshot-dependencies/ ./
COPY --from=build /app/extracted/application/ ./
USER 1001
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "org.springframework.boot.loader.launch.JarLauncher"]`,
        caption: "Los tests se saltean aquí porque ya corrieron antes, en el CI.",
      },
      {
        type: "p",
        text: "La primera etapa compila con el JDK y separa el JAR en capas. La segunda parte de una imagen solo con el JRE, más chica, y copia las capas de la que cambia menos a la que cambia más: si solo tocaste tu código, se reconstruye la última capa. `USER 1001` evita correr como administrador, y `MaxRAMPercentage` ajusta la memoria de Java al límite del contenedor.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si no quieres mantener un `Dockerfile`, `./mvnw spring-boot:build-image` (o `./gradlew bootBuildImage`) genera una imagen optimizada con Cloud Native Buildpacks. Necesita Docker disponible.",
      },
      {
        type: "check",
        question: "¿Por qué la imagen copia primero las dependencias y al final tu código?",
        options: [
          "Porque Java necesita leer las librerías antes de arrancar, y si están al final la app no las encuentra.",
          "Porque las dependencias cambian poco: Docker reutiliza esa capa y en cada cambio solo reconstruye y sube la última.",
          "Porque así la imagen pesa menos en total, ya que Docker comprime mejor los archivos que van primero.",
        ],
        answer: 1,
        explanation: "Docker reutiliza las capas que no cambiaron. Como casi siempre cambias tu código y no las librerías, ordenar así hace que construir y desplegar sea mucho más rápido. El tamaño total de la imagen es el mismo.",
      },
      { type: "h2", text: "Preparada para producción" },
      {
        type: "list",
        items: [
          "**Apagado ordenado**: Spring Boot lo trae activado por defecto; termina los pedidos en curso antes de cerrar. Ajusta la espera con `spring.lifecycle.timeout-per-shutdown-phase`.",
          "**Una imagen, todos los entornos**: la configuración llega por variables de entorno y secretos, nunca reconstruyes para cambiar un valor.",
          "**Health checks**: la plataforma usa liveness y readiness para reiniciar y enrutar.",
          "**Migraciones compatibles**: la versión vieja y la nueva conviven unos minutos contra la misma base.",
        ],
      },
      {
        type: "try",
        prompt: "La plataforma despliega una versión nueva y apaga las copias viejas. Durante el cambio, algunos clientes ven errores 502. ¿Qué dos cosas de esta ruta revisarías primero?",
        answer: "Primero, el apagado ordenado: que las copias viejas terminen los pedidos en curso antes de cerrar y que la plataforma les dé tiempo suficiente. Segundo, la readiness: que las copias nuevas no reciban tráfico hasta estar listas. Si además hubo un cambio de esquema, que la migración sea compatible con la versión vieja.",
      },
      { type: "h2", text: "Los errores más comunes" },
      {
        type: "compare",
        caption: "Síntoma, causa y lección donde lo viste",
        columns: ["Causa probable", "Dónde lo viste"],
        rows: [
          { label: "Un bean «no existe» al arrancar", values: ["La clase está fuera del paquete de la clase principal", "Beans"] },
          { label: "Datos de un usuario en la pantalla de otro", values: ["Estado guardado en un campo de un singleton", "Scopes"] },
          { label: "@Transactional no hace rollback", values: ["Llamada vía `this` o excepción verificada", "Transacciones y proxies"] },
          { label: "Pantalla lenta con muchos SQL iguales", values: ["N+1 por relaciones LAZY", "Rendimiento"] },
          { label: "La app se cuelga cuando un proveedor se pone lento", values: ["`RestClient` sin timeouts", "RestClient"] },
          { label: "Un usuario ve recursos ajenos", values: ["IDOR: buscar solo por id", "JWT y CSRF"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Al leer tutoriales viejos, desconfía de `javax.*` (hoy es `jakarta.*`), de `WebSecurityConfigurerAdapter` (ya no existe), de `RestTemplate` en código nuevo y de `spring.profiles` dentro de un documento. Son señales de que el ejemplo es de una versión que ya no usarás.",
      },
      {
        type: "check",
        question: "Un compañero copia de un blog una configuración de seguridad que extiende `WebSecurityConfigurerAdapter` y no compila. ¿Qué le dices?",
        options: [
          "Que agregue la dependencia que falta, porque esa clase vive en un módulo de Spring Security que no viene por defecto.",
          "Que esa clase se eliminó en versiones nuevas de Spring Security: hoy se declara un bean `SecurityFilterChain`.",
          "Que baje la versión de Java a la 8, que es la que todavía incluye esa clase de seguridad.",
        ],
        answer: 1,
        explanation: "`WebSecurityConfigurerAdapter` se quitó hace varias versiones. La forma actual es la que viste en la lección de seguridad: un bean `SecurityFilterChain` configurado con lambdas. No es un problema de dependencias ni de la versión de Java.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Recorriste el camino completo: de tu primera app a una API probada, segura, observable y lista para producción. Para seguir, practica con los ejercicios de esta ruta y, si quieres profundizar en contenedores y despliegue, sigue con la ruta de Docker.",
      },
    ],
    keyTakeaways: [
      "Empaqueta tu app en una imagen con capas: dependencias abajo y tu código arriba.",
      "Corre sin privilegios, ajusta la memoria al contenedor y configura todo por variables de entorno.",
      "El apagado ordenado, los health checks y las migraciones compatibles permiten desplegar sin cortes.",
      "La mayoría de los errores en producción con Spring tienen síntomas conocidos: reconócelos temprano.",
    ],
  },
];

export default lessons;
