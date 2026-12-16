import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "go-frecuencia-de-palabras",
    skillId: "go",
    kind: "io",
    language: "go",
    title: "Las K palabras más frecuentes",
    difficulty: 1,
    minutes: 15,
    prompt: [
      { type: "p", text: "La primera línea trae un entero `K`. El resto de la entrada (una o varias líneas) es texto libre. Una **palabra** es una secuencia máxima de letras o dígitos Unicode (`unicode.IsLetter` o `unicode.IsNumber`); todo lo demás (espacios, signos de puntuación) separa palabras. Compara sin distinguir mayúsculas: convierte con `strings.ToLower`." },
      { type: "p", text: "Imprime las `K` palabras más frecuentes, una por línea, con el formato `palabra cantidad`. Ordena por cantidad descendente y, en caso de empate, por la palabra en orden ascendente (`strings.Compare`). Si hay menos de `K` palabras distintas, imprime todas. Si el texto no tiene ninguna palabra, imprime `(sin palabras)`." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
3
El perro y el gato. El gato duerme.
Salida:
el 3
gato 2
duerme 1` },
      { type: "callout", tone: "tip", text: "Un `map[string]int` cuenta en O(1) por palabra, pero **el orden de iteración de un mapa en Go es aleatorio**: copia las claves a un slice y ordénalas con `slices.SortFunc` y `cmp.Compare`." },
    ],
    hints: [
      "`strings.FieldsFunc(texto, func(r rune) bool { ... })` parte el texto usando tu propio criterio de separador.",
      "Lee la primera línea con `bufio.Reader.ReadString` y el resto con `io.ReadAll`.",
    ],
    starterCode: `package main

import (
	"bufio"
	"fmt"
	"io"
	"os"
	"strings"
)

func main() {
	reader := bufio.NewReader(os.Stdin)
	first, _ := reader.ReadString('\\n')
	rest, _ := io.ReadAll(reader)
	_ = strings.TrimSpace(first)
	_ = rest

	// TODO: separa en palabras, cuenta, ordena e imprime las K primeras
	fmt.Println("(sin palabras)")
}
`,
    solution: `package main

import (
	"bufio"
	"cmp"
	"fmt"
	"io"
	"os"
	"slices"
	"strconv"
	"strings"
	"unicode"
)

func main() {
	reader := bufio.NewReader(os.Stdin)
	first, _ := reader.ReadString('\\n')
	k, err := strconv.Atoi(strings.TrimSpace(first))
	if err != nil || k < 0 {
		k = 0
	}
	rest, _ := io.ReadAll(reader)

	words := strings.FieldsFunc(strings.ToLower(string(rest)), func(r rune) bool {
		return !unicode.IsLetter(r) && !unicode.IsNumber(r)
	})
	if len(words) == 0 {
		fmt.Println("(sin palabras)")
		return
	}

	counts := make(map[string]int, len(words))
	for _, w := range words {
		counts[w]++
	}
	keys := make([]string, 0, len(counts))
	for w := range counts {
		keys = append(keys, w)
	}
	slices.SortFunc(keys, func(a, b string) int {
		if c := cmp.Compare(counts[b], counts[a]); c != 0 {
			return c
		}
		return strings.Compare(a, b)
	})

	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, w := range keys[:min(k, len(keys))] {
		fmt.Fprintln(out, w, counts[w])
	}
}
`,
    tests: [
      { name: "ejemplo del enunciado", input: "3\nEl perro y el gato. El gato duerme.\n", expected: "el 3\ngato 2\nduerme 1\n" },
      { name: "mayúsculas y minúsculas", input: "2\nHola hola HOLA mundo\n", expected: "hola 3\nmundo 1\n" },
    ],
    hiddenTests: [
      { name: "unicode y puntuación en varias líneas", input: "5\nÑandú ñandú, árbol; Árbol ÁRBOL!\nniño\n", expected: "árbol 3\nñandú 2\nniño 1\n" },
      { name: "texto vacío", input: "3\n\n", expected: "(sin palabras)\n" },
      { name: "solo puntuación", input: "4\n... ,,, !!!\n", expected: "(sin palabras)\n" },
      { name: "dígitos cuentan como palabra", input: "10\na1 b2 a1 2024 2024 2024\n", expected: "2024 3\na1 2\nb2 1\n" },
      { name: "empates por orden alfabético", input: "2\nzeta alfa beta\nzeta\n", expected: "zeta 2\nalfa 1\n" },
    ],
  },
  {
    id: "go-invertir-por-runas",
    skillId: "go",
    kind: "io",
    language: "go",
    title: "Invertir texto sin romper el UTF-8",
    difficulty: 1,
    minutes: 10,
    prompt: [
      { type: "p", text: "Lee la entrada línea por línea e imprime cada línea **invertida carácter por carácter** (por runas, no por bytes). Las líneas vacías se imprimen vacías y el orden de las líneas se conserva." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
ñandú
hola 👋 mundo
Salida:
údnañ
odnum 👋 aloh` },
      { type: "callout", tone: "warning", text: "Un `string` en Go es una secuencia de **bytes** en UTF-8. Si inviertes los bytes, la `ñ` (2 bytes) o un emoji (4 bytes) quedan corruptos. Convierte a `[]rune` antes de invertir." },
    ],
    hints: [
      "`bufio.Scanner` con `sc.Scan()` y `sc.Text()` te da cada línea sin el salto final.",
      "Invierte en el mismo slice con dos índices: `r[i], r[j] = r[j], r[i]`.",
    ],
    starterCode: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func reverse(s string) string {
	// TODO: invierte por runas
	return s
}

func main() {
	sc := bufio.NewScanner(os.Stdin)
	for sc.Scan() {
		fmt.Println(reverse(sc.Text()))
	}
}
`,
    solution: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func reverse(s string) string {
	r := []rune(s)
	for i, j := 0, len(r)-1; i < j; i, j = i+1, j-1 {
		r[i], r[j] = r[j], r[i]
	}
	return string(r)
}

func main() {
	sc := bufio.NewScanner(os.Stdin)
	sc.Buffer(make([]byte, 1024*1024), 1024*1024)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for sc.Scan() {
		fmt.Fprintln(out, reverse(sc.Text()))
	}
}
`,
    tests: [
      { name: "ascii", input: "hola\nGo 1.24\n", expected: "aloh\n42.1 oG\n" },
      { name: "eñes y emoji", input: "ñandú\nhola 👋 mundo\n", expected: "údnañ\nodnum 👋 aloh\n" },
    ],
    hiddenTests: [
      { name: "línea vacía en medio", input: "a\n\nbc\n", expected: "a\n\ncb\n" },
      { name: "palíndromo", input: "reconocer\n", expected: "reconocer\n" },
      { name: "acentos, signos y CJK", input: "¿Qué tal, Señor?\n日本語\n", expected: "?roñeS ,lat éuQ¿\n語本日\n" },
    ],
  },
  {
    id: "go-banco-con-errores-centinela",
    skillId: "go",
    kind: "io",
    language: "go",
    title: "Un banco con errores envueltos y errors.Is",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "Simula un banco en memoria. Cada línea de la entrada es un comando (las líneas vacías se ignoran):" },
      { type: "list", items: [
        "`ABRIR <cuenta>` crea una cuenta con saldo 0.",
        "`DEPOSITAR <cuenta> <monto>` suma el monto.",
        "`RETIRAR <cuenta> <monto>` resta el monto si alcanza el saldo.",
        "`TRANSFERIR <origen> <destino> <monto>` mueve dinero entre cuentas.",
      ] },
      { type: "p", text: "Los montos son enteros de 64 bits y deben ser **mayores que 0**. Valida en este orden: primero el monto, luego que existan las cuentas (origen antes que destino) y por último los fondos. Por cada comando imprime `OK` o `ERROR: <motivo>`, donde el motivo es exactamente uno de: `cuenta inexistente`, `cuenta ya existe`, `fondos insuficientes`, `monto inválido`, `comando inválido` (comando desconocido o con una cantidad incorrecta de argumentos; los comandos distinguen mayúsculas)." },
      { type: "p", text: "Al final imprime `SALDOS` y, debajo, cada cuenta con su saldo (`nombre saldo`) en orden alfabético." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
ABRIR ana
ABRIR beto
DEPOSITAR ana 50
TRANSFERIR ana beto 80
RETIRAR carla 10
Salida:
OK
OK
OK
ERROR: fondos insuficientes
ERROR: cuenta inexistente
SALDOS
ana 50
beto 0` },
      { type: "callout", tone: "tip", text: "Define errores centinela con `errors.New`, devuélvelos envueltos con contexto (`fmt.Errorf(\"retirar %s: %w\", cuenta, ErrFondosInsuficientes)`) y, en `main`, tradúcelos al mensaje con `errors.Is`. Así el contexto sirve para logs y la decisión no depende de comparar strings." },
    ],
    hints: [
      "`strconv.ParseInt(s, 10, 64)` falla con texto no numérico: trátalo también como monto inválido.",
      "Un `switch` sobre `len(campos)` y `campos[0]` resuelve el despacho de comandos.",
    ],
    starterCode: `package main

import (
	"bufio"
	"errors"
	"fmt"
	"os"
	"strings"
)

var (
	ErrCuentaInexistente   = errors.New("cuenta inexistente")
	ErrFondosInsuficientes = errors.New("fondos insuficientes")
	// TODO: agrega los demás errores centinela
)

func main() {
	saldos := map[string]int64{}
	sc := bufio.NewScanner(os.Stdin)
	for sc.Scan() {
		campos := strings.Fields(sc.Text())
		if len(campos) == 0 {
			continue
		}
		// TODO: ejecuta el comando y reporta OK o ERROR
		fmt.Println("OK")
	}
	_ = saldos
	fmt.Println("SALDOS")
}
`,
    solution: `package main

import (
	"bufio"
	"errors"
	"fmt"
	"os"
	"slices"
	"strconv"
	"strings"
)

var (
	ErrCuentaInexistente   = errors.New("cuenta inexistente")
	ErrCuentaExiste        = errors.New("cuenta ya existe")
	ErrFondosInsuficientes = errors.New("fondos insuficientes")
	ErrMontoInvalido       = errors.New("monto inválido")
	ErrComandoInvalido     = errors.New("comando inválido")
)

type Banco struct {
	saldos map[string]int64
}

func parseMonto(s string) (int64, error) {
	m, err := strconv.ParseInt(s, 10, 64)
	if err != nil || m <= 0 {
		return 0, fmt.Errorf("parsear %q: %w", s, ErrMontoInvalido)
	}
	return m, nil
}

func (b *Banco) cuenta(nombre string) error {
	if _, ok := b.saldos[nombre]; !ok {
		return fmt.Errorf("%s: %w", nombre, ErrCuentaInexistente)
	}
	return nil
}

func (b *Banco) Abrir(nombre string) error {
	if _, ok := b.saldos[nombre]; ok {
		return fmt.Errorf("abrir %s: %w", nombre, ErrCuentaExiste)
	}
	b.saldos[nombre] = 0
	return nil
}

func (b *Banco) Depositar(nombre, monto string) error {
	m, err := parseMonto(monto)
	if err != nil {
		return fmt.Errorf("depositar: %w", err)
	}
	if err := b.cuenta(nombre); err != nil {
		return fmt.Errorf("depositar: %w", err)
	}
	b.saldos[nombre] += m
	return nil
}

func (b *Banco) Retirar(nombre, monto string) error {
	m, err := parseMonto(monto)
	if err != nil {
		return fmt.Errorf("retirar: %w", err)
	}
	if err := b.cuenta(nombre); err != nil {
		return fmt.Errorf("retirar: %w", err)
	}
	if b.saldos[nombre] < m {
		return fmt.Errorf("retirar %d de %s: %w", m, nombre, ErrFondosInsuficientes)
	}
	b.saldos[nombre] -= m
	return nil
}

func (b *Banco) Transferir(origen, destino, monto string) error {
	m, err := parseMonto(monto)
	if err != nil {
		return fmt.Errorf("transferir: %w", err)
	}
	if err := b.cuenta(origen); err != nil {
		return fmt.Errorf("transferir: %w", err)
	}
	if err := b.cuenta(destino); err != nil {
		return fmt.Errorf("transferir: %w", err)
	}
	if b.saldos[origen] < m {
		return fmt.Errorf("transferir %d: %w", m, ErrFondosInsuficientes)
	}
	b.saldos[origen] -= m
	b.saldos[destino] += m
	return nil
}

func (b *Banco) Ejecutar(campos []string) error {
	switch {
	case len(campos) == 2 && campos[0] == "ABRIR":
		return b.Abrir(campos[1])
	case len(campos) == 3 && campos[0] == "DEPOSITAR":
		return b.Depositar(campos[1], campos[2])
	case len(campos) == 3 && campos[0] == "RETIRAR":
		return b.Retirar(campos[1], campos[2])
	case len(campos) == 4 && campos[0] == "TRANSFERIR":
		return b.Transferir(campos[1], campos[2], campos[3])
	default:
		return ErrComandoInvalido
	}
}

func mensaje(err error) string {
	for _, base := range []error{ErrCuentaInexistente, ErrCuentaExiste, ErrFondosInsuficientes, ErrMontoInvalido, ErrComandoInvalido} {
		if errors.Is(err, base) {
			return base.Error()
		}
	}
	return "error interno"
}

func main() {
	b := &Banco{saldos: make(map[string]int64)}
	sc := bufio.NewScanner(os.Stdin)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for sc.Scan() {
		campos := strings.Fields(sc.Text())
		if len(campos) == 0 {
			continue
		}
		if err := b.Ejecutar(campos); err != nil {
			fmt.Fprintln(out, "ERROR:", mensaje(err))
		} else {
			fmt.Fprintln(out, "OK")
		}
	}
	fmt.Fprintln(out, "SALDOS")
	nombres := make([]string, 0, len(b.saldos))
	for n := range b.saldos {
		nombres = append(nombres, n)
	}
	slices.Sort(nombres)
	for _, n := range nombres {
		fmt.Fprintln(out, n, b.saldos[n])
	}
}
`,
    tests: [
      { name: "flujo feliz", input: "ABRIR ana\nDEPOSITAR ana 100\nRETIRAR ana 30\n", expected: "OK\nOK\nOK\nSALDOS\nana 70\n" },
      { name: "ejemplo del enunciado", input: "ABRIR ana\nABRIR beto\nDEPOSITAR ana 50\nTRANSFERIR ana beto 80\nRETIRAR carla 10\n", expected: "OK\nOK\nOK\nERROR: fondos insuficientes\nERROR: cuenta inexistente\nSALDOS\nana 50\nbeto 0\n" },
    ],
    hiddenTests: [
      { name: "montos inválidos y cuenta duplicada", input: "ABRIR ana\nABRIR ana\nDEPOSITAR ana -5\nDEPOSITAR ana abc\nDEPOSITAR ana 0\n", expected: "OK\nERROR: cuenta ya existe\nERROR: monto inválido\nERROR: monto inválido\nERROR: monto inválido\nSALDOS\nana 0\n" },
      { name: "orden de validación", input: "ABRIR ana\nTRANSFERIR ana zoe 0\nTRANSFERIR ana zoe 10\nTRANSFERIR zoe ana 10\n", expected: "OK\nERROR: monto inválido\nERROR: cuenta inexistente\nERROR: cuenta inexistente\nSALDOS\nana 0\n" },
      { name: "comandos inválidos y montos de 64 bits", input: "BORRAR ana\nABRIR\nDEPOSITAR ana\n\nabrir ana\nABRIR zoe\nABRIR ana\nDEPOSITAR zoe 9000000000\nTRANSFERIR zoe ana 9000000000\nRETIRAR ana 1\n", expected: "ERROR: comando inválido\nERROR: comando inválido\nERROR: comando inválido\nERROR: comando inválido\nOK\nOK\nOK\nOK\nOK\nSALDOS\nana 8999999999\nzoe 0\n" },
      { name: "sin comandos", input: "", expected: "SALDOS\n" },
    ],
  },
  {
    id: "go-worker-pool-collatz",
    skillId: "go",
    kind: "io",
    language: "go",
    title: "Worker pool con resultados en orden",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "Para cada número `x ≥ 1`, la secuencia de Collatz aplica `x/2` si `x` es par y `3x+1` si es impar, hasta llegar a 1. Cuenta los **pasos** necesarios (para `x = 1` son 0)." },
      { type: "p", text: "La entrada trae `W` (cantidad de workers), luego `n` y luego `n` enteros (pueden llegar a 10^10; usa `int64`). Reparte el cálculo entre `W` goroutines y, al final, imprime una línea `x pasos` por número **en el orden de la entrada** y después `max: x (p pasos)` con el número que más pasos necesita (si hay empate, el primero en aparecer). Si `n = 0`, imprime solo `sin datos`." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
2
3
1 6 7
Salida:
1 0
6 8
7 16
max: 7 (16 pasos)` },
      { type: "callout", tone: "info", text: "Los workers terminan en cualquier orden. En vez de imprimir desde las goroutines, envía `(índice, valor)` por un canal y escribe cada resultado en su posición de un slice preasignado: cada índice lo escribe un único worker, así que no hay data race. Cierra el canal de trabajos y espera con `sync.WaitGroup`." },
    ],
    hints: [
      "`for range w { go worker() }` lanza `w` goroutines (Go 1.22+ permite `range` sobre enteros).",
      "Lee los números con `bufio.Scanner` en modo `bufio.ScanWords`: no importa cómo vengan repartidos en líneas.",
    ],
    starterCode: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
)

func pasos(x int64) int {
	// TODO: cuenta los pasos de Collatz
	return 0
}

func main() {
	sc := bufio.NewScanner(os.Stdin)
	sc.Split(bufio.ScanWords)
	leer := func() int64 {
		sc.Scan()
		v, _ := strconv.ParseInt(sc.Text(), 10, 64)
		return v
	}
	w := leer()
	n := leer()
	_ = w
	// TODO: reparte el trabajo entre w goroutines
	for i := int64(0); i < n; i++ {
		x := leer()
		fmt.Println(x, pasos(x))
	}
}
`,
    solution: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"sync"
)

func pasos(x int64) int {
	n := 0
	for x != 1 {
		if x%2 == 0 {
			x /= 2
		} else {
			x = 3*x + 1
		}
		n++
	}
	return n
}

type trabajo struct {
	idx int
	x   int64
}

func main() {
	sc := bufio.NewScanner(os.Stdin)
	sc.Split(bufio.ScanWords)
	leer := func() int64 {
		sc.Scan()
		v, _ := strconv.ParseInt(sc.Text(), 10, 64)
		return v
	}
	w := int(leer())
	n := int(leer())
	nums := make([]int64, n)
	for i := range nums {
		nums[i] = leer()
	}
	if w < 1 {
		w = 1
	}

	resultados := make([]int, n)
	trabajos := make(chan trabajo)
	var wg sync.WaitGroup
	for range w {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for t := range trabajos {
				resultados[t.idx] = pasos(t.x) // cada índice lo escribe un solo worker
			}
		}()
	}
	for i, x := range nums {
		trabajos <- trabajo{i, x}
	}
	close(trabajos)
	wg.Wait()

	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	if n == 0 {
		fmt.Fprintln(out, "sin datos")
		return
	}
	mejor := 0
	for i, x := range nums {
		fmt.Fprintf(out, "%d %d\\n", x, resultados[i])
		if resultados[i] > resultados[mejor] {
			mejor = i
		}
	}
	fmt.Fprintf(out, "max: %d (%d pasos)\\n", nums[mejor], resultados[mejor])
}
`,
    tests: [
      { name: "ejemplo del enunciado", input: "2\n3\n1 6 7\n", expected: "1 0\n6 8\n7 16\nmax: 7 (16 pasos)\n" },
      { name: "más números que workers", input: "4\n5\n27 1 2 3 97\n", expected: "27 111\n1 0\n2 1\n3 7\n97 118\nmax: 97 (118 pasos)\n" },
    ],
    hiddenTests: [
      { name: "sin datos", input: "3\n0\n", expected: "sin datos\n" },
      { name: "empate: gana el primero", input: "2\n3\n12 13 5\n", expected: "12 9\n13 9\n5 5\nmax: 12 (9 pasos)\n" },
      { name: "un solo worker", input: "1\n4\n8 3 6 5\n", expected: "8 3\n3 7\n6 8\n5 5\nmax: 6 (8 pasos)\n" },
      { name: "números grandes y más workers que trabajos", input: "16\n3\n670617279 1 9780657630\n", expected: "670617279 986\n1 0\n9780657630 1132\nmax: 9780657630 (1132 pasos)\n" },
      { name: "muchos workers", input: "8\n6\n837799 1000000 999999 63728127 1 2\n", expected: "837799 524\n1000000 152\n999999 258\n63728127 949\n1 0\n2 1\nmax: 63728127 (949 pasos)\n" },
    ],
  },
  {
    id: "go-planificador-de-tareas",
    skillId: "go",
    kind: "io",
    language: "go",
    title: "Planificador de tareas con dependencias",
    difficulty: 3,
    minutes: 35,
    prompt: [
      { type: "p", text: "Tienes `n` tareas y `m` dependencias `a b` que significan \"`a` debe ejecutarse antes que `b`\". Calcula un orden de ejecución válido (orden topológico). Cuando haya varias tareas disponibles a la vez, elige siempre la **menor en orden de bytes** (`<` entre strings), de modo que la respuesta sea única." },
      { type: "p", text: "Entrada (separada por espacios o saltos de línea): `n`, los `n` nombres de tarea, `m` y `m` pares `a b`. Puede haber dependencias repetidas." },
      { type: "list", items: [
        "Si todo se puede ordenar, imprime las tareas en una sola línea separadas por un espacio.",
        "Si una dependencia menciona una tarea que no está en la lista, imprime `ERROR: tarea desconocida <nombre>` (la primera que aparezca) y termina.",
        "Si hay un ciclo, imprime `CICLO: ` seguido de todas las tareas que no pudieron programarse, ordenadas y separadas por un espacio.",
      ] },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
4
diseño backend frontend deploy
3
diseño backend
diseño frontend
backend deploy
Salida:
diseño backend deploy frontend` },
      { type: "callout", tone: "tip", text: "Usa el algoritmo de Kahn: cuenta las dependencias entrantes de cada tarea, mete en una cola de prioridad (`container/heap`) las que tienen 0 y ve liberando sucesoras. Si al final quedan tareas con grado de entrada mayor que 0, hay un ciclo. Complejidad: O((n + m) log n)." },
    ],
    hints: [
      "Implementa `heap.Interface` (`Len`, `Less`, `Swap`, `Push`, `Pop`) sobre un `[]string`.",
      "Una dependencia repetida suma 2 al grado de entrada y aparece 2 veces en la lista de adyacencia: se cancela sola al procesarla.",
    ],
    starterCode: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

func main() {
	sc := bufio.NewScanner(os.Stdin)
	sc.Split(bufio.ScanWords)
	next := func() string {
		sc.Scan()
		return sc.Text()
	}
	var n int
	fmt.Sscan(next(), &n)
	tareas := make([]string, n)
	for i := range tareas {
		tareas[i] = next()
	}
	// TODO: lee las dependencias y calcula el orden topológico
	fmt.Println(strings.Join(tareas, " "))
}
`,
    solution: `package main

import (
	"bufio"
	"container/heap"
	"fmt"
	"os"
	"slices"
	"strings"
)

type minHeap []string

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x any)        { *h = append(*h, x.(string)) }
func (h *minHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

func main() {
	sc := bufio.NewScanner(os.Stdin)
	sc.Split(bufio.ScanWords)
	next := func() string {
		sc.Scan()
		return sc.Text()
	}
	var n, m int
	fmt.Sscan(next(), &n)
	indeg := make(map[string]int, n)
	for range n {
		indeg[next()] = 0
	}
	fmt.Sscan(next(), &m)
	adj := make(map[string][]string)
	for range m {
		a, b := next(), next()
		for _, t := range []string{a, b} {
			if _, ok := indeg[t]; !ok {
				fmt.Println("ERROR: tarea desconocida", t)
				return
			}
		}
		adj[a] = append(adj[a], b)
		indeg[b]++
	}

	h := &minHeap{}
	for t, d := range indeg {
		if d == 0 {
			*h = append(*h, t)
		}
	}
	heap.Init(h)
	orden := make([]string, 0, len(indeg))
	for h.Len() > 0 {
		t := heap.Pop(h).(string)
		orden = append(orden, t)
		for _, s := range adj[t] {
			indeg[s]--
			if indeg[s] == 0 {
				heap.Push(h, s)
			}
		}
	}

	if len(orden) < len(indeg) {
		var pendientes []string
		for t, d := range indeg {
			if d > 0 {
				pendientes = append(pendientes, t)
			}
		}
		slices.Sort(pendientes)
		fmt.Println("CICLO:", strings.Join(pendientes, " "))
		return
	}
	fmt.Println(strings.Join(orden, " "))
}
`,
    tests: [
      { name: "ejemplo del enunciado", input: "4\ndiseño backend frontend deploy\n3\ndiseño backend\ndiseño frontend\nbackend deploy\n", expected: "diseño backend deploy frontend\n" },
      { name: "ciclo simple", input: "3\na b c\n3\na b\nb c\nc a\n", expected: "CICLO: a b c\n" },
    ],
    hiddenTests: [
      { name: "sin dependencias: orden lexicográfico", input: "3\nc b a\n0\n", expected: "a b c\n" },
      { name: "ciclo con tareas bloqueadas detrás", input: "5\na b c d e\n4\na b\nb c\nc b\nc d\n", expected: "CICLO: b c d\n" },
      { name: "tarea desconocida", input: "2\na b\n1\na x\n", expected: "ERROR: tarea desconocida x\n" },
      { name: "varias raíces hacia un sumidero", input: "4\nd c b a\n3\nd a\nc a\nb a\n", expected: "b c d a\n" },
      { name: "dependencias repetidas", input: "3\nx y z\n4\nx y\nx y\ny z\nx z\n", expected: "x y z\n" },
      { name: "autociclo", input: "1\nsolo\n1\nsolo solo\n", expected: "CICLO: solo\n" },
    ],
  },
];

export default exercises;
