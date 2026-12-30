import type { Lesson } from "../../types";

/** Go: Primeros pasos, Colecciones y texto, y el inicio de Tus propios tipos (lecciones 1–8). Ver docs/curriculum/go.md */
const lessons: Lesson[] = [
  {
    slug: "go-que-es-y-tu-primer-programa",
    title: "Qué es Go y tu primer programa",
    summary: "Qué problema resuelve Go, cómo escribir y ejecutar tu primer programa y por qué compila a un único archivo que corre sin instalar nada.",
    skillId: "go",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve Go, ejecutar un programa con `go run` y compilarlo a un binario con `go build`.",
    blocks: [
      {
        type: "p",
        text: "Imagina que escribiste un pequeño programa que lee los pedidos del día y calcula cuánto facturó cada sucursal. Funciona en tu computadora. Ahora quieres que lo use un compañero, y empiezan las preguntas: ¿qué tiene que instalar?, ¿qué versión?, ¿y las librerías?",
      },
      {
        type: "p",
        text: "Go se diseñó en Google para evitar ese dolor en equipos grandes. Tu código se traduce a un solo archivo ejecutable que ya trae todo lo que necesita. Se lo pasas a tu compañero y lo ejecuta, sin instalar Go ni nada más.",
      },
      {
        type: "term",
        term: "Compilador",
        definition: "un programa que traduce todo tu código, de una vez y antes de ejecutarlo, al idioma que entiende directamente la computadora.",
      },
      {
        type: "term",
        term: "Binario (ejecutable)",
        definition: "el archivo que produce el compilador. Se ejecuta con doble clic o desde la terminal, como cualquier programa instalado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un libro escrito en otro idioma. Puedes leerlo con un intérprete al lado que te traduce frase por frase (así funcionan Python o JavaScript), o puedes encargar la traducción completa e imprimirla. Go hace lo segundo: quien lee el libro traducido ya no necesita al traductor. La comparación se rompe en un punto: el binario sirve para un sistema concreto (Linux, Windows, macOS), igual que una traducción sirve para un idioma.",
      },
      { type: "h2", text: "Tu primer programa" },
      {
        type: "p",
        text: "Instala Go desde su sitio oficial, `go.dev`, y comprueba en la terminal que quedó listo con `go version`. Crea una carpeta `saludo`, entra en ella y ejecuta `go mod init saludo` (en la próxima lección verás qué hace). Después crea un archivo `main.go` con este contenido:",
      },
      {
        type: "code",
        lang: "go",
        code: `package main // este archivo es un programa que se puede ejecutar

import "fmt" // paquete de la biblioteca estándar para imprimir texto

func main() { // aquí empieza la ejecución
	nombre := "Lucía"
	fmt.Println("Hola,", nombre)
}`,
        caption: "Ejecútalo con go run main.go: imprime «Hola, Lucía».",
      },
      {
        type: "list",
        items: [
          "`package main` indica que esto es un programa y no una librería.",
          "`import \"fmt\"` trae el paquete que sabe imprimir en la terminal.",
          "`func main()` es la puerta de entrada: Go ejecuta lo que esté dentro.",
          "`nombre := \"Lucía\"` crea una variable; la verás en detalle dos lecciones más adelante.",
        ],
      },
      {
        type: "diagram",
        caption: "go build traduce tu código una vez; el binario resultante se ejecuta sin necesitar Go instalado.",
        layout: "flow",
        nodes: [
          { label: "main.go", sub: "tu código" },
          { label: "go build", sub: "compila", highlight: true },
          { label: "saludo", sub: "binario de un solo archivo" },
          { label: "Se ejecuta", sub: "en otra máquina igual" },
        ],
      },
      {
        type: "check",
        question: "Compilas tu programa con `go build` en Linux y le pasas el binario a una compañera que también usa Linux, pero nunca instaló Go. ¿Qué pasa cuando lo ejecuta?",
        options: [
          "No funciona: primero tiene que instalar Go.",
          "Funciona: el binario ya trae todo lo que necesita.",
          "Funciona solo si también le pasas el archivo `main.go`.",
        ],
        answer: 1,
        explanation: "Esa es una de las grandes ventajas de Go: el binario es autosuficiente. Go solo hace falta para compilar, no para ejecutar. Si ella usara Windows, tendrías que compilar una versión para Windows.",
      },
      { type: "h2", text: "Los comandos que vas a usar todos los días" },
      {
        type: "p",
        text: "Todo en Go pasa por un único comando, `go`, que trae de fábrica herramientas que en otros lenguajes se instalan por separado:",
      },
      {
        type: "list",
        items: [
          "`go run .` compila y ejecuta al instante: ideal mientras pruebas.",
          "`go build` genera el binario para entregar o desplegar.",
          "`go fmt ./...` da formato a tu código con el único estilo oficial.",
          "`go vet ./...` busca errores probables que igual compilan.",
          "`go test ./...` ejecuta los tests (los verás al final de la ruta).",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "En Go no se discute de estilo: todos los equipos usan el mismo formato. Configura tu editor para que aplique `gofmt` al guardar y olvídate de las tabulaciones y las llaves.",
      },
      {
        type: "try",
        prompt: "Cambia el programa para que imprima tu nombre y tu ciudad en dos líneas distintas. Ejecútalo con `go run main.go` y después compílalo con `go build`. ¿Qué archivo nuevo aparece en la carpeta?",
        answer: "Basta con dos llamadas: `fmt.Println(\"Hola,\", nombre)` y `fmt.Println(\"Vivo en Rosario\")`. Tras `go build` aparece un archivo ejecutable llamado `saludo`, como el módulo (en Windows, `saludo.exe`). Puedes ejecutarlo directamente con `./saludo`.",
      },
      { type: "h2", text: "Un lenguaje estricto a propósito" },
      {
        type: "p",
        text: "Go es pequeño y exigente. Si declaras una variable y no la usas, o importas un paquete que no usas, el programa **no compila**. Al principio molesta; con el tiempo agradeces que el código muerto no sobreviva en un proyecto de diez personas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: abrir la llave en la línea siguiente (`func main()` y abajo `{`). En Go la llave va en la misma línea; si no, el compilador falla con un mensaje sobre un punto y coma inesperado.",
      },
      {
        type: "check",
        question: "Agregas `import \"os\"` a tu programa para usarlo más tarde, pero todavía no lo usas. ¿Qué pasa al ejecutar `go run`?",
        options: [
          "Se ejecuta normalmente y muestra un aviso.",
          "No compila: un import sin usar es un error en Go.",
          "Se ejecuta, pero más lento por cargar el paquete.",
        ],
        answer: 1,
        explanation: "En Go los imports y las variables locales sin usar son errores de compilación, no avisos. Bórralo hasta que lo necesites (muchos editores lo hacen solos).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Herramientas como Docker y Kubernetes están escritas en Go, igual que muchos backends de apps de pagos y delivery. Antes de escribir algo así, necesitas organizar tu código. En la próxima lección vas a crear un módulo, sumar una librería externa y repartir el programa en paquetes.",
      },
    ],
    keyTakeaways: [
      "Go compila tu código a un binario que se ejecuta sin instalar Go ni dependencias.",
      "Todo programa empieza en `func main()` dentro de `package main`.",
      "`go run` sirve para probar; `go build` genera el binario para entregar.",
      "Imports y variables sin usar son errores de compilación, no avisos.",
    ],
  },
  {
    slug: "go-modulos-y-paquetes",
    title: "Módulos y paquetes",
    summary: "Crea un módulo con go.mod, suma una dependencia con go get, entiende go.sum y reparte el código en paquetes, decidiendo qué se exporta.",
    skillId: "go",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear un módulo, agregar una dependencia, repartir el código en paquetes y decidir qué se exporta.",
    blocks: [
      {
        type: "p",
        text: "Tu programa de facturación creció: ya tiene 600 líneas en un solo archivo y quieres usar una librería para generar identificadores únicos. Además, todo el equipo tiene que compilar con exactamente las mismas versiones de esa librería, o los errores van a aparecer «solo en la compu de Martín».",
      },
      {
        type: "term",
        term: "Paquete",
        definition: "una carpeta con archivos `.go` que comparten el mismo nombre en su línea `package`. Es la unidad con la que se organiza y se reutiliza el código.",
      },
      {
        type: "term",
        term: "Módulo",
        definition: "un proyecto completo: un conjunto de paquetes con un nombre propio y una lista de las librerías externas que usa, con sus versiones exactas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un libro. El módulo es el libro entero, con su código ISBN que lo identifica; los paquetes son sus capítulos, cada uno sobre un tema. La bibliografía del final, con la edición exacta de cada obra citada, es el archivo `go.mod`.",
      },
      { type: "h2", text: "Crear un módulo y sumar una dependencia" },
      {
        type: "code",
        lang: "bash",
        code: `mkdir tienda && cd tienda
go mod init github.com/tu-usuario/tienda   # crea go.mod

go get github.com/google/uuid@v1.6.0        # agrega una dependencia
go mod tidy                                  # ordena go.mod según tus imports`,
      },
      {
        type: "p",
        text: "El nombre del módulo suele ser la dirección de su repositorio. `go get` descarga la librería y la anota en `go.mod`. `go mod tidy` revisa los `import` de tu código: agrega lo que falta y quita lo que ya no usas. Córrelo antes de cada commit.",
      },
      {
        type: "code",
        lang: "text",
        code: `module github.com/tu-usuario/tienda

go 1.26.0

require github.com/google/uuid v1.6.0`,
        caption: "Un go.mod mínimo: nombre del módulo, versión de Go y dependencias.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "código escrito por otras personas que tu proyecto usa, por ejemplo una librería para generar identificadores o conectarse a una base de datos.",
      },
      {
        type: "p",
        text: "Junto a `go.mod` aparece `go.sum`, con una huella digital de cada versión descargada. Si alguien altera una librería ya publicada, la huella no coincide y la compilación falla. Por eso los dos archivos van siempre al repositorio.",
      },
      {
        type: "check",
        question: "Un compañero propone agregar `go.sum` al `.gitignore` porque «se genera solo». ¿Qué le respondes?",
        options: [
          "Tiene razón: es un archivo temporal, como una caché, y Go lo vuelve a armar en cada build.",
          "No conviene: `go.sum` asegura que todos usen exactamente el mismo código de cada dependencia.",
          "Da igual, porque `go.mod` ya guarda los mismos datos y `go.sum` solo los repite en otro formato.",
        ],
        answer: 1,
        explanation: "`go.mod` dice qué versión usar; `go.sum` comprueba que el código descargado sea idéntico al original. Sin él, nadie detectaría una dependencia manipulada.",
      },
      { type: "h2", text: "Paquetes: mayúscula significa público" },
      {
        type: "p",
        text: "Dentro del módulo, cada carpeta es un paquete. Go decide qué se puede usar desde afuera con una regla simple: si un nombre empieza con **mayúscula**, se exporta; si empieza con minúscula, es privado del paquete. No hay palabras como `public` o `private`.",
      },
      {
        type: "code",
        lang: "go",
        code: `// archivo: precios/precios.go
package precios

// ConIVA se exporta: empieza con mayúscula.
func ConIVA(centavos int64) int64 {
	return redondear(centavos * 121 / 100)
}

// redondear es privada: solo se usa dentro de "precios".
func redondear(c int64) int64 { return (c + 50) / 100 * 100 }

// archivo: main.go
// import "github.com/tu-usuario/tienda/precios"
// total := precios.ConIVA(10000)`,
      },
      {
        type: "check",
        question: "En el paquete `pedidos` hay una función `calcularTotal`. Desde `main` escribes `pedidos.calcularTotal(p)`. ¿Qué pasa?",
        options: [
          "Funciona, porque está en el mismo módulo que `main`.",
          "No compila: empieza con minúscula, así que no se exporta.",
          "Funciona, pero Go muestra un aviso al compilar.",
        ],
        answer: 1,
        explanation: "La regla de la mayúscula vale entre paquetes, aunque estén en el mismo módulo. Si `main` necesita usarla, renómbrala a `CalcularTotal`.",
      },
      { type: "h2", text: "Cómo se ordena un proyecto real" },
      {
        type: "diagram",
        caption: "cmd/ tiene un main por cada programa; internal/ guarda paquetes que ningún otro módulo puede importar.",
        layout: "nested",
        root: {
          label: "Módulo tienda",
          sub: "go.mod y go.sum",
          children: [
            { label: "cmd/api", sub: "main.go del servicio" },
            {
              label: "internal",
              sub: "solo para este módulo",
              highlight: true,
              children: [{ label: "pedidos" }, { label: "precios" }],
            },
          ],
        },
      },
      {
        type: "p",
        text: "Lo que pongas bajo una carpeta `internal/` solo puede importarse desde dentro de tu módulo: el compilador lo impone. Úsalo por defecto, así puedes reorganizar tu código sin romper a nadie que dependa de él.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Evita paquetes con nombres genéricos como `utils`, `common` o `helpers`: terminan siendo un cajón de sastre. El nombre del paquete se lee en cada uso, así que `precios.ConIVA` dice mucho más que `utils.CalcularPrecioConIVA`.",
      },
      {
        type: "try",
        prompt: "Tu tienda va a tener una API web y un programa aparte que importa productos desde un CSV. ¿Cómo repartirías las carpetas?",
        answer: "Una opción razonable: `cmd/api/main.go` y `cmd/importar/main.go`, cada uno con su `package main`, y la lógica compartida en `internal/productos` e `internal/precios`. Así los dos programas reutilizan el mismo código y nadie fuera del módulo depende de él.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un proyecto ordenado. Ahora toca lo que va dentro de cada archivo: cómo guarda datos Go, qué tipos existen y por qué en Go ninguna variable empieza «vacía de verdad».",
      },
    ],
    keyTakeaways: [
      "Un módulo es tu proyecto; `go.mod` guarda su nombre y las versiones de sus dependencias.",
      "`go.sum` verifica que cada dependencia sea idéntica a la original: va siempre al repositorio.",
      "Los nombres que empiezan con mayúscula se exportan; los demás son privados del paquete.",
      "`cmd/` aloja los programas y `internal/` el código que solo tu módulo puede importar.",
    ],
  },
  {
    slug: "go-variables-tipos-y-valor-cero",
    title: "Variables, tipos y el valor cero",
    summary: "Declara variables y constantes, entiende por qué Go nunca deja una variable sin valor y convierte entre tipos de forma explícita.",
    skillId: "go",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "declarar variables y constantes, convertir entre tipos de forma explícita y predecir el valor cero de cada tipo.",
    blocks: [
      {
        type: "p",
        text: "En algunos lenguajes, si sumas un precio a una variable que olvidaste inicializar, obtienes un valor raro como `undefined` o `NaN`, y el error aparece recién cuando un cliente ve un total imposible. Go cierra esa puerta con dos reglas: cada variable tiene un tipo fijo y siempre empieza con un valor conocido.",
      },
      {
        type: "term",
        term: "Tipo",
        definition: "la clase de dato que guarda una variable: un número entero, un número con decimales, un texto, un verdadero/falso… En Go se decide al compilar y no cambia.",
      },
      {
        type: "term",
        term: "Valor cero",
        definition: "el valor con el que nace toda variable que no inicializaste: `0` para números, texto vacío para strings, `false` para booleanos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario impreso que ya trae cada casilla con un valor por defecto: «0» en la cantidad, la línea del nombre en blanco, «No» marcado en la casilla de factura. Nunca hay una casilla con basura; si no escribes nada, queda el valor por defecto.",
      },
      { type: "h2", text: "Dos formas de declarar" },
      {
        type: "code",
        lang: "go",
        code: `var total float64   // tipo explícito, empieza en 0
var cliente string  // empieza en "" (texto vacío)
var pagado bool     // empieza en false

nombre := "Lucía"   // := declara e infiere el tipo (string)
unidades := 3       // int
precio := 2.5       // float64

total = float64(unidades) * precio // = asigna a una variable que ya existe`,
      },
      {
        type: "p",
        text: "`var` sirve en cualquier lugar y deja claro el tipo. `:=` es la forma corta: declara la variable y deduce su tipo del valor; solo se puede usar dentro de funciones. Para cambiar el valor de una variable que ya existe se usa `=` a secas.",
      },
      {
        type: "compare",
        caption: "Los tipos básicos de Go y su valor cero",
        columns: ["Ejemplo", "Valor cero"],
        rows: [
          { label: "int (enteros)", values: ["`edad := 30`", "`0`"] },
          { label: "float64 (decimales)", values: ["`peso := 1.75`", "`0`"] },
          { label: "string (texto)", values: ["`ciudad := \"Lima\"`", "`\"\"` (vacío)"] },
          { label: "bool", values: ["`activo := true`", "`false`"] },
        ],
      },
      {
        type: "check",
        question: "Declaras `var reintentos int` y, sin asignarle nada, haces `reintentos = reintentos + 1`. ¿Cuánto vale ahora?",
        options: [
          "Da error: la variable no tenía valor.",
          "Vale 1, porque empezó en su valor cero, 0.",
          "Vale un número aleatorio que había en la memoria.",
        ],
        answer: 1,
        explanation: "En Go no existe la memoria sin inicializar: un `int` declarado vale 0. Por eso muchos tipos de Go funcionan bien sin inicializarlos a mano.",
      },
      { type: "h2", text: "Conversiones siempre explícitas" },
      {
        type: "p",
        text: "Go nunca convierte tipos por su cuenta. Si multiplicas un `int` por un `float64`, el programa no compila hasta que digas qué quieres: `float64(unidades) * precio`. Parece burocrático, pero evita que se pierdan decimales sin que nadie lo note.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: dividir enteros y esperar decimales. `7 / 2` da `3`, porque los dos son `int`. Si necesitas `3.5`, convierte antes: `float64(7) / 2`. Y para dinero no uses `float64`: guarda centavos en un entero.",
      },
      {
        type: "p",
        text: "Para convertir texto en número, por ejemplo lo que escribió alguien en un formulario, se usa el paquete `strconv`: `n, err := strconv.Atoi(\"42\")`. Devuelve dos cosas: el número y un posible error, porque el texto podría ser «hola». Esa forma de devolver errores es central en Go y tiene su propia lección.",
      },
      { type: "h2", text: "Constantes y enumeraciones con iota" },
      {
        type: "term",
        term: "Constante",
        definition: "un valor con nombre que se fija al compilar y no puede cambiar nunca, como la cantidad máxima de reintentos.",
      },
      {
        type: "code",
        lang: "go",
        code: `const MaxReintentos = 3

type Estado int // un tipo propio basado en int

const (
	Pendiente Estado = iota // 0
	Pagado                  // 1
	Enviado                 // 2
)

var e Estado = Pagado // e solo acepta valores de tipo Estado`,
      },
      {
        type: "p",
        text: "`iota` numera constantes seguidas automáticamente: 0, 1, 2… Combinado con un tipo propio como `Estado`, te da una lista cerrada de opciones con nombre, lo que en otros lenguajes se llama «enum». Ojo: el valor cero de `Estado` es `Pendiente`, así que elige bien cuál va primero.",
      },
      {
        type: "check",
        question: "Escribes `unidades := 3`, `precio := 2.5` y luego `total := unidades * precio`. ¿Qué pasa?",
        options: [
          "`total` vale 7.5, porque Go convierte `unidades` a decimal solo.",
          "`total` vale 7, porque se descartan los decimales del resultado.",
          "No compila: no puedes multiplicar un `int` por un `float64` sin convertir.",
        ],
        answer: 2,
        explanation: "`unidades` es `int` y `precio` es `float64`. Go exige que conviertas: `float64(unidades) * precio`. El error aparece al compilar, no frente al cliente.",
      },
      {
        type: "try",
        prompt: "Declara una variable para el nombre de un producto, otra para su stock y otra que diga si está en oferta, sin darles valor. ¿Qué imprimiría `fmt.Println(nombre, stock, oferta)`?",
        answer: "Con `var nombre string`, `var stock int` y `var oferta bool`, imprime una línea con texto vacío, `0` y `false`: algo como « 0 false». Son los valores cero de cada tipo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con variables y tipos puedes guardar datos. Ahora falta que el programa tome decisiones y repita trabajo: en la próxima lección vas a ver `if`, `switch`, el único bucle de Go y funciones que devuelven más de un valor.",
      },
    ],
    keyTakeaways: [
      "Cada variable tiene un tipo fijo, decidido al compilar.",
      "Toda variable nace con su valor cero: `0`, `\"\"`, `false` o `nil`.",
      "`:=` declara e infiere dentro de funciones; `=` asigna a una variable existente.",
      "Go no convierte tipos solo: escribe `float64(x)` y usa enteros (centavos) para dinero.",
    ],
  },
  {
    slug: "go-decisiones-bucles-y-funciones",
    title: "Decisiones, bucles y funciones",
    summary: "Toma decisiones con if y switch, repite con for (el único bucle de Go) y escribe funciones que devuelven un resultado y un error.",
    skillId: "go",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "escribir funciones que devuelven varios valores y controlar el flujo con `if`, `switch` y el único bucle de Go, `for`.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online cobra el envío según la zona: local, nacional o internacional. Tienes que calcularlo para cada uno de los 500 pedidos del día y, si alguien escribió una zona que no existe, avisarlo en lugar de cobrar cualquier cosa.",
      },
      {
        type: "term",
        term: "Función",
        definition: "un bloque de código con nombre que recibe datos (parámetros), hace un trabajo y devuelve un resultado. La escribes una vez y la usas muchas.",
      },
      { type: "h2", text: "Decidir con if y switch" },
      {
        type: "code",
        lang: "go",
        code: `if peso > 30 {
	fmt.Println("envío especial")
} else if peso > 10 {
	fmt.Println("envío pesado")
}

switch zona {
case "local":
	costo = 300
case "nacional", "regional": // varios valores en un mismo caso
	costo = 900
default:
	costo = -1 // zona desconocida
}`,
      },
      {
        type: "p",
        text: "En Go la condición del `if` va sin paréntesis y las llaves son obligatorias, aunque haya una sola línea. En el `switch` cada caso termina solo: no hace falta escribir `break` como en otros lenguajes, y un caso puede aceptar varios valores separados por coma.",
      },
      { type: "h2", text: "Un solo bucle: for" },
      {
        type: "code",
        lang: "go",
        code: `for i := 0; i < 3; i++ { // clásico: inicio; condición; paso
	fmt.Println("intento", i)
}

for saldo > 0 { // solo condición: funciona como un "while"
	saldo -= cuota
}

for i := range 5 { // recorre 0, 1, 2, 3, 4
	fmt.Println(i)
}

for _, p := range pedidos { // recorre una lista; _ descarta el índice
	fmt.Println(p)
}`,
      },
      {
        type: "check",
        question: "Vienes de otro lenguaje y buscas el `while` de Go para repetir «mientras queden productos en la cola». ¿Qué escribes?",
        options: [
          "`while cola.Len() > 0 { ... }`",
          "`for cola.Len() > 0 { ... }`",
          "`loop cola.Len() > 0 { ... }`",
        ],
        answer: 1,
        explanation: "Go no tiene `while`: `for` con solo una condición cumple ese papel. Un único bucle con tres formas hace que todo el código de Go se lea igual.",
      },
      { type: "h2", text: "Funciones que devuelven resultado y error" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un repartidor que te entrega el pedido junto con una nota: «faltó la bebida». No te tira una alarma: te da lo que pudo y te avisa del problema, para que tú decidas qué hacer. Las funciones de Go trabajan igual: devuelven el resultado y, al lado, un error.",
      },
      {
        type: "code",
        lang: "go",
        code: `func costoEnvio(zona string, peso int) (int, error) {
	switch zona {
	case "local":
		return 300 + peso*10, nil // nil: no hubo error
	case "nacional":
		return 900 + peso*25, nil
	}
	return 0, fmt.Errorf("zona desconocida: %q", zona)
}

costo, err := costoEnvio("luna", 2)
if err != nil {
	fmt.Println("no se pudo calcular:", err)
}`,
      },
      {
        type: "p",
        text: "La lista `(int, error)` después de los parámetros es lo que devuelve la función. Por convención el error va último, y `nil` significa «no hubo error». Quien llama revisa `if err != nil` antes de usar el resultado. Lo vas a ver en casi cada función de Go.",
      },
      {
        type: "check",
        question: "Un compañero escribe `costo, _ := costoEnvio(zona, peso)` para «no complicarse». ¿Qué riesgo tiene?",
        options: [
          "Ninguno: si `costoEnvio` devolviera un error, el programa se detendría solo con un mensaje.",
          "Si la zona no existe, usará un costo de 0 sin enterarse del problema.",
          "No compila: el error que devuelve una función nunca se puede descartar con `_`.",
        ],
        answer: 1,
        explanation: "El guion bajo descarta el error a propósito. Compila, pero si la zona es inválida, `costo` vale 0 y el pedido sale con envío gratis. Ignorar errores es una decisión que debería tener una buena razón.",
      },
      { type: "h2", text: "Funciones como valores" },
      {
        type: "term",
        term: "Closure",
        definition: "una función creada dentro de otra que recuerda las variables de su entorno y puede seguir usándolas después.",
      },
      {
        type: "code",
        lang: "go",
        code: `func contador() func() int {
	n := 0
	return func() int { n++; return n } // recuerda n entre llamadas
}

siguiente := contador()
fmt.Println(siguiente(), siguiente()) // 1 2`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `:=` dentro de un bloque cuando querías asignar. `if ok { total := 10 }` crea una variable **nueva** llamada `total` que desaparece al cerrar la llave; la de afuera no cambia. Si la variable ya existe, usa `=`.",
      },
      {
        type: "try",
        prompt: "Escribe la firma (solo la primera línea) de una función que recibe el precio de un producto y un cupón de descuento, y devuelve el precio final o un error si el cupón venció.",
        answer: "Por ejemplo: `func aplicarCupon(precio int64, cupon string) (int64, error)`. Recibe dos parámetros con su tipo y devuelve dos valores: el precio final y un error, que va último y es `nil` cuando todo salió bien.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes escribir programas con lógica. El próximo paso es trabajar con texto de verdad: nombres con eñes, acentos y emojis, donde Go tiene una sorpresa que conviene conocer antes de que te muerda.",
      },
    ],
    keyTakeaways: [
      "`if` y `switch` no llevan paréntesis; en `switch` cada caso termina solo.",
      "`for` es el único bucle: clásico, con condición (como un `while`) o con `range`.",
      "Las funciones de Go suelen devolver `(resultado, error)`; revisa siempre `if err != nil`.",
      "Las funciones son valores: puedes guardarlas, pasarlas y crear closures.",
    ],
  },
  {
    slug: "go-strings-bytes-y-runas",
    title: "Strings, bytes y runas",
    summary: "Por qué len(\"año\") da 4, cómo recorrer y cortar texto con acentos y emojis sin romperlo y cómo construir strings largos de forma eficiente.",
    skillId: "go",
    level: "principiante",
    minutes: 7,
    module: "Colecciones y texto",
    objective: "recorrer texto con acentos y emojis sin romperlo y construir strings largos de forma eficiente.",
    blocks: [
      {
        type: "p",
        text: "Tu app muestra las tres primeras letras del apellido en el avatar de cada usuario. Con «García» funciona. Con «Muñoz» aparece «Mu» seguido de un símbolo raro con un signo de pregunta. No es un error de la fuente: es cómo guarda Go el texto.",
      },
      {
        type: "term",
        term: "Byte",
        definition: "la unidad mínima de memoria: un número entre 0 y 255. Una letra sin acento ocupa uno; otros caracteres ocupan varios.",
      },
      {
        type: "term",
        term: "UTF-8",
        definition: "la forma más común de guardar texto como bytes. Las letras básicas usan 1 byte; la ñ y las vocales con tilde, 2; muchos emojis, 4.",
      },
      {
        type: "term",
        term: "Runa (rune)",
        definition: "el tipo de Go para un carácter Unicode completo, sin importar cuántos bytes ocupe: una ñ, un 日 o un 👋.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina un tren donde cada pasajero es un carácter. Los pasajeros comunes viajan en un vagón; la «ñ» necesita dos vagones y un emoji, cuatro. Un `string` de Go es la fila de vagones (bytes). Si cortas el tren entre dos vagones del mismo pasajero, lo partes a la mitad.",
      },
      { type: "h2", text: "len cuenta bytes, no letras" },
      {
        type: "code",
        lang: "go",
        code: `s := "año"
fmt.Println(len(s))                    // 4: la ñ ocupa 2 bytes
fmt.Println(utf8.RuneCountInString(s)) // 3: tres caracteres

for i, r := range s { // range decodifica UTF-8 por ti
	fmt.Printf("%d:%c ", i, r) // 0:a 1:ñ 3:o  ← i es la posición en bytes
}

fmt.Println(s[:2]) // "a" + medio carácter: texto roto`,
      },
      {
        type: "p",
        text: "Un `string` en Go es una secuencia de bytes que no se puede modificar. `len` y los índices como `s[1]` trabajan con bytes. En cambio, `range` sobre un string entrega runas completas: por eso la posición salta de 1 a 3 después de la ñ.",
      },
      {
        type: "check",
        question: "¿Cuánto devuelve `len(\"¡Hola!\")`?",
        options: [
          "6, porque `len` cuenta los seis caracteres que se ven.",
          "7, porque el signo «¡» ocupa 2 bytes en UTF-8.",
          "12, porque en Go cada carácter de un string ocupa 2 bytes.",
        ],
        answer: 1,
        explanation: "Las letras básicas y el «!» ocupan 1 byte cada una, pero «¡» no es un carácter básico y ocupa 2. `len` cuenta bytes: 7. Si querías 6, usa `utf8.RuneCountInString`.",
      },
      { type: "h2", text: "Cortar texto sin romperlo" },
      {
        type: "p",
        text: "Cuando necesitas trabajar carácter por carácter, convierte el string a una lista de runas con `[]rune(s)`. Ahí cada posición es un carácter completo, y puedes cortar, invertir o contar sin miedo. Al terminar, vuelves a texto con `string(...)`.",
      },
      {
        type: "code",
        lang: "go",
        code: `func iniciales(apellido string, n int) string {
	r := []rune(apellido) // cada elemento es un carácter completo
	if len(r) > n {
		r = r[:n]
	}
	return string(r)
}

fmt.Println(iniciales("Muñoz", 3)) // "Muñ"`,
      },
      {
        type: "compare",
        caption: "Bytes y runas para el mismo texto, «Muñoz»",
        columns: ["Como bytes (string)", "Como runas ([]rune)"],
        rows: [
          { label: "Longitud", values: ["6", "5"] },
          { label: "Cortar los 3 primeros", values: ["«Mu» + medio carácter", "«Muñ»"] },
          { label: "Cuándo usarlo", values: ["Guardar, enviar, comparar", "Contar, cortar o invertir caracteres"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el texto viene de usuarios (nombres, comentarios, búsquedas), nunca lo cortes con índices de bytes como `s[:10]`. Tarde o temprano llega una tilde o un emoji y guardas texto inválido en la base de datos.",
      },
      { type: "h2", text: "Construir texto largo y el paquete strings" },
      {
        type: "p",
        text: "Como un string no se puede modificar, `s += \"x\"` crea uno nuevo y copia todo el anterior. En un bucle de miles de vueltas eso se vuelve lentísimo. Para ir armando texto por partes, usa `strings.Builder`, que va agregando sin copiar todo cada vez.",
      },
      {
        type: "code",
        lang: "go",
        code: `var b strings.Builder
for i := range 3 {
	fmt.Fprintf(&b, "item-%d;", i)
}
fmt.Println(b.String()) // item-0;item-1;item-2;

strings.ToLower("HOLA")          // "hola"
strings.TrimSpace("  ana  ")     // "ana"
strings.Fields("uno  dos tres")  // ["uno" "dos" "tres"]
strings.Contains("pedido-42", "42") // true`,
      },
      {
        type: "check",
        question: "Tienes que generar un reporte uniendo 100.000 líneas. ¿Qué haces?",
        options: [
          "Un bucle con `reporte += linea`, que es lo más legible y Go lo optimiza.",
          "Un `strings.Builder` al que le vas agregando cada línea.",
          "Convertir todo a `[]rune` y unirlo al final con una sola conversión.",
        ],
        answer: 1,
        explanation: "Con `+=`, cada vuelta copia todo el texto anterior, y el costo crece cada vez más. `strings.Builder` va agregando sin rehacer el trabajo. Las runas no ayudan aquí.",
      },
      {
        type: "try",
        prompt: "¿Qué imprime `for i, r := range \"sí\" { fmt.Println(i, string(r)) }`? Piensa en cuántos bytes ocupa cada carácter.",
        answer: "Imprime `0 s` y `1 í`. La «s» ocupa 1 byte en la posición 0; la «í» empieza en la posición 1 y ocupa 2 bytes. Si hubiera otro carácter después, empezaría en la posición 3.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El texto es solo una de las colecciones de datos. La más usada en Go es el slice, la lista que crece. Parece simple, pero esconde un comportamiento que explica algunos de los bugs más desconcertantes del lenguaje.",
      },
    ],
    keyTakeaways: [
      "Un `string` es una secuencia de bytes en UTF-8 que no se puede modificar.",
      "`len` cuenta bytes; `range` y `[]rune` trabajan con caracteres completos.",
      "Nunca cortes texto de usuarios con índices de bytes: convierte a `[]rune`.",
      "Para armar texto en bucles usa `strings.Builder` en lugar de `+=`.",
    ],
    practice: ["go-invertir-por-runas"],
  },
  {
    slug: "go-slices-len-cap-y-append",
    title: "Slices: len, cap y append",
    summary: "La lista que crece de Go: cómo funciona un slice por dentro, cuándo dos slices comparten datos, por qué se reasigna append y cómo preasignar.",
    skillId: "go",
    level: "principiante",
    minutes: 9,
    module: "Colecciones y texto",
    objective: "usar slices con `append`, predecir cuándo dos slices comparten datos y preasignar memoria con `make`.",
    blocks: [
      {
        type: "p",
        text: "Un carrito de compras puede tener 1 producto o 40. No sabes cuántos de antemano, así que necesitas una lista que crezca. En Go esa lista se llama **slice** y vas a usarla en casi todos tus programas. Usarla es fácil; entender cómo funciona te evita bugs donde los datos cambian «solos».",
      },
      {
        type: "term",
        term: "Arreglo (array)",
        definition: "una fila de elementos del mismo tipo con tamaño fijo, que forma parte de su tipo: `[4]int` siempre tiene 4 enteros. Se usa poco directamente.",
      },
      {
        type: "term",
        term: "Slice",
        definition: "una vista sobre una parte de un arreglo: sabe dónde empieza, cuántos elementos muestra (`len`) y cuántos caben hasta el final del arreglo (`cap`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina una estantería larga (el arreglo) y un marco de cartón que pones delante para mostrar solo algunos estantes (el slice). Dos marcos pueden mostrar estantes de la misma estantería: si cambias un libro, se ve desde los dos. Cuando la estantería se llena, Go consigue otra más grande y muda todo.",
      },
      { type: "h2", text: "Dos slices, los mismos datos" },
      {
        type: "code",
        lang: "go",
        code: `a := []int{1, 2, 3, 4} // len 4, cap 4
b := a[1:3]             // [2 3]: desde la posición 1 hasta antes de la 3

b[0] = 20
fmt.Println(a)          // [1 20 3 4] ← cambiar b cambió a
fmt.Println(len(b), cap(b)) // 2 3`,
      },
      {
        type: "diagram",
        caption: "a y b son dos vistas de la misma estantería: un cambio en b se ve desde a.",
        layout: "nested",
        root: {
          label: "Arreglo en memoria",
          sub: "[1 20 3 4]",
          children: [
            { label: "a", sub: "len 4, cap 4" },
            { label: "b = a[1:3]", sub: "len 2, cap 3", highlight: true },
          ],
        },
      },
      {
        type: "p",
        text: "`a[1:3]` no copia nada: crea otra vista sobre el mismo arreglo. Copiar un slice a otra variable tampoco copia los datos, solo el marco. Esto hace que los slices sean muy rápidos de pasar entre funciones, y también es la fuente de las sorpresas.",
      },
      {
        type: "check",
        question: "Tienes `precios := []int{100, 200, 300}` y haces `oferta := precios[:2]` y después `oferta[1] = 150`. ¿Qué imprime `fmt.Println(precios)`?",
        options: [
          "`[100 200 300]`, porque `oferta` es una copia de los dos primeros valores.",
          "`[100 150 300]`, porque los dos slices comparten el mismo arreglo.",
          "Da error: no se puede modificar un slice recortado con `[:2]`.",
        ],
        answer: 1,
        explanation: "Recortar un slice crea otra vista sobre los mismos datos. Si necesitas una copia independiente, usa `slices.Clone(precios[:2])`.",
      },
      { type: "h2", text: "append: siempre reasigna el resultado" },
      {
        type: "code",
        lang: "go",
        code: `var carrito []string               // nil: len 0, pero ya se puede usar
carrito = append(carrito, "yerba")   // append devuelve el slice nuevo
carrito = append(carrito, "café", "azúcar")

ids := make([]int, 0, 1000) // len 0, cap 1000: espacio reservado
for i := range 1000 {
	ids = append(ids, i) // no necesita mudarse nunca
}`,
      },
      {
        type: "term",
        term: "Capacidad (cap)",
        definition: "cuántos elementos caben en el arreglo de un slice antes de que haga falta conseguir uno más grande y copiar todo.",
      },
      {
        type: "p",
        text: "`append` agrega al final. Si hay capacidad, escribe en el mismo arreglo; si no, Go reserva uno más grande, copia los elementos y devuelve un slice que apunta al arreglo nuevo. Por eso siempre se escribe `s = append(s, x)`. Si sabes cuántos elementos tendrás, `make([]T, 0, n)` reserva el espacio de una vez y evita mudanzas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: una función que hace `append` sobre un slice que recibió y espera que el llamador vea el cambio. `func agregar(s []int) { s = append(s, 9) }` modifica su copia del marco, no la del llamador. Devuelve el slice nuevo: `func agregar(s []int) []int`.",
      },
      {
        type: "check",
        question: "Llamas a `agregar(lista)` con `func agregar(s []int) { s = append(s, 99) }`. Antes, `len(lista)` era 3. ¿Cuánto vale después?",
        options: [
          "4, porque los slices se pasan por referencia y `append` modifica el original.",
          "3, porque la función cambió su propia copia del marco, no la tuya.",
          "No compila: no se puede hacer `append` dentro de una función.",
        ],
        answer: 1,
        explanation: "La función recibe una copia del marco (inicio, len y cap). Su `append` actualiza esa copia. Tu `lista` sigue con len 3. La forma idiomática es devolver el slice y reasignarlo: `lista = agregar(lista)`.",
      },
      { type: "h2", text: "El paquete slices" },
      {
        type: "code",
        lang: "go",
        code: `nums := []int{42, 7, 19}
slices.Sort(nums)                  // [7 19 42]
slices.Contains(nums, 19)          // true
i := slices.Index(nums, 42)        // 2
copia := slices.Clone(nums)        // independiente del original
_, _ = i, copia`,
      },
      {
        type: "p",
        text: "Un último detalle: un slice `nil` y uno vacío (`[]int{}`) se comportan igual con `len`, `range` y `append`. Pero si los conviertes a JSON, el primero sale como `null` y el segundo como `[]`. Si tu API debe devolver siempre una lista, inicializa con `make([]T, 0)`.",
      },
      {
        type: "try",
        prompt: "Vas a leer 10.000 filas de un archivo y guardar cada una en un slice. ¿Cómo lo declararías para que `append` no tenga que mudar los datos una y otra vez?",
        answer: "Con `filas := make([]Fila, 0, 10000)`: arranca vacío (len 0) pero con capacidad para las 10.000 filas. Cada `append` escribe en el espacio ya reservado y no hace falta copiar todo a un arreglo más grande.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los slices son perfectos para recorrer en orden. Pero si necesitas encontrar un cliente por su email entre cien mil, recorrer la lista entera es lento. Para buscar por clave existe el mapa, que es lo que vas a ver ahora.",
      },
    ],
    keyTakeaways: [
      "Un slice es una vista (inicio, `len`, `cap`) sobre un arreglo que puede compartirse.",
      "Recortar o copiar un slice no copia los datos: usa `slices.Clone` si necesitas independencia.",
      "Escribe siempre `s = append(s, x)`; si sabes el tamaño, preasigna con `make([]T, 0, n)`.",
      "Una función que agrega elementos debe devolver el slice nuevo.",
    ],
  },
  {
    slug: "go-mapas",
    title: "Mapas: buscar por clave",
    summary: "Cuenta y busca datos al instante con map, distingue una clave ausente de un valor cero, evita el panic del mapa nil y recórrelo en orden.",
    skillId: "go",
    level: "principiante",
    minutes: 8,
    module: "Colecciones y texto",
    objective: "contar y buscar datos con un mapa, distinguir una clave ausente de un valor cero y recorrerlo en orden.",
    blocks: [
      {
        type: "p",
        text: "Al final del día quieres saber cuántas unidades vendiste de cada producto. Con un slice tendrías que recorrer la lista entera para encontrar cada producto antes de sumarle uno. Con 50.000 ventas, eso es muchísimo trabajo repetido. Lo que necesitas es ir directo al producto por su nombre.",
      },
      {
        type: "term",
        term: "Mapa (map)",
        definition: "una colección de pares clave → valor que encuentra el valor de una clave casi al instante, sin recorrer todo, sin importar cuántos pares tenga.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el guardarropa de un teatro. Entregas tu abrigo y te dan una ficha con un número. Al salir, muestras la ficha y te traen tu abrigo directamente, sin revisar todos los percheros. La ficha es la **clave** y el abrigo, el **valor**.",
      },
      { type: "h2", text: "Crear, leer y borrar" },
      {
        type: "code",
        lang: "go",
        code: `vendidos := map[string]int{"yerba": 10} // clave string, valor int

vendidos["café"] += 3   // si no existía, parte de 0
vendidos["yerba"]++     // 11
delete(vendidos, "té")  // borrar una clave que no está no hace nada

fmt.Println(vendidos["mate"]) // 0: clave ausente → valor cero
fmt.Println(len(vendidos))    // 2`,
      },
      {
        type: "p",
        text: "Leer una clave que no existe no da error: devuelve el valor cero del tipo. Para contar es perfecto, porque `m[k]++` funciona aunque `k` sea nueva. Pero a veces necesitas saber si la clave estaba o no, y para eso Go tiene un truco.",
      },
      {
        type: "term",
        term: "Comma-ok",
        definition: "la forma de leer un mapa con dos variables, `v, ok := m[k]`: `ok` es `true` solo si la clave existe.",
      },
      {
        type: "code",
        lang: "go",
        code: `stock := map[string]int{"yerba": 0}

if n, ok := stock["yerba"]; ok {
	fmt.Println("existe, con", n, "unidades") // existe, con 0 unidades
}
if _, ok := stock["kiwi"]; !ok {
	fmt.Println("no vendemos kiwi")
}`,
      },
      {
        type: "check",
        question: "En tu mapa `stock`, la yerba está con 0 unidades y el kiwi no está. `stock[\"yerba\"]` y `stock[\"kiwi\"]` devuelven 0. ¿Cómo distingues «agotado» de «no lo vendemos»?",
        options: [
          "Comparando con 0: si la lectura da 0, el producto no lo vendemos.",
          "Con `n, ok := stock[\"kiwi\"]`: `ok` es `false` si la clave no existe.",
          "Con `len(stock[\"kiwi\"])`, que da -1 si la clave no está.",
        ],
        answer: 1,
        explanation: "Las dos lecturas dan 0, así que comparar no alcanza. El segundo valor del comma-ok dice si la clave existe. Es el mismo patrón que verás en otras partes de Go.",
      },
      { type: "h2", text: "El orden no está garantizado" },
      {
        type: "p",
        text: "Si recorres un mapa con `range`, el orden de las claves cambia entre ejecuciones, a propósito, para que nadie dependa de él. Si necesitas un reporte ordenado, saca las claves, ordénalas y recorre esa lista.",
      },
      {
        type: "code",
        lang: "go",
        code: `for _, producto := range slices.Sorted(maps.Keys(vendidos)) {
	fmt.Println(producto, vendidos[producto]) // café 3, yerba 11
}`,
        caption: "maps.Keys entrega las claves; slices.Sorted las ordena en un slice nuevo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: declarar `var m map[string]int` y escribir `m[\"a\"] = 1`. Un mapa declarado así vale `nil`: se puede leer, pero escribir provoca un **panic** que detiene el programa. Créalo con `make(map[string]int)` o con un literal `map[string]int{}`.",
      },
      {
        type: "compare",
        caption: "Cuándo usar un slice y cuándo un mapa",
        columns: ["Slice", "Mapa"],
        rows: [
          { label: "Buscar un elemento", values: ["Recorre hasta encontrarlo", "Va directo por la clave"] },
          { label: "Orden", values: ["El de inserción", "Ninguno garantizado"] },
          { label: "Ideal para", values: ["Listas que se recorren en orden", "Contar, agrupar, buscar por id o email"] },
        ],
      },
      { type: "h2", text: "Dos usos que verás seguido" },
      {
        type: "list",
        items: [
          "**Conjunto:** `vistos := map[string]struct{}{}` guarda claves sin valor útil, para saber si algo ya apareció. `struct{}` no ocupa memoria.",
          "**Agrupar:** `porCiudad := map[string][]Cliente{}` junta en una lista todos los clientes de cada ciudad.",
          "**Cuidado con la concurrencia:** un mapa no se puede escribir desde dos tareas a la vez; lo resolverás en la lección de mutex.",
        ],
      },
      {
        type: "check",
        question: "Tienes que imprimir un ranking de ventas por producto, siempre en el mismo orden, para comparar el reporte de hoy con el de ayer. ¿Qué haces?",
        options: [
          "Recorrer el mapa con `range`: el orden de las claves siempre sale igual.",
          "Copiar las claves a un slice, ordenarlo y recorrer ese slice.",
          "Usar un mapa más grande para que no cambie el orden.",
        ],
        answer: 1,
        explanation: "El orden de un mapa no está definido y Go lo varía entre ejecuciones. Ordenar las claves (por nombre, o por cantidad con `slices.SortFunc`) es la única forma de tener un orden estable.",
      },
      {
        type: "try",
        prompt: "Con las palabras `[\"sol\", \"mar\", \"sol\"]`, ¿cómo contarías cuántas veces aparece cada una usando un mapa? Escribe las líneas clave.",
        answer: "`cuenta := map[string]int{}` y luego `for _, p := range palabras { cuenta[p]++ }`. Queda `sol: 2` y `mar: 1`. No hace falta comprobar si la clave existe: la primera vez parte de 0.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con slices y mapas puedes guardar casi cualquier dato suelto. Pero un pedido no es un número ni un texto: tiene cliente, productos, fecha y total. En la próxima lección vas a crear tus propios tipos con structs.",
      },
    ],
    keyTakeaways: [
      "Un mapa encuentra un valor por su clave sin recorrer toda la colección.",
      "Una clave ausente devuelve el valor cero; usa `v, ok := m[k]` para saber si existe.",
      "Escribir en un mapa `nil` provoca panic: créalo con `make` o con un literal.",
      "El orden de un mapa no está garantizado: ordena las claves si necesitas un orden.",
    ],
    practice: ["go-frecuencia-de-palabras"],
  },
  {
    slug: "go-structs-y-metodos",
    title: "Structs y métodos",
    summary: "Modela un pedido con un struct, agrégale métodos, guarda el dinero en centavos y valida los datos con una función constructora.",
    skillId: "go",
    level: "principiante",
    minutes: 8,
    module: "Tus propios tipos",
    objective: "modelar una entidad con un struct, agregarle métodos y validar sus datos con una función constructora.",
    blocks: [
      {
        type: "p",
        text: "Un pedido tiene un id, un cliente, varias líneas de productos y un total. Si lo manejas con cinco variables sueltas, cada función recibe cinco parámetros y basta un descuido para mezclar el id de un pedido con el cliente de otro. Necesitas agrupar esos datos en un solo valor con nombre.",
      },
      {
        type: "term",
        term: "Struct",
        definition: "un tipo que tú defines agrupando varios campos con nombre y tipo, por ejemplo un `Pedido` con `ID`, `Cliente` y `Lineas`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un struct es como el modelo de una ficha de cliente impresa: define qué casillas hay (nombre, teléfono, ciudad) y de qué tipo es cada una. Cada ficha completada es un valor de ese struct. Las casillas que dejas en blanco quedan con su valor cero.",
      },
      { type: "h2", text: "Definir y crear structs" },
      {
        type: "code",
        lang: "go",
        code: `type Linea struct {
	SKU      string
	Cantidad int
	Precio   int64 // en centavos
}

type Pedido struct {
	ID      string
	Cliente string
	Lineas  []Linea
}

p := Pedido{ID: "A-17", Cliente: "Ana"}     // Lineas queda en nil
p.Lineas = append(p.Lineas, Linea{SKU: "yerba-1kg", Cantidad: 2, Precio: 450000})
fmt.Println(p.Cliente, len(p.Lineas))         // Ana 1`,
      },
      {
        type: "p",
        text: "Se crea un valor con un literal que nombra cada campo: `Linea{SKU: ..., Cantidad: ...}`. Los campos que no escribes toman su valor cero. Nombrar los campos es la forma recomendada, porque el código no se rompe si mañana alguien agrega uno nuevo al struct.",
      },
      {
        type: "check",
        question: "Creas `l := Linea{SKU: \"cafe-500g\"}` sin cantidad ni precio. ¿Qué vale `l.Cantidad`?",
        options: [
          "Da error de compilación: faltan campos.",
          "0, el valor cero de `int`.",
          "`nil`, porque no se asignó.",
        ],
        answer: 1,
        explanation: "Los campos omitidos toman su valor cero: 0 para números, texto vacío para strings. Un `int` nunca es `nil`.",
      },
      { type: "h2", text: "Métodos: lo que tu tipo sabe hacer" },
      {
        type: "term",
        term: "Método",
        definition: "una función atada a un tipo. Se escribe con un «receptor» entre `func` y el nombre, y se llama con un punto: `linea.Subtotal()`.",
      },
      {
        type: "code",
        lang: "go",
        code: `func (l Linea) Subtotal() int64 {
	return int64(l.Cantidad) * l.Precio
}

func (p Pedido) Total() int64 {
	var t int64
	for _, l := range p.Lineas {
		t += l.Subtotal()
	}
	return t
}

fmt.Println(p.Total()) // 900000 centavos`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "No guardes dinero en `float64`. Los decimales binarios no representan con exactitud valores como 0,1, y en miles de operaciones aparecen centavos fantasma. Usa enteros con la unidad más pequeña (centavos) y formatea al mostrar.",
      },
      { type: "h2", text: "Constructores y campos privados" },
      {
        type: "p",
        text: "Go no tiene constructores especiales. Si un tipo tiene reglas que siempre deben cumplirse, por ejemplo «todo pedido tiene cliente», escribe una función común que valide y devuelva el valor. Por convención se llama `Nuevo` o `NewPedido`. Y la regla de la mayúscula también vale para los campos: uno en minúscula solo se toca desde su paquete.",
      },
      {
        type: "code",
        lang: "go",
        code: `func NuevoPedido(id, cliente string) (*Pedido, error) {
	if id == "" || cliente == "" {
		return nil, errors.New("pedido: id y cliente son obligatorios")
	}
	return &Pedido{ID: id, Cliente: cliente}, nil
}`,
        caption: "El & devuelve la dirección del pedido, no una copia: lo verás en la próxima lección.",
      },
      {
        type: "compare",
        caption: "Si vienes de un lenguaje con clases",
        columns: ["Clases (Java, C#, Python)", "Go"],
        rows: [
          { label: "Agrupar datos", values: ["Clase", "Struct"] },
          { label: "Comportamiento", values: ["Métodos dentro de la clase", "Métodos con receptor, fuera del struct"] },
          { label: "Constructor", values: ["Especial del lenguaje", "Una función común, `NuevoX`"] },
          { label: "Privacidad", values: ["`private`, `public`", "Minúscula o mayúscula, por paquete"] },
          { label: "Herencia", values: ["Sí", "No: se compone (lo verás más adelante)"] },
        ],
      },
      {
        type: "check",
        question: "El struct `Cuenta` del paquete `banco` tiene un campo `saldo` en minúscula. Desde `main` escribes `c.saldo = 1000000`. ¿Qué pasa?",
        options: [
          "Funciona: los campos siempre son accesibles.",
          "No compila: `saldo` es privado del paquete `banco`.",
          "Compila, pero el valor se ignora en silencio.",
        ],
        answer: 1,
        explanation: "Igual que las funciones, los campos en minúscula no se exportan. Es la forma de obligar a que el saldo cambie solo mediante métodos como `Depositar`, que pueden validar.",
      },
      {
        type: "try",
        prompt: "Diseña un struct `Producto` para una tienda: ¿qué campos tendría y de qué tipo? Agrega un método que diga si hay stock.",
        answer: "Por ejemplo: `type Producto struct { SKU string; Nombre string; Precio int64; Stock int }` y `func (p Producto) HayStock() bool { return p.Stock > 0 }`. El precio va en centavos, en un entero.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Todos los métodos de esta lección solo leen datos. ¿Qué pasa si un método quiere modificar el pedido, por ejemplo agregarle una línea? Ahí aparece un error muy común, y para entenderlo necesitas punteros.",
      },
    ],
    keyTakeaways: [
      "Un struct agrupa campos con nombre en un tipo propio.",
      "Crea valores con literales que nombran los campos; los omitidos quedan en su valor cero.",
      "Los métodos son funciones con receptor: `func (l Linea) Subtotal() int64`.",
      "Valida reglas en una función `NuevoX` y guarda el dinero en enteros (centavos).",
    ],
  },
];

export default lessons;
