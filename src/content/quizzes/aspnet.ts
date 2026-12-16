import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "aspnet-01",
    skillId: "aspnet",
    difficulty: 1,
    prompt: "¿Cómo se llama el servidor HTTP multiplataforma integrado en ASP.NET Core?",
    options: ["IIS Express", "Kestrel", "Http.sys", "Nginx"],
    answer: 1,
    explanation:
      "Kestrel es el servidor integrado y multiplataforma; puede exponerse directamente o detrás de un proxy inverso como Nginx o un balanceador.",
  },
  {
    id: "aspnet-02",
    skillId: "aspnet",
    difficulty: 1,
    prompt: "¿Qué lifetime de DI crea una instancia por cada petición HTTP?",
    options: ["Singleton", "Transient", "Scoped", "Pooled"],
    answer: 2,
    explanation:
      "En una app web cada petición tiene su propio ámbito, y los servicios Scoped (como el `DbContext`) se crean una vez por ámbito.",
  },
  {
    id: "aspnet-03",
    skillId: "aspnet",
    difficulty: 1,
    prompt: "En una variable de entorno, ¿cómo se escribe la clave de configuración `Jwt:Issuer`?",
    options: ["`Jwt__Issuer`", "`Jwt.Issuer`", "`JWT_ISSUER`", "`Jwt-Issuer`"],
    answer: 0,
    explanation:
      "El proveedor de variables de entorno reemplaza el doble guion bajo por `:` porque los dos puntos no son válidos en todos los sistemas operativos.",
  },
  {
    id: "aspnet-04",
    skillId: "aspnet",
    difficulty: 1,
    prompt: "¿Qué hace un middleware que no llama a `next`?",
    options: [
      "Lanza una excepción en tiempo de ejecución",
      "Pasa la petición al endpoint de todos modos",
      "Reinicia el pipeline desde el primer middleware",
      "Cortocircuita el pipeline: los middlewares siguientes y el endpoint no se ejecutan",
    ],
    answer: 3,
    explanation:
      "No llamar a `next` termina el procesamiento ahí; es lo que hacen, por ejemplo, el middleware de archivos estáticos o uno que devuelve 401.",
  },
  {
    id: "aspnet-05",
    skillId: "aspnet",
    difficulty: 1,
    prompt: "¿Qué código de estado HTTP indica que el usuario está autenticado pero no tiene permiso?",
    options: ["401 Unauthorized", "400 Bad Request", "403 Forbidden", "404 Not Found"],
    answer: 2,
    explanation:
      "401 significa que falta una autenticación válida; 403, que la identidad es conocida pero no está autorizada para ese recurso.",
  },
  {
    id: "aspnet-06",
    skillId: "aspnet",
    difficulty: 1,
    prompt: "¿Qué devuelve automáticamente un controlador con `[ApiController]` cuando el modelo recibido no es válido?",
    options: [
      "Un 500 con la traza de la excepción",
      "Un 400 con `ValidationProblemDetails` que lista los errores por campo",
      "Un 200 con el objeto vacío",
      "Un 422 sin cuerpo",
    ],
    answer: 1,
    explanation:
      "`[ApiController]` comprueba `ModelState` antes de ejecutar la acción y responde 400 con un ProblemDetails de validación.",
  },
  {
    id: "aspnet-07",
    skillId: "aspnet",
    difficulty: 1,
    prompt: "¿Dónde deberías guardar la cadena de conexión con contraseña durante el desarrollo local?",
    options: [
      "En `dotnet user-secrets`, fuera del repositorio",
      "En `appsettings.json` versionado",
      "En una constante dentro de `Program.cs`",
      "En un comentario del `.csproj`",
    ],
    answer: 0,
    explanation:
      "User secrets guarda los valores en el perfil del usuario y solo se cargan en el entorno Development; en producción se usan variables de entorno o un vault.",
  },
  {
    id: "aspnet-08",
    skillId: "aspnet",
    difficulty: 2,
    prompt:
      "Con `app.Use(A)`, `app.Use(B)` y un endpoint E, donde A y B escriben un log antes y después de `next`, ¿en qué orden aparecen los logs?",
    options: [
      "A-antes, A-después, B-antes, B-después, E",
      "B-antes, A-antes, E, A-después, B-después",
      "E, A-antes, B-antes, B-después, A-después",
      "A-antes, B-antes, E, B-después, A-después",
    ],
    answer: 3,
    explanation:
      "El pipeline es una cebolla: el primer middleware registrado ve primero la petición y último la respuesta.",
  },
  {
    id: "aspnet-09",
    skillId: "aspnet",
    difficulty: 2,
    prompt: "Un servicio Singleton recibe por constructor un `DbContext` (Scoped). ¿Qué problema hay?",
    options: [
      "Ninguno, el contenedor crea un `DbContext` nuevo en cada llamada",
      "El `DbContext` queda capturado y compartido entre peticiones e hilos: es una dependencia cautiva",
      "El singleton se convierte automáticamente en scoped",
      "El `DbContext` se libera después de la primera petición y el singleton falla siempre",
    ],
    answer: 1,
    explanation:
      "Un servicio no debe depender de otro con lifetime más corto; `ValidateScopes` detecta este error en desarrollo.",
  },
  {
    id: "aspnet-10",
    skillId: "aspnet",
    difficulty: 2,
    prompt: "¿Qué ventaja tiene `ValidateOnStart()` al registrar opciones con el patrón Options?",
    options: [
      "Hace que las opciones se recarguen al cambiar el archivo",
      "Cifra los valores de la sección",
      "La aplicación falla al arrancar si la configuración es inválida, en lugar de hacerlo en la primera petición que la usa",
      "Permite inyectar las opciones en servicios Scoped",
    ],
    answer: 2,
    explanation:
      "Sin `ValidateOnStart`, la validación ocurre la primera vez que alguien lee `.Value`, que puede ser horas después del despliegue.",
  },
  {
    id: "aspnet-11",
    skillId: "aspnet",
    difficulty: 2,
    prompt: "¿Qué es el over-posting (mass assignment) en model binding?",
    options: [
      "Que el cliente asigne propiedades que no debería, como `EsAdmin`, al enlazar el cuerpo directamente a una entidad",
      "Enviar más de una petición POST por segundo",
      "Que el cuerpo de la petición supere el tamaño máximo",
      "Enviar el mismo formulario dos veces por doble clic",
    ],
    answer: 0,
    explanation:
      "El binder asigna cualquier propiedad que coincida con el JSON; enlazar a DTOs específicos evita exponer campos sensibles.",
  },
  {
    id: "aspnet-12",
    skillId: "aspnet",
    difficulty: 2,
    prompt: "En EF Core, ¿qué provoca el problema N+1?",
    options: [
      "Usar `AsNoTracking` en consultas de lectura",
      "Tener más de una migración pendiente",
      "Llamar a `SaveChangesAsync` dos veces",
      "Acceder a una navegación (por ejemplo, `pedido.Cliente`) dentro de un bucle con lazy loading, lanzando una consulta por elemento",
    ],
    answer: 3,
    explanation:
      "Una consulta trae N elementos y cada acceso a la navegación lanza otra; se resuelve con `Include` o proyectando con `Select`.",
  },
  {
    id: "aspnet-13",
    skillId: "aspnet",
    difficulty: 2,
    prompt: "¿Cuál es el orden correcto de estos middlewares?",
    options: [
      "`UseAuthorization`, `UseAuthentication`, `UseCors`",
      "`UseCors`, `UseAuthentication`, `UseAuthorization`",
      "`UseAuthentication`, `UseAuthorization`, `UseCors`",
      "`UseAuthorization`, `UseCors`, `UseAuthentication`",
    ],
    answer: 1,
    explanation:
      "CORS debe responder los preflight antes de exigir autenticación, y la autenticación debe establecer el usuario antes de que la autorización lo evalúe.",
  },
  {
    id: "aspnet-14",
    skillId: "aspnet",
    difficulty: 2,
    prompt: "¿Qué afirmación sobre un JWT es correcta?",
    options: [
      "Su contenido está cifrado y solo el servidor puede leerlo",
      "Puede usarse sin validar la firma si viene por HTTPS",
      "Está firmado pero no cifrado: cualquiera puede decodificar sus claims",
      "Caduca solo cuando el usuario cierra sesión",
    ],
    answer: 2,
    explanation:
      "Un JWT firmado (JWS) solo garantiza integridad y autenticidad; el payload es Base64URL legible, así que no debe contener datos sensibles.",
  },
  {
    id: "aspnet-15",
    skillId: "aspnet",
    difficulty: 2,
    prompt: "¿Cuál es la diferencia principal entre los health checks de liveness y de readiness?",
    options: [
      "Liveness indica si el proceso está vivo (si falla, se reinicia); readiness indica si puede recibir tráfico (si falla, deja de recibirlo)",
      "Liveness comprueba la base de datos y readiness solo la CPU",
      "Son sinónimos; Kubernetes usa uno u otro según la versión",
      "Readiness solo se ejecuta una vez al arrancar",
    ],
    answer: 0,
    explanation:
      "Por eso liveness no debe depender de servicios externos: una caída de la base de datos reiniciaría en bucle todas las réplicas.",
  },
  {
    id: "aspnet-16",
    skillId: "aspnet",
    difficulty: 2,
    prompt: "¿Por qué no deberías escribir `logger.LogInformation($\"Pedido {id} creado\")`?",
    options: [
      "Porque `LogInformation` no acepta cadenas interpoladas y no compila",
      "Porque se registra siempre como error",
      "Porque bloquea el hilo hasta escribir en disco",
      "Porque pierdes el logging estructurado (el id deja de ser una propiedad filtrable) y construyes la cadena aunque el nivel esté deshabilitado",
    ],
    answer: 3,
    explanation:
      "Las plantillas con marcadores, como `\"Pedido {PedidoId} creado\"`, conservan cada valor como propiedad del evento y difieren el formateo.",
  },
  {
    id: "aspnet-17",
    skillId: "aspnet",
    difficulty: 3,
    prompt: "¿Qué ocurre con `policy.AllowAnyOrigin().AllowCredentials()` en CORS?",
    options: [
      "Funciona y permite cookies desde cualquier origen",
      "Es una combinación inválida: la especificación lo prohíbe y ASP.NET Core la rechaza",
      "Solo se aplica a peticiones GET",
      "Convierte las cookies en `SameSite=None` automáticamente",
    ],
    answer: 1,
    explanation:
      "El comodín `*` no puede usarse con credenciales; además, reflejar cualquier origen con credenciales permitiría peticiones autenticadas desde cualquier sitio.",
  },
  {
    id: "aspnet-18",
    skillId: "aspnet",
    difficulty: 3,
    prompt: "En una app con 3 réplicas que usa cookies de autenticación, los usuarios pierden la sesión al cambiar de réplica. ¿Causa más probable?",
    options: [
      "Falta `UseHsts`",
      "El `DbContext` está registrado como Scoped",
      "Las claves de Data Protection no se comparten: cada réplica genera las suyas y no puede descifrar las cookies de las otras",
      "El rate limiter bloquea la cookie",
    ],
    answer: 2,
    explanation:
      "Data Protection cifra las cookies; con varias instancias hay que persistir el anillo de claves en un almacenamiento compartido.",
  },
  {
    id: "aspnet-19",
    skillId: "aspnet",
    difficulty: 3,
    prompt: "Dos usuarios actualizan el mismo registro a la vez y la entidad tiene un token `IsRowVersion`. ¿Qué pasa con el segundo `SaveChangesAsync`?",
    options: [
      "EF Core lanza `DbUpdateConcurrencyException` porque el `UPDATE` con la versión original no afecta filas",
      "Sobrescribe silenciosamente los cambios del primero",
      "Fusiona automáticamente ambos cambios",
      "Bloquea la fila hasta que el primero confirme la transacción",
    ],
    answer: 0,
    explanation:
      "Es concurrencia optimista: el `WHERE` incluye la versión leída; si cambió, no se actualiza nada y la API puede responder 409 o 412.",
  },
  {
    id: "aspnet-20",
    skillId: "aspnet",
    difficulty: 3,
    prompt: "¿Por qué se desaconseja el proveedor `InMemory` de EF Core para tests de integración?",
    options: [
      "Porque no funciona con `WebApplicationFactory`",
      "Porque es más lento que una base de datos real",
      "Porque requiere Docker",
      "Porque no aplica restricciones ni SQL real ni transacciones, así que los tests pueden pasar con código que falla en producción",
    ],
    answer: 3,
    explanation:
      "Una base real en contenedor (Testcontainers) reproduce índices únicos, claves foráneas y la traducción SQL que usará producción.",
  },
  {
    id: "aspnet-21",
    skillId: "aspnet",
    difficulty: 3,
    prompt: "Un `BackgroundService` (singleton) necesita usar el `DbContext` en cada iteración. ¿Cuál es la solución correcta?",
    options: [
      "Inyectar el `DbContext` en el constructor del servicio",
      "Inyectar `IServiceScopeFactory` y crear un ámbito por iteración para resolver el `DbContext`",
      "Registrar el `DbContext` como Singleton",
      "Crear el `DbContext` con `new` y no liberarlo nunca",
    ],
    answer: 1,
    explanation:
      "Cada ámbito creado con `CreateAsyncScope` da un `DbContext` nuevo que se libera al cerrar el ámbito, sin capturarlo en el singleton.",
  },
  {
    id: "aspnet-22",
    skillId: "aspnet",
    difficulty: 3,
    prompt: "Con las rutas `/productos/{id:int}` y `/productos/destacados` registradas en ese orden, ¿qué endpoint atiende `GET /productos/destacados`?",
    options: [
      "Ninguno: hay ambigüedad y se devuelve 500",
      "`/productos/{id:int}`, porque se registró primero",
      "`/productos/destacados`, porque además el segmento literal tiene más precedencia que un parámetro",
      "Ambos se ejecutan en orden",
    ],
    answer: 2,
    explanation:
      "El routing de ASP.NET Core ordena por precedencia, no por orden de registro: los literales ganan; además `destacados` no cumple la restricción `int`.",
  },
];

export default questions;
