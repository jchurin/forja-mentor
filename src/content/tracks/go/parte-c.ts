import type { Lesson } from "../../types";

/** Go: final de Concurrencia y En producción (lecciones 17–24). Ver docs/curriculum/go.md */
const lessons: Lesson[] = [
  {
    slug: "go-mutex-atomicos-y-data-races",
    title: "Mutex, atómicos y data races",
    summary: "Por qué un contador compartido pierde visitas, cómo detectar una data race con -race y cómo protegerlo con sync.Mutex o un tipo atómico.",
    skillId: "go",
    level: "intermedio",
    minutes: 8,
    module: "Concurrencia",
    objective: "detectar una data race con `-race` y proteger estado compartido con `sync.Mutex` o tipos atómicos.",
    blocks: [
      {
        type: "p",
        text: "Tu servidor cuenta las visitas con una variable que cada petición incrementa. Simulas 1.000 visitas con 1.000 goroutines y el contador marca 973. Lo vuelves a ejecutar: 988. No hay ningún error a la vista, pero se pierden visitas. Es el bug más traicionero de la concurrencia.",
      },
      {
        type: "term",
        term: "Data race",
        definition: "lo que pasa cuando dos goroutines usan la misma variable al mismo tiempo, sin coordinarse, y al menos una la modifica. El resultado es impredecible.",
      },
      {
        type: "p",
        text: "`visitas++` parece una sola acción, pero son tres: leer el valor, sumarle uno y guardarlo. Si dos goroutines leen 41 a la vez, las dos guardan 42, y una visita desaparece. Con mapas es peor: dos escrituras simultáneas detienen el programa con `fatal error: concurrent map writes`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos cajeros que comparten una planilla de stock. Los dos ven «quedan 5», cada uno vende uno y los dos anotan «quedan 4». Se vendieron dos y la planilla dice que solo uno. La solución es un candado sobre la planilla: solo quien tiene la llave puede leer y anotar.",
      },
      { type: "h2", text: "Detectarlas con -race" },
      {
        type: "code",
        lang: "bash",
        code: `go test -race ./...     # ejecuta los tests buscando data races
go run -race main.go    # también sirve al ejecutar un programa`,
      },
      {
        type: "p",
        text: "El detector de carreras vigila cada acceso a memoria mientras el programa corre y, si encuentra uno sin coordinar, imprime un aviso con las dos líneas de código involucradas. Hace el programa más lento, así que se usa en tests y en CI, no en producción. Solo encuentra carreras que efectivamente ocurren en esa ejecución.",
      },
      {
        type: "check",
        question: "Tus tests pasan siempre en tu computadora, pero en producción el saldo de algunas cuentas queda mal de vez en cuando. Sospechas de la concurrencia. ¿Qué haces primero?",
        options: [
          "Agregar `time.Sleep` entre las operaciones de cada cuenta para que no choquen.",
          "Ejecutar los tests con `go test -race` para ver si hay accesos sin coordinar.",
          "Aumentar `GOMAXPROCS` para que el programa sea más rápido y termine antes de chocar.",
        ],
        answer: 1,
        explanation: "Los `Sleep` solo esconden el problema y lo vuelven menos frecuente. `-race` muestra exactamente qué variable se usa sin coordinación y desde qué líneas, que es lo que necesitas para arreglarlo.",
      },
      { type: "h2", text: "sync.Mutex: un candado" },
      {
        type: "term",
        term: "Mutex",
        definition: "un candado de exclusión mutua: mientras una goroutine lo tiene tomado, las demás que intenten tomarlo esperan su turno.",
      },
      {
        type: "code",
        lang: "go",
        code: `type Inventario struct {
	mu    sync.Mutex
	stock map[string]int
}

func (inv *Inventario) Reservar(sku string, n int) error {
	inv.mu.Lock()         // espera su turno
	defer inv.mu.Unlock() // lo libera al salir, pase lo que pase
	if inv.stock[sku] < n {
		return ErrSinStock
	}
	inv.stock[sku] -= n // revisar y modificar bajo el MISMO candado
	return nil
}`,
      },
      {
        type: "term",
        term: "Sección crítica",
        definition: "el tramo de código entre `Lock` y `Unlock`, donde solo una goroutine puede estar a la vez.",
      },
      {
        type: "p",
        text: "Lo importante no es solo poner el candado, sino que **revisar y modificar** queden dentro de la misma sección crítica. Si revisas el stock con el candado, lo sueltas y después restas, otra goroutine puede colarse en el medio y vender lo mismo dos veces.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Tres errores típicos: copiar un struct que contiene un mutex (usa receptor puntero; `go vet` lo detecta), hacer llamadas de red o a disco con el candado tomado (todas las demás goroutines esperan) y tomar dos veces el mismo mutex en la misma goroutine, que la bloquea para siempre.",
      },
      { type: "h2", text: "Atómicos para contadores simples" },
      {
        type: "code",
        lang: "go",
        code: `var visitas atomic.Int64 // paquete sync/atomic

func manejar(w http.ResponseWriter, r *http.Request) {
	visitas.Add(1) // leer, sumar y guardar en un solo paso indivisible
}

fmt.Println(visitas.Load())`,
      },
      {
        type: "compare",
        caption: "Qué herramienta elegir",
        columns: ["Cuándo", "Ejemplo"],
        rows: [
          { label: "atomic.Int64, atomic.Bool", values: ["Un solo número o bandera", "Contador de visitas, «está apagándose»"] },
          { label: "sync.Mutex", values: ["Varias variables o un mapa que cambian juntos", "Stock y reservas de un inventario"] },
          { label: "sync.RWMutex", values: ["Muchísimas lecturas y pocas escrituras", "Una configuración que se recarga a veces"] },
          { label: "Canales", values: ["Pasar datos o trabajo entre goroutines", "Un worker pool"] },
        ],
      },
      {
        type: "check",
        question: "Tienes un mapa de sesiones activas que leen y escriben muchos handlers a la vez. ¿Qué usas?",
        options: [
          "Nada: los mapas de Go ya son seguros entre goroutines si las claves son strings.",
          "Un `atomic.Int64` por sesión, porque es lo más rápido y no bloquea a nadie.",
          "Un `sync.Mutex` (o `RWMutex`) que proteja cada lectura y escritura del mapa.",
        ],
        answer: 2,
        explanation: "Los mapas no son seguros para uso concurrente: una escritura simultánea aborta el programa. Un atómico sirve para un número, no para un mapa. El mutex protege todas las operaciones sobre el mapa.",
      },
      {
        type: "try",
        prompt: "Mira este método: toma el candado, lee el saldo, suelta el candado, y si alcanza, vuelve a tomarlo para restar. ¿Qué puede salir mal con dos retiros a la vez?",
        answer: "Las dos goroutines pueden leer el mismo saldo suficiente, soltar el candado, y luego restar las dos: la cuenta queda en negativo. La comprobación y la resta tienen que estar en la misma sección crítica, con un solo `Lock` y su `defer Unlock`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes coordinar goroutines que comparten datos. Queda un problema de los servidores reales: ¿qué pasa con el trabajo que hacen tus goroutines cuando el usuario cierra la app y nadie espera la respuesta? Para eso existe `context`.",
      },
    ],
    keyTakeaways: [
      "Una data race ocurre cuando dos goroutines usan la misma variable sin coordinarse y una escribe.",
      "`go test -race` detecta las carreras que ocurren durante los tests: úsalo en CI.",
      "`sync.Mutex` protege estado compartido; revisar y modificar van bajo el mismo candado.",
      "Para un contador o una bandera, un tipo atómico como `atomic.Int64` es más simple.",
    ],
  },
  {
    slug: "go-context-cancelacion-y-plazos",
    title: "context: cancelación y plazos",
    summary: "Ponle un plazo a cada operación con context, propágalo por todas las llamadas y detén el trabajo cuando ya nadie espera la respuesta.",
    skillId: "go",
    level: "intermedio",
    minutes: 8,
    module: "Concurrencia",
    objective: "ponerle un plazo a una operación con `context`, propagarlo y detener el trabajo cuando ya nadie espera la respuesta.",
    blocks: [
      {
        type: "p",
        text: "Un usuario abre su historial de compras y tu servidor lanza una consulta pesada a la base de datos. A los dos segundos, el usuario se aburre y cierra la app. La consulta sigue corriendo 30 segundos más, ocupando la base, para una respuesta que nadie va a leer. Multiplica eso por miles de usuarios.",
      },
      {
        type: "term",
        term: "Contexto (context.Context)",
        definition: "un valor que viaja por las llamadas de una operación y lleva una señal de «cancelado», un plazo opcional y algunos datos de esa petición.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un pedido de delivery con un número de seguimiento. El restaurante, el repartidor y la app comparten ese número. Si el cliente cancela, todos lo ven en el sistema y dejan de trabajar en ese pedido. El contexto es ese número compartido: cancelarlo avisa a todos los que trabajan en la misma operación.",
      },
      { type: "h2", text: "Un plazo para cada operación" },
      {
        type: "code",
        lang: "go",
        code: `func (s *Servicio) Historial(ctx context.Context, cliente string) ([]Compra, error) {
	ctx, cancel := context.WithTimeout(ctx, 800*time.Millisecond)
	defer cancel() // libera recursos aunque terminemos antes

	compras, err := s.repo.ComprasDe(ctx, cliente) // el driver respeta ctx
	if err != nil {
		return nil, fmt.Errorf("historial %s: %w", cliente, err)
	}
	return compras, nil
}`,
      },
      {
        type: "term",
        term: "Deadline (plazo)",
        definition: "el momento exacto en que una operación debe darse por perdida. Pasado ese momento, el contexto se cancela solo.",
      },
      {
        type: "p",
        text: "`context.WithTimeout` crea un contexto hijo que se cancela solo a los 800 ms, o antes si se cancela el padre. Lo pasas a todo lo que pueda tardar: la base de datos, una llamada HTTP a otro servicio. Si el plazo vence, esas operaciones se detienen y devuelven `context.DeadlineExceeded`.",
      },
      {
        type: "check",
        question: "Creas un contexto con `WithTimeout` de 1 segundo y la consulta termina en 50 ms. ¿Hace falta llamar igual a `cancel()`?",
        options: [
          "No: si la operación terminó antes del plazo, el contexto se libera solo y ya no importa.",
          "Sí: `cancel` libera el temporizador y los recursos del contexto; por eso va `defer cancel()`.",
          "Solo si la consulta falló, para avisar a las demás goroutines que dejen de esperar.",
        ],
        answer: 1,
        explanation: "Sin `cancel`, el contexto y su temporizador quedan retenidos hasta que venza el plazo. `defer cancel()` justo después de crearlo es la regla; `go vet` avisa si lo olvidas.",
      },
      { type: "h2", text: "Las reglas de uso" },
      {
        type: "list",
        items: [
          "Se pasa como **primer parámetro**, llamado `ctx`, a toda función que haga I/O o pueda tardar.",
          "En un servidor HTTP no lo creas tú: usas `r.Context()`, que se cancela si el cliente se desconecta.",
          "No lo guardes dentro de un struct: pásalo en cada llamada.",
          "Los contextos forman un árbol: cancelar un padre cancela a todos sus hijos.",
        ],
      },
      {
        type: "diagram",
        caption: "El contexto de la petición se pasa hacia abajo; si el cliente se va, la cancelación llega a cada capa.",
        layout: "flow",
        nodes: [
          { label: "Petición HTTP", sub: "r.Context()" },
          { label: "Servicio", sub: "WithTimeout 800 ms", highlight: true },
          { label: "Base de datos", sub: "QueryContext(ctx, …)" },
          { label: "Otro servicio", sub: "NewRequestWithContext" },
        ],
      },
      { type: "h2", text: "Respetar la cancelación en tu propio código" },
      {
        type: "code",
        lang: "go",
        code: `func indexar(ctx context.Context, docs <-chan Doc) error {
	for {
		select {
		case <-ctx.Done(): // se canceló o venció el plazo
			return ctx.Err()
		case d, ok := <-docs:
			if !ok {
				return nil // no hay más documentos
			}
			guardar(ctx, d)
		}
	}
}`,
      },
      {
        type: "p",
        text: "`ctx.Done()` es un canal que se cierra cuando el contexto se cancela, así que encaja con `select`. Si tu goroutine hace un trabajo largo, revisa `ctx.Done()` en cada vuelta. Así resuelves las fugas de goroutines de la lección anterior: toda goroutine que espera algo, espera también la cancelación.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`context.WithValue` permite guardar datos en el contexto, pero úsalo solo para datos de la petición que cruzan capas, como un id de traza o el usuario autenticado. No lo uses para pasar la conexión a la base o parámetros opcionales: esconde lo que una función necesita.",
      },
      {
        type: "check",
        question: "Tu handler llama a un servicio externo de pagos que a veces tarda 40 segundos. ¿Cómo lo resuelves?",
        options: [
          "Creas la petición con `http.NewRequestWithContext` y un contexto derivado de `r.Context()` con timeout.",
          "Lanzas la llamada en una goroutine y respondes al cliente sin esperar el resultado del pago.",
          "Usas `context.Background()` para que la llamada nunca se corte, aunque tarde los 40 segundos.",
        ],
        answer: 0,
        explanation: "Derivar de `r.Context()` corta la llamada si el cliente se va, y el timeout pone un techo aunque se quede. `Background()` ignora ambas cosas, y responder sin esperar deja el pago en un estado desconocido.",
      },
      {
        type: "try",
        prompt: "Tu servicio de búsqueda consulta tres fuentes y cada una debería responder en menos de 300 ms. ¿Dónde crearías el timeout y qué pasaría con las fuentes si el usuario cancela la búsqueda?",
        answer: "En el servicio, con `ctx, cancel := context.WithTimeout(r.Context(), 300*time.Millisecond)` y `defer cancel()`, y pasando ese `ctx` a las tres consultas. Si el usuario cancela, se cancela `r.Context()`, y con él el hijo: las tres consultas se detienen.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con goroutines, canales, mutex y contextos tienes todo lo que usa un servidor real. En el próximo módulo vas a construir uno: una API HTTP solo con la biblioteca estándar de Go.",
      },
    ],
    keyTakeaways: [
      "Un `context.Context` lleva cancelación, plazo y datos de la petición a través de las llamadas.",
      "Pásalo como primer parámetro `ctx`; en HTTP, parte de `r.Context()`.",
      "Tras `WithTimeout` o `WithCancel`, escribe siempre `defer cancel()`.",
      "En trabajo largo, espera también `<-ctx.Done()` para no dejar goroutines colgadas.",
    ],
  },
  {
    slug: "go-api-http-con-net-http",
    title: "Tu primera API con net/http",
    summary: "Crea una API JSON con rutas por método y parámetros usando solo la biblioteca estándar: handlers, PathValue, struct tags y validación del cuerpo.",
    skillId: "go",
    level: "intermedio",
    minutes: 9,
    module: "En producción",
    objective: "crear una API JSON con rutas por método y parámetros usando solo la biblioteca estándar.",
    blocks: [
      {
        type: "p",
        text: "La app móvil de tu tienda necesita pedir el catálogo y crear pedidos. Para eso tu programa en Go tiene que escuchar pedidos por internet y responder con datos que la app entienda. En muchos lenguajes empezarías instalando un framework; en Go, la biblioteca estándar ya trae un servidor listo para producción.",
      },
      {
        type: "term",
        term: "API HTTP",
        definition: "un conjunto de direcciones (rutas) a las que otro programa envía pedidos por la web y recibe respuestas, por ejemplo `GET /productos/42`.",
      },
      {
        type: "term",
        term: "Handler",
        definition: "la función que atiende una ruta: recibe el pedido (`*http.Request`) y escribe la respuesta (`http.ResponseWriter`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la recepción de un hotel. El recepcionista (el enrutador) mira qué pide cada huésped y lo deriva: «limpieza, al piso 3»; «reservas, al mostrador 2». Cada empleado es un handler que atiende un tipo de pedido. Si piden algo que no existe, el recepcionista responde «no tenemos eso» (un 404).",
      },
      { type: "h2", text: "Rutas, métodos y parámetros" },
      {
        type: "code",
        lang: "go",
        code: `func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /productos/{id}", obtenerProducto)
	mux.HandleFunc("POST /pedidos", crearPedido)
	log.Fatal(http.ListenAndServe(":8080", mux)) // sin timeouts: lo arreglamos en la próxima lección
}

func obtenerProducto(w http.ResponseWriter, r *http.Request) {
	p, ok := catalogo[r.PathValue("id")] // el {id} de la ruta
	if !ok {
		http.Error(w, "producto no encontrado", http.StatusNotFound)
		return
	}
	escribirJSON(w, http.StatusOK, p)
}`,
      },
      {
        type: "p",
        text: "El `ServeMux` de Go entiende patrones con método y parámetros: `\"GET /productos/{id}\"` solo atiende `GET`; si llega otro método, responde 405 por sí solo. `r.PathValue(\"id\")` lee el parámetro. Cada petición se atiende en su propia goroutine, así que todo lo que compartan los handlers debe estar protegido.",
      },
      {
        type: "check",
        question: "Con las rutas de arriba, la app envía `DELETE /productos/42`. ¿Qué responde el servidor?",
        options: [
          "Ejecuta `obtenerProducto`, porque la ruta coincide con el patrón.",
          "405 Method Not Allowed: la ruta existe, pero solo para `GET`.",
          "Se cae el servidor por recibir un método que no tiene handler.",
        ],
        answer: 1,
        explanation: "El patrón incluye el método. Como `/productos/{id}` solo está registrado para `GET`, el mux responde 405 automáticamente, sin que escribas código para eso.",
      },
      { type: "h2", text: "JSON y struct tags" },
      {
        type: "term",
        term: "Struct tag",
        definition: "una etiqueta de texto pegada a un campo de un struct que leen otros paquetes; por ejemplo, para decir con qué nombre aparece en JSON.",
      },
      {
        type: "code",
        lang: "go",
        code: `type ProductoDTO struct {
	ID     string \`json:"id"\`
	Nombre string \`json:"nombre"\`
	Precio int64  \`json:"precio_centavos"\`
	Costo  int64  \`json:"-"\` // nunca sale en la respuesta
}

func escribirJSON(w http.ResponseWriter, code int, v any) {
	w.Header().Set("Content-Type", "application/json") // headers ANTES de escribir
	w.WriteHeader(code)
	json.NewEncoder(w).Encode(v)
}`,
      },
      {
        type: "p",
        text: "Solo los campos exportados (con mayúscula) se convierten a JSON. El tag `json:\"nombre\"` elige cómo se llama en la respuesta y `json:\"-\"` lo excluye. Los headers se configuran antes de `WriteHeader` o del primer `Write`; después ya se enviaron.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No reutilices el struct de la base de datos como respuesta: tarde o temprano filtras un campo interno, como el costo o el hash de una contraseña. Define un struct de respuesta (DTO) para cada ruta y copia solo lo que la app debe ver.",
      },
      { type: "h2", text: "Leer el cuerpo con desconfianza" },
      {
        type: "code",
        lang: "go",
        code: `func crearPedido(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20) // máximo 1 MiB
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields() // rechaza campos que no esperas

	var req struct {
		SKU      string \`json:"sku"\`
		Unidades int    \`json:"unidades"\`
	}
	if err := dec.Decode(&req); err != nil || req.Unidades <= 0 {
		http.Error(w, "pedido inválido", http.StatusBadRequest)
		return
	}
	escribirJSON(w, http.StatusCreated, map[string]string{"estado": "creado"})
}`,
      },
      {
        type: "p",
        text: "Todo lo que llega de afuera puede ser enorme, estar mal formado o ser malicioso. `MaxBytesReader` corta cuerpos gigantes, `DisallowUnknownFields` rechaza campos inesperados y después validas las reglas del negocio. Fíjate en el `return` después de cada `http.Error`: sin él, el handler seguiría y escribiría una segunda respuesta.",
      },
      {
        type: "check",
        question: "Tu handler responde `http.Error(w, \"inválido\", 400)` pero olvidaste el `return`, y más abajo escribe el JSON de éxito. ¿Qué recibe el cliente?",
        options: [
          "Solo el error 400, porque fue lo primero que se escribió y la respuesta ya se cerró.",
          "Un 400 con el texto de error y el JSON de éxito pegados, y un aviso en el log.",
          "Solo el JSON de éxito, porque se escribió al final y pisa todo lo anterior.",
        ],
        answer: 1,
        explanation: "El código de estado ya se envió con el primer `WriteHeader`, así que el segundo se ignora con un aviso, pero el cuerpo se sigue escribiendo. El cliente recibe una respuesta mezclada. Siempre `return` después de responder.",
      },
      {
        type: "try",
        prompt: "Diseña la ruta y el patrón para listar los pedidos de un cliente, por ejemplo los del cliente 7. ¿Cómo lees el id dentro del handler?",
        answer: "Un patrón como `\"GET /clientes/{id}/pedidos\"` y, dentro del handler, `id := r.PathValue(\"id\")`. Conviene validar que el id tenga el formato esperado antes de usarlo en una consulta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Esta API funciona, pero todavía no está lista para internet: no tiene timeouts, no registra qué pasa y cada despliegue cortaría las peticiones en curso. Eso es lo que resolverás en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`http.NewServeMux` entiende patrones con método y parámetros: `\"GET /productos/{id}\"`.",
      "Un handler recibe el pedido y escribe la respuesta; `r.PathValue` lee los parámetros.",
      "Los struct tags controlan el JSON; usa structs de respuesta propios para no filtrar datos.",
      "Limita y valida el cuerpo, y haz `return` después de cada respuesta de error.",
    ],
  },
  {
    slug: "go-middlewares-timeouts-y-apagado",
    title: "Middlewares, timeouts y apagado elegante",
    summary: "Envuelve handlers con middlewares de logging, configura timeouts del servidor y del cliente y despliega sin cortar las peticiones en curso.",
    skillId: "go",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "envolver handlers con middlewares, configurar timeouts del servidor y del cliente y apagar sin cortar peticiones.",
    blocks: [
      {
        type: "p",
        text: "Tu API ya está en producción. Ahora quieres registrar cuánto tarda cada ruta sin tocar cada handler. Además, cada vez que despliegas, algunos clientes reciben errores porque el servidor se apaga a la mitad de su petición. Y alguien te avisa que un cliente que envía datos muy lento puede dejar conexiones colgadas.",
      },
      {
        type: "term",
        term: "Middleware",
        definition: "una función que envuelve a un handler para hacer algo antes y después de él, como medir el tiempo, verificar un login o registrar en el log.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de seguridad de un aeropuerto. Antes de llegar a la puerta de embarque pasas por migraciones y por el escáner; cada control revisa algo y te deja seguir o te frena. Los middlewares son esos controles encadenados delante de tu handler.",
      },
      { type: "h2", text: "Un middleware que registra cada petición" },
      {
        type: "code",
        lang: "go",
        code: `func conLog(log *slog.Logger, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		inicio := time.Now()
		next.ServeHTTP(w, r) // atiende el handler real
		log.InfoContext(r.Context(), "petición",
			"metodo", r.Method,
			"ruta", r.URL.Path,
			"duracion", time.Since(inicio))
	})
}

handler := conLog(logger, mux) // se encadenan: conAuth(conLog(mux))…`,
      },
      {
        type: "p",
        text: "Un middleware recibe un `http.Handler` y devuelve otro que lo envuelve: es el mismo patrón de envoltorio que viste con embedding. `log/slog` es el paquete estándar de logs estructurados: cada dato va con su nombre, y con `slog.NewJSONHandler` sale en JSON, fácil de buscar en cualquier sistema de logs.",
      },
      {
        type: "check",
        question: "Quieres exigir un token en todas las rutas de `/admin` sin repetir el código en cada handler. ¿Qué haces?",
        options: [
          "Copias la verificación al principio de cada handler de admin.",
          "Escribes un middleware que revisa el token y solo llama a `next.ServeHTTP` si es válido.",
          "Lo verificas en `main` antes de `ListenAndServe`, una vez para todas las rutas de `/admin`.",
        ],
        answer: 1,
        explanation: "El middleware revisa el token una sola vez para todas las rutas que envuelve. Si es inválido, responde 401 y no llama a `next`. `main` corre una sola vez al arrancar, no en cada petición.",
      },
      { type: "h2", text: "Timeouts: nunca esperar para siempre" },
      {
        type: "term",
        term: "Timeout",
        definition: "un tiempo máximo de espera. Si una operación no termina en ese tiempo, se corta y se libera lo que estaba ocupando.",
      },
      {
        type: "code",
        lang: "go",
        code: `srv := &http.Server{
	Addr:              ":8080",
	Handler:           handler,
	ReadHeaderTimeout: 5 * time.Second,  // para leer los headers
	ReadTimeout:       10 * time.Second, // para leer todo el pedido
	WriteTimeout:      15 * time.Second, // para escribir la respuesta
	IdleTimeout:       60 * time.Second, // conexiones inactivas
}

cliente := &http.Client{Timeout: 10 * time.Second} // reutilízalo`,
      },
      {
        type: "p",
        text: "`http.ListenAndServe` a secas crea un servidor **sin timeouts**: un cliente que envía los headers byte a byte mantiene la conexión abierta indefinidamente, y con muchos así el servidor se queda sin recursos. Del lado del cliente pasa lo mismo: `http.DefaultClient` espera para siempre a un servicio que no responde.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Al llamar a otro servicio, cierra siempre el cuerpo de la respuesta con `defer resp.Body.Close()` después de revisar el error. Si no, la conexión no se reutiliza y, con tráfico, el programa se queda sin conexiones disponibles.",
      },
      { type: "h2", text: "Apagado elegante" },
      {
        type: "term",
        term: "Apagado elegante",
        definition: "detener un servidor dejando de aceptar pedidos nuevos, pero esperando a que terminen los que ya estaban en curso.",
      },
      {
        type: "code",
        lang: "go",
        code: `ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
defer stop()

go func() {
	if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		logger.Error("servidor", "err", err)
		os.Exit(1)
	}
}()

<-ctx.Done() // llegó la señal de apagado (por ejemplo, un despliegue)
apagado, cancel := context.WithTimeout(context.Background(), 20*time.Second)
defer cancel()
srv.Shutdown(apagado) // espera hasta 20 s a las peticiones en curso`,
      },
      {
        type: "p",
        text: "Cuando la plataforma de despliegue quiere reemplazar tu servidor, le envía la señal `SIGTERM`. `signal.NotifyContext` convierte esa señal en un contexto cancelado. Entonces `Shutdown` deja de aceptar conexiones y espera a que terminen las activas, con un plazo máximo para no quedar colgado.",
      },
      {
        type: "diagram",
        caption: "Con apagado elegante, un despliegue no corta a nadie a mitad de una compra.",
        layout: "flow",
        nodes: [
          { label: "SIGTERM", sub: "llega un despliegue" },
          { label: "Shutdown", sub: "no acepta pedidos nuevos", highlight: true },
          { label: "Pedidos en curso", sub: "terminan normalmente" },
          { label: "Proceso termina", sub: "el nuevo ya atiende" },
        ],
      },
      {
        type: "check",
        question: "Sin apagado elegante, ¿qué le pasa a una persona que estaba pagando justo cuando despliegas?",
        options: [
          "Nada: el servidor nuevo retoma su petición automáticamente donde quedó.",
          "Su conexión se corta a la mitad y recibe un error, sin saber si pagó.",
          "La petición se encola en el servidor nuevo y se procesa al día siguiente.",
        ],
        answer: 1,
        explanation: "Si el proceso muere de golpe, las peticiones en curso se cortan. En un pago, eso deja a la persona sin saber si se cobró. `Shutdown` evita ese corte.",
      },
      {
        type: "try",
        prompt: "Revisa un servidor que arranca con `http.ListenAndServe(\":8080\", mux)`. Enumera los tres cambios que harías antes de llevarlo a producción.",
        answer: "1) Crear un `http.Server` con al menos `ReadHeaderTimeout` (idealmente los cuatro timeouts). 2) Envolver el mux con un middleware de logs con `slog`. 3) Agregar el apagado elegante con `signal.NotifyContext` y `srv.Shutdown`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu servidor ya se comporta como uno profesional. Pero ¿cómo sabes que sigue funcionando después del próximo cambio? En la próxima lección vas a escribir tests como los de los equipos que trabajan con Go.",
      },
    ],
    keyTakeaways: [
      "Un middleware es una función `func(http.Handler) http.Handler` que envuelve a otro handler.",
      "Registra con `log/slog`: logs estructurados, en JSON en producción.",
      "Configura timeouts en `http.Server` y en `http.Client`: por defecto no tienen.",
      "Con `signal.NotifyContext` y `srv.Shutdown`, despliegas sin cortar peticiones.",
    ],
  },
  {
    slug: "go-testing-tablas-httptest-y-fuzzing",
    title: "Testing: tablas, httptest y fuzzing",
    summary: "Escribe tests de tabla con t.Run, prueba handlers con httptest sin abrir puertos y deja que el fuzzing encuentre los casos que no imaginaste.",
    skillId: "go",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests de tabla, probar un handler con `httptest` y encontrar casos borde con fuzzing.",
    blocks: [
      {
        type: "p",
        text: "Cambias una línea del cálculo de envío para soportar una zona nueva y, sin darte cuenta, rompes el precio de los envíos de más de 10 kilos. Lo descubre un cliente una semana después. Un test automático lo habría detectado en segundos, antes de que el cambio saliera de tu computadora.",
      },
      {
        type: "term",
        term: "Test",
        definition: "código que ejecuta tu código con datos conocidos y comprueba que el resultado sea el esperado. Si no lo es, avisa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la lista de control de un piloto antes de despegar: los mismos puntos, en el mismo orden, cada vez. Nadie confía en «me acuerdo». Los tests son esa lista para tu código: se repasan solos con cada cambio.",
      },
      { type: "h2", text: "Tests de tabla" },
      {
        type: "code",
        lang: "go",
        code: `func TestCostoEnvio(t *testing.T) {
	casos := []struct {
		nombre, zona string
		peso, want   int
	}{
		{"local liviano", "local", 1, 310}, {"nacional", "nacional", 2, 950},
	}
	for _, c := range casos {
		t.Run(c.nombre, func(t *testing.T) {
			if got, _ := costoEnvio(c.zona, c.peso); got != c.want {
				t.Errorf("costoEnvio(%q, %d) = %d, want %d", c.zona, c.peso, got, c.want)
			}
		})
	}
}`,
        caption: "Va en envio_test.go, junto a envio.go. Cada fila de casos es un subtest.",
      },
      {
        type: "term",
        term: "Test de tabla",
        definition: "un test que recorre una lista de casos (entrada y resultado esperado) con el mismo código de comprobación. Agregar un caso es agregar una fila.",
      },
      {
        type: "p",
        text: "Los tests viven en archivos que terminan en `_test.go` y en funciones `TestXxx(t *testing.T)`. `go test ./...` los ejecuta todos. `t.Run` crea un subtest con nombre para cada caso, que puedes correr por separado. `t.Errorf` marca el fallo y sigue; `t.Fatalf` frena el test actual.",
      },
      {
        type: "check",
        question: "Encuentras un bug: los envíos de peso 0 cobran 300 en lugar de dar error. ¿Qué haces primero?",
        options: [
          "Arreglas el código y lo pruebas a mano con `go run` y un envío de peso 0.",
          "Agregas una fila a la tabla con ese caso, ves que falla, y después arreglas.",
          "Borras los tests viejos de envíos porque no detectaron el bug.",
        ],
        answer: 1,
        explanation: "Primero el test que reproduce el bug: así compruebas que el test lo detecta y que tu arreglo lo resuelve. Y queda para siempre como protección contra que vuelva.",
      },
      { type: "h2", text: "Probar handlers con httptest" },
      {
        type: "code",
        lang: "go",
        code: `func TestObtenerProductoInexistente(t *testing.T) {
	req := httptest.NewRequest("GET", "/productos/999", nil)
	rec := httptest.NewRecorder() // un ResponseWriter que guarda lo escrito

	mux := http.NewServeMux()
	mux.HandleFunc("GET /productos/{id}", obtenerProducto)
	mux.ServeHTTP(rec, req)

	if rec.Code != http.StatusNotFound {
		t.Fatalf("status = %d, want 404", rec.Code)
	}
}`,
      },
      {
        type: "p",
        text: "`httptest.NewRecorder` reemplaza a la red: el handler escribe ahí y tú revisas el código de estado y el cuerpo. No se abre ningún puerto, así que el test es rápido y no falla porque algo esté ocupado. Si necesitas un servidor real, por ejemplo para probar un cliente HTTP, `httptest.NewServer` levanta uno temporal.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "En CI ejecuta `go test -race -shuffle=on ./...`. `-race` busca data races mientras corren los tests y `-shuffle=on` cambia el orden para destapar tests que dependen unos de otros. Con `-cover` ves qué porcentaje del código ejecutaron. En tus funciones auxiliares de test, `t.Helper()` hace que el fallo apunte a la línea del test, y `t.Cleanup` registra limpiezas.",
      },
      { type: "h2", text: "Fuzzing: casos que no imaginaste" },
      {
        type: "term",
        term: "Fuzzing",
        definition: "generar automáticamente miles de entradas distintas, a partir de unos ejemplos, para buscar las que hacen fallar o romper tu código.",
      },
      {
        type: "code",
        lang: "go",
        code: `func FuzzIniciales(f *testing.F) {
	f.Add("Muñoz", 3) // ejemplos iniciales
	f.Add("", 0)
	f.Fuzz(func(t *testing.T, s string, n int) {
		got := iniciales(s, n)
		if utf8.ValidString(s) && !utf8.ValidString(got) {
			t.Errorf("iniciales(%q, %d) devolvió texto inválido %q", s, n, got)
		}
	})
}`,
      },
      {
        type: "p",
        text: "Ejecútalo con `go test -fuzz=FuzzIniciales -fuzztime=30s`. Go va mutando las entradas y, si encuentra una que falla (aquí, un `n` negativo provoca un panic), la guarda en `testdata/fuzz/`. Sube esa carpeta al repositorio: desde entonces, cada `go test` normal repite ese caso.",
      },
      {
        type: "check",
        question: "¿En qué código conviene más invertir en fuzzing?",
        options: [
          "En una función que suma dos enteros, porque tiene muchos casos posibles.",
          "En un parser que lee archivos o JSON que mandan los usuarios.",
          "En los mensajes de log, que se escriben miles de veces por día.",
        ],
        answer: 1,
        explanation: "El fuzzing rinde donde entran datos de afuera, con formas que nadie imagina: parsers, decodificadores, validaciones. Es donde un caso raro puede causar un panic o un agujero de seguridad.",
      },
      {
        type: "try",
        prompt: "Tu función `Notificar` usa un `Notificador` para enviar emails. ¿Cómo la testearías sin mandar emails de verdad?",
        answer: "Con un notificador falso que cumpla la interfaz y guarde lo que recibió, como el de la lección de interfaces. En el test pasas `&notificadorFalso{}`, llamas a `Notificar` y verificas que `destinos` contenga el email esperado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests te dicen si el código es correcto, no si es rápido. Cuando un endpoint empieza a tardar, la tentación es adivinar dónde está el problema. En la próxima lección vas a medirlo.",
      },
    ],
    keyTakeaways: [
      "Los tests van en archivos `_test.go` con funciones `TestXxx` y se ejecutan con `go test ./...`.",
      "Los tests de tabla con `t.Run` cubren muchos casos con un solo código de comprobación.",
      "`httptest.NewRecorder` prueba handlers sin red; `httptest.NewServer` levanta uno real.",
      "El fuzzing encuentra entradas que rompen tu código; sube `testdata/fuzz` al repositorio.",
    ],
  },
  {
    slug: "go-rendimiento-benchmarks-y-pprof",
    title: "Rendimiento: benchmarks y pprof",
    summary: "Mide antes de optimizar: benchmarks con b.Loop, perfiles con pprof, las optimizaciones que más rinden y cómo ajustar la memoria en un contenedor.",
    skillId: "go",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "medir con un benchmark, encontrar el cuello de botella con pprof y ajustar la memoria del runtime en un contenedor.",
    blocks: [
      {
        type: "p",
        text: "El endpoint que genera el reporte de ventas tarda dos segundos. Un compañero está seguro de que el problema es la base de datos; otro, de que es el JSON. Pasan una tarde cambiando código «por las dudas» y el reporte sigue tardando lo mismo. Optimizar sin medir es adivinar.",
      },
      {
        type: "term",
        term: "Benchmark",
        definition: "un test especial que ejecuta un código muchas veces y mide cuánto tarda cada vez y cuánta memoria pide.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un médico: antes de recetar, pide análisis. No opera la rodilla porque «suele ser la rodilla». El benchmark es el análisis que dice si algo está mal; el perfil es la radiografía que muestra dónde.",
      },
      { type: "h2", text: "Medir con un benchmark" },
      {
        type: "code",
        lang: "go",
        code: `func BenchmarkReporte(b *testing.B) {
	ventas := ventasDePrueba(10_000) // preparación: no se mide
	b.ReportAllocs()                 // muestra cuánta memoria pide
	for b.Loop() {                   // Go 1.24+: mide solo esto
		generarReporte(ventas)
	}
}`,
      },
      {
        type: "code",
        lang: "bash",
        code: `go test -bench=Reporte -count=10 ./internal/reportes > antes.txt
# ... aplicas el cambio ...
go test -bench=Reporte -count=10 ./internal/reportes > despues.txt
go run golang.org/x/perf/cmd/benchstat@latest antes.txt despues.txt`,
        caption: "benchstat compara las dos mediciones y dice si la diferencia es real o ruido.",
      },
      {
        type: "p",
        text: "`b.Loop()` repite el cuerpo las veces necesarias para medir con precisión, sin contar la preparación. El resultado dice cuánto tarda cada vuelta y cuántas asignaciones de memoria hace. Ejecutar varias veces con `-count` y comparar con `benchstat` evita celebrar una mejora que en realidad fue ruido.",
      },
      {
        type: "check",
        question: "Corres un benchmark una vez antes y una vez después de tu cambio, y pasa de 1,02 ms a 0,98 ms. ¿Qué concluyes?",
        options: [
          "Mejoró un 4 %: la diferencia se ve clara entre las dos corridas, así que está listo para subir.",
          "Nada todavía: con una sola medición puede ser ruido; repite con `-count` y usa `benchstat`.",
          "Empeoró, porque los benchmarks miden al revés y un número más chico es un resultado peor.",
        ],
        answer: 1,
        explanation: "La máquina hace otras cosas mientras mides, y eso mueve los números. Con varias repeticiones, `benchstat` calcula si la diferencia es estadísticamente significativa.",
      },
      { type: "h2", text: "Encontrar el culpable con pprof" },
      {
        type: "term",
        term: "Perfil (profile)",
        definition: "un registro de dónde pasa el tiempo o dónde pide memoria tu programa, función por función, mientras corre.",
      },
      {
        type: "code",
        lang: "bash",
        code: `go test -bench=Reporte -cpuprofile=cpu.out -memprofile=mem.out ./internal/reportes
go tool pprof -http=:8081 cpu.out   # abre un gráfico interactivo en el navegador`,
      },
      {
        type: "p",
        text: "`pprof` muestra un gráfico de llamas: cada barra es una función y su ancho, cuánto tiempo consumió. Lo habitual es descubrir que el culpable es algo inesperado, como convertir fechas a texto en un bucle. En un servicio corriendo, importar `net/http/pprof` expone perfiles en vivo, siempre en un puerto interno.",
      },
      {
        type: "list",
        items: [
          "**Preasignar:** `make([]T, 0, n)` y `make(map[K]V, n)` cuando conoces el tamaño.",
          "**Evitar conversiones repetidas** entre `string` y `[]byte` dentro de bucles.",
          "**Armar texto con `strings.Builder`**, no con `+=`.",
          "**Sacar del bucle** lo que no cambia, como compilar una expresión regular.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los endpoints de `net/http/pprof` muestran detalles internos de tu programa. Nunca los expongas en el puerto público: sírvelos en otro puerto, solo accesible desde la red interna o localhost.",
      },
      { type: "h2", text: "La memoria en un contenedor" },
      {
        type: "p",
        text: "El recolector de basura de Go libera la memoria que ya no usas. Si tu contenedor tiene un límite de 512 MiB, puedes avisarle a Go con la variable `GOMEMLIMIT=450MiB`: el recolector trabajará más cuando se acerque, y bajará el riesgo de que el sistema mate el proceso por falta de memoria. Desde Go 1.25, además, el runtime respeta el límite de CPU del contenedor.",
      },
      {
        type: "check",
        question: "Tu servicio en un contenedor de 1 GiB se reinicia cada tanto con «OOMKilled» (sin memoria), aunque en promedio usa 600 MiB. ¿Qué pruebas primero?",
        options: [
          "Reescribir el servicio en otro lenguaje con menos consumo de memoria que Go.",
          "Fijar `GOMEMLIMIT` un poco por debajo del límite y revisar el perfil de memoria.",
          "Desactivar el recolector de basura para que no use memoria extra al correr.",
        ],
        answer: 1,
        explanation: "`GOMEMLIMIT` le dice al recolector hasta dónde puede llegar, así actúa antes del límite. El perfil de memoria (`heap`) te muestra si hay algo que crece sin control, como una caché sin tope.",
      },
      {
        type: "try",
        prompt: "Un benchmark muestra 12.000 asignaciones de memoria por vuelta en una función que arma una lista de 10.000 elementos con `append`. ¿Qué cambio probarías y cómo comprobarías que sirvió?",
        answer: "Preasignar el slice con `make([]T, 0, 10000)` para que `append` no tenga que mudar los datos varias veces. Después correría el benchmark con `-count=10` antes y después y compararía con `benchstat`: deberían bajar las asignaciones y el tiempo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un servicio rápido y correcto todavía puede ser vulnerable. En la próxima lección vas a ver los errores de seguridad más comunes en Go y cómo la biblioteca estándar te ayuda a evitarlos.",
      },
    ],
    keyTakeaways: [
      "Mide antes de optimizar: escribe benchmarks con `b.Loop()` y compáralos con `benchstat`.",
      "`pprof` muestra en qué funciones se va el tiempo y la memoria.",
      "Las mejoras más comunes: preasignar, evitar conversiones y sacar trabajo de los bucles.",
      "En contenedores, `GOMEMLIMIT` ayuda al recolector a no pasarse del límite de memoria.",
    ],
  },
  {
    slug: "go-seguridad",
    title: "Seguridad en Go",
    summary: "Evita SQL armado a mano, HTML sin escapar, rutas de usuarios que escapan de su carpeta, tokens predecibles y dependencias con vulnerabilidades conocidas.",
    skillId: "go",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "reconocer y corregir los usos peligrosos más comunes: SQL armado a mano, HTML sin escapar, rutas de usuarios, aleatoriedad insegura y dependencias vulnerables.",
    blocks: [
      {
        type: "p",
        text: "Go tiene fama de seguro: no puedes leer memoria fuera de un slice ni hacer aritmética con punteros. Pero las vulnerabilidades reales casi nunca vienen del lenguaje, sino de cómo se usa: una búsqueda que arma el SQL pegando texto, un token generado con números predecibles, una librería vieja con un fallo conocido.",
      },
      {
        type: "term",
        term: "Inyección",
        definition: "un ataque en el que alguien mete instrucciones dentro de un dato (un nombre, una búsqueda) y tu programa termina ejecutándolas como si fueran código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina un formulario en papel donde el empleado copia tu respuesta dentro de una orden: «Entregar a: ___». Si escribes «Ana. Además, abrir la caja fuerte», y el empleado lo copia tal cual, ejecuta tu orden extra. Un placeholder es una casilla que solo acepta un dato, nunca una orden.",
      },
      { type: "h2", text: "SQL, HTML y comandos" },
      {
        type: "code",
        lang: "go",
        code: `// MAL: el email del usuario se vuelve parte del SQL
q := "SELECT id FROM usuarios WHERE email = '" + email + "'"

// BIEN: el driver envía el dato aparte, como un valor
row := db.QueryRowContext(ctx, "SELECT id FROM usuarios WHERE email = $1", email)

// HTML: html/template escapa según el contexto
tpl := template.Must(template.New("t").Parse("<p>Hola, {{.Nombre}}</p>"))

// comandos: sin shell, cada argumento por separado
cmd := exec.CommandContext(ctx, "convert", entrada, "-resize", "200x200", salida)`,
      },
      {
        type: "p",
        text: "Con placeholders (`$1` en PostgreSQL, `?` en MySQL), el dato nunca se mezcla con la consulta. `html/template` convierte un `<script>` escrito por un usuario en texto inofensivo; `text/template`, en cambio, no escapa nada y nunca debe usarse para HTML. Y `exec.Command` sin pasar por `sh -c` evita que un nombre de archivo se convierta en un comando.",
      },
      {
        type: "check",
        question: "Un compañero arma la consulta con `fmt.Sprintf(\"... WHERE nombre = '%s'\", nombre)` porque «el nombre ya viene validado del formulario». ¿Qué le dices?",
        options: [
          "Que está bien si el formulario tiene validación en el navegador y el campo no acepta comillas.",
          "Que use un placeholder: la validación del navegador se salta fácil y el dato no va en el SQL.",
          "Que use `%q` en lugar de `%s`, que pone las comillas y escapa el texto de forma segura.",
        ],
        answer: 1,
        explanation: "Cualquiera puede enviar un pedido sin pasar por tu formulario. Y comillas a mano no son una defensa. Los placeholders separan dato y consulta siempre.",
      },
      { type: "h2", text: "Rutas que eligen los usuarios" },
      {
        type: "code",
        lang: "go",
        code: `raiz, err := os.OpenRoot("/srv/subidas") // Go 1.24+
if err != nil {
	return err
}
defer raiz.Close()

f, err := raiz.Open(nombreDelUsuario) // "../../etc/passwd" falla`,
      },
      {
        type: "p",
        text: "Si un usuario elige el nombre del archivo que descarga, puede pedir `../../etc/passwd` y salir de tu carpeta. A esto se le llama *path traversal*. `os.OpenRoot` crea una raíz de la que no se puede escapar, ni con `..` ni con enlaces simbólicos. Es más seguro que limpiar la ruta a mano.",
      },
      { type: "h2", text: "Secretos y aleatoriedad" },
      {
        type: "term",
        term: "Aleatoriedad criptográfica",
        definition: "números aleatorios imposibles de predecir aunque conozcas los anteriores. Son los únicos aptos para tokens, contraseñas temporales o ids de sesión.",
      },
      {
        type: "list",
        items: [
          "Para tokens usa `crypto/rand`: `rand.Text()` (Go 1.24+) devuelve un texto aleatorio seguro. Nunca `math/rand`.",
          "Para comparar secretos usa `subtle.ConstantTimeCompare`, que tarda lo mismo acierte o no.",
          "Para guardar contraseñas usa `bcrypt` o `argon2` de `golang.org/x/crypto`; nunca las guardes tal cual ni con un hash rápido.",
          "Nunca escribas contraseñas, tokens ni datos personales completos en los logs.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: generar el código de «recuperar contraseña» con `math/rand`. Sus números siguen un patrón y alguien que vea varios puede adivinar los siguientes. Para todo lo que proteja una cuenta, `crypto/rand`.",
      },
      { type: "h2", text: "Dependencias con fallos conocidos" },
      {
        type: "code",
        lang: "bash",
        code: `go install golang.org/x/vuln/cmd/govulncheck@latest
govulncheck ./...`,
      },
      {
        type: "p",
        text: "`govulncheck` revisa tus dependencias y el propio Go contra la base de datos oficial de vulnerabilidades. A diferencia de otros escáneres, solo te avisa si tu código **realmente llama** a la función afectada, así que casi no da falsas alarmas. Córrelo en CI y actualiza también la versión de Go: muchas correcciones llegan en versiones menores.",
      },
      {
        type: "check",
        question: "Tu servicio genera los ids de sesión con `math/rand.Int()` y guarda las contraseñas con SHA-256. ¿Qué cambias?",
        options: [
          "Nada: SHA-256 es un hash seguro para contraseñas y los ids de `math/rand` son suficientemente largos.",
          "Los ids con `crypto/rand` y las contraseñas con `bcrypt` o `argon2`, lentos de atacar a propósito.",
          "Solo los ids, con `crypto/rand`; SHA-256 está bien para contraseñas porque no se puede revertir.",
        ],
        answer: 1,
        explanation: "SHA-256 es rapidísimo, y eso es malo para contraseñas: un atacante prueba miles de millones por segundo. `bcrypt` y `argon2` son lentos a propósito. Y `math/rand` es predecible.",
      },
      {
        type: "try",
        prompt: "Revisa este handler mentalmente: lee `?archivo=` de la URL, lo concatena con `/srv/reportes/` y devuelve ese archivo. ¿Qué ataque permite y cómo lo corriges?",
        answer: "Permite path traversal: `?archivo=../../etc/passwd` lee cualquier archivo del servidor. Se corrige abriendo una raíz con `os.OpenRoot(\"/srv/reportes\")` y usando `raiz.Open(nombre)`, y mejor aún validando que el nombre sea uno de los reportes permitidos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya es correcto, rápido y seguro. Queda el último paso: compilarlo, empaquetarlo y llevarlo a producción con controles automáticos que eviten los errores más comunes.",
      },
    ],
    keyTakeaways: [
      "Usa placeholders en SQL, `html/template` para HTML y `exec.Command` sin shell.",
      "Abre archivos elegidos por usuarios dentro de un `os.OpenRoot`.",
      "Tokens con `crypto/rand`, contraseñas con `bcrypt` o `argon2`, y nada secreto en los logs.",
      "`govulncheck` en CI detecta vulnerabilidades que tu código realmente alcanza.",
    ],
  },
  {
    slug: "go-del-codigo-a-produccion",
    title: "Del código a producción",
    summary: "Compila un binario estático, empaquétalo en una imagen mínima, arma los controles de CI y evita los errores más comunes de Go en producción.",
    skillId: "go",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "compilar un binario estático, empaquetarlo en una imagen mínima, armar los controles de CI y evitar los errores más comunes.",
    blocks: [
      {
        type: "p",
        text: "Tu API está lista y el equipo quiere desplegarla en la nube cada vez que se aprueba un cambio. Necesitas tres cosas: un binario que corra en los servidores (que usan Linux, aunque tú programes en una Mac), una imagen de contenedor liviana y segura, y controles automáticos que frenen el código roto antes de que llegue.",
      },
      {
        type: "term",
        term: "Binario estático",
        definition: "un ejecutable que trae adentro todo lo que necesita, sin depender de librerías instaladas en el sistema. Corre en una imagen casi vacía.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una mudanza. Puedes llevar el mueble armado con todas sus herramientas y repuestos (una imagen con el compilador adentro), o solo el mueble terminado (el binario). Para el camión de producción, solo el mueble: pesa menos y no deja herramientas sueltas que alguien pueda usar mal.",
      },
      { type: "h2", text: "Compilar para otra plataforma" },
      {
        type: "code",
        lang: "bash",
        code: `CGO_ENABLED=0 GOOS=linux GOARCH=arm64 \\
  go build -trimpath -ldflags="-s -w" -o bin/api ./cmd/api`,
        caption: "-trimpath quita rutas de tu computadora del binario; -s -w lo achica quitando datos de depuración.",
      },
      {
        type: "p",
        text: "Con `GOOS` y `GOARCH` eliges el sistema y el procesador de destino, sin instalar nada extra. `CGO_ENABLED=0` desactiva el uso de código en C y garantiza un binario totalmente estático. Así, desde una Mac compilas para los servidores Linux con procesadores ARM.",
      },
      {
        type: "check",
        question: "Programas en Windows y el servidor de producción es Linux en un procesador `amd64`. ¿Qué haces?",
        options: [
          "Instalas Linux en tu computadora para poder compilar el binario.",
          "Compilas con `GOOS=linux GOARCH=amd64 go build ...` desde Windows.",
          "Subes el código fuente y lo compilas a mano en el servidor.",
        ],
        answer: 1,
        explanation: "Go compila para otras plataformas con solo cambiar dos variables. En la práctica, el CI suele hacerlo dentro de un contenedor, pero el mecanismo es el mismo.",
      },
      { type: "h2", text: "Una imagen mínima" },
      {
        type: "term",
        term: "Imagen multietapa",
        definition: "un Dockerfile con varias etapas: una con todas las herramientas para compilar y otra final que solo copia el resultado.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM golang:1.26 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/api ./cmd/api

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/api /api
USER nonroot:nonroot
ENTRYPOINT ["/api"]`,
        caption: "La imagen final pesa pocos MB: sin compilador, sin shell y sin usuario administrador.",
      },
      {
        type: "p",
        text: "Copiar `go.mod` y `go.sum` antes que el resto permite que Docker reutilice las dependencias descargadas si solo cambió tu código. La imagen final `distroless` no tiene shell ni gestor de paquetes: si alguien logra entrar, tiene muy poco con qué trabajar. Y corre como un usuario sin privilegios.",
      },
      { type: "h2", text: "Los controles de CI" },
      {
        type: "list",
        ordered: true,
        items: [
          "`gofmt -l .` no debe listar archivos: todo el código tiene el formato oficial.",
          "`go vet ./...` y `staticcheck ./...` encuentran errores que compilan.",
          "`go test -race ./...` ejecuta los tests buscando data races.",
          "`govulncheck ./...` revisa vulnerabilidades conocidas.",
          "`go build` del binario final, con la versión de Go fijada en `go.mod`.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Expón un endpoint `/healthz` que responda 200 si el proceso está vivo: la plataforma lo consulta para saber si reiniciarlo. Y desde Go 1.26, `go fix ./...` moderniza automáticamente el código viejo a las formas actuales del lenguaje.",
      },
      {
        type: "compare",
        caption: "Errores comunes en producción y dónde los viste en esta ruta",
        columns: ["Síntoma", "Remedio"],
        rows: [
          { label: "Servidor sin timeouts", values: ["Conexiones colgadas, sin recursos", "`http.Server` con timeouts (lección 20)"] },
          { label: "Goroutines que no terminan", values: ["La memoria crece sin parar", "`ctx.Done()` y canales con buffer (16 y 18)"] },
          { label: "Mapa compartido sin mutex", values: ["`concurrent map writes` y caída", "`sync.Mutex` y `-race` (17)"] },
          { label: "Error ignorado con `_`", values: ["Datos en cero o panic por nil", "`if err != nil` siempre (13)"] },
        ],
      },
      {
        type: "check",
        question: "Tu servicio se reinicia en cada despliegue y algunas compras quedan cortadas. Los logs muestran que el proceso termina apenas llega `SIGTERM`. ¿Qué falta?",
        options: [
          "Más réplicas del servicio, para que siempre haya una atendiendo.",
          "El apagado elegante con `signal.NotifyContext` y `srv.Shutdown`.",
          "Una imagen de contenedor más grande, que tarde más en apagarse.",
        ],
        answer: 1,
        explanation: "Si el proceso muere al recibir la señal, corta las peticiones en curso. `Shutdown` espera a que terminen antes de salir. Más réplicas ayudan, pero no evitan el corte de las que ya estaban atendiendo.",
      },
      {
        type: "try",
        prompt: "Arma de memoria el pipeline de CI para tu API: ¿qué pasos pondrías, en qué orden, y cuál frenaría el despliegue si falla?",
        answer: "Un orden razonable: formato (`gofmt -l`), análisis (`go vet` y `staticcheck`), tests con `-race`, `govulncheck` y, por último, construir la imagen y desplegar. Cualquiera de los cuatro primeros que falle frena el despliegue: es lo que los hace útiles.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: puedes construir, testear, asegurar y desplegar servicios en Go como en un equipo real. El mejor paso siguiente es practicar: resuelve los ejercicios de la ruta y arma un servicio pequeño propio de punta a punta.",
      },
    ],
    keyTakeaways: [
      "`CGO_ENABLED=0` con `GOOS` y `GOARCH` compila un binario estático para cualquier plataforma.",
      "Una imagen multietapa con `distroless` deja solo el binario, sin shell y sin privilegios.",
      "En CI: formato, `go vet`, `staticcheck`, tests con `-race` y `govulncheck`.",
      "Timeouts, contextos, mutex y apagado elegante evitan los errores más comunes en producción.",
    ],
  },
];

export default lessons;
