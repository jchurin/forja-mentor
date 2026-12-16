import type { Exercise } from "../exercise-types";

// Genera un caso grande para el ejercicio LRU y calcula su salida esperada con una implementación independiente.
function lruCase(cap: number, ops: number): { input: string; expected: string } {
  const lines: string[] = [String(cap)];
  const out: string[] = [];
  const m = new Map<string, string>();
  for (let i = 0; i < ops; i++) {
    const k = "k" + ((i * 7 + 3) % 11);
    if (i % 3 === 2) {
      lines.push(`get ${k}`);
      if (m.has(k)) {
        const v = m.get(k)!;
        m.delete(k);
        m.set(k, v);
        out.push(v);
      } else out.push("-1");
    } else {
      const v = "v" + i;
      lines.push(`put ${k} ${v}`);
      m.delete(k);
      m.set(k, v);
      if (m.size > cap) m.delete(m.keys().next().value!);
    }
  }
  const state = [...m.entries()].map(([k, v]) => `${k}=${v}`).join(",");
  out.push(`cache: ${state || "(vacía)"}`);
  return { input: lines.join("\n") + "\n", expected: out.join("\n") + "\n" };
}

const bigLru = lruCase(4, 60);

const exercises: Exercise[] = [
  {
    id: "ruby-frecuencia-de-palabras",
    skillId: "ruby",
    kind: "io",
    language: "ruby",
    title: "Las palabras más frecuentes",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un entero `k`. El resto de la entrada (una o varias líneas) es un texto. Una **palabra** es una secuencia de letras o dígitos (incluye acentos y `ñ`); todo lo demás separa palabras. Compara sin distinguir mayúsculas: convierte todo a minúsculas.",
      },
      {
        type: "p",
        text: "Imprime las `k` palabras más frecuentes, una por línea, con el formato `palabra cantidad`. Ordena por cantidad descendente y, en caso de empate, alfabéticamente (comparación normal de cadenas). Si hay menos de `k` palabras distintas, imprime todas. Si el texto no tiene palabras, imprime `(sin palabras)`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
el gato y el perro y el pez
Salida:
el 3
y 2`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Piensa en Enumerable: `scan` con una clase de caracteres Unicode como `[[:alnum:]]`, `tally` para contar y `sort_by` con un array como clave para ordenar por varios criterios.",
      },
    ],
    hints: [
      "`sort_by { |palabra, n| [-n, palabra] }` ordena por cantidad descendente y luego alfabéticamente.",
      "Lee la primera línea con `gets` y el resto con `STDIN.read`.",
    ],
    starterCode: `$stdin.set_encoding(Encoding::UTF_8)

k = gets.to_i
texto = STDIN.read.to_s

# tu código aquí: cuenta las palabras e imprime las k más frecuentes
`,
    solution: `$stdin.set_encoding(Encoding::UTF_8)

k = gets.to_i
texto = STDIN.read.to_s

palabras = texto.downcase.scan(/[[:alnum:]]+/)

if palabras.empty?
  puts "(sin palabras)"
else
  palabras.tally
          .sort_by { |palabra, n| [-n, palabra] }
          .first(k)
          .each { |palabra, n| puts "#{palabra} #{n}" }
end
`,
    tests: [
      { name: "ejemplo", input: "2\nel gato y el perro y el pez\n", expected: "el 3\ny 2\n" },
      { name: "mayúsculas y menos palabras que k", input: "3\nHola hola HOLA mundo\n", expected: "hola 3\nmundo 1\n" },
    ],
    hiddenTests: [
      { name: "texto vacío", input: "5\n\n", expected: "(sin palabras)\n" },
      { name: "puntuación y dígitos", input: "3\n¡Hola, mundo! 2026: hola... ¿mundo? 2026 2026\n", expected: "2026 3\nhola 2\nmundo 2\n" },
      { name: "unicode", input: "2\nÁRBOL árbol Árbol niño NIÑO casa\n", expected: "árbol 3\nniño 2\n" },
      { name: "empates alfabéticos", input: "4\nb a c b a c d\n", expected: "a 2\nb 2\nc 2\nd 1\n" },
      { name: "varias líneas", input: "1\nuno dos\ndos tres\ntres tres\n", expected: "tres 3\n" },
    ],
  },
  {
    id: "ruby-resumen-por-categoria",
    skillId: "ruby",
    kind: "io",
    language: "ruby",
    title: "Resumen de ventas por categoría",
    difficulty: 1,
    minutes: 14,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae `n`. Siguen `n` líneas con el formato `producto;categoria;precio`. Los campos pueden tener espacios alrededor y la categoría puede venir en mayúsculas o minúsculas: normalízala con `strip` y `downcase`. El precio es un número decimal no negativo.",
      },
      {
        type: "p",
        text: "Imprime una línea por categoría, en orden alfabético, con el formato `categoria cantidad=N total=T`, donde `T` lleva **exactamente dos decimales**. Al final imprime `TOTAL cantidad=N total=T` con los valores globales. Si `n` es 0, imprime solo `sin datos`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
4
teclado;perifericos;25.50
mouse;perifericos;12.25
monitor;pantallas;199.99
cable;accesorios;3.10
Salida:
accesorios cantidad=1 total=3.10
pantallas cantidad=1 total=199.99
perifericos cantidad=2 total=37.75
TOTAL cantidad=4 total=240.84`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Para dinero, evita acumular `Float`: `\"0.10\".to_r` crea un `Rational` exacto (y en aplicaciones reales se usa `BigDecimal` o centavos enteros). Formatea con `format(\"%.2f\", valor)`.",
      },
    ],
    hints: [
      "`group_by` por categoría y luego `sort` sobre el hash resultante te da los grupos en orden alfabético.",
      "`sum` con bloque acepta un valor inicial: `items.sum(0r) { |i| i[:precio] }`.",
    ],
    starterCode: `$stdin.set_encoding(Encoding::UTF_8)

n = gets.to_i
items = Array.new(n) do
  producto, categoria, precio = gets.split(";")
  { producto:, categoria:, precio: }
end

# tu código aquí
`,
    solution: `$stdin.set_encoding(Encoding::UTF_8)

n = gets.to_i
items = Array.new(n) do
  producto, categoria, precio = gets.split(";").map(&:strip)
  { producto:, categoria: categoria.downcase, precio: precio.to_r }
end

if items.empty?
  puts "sin datos"
else
  items.group_by { |item| item[:categoria] }.sort.each do |categoria, grupo|
    total = grupo.sum(0r) { |item| item[:precio] }
    puts "#{categoria} cantidad=#{grupo.size} total=#{format("%.2f", total)}"
  end
  total = items.sum(0r) { |item| item[:precio] }
  puts "TOTAL cantidad=#{items.size} total=#{format("%.2f", total)}"
end
`,
    tests: [
      {
        name: "ejemplo",
        input: "4\nteclado;perifericos;25.50\nmouse;perifericos;12.25\nmonitor;pantallas;199.99\ncable;accesorios;3.10\n",
        expected: "accesorios cantidad=1 total=3.10\npantallas cantidad=1 total=199.99\nperifericos cantidad=2 total=37.75\nTOTAL cantidad=4 total=240.84\n",
      },
      { name: "un producto", input: "1\nlapiz;papeleria;0.5\n", expected: "papeleria cantidad=1 total=0.50\nTOTAL cantidad=1 total=0.50\n" },
    ],
    hiddenTests: [
      { name: "sin datos", input: "0\n", expected: "sin datos\n" },
      {
        name: "espacios y mayúsculas",
        input: "3\n  Taza ; Cocina ; 8.20\nplato;cocina;4.80\nvaso;COCINA;2\n",
        expected: "cocina cantidad=3 total=15.00\nTOTAL cantidad=3 total=15.00\n",
      },
      {
        name: "decimales y montos grandes",
        input: "5\na;x;0.10\nb;x;0.20\nc;y;1000000.00\nd;x;0.05\ne;y;0.95\n",
        expected: "x cantidad=3 total=0.35\ny cantidad=2 total=1000000.95\nTOTAL cantidad=5 total=1000001.30\n",
      },
      {
        name: "orden alfabético",
        input: "3\np1;b;1\np2;c;2\np3;a;3\n",
        expected: "a cantidad=1 total=3.00\nb cantidad=1 total=1.00\nc cantidad=1 total=2.00\nTOTAL cantidad=3 total=6.00\n",
      },
    ],
  },
  {
    id: "ruby-comandos-con-pattern-matching",
    skillId: "ruby",
    kind: "io",
    language: "ruby",
    title: "Intérprete de comandos bancarios con case/in",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Simula una cuenta que empieza con saldo 0. Cada línea de la entrada es un comando; ignora las líneas vacías y los espacios sobrantes. `N` es siempre un entero positivo escrito solo con dígitos y sin ceros a la izquierda (`0`, `-5` o `10.5` no son válidos).",
      },
      {
        type: "list",
        items: [
          "`deposito N`: suma `N` al saldo.",
          "`retiro N`: resta `N`; si `N` es mayor que el saldo, imprime `ERROR fondos insuficientes` y no cambia nada.",
          "`transferir N DESTINO`: igual que un retiro, pero además acumula el monto transferido a `DESTINO`.",
          "`saldo`: imprime `saldo: X`.",
          "Cualquier otra línea (comando desconocido, número inválido, argumentos de más o de menos): imprime `ERROR comando inválido: <línea sin espacios en los extremos>`.",
        ],
      },
      {
        type: "p",
        text: "Al terminar, imprime `final: X` y luego una línea `-> destino: total` por cada destino con transferencias exitosas, en orden alfabético.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
deposito 100
retiro 30
saldo
transferir 50 ana
saldo
Salida:
saldo: 70
saldo: 20
final: 20
-> ana: 50`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Haz `case linea.split` y usa patrones de array: `in [\"deposito\", /\\A[1-9]\\d*\\z/ => n]` valida la forma y captura el número en una sola rama. El `else` final atrapa todo lo inválido.",
      },
    ],
    hints: [
      "Los patrones de array exigen la cantidad exacta de elementos, así que `[\"saldo\"]` no coincide con `saldo extra`.",
      "Un `Hash.new(0)` es perfecto para acumular las transferencias por destino.",
    ],
    starterCode: `$stdin.set_encoding(Encoding::UTF_8)

saldo = 0
transferencias = Hash.new(0)

STDIN.each_line do |linea|
  linea = linea.strip
  next if linea.empty?

  # tu código aquí: usa case/in sobre linea.split
end

puts "final: #{saldo}"
`,
    solution: `$stdin.set_encoding(Encoding::UTF_8)

MONTO = /\\A[1-9]\\d*\\z/

saldo = 0
transferencias = Hash.new(0)

STDIN.each_line do |linea|
  linea = linea.strip
  next if linea.empty?

  case linea.split
  in ["deposito", MONTO => n]
    saldo += n.to_i
  in ["retiro", MONTO => n]
    if n.to_i > saldo
      puts "ERROR fondos insuficientes"
    else
      saldo -= n.to_i
    end
  in ["transferir", MONTO => n, destino]
    if n.to_i > saldo
      puts "ERROR fondos insuficientes"
    else
      saldo -= n.to_i
      transferencias[destino] += n.to_i
    end
  in ["saldo"]
    puts "saldo: #{saldo}"
  else
    puts "ERROR comando inválido: #{linea}"
  end
end

puts "final: #{saldo}"
transferencias.sort.each { |destino, total| puts "-> #{destino}: #{total}" }
`,
    tests: [
      {
        name: "ejemplo",
        input: "deposito 100\nretiro 30\nsaldo\ntransferir 50 ana\nsaldo\n",
        expected: "saldo: 70\nsaldo: 20\nfinal: 20\n-> ana: 50\n",
      },
      {
        name: "errores básicos",
        input: "retiro 10\ndeposito 5\nvolar 3\n",
        expected: "ERROR fondos insuficientes\nERROR comando inválido: volar 3\nfinal: 5\n",
      },
    ],
    hiddenTests: [
      {
        name: "números inválidos",
        input: "deposito -5\ndeposito 0\ndeposito 10.5\ndeposito abc\ndeposito\nsaldo\n",
        expected:
          "ERROR comando inválido: deposito -5\nERROR comando inválido: deposito 0\nERROR comando inválido: deposito 10.5\nERROR comando inválido: deposito abc\nERROR comando inválido: deposito\nsaldo: 0\nfinal: 0\n",
      },
      {
        name: "varias transferencias ordenadas",
        input: "deposito 1000\ntransferir 100 zoe\ntransferir 200 ana\ntransferir 50 zoe\ntransferir 900 ana\nsaldo\n",
        expected: "ERROR fondos insuficientes\nsaldo: 650\nfinal: 650\n-> ana: 200\n-> zoe: 150\n",
      },
      {
        name: "espacios, líneas vacías y argumentos de más",
        input: "  deposito   40  \n\nsaldo extra\nretiro 40\ntransferir 10\nsaldo\n",
        expected: "ERROR comando inválido: saldo extra\nERROR comando inválido: transferir 10\nsaldo: 0\nfinal: 0\n",
      },
      { name: "retiro exacto", input: "deposito 5\nretiro 5\nretiro 1\n", expected: "ERROR fondos insuficientes\nfinal: 0\n" },
      { name: "montos grandes", input: "deposito 999999999999\ndeposito 1\nsaldo\n", expected: "saldo: 1000000000000\nfinal: 1000000000000\n" },
    ],
  },
  {
    id: "ruby-rangos-compactos",
    skillId: "ruby",
    kind: "io",
    language: "ruby",
    title: "Compactar números en rangos",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "La entrada contiene enteros separados por espacios o saltos de línea, sin orden y posiblemente repetidos o negativos. Elimina duplicados, ordénalos y compáctalos: cada tramo de **3 o más** enteros consecutivos se escribe como `inicio..fin` (al estilo de los rangos de Ruby); los tramos de 1 o 2 números se escriben por separado.",
      },
      {
        type: "p",
        text: "Imprime una sola línea con los elementos separados por `, ` (coma y espacio). Si no hay números, imprime `(vacío)`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
1 2 3 5 7 8 9 10
Salida:
1..3, 5, 7..10

Entrada:
4 2 3 2 9 8
Salida:
2..4, 8, 9`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "`slice_when { |a, b| b != a + 1 }` corta la lista ordenada justo donde se rompe la secuencia. Después, `flat_map` te permite devolver uno o varios elementos por tramo.",
      },
    ],
    hints: ["Con negativos el formato queda así: `-3..0`.", "`uniq.sort` antes de agrupar evita problemas con repetidos."],
    starterCode: `$stdin.set_encoding(Encoding::UTF_8)

nums = STDIN.read.to_s.split.map(&:to_i)

# tu código aquí
puts nums.join(", ")
`,
    solution: `$stdin.set_encoding(Encoding::UTF_8)

nums = STDIN.read.to_s.split.map(&:to_i).uniq.sort

if nums.empty?
  puts "(vacío)"
else
  partes = nums.slice_when { |a, b| b != a + 1 }.flat_map do |tramo|
    tramo.size >= 3 ? ["#{tramo.first}..#{tramo.last}"] : tramo.map(&:to_s)
  end
  puts partes.join(", ")
end
`,
    tests: [
      { name: "ejemplo", input: "1 2 3 5 7 8 9 10\n", expected: "1..3, 5, 7..10\n" },
      { name: "desordenado con repetidos", input: "4 2 3 2 9 8\n", expected: "2..4, 8, 9\n" },
    ],
    hiddenTests: [
      { name: "vacío", input: "\n", expected: "(vacío)\n" },
      { name: "negativos", input: "-3 -1 -2 0 5 -10\n", expected: "-10, -3..0, 5\n" },
      { name: "un número", input: "42\n", expected: "42\n" },
      { name: "todos repetidos", input: "7 7 7\n7\n", expected: "7\n" },
      {
        name: "tramo grande",
        input: Array.from({ length: 1000 }, (_, i) => 1000 - i).join(" ") + "\n1003 1002\n",
        expected: "1..1000, 1002, 1003\n",
      },
    ],
  },
  {
    id: "ruby-cache-lru",
    skillId: "ruby",
    kind: "io",
    language: "ruby",
    title: "Una caché LRU con Hash ordenado",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Implementa una caché LRU (least recently used) de capacidad fija. La primera línea trae la capacidad `C` (al menos 1). Cada línea siguiente es una operación; ignora las líneas vacías:",
      },
      {
        type: "list",
        items: [
          "`put CLAVE VALOR`: guarda o actualiza la clave y la marca como la más reciente. Si se supera la capacidad, elimina la **menos recientemente usada**.",
          "`get CLAVE`: imprime el valor, o `-1` si no existe. Una lectura exitosa marca la clave como la más reciente.",
        ],
      },
      {
        type: "p",
        text: "Al terminar, imprime `cache: k1=v1,k2=v2,...` desde la menos reciente hasta la más reciente, o `cache: (vacía)` si no tiene elementos. Claves y valores son palabras sin espacios.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
put a 1
put b 2
get a
put c 3
get b
get c
Salida:
1
-1
3
cache: a=1,c=3`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Los `Hash` de Ruby conservan el orden de inserción. Si borras una clave y la vuelves a insertar, pasa al final; `Hash#shift` quita la primera. Con eso tienes una LRU con operaciones O(1) sin estructuras extra. Encapsúlala en una clase con `get`, `put` y `to_s`.",
      },
    ],
    hints: [
      "Actualizar una clave existente también debe moverla al final: bórrala antes de volver a insertarla.",
      "Un `get` de una clave inexistente no modifica el orden.",
    ],
    starterCode: `$stdin.set_encoding(Encoding::UTF_8)

class LRUCache
  def initialize(capacidad)
    @capacidad = capacidad
    @datos = {}
  end

  def get(clave)
    # tu código aquí
  end

  def put(clave, valor)
    # tu código aquí
  end

  def to_s = "(vacía)"
end

cache = LRUCache.new(gets.to_i)

STDIN.each_line do |linea|
  # tu código aquí: interpreta get y put
end

puts "cache: #{cache}"
`,
    solution: `$stdin.set_encoding(Encoding::UTF_8)

class LRUCache
  def initialize(capacidad)
    @capacidad = capacidad
    @datos = {}
  end

  def get(clave)
    return nil unless @datos.key?(clave)

    valor = @datos.delete(clave)
    @datos[clave] = valor # reinsertar la mueve al final (más reciente)
  end

  def put(clave, valor)
    @datos.delete(clave)
    @datos[clave] = valor
    @datos.shift if @datos.size > @capacidad
  end

  def to_s
    return "(vacía)" if @datos.empty?

    @datos.map { |k, v| "#{k}=#{v}" }.join(",")
  end
end

cache = LRUCache.new(gets.to_i)

STDIN.each_line do |linea|
  case linea.split
  in ["get", clave] then puts(cache.get(clave) || -1)
  in ["put", clave, valor] then cache.put(clave, valor)
  else nil
  end
end

puts "cache: #{cache}"
`,
    tests: [
      { name: "ejemplo", input: "2\nput a 1\nput b 2\nget a\nput c 3\nget b\nget c\n", expected: "1\n-1\n3\ncache: a=1,c=3\n" },
      { name: "actualizar con capacidad 1", input: "1\nput x 5\nput x 6\nget x\n", expected: "6\ncache: x=6\n" },
    ],
    hiddenTests: [
      { name: "sin operaciones", input: "3\n", expected: "cache: (vacía)\n" },
      {
        name: "actualizar mueve al final",
        input: "2\nput a 1\nput b 2\nput a 10\nput c 3\nget a\nget b\n",
        expected: "10\n-1\ncache: c=3,a=10\n",
      },
      { name: "get inexistente", input: "2\nget z\nput z 1\nget z\n", expected: "-1\n1\ncache: z=1\n" },
      {
        name: "get refresca el orden",
        input: "3\nput a 1\nput b 2\nput c 3\nget a\nput d 4\nget b\nget a\nget c\nget d\n",
        expected: "1\n-1\n1\n3\n4\ncache: a=1,c=3,d=4\n",
      },
      { name: "muchas operaciones", input: bigLru.input, expected: bigLru.expected },
    ],
  },
];

export default exercises;
