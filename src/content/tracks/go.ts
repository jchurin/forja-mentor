import type { Track } from "../types";

const track: Track = {
  slug: "go",
  title: "Go de cero a producción",
  description:
    "Aprende Go 1.24 como se usa en los equipos: módulos y toolchain, tipos y slices por dentro, interfaces, errores, genéricos, concurrencia con goroutines y context, servicios HTTP, testing, profiling y seguridad.",
  kind: "tecnologia",
  icon: "🐹",
  skillIds: ["go"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "go-toolchain-y-modulos",
      title: "El toolchain de Go y los módulos",
      summary:
        "Instala Go 1.24, entiende go.mod y go.sum, gestiona dependencias con go get y go mod tidy y organiza un proyecto real con cmd e internal.",
      skillId: "go",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Go nació en Google para resolver un problema concreto: bases de código enormes, compilaciones lentas y equipos grandes. Su respuesta fue un lenguaje deliberadamente pequeño, que compila en segundos a un **binario estático** sin dependencias, con concurrencia integrada y un toolchain que trae de serie todo lo que en otros ecosistemas son herramientas sueltas: formateador, gestor de dependencias, test runner, profiler y analizador estático.",
        },
        { type: "h2", text: "Instalación y versiones del toolchain" },
        {
          type: "p",
          text: "Descarga Go desde el sitio oficial o con el gestor de paquetes de tu sistema y verifica con `go version`. Desde Go 1.21 el propio `go` sabe descargar otras versiones: si un módulo declara `toolchain go1.24.2` en su `go.mod` y tienes una versión anterior, el comando descarga y usa la indicada. Este comportamiento se controla con la variable `GOTOOLCHAIN` (por ejemplo `GOTOOLCHAIN=local` para prohibirlo en CI y usar solo la versión instalada).",
        },
        {
          type: "list",
          items: [
            "`go run .` compila y ejecuta el paquete actual; ideal para iterar.",
            "`go build -o bin/api ./cmd/api` genera el binario.",
            "`go test ./...` ejecuta los tests de todos los paquetes del módulo.",
            "`go vet ./...` busca bugs probables que compilan, como formatos de `Printf` incorrectos.",
            "`gofmt -w .` (o `go fmt ./...`) aplica el único estilo oficial: en Go no se discute de formato.",
            "`go doc fmt.Printf` muestra la documentación sin salir de la terminal.",
          ],
        },
        { type: "h2", text: "Módulos: go.mod y go.sum" },
        {
          type: "p",
          text: "Un **módulo** es una colección de paquetes versionada juntos, identificada por su ruta (normalmente la URL del repositorio). Un **paquete** es un directorio con archivos `.go` que comparten la declaración `package`. Crear un módulo es un solo comando:",
        },
        {
          type: "code",
          lang: "bash",
          code: `mkdir tienda && cd tienda
go mod init github.com/acme/tienda

# agregar una dependencia (queda en go.mod y go.sum)
go get github.com/google/uuid@v1.6.0

# sincronizar go.mod con los imports reales del código
go mod tidy`,
        },
        {
          type: "code",
          lang: "text",
          code: `module github.com/acme/tienda

go 1.24

toolchain go1.24.2

require github.com/google/uuid v1.6.0

tool golang.org/x/tools/cmd/stringer`,
          caption: "Un go.mod típico. La directiva tool es nueva en Go 1.24.",
        },
        {
          type: "p",
          text: "`go.sum` guarda los hashes criptográficos de cada versión descargada: si alguien altera una dependencia publicada, la compilación falla. Comitea siempre ambos archivos. Go usa **selección de versión mínima** (MVS): elige la versión más baja que satisface todos los requisitos, lo que hace las compilaciones reproducibles sin necesidad de un lockfile adicional. Las versiones mayores a partir de v2 cambian la ruta de import (`github.com/x/lib/v2`), así que dos versiones mayores pueden convivir.",
        },
        {
          type: "p",
          text: "Go 1.24 agregó la directiva `tool`: con `go get -tool golang.org/x/tools/cmd/stringer` registras herramientas de desarrollo en el propio `go.mod` y las ejecutas con `go tool stringer`. Esto reemplaza el viejo truco del archivo `tools.go` con imports en blanco.",
        },
        { type: "h2", text: "Estructura de un proyecto real" },
        {
          type: "code",
          lang: "text",
          code: `tienda/
├── go.mod
├── go.sum
├── cmd/
│   ├── api/main.go        # binario del servicio HTTP
│   └── migrar/main.go     # binario de migraciones
├── internal/
│   ├── pedidos/           # lógica de dominio
│   └── postgres/          # acceso a datos
└── pkg/                   # (opcional) código que otros módulos pueden importar`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Todo lo que está bajo un directorio `internal/` solo puede importarse desde el árbol que lo contiene: el compilador lo impone. Úsalo por defecto para que tu API pública sea pequeña y puedas refactorizar sin romper a nadie.",
        },
        {
          type: "p",
          text: "No copies estructuras gigantes de plantillas: empieza con un `main.go` y crea paquetes cuando aparezca una responsabilidad clara. Nombra los paquetes con sustantivos cortos en minúsculas (`pedidos`, no `pedidosUtils` ni `common`), porque el nombre forma parte de cada uso: `pedidos.Crear` se lee mejor que `utils.CrearPedido`.",
        },
        { type: "h2", text: "Compilación cruzada y binarios estáticos" },
        {
          type: "p",
          text: "Compilar para otra plataforma es cambiar dos variables de entorno. Con `CGO_ENABLED=0` obtienes un binario totalmente estático que corre en una imagen de contenedor mínima, sin libc:",
        },
        {
          type: "code",
          lang: "bash",
          code: `CGO_ENABLED=0 GOOS=linux GOARCH=arm64 \\
  go build -trimpath -ldflags="-s -w" -o bin/api ./cmd/api`,
          caption: "-trimpath quita rutas locales del binario; -s -w elimina símbolos de depuración.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En monorepos con varios módulos usa `go work init` para desarrollar localmente, pero no comitees `go.work` salvo que todo el equipo trabaje así: puede ocultar versiones de dependencias distintas a las que verá CI.",
        },
      ],
      keyTakeaways: [
        "Go trae formateador, tests, vet, profiler y gestor de dependencias en un solo comando `go`.",
        "`go.mod` declara el módulo y sus requisitos; `go.sum` protege la integridad: comitea ambos.",
        "La directiva `toolchain` y `GOTOOLCHAIN` fijan la versión de Go; Go 1.24 añade `tool` para herramientas.",
        "`internal/` limita quién puede importar tus paquetes y mantiene pequeña la API pública.",
        "`CGO_ENABLED=0` y `GOOS`/`GOARCH` producen binarios estáticos para cualquier plataforma.",
      ],
    },
    {
      slug: "go-tipos-variables-y-funciones",
      title: "Tipos, valores cero, strings y funciones",
      summary:
        "Los tipos básicos de Go, valores cero, constantes con iota, strings y runas en UTF-8, control de flujo, funciones con múltiples retornos, closures y defer.",
      skillId: "go",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Go es estáticamente tipado pero infiere tipos con generosidad, así que el código se ve ligero sin perder seguridad. Su filosofía es que haya una forma obvia de hacer cada cosa: un solo bucle (`for`), sin conversiones implícitas, sin excepciones y sin herencia. Lo que pierdes en azúcar sintáctico lo ganas en código que cualquier persona del equipo lee igual.",
        },
        { type: "h2", text: "Declaraciones y valores cero" },
        {
          type: "p",
          text: "Toda variable tiene un **valor cero** bien definido: `0` para números, `\"\"` para strings, `false` para booleanos y `nil` para punteros, slices, mapas, canales, funciones e interfaces. No existe memoria sin inicializar, y las APIs idiomáticas aprovechan esto: un `bytes.Buffer` o un `sync.Mutex` recién declarados ya funcionan.",
        },
        {
          type: "code",
          lang: "go",
          code: `package main

import "fmt"

type Estado int

const (
	Pendiente Estado = iota // 0
	Pagado                  // 1
	Enviado                 // 2
)

const MaxReintentos = 3 // constante sin tipo: se adapta al contexto

func main() {
	var total float64        // 0
	nombre := "Lucía"        // string inferido
	var ids []int            // nil, pero len(ids) == 0 y se puede hacer append
	edad, activo := 30, true // declaración múltiple

	total = float64(edad) * 1.5 // conversión explícita: no hay coerción implícita
	fmt.Println(total, nombre, len(ids), activo, Pagado, MaxReintentos)
}`,
        },
        {
          type: "list",
          items: [
            "`var x T` declara con valor cero; `x := expr` declara e infiere, solo dentro de funciones.",
            "Una variable local declarada y no usada es **error de compilación**, igual que un import sin usar.",
            "`int` tiene 64 bits en plataformas de 64 bits; usa `int64`, `uint32`, etc., cuando el tamaño importe (formatos binarios, bases de datos).",
            "`iota` numera constantes consecutivas; combinado con un tipo propio (`Estado`) da enums con seguridad de tipos.",
          ],
        },
        { type: "h2", text: "Strings, bytes y runas" },
        {
          type: "p",
          text: "Un `string` es una secuencia **inmutable de bytes**, normalmente UTF-8. `len(s)` devuelve bytes, no caracteres, y `s[i]` devuelve un byte. Para trabajar con caracteres existe `rune` (alias de `int32`, un punto de código Unicode). Recorrer un string con `range` decodifica UTF-8 por ti:",
        },
        {
          type: "code",
          lang: "go",
          code: `s := "año"
fmt.Println(len(s))                    // 4 (la ñ ocupa 2 bytes)
fmt.Println(utf8.RuneCountInString(s)) // 3

for i, r := range s {
	fmt.Printf("%d:%c ", i, r) // 0:a 1:ñ 3:o  ← el índice es en bytes
}

// construir strings en bucles: strings.Builder evita copias cuadráticas
var b strings.Builder
for i := range 3 { // range sobre enteros, Go 1.22+
	fmt.Fprintf(&b, "item-%d;", i)
}
fmt.Println(b.String())`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cortar un string por índices de byte (`s[:2]`) puede partir un carácter multibyte a la mitad y producir UTF-8 inválido. Si el texto viene de usuarios, conviértelo a `[]rune` o usa las funciones de `strings` y `unicode/utf8`.",
        },
        { type: "h2", text: "Control de flujo" },
        {
          type: "p",
          text: "`if` y `switch` aceptan una sentencia de inicialización cuyo alcance es el bloque, lo que mantiene las variables temporales cerca de donde se usan. `switch` no necesita `break`: cada caso termina solo (existe `fallthrough`, pero casi nunca se usa). `for` cubre los tres estilos: clásico, tipo `while` e infinito.",
        },
        {
          type: "code",
          lang: "go",
          code: `if n, err := strconv.Atoi(entrada); err == nil && n > 0 {
	fmt.Println("válido:", n)
}

switch {
case temp < 0:
	fmt.Println("helada")
case temp < 25:
	fmt.Println("templado")
default:
	fmt.Println("calor")
}

for intentos := 0; intentos < MaxReintentos; intentos++ { /* ... */ }
for cola.Len() > 0 { /* estilo while */ }`,
        },
        { type: "h2", text: "Funciones, closures y defer" },
        {
          type: "p",
          text: "Las funciones devuelven varios valores, y la convención es que el último sea un `error`. Son valores de primera clase: puedes pasarlas, guardarlas y crear **closures** que capturan variables del entorno. `defer` programa una llamada para cuando la función retorne, y es la forma idiomática de liberar recursos.",
        },
        {
          type: "code",
          lang: "go",
          code: `func dividir(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("división por cero")
	}
	return a / b, nil
}

func contador() func() int {
	n := 0
	return func() int { n++; return n } // captura n por referencia
}

func leerPrimeraLinea(ruta string) (string, error) {
	f, err := os.Open(ruta)
	if err != nil {
		return "", err
	}
	defer f.Close() // se ejecuta al salir, haya error o no
	sc := bufio.NewScanner(f)
	sc.Scan()
	return sc.Text(), sc.Err()
}

func sumar(nums ...int) int { // variádica: nums es []int
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Los argumentos de una llamada diferida se evalúan en el momento del `defer`, no al final. Y varios `defer` se ejecutan en orden inverso (LIFO). Evita `defer` dentro de bucles largos: los recursos no se liberan hasta que termina toda la función.",
        },
      ],
      keyTakeaways: [
        "Todo tipo tiene un valor cero útil; diseña tus tipos para que el valor cero funcione.",
        "No hay conversiones implícitas: convierte siempre de forma explícita entre tipos numéricos.",
        "`len` de un string cuenta bytes; usa `range` o `[]rune` para trabajar con caracteres.",
        "Las funciones devuelven `(resultado, error)` y `defer` libera recursos al retornar.",
        "Variables e imports sin usar son errores de compilación: el código muerto no sobrevive.",
      ],
    },
    {
      slug: "go-slices-y-mapas-por-dentro",
      title: "Slices y mapas por dentro",
      summary:
        "Cómo funcionan los slices (puntero, len y cap), append y el aliasing, el slice de tres índices, y los mapas de Go 1.24 basados en Swiss Tables.",
      skillId: "go",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Slices y mapas son las estructuras que usarás en casi todo programa Go. Usarlos es fácil; entender cómo funcionan por dentro es lo que te evita los bugs más desconcertantes del lenguaje: datos que cambian \"solos\", memoria que no se libera y panics por concurrencia.",
        },
        { type: "h2", text: "Un slice es una vista de un arreglo" },
        {
          type: "p",
          text: "Un arreglo (`[4]int`) tiene tamaño fijo como parte de su tipo y se copia completo al asignarlo. Un slice (`[]int`) es una pequeña estructura de tres palabras: un **puntero** a un arreglo subyacente, una **longitud** (`len`) y una **capacidad** (`cap`, cuántos elementos caben desde el puntero hasta el final del arreglo). Copiar un slice copia esa cabecera, no los datos: ambas copias ven el mismo arreglo.",
        },
        {
          type: "code",
          lang: "go",
          code: `a := []int{1, 2, 3, 4}  // len 4, cap 4
b := a[1:3]             // [2 3], len 2, cap 3 (comparte memoria con a)
b[0] = 20
fmt.Println(a)          // [1 20 3 4]  ← modificar b modificó a

b = append(b, 99)       // cabe en la capacidad: escribe en a[3]
fmt.Println(a)          // [1 20 3 99]

b = append(b, 100)      // ya no cabe: append reserva un arreglo nuevo
b[0] = -1
fmt.Println(a)          // [1 20 3 99] ← a ya no se ve afectado`,
          caption: "El aliasing depende de si append realoca o no.",
        },
        {
          type: "p",
          text: "`append` devuelve un slice que puede apuntar a otro arreglo, por eso **siempre** se asigna el resultado: `s = append(s, x)`. Cuando no hay capacidad, el runtime reserva un arreglo mayor (aproximadamente el doble para slices pequeños y un factor menor para los grandes), copia los elementos y devuelve la nueva cabecera. El costo amortizado por elemento es O(1), pero si conoces el tamaño final, reserva desde el inicio con `make([]T, 0, n)` y ahorrarás realocaciones y presión sobre el recolector de basura.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si una función recibe un slice y le hace `append`, puede sobrescribir datos del llamador que estaban más allá de `len`. Para entregar un subslice que nadie pueda extender sobre tu memoria, usa la expresión de tres índices `s[i:j:j]`, que fija `cap` igual a `len`; o devuelve una copia con `slices.Clone(s)`.",
        },
        { type: "h2", text: "Patrones útiles y el paquete slices" },
        {
          type: "code",
          lang: "go",
          code: `// filtrar sin reservar memoria nueva (reutiliza el arreglo)
activos := usuarios[:0]
for _, u := range usuarios {
	if u.Activo {
		activos = append(activos, u)
	}
}

// paquete slices (Go 1.21+)
slices.Sort(ids)
i, ok := slices.BinarySearch(ids, 42)
idx := slices.IndexFunc(usuarios, func(u Usuario) bool { return u.Email == email })
sinRepetidos := slices.Compact(ids) // ids debe estar ordenado

// un slice pequeño de uno enorme retiene TODO el arreglo en memoria
cabecera := slices.Clone(datosGigantes[:64])`,
        },
        {
          type: "p",
          text: "Un slice `nil` y uno vacío (`[]int{}`) se comportan igual para `len`, `range` y `append`, pero no son idénticos: `encoding/json` serializa el primero como `null` y el segundo como `[]`. Si tu API debe devolver siempre un arreglo JSON, inicializa con `make([]T, 0)`.",
        },
        { type: "h2", text: "Mapas: tablas hash con reglas propias" },
        {
          type: "p",
          text: "Un `map[K]V` es una tabla hash; la clave debe ser **comparable** (números, strings, punteros, structs de campos comparables; no slices ni mapas). Desde Go 1.24 la implementación interna usa **Swiss Tables**, un diseño que agrupa entradas y consulta varios slots a la vez con metadatos compactos, lo que mejoró la velocidad de búsqueda e inserción sin cambiar la API. El valor de un mapa es un puntero a la estructura interna, así que pasarlo a una función no copia los datos.",
        },
        {
          type: "code",
          lang: "go",
          code: `stock := map[string]int{"manzana": 10}
stock["pera"] += 5             // leer una clave ausente da el valor cero

if n, ok := stock["kiwi"]; !ok { // comma-ok distingue "ausente" de "vale 0"
	fmt.Println("no hay kiwi", n)
}
delete(stock, "manzana")

vistos := make(map[string]struct{}) // conjunto: struct{} no ocupa memoria
vistos["a"] = struct{}{}

claves := slices.Sorted(maps.Keys(stock)) // Go 1.23+: iteradores y orden explícito
clear(stock)                              // vacía el mapa (Go 1.21+)
_ = claves`,
        },
        {
          type: "list",
          items: [
            "El orden de iteración **no está definido** y el runtime lo varía a propósito: si necesitas orden, ordena las claves.",
            "Escribir en un mapa `nil` provoca panic; leer de él devuelve el valor cero.",
            "Los valores de un mapa no son direccionables: `m[k].Campo = x` no compila si el valor es un struct; guarda punteros o reasigna el struct completo.",
            "Los mapas **no son seguros para uso concurrente**: una escritura simultánea con otra lectura o escritura aborta el programa con `fatal error: concurrent map writes`. Protégelos con un `sync.Mutex` o usa `sync.Map` en casos muy específicos.",
            "Un mapa no devuelve memoria al sistema al borrar claves; si crece mucho y luego se vacía, puede convenir crear uno nuevo.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si sabes cuántas entradas tendrá un mapa, `make(map[K]V, n)` reserva espacio de antemano y evita crecimientos sucesivos, igual que con los slices.",
        },
      ],
      keyTakeaways: [
        "Un slice es puntero + len + cap sobre un arreglo compartido; copiarlo no copia los datos.",
        "Asigna siempre el resultado de `append`; puede o no realocar el arreglo subyacente.",
        "Usa `s[i:j:j]` o `slices.Clone` para evitar aliasing accidental y retención de memoria.",
        "Los mapas no tienen orden, no son seguros entre goroutines y desde Go 1.24 usan Swiss Tables.",
        "Preasigna con `make` cuando conozcas el tamaño: menos copias y menos trabajo para el GC.",
      ],
    },
    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "go-structs-metodos-y-punteros",
      title: "Structs, métodos y punteros",
      summary:
        "Modela datos con structs, elige entre receptores por valor y por puntero, entiende los method sets, los constructores y los struct tags.",
      skillId: "go",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Go no tiene clases. Tiene **structs** (agrupaciones de campos) y **métodos** (funciones con un receptor). Con eso, más interfaces y composición, se construyen sistemas grandes sin jerarquías de herencia. La decisión de diseño que más tomarás aquí es si un método recibe el valor o un puntero.",
        },
        { type: "h2", text: "Structs y constructores" },
        {
          type: "code",
          lang: "go",
          code: `package pedidos

import (
	"errors"
	"time"
)

type Linea struct {
	SKU      string
	Cantidad int
	Precio   int64 // centavos: nunca uses float para dinero
}

type Pedido struct {
	ID       string
	Cliente  string
	Lineas   []Linea
	creadoEn time.Time // minúscula: no exportado fuera del paquete
}

func Nuevo(id, cliente string) (*Pedido, error) {
	if id == "" || cliente == "" {
		return nil, errors.New("pedidos: id y cliente son obligatorios")
	}
	return &Pedido{ID: id, Cliente: cliente, creadoEn: time.Now()}, nil
}`,
          caption: "Una función NewX (o Nuevo) valida invariantes; los campos privados protegen el estado.",
        },
        {
          type: "p",
          text: "Los literales con nombres de campo (`Linea{SKU: \"A1\", Cantidad: 2}`) son la forma recomendada: no se rompen si alguien agrega un campo. Los campos omitidos toman su valor cero. Si el valor cero de tu tipo ya es válido, no necesitas constructor; si hay invariantes que validar, ofrece una función `Nuevo` o `NewX` y mantén privados los campos sensibles.",
        },
        { type: "h2", text: "Receptor por valor o por puntero" },
        {
          type: "code",
          lang: "go",
          code: `// receptor por valor: trabaja sobre una copia
func (l Linea) Subtotal() int64 {
	return int64(l.Cantidad) * l.Precio
}

// receptor puntero: puede modificar el pedido original
func (p *Pedido) Agregar(l Linea) {
	p.Lineas = append(p.Lineas, l)
}

func (p *Pedido) Total() int64 {
	var t int64
	for _, l := range p.Lineas {
		t += l.Subtotal()
	}
	return t
}`,
        },
        {
          type: "list",
          items: [
            "Usa **puntero** si el método modifica el receptor, si el struct es grande o si contiene algo que no debe copiarse (`sync.Mutex`, buffers).",
            "Usa **valor** para tipos pequeños e inmutables (coordenadas, dinero, `time.Time`).",
            "Sé consistente: si un método del tipo usa puntero, haz que todos lo usen.",
            "Go toma la dirección automáticamente: `pedido.Agregar(l)` funciona con un `Pedido` direccionable, como una variable.",
          ],
        },
        {
          type: "p",
          text: "Esta elección afecta al **method set**, el conjunto de métodos de cada tipo. El method set de `T` contiene solo los métodos de receptor por valor; el de `*T` contiene ambos. Por eso, si `Agregar` tiene receptor puntero, solo `*Pedido` satisface una interfaz que exija `Agregar`. Es una de las fuentes más comunes de errores del tipo \"`Pedido` does not implement ... (method has pointer receiver)\".",
        },
        {
          type: "callout",
          tone: "info",
          text: "Pasar un puntero no siempre es más rápido. Un struct pequeño copiado en la pila suele ser más barato que un puntero que obliga al compilador a mover el valor al heap (escape analysis). Mide antes de optimizar con `go build -gcflags=-m`, que muestra qué variables escapan.",
        },
        { type: "h2", text: "Comparación, tags y JSON" },
        {
          type: "p",
          text: "Dos structs se comparan con `==` si todos sus campos son comparables; un struct con un slice no lo es. Los **struct tags** son metadatos en texto que leen paquetes como `encoding/json` o los drivers de bases de datos mediante reflexión.",
        },
        {
          type: "code",
          lang: "go",
          code: `type UsuarioDTO struct {
	ID       int64  \`json:"id"\`
	Email    string \`json:"email"\`
	Nombre   string \`json:"nombre,omitempty"\`
	Password string \`json:"-"\` // nunca se serializa
}

func main() {
	u := UsuarioDTO{ID: 7, Email: "ana@ejemplo.com", Password: "secreto"}
	b, _ := json.Marshal(u)
	fmt.Println(string(b)) // {"id":7,"email":"ana@ejemplo.com"}

	var otro UsuarioDTO
	if err := json.Unmarshal(b, &otro); err != nil { // pasa un puntero
		log.Fatal(err)
	}
}`,
          caption: "Solo los campos exportados se serializan; json:\"-\" los excluye explícitamente.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No reutilices el struct de tu base de datos como respuesta HTTP: tarde o temprano filtrarás un campo interno (un hash de contraseña, un flag de administración). Define DTOs explícitos para cada frontera y convierte entre ellos.",
        },
        { type: "h2", text: "Punteros sin aritmética" },
        {
          type: "p",
          text: "Los punteros de Go (`*T`, `&x`) no admiten aritmética y el recolector de basura gestiona su memoria, así que puedes devolver la dirección de una variable local sin miedo: el compilador la mueve al heap si hace falta. El riesgo real es el puntero `nil`: desreferenciarlo provoca panic. Documenta si una función acepta `nil` y valida en las fronteras.",
        },
      ],
      keyTakeaways: [
        "Structs y métodos reemplazan a las clases; los campos en minúscula son privados al paquete.",
        "Receptor puntero para mutar, para tipos grandes o con mutex; por valor para tipos pequeños e inmutables.",
        "El method set de `T` no incluye los métodos de receptor puntero: afecta a qué interfaces satisface.",
        "Los struct tags controlan la serialización; usa DTOs distintos para la base de datos y la API.",
        "Representa dinero con enteros (centavos), nunca con `float64`.",
      ],
    },
    {
      slug: "go-interfaces-y-embedding",
      title: "Interfaces implícitas y embedding",
      summary:
        "Interfaces pequeñas satisfechas implícitamente, type switches, la trampa del nil en interfaces y composición mediante embedding en lugar de herencia.",
      skillId: "go",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las interfaces son la herramienta de abstracción central de Go, y funcionan distinto que en Java o C#: un tipo **satisface una interfaz automáticamente** si tiene sus métodos, sin declararlo. Esto invierte la dependencia: quien consume define la interfaz que necesita, y cualquier tipo existente, incluso de otra biblioteca, puede cumplirla.",
        },
        { type: "h2", text: "Interfaces pequeñas y definidas por el consumidor" },
        {
          type: "code",
          lang: "go",
          code: `// en la biblioteca estándar
type Reader interface {
	Read(p []byte) (n int, err error)
}

// en TU paquete: la interfaz mínima que necesitas
type RepositorioPedidos interface {
	Guardar(ctx context.Context, p *Pedido) error
	PorID(ctx context.Context, id string) (*Pedido, error)
}

type Servicio struct {
	repo RepositorioPedidos // en tests, inyectas un fake en memoria
}

// comprobación en compilación de que *Postgres cumple la interfaz
var _ RepositorioPedidos = (*Postgres)(nil)`,
        },
        {
          type: "p",
          text: "Las mejores interfaces de Go tienen uno o dos métodos: `io.Reader`, `io.Writer`, `fmt.Stringer`, `error`. Cuanto más pequeña, más tipos la satisfacen y más fácil es componerla. El proverbio es **acepta interfaces, devuelve structs**: tus funciones piden el comportamiento mínimo y devuelven tipos concretos que el llamador puede usar completos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "No crees una interfaz \"por si acaso\" junto a cada struct. Espera a tener dos implementaciones o una necesidad de test real, y define la interfaz en el paquete que la consume. Las interfaces gigantes de 15 métodos son una señal de diseño importado de otros lenguajes.",
        },
        { type: "h2", text: "Type assertions y type switches" },
        {
          type: "p",
          text: "Un valor de interfaz guarda dos cosas: el **tipo dinámico** y el **valor**. Para recuperar el tipo concreto usas una aserción de tipo o un type switch. `any` es un alias de `interface{}`, la interfaz vacía que todo tipo satisface; úsala con moderación porque renuncias a la verificación del compilador.",
        },
        {
          type: "code",
          lang: "go",
          code: `func describir(v any) string {
	switch x := v.(type) {
	case nil:
		return "nada"
	case int, int64:
		return fmt.Sprintf("entero %v", x)
	case string:
		return "texto de " + strconv.Itoa(len(x)) + " bytes"
	case fmt.Stringer:
		return x.String()
	default:
		return fmt.Sprintf("tipo %T", x)
	}
}

// aserción con comma-ok: nunca provoca panic
if w, ok := dst.(io.WriterTo); ok {
	w.WriteTo(out) // ruta optimizada si el tipo la ofrece
}`,
        },
        { type: "h2", text: "La trampa del nil en interfaces" },
        {
          type: "p",
          text: "Una interfaz es `nil` solo cuando **tipo y valor** son nil. Si guardas un puntero nil de un tipo concreto, la interfaz tiene tipo y por tanto no es nil. Es el error clásico al devolver errores personalizados:",
        },
        {
          type: "code",
          lang: "go",
          code: `type ErrValidacion struct{ Campo string }

func (e *ErrValidacion) Error() string { return "campo inválido: " + e.Campo }

func validar(n string) error {
	var err *ErrValidacion // nil
	if n == "" {
		err = &ErrValidacion{Campo: "nombre"}
	}
	return err // MAL: con n != "" devuelve una interfaz NO nil
}

func validarBien(n string) error {
	if n == "" {
		return &ErrValidacion{Campo: "nombre"}
	}
	return nil // devuelve el nil de la interfaz
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca devuelvas una variable de tipo puntero concreto como `error`. Devuelve `nil` literal en el camino feliz. El mismo problema aparece con cualquier interfaz, no solo con `error`.",
        },
        { type: "h2", text: "Embedding: composición, no herencia" },
        {
          type: "p",
          text: "Incrustar un tipo (escribirlo como campo sin nombre) **promueve** sus campos y métodos al tipo exterior. Parece herencia, pero no lo es: no hay polimorfismo sobre el tipo exterior, y el método promovido sigue recibiendo el valor interno como receptor. Es delegación automática.",
        },
        {
          type: "code",
          lang: "go",
          code: `// un ResponseWriter que recuerda el código de estado, para logs y métricas
type registroRW struct {
	http.ResponseWriter // promueve Header(), Write(), ...
	estado int
}

func (r *registroRW) WriteHeader(code int) { // "sobrescribe" solo este método
	r.estado = code
	r.ResponseWriter.WriteHeader(code)
}

// las interfaces también se componen por embedding
type ReadWriteCloser interface {
	io.Reader
	io.Writer
	io.Closer
}`,
        },
        {
          type: "p",
          text: "El patrón de envolver una interfaz incrustándola es la base de los middlewares y decoradores en Go. Ten cuidado con un detalle: si la interfaz interna tiene métodos opcionales que se detectan con aserciones (como `http.Flusher`), tu envoltorio los oculta. Desde Go 1.20 `http.NewResponseController` resuelve esto si implementas `Unwrap() http.ResponseWriter`.",
        },
      ],
      keyTakeaways: [
        "Las interfaces se satisfacen implícitamente; defínelas en el paquete que las consume.",
        "Prefiere interfaces de uno o dos métodos y aplica \"acepta interfaces, devuelve structs\".",
        "Una interfaz con un puntero nil tipado no es nil: devuelve `nil` literal.",
        "Los type switches y las aserciones comma-ok recuperan el tipo concreto de forma segura.",
        "Embedding promueve métodos por delegación; es composición, no herencia.",
      ],
    },
    {
      slug: "go-manejo-de-errores",
      title: "Errores como valores: wrapping, errors.Is y errors.As",
      summary:
        "Maneja errores en Go como un profesional: errores centinela y tipados, wrapping con %w, errors.Is, errors.As, errors.Join y cuándo usar panic.",
      skillId: "go",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Go no tiene excepciones. Un error es un valor que implementa la interfaz `error` (un método `Error() string`) y se devuelve como último resultado. El famoso `if err != nil` puede parecer repetitivo, pero hace visible cada punto de fallo y te obliga a decidir qué hacer en cada uno: reintentar, agregar contexto, traducirlo o abortar.",
        },
        { type: "h2", text: "Tres formas de definir errores" },
        {
          type: "code",
          lang: "go",
          code: `// 1) Errores centinela: valores fijos que el llamador compara
var (
	ErrNoEncontrado = errors.New("pedido no encontrado")
	ErrSinStock     = errors.New("sin stock")
)

// 2) Tipos de error: llevan datos estructurados
type ErrValidacion struct {
	Campo  string
	Motivo string
}

func (e *ErrValidacion) Error() string {
	return fmt.Sprintf("validación: %s %s", e.Campo, e.Motivo)
}

// 3) Errores ad hoc con contexto, cuando nadie necesita inspeccionarlos
return fmt.Errorf("reservar %d unidades de %s: cantidad negativa", n, sku)`,
        },
        {
          type: "p",
          text: "Los centinela sirven para condiciones esperadas que el llamador decide (`io.EOF`, `sql.ErrNoRows`). Los tipos sirven cuando el llamador necesita datos (`*os.PathError` trae la ruta y la operación). Por convención, los mensajes de error van en minúsculas y sin punto final, porque se concatenan: `leer config: abrir archivo: permission denied`.",
        },
        { type: "h2", text: "Wrapping con %w" },
        {
          type: "p",
          text: "Cada capa debe **agregar contexto** sin perder el error original. `fmt.Errorf` con el verbo `%w` crea un error nuevo que envuelve al anterior; `errors.Is` y `errors.As` recorren esa cadena. Con `%v` obtienes el mismo texto, pero el error original queda inaccesible.",
        },
        {
          type: "code",
          lang: "go",
          code: `func (s *Servicio) Confirmar(ctx context.Context, id string) error {
	p, err := s.repo.PorID(ctx, id)
	if err != nil {
		return fmt.Errorf("confirmar pedido %s: %w", id, err)
	}
	if err := s.inventario.Reservar(ctx, p.Lineas); err != nil {
		return fmt.Errorf("confirmar pedido %s: %w", id, err)
	}
	return nil
}

// en el handler HTTP: decide según la causa, no según el texto
err := svc.Confirmar(ctx, id)
var ev *ErrValidacion
switch {
case err == nil:
	w.WriteHeader(http.StatusNoContent)
case errors.Is(err, ErrNoEncontrado):
	http.Error(w, "no existe", http.StatusNotFound)
case errors.As(err, &ev):
	http.Error(w, ev.Campo+": "+ev.Motivo, http.StatusUnprocessableEntity)
case errors.Is(err, context.DeadlineExceeded):
	http.Error(w, "tiempo agotado", http.StatusGatewayTimeout)
default:
	slog.ErrorContext(ctx, "confirmar pedido", "err", err, "id", id)
	http.Error(w, "error interno", http.StatusInternalServerError)
}`,
        },
        {
          type: "list",
          items: [
            "`errors.Is(err, objetivo)` responde \"¿algún error de la cadena **es** este valor?\".",
            "`errors.As(err, &destino)` responde \"¿algún error de la cadena **es de este tipo**?\" y lo asigna para que leas sus campos.",
            "Nunca compares con `err.Error() == \"...\"` ni uses `strings.Contains`: el texto cambia y no es una API.",
            "Un tipo puede personalizar la comparación implementando `Is(error) bool` o exponer su causa con `Unwrap() error`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Envolver con `%w` convierte el error interno en parte de tu API: los llamadores empezarán a depender de él. Si un paquete de bajo nivel (por ejemplo, el driver SQL) es un detalle de implementación, tradúcelo a tu propio centinela en lugar de dejarlo pasar envuelto.",
        },
        { type: "h2", text: "Varios errores a la vez" },
        {
          type: "p",
          text: "Desde Go 1.20, `errors.Join` combina varios errores en uno, y `fmt.Errorf` acepta varios `%w`. `errors.Is` encuentra cualquiera de ellos. Es útil para validaciones que reportan todos los campos o para limpiezas que pueden fallar después de otro error.",
        },
        {
          type: "code",
          lang: "go",
          code: `func (u Usuario) Validar() error {
	var errs []error
	if u.Email == "" {
		errs = append(errs, &ErrValidacion{"email", "es obligatorio"})
	}
	if u.Edad < 0 {
		errs = append(errs, &ErrValidacion{"edad", "no puede ser negativa"})
	}
	return errors.Join(errs...) // nil si la lista está vacía
}

func copiar(dst, src string) (err error) {
	f, err := os.Create(dst)
	if err != nil {
		return err
	}
	defer func() { err = errors.Join(err, f.Close()) }() // no pierdas el error de Close
	// ...
	return nil
}`,
        },
        { type: "h2", text: "panic y recover: solo para lo irrecuperable" },
        {
          type: "p",
          text: "`panic` detiene el flujo normal y desenrolla la pila ejecutando los `defer`. Úsalo para errores de programación (un invariante roto, un índice imposible) o en la inicialización, como hace `regexp.MustCompile`. Nunca como mecanismo de control de flujo para errores esperables. `recover` dentro de un `defer` captura un panic; `net/http` lo usa para que un handler defectuoso no tumbe el servidor entero, y tú deberías hacer lo mismo en los límites de goroutines de larga vida, registrando el error.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Maneja cada error una sola vez: o lo registras o lo devuelves, no ambas cosas. Registrar en cada capa produce el mismo error cinco veces en los logs. Lo habitual es envolver hacia arriba y registrar una vez en el borde (el handler o `main`).",
        },
      ],
      keyTakeaways: [
        "Los errores son valores: devuélvelos como último resultado y trátalos explícitamente.",
        "Envuelve con `%w` para agregar contexto sin perder la causa original.",
        "`errors.Is` compara con centinelas; `errors.As` extrae errores tipados de la cadena.",
        "`errors.Join` combina varios errores; no pierdas el error de `Close`.",
        "`panic` es para errores de programación; maneja cada error una sola vez.",
      ],
    },
    {
      slug: "go-servicios-http-con-net-http",
      title: "Servicios HTTP con net/http",
      summary:
        "Construye una API con el ServeMux de Go 1.22+, JSON, middlewares, timeouts, log/slog y apagado elegante, solo con la biblioteca estándar.",
      skillId: "go",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La biblioteca estándar de Go trae un servidor HTTP listo para producción: HTTP/1.1 y HTTP/2 con TLS, cada petición en su propia goroutine y una interfaz mínima. Desde Go 1.22, el enrutador estándar entiende métodos y parámetros de ruta, así que para muchas APIs ya no necesitas frameworks externos.",
        },
        { type: "h2", text: "Handler, ServeMux y patrones de ruta" },
        {
          type: "p",
          text: "Todo gira en torno a una interfaz de un método: `http.Handler` con `ServeHTTP(w http.ResponseWriter, r *http.Request)`. `http.HandlerFunc` adapta una función común. El `ServeMux` de Go 1.22+ admite patrones como `\"GET /pedidos/{id}\"`, responde 405 automáticamente si el método no coincide y elige el patrón más específico cuando hay solapamientos.",
        },
        {
          type: "code",
          lang: "go",
          code: `type API struct {
	svc *pedidos.Servicio
	log *slog.Logger
}

type crearPedidoReq struct {
	Cliente string \`json:"cliente"\`
	SKU     string \`json:"sku"\`
	Unidades int   \`json:"unidades"\`
}

func (a *API) rutas() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	})
	mux.HandleFunc("GET /pedidos/{id}", a.obtenerPedido)
	mux.HandleFunc("POST /pedidos", a.crearPedido)
	return a.registrar(mux)
}

func (a *API) obtenerPedido(w http.ResponseWriter, r *http.Request) {
	p, err := a.svc.PorID(r.Context(), r.PathValue("id"))
	if errors.Is(err, pedidos.ErrNoEncontrado) {
		http.Error(w, "pedido no encontrado", http.StatusNotFound)
		return
	}
	if err != nil {
		a.log.ErrorContext(r.Context(), "obtener pedido", "err", err)
		http.Error(w, "error interno", http.StatusInternalServerError)
		return
	}
	escribirJSON(w, http.StatusOK, p)
}

func (a *API) crearPedido(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20) // máximo 1 MiB
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	var req crearPedidoReq
	if err := dec.Decode(&req); err != nil {
		http.Error(w, "JSON inválido", http.StatusBadRequest)
		return
	}
	// ... validar y crear
	escribirJSON(w, http.StatusCreated, map[string]string{"estado": "creado"})
}

func escribirJSON(w http.ResponseWriter, code int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	json.NewEncoder(w).Encode(v)
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Después de `http.Error` o de escribir una respuesta, haz `return`. Un handler que sigue ejecutando escribe dos respuestas mezcladas y genera el aviso `superfluous response.WriteHeader call`. Y recuerda: los headers deben establecerse **antes** de `WriteHeader` o del primer `Write`.",
        },
        { type: "h2", text: "Middlewares" },
        {
          type: "p",
          text: "Un middleware es una función que recibe un `http.Handler` y devuelve otro que lo envuelve. Con eso implementas logging, autenticación, recuperación de panics, CORS o límites de tasa, y los encadenas sin dependencias.",
        },
        {
          type: "code",
          lang: "go",
          code: `func (a *API) registrar(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		inicio := time.Now()
		rw := &registroRW{ResponseWriter: w, estado: http.StatusOK}
		next.ServeHTTP(rw, r)
		a.log.InfoContext(r.Context(), "petición",
			"metodo", r.Method, "ruta", r.URL.Path,
			"estado", rw.estado, "duracion", time.Since(inicio))
	})
}`,
        },
        { type: "h2", text: "Un servidor con timeouts y apagado elegante" },
        {
          type: "code",
          lang: "go",
          code: `func main() {
	log := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	api := &API{svc: pedidos.NuevoServicio(), log: log}

	srv := &http.Server{
		Addr:              ":8080",
		Handler:           api.rutas(),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      15 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	go func() {
		log.Info("escuchando", "addr", srv.Addr)
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Error("servidor", "err", err)
			os.Exit(1)
		}
	}()

	<-ctx.Done() // llegó SIGTERM (por ejemplo, Kubernetes reemplaza el pod)
	apagado, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	if err := srv.Shutdown(apagado); err != nil { // deja terminar las peticiones en curso
		log.Error("apagado", "err", err)
	}
}`,
        },
        {
          type: "p",
          text: "`http.ListenAndServe` a secas crea un servidor **sin timeouts**: un cliente que envía headers byte a byte (ataque Slowloris) mantiene la conexión abierta indefinidamente. Configura siempre al menos `ReadHeaderTimeout`. `Shutdown` deja de aceptar conexiones y espera a que terminen las activas, lo que evita cortar peticiones durante un despliegue.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Usa `r.Context()` en todo lo que haga el handler (consultas a la base de datos, llamadas HTTP salientes). Si el cliente se desconecta o vence un timeout, el contexto se cancela y el trabajo se detiene en lugar de seguir consumiendo recursos para nadie.",
        },
        {
          type: "p",
          text: "Para el cliente HTTP aplica la misma disciplina: `http.DefaultClient` no tiene timeout. Crea un `&http.Client{Timeout: 10 * time.Second}` reutilizable (reutiliza conexiones), cierra siempre `resp.Body` y crea las peticiones con `http.NewRequestWithContext`.",
        },
      ],
      keyTakeaways: [
        "El `ServeMux` de Go 1.22+ admite método y parámetros (`r.PathValue`) sin frameworks.",
        "Limita el cuerpo con `http.MaxBytesReader` y decodifica JSON con `DisallowUnknownFields`.",
        "Los middlewares son funciones `func(http.Handler) http.Handler` que se encadenan.",
        "Configura timeouts en `http.Server` y en `http.Client`; los valores por defecto no tienen.",
        "Usa `signal.NotifyContext` y `Shutdown` para desplegar sin cortar peticiones.",
      ],
    },
    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "go-genericos-e-iteradores",
      title: "Genéricos e iteradores",
      summary:
        "Parámetros de tipo, restricciones con comparable, cmp.Ordered y ~, tipos genéricos, iteradores range-over-func y cuándo no usar genéricos.",
      skillId: "go",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Los genéricos llegaron en Go 1.18 tras una década de debate, con un diseño conservador: parámetros de tipo restringidos por interfaces, sin especialización ni metaprogramación. Desde entonces la biblioteca estándar los adoptó en `slices`, `maps`, `cmp`, `sync/atomic` e `iter`. Bien usados eliminan código duplicado y conversiones desde `any`; mal usados vuelven ilegible un lenguaje que valora la simplicidad.",
        },
        { type: "h2", text: "Funciones genéricas y restricciones" },
        {
          type: "code",
          lang: "go",
          code: `// T es un parámetro de tipo; cmp.Ordered es su restricción
func Max[T cmp.Ordered](xs ...T) (T, bool) {
	var cero T
	if len(xs) == 0 {
		return cero, false
	}
	m := xs[0]
	for _, x := range xs[1:] {
		m = max(m, x) // builtin max, Go 1.21+
	}
	return m, true
}

func Map[T, U any](xs []T, f func(T) U) []U {
	out := make([]U, 0, len(xs))
	for _, x := range xs {
		out = append(out, f(x))
	}
	return out
}

// una restricción propia: la tilde acepta tipos definidos sobre int64
type Centavos int64

type Monto interface {
	~int64 | ~int32
}

func Sumar[T Monto](xs []T) T {
	var t T
	for _, x := range xs {
		t += x
	}
	return t
}

func main() {
	m, _ := Max(3, 9, 4)                                   // T inferido: int
	nombres := Map([]int{1, 2}, strconv.Itoa)              // []string
	total := Sumar([]Centavos{1050, 250})                  // funciona gracias a ~
	fmt.Println(m, nombres, total)
}`,
        },
        {
          type: "list",
          items: [
            "`any` acepta cualquier tipo, pero solo permite operaciones válidas para todos (asignar, pasar, comparar con `==` no).",
            "`comparable` permite `==` y `!=`; es la restricción que necesitan las claves de mapa.",
            "`cmp.Ordered` agrupa enteros, flotantes y strings: permite `<`, `>` y `cmp.Compare`.",
            "Las interfaces con uniones (`~int64 | ~int32`) solo pueden usarse como restricciones, no como tipo de variable.",
            "La inferencia deduce los tipos de los argumentos; solo los escribes cuando no hay de dónde inferir: `Nuevo[string]()`.",
          ],
        },
        { type: "h2", text: "Tipos genéricos" },
        {
          type: "code",
          lang: "go",
          code: `type Cache[K comparable, V any] struct {
	mu    sync.Mutex
	datos map[K]V
}

func NuevaCache[K comparable, V any]() *Cache[K, V] {
	return &Cache[K, V]{datos: make(map[K]V)}
}

func (c *Cache[K, V]) Get(k K) (V, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	v, ok := c.datos[k]
	return v, ok
}

func (c *Cache[K, V]) Set(k K, v V) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.datos[k] = v
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Los métodos no pueden declarar parámetros de tipo propios, solo usar los del tipo. Si necesitas `func (c *Cache[K, V]) Transformar[U any]()`, escríbelo como función libre: `Transformar[K, V, U any](c *Cache[K, V], ...)`. Go 1.24 además completó el soporte de alias de tipo genéricos (`type Conjunto[T comparable] = map[T]struct{}`).",
        },
        { type: "h2", text: "Iteradores: range sobre funciones" },
        {
          type: "p",
          text: "Go 1.23 permitió hacer `range` sobre funciones con la forma `func(yield func(V) bool)`, tipificadas como `iter.Seq[V]` e `iter.Seq2[K, V]`. Así una colección propia ofrece recorridos perezosos sin exponer su estructura ni crear slices intermedios. Si `yield` devuelve `false` (el bucle hizo `break`), el iterador debe detenerse.",
        },
        {
          type: "code",
          lang: "go",
          code: `func Filtrar[V any](seq iter.Seq[V], ok func(V) bool) iter.Seq[V] {
	return func(yield func(V) bool) {
		for v := range seq {
			if ok(v) && !yield(v) {
				return // el consumidor cortó el bucle
			}
		}
	}
}

func main() {
	precios := []int{120, 45, 300, 80}
	caros := Filtrar(slices.Values(precios), func(p int) bool { return p > 100 })
	for p := range caros {
		fmt.Println(p) // 120, 300
	}
	fmt.Println(slices.Collect(caros)) // [120 300]
}`,
        },
        { type: "h2", text: "Cuándo no usar genéricos" },
        {
          type: "p",
          text: "Si solo llamas a métodos del argumento, una **interfaz** es más simple: `func Guardar(w io.Writer)` no gana nada con `func Guardar[W io.Writer](w W)`. Los genéricos brillan en estructuras de datos (cachés, colas, árboles) y algoritmos sobre colecciones que funcionan igual para cualquier tipo. La implementación de Go comparte código entre tipos con la misma forma de memoria (GC shapes) y usa diccionarios en tiempo de ejecución, así que no esperes siempre la velocidad de una función escrita a mano: mide si es una ruta crítica.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Una buena regla: escribe primero la versión concreta. Cuando copies y pegues la misma función por segunda o tercera vez cambiando solo el tipo, conviértela en genérica.",
        },
      ],
      keyTakeaways: [
        "Los parámetros de tipo se restringen con interfaces: `any`, `comparable`, `cmp.Ordered` o uniones con `~`.",
        "Los tipos genéricos son ideales para estructuras de datos; los métodos no tienen parámetros de tipo propios.",
        "`iter.Seq` y range-over-func (Go 1.23) permiten iteradores perezosos y componibles.",
        "Si solo llamas métodos, una interfaz es más simple que un genérico.",
        "Generaliza cuando el código duplicado aparezca, no antes.",
      ],
    },
    {
      slug: "go-goroutines-canales-y-select",
      title: "Goroutines, canales y select",
      summary:
        "Concurrencia en Go: el scheduler, goroutines, canales con y sin buffer, select con timeouts, pipelines, worker pools y cómo evitar fugas de goroutines.",
      skillId: "go",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La concurrencia es la razón por la que muchos equipos eligen Go. Una **goroutine** es una función que se ejecuta de forma concurrente, gestionada por el runtime y no por el sistema operativo. Empieza con una pila de pocos KB que crece según necesite, así que un servicio puede tener cientos de miles. El lema del lenguaje resume su enfoque: no comuniques compartiendo memoria; comparte memoria comunicando.",
        },
        { type: "h2", text: "El scheduler en una línea" },
        {
          type: "p",
          text: "El runtime usa un modelo M:N: multiplexa muchas goroutines (G) sobre unos pocos hilos del sistema (M) a través de procesadores lógicos (P), cuyo número fija `GOMAXPROCS` (por defecto, la cantidad de CPUs). Cuando una goroutine se bloquea en un canal, un mutex o una operación de red, el scheduler ejecuta otra en ese hilo. Desde Go 1.14 también hay **preempción asíncrona**, de modo que un bucle intensivo no monopoliza un procesador.",
        },
        { type: "h2", text: "Canales" },
        {
          type: "code",
          lang: "go",
          code: `resultados := make(chan int)      // sin buffer: envío y recepción se sincronizan
trabajos := make(chan string, 100) // con buffer: el envío solo bloquea si está lleno

go func() {
	defer close(resultados) // solo quien envía cierra el canal
	for i := range 3 {
		resultados <- i * i
	}
}()

for r := range resultados { // termina cuando el canal se cierra
	fmt.Println(r)
}

v, ok := <-resultados // ok == false: canal cerrado y vacío
_ = v`,
        },
        {
          type: "list",
          items: [
            "Enviar a un canal cerrado provoca panic; cerrar dos veces también. Por eso cierra **quien envía**, y solo cuando nadie más va a enviar.",
            "Recibir de un canal cerrado devuelve el valor cero inmediatamente (con `ok == false`).",
            "Enviar o recibir en un canal `nil` bloquea para siempre: útil para desactivar un caso de `select`.",
            "Los tipos direccionales (`chan<- int` solo envía, `<-chan int` solo recibe) documentan la intención y el compilador la impone.",
          ],
        },
        { type: "h2", text: "select: esperar varias cosas a la vez" },
        {
          type: "code",
          lang: "go",
          code: `func primeraRespuesta(ctx context.Context, replicas []string) (string, error) {
	ch := make(chan string, len(replicas)) // buffer: nadie queda bloqueado al final
	for _, url := range replicas {
		go func() { // Go 1.22+: cada iteración tiene su propia variable url
			if body, err := consultar(ctx, url); err == nil {
				ch <- body
			}
		}()
	}
	select {
	case r := <-ch:
		return r, nil
	case <-time.After(2 * time.Second):
		return "", errors.New("timeout")
	case <-ctx.Done():
		return "", ctx.Err()
	}
}`,
          caption: "select bloquea hasta que un caso pueda avanzar; si hay varios listos, elige uno al azar.",
        },
        {
          type: "p",
          text: "Un `default` en el `select` lo vuelve no bloqueante: si ningún canal está listo, se ejecuta `default`. Úsalo con criterio; un `select` con `default` dentro de un `for` sin pausa es una espera activa que quema CPU.",
        },
        { type: "h2", text: "Worker pool con resultados en orden" },
        {
          type: "code",
          lang: "go",
          code: `func procesar(ctx context.Context, urls []string, workers int) []Resultado {
	type tarea struct {
		i   int
		url string
	}
	tareas := make(chan tarea)
	out := make([]Resultado, len(urls)) // cada índice lo escribe un único worker

	var wg sync.WaitGroup
	for range workers {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for t := range tareas {
				out[t.i] = descargar(ctx, t.url)
			}
		}()
	}

enviar:
	for i, u := range urls {
		select {
		case tareas <- tarea{i, u}:
		case <-ctx.Done():
			break enviar // dejamos de repartir si cancelan
		}
	}
	close(tareas)
	wg.Wait()
	return out
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una **fuga de goroutines** ocurre cuando una goroutine queda bloqueada para siempre esperando un canal que nadie va a usar. No da error: solo consume memoria hasta que el proceso muere. Antes de escribir `go`, pregúntate siempre: ¿cómo y cuándo termina esta goroutine?",
        },
        { type: "h2", text: "Patrones y el detector de carreras" },
        {
          type: "p",
          text: "Los patrones clásicos son el **pipeline** (etapas conectadas por canales, cada una cierra su salida al terminar), el **fan-out/fan-in** (varias goroutines leen del mismo canal y sus resultados se combinan) y el **semáforo** con un canal con buffer para limitar la concurrencia (`sem := make(chan struct{}, 10)`). Para errores en grupos de goroutines, el paquete `golang.org/x/sync/errgroup` (fuera de la biblioteca estándar, pero mantenido por el equipo de Go) cancela al resto cuando una falla.",
        },
        {
          type: "p",
          text: "Una **data race** ocurre cuando dos goroutines acceden a la misma memoria sin sincronización y al menos una escribe. El resultado es comportamiento indefinido: valores corruptos, mapas que abortan el programa. Ejecuta tus tests con `go test -race ./...` en CI; el detector instrumenta los accesos a memoria y reporta las carreras con las dos pilas implicadas.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los canales son ideales para transferir propiedad y coordinar etapas; para proteger un contador o un mapa compartido, un `sync.Mutex` suele ser más simple y rápido. Usa la herramienta que haga el código más claro.",
        },
      ],
      keyTakeaways: [
        "Las goroutines son baratas, pero cada una necesita un camino claro para terminar.",
        "Cierra los canales desde el emisor; enviar a un canal cerrado provoca panic.",
        "`select` espera varios canales; combínalo con `ctx.Done()` y timeouts.",
        "Worker pools con un canal de tareas y `sync.WaitGroup` limitan la concurrencia.",
        "Ejecuta siempre `go test -race` en CI para detectar data races.",
      ],
    },
    {
      slug: "go-sync-y-context",
      title: "Sincronización con sync y cancelación con context",
      summary:
        "Mutex, RWMutex, WaitGroup, Once, tipos atómicos y context.Context para cancelación, deadlines y valores de petición en servicios Go.",
      skillId: "go",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Los canales no son la única herramienta de concurrencia en Go. El paquete `sync` ofrece primitivas clásicas que, para estado compartido, suelen ser más simples y rápidas. Y el paquete `context` resuelve un problema que todo servicio tiene: propagar cancelaciones y plazos a través de llamadas, goroutines y servicios.",
        },
        { type: "h2", text: "Mutex y RWMutex" },
        {
          type: "code",
          lang: "go",
          code: `type Inventario struct {
	mu    sync.RWMutex
	stock map[string]int
}

func (inv *Inventario) Disponible(sku string) int {
	inv.mu.RLock() // varios lectores a la vez
	defer inv.mu.RUnlock()
	return inv.stock[sku]
}

func (inv *Inventario) Reservar(sku string, n int) error {
	inv.mu.Lock() // un único escritor, sin lectores
	defer inv.mu.Unlock()
	if inv.stock[sku] < n {
		return ErrSinStock
	}
	inv.stock[sku] -= n // comprobar y modificar dentro del MISMO lock
	return nil
}`,
        },
        {
          type: "list",
          items: [
            "El valor cero de `sync.Mutex` está listo para usar; nunca copies un struct que lo contenga (usa receptor puntero; `go vet` lo detecta).",
            "Mantén las secciones críticas cortas: no hagas I/O ni llamadas de red con un lock tomado.",
            "`RWMutex` solo compensa con muchas lecturas y pocas escrituras; con contención baja, `Mutex` es igual o más rápido.",
            "Los mutex de Go no son reentrantes: volver a tomar el mismo lock en la misma goroutine produce un deadlock.",
          ],
        },
        { type: "h2", text: "WaitGroup, Once y atómicos" },
        {
          type: "code",
          lang: "go",
          code: `var visitas atomic.Int64 // tipos atómicos, Go 1.19+: imposible usarlos mal sin querer

func manejar(w http.ResponseWriter, r *http.Request) {
	visitas.Add(1)
}

// inicialización perezosa, segura y única
var cargarConfig = sync.OnceValues(func() (*Config, error) {
	return leerConfig("config.yaml")
})

func procesarLote(items []Item) {
	var wg sync.WaitGroup
	for _, it := range items {
		wg.Add(1) // Add ANTES de lanzar la goroutine
		go func() {
			defer wg.Done()
			procesar(it)
		}()
	}
	wg.Wait()
}`,
        },
        {
          type: "p",
          text: "`sync.OnceFunc`, `sync.OnceValue` y `sync.OnceValues` (Go 1.21) simplifican el patrón de `sync.Once` y además propagan los panics de forma consistente. Los tipos de `sync/atomic` (`atomic.Int64`, `atomic.Bool`, `atomic.Pointer[T]`) sirven para contadores y flags; para cualquier invariante que involucre más de una variable, usa un mutex.",
        },
        { type: "h2", text: "context: cancelación que se propaga" },
        {
          type: "p",
          text: "Un `context.Context` transporta una señal de cancelación, un plazo opcional y valores de alcance de petición. Se pasa como **primer parámetro**, llamado `ctx`, a toda función que haga I/O o pueda tardar. Los contextos forman un árbol: cancelar un padre cancela a todos sus hijos. `net/http` crea uno por petición y lo cancela si el cliente se desconecta.",
        },
        {
          type: "code",
          lang: "go",
          code: `func (s *Servicio) Resumen(ctx context.Context, clienteID string) (*Resumen, error) {
	ctx, cancel := context.WithTimeout(ctx, 800*time.Millisecond)
	defer cancel() // libera el timer aunque terminemos antes

	pedidos, err := s.repo.PedidosDe(ctx, clienteID) // el driver SQL respeta ctx
	if err != nil {
		return nil, fmt.Errorf("resumen: %w", err)
	}
	return calcular(pedidos), nil
}

// una operación larga propia que respeta la cancelación
func indexar(ctx context.Context, docs <-chan Doc) error {
	for {
		select {
		case <-ctx.Done():
			return context.Cause(ctx) // por qué se canceló (Go 1.20+)
		case d, ok := <-docs:
			if !ok {
				return nil
			}
			if err := guardar(ctx, d); err != nil {
				return err
			}
		}
	}
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Llama siempre a la función `cancel` que devuelven `WithCancel`, `WithTimeout` y `WithDeadline`, normalmente con `defer`. Si no, el contexto y su timer quedan retenidos hasta que venza el plazo o se cancele el padre. `go vet` avisa con el análisis lostcancel.",
        },
        { type: "h2", text: "Valores en el contexto y herramientas recientes" },
        {
          type: "p",
          text: "`context.WithValue` sirve para datos **de alcance de petición** que cruzan APIs: un ID de traza, el usuario autenticado. No lo uses para pasar dependencias ni parámetros opcionales: esconde lo que una función necesita. Usa como clave un tipo propio no exportado para evitar colisiones entre paquetes.",
        },
        {
          type: "code",
          lang: "go",
          code: `type claveUsuario struct{}

func ConUsuario(ctx context.Context, u *Usuario) context.Context {
	return context.WithValue(ctx, claveUsuario{}, u)
}

func UsuarioDe(ctx context.Context) (*Usuario, bool) {
	u, ok := ctx.Value(claveUsuario{}).(*Usuario)
	return u, ok
}`,
        },
        {
          type: "list",
          items: [
            "`context.WithCancelCause` y `context.Cause` (Go 1.20) registran el motivo de la cancelación.",
            "`context.WithoutCancel` (Go 1.21) deriva un contexto que conserva los valores pero no se cancela con el padre: útil para una auditoría que debe completarse aunque el cliente se vaya.",
            "`context.AfterFunc` (Go 1.21) ejecuta una función cuando el contexto se cancela, sin lanzar una goroutine que espere.",
            "No guardes un `Context` dentro de un struct: pásalo explícitamente en cada llamada.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para detectar deadlocks y contención en producción, el perfil `mutex` y el perfil `block` de pprof muestran dónde esperan las goroutines. Actívalos con `runtime.SetMutexProfileFraction` y `runtime.SetBlockProfileRate`.",
        },
      ],
      keyTakeaways: [
        "Protege estado compartido con `sync.Mutex`; comprobar y modificar deben ir en el mismo lock.",
        "Usa `atomic.Int64` y similares para contadores, y `sync.OnceValue` para inicialización perezosa.",
        "Pasa `ctx` como primer parámetro a todo lo que haga I/O y respeta `ctx.Done()`.",
        "Llama siempre a `cancel()` con `defer` tras crear un contexto derivado.",
        "`WithValue` es solo para datos de petición, con claves de tipo propio no exportado.",
      ],
    },
    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "go-testing-benchmarks-fuzzing-y-pprof",
      title: "Testing, benchmarks, fuzzing y profiling con pprof",
      summary:
        "Tests de tabla, httptest, benchmarks con b.Loop de Go 1.24, fuzzing nativo, cobertura, detector de carreras y profiling con pprof y PGO.",
      skillId: "go",
      level: "avanzado",
      minutes: 24,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Go integra testing, benchmarks, fuzzing y profiling en el toolchain, sin frameworks. Un archivo `x_test.go` junto al código, funciones `TestXxx(t *testing.T)` y `go test ./...` es todo lo que necesitas para empezar. Lo que distingue a un equipo maduro es cómo estructura esos tests y cómo usa los datos de rendimiento para decidir.",
        },
        { type: "h2", text: "Tests de tabla y subtests" },
        {
          type: "code",
          lang: "go",
          code: `func TestCalcularEnvio(t *testing.T) {
	casos := []struct {
		nombre string
		peso   int
		zona   string
		want   int64
		err    error
	}{
		{"local liviano", 500, "local", 300, nil},
		{"nacional pesado", 12000, "nacional", 2500, nil},
		{"zona inválida", 100, "luna", 0, ErrZona},
		{"peso cero", 0, "local", 0, ErrPeso},
	}
	for _, c := range casos {
		t.Run(c.nombre, func(t *testing.T) {
			t.Parallel()
			got, err := CalcularEnvio(c.peso, c.zona)
			if !errors.Is(err, c.err) {
				t.Fatalf("err = %v, want %v", err, c.err)
			}
			if got != c.want {
				t.Errorf("CalcularEnvio(%d, %q) = %d, want %d", c.peso, c.zona, got, c.want)
			}
		})
	}
}`,
        },
        {
          type: "list",
          items: [
            "`t.Run` crea subtests que puedes ejecutar por separado: `go test -run 'TestCalcularEnvio/zona'`.",
            "`t.Errorf` registra y continúa; `t.Fatalf` detiene el test actual.",
            "`t.Helper()` en funciones auxiliares hace que el error apunte a la línea del test, no del helper.",
            "`t.Cleanup` registra limpiezas, y `t.Context()` (Go 1.24) da un contexto que se cancela al terminar el test.",
            "Para HTTP, `httptest.NewRecorder` prueba handlers sin red y `httptest.NewServer` levanta un servidor real en un puerto efímero.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ejecuta en CI `go test -race -shuffle=on -cover ./...`. `-race` detecta data races, `-shuffle` aleatoriza el orden para destapar tests que dependen unos de otros y `-coverprofile=c.out` con `go tool cover -html=c.out` muestra las líneas no cubiertas.",
        },
        { type: "h2", text: "Benchmarks con b.Loop" },
        {
          type: "p",
          text: "Go 1.24 introdujo `b.Loop()`, que reemplaza el clásico `for i := 0; i < b.N; i++`. Ejecuta el setup una sola vez, mide solo el cuerpo del bucle y evita que el compilador elimine como código muerto las llamadas cuyo resultado no se usa.",
        },
        {
          type: "code",
          lang: "go",
          code: `func BenchmarkSerializarPedido(b *testing.B) {
	p := pedidoDePrueba(50) // setup: fuera de la medición
	b.ReportAllocs()
	for b.Loop() {
		if _, err := json.Marshal(p); err != nil {
			b.Fatal(err)
		}
	}
}`,
        },
        {
          type: "code",
          lang: "bash",
          code: `go test -bench=Serializar -benchmem -count=10 ./internal/pedidos > antes.txt
# ... aplicas la optimización ...
go test -bench=Serializar -benchmem -count=10 ./internal/pedidos > despues.txt
go run golang.org/x/perf/cmd/benchstat@latest antes.txt despues.txt`,
          caption: "benchstat indica si la diferencia es estadísticamente significativa.",
        },
        { type: "h2", text: "Fuzzing nativo" },
        {
          type: "p",
          text: "El fuzzing genera entradas aleatorias guiadas por cobertura para encontrar casos que no imaginaste: panics, bucles infinitos, invariantes rotos. Es especialmente valioso en parsers y en cualquier código que reciba datos externos.",
        },
        {
          type: "code",
          lang: "go",
          code: `func FuzzParsearMonto(f *testing.F) {
	for _, semilla := range []string{"10.50", "0", "-3", "1e9", ""} {
		f.Add(semilla)
	}
	f.Fuzz(func(t *testing.T, s string) {
		m, err := ParsearMonto(s)
		if err != nil {
			return // rechazar entradas inválidas está bien
		}
		// propiedad: formatear y volver a parsear da el mismo valor
		m2, err := ParsearMonto(m.String())
		if err != nil || m2 != m {
			t.Fatalf("ida y vuelta falló: %q -> %v -> %v (%v)", s, m, m2, err)
		}
	})
}`,
        },
        {
          type: "p",
          text: "Ejecuta `go test -fuzz=FuzzParsearMonto -fuzztime=60s`. Si encuentra un fallo, guarda la entrada en `testdata/fuzz/FuzzParsearMonto/`; comitea ese archivo y desde entonces cada `go test` normal la ejecuta como test de regresión.",
        },
        { type: "h2", text: "Profiling con pprof" },
        {
          type: "p",
          text: "Optimizar sin perfilar es adivinar. `pprof` muestra dónde se va el tiempo de CPU, qué asigna memoria y dónde esperan las goroutines. Puedes obtener perfiles desde benchmarks o desde un servicio en ejecución:",
        },
        {
          type: "code",
          lang: "bash",
          code: `# desde un benchmark
go test -bench=Serializar -cpuprofile=cpu.out -memprofile=mem.out ./internal/pedidos
go tool pprof -http=:8081 cpu.out        # flame graph interactivo en el navegador

# desde un servicio que importa _ "net/http/pprof" en un puerto interno
go tool pprof http://localhost:6060/debug/pprof/profile?seconds=30
go tool pprof http://localhost:6060/debug/pprof/heap
curl -s localhost:6060/debug/pprof/goroutine?debug=2 | head  # ¿fuga de goroutines?`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Importar `net/http/pprof` registra los endpoints en `http.DefaultServeMux`. Si tu servidor público usa ese mux, los expones a internet. Sírvelos en un listener separado, solo en localhost o en la red interna.",
        },
        {
          type: "p",
          text: "Con los perfiles en mano, las optimizaciones típicas son reducir asignaciones (preasignar slices, reutilizar buffers con `sync.Pool` en rutas muy calientes, evitar conversiones `string`/`[]byte` repetidas) y revisar qué escapa al heap con `go build -gcflags=-m`. Además, la **optimización guiada por perfil** (PGO) es automática desde Go 1.21: guarda un perfil de CPU de producción como `default.pgo` en el paquete `main` y el compilador lo usa para hacer inlining más agresivo donde importa, con mejoras habituales de entre 2 y 14 %.",
        },
      ],
      keyTakeaways: [
        "Los tests de tabla con `t.Run` son el estándar; usa `t.Helper`, `t.Cleanup` y `t.Context`.",
        "En CI: `go test -race -shuffle=on -cover ./...`.",
        "Escribe benchmarks con `b.Loop()` (Go 1.24) y compáralos con benchstat.",
        "El fuzzing nativo encuentra casos borde; comitea el corpus de `testdata/fuzz`.",
        "Perfila con pprof antes de optimizar y considera PGO con `default.pgo`.",
      ],
    },
    {
      slug: "go-seguridad-y-produccion",
      title: "Seguridad y buenas prácticas de producción en Go",
      summary:
        "govulncheck, SQL seguro, html/template, crypto/rand, os.Root contra path traversal, binarios mínimos, GOMEMLIMIT, observabilidad y despliegue.",
      skillId: "go",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Go tiene fama de seguro por defecto: memoria gestionada, comprobación de límites en slices, sin aritmética de punteros y una biblioteca criptográfica mantenida por expertos. Pero la mayoría de las vulnerabilidades reales no vienen del lenguaje sino de cómo se usa: SQL concatenado, timeouts ausentes, secretos en logs, dependencias desactualizadas. Esta lección reúne las prácticas que esperan los equipos que operan Go en producción.",
        },
        { type: "h2", text: "Dependencias y vulnerabilidades conocidas" },
        {
          type: "p",
          text: "`govulncheck` consulta la base de datos oficial de vulnerabilidades de Go y, a diferencia de otros escáneres, analiza el grafo de llamadas: solo te alerta si tu código **realmente llama** a la función vulnerable. Intégralo en CI junto con la actualización periódica de dependencias y del propio toolchain, porque muchas correcciones de seguridad llegan en versiones menores de Go (`go1.24.x`).",
        },
        {
          type: "code",
          lang: "bash",
          code: `go install golang.org/x/vuln/cmd/govulncheck@latest
govulncheck ./...

# o, en Go 1.24, registrándolo como herramienta del módulo
go get -tool golang.org/x/vuln/cmd/govulncheck
go tool govulncheck ./...`,
        },
        { type: "h2", text: "Entradas no confiables" },
        {
          type: "code",
          lang: "go",
          code: `// SQL: siempre con placeholders, nunca concatenando
row := db.QueryRowContext(ctx,
	"SELECT id, email FROM usuarios WHERE email = $1", email)

// HTML: html/template escapa según el contexto (texto, atributo, JS, URL)
tpl := template.Must(template.New("saludo").Parse("<p>Hola, {{.Nombre}}</p>"))
tpl.Execute(w, datos) // un <script> en Nombre se renderiza como texto

// comandos: sin shell, argumentos separados
cmd := exec.CommandContext(ctx, "convert", entrada, "-resize", "200x200", salida)

// archivos: os.Root (Go 1.24) impide escapar del directorio con ../ o symlinks
raiz, err := os.OpenRoot("/srv/subidas")
if err != nil {
	return err
}
defer raiz.Close()
f, err := raiz.Open(nombreDelUsuario) // "../../etc/passwd" falla
_ = f`,
        },
        {
          type: "list",
          items: [
            "`text/template` **no** escapa: nunca lo uses para generar HTML.",
            "`exec.Command(\"sh\", \"-c\", entrada)` reintroduce la inyección de comandos que `exec.Command` evita por diseño.",
            "Limita tamaños: `http.MaxBytesReader` para cuerpos, `io.LimitReader` para lecturas, y valida longitudes antes de reservar memoria con `make`.",
            "Al deserializar JSON en `any`, los números se vuelven `float64` y pierden precisión: usa structs tipados o `dec.UseNumber()`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Para tokens, contraseñas temporales o IDs de sesión usa `crypto/rand`, nunca `math/rand`. Go 1.24 agregó `rand.Text()` en `crypto/rand`, que devuelve un string aleatorio seguro listo para usar como token. Para comparar secretos, `subtle.ConstantTimeCompare` evita ataques de tiempo.",
        },
        { type: "h2", text: "Criptografía y TLS" },
        {
          type: "p",
          text: "Usa las bibliotecas estándar y las de `golang.org/x/crypto` (por ejemplo `bcrypt` o `argon2` para contraseñas); no inventes esquemas propios. El `crypto/tls` de Go usa por defecto TLS 1.2 como mínimo y suites de cifrado modernas, y Go 1.24 habilita por defecto el intercambio de claves híbrido post-cuántico `X25519MLKEM768`. Go 1.24 también incluye un módulo criptográfico validable bajo FIPS 140-3, activable con `GOFIPS140`, relevante si trabajas con clientes gubernamentales o regulados.",
        },
        { type: "h2", text: "Binarios e imágenes mínimas" },
        {
          type: "code",
          lang: "dockerfile",
          code: `FROM golang:1.24 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/api ./cmd/api

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/api /api
USER nonroot:nonroot
ENTRYPOINT ["/api"]`,
          caption: "Imagen final de pocos MB, sin shell ni gestor de paquetes, como usuario no root.",
        },
        { type: "h2", text: "El runtime en contenedores" },
        {
          type: "p",
          text: "El recolector de basura de Go se ajusta con dos perillas. `GOGC` (por defecto 100) controla cuánto puede crecer el heap entre ciclos. `GOMEMLIMIT` (Go 1.19+) fija un límite blando de memoria: el GC trabaja más cuando te acercas a él. En un contenedor con 512 MiB, un `GOMEMLIMIT=450MiB` reduce mucho el riesgo de que el kernel lo mate por OOM. Además, hasta Go 1.24 `GOMAXPROCS` toma la cantidad de CPUs del nodo y **no** el límite de CPU del contenedor, lo que puede provocar throttling; fíjalo explícitamente según tu límite (desde Go 1.25 el runtime lo detecta del cgroup).",
        },
        { type: "h2", text: "Observabilidad y operación" },
        {
          type: "list",
          items: [
            "Logs estructurados con `log/slog` en JSON, con IDs de petición; nunca registres contraseñas, tokens ni datos personales completos.",
            "Endpoints `/healthz` (el proceso vive) y `/readyz` (puede recibir tráfico) para el orquestador.",
            "Métricas (latencia por ruta, errores, goroutines activas, memoria) con Prometheus u OpenTelemetry.",
            "Apagado elegante con `signal.NotifyContext` y `http.Server.Shutdown`.",
            "Recupera panics en los límites de goroutines de fondo y regístralos: un panic no recuperado en cualquier goroutine termina todo el proceso.",
            "Versión del binario: `debug.ReadBuildInfo()` expone el commit y las dependencias embebidas en el ejecutable.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ejecuta en CI, además de los tests, `go vet ./...`, `staticcheck ./...` y `govulncheck ./...`. Son rápidos y detectan antes de producción buena parte de los errores que esta ruta ha descrito.",
        },
      ],
      keyTakeaways: [
        "`govulncheck` detecta vulnerabilidades que tu código realmente alcanza; actualiza también el toolchain.",
        "Placeholders en SQL, `html/template`, `exec.Command` sin shell y `os.Root` para rutas de usuarios.",
        "Tokens con `crypto/rand` (`rand.Text()` en Go 1.24), nunca con `math/rand`.",
        "Binarios estáticos en imágenes distroless no root; ajusta `GOMEMLIMIT` y `GOMAXPROCS` al contenedor.",
        "Logs estructurados sin secretos, health checks, métricas y apagado elegante.",
      ],
    },
  ],
};

export default track;
