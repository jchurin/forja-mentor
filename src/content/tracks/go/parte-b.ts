import type { Lesson } from "../../types";

/** Go: Tus propios tipos, Cuando algo falla y el inicio de Concurrencia (lecciones 9–16). Ver docs/curriculum/go.md */
const lessons: Lesson[] = [
  {
    slug: "go-punteros-y-receptores",
    title: "Punteros y receptores",
    summary: "Por qué tu método Agregar no agrega nada: punteros, & y *, receptores por valor o por puntero, y cómo evitar el panic del puntero nil.",
    skillId: "go",
    level: "principiante",
    minutes: 8,
    module: "Tus propios tipos",
    objective: "decidir si un método recibe el valor o un puntero y evitar el pánico por puntero `nil`.",
    blocks: [
      {
        type: "p",
        text: "Escribes un método `Agregar` para sumar una línea a un pedido. Lo llamas tres veces, imprimes el pedido y… sigue vacío. No hay ningún error, el código compila y el método se ejecuta. Este bug le pasa a casi todas las personas que empiezan con Go, y entenderlo te enseña cómo Go pasa los datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Si le das a un pintor una **fotocopia** del plano de tu casa, puede rayarla entera y tu casa no cambia. Si le das la **dirección** de tu casa, va y pinta la de verdad. En Go, pasar un valor es dar una fotocopia; pasar un puntero es dar la dirección.",
      },
      {
        type: "term",
        term: "Puntero",
        definition: "un valor que guarda la dirección en memoria de otra variable. Con él puedes leer y modificar la variable original, no una copia.",
      },
      { type: "h2", text: "El bug del pedido vacío" },
      {
        type: "code",
        lang: "go",
        code: `// receptor por VALOR: trabaja sobre una copia
func (p Pedido) AgregarMal(l Linea) {
	p.Lineas = append(p.Lineas, l) // cambia la copia y se pierde
}

// receptor PUNTERO: trabaja sobre el pedido original
func (p *Pedido) Agregar(l Linea) {
	p.Lineas = append(p.Lineas, l)
}

ped := Pedido{ID: "A-17"}
ped.AgregarMal(Linea{SKU: "yerba"})
ped.Agregar(Linea{SKU: "café"})
fmt.Println(len(ped.Lineas)) // 1: solo funcionó Agregar`,
      },
      {
        type: "term",
        term: "Receptor",
        definition: "el valor sobre el que actúa un método, escrito entre `func` y el nombre: `(p Pedido)` recibe una copia; `(p *Pedido)`, un puntero al original.",
      },
      {
        type: "p",
        text: "Con `(p Pedido)`, Go copia el pedido entero al llamar al método: el `append` modifica esa copia, que desaparece al terminar. Con `(p *Pedido)`, el método recibe la dirección y modifica el pedido real. Fíjate que la llamada se escribe igual, `ped.Agregar(...)`: Go toma la dirección por ti.",
      },
      {
        type: "check",
        question: "Tienes `func (c Cuenta) Depositar(monto int64) { c.Saldo += monto }`. Llamas a `cuenta.Depositar(500)` con un saldo de 1000. ¿Cuánto queda en `cuenta.Saldo`?",
        options: [
          "1500, porque el método sumó el monto al saldo.",
          "1000, porque el método modificó una copia.",
          "Da error de compilación por el receptor.",
        ],
        answer: 1,
        explanation: "El receptor es por valor, así que `c` es una fotocopia. La suma ocurre en la copia y se pierde. Con `func (c *Cuenta) Depositar(...)` el saldo quedaría en 1500.",
      },
      { type: "h2", text: "& y *: tomar y usar una dirección" },
      {
        type: "code",
        lang: "go",
        code: `x := 10
p := &x        // & toma la dirección de x; p es de tipo *int
*p = 20        // * llega a la variable apuntada y la cambia
fmt.Println(x) // 20

var q *Pedido     // un puntero sin dirección vale nil
fmt.Println(q == nil) // true
// q.ID = "B-1"   // panic: invalid memory address or nil pointer dereference`,
      },
      {
        type: "term",
        term: "Desreferenciar",
        definition: "seguir un puntero hasta la variable a la que apunta, para leerla o cambiarla. En Go se escribe con `*` o, en structs, con el punto directamente.",
      },
      {
        type: "p",
        text: "Los punteros de Go son mansos: no se puede hacer aritmética con ellos y la memoria la libera el recolector de basura, así que puedes devolver `&Pedido{...}` desde una función sin miedo. El único peligro real es el puntero `nil`: usarlo detiene el programa con un panic.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: una función devuelve `(*Pedido, error)`, se ignora el error y se usa el pedido. Si hubo error, el pedido es `nil` y la siguiente línea explota. Revisa siempre el error antes de tocar el resultado.",
      },
      { type: "h2", text: "Cuándo usar cada receptor" },
      {
        type: "compare",
        caption: "Receptor por valor o por puntero",
        columns: ["Por valor (p Pedido)", "Por puntero (p *Pedido)"],
        rows: [
          { label: "Puede modificar el original", values: ["No", "Sí"] },
          { label: "Costo al llamar", values: ["Copia todo el struct", "Copia solo una dirección"] },
          { label: "Ideal para", values: ["Tipos pequeños que no cambian (una fecha, un monto)", "Tipos que cambian, grandes o con un mutex"] },
        ],
      },
      {
        type: "p",
        text: "La regla práctica: si algún método necesita modificar el tipo, haz que **todos** sus métodos usen puntero. Mezclar confunde y además afecta a qué interfaces cumple el tipo, como verás en la próxima lección. Si Go te dice «method has pointer receiver», es justamente esto.",
      },
      {
        type: "check",
        question: "Tu tipo `Inventario` tiene un mapa de stock y un `sync.Mutex` para protegerlo, y métodos `Reservar` y `Disponible`. ¿Qué receptor usas?",
        options: [
          "Por valor en los dos, porque es más simple y el mapa se comparte igual.",
          "Puntero en `Reservar` y valor en `Disponible`, que solo lee el stock.",
          "Puntero en los dos: modifica datos y un mutex nunca debe copiarse.",
        ],
        answer: 2,
        explanation: "Copiar un mutex rompe la protección: cada copia tendría su propio candado. Y como `Reservar` modifica, por consistencia todos los métodos usan puntero. `go vet` avisa si copias un mutex.",
      },
      {
        type: "try",
        prompt: "Tienes un tipo `Temperatura` con un solo campo `Celsius float64` y un método que la convierte a Fahrenheit. ¿Receptor por valor o por puntero? ¿Por qué?",
        answer: "Por valor: `func (t Temperatura) Fahrenheit() float64`. El tipo es pequeño, el método solo lee y copiarlo es barato. Usarías puntero si hubiera un método que cambie la temperatura.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes crear tipos con datos y comportamiento. Lo siguiente es la idea más poderosa de Go para que esos tipos trabajen juntos sin conocerse: las interfaces, que en Go se cumplen sin declararlo.",
      },
    ],
    keyTakeaways: [
      "Pasar un valor copia los datos; pasar un puntero comparte el original.",
      "`&x` toma la dirección de `x`; `*p` llega a la variable apuntada.",
      "Si un método modifica el tipo, usa receptor puntero en todos sus métodos.",
      "Usar un puntero `nil` provoca panic: revisa el error antes de usar el resultado.",
    ],
  },
  {
    slug: "go-interfaces-implicitas",
    title: "Interfaces implícitas",
    summary: "Define interfaces pequeñas desde quien las usa, cúmplelas sin declararlo, recupera el tipo concreto con un type switch y esquiva la trampa del nil.",
    skillId: "go",
    level: "intermedio",
    minutes: 9,
    module: "Tus propios tipos",
    objective: "definir una interfaz pequeña desde quien la usa, recuperar el tipo concreto con un type switch y esquivar la trampa del `nil`.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda avisa a los clientes cuando su pedido sale. Hoy lo hace por email; mañana el equipo quiere sumar SMS y WhatsApp. Si la función de avisos depende del código de email, cada canal nuevo obliga a tocarla. Y para probarla sin mandar emails reales necesitas un reemplazo falso.",
      },
      {
        type: "term",
        term: "Interfaz",
        definition: "una lista de métodos que describe un comportamiento, por ejemplo «sabe enviar un mensaje». Cualquier tipo que tenga esos métodos sirve donde se pide la interfaz.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un enchufe. A la pared no le importa si conectas una lámpara, un cargador o una licuadora: solo exige que el aparato tenga la forma de enchufe correcta. Una interfaz es la forma del enchufe; los tipos concretos son los aparatos.",
      },
      { type: "h2", text: "Se cumplen sin declararlo" },
      {
        type: "code",
        lang: "go",
        code: `type Notificador interface {
	Enviar(destino, mensaje string) error
}

type Email struct{ Servidor string }

func (e Email) Enviar(destino, mensaje string) error { /* ... */ return nil }

type SMS struct{ Token string }

func (s SMS) Enviar(destino, mensaje string) error { /* ... */ return nil }

func avisarEnvio(n Notificador, cliente string) error {
	return n.Enviar(cliente, "¡Tu pedido salió!")
}`,
      },
      {
        type: "p",
        text: "`Email` y `SMS` nunca dicen «implemento `Notificador`». Les basta con tener un método `Enviar` con esa misma forma. Esto permite algo poderoso: quien **usa** el comportamiento define la interfaz que necesita, y cualquier tipo existente, incluso de otra librería, puede cumplirla sin cambios.",
      },
      {
        type: "check",
        question: "Una librería externa tiene el tipo `whatsapp.Cliente` con un método `Enviar(destino, mensaje string) error`. Nunca oyó hablar de tu `Notificador`. ¿Puedes pasarlo a `avisarEnvio`?",
        options: [
          "No: la librería tendría que declarar que implementa `Notificador`.",
          "Sí: tiene el método con la misma forma, así que cumple la interfaz.",
          "Solo si lo conviertes con `Notificador(cliente)` y un `import` especial.",
        ],
        answer: 1,
        explanation: "En Go las interfaces se cumplen implícitamente. Si el tipo tiene los métodos con la misma firma, sirve. Si el método tuviera receptor puntero, tendrías que pasar un `*whatsapp.Cliente`.",
      },
      { type: "h2", text: "Interfaces pequeñas, definidas por quien las usa" },
      {
        type: "p",
        text: "Las mejores interfaces de Go tienen uno o dos métodos: `io.Reader` (sabe leer bytes), `io.Writer` (sabe escribirlos), `fmt.Stringer` (sabe describirse como texto) y `error`. Cuanto más pequeña, más tipos la cumplen. El consejo clásico es: **acepta interfaces, devuelve structs**.",
      },
      {
        type: "p",
        text: "Muchas piezas de la biblioteca estándar funcionan así. `sort.Interface` y `container/heap` te piden unos pocos métodos (`Len`, `Less`, `Swap`…) y, a cambio, ordenan tus datos o te dan una cola de prioridad sobre ellos.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "No crees una interfaz «por las dudas» al lado de cada struct. Espera a tener dos implementaciones, o un test que necesite un reemplazo falso, y defínela en el paquete que la consume. Una interfaz de 15 métodos suele ser un diseño traído de otro lenguaje.",
      },
      { type: "h2", text: "Recuperar el tipo concreto" },
      {
        type: "term",
        term: "Type switch",
        definition: "un `switch` que pregunta de qué tipo concreto es el valor guardado en una interfaz y ejecuta el caso que corresponde.",
      },
      {
        type: "code",
        lang: "go",
        code: `func describir(v any) string { // any acepta un valor de cualquier tipo
	switch x := v.(type) {
	case int:
		return fmt.Sprintf("entero %d", x)
	case string:
		return "texto: " + x
	case fmt.Stringer:
		return x.String()
	default:
		return fmt.Sprintf("tipo %T", x)
	}
}
if sms, ok := n.(SMS); ok { // aserción con comma-ok: nunca provoca panic
	fmt.Println("token:", sms.Token)
}`,
      },
      {
        type: "p",
        text: "`any` es la interfaz vacía: todo tipo la cumple porque no pide ningún método. Úsala con moderación, porque el compilador deja de ayudarte a verificar tipos. Para preguntar por un solo tipo, la aserción `v, ok := x.(T)` es más corta que un switch.",
      },
      { type: "h2", text: "La trampa del nil" },
      {
        type: "p",
        text: "Un valor de interfaz guarda dos cosas: un tipo y un valor. Solo es `nil` cuando **los dos** están vacíos. Si guardas en una interfaz un puntero `nil` de un tipo concreto, la interfaz tiene tipo y, por lo tanto, no es `nil`. El caso clásico es con errores:",
      },
      {
        type: "code",
        lang: "go",
        code: `type ErrValidacion struct{ Campo string }

func (e *ErrValidacion) Error() string { return "campo inválido: " + e.Campo }

func validar(nombre string) error {
	var err *ErrValidacion // puntero nil
	if nombre == "" {
		err = &ErrValidacion{Campo: "nombre"}
	}
	return err // MAL: con un nombre válido devuelve un error NO nil
}`,
        caption: "La versión correcta devuelve el nil literal: return nil.",
      },
      {
        type: "check",
        question: "Con el `validar` de arriba, llamas a `err := validar(\"Ana\")`. ¿Qué da `err != nil`?",
        options: [
          "`false`, porque el puntero que guarda la interfaz vale nil y eso la vuelve nil.",
          "`true`: la interfaz guarda un tipo (`*ErrValidacion`) aunque el puntero sea nil.",
          "No compila: no se puede devolver un puntero como `error`.",
        ],
        answer: 1,
        explanation: "La interfaz `error` recibe tipo `*ErrValidacion` y valor nil: como tiene tipo, no es nil. Tu código creerá que hubo un error. Devuelve siempre `nil` literal en el camino feliz.",
      },
      {
        type: "try",
        prompt: "Quieres testear `avisarEnvio` sin mandar mensajes reales. ¿Cómo sería un notificador falso que solo recuerde a quién se le envió?",
        answer: "Un struct con un slice: `type notificadorFalso struct{ destinos []string }` y `func (f *notificadorFalso) Enviar(d, m string) error { f.destinos = append(f.destinos, d); return nil }`. En el test pasas `&notificadorFalso{}` y después revisas `destinos`. Lleva receptor puntero porque modifica el slice.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las interfaces dejan que tipos distintos se usen igual. ¿Y si quieres reutilizar el comportamiento de un tipo dentro de otro? Go no tiene herencia, pero tiene algo más simple: incrustar un tipo dentro de otro.",
      },
    ],
    keyTakeaways: [
      "Un tipo cumple una interfaz con solo tener sus métodos: no se declara.",
      "Prefiere interfaces de uno o dos métodos, definidas en el paquete que las usa.",
      "Un type switch o `v, ok := x.(T)` recuperan el tipo concreto sin riesgo de panic.",
      "Una interfaz con un puntero nil adentro no es nil: devuelve `nil` literal.",
    ],
    practice: ["go-planificador-de-tareas"],
  },
  {
    slug: "go-composicion-con-embedding",
    title: "Composición con embedding",
    summary: "Reutiliza comportamiento sin herencia: incrusta un tipo en otro, aprovecha los métodos promovidos y envuelve una interfaz para sumarle funciones.",
    skillId: "go",
    level: "intermedio",
    minutes: 7,
    module: "Tus propios tipos",
    objective: "reutilizar comportamiento incrustando un tipo dentro de otro y envolver una interfaz para agregarle comportamiento sin herencia.",
    blocks: [
      {
        type: "p",
        text: "Tu sistema tiene clientes y empleados. Los dos tienen nombre, email y un método `Contacto()` que arma el texto «Ana <ana@ejemplo.com>». En un lenguaje con clases harías que ambos hereden de `Persona`. Go no tiene herencia: ¿copias el método dos veces?",
      },
      {
        type: "term",
        term: "Embedding (incrustar)",
        definition: "escribir un tipo como campo sin nombre dentro de un struct. Sus campos y métodos quedan accesibles directamente desde el struct exterior.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una navaja multiuso que trae un destornillador incorporado. No «es» un destornillador, pero lo **tiene** adentro y puedes usarlo directamente desde la navaja. El embedding es eso: el struct exterior tiene al otro adentro y te deja usar sus herramientas sin abrirlo.",
      },
      { type: "h2", text: "Campos y métodos promovidos" },
      {
        type: "code",
        lang: "go",
        code: `type Persona struct {
	Nombre, Email string
}

func (p Persona) Contacto() string { return p.Nombre + " <" + p.Email + ">" }

type Empleado struct {
	Persona       // incrustado: sin nombre de campo
	Legajo  int
}

e := Empleado{Persona: Persona{"Ana", "ana@ejemplo.com"}, Legajo: 42}
fmt.Println(e.Nombre)     // campo promovido
fmt.Println(e.Contacto()) // método promovido: Ana <ana@ejemplo.com>`,
      },
      {
        type: "term",
        term: "Promoción",
        definition: "lo que hace Go al incrustar: los campos y métodos del tipo interno se pueden usar como si fueran del externo, `e.Contacto()` en lugar de `e.Persona.Contacto()`.",
      },
      {
        type: "p",
        text: "`Empleado` ahora tiene `Nombre`, `Email` y `Contacto()` sin escribirlos de nuevo. Como `Contacto` viene de `Persona`, `Empleado` también cumple cualquier interfaz que pida ese método. Si necesitas ser explícito, puedes seguir escribiendo `e.Persona.Nombre`.",
      },
      {
        type: "check",
        question: "Una función recibe una `Persona`. ¿Puedes pasarle directamente un `Empleado`?",
        options: [
          "Sí: un `Empleado` es una `Persona`, como en la herencia.",
          "No: son tipos distintos; tienes que pasar `e.Persona`.",
          "Sí, pero solo si `Empleado` tiene receptor puntero.",
        ],
        answer: 1,
        explanation: "Aquí se rompe la comparación con la herencia: `Empleado` tiene una `Persona` adentro, pero no es una `Persona`. Pasas `e.Persona`. Si la función pidiera una interfaz con `Contacto()`, el `Empleado` sí serviría.",
      },
      { type: "h2", text: "Envolver una interfaz para sumarle algo" },
      {
        type: "p",
        text: "El uso más potente aparece con interfaces. Puedes incrustar una interfaz en un struct y redefinir solo el método que te interesa; el resto pasa directo al valor de adentro. Así se agrega comportamiento, como reintentos, métricas o logs, sin tocar el original.",
      },
      {
        type: "code",
        lang: "go",
        code: `type conReintentos struct {
	Notificador // cualquier notificador: Email, SMS…
	intentos int
}

func (c conReintentos) Enviar(destino, msg string) error {
	var err error
	for range c.intentos {
		if err = c.Notificador.Enviar(destino, msg); err == nil {
			return nil
		}
	}
	return err
}
n := conReintentos{Notificador: SMS{Token: "abc"}, intentos: 3}`,
        caption: "conReintentos sigue cumpliendo Notificador, así que se usa donde antes iba un SMS.",
      },
      {
        type: "diagram",
        caption: "Quien llama a Enviar no sabe que hay un envoltorio: el pedido pasa por conReintentos y llega al SMS.",
        layout: "flow",
        nodes: [
          { label: "avisarEnvio", sub: "pide un Notificador" },
          { label: "conReintentos", sub: "reintenta hasta 3 veces", highlight: true },
          { label: "SMS", sub: "envía de verdad" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si incrustas dos tipos que tienen un método con el mismo nombre, Go no elige: al llamarlo, el compilador marca la ambigüedad. Resuélvelo escribiendo el método en el struct exterior o llamando a cada uno por su nombre de campo.",
      },
      {
        type: "check",
        question: "Quieres registrar en un log cada mensaje que se envía, para cualquier `Notificador`, sin modificar `Email` ni `SMS`. ¿Qué haces?",
        options: [
          "Copias el código de log dentro de `Email.Enviar` y de `SMS.Enviar`, y lo mantienes igual.",
          "Creas un struct que incrusta un `Notificador` y redefine `Enviar` para registrar y delegar.",
          "Haces que `Email` y `SMS` hereden de un tipo `ConLog` que ya tiene el registro hecho.",
        ],
        answer: 1,
        explanation: "Un envoltorio que incrusta la interfaz agrega el log una sola vez y funciona con cualquier canal. Es el mismo patrón que usarás para los middlewares HTTP.",
      },
      {
        type: "try",
        prompt: "Escribe el struct y el método de un notificador `conLog` que imprima «enviando a X» antes de delegar el envío.",
        answer: "`type conLog struct{ Notificador }` y `func (c conLog) Enviar(d, m string) error { fmt.Println(\"enviando a\", d); return c.Notificador.Enviar(d, m) }`. Se usa como `conLog{Notificador: Email{...}}`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las interfaces y el embedding resuelven la reutilización de comportamiento. Pero hay otro tipo de repetición: escribir la misma función para enteros, para decimales y para textos. Para eso Go tiene genéricos.",
      },
    ],
    keyTakeaways: [
      "Incrustar un tipo promueve sus campos y métodos al struct exterior.",
      "Es composición, no herencia: un `Empleado` tiene una `Persona`, no es una.",
      "Incrustar una interfaz y redefinir un método permite envolver comportamiento.",
      "Ese patrón de envoltorio es la base de reintentos, logs y middlewares en Go.",
    ],
  },
  {
    slug: "go-genericos-e-iteradores",
    title: "Genéricos e iteradores",
    summary: "Escribe una función para muchos tipos con parámetros de tipo y restricciones, decide cuándo no hace falta y recorre colecciones con iteradores.",
    skillId: "go",
    level: "intermedio",
    minutes: 9,
    module: "Tus propios tipos",
    objective: "escribir una función genérica con restricciones, decidir cuándo no hace falta y recorrer colecciones con iteradores.",
    blocks: [
      {
        type: "p",
        text: "Escribiste `MaxInt` para encontrar el mayor de una lista de enteros. Después necesitaste `MaxFloat` para precios con decimales y `MaxString` para ordenar nombres. Las tres funciones son idénticas salvo el tipo. Copiar y pegar funciona hasta que encuentras un bug y tienes que arreglarlo en tres lugares.",
      },
      {
        type: "term",
        term: "Genérico",
        definition: "código escrito una sola vez que funciona con varios tipos. El tipo concreto se decide cuando se usa, no cuando se escribe.",
      },
      {
        type: "term",
        term: "Parámetro de tipo",
        definition: "un nombre, normalmente `T`, que ocupa el lugar de un tipo dentro de una función genérica. Se escribe entre corchetes: `func Max[T ...]`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un molde de galletas. El molde es siempre el mismo, pero puedes usarlo con masa de chocolate, de vainilla o de limón. El molde es la función genérica, la masa es el tipo. La restricción es la regla «sirve cualquier masa que se pueda hornear».",
      },
      { type: "h2", text: "Tu primera función genérica" },
      {
        type: "code",
        lang: "go",
        code: `// T puede ser cualquier tipo que se pueda comparar con < y >
func Max[T cmp.Ordered](xs []T) (T, bool) {
	var cero T
	if len(xs) == 0 {
		return cero, false
	}
	m := xs[0]
	for _, x := range xs[1:] {
		m = max(m, x)
	}
	return m, true
}

mayor, _ := Max([]int{3, 9, 4})          // T es int
nombre, _ := Max([]string{"Ana", "Zoe"}) // T es string`,
      },
      {
        type: "term",
        term: "Restricción",
        definition: "la regla que dice qué tipos acepta un parámetro de tipo y, por lo tanto, qué operaciones puedes hacer con él dentro de la función.",
      },
      {
        type: "p",
        text: "`cmp.Ordered` es una restricción de la biblioteca estándar: incluye enteros, decimales y strings, todo lo que se compara con `<`. Al llamar a `Max`, Go deduce `T` de los argumentos, así que casi nunca lo escribes. `var cero T` crea el valor cero del tipo que sea, para devolver algo cuando la lista está vacía.",
      },
      {
        type: "compare",
        caption: "Las restricciones que más vas a usar",
        columns: ["Qué permite", "Ejemplo de uso"],
        rows: [
          { label: "any", values: ["Guardar, pasar y devolver", "Una función `Map` que transforma una lista"] },
          { label: "comparable", values: ["Comparar con `==` y `!=`", "Claves de un mapa, buscar duplicados"] },
          { label: "cmp.Ordered", values: ["Comparar con `<` y `>`", "Máximo, mínimo, ordenar"] },
        ],
      },
      {
        type: "check",
        question: "Escribes `func Contiene[T any](xs []T, v T) bool` y adentro comparas `x == v`. ¿Qué pasa?",
        options: [
          "Funciona con cualquier tipo, porque `any` acepta todo lo que se puede comparar.",
          "No compila: `any` no garantiza que el tipo se compare con `==`; hace falta `comparable`.",
          "Compila, pero falla al ejecutar con strings, porque `==` compara direcciones.",
        ],
        answer: 1,
        explanation: "Con `any` solo puedes hacer lo que vale para todos los tipos, y hay tipos (como los slices) que no se comparan con `==`. Cambia la restricción a `comparable`.",
      },
      { type: "h2", text: "Tipos genéricos" },
      {
        type: "code",
        lang: "go",
        code: `type Pila[T any] struct {
	items []T
}

func (p *Pila[T]) Apilar(v T) { p.items = append(p.items, v) }

func (p *Pila[T]) Desapilar() (T, bool) {
	var cero T
	if len(p.items) == 0 {
		return cero, false
	}
	v := p.items[len(p.items)-1]
	p.items = p.items[:len(p.items)-1]
	return v, true
}`,
        caption: "Una Pila[string] y una Pila[Pedido] comparten el mismo código y son seguras de tipos.",
      },
      {
        type: "p",
        text: "Los genéricos brillan en estructuras de datos (pilas, colas, cachés) y en algoritmos sobre colecciones. Si tu función solo llama métodos de su argumento, una interfaz es más simple: `func Guardar(w io.Writer)` no gana nada con genéricos. Una buena regla: escribe primero la versión concreta y generaliza cuando la copies por segunda vez.",
      },
      { type: "h2", text: "Iteradores: recorrer sin crear listas" },
      {
        type: "p",
        text: "Desde Go 1.23 puedes hacer `range` sobre funciones con la forma `iter.Seq[V]`. Así una colección propia ofrece un recorrido sin exponer cómo guarda los datos ni copiar todo a un slice intermedio. Ya los usaste: `maps.Keys` devuelve un iterador.",
      },
      {
        type: "code",
        lang: "go",
        code: `func Caros(precios []int, limite int) iter.Seq[int] {
	return func(yield func(int) bool) {
		for _, p := range precios {
			if p > limite && !yield(p) {
				return // quien recorre hizo break: paramos
			}
		}
	}
}

for p := range Caros([]int{120, 45, 300}, 100) {
	fmt.Println(p) // 120, 300
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico al escribir un iterador: ignorar lo que devuelve `yield`. Si quien recorre hace `break`, `yield` devuelve `false` y tu función debe terminar. Si sigue llamando a `yield`, el programa se detiene con un panic.",
      },
      {
        type: "check",
        question: "Necesitas una función que reciba cualquier cosa que sepa escribirse en un archivo o en la red. ¿Qué eliges?",
        options: [
          "Una función genérica `func Guardar[W any](w W)`.",
          "Una interfaz: `func Guardar(w io.Writer)`.",
          "Recibir `any` y hacer un type switch con todos los casos.",
        ],
        answer: 1,
        explanation: "Solo necesitas llamar al método `Write`, y eso es exactamente lo que expresa una interfaz. Los genéricos aportan cuando el tipo mismo importa, como en una `Pila[T]` que debe devolver lo que guardó.",
      },
      {
        type: "try",
        prompt: "Escribe la firma de una función genérica `Filtrar` que reciba una lista de cualquier tipo y una función que decide si cada elemento se queda, y devuelva la lista filtrada.",
        answer: "`func Filtrar[T any](xs []T, ok func(T) bool) []T`. Basta `any` porque solo guardas y pasas elementos; nunca los comparas. Adentro: un slice nuevo, un `for range` y `append` para los que cumplen `ok(x)`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto tienes las herramientas para modelar casi cualquier dominio. Ahora toca el tema que más define el estilo de Go y que más extraña al llegar de otros lenguajes: cómo se manejan los errores sin excepciones.",
      },
    ],
    keyTakeaways: [
      "Los genéricos permiten escribir una función o un tipo una vez para muchos tipos.",
      "La restricción (`any`, `comparable`, `cmp.Ordered`) define qué operaciones puedes usar.",
      "Si solo llamas métodos, una interfaz es más simple que un genérico.",
      "Un iterador `iter.Seq` se recorre con `range` y debe parar cuando `yield` devuelve `false`.",
    ],
  },
  {
    slug: "go-errores-como-valores-y-defer",
    title: "Errores como valores y defer",
    summary: "Go no tiene excepciones: devuelve errores, revísalos con if err != nil, define errores centinela y libera recursos con defer aunque algo falle.",
    skillId: "go",
    level: "intermedio",
    minutes: 8,
    module: "Cuando algo falla",
    objective: "devolver y revisar errores con `if err != nil`, definir errores centinela y liberar recursos con `defer`.",
    blocks: [
      {
        type: "p",
        text: "Tu programa abre un archivo de pedidos, lo lee y lo procesa. Puede fallar en cada paso: el archivo no existe, no tienes permisos, una línea viene mal escrita. En muchos lenguajes, un error «salta» y lo atrapa algún bloque lejano. En Go no hay excepciones: cada error se ve, en la línea donde ocurre.",
      },
      {
        type: "term",
        term: "error",
        definition: "una interfaz de Go con un solo método, `Error() string`. Cualquier tipo que sepa describirse como texto puede ser un error.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un control de calidad en una línea de producción: después de cada máquina, alguien revisa la pieza antes de pasarla a la siguiente. Si algo falla, se detiene ahí y se anota qué pasó. El `if err != nil` es ese control después de cada paso que puede fallar.",
      },
      { type: "h2", text: "Devolver y revisar" },
      {
        type: "code",
        lang: "go",
        code: `func leerPedidos(ruta string) ([]Pedido, error) {
	datos, err := os.ReadFile(ruta)
	if err != nil {
		return nil, fmt.Errorf("leer pedidos: %v", err)
	}
	pedidos, err := parsear(datos)
	if err != nil {
		return nil, fmt.Errorf("parsear %s: %v", ruta, err)
	}
	return pedidos, nil
}`,
      },
      {
        type: "p",
        text: "El patrón es siempre el mismo: la función que puede fallar devuelve un `error` como último valor; quien la llama revisa si no es `nil` y decide. Puede reintentar, devolverlo agregando contexto («leer pedidos: …») o traducirlo a un mensaje para el usuario. Parece repetitivo, pero deja a la vista cada punto que puede fallar.",
      },
      {
        type: "check",
        question: "`os.ReadFile` falla porque el archivo no existe. Con el código de arriba, ¿qué pasa?",
        options: [
          "El programa se detiene con una excepción que sube hasta `main`.",
          "`leerPedidos` devuelve `nil` y un error «leer pedidos: …» con la causa.",
          "`parsear` se ejecuta con datos vacíos y no da pedidos.",
        ],
        answer: 1,
        explanation: "Go no lanza nada: `os.ReadFile` devuelve un error, el `if` lo detecta y la función retorna en esa línea, con contexto. `parsear` nunca se ejecuta.",
      },
      { type: "h2", text: "Errores centinela: condiciones con nombre" },
      {
        type: "term",
        term: "Error centinela",
        definition: "un error fijo, creado una vez con `errors.New` y guardado en una variable con nombre, para que quien llama pueda reconocer esa condición concreta.",
      },
      {
        type: "code",
        lang: "go",
        code: `var (
	ErrNoEncontrado = errors.New("pedido no encontrado")
	ErrSinStock     = errors.New("sin stock")
)

func (r *Repo) PorID(id string) (*Pedido, error) {
	p, ok := r.datos[id]
	if !ok {
		return nil, ErrNoEncontrado
	}
	return p, nil
}`,
      },
      {
        type: "p",
        text: "Quien llama puede preguntar por esa condición y actuar distinto: mostrar un 404 si no existe el pedido, un 500 si se cayó la base. La biblioteca estándar está llena de centinelas, como `io.EOF` («se terminó el archivo»). Por convención, los mensajes van en minúscula y sin punto final, porque se encadenan unos con otros.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Maneja cada error una sola vez: o lo registras en el log o lo devuelves, no las dos cosas. Si cada capa lo registra, el mismo error aparece cinco veces en los logs. Lo habitual es devolverlo con contexto y registrarlo una vez, en el borde (el handler HTTP o `main`).",
      },
      { type: "h2", text: "defer: limpiar pase lo que pase" },
      {
        type: "term",
        term: "defer",
        definition: "una instrucción que programa una llamada para cuando la función termine, sin importar por qué `return` salga.",
      },
      {
        type: "code",
        lang: "go",
        code: `func primeraLinea(ruta string) (string, error) {
	f, err := os.Open(ruta)
	if err != nil {
		return "", err
	}
	defer f.Close() // se ejecuta al salir, por cualquier return

	sc := bufio.NewScanner(f)
	if !sc.Scan() {
		return "", errors.New("archivo vacío")
	}
	return sc.Text(), nil
}`,
      },
      {
        type: "p",
        text: "Sin `defer`, tendrías que acordarte de cerrar el archivo antes de cada `return`, y el día que agregues uno nuevo te vas a olvidar. Con `defer` justo después de abrir, la apertura y el cierre quedan juntos y el archivo se cierra siempre. Si hay varios `defer`, se ejecutan en orden inverso: el último programado corre primero.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner `defer f.Close()` dentro de un bucle que abre miles de archivos. Los `defer` se ejecutan al terminar la **función**, no la vuelta del bucle, así que todos quedan abiertos hasta el final. Mueve el cuerpo del bucle a una función propia.",
      },
      {
        type: "check",
        question: "¿Dónde conviene escribir `defer f.Close()`?",
        options: [
          "Al final de la función, justo antes del último `return`.",
          "Justo después de comprobar que `os.Open` no devolvió error.",
          "Antes de `os.Open`, para asegurarse de que se registre.",
        ],
        answer: 1,
        explanation: "Si lo pones antes de revisar el error, `f` podría ser nil. Si lo pones al final, un `return` anterior lo saltearía. Justo después del `if err != nil` es el lugar idiomático.",
      },
      {
        type: "try",
        prompt: "Una función lee la configuración: abre un archivo, lo decodifica y valida que tenga un puerto. ¿Cuántos `if err != nil` esperas y dónde va el `defer`?",
        answer: "Tres revisiones: después de abrir, después de decodificar y después de validar (o una validación que devuelve su propio error). El `defer f.Close()` va inmediatamente después de la primera revisión, la de abrir.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Agregar contexto con `%v` tiene un problema: el texto queda, pero quien llama ya no puede reconocer que la causa era `ErrNoEncontrado`. En la próxima lección vas a envolver errores sin perder la causa y a decidir según ella.",
      },
    ],
    keyTakeaways: [
      "En Go los errores son valores que se devuelven como último resultado.",
      "Revisa `if err != nil` después de cada paso que puede fallar y agrega contexto.",
      "Los errores centinela (`var ErrX = errors.New(...)`) nombran condiciones esperadas.",
      "`defer` justo después de abrir un recurso garantiza que se libere.",
    ],
  },
  {
    slug: "go-envolver-errores-is-y-as",
    title: "Envolver errores: %w, errors.Is y errors.As",
    summary: "Agrega contexto a un error sin perder la causa con %w, decide según esa causa con errors.Is y errors.As, combina errores y usa panic solo para lo imposible.",
    skillId: "go",
    level: "intermedio",
    minutes: 9,
    module: "Cuando algo falla",
    objective: "agregar contexto a un error sin perder la causa y decidir qué hacer según esa causa, no según el texto.",
    blocks: [
      {
        type: "p",
        text: "Tu handler HTTP llama a un servicio, que llama a un repositorio, que devuelve `ErrNoEncontrado`. Cada capa agregó contexto y el error llega como «confirmar pedido A-17: buscar: pedido no encontrado». El handler quiere responder 404 en ese caso. ¿Busca el texto «no encontrado» dentro del mensaje?",
      },
      {
        type: "term",
        term: "Envolver (wrapping)",
        definition: "crear un error nuevo que agrega contexto y guarda adentro el error original, para que se pueda recuperar después.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un paquete que viaja por varios correos. Cada oficina le pone su etiqueta encima («pasó por Córdoba», «pasó por Lima»), pero no abre la caja: el contenido original sigue adentro. `%w` pone una etiqueta nueva; `errors.Is` abre las capas para ver qué hay en el fondo.",
      },
      { type: "h2", text: "%w: contexto sin perder la causa" },
      {
        type: "code",
        lang: "go",
        code: `func (s *Servicio) Confirmar(id string) error {
	p, err := s.repo.PorID(id)
	if err != nil {
		return fmt.Errorf("confirmar pedido %s: %w", id, err) // %w envuelve
	}
	return s.inventario.Reservar(p.Lineas)
}

err := svc.Confirmar("A-17")
fmt.Println(err)                            // confirmar pedido A-17: pedido no encontrado
fmt.Println(errors.Is(err, ErrNoEncontrado)) // true`,
      },
      {
        type: "p",
        text: "Con `%v` el mensaje se ve igual, pero el error original se pierde: queda solo texto. Con `%w` el error nuevo guarda el original adentro, y `errors.Is` recorre todas las capas buscando el centinela. Por eso, cuando agregues contexto, usa casi siempre `%w`.",
      },
      {
        type: "check",
        question: "Un compañero decide qué responder con `strings.Contains(err.Error(), \"no encontrado\")`. ¿Cuál es el problema?",
        options: [
          "Ninguno, es la forma idiomática en Go de distinguir errores por su tipo.",
          "Es frágil: si alguien cambia o traduce el mensaje, la decisión se rompe sin aviso.",
          "Que `err.Error()` no existe en Go: el texto se obtiene con `fmt.Sprint(err)`.",
        ],
        answer: 1,
        explanation: "El texto de un error es para humanos y para logs, no un contrato. `errors.Is(err, ErrNoEncontrado)` compara con el valor, sobrevive a cambios de mensaje y el compilador te ayuda si renombras el centinela.",
      },
      { type: "h2", text: "errors.As: errores que traen datos" },
      {
        type: "term",
        term: "Error tipado",
        definition: "un struct propio que implementa `Error()` y lleva datos útiles, por ejemplo qué campo falló en una validación.",
      },
      {
        type: "code",
        lang: "go",
        code: `type ErrValidacion struct{ Campo, Motivo string }

func (e *ErrValidacion) Error() string { return e.Campo + ": " + e.Motivo }

var ev *ErrValidacion
switch {
case errors.Is(err, ErrNoEncontrado):
	http.Error(w, "no existe", http.StatusNotFound)
case errors.As(err, &ev): // ¿hay un *ErrValidacion en la cadena? lo copia en ev
	http.Error(w, ev.Campo+" "+ev.Motivo, http.StatusUnprocessableEntity)
default:
	http.Error(w, "error interno", http.StatusInternalServerError)
}`,
      },
      {
        type: "compare",
        caption: "Dos preguntas distintas sobre la cadena de errores",
        columns: ["errors.Is", "errors.As"],
        rows: [
          { label: "Pregunta", values: ["¿Alguno **es** este valor?", "¿Alguno **es de este tipo**?"] },
          { label: "Se usa con", values: ["Centinelas: `ErrNoEncontrado`, `io.EOF`", "Tipos: `*ErrValidacion`, `*os.PathError`"] },
          { label: "Te da", values: ["`true` o `false`", "El error encontrado, para leer sus campos"] },
        ],
      },
      {
        type: "p",
        text: "Desde Go 1.26 también existe `errors.AsType`, una versión genérica más cómoda: `if ev, ok := errors.AsType[*ErrValidacion](err); ok { ... }`. Hace lo mismo sin declarar la variable antes. Vas a ver las dos formas en proyectos reales.",
      },
      { type: "h2", text: "Varios errores y panic" },
      {
        type: "p",
        text: "Para validar un formulario y reportar todos los campos mal a la vez, `errors.Join(errs...)` combina varios errores en uno, y `errors.Is` encuentra cualquiera de ellos. Si la lista está vacía, devuelve `nil`, así que puedes devolverlo directo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`panic` detiene el flujo normal y, si nadie lo recupera, termina el programa. Úsalo solo para errores de programación imposibles de manejar (un invariante roto) o al arrancar, como `regexp.MustCompile`. Nunca para errores esperables como «usuario no encontrado»: esos se devuelven. `net/http` ya recupera el panic de cada handler; en tus propias goroutines de fondo, usa `recover()` dentro de un `defer` y registra el error, o un panic tumbará todo el proceso.",
      },
      {
        type: "check",
        question: "Tu servicio recibe un JSON con un email vacío. ¿Qué haces?",
        options: [
          "`panic(\"email vacío\")`, para que el servidor lo registre y responda 500.",
          "Devolver un `*ErrValidacion` y que el handler responda 422 con `errors.As`.",
          "Ignorarlo y guardar el usuario igual, porque el email se puede pedir después.",
        ],
        answer: 1,
        explanation: "Un dato inválido de un cliente es esperable: se devuelve como error. El handler lo reconoce con `errors.As` y responde con el campo que falló. `panic` es para bugs, no para datos malos.",
      },
      {
        type: "try",
        prompt: "La capa de base de datos devuelve `sql.ErrNoRows` cuando no encuentra un usuario. ¿Lo dejarías pasar envuelto hasta el handler o lo traducirías? Piensa qué pasa si mañana cambias de base de datos.",
        answer: "Conviene traducirlo en el repositorio: `if errors.Is(err, sql.ErrNoRows) { return nil, ErrUsuarioNoEncontrado }`. Si lo dejas pasar envuelto, el handler depende de un detalle de la base de datos, y el día que cambies de motor se rompe la lógica de los 404.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes escribir código Go que modela datos y maneja fallas como en un equipo profesional. Ahora llega la razón por la que muchos equipos eligen Go: hacer varias cosas a la vez con goroutines.",
      },
    ],
    keyTakeaways: [
      "`fmt.Errorf(\"contexto: %w\", err)` agrega contexto y conserva la causa original.",
      "Decide con `errors.Is` (centinelas) y `errors.As` (tipos), nunca comparando texto.",
      "Traduce los errores de bajo nivel a tus propios centinelas en la frontera del paquete.",
      "`errors.Join` combina errores; `panic` es solo para bugs, no para datos inválidos.",
    ],
    practice: ["go-banco-con-errores-centinela"],
  },
  {
    slug: "go-goroutines-y-waitgroup",
    title: "Goroutines y WaitGroup",
    summary: "Haz varias cosas a la vez con goroutines, espera a que terminen con sync.WaitGroup y aprende a reconocer una fuga de goroutines.",
    skillId: "go",
    level: "intermedio",
    minutes: 8,
    module: "Concurrencia",
    objective: "lanzar trabajo concurrente con goroutines, esperar a que termine con `sync.WaitGroup` y explicar qué es una fuga de goroutines.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda consulta el precio de envío a tres empresas de logística y muestra la más barata. Cada consulta tarda un segundo. Hechas una después de otra, el cliente espera tres segundos mirando la pantalla. Pero las tres consultas no dependen entre sí: podrían hacerse a la vez y terminar en un segundo.",
      },
      {
        type: "term",
        term: "Concurrencia",
        definition: "organizar un programa para que varias tareas avancen al mismo tiempo, en lugar de esperar a que cada una termine para empezar la siguiente.",
      },
      {
        type: "term",
        term: "Goroutine",
        definition: "una función que se ejecuta de forma concurrente, gestionada por Go. Es tan liviana que un programa puede tener miles a la vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cocina. Un solo cocinero que hierve el agua, espera, después corta verduras y después prende el horno es lento. Una cocina con varios ayudantes hace todo en paralelo, pero necesita alguien que sepa cuándo terminó cada uno para servir el plato. Las goroutines son los ayudantes; el `WaitGroup`, quien lleva la cuenta.",
      },
      { type: "h2", text: "Lanzar una goroutine" },
      {
        type: "code",
        lang: "go",
        code: `func main() {
	go consultar("Andreani") // "go" delante: se ejecuta en una goroutine
	go consultar("OCA")
	fmt.Println("listo")
}`,
        caption: "Este programa casi nunca muestra las consultas: main termina antes que ellas.",
      },
      {
        type: "p",
        text: "Escribir `go` delante de una llamada la ejecuta en una goroutine nueva, y el código sigue a la línea siguiente sin esperar. Aquí está la trampa: cuando `main` termina, el programa entero termina, y se lleva por delante a las goroutines que no llegaron a terminar.",
      },
      {
        type: "check",
        question: "En el programa de arriba, ¿qué es lo más probable que veas al ejecutarlo?",
        options: [
          "Las dos consultas y después «listo», en el orden del código.",
          "Solo «listo»: main termina sin esperar a las goroutines.",
          "Un error de compilación por no esperar a las goroutines.",
        ],
        answer: 1,
        explanation: "`go` no espera a nada. `main` imprime «listo» y termina, y con él todo el programa. Necesitas una forma explícita de esperar.",
      },
      { type: "h2", text: "Esperar con sync.WaitGroup" },
      {
        type: "term",
        term: "WaitGroup",
        definition: "un contador de `sync` que sabe cuántas goroutines faltan terminar y permite esperar hasta que lleguen todas.",
      },
      {
        type: "code",
        lang: "go",
        code: `empresas := []string{"Andreani", "OCA", "Correo"}
precios := make([]int, len(empresas)) // un lugar por empresa

var wg sync.WaitGroup
for i, e := range empresas {
	wg.Add(1) // una tarea más: ANTES de lanzarla
	go func() {
		defer wg.Done() // una tarea menos, pase lo que pase
		precios[i] = cotizar(e)
	}()
}
wg.Wait() // espera a que el contador llegue a 0
fmt.Println(slices.Min(precios))`,
      },
      {
        type: "p",
        text: "`Add(1)` suma una tarea pendiente, `Done()` la resta y `Wait()` bloquea hasta que no quede ninguna. Cada goroutine escribe en su propia posición del slice, así que no se pisan. Desde Go 1.22 cada vuelta del bucle tiene sus propias `i` y `e`, por lo que cada goroutine ve los valores correctos.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Desde Go 1.25, `wg.Go(func() { ... })` hace el `Add` y el `Done` por ti, y evita olvidarte alguno. En código anterior vas a seguir viendo el patrón con `Add` y `defer Done`, así que conviene reconocer los dos.",
      },
      { type: "h2", text: "Fugas: goroutines que nunca terminan" },
      {
        type: "p",
        text: "Una goroutine que queda esperando algo que nunca llega no da error ni avisa: simplemente queda viva, ocupando memoria. Si eso pasa en cada petición de un servidor, la memoria crece sin parar hasta que el proceso se cae. A esto se le llama **fuga de goroutines**.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Antes de escribir `go`, respóndete siempre: ¿cómo y cuándo termina esta goroutine? Si la respuesta es «cuando le llegue algo» y no estás seguro de que llegue, necesitas un plazo o una forma de cancelarla (lo verás con `context`).",
      },
      {
        type: "check",
        question: "Lanzas una goroutine por cada uno de 1.000 archivos para procesarlos y quieres imprimir «terminado» cuando acaben todos. ¿Dónde va `wg.Add(1)`?",
        options: [
          "Dentro de cada goroutine, como primera línea.",
          "Antes de cada `go`, en el bucle que las lanza.",
          "Después de `wg.Wait()`, para contar las que terminaron.",
        ],
        answer: 1,
        explanation: "Si haces `Add` dentro de la goroutine, `Wait` podría ejecutarse antes de que alguna llegue a sumarse, y terminar con trabajo pendiente. El `Add` va antes de lanzarla.",
      },
      {
        type: "try",
        prompt: "Tienes que descargar 5 imágenes de productos y cada descarga tarda 2 segundos. ¿Cuánto tardas en secuencia y cuánto, aproximadamente, con una goroutine por imagen y un WaitGroup?",
        answer: "En secuencia, unos 10 segundos (5 × 2). Con goroutines, unos 2 segundos: las cinco esperas ocurren al mismo tiempo. La concurrencia ayuda sobre todo cuando las tareas pasan tiempo esperando, como red o disco.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En este ejemplo cada goroutine escribía en su propio lugar. ¿Y si necesitan pasarse datos, o quieres limitar cuántas trabajan a la vez? Para eso Go tiene canales, el siguiente tema.",
      },
    ],
    keyTakeaways: [
      "`go f()` ejecuta `f` en una goroutine y sigue sin esperar.",
      "Cuando `main` termina, el programa termina, aunque queden goroutines.",
      "`sync.WaitGroup` espera: `Add` antes de lanzar, `Done` con `defer`, `Wait` al final.",
      "Toda goroutine necesita un camino claro para terminar; si no, hay una fuga.",
    ],
  },
  {
    slug: "go-canales-y-select",
    title: "Canales y select",
    summary: "Pasa datos entre goroutines con canales, ciérralos bien, arma un worker pool y espera varias cosas a la vez con select y timeouts.",
    skillId: "go",
    level: "intermedio",
    minutes: 9,
    module: "Concurrencia",
    objective: "pasar datos entre goroutines con canales, cerrarlos bien y esperar varias cosas a la vez con `select`.",
    blocks: [
      {
        type: "p",
        text: "Tienes que generar 10.000 miniaturas de fotos de productos. Lanzar 10.000 goroutines a la vez saturaría la máquina. Lo razonable es tener, por ejemplo, 4 trabajadores que van tomando fotos de una fila y entregando resultados. Para eso las goroutines necesitan pasarse datos de forma segura.",
      },
      {
        type: "term",
        term: "Canal (channel)",
        definition: "un conducto por el que una goroutine envía valores y otra los recibe, en orden y sin pisarse. Se crea con `make(chan T)`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la ventanilla de una cocina de restaurante. El cocinero deja el plato y el mozo lo retira. Si la ventanilla no tiene espacio (canal sin buffer), el cocinero espera con el plato en la mano hasta que llegue el mozo. Si tiene lugar para tres platos (buffer de 3), el cocinero puede adelantarse hasta llenarla.",
      },
      { type: "h2", text: "Enviar, recibir y cerrar" },
      {
        type: "code",
        lang: "go",
        code: `resultados := make(chan int) // sin buffer

go func() {
	defer close(resultados) // quien envía es quien cierra
	for i := range 3 {
		resultados <- i * i // enviar
	}
}()

for r := range resultados { // recibe hasta que el canal se cierra
	fmt.Println(r) // 0, 1, 4
}`,
      },
      {
        type: "p",
        text: "`ch <- v` envía y `v := <-ch` recibe. En un canal sin buffer, enviar espera a que alguien reciba: los dos se sincronizan. Con `make(chan int, 3)` el canal guarda hasta 3 valores y enviar solo espera si está lleno. `close(ch)` avisa «no va a llegar nada más», y así el `for range` sabe cuándo terminar. Sin ese `close`, el bucle esperaría para siempre.",
      },
      {
        type: "list",
        items: [
          "Cierra **quien envía**, y solo cuando nadie más va a enviar.",
          "Enviar a un canal cerrado provoca panic; cerrarlo dos veces, también.",
          "Recibir de un canal cerrado devuelve el valor cero al instante; `v, ok := <-ch` te dice si estaba cerrado.",
        ],
      },
      {
        type: "check",
        question: "Una goroutine envía 5 resultados por un canal y termina sin llamar a `close`. En `main` haces `for r := range resultados`. ¿Qué pasa después del quinto resultado?",
        options: [
          "El bucle termina solo, porque el canal se quedó sin datos para leer.",
          "`main` queda bloqueado esperando un sexto valor que nunca llega.",
          "El programa entra en panic por leer de un canal vacío después del quinto.",
        ],
        answer: 1,
        explanation: "`range` sobre un canal solo termina cuando el canal se cierra. Si nadie lo cierra, espera para siempre. Si todas las goroutines quedan así, Go aborta con «all goroutines are asleep - deadlock!».",
      },
      { type: "h2", text: "Un worker pool" },
      {
        type: "term",
        term: "Worker pool",
        definition: "un grupo fijo de goroutines que toman tareas de un mismo canal, para limitar cuánto trabajo se hace a la vez.",
      },
      {
        type: "code",
        lang: "go",
        code: `tareas := make(chan string)
var wg sync.WaitGroup
for range 4 { // 4 trabajadores
	wg.Add(1)
	go func() {
		defer wg.Done()
		for foto := range tareas { // cada uno toma la siguiente libre
			miniatura(foto)
		}
	}()
}`,
        caption: "Primero se lanzan los trabajadores: todos esperan en el mismo canal.",
      },
      {
        type: "code",
        lang: "go",
        code: `for _, f := range fotos {
	tareas <- f // espera hasta que algún trabajador la tome
}
close(tareas) // los trabajadores salen de su range
wg.Wait()     // y aquí esperamos a que terminen`,
      },
      {
        type: "diagram",
        caption: "Un canal de tareas reparte el trabajo entre un número fijo de trabajadores.",
        layout: "flow",
        nodes: [
          { label: "main", sub: "envía cada foto" },
          { label: "canal tareas", sub: "una fila compartida", highlight: true },
          { label: "4 trabajadores", sub: "toman y procesan" },
          { label: "wg.Wait()", sub: "espera a que terminen" },
        ],
      },
      {
        type: "p",
        text: "Si necesitas los resultados en el orden original, envía junto con cada tarea su posición y que cada trabajador escriba en esa posición de un slice preparado de antemano. Para limitar concurrencia y propagar errores en grupo, en proyectos reales también verás el paquete `errgroup`.",
      },
      { type: "h2", text: "select: esperar varias cosas a la vez" },
      {
        type: "code",
        lang: "go",
        code: `select {
case r := <-respuestas:
	fmt.Println("llegó:", r)
case <-time.After(2 * time.Second):
	fmt.Println("tardó demasiado")
}`,
        caption: "select espera hasta que alguno de los casos pueda avanzar.",
      },
      {
        type: "p",
        text: "`select` es como un `switch` para canales: se queda esperando y ejecuta el primer caso que esté listo. Combinado con `time.After`, te da un plazo máximo para cualquier espera. Si varios casos están listos a la vez, elige uno al azar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: una goroutine envía su resultado a un canal sin buffer, pero quien esperaba ya se fue por el timeout. La goroutine queda bloqueada para siempre: una fuga. Si nadie va a esperar, dale al canal un buffer de 1 para que el envío no se bloquee.",
      },
      {
        type: "check",
        question: "Consultas a tres réplicas de un servicio y te quedas con la primera que responda, con un plazo de 2 segundos. ¿Qué combinación usas?",
        options: [
          "Un `WaitGroup` que espera a las tres réplicas y después elige la respuesta que llegó primero.",
          "Un canal con buffer de 3, una goroutine por réplica y un `select` con `time.After`.",
          "Un bucle `for` que consulta una réplica tras otra y corta cuando alguna responde a tiempo.",
        ],
        answer: 1,
        explanation: "El `select` toma la primera respuesta o el timeout, lo que llegue antes. El buffer de 3 deja que las réplicas lentas envíen su resultado y terminen aunque nadie lo lea, así no quedan goroutines colgadas.",
      },
      {
        type: "try",
        prompt: "En el worker pool, ¿qué pasaría si olvidas `close(tareas)`? Sigue el recorrido de un trabajador cuando ya no quedan fotos.",
        answer: "Cada trabajador queda en su `for foto := range tareas` esperando una foto más que no llega. Nunca ejecuta `wg.Done()`, así que `wg.Wait()` bloquea a `main` para siempre: Go detecta el bloqueo total y aborta con un deadlock.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los canales sirven para pasar datos. Pero a veces varias goroutines necesitan tocar el mismo dato, como un contador de visitas. Ahí aparece el bug más traicionero de la concurrencia, la data race, y su remedio.",
      },
    ],
    keyTakeaways: [
      "Un canal pasa valores entre goroutines; sin buffer, envío y recepción se sincronizan.",
      "Cierra el canal desde quien envía para que `range` sepa cuándo terminar.",
      "Un worker pool reparte tareas de un canal entre un número fijo de goroutines.",
      "`select` espera varios canales a la vez; con `time.After` le pones un plazo.",
    ],
    practice: ["go-worker-pool-collatz"],
  },
];

export default lessons;
