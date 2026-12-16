import type { Track } from "../types";

const track: Track = {
  slug: "ruby",
  title: "Ruby de cero a producción",
  description:
    "Aprende Ruby 3.4 como lo usan los equipos profesionales: objetos, bloques, Enumerable, módulos, metaprogramación, concurrencia, testing y el contexto de Rails.",
  kind: "tecnologia",
  icon: "💎",
  skillIds: ["ruby"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "ruby-todo-es-un-objeto",
      title: "El modelo mental de Ruby: todo es un objeto",
      summary:
        "Instala Ruby 3.4, usa irb y entiende la idea central del lenguaje: todo es un objeto que recibe mensajes, incluso los números y nil.",
      skillId: "ruby",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Ruby nació en 1995 con un objetivo declarado por su autor, Yukihiro Matsumoto: que programar fuera agradable para las personas. Esa filosofía se nota en todo: sintaxis expresiva, pocas reglas especiales y una consistencia profunda. La idea que ordena todo lo demás es simple: **en Ruby todo es un objeto** y todo lo que haces es **enviar mensajes** a objetos.",
        },
        { type: "h2", text: "Instalación y herramientas" },
        {
          type: "p",
          text: "No instales Ruby con el gestor de paquetes del sistema para trabajar en proyectos: suele traer versiones viejas y te obliga a usar `sudo` para instalar gems. Usa un gestor de versiones como `mise`, `rbenv` o `asdf`, que te permite tener una versión por proyecto mediante un archivo `.ruby-version`.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Con mise (instala y fija la versión en el directorio actual)
mise use ruby@3.4
ruby -v          # ruby 3.4.x ...

# Consola interactiva: tu laboratorio para experimentar
irb
>> 5.class       # => Integer
>> nil.class     # => NilClass
>> 5.respond_to?(:+)  # => true`,
          caption: "irb trae autocompletado y resaltado; úsalo constantemente para probar ideas.",
        },
        { type: "h2", text: "Todo es un objeto, todo es un mensaje" },
        {
          type: "p",
          text: "En muchos lenguajes hay tipos primitivos que no son objetos. En Ruby no: `5`, `true`, `nil` y hasta las clases son objetos con métodos. Cuando escribes `1 + 2`, en realidad estás enviando el mensaje `+` al objeto `1` con el argumento `2`; es azúcar sintáctico de `1.+(2)`. Esto explica por qué puedes redefinir operadores en tus clases y por qué el lenguaje se siente tan uniforme.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `1.+(2)              # => 3, igual que 1 + 2
3.times { |i| puts i }
-7.abs              # => 7
"hola".upcase       # => "HOLA"
nil.to_a            # => []
Integer.class       # => Class (las clases también son objetos)
42.frozen?          # => true

# Ruby 3.4: 'it' es el parámetro implícito de un bloque de un argumento
[1, 2, 3].map { it * 10 }   # => [10, 20, 30]`,
        },
        {
          type: "list",
          items: [
            "Los métodos que terminan en `?` devuelven un booleano por convención: `empty?`, `nil?`, `include?`.",
            "Los que terminan en `!` son la versión **peligrosa**: suelen modificar el receptor (`upcase!`, `sort!`) o lanzar excepción.",
            "Los paréntesis son opcionales en las llamadas: `puts \"hola\"` es lo mismo que `puts(\"hola\")`.",
            "El valor de la última expresión de un método es su valor de retorno; `return` explícito solo se usa para salir antes.",
          ],
        },
        { type: "h2", text: "Verdad, nil y variables" },
        {
          type: "p",
          text: "Ruby tiene una regla de veracidad muy sencilla: **solo `false` y `nil` son falsos**. El `0`, la cadena vacía y el array vacío son verdaderos, algo que sorprende a quien viene de Python o JavaScript. Las variables no tienen tipo; los objetos sí. El prefijo indica el alcance: `nombre` es local, `@nombre` es de instancia, `@@nombre` es de clase (evítalo) y `$nombre` es global (evítalo aún más). Las constantes empiezan con mayúscula.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `puts "0 es verdadero" if 0       # se imprime
puts "vacío es verdadero" if ""  # se imprime

usuario = nil
nombre = usuario&.nombre || "invitado"   # navegación segura con &.
puts "Hola, #{nombre}"                    # interpolación con #{}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "En Ruby 3.4 los literales de cadena son **chilled strings**: si mutas uno sin el comentario mágico, Ruby emite una advertencia de deprecación porque en una versión futura serán inmutables. Agrega `# frozen_string_literal: true` al inicio de tus archivos y usa `+\"\"` o `String.new` cuando necesites un buffer mutable.",
        },
        { type: "h2", text: "Cadenas y símbolos de un vistazo" },
        {
          type: "p",
          text: "Las comillas dobles permiten interpolación y escapes; las simples, no. Un **símbolo** como `:activo` es un identificador inmutable y único en memoria: dos `:activo` son siempre el mismo objeto, mientras que dos `\"activo\"` pueden ser objetos distintos. Por eso los símbolos se usan como claves de hashes y nombres de métodos. Lo veremos a fondo en la lección de hashes.",
        },
        {
          type: "p",
          text: "Por último, adopta desde el primer día las convenciones de la comunidad: `snake_case` para métodos y variables, `CamelCase` para clases y módulos, dos espacios de indentación y **RuboCop** o **Standard** para que el estilo no se discuta en los code reviews.",
        },
      ],
      keyTakeaways: [
        "Todo en Ruby es un objeto y las operaciones son mensajes: `1 + 2` equivale a `1.+(2)`.",
        "Solo `false` y `nil` son falsos; `0` y `\"\"` son verdaderos.",
        "Usa un gestor de versiones (mise, rbenv) y fija la versión con `.ruby-version`.",
        "Las convenciones `?` y `!` en nombres de métodos comunican intención.",
        "Agrega `# frozen_string_literal: true` para preparar tu código para cadenas inmutables.",
      ],
    },
    {
      slug: "ruby-bloques-procs-y-lambdas",
      title: "Bloques, procs y lambdas en Ruby",
      summary:
        "Entiende la herramienta más característica de Ruby: los bloques, y sus primos procs y lambdas, con yield, closures y diferencias de return y aridad.",
      skillId: "ruby",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Si tuvieras que elegir una sola característica que define a Ruby, serían los **bloques**. Un bloque es un trozo de código que pasas a un método para que este lo ejecute cuando quiera, cuantas veces quiera. Con ellos se construyen los iteradores, el manejo de recursos, los DSL de Rails y RSpec y casi todas las APIs idiomáticas.",
        },
        { type: "h2", text: "Bloques y yield" },
        {
          type: "p",
          text: "Un bloque se escribe con llaves `{ }` (convención para una línea) o con `do ... end` (varias líneas). No es un objeto por sí mismo: es un argumento especial que todo método puede recibir. Dentro del método, `yield` ejecuta el bloque y `block_given?` te dice si te pasaron uno.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `def medir(etiqueta)
  inicio = Process.clock_gettime(Process::CLOCK_MONOTONIC)
  resultado = yield                       # ejecuta el bloque
  fin = Process.clock_gettime(Process::CLOCK_MONOTONIC)
  puts "#{etiqueta}: #{((fin - inicio) * 1000).round(2)} ms"
  resultado                               # devuelve lo que devolvió el bloque
end

total = medir("suma") { (1..1_000_000).sum }

def repetir(n)
  return enum_for(:repetir, n) unless block_given?
  n.times { |i| yield i }
end`,
          caption: "El patrón 'envolver' (medir, transacciones, locks) es el uso clásico de yield.",
        },
        {
          type: "p",
          text: "Fíjate en `enum_for`: si llaman a `repetir(3)` sin bloque, devuelves un `Enumerator`, igual que hacen los métodos de la biblioteca estándar. Es un detalle que distingue una API idiomática.",
        },
        { type: "h2", text: "Closures: los bloques recuerdan su entorno" },
        {
          type: "p",
          text: "Un bloque captura las variables locales visibles donde se definió, no donde se ejecuta. Puede leerlas y modificarlas. Esto es una **closure** y es lo que permite que un contador definido fuera de un `each` acumule valores dentro.",
        },
        { type: "h2", text: "Proc y lambda: bloques convertidos en objetos" },
        {
          type: "p",
          text: "Cuando necesitas guardar un bloque en una variable, pasarlo a otro método o devolverlo, lo conviertes en objeto. Hay dos sabores: `Proc.new { }` o `proc { }`, y `lambda { }` o su forma corta `->(x) { }`. Ambos son instancias de `Proc` y se ejecutan con `.call`, `.()` o `[]`. Con `&` en un parámetro capturas el bloque recibido como Proc, y con `&` en una llamada conviertes un Proc (o un símbolo) en bloque.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `doble = ->(x) { x * 2 }
doble.call(4)            # => 8
doble.(4)                # => 8
[1, 2, 3].map(&doble)    # => [2, 4, 6]
%w[a b].map(&:upcase)    # => ["A", "B"]  (Symbol#to_proc)

def registrar(&callback)  # captura el bloque como Proc
  @callbacks ||= []
  @callbacks << callback
end

# Composición de funciones
limpiar = ->(s) { s.strip } >> ->(s) { s.downcase }
limpiar.call("  HOLA ")  # => "hola"`,
        },
        { type: "h2", text: "Las dos diferencias que importan" },
        {
          type: "list",
          items: [
            "**Aridad**: una lambda exige el número exacto de argumentos y lanza `ArgumentError` si no coincide; un proc es tolerante: rellena con `nil` o descarta los sobrantes.",
            "**return**: en una lambda, `return` sale de la lambda, como en una función. En un proc, `return` sale del **método que lo definió**, lo cual puede lanzar `LocalJumpError` si ese método ya terminó.",
            "Regla práctica: usa lambdas cuando guardes comportamiento como valor (estrategias, validadores) y bloques para todo lo demás.",
          ],
        },
        {
          type: "code",
          lang: "ruby",
          code: `def prueba_proc
  p = proc { return 10 }
  p.call
  20            # nunca se alcanza
end

def prueba_lambda
  l = -> { return 10 }
  l.call
  20
end

prueba_proc    # => 10
prueba_lambda  # => 20`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Dentro de un bloque usa `next valor` para terminar esa iteración devolviendo un valor, y `break valor` para cortar el método iterador completo. `return` dentro de un bloque sale del método que lo contiene, lo cual rara vez es lo que quieres.",
        },
        {
          type: "p",
          text: "Desde Ruby 3.4 puedes usar `it` para referirte al único parámetro de un bloque corto, como en `usuarios.map { it.email }`. Es más legible que los parámetros numerados `_1`, pero no abuses: si el bloque ocupa varias líneas, un nombre explícito siempre comunica mejor.",
        },
        {"type": "h2", "text": "Errores comunes con bloques"},
        {"type": "list", "items": ["Confundir la precedencia de `{ }` y `do ... end`: en `puts [1, 2].map do |x| x * 2 end` el bloque se pasa a `puts`, no a `map`, y se imprime un `Enumerator`. Las llaves se ligan al método más cercano.", "Capturar con `&bloque` cuando bastaba con `yield`: convertir el bloque en Proc tiene un pequeño costo y hace el código más ruidoso.", "Olvidar que una closure mantiene vivas las variables que captura: un callback guardado durante mucho tiempo puede retener objetos grandes en memoria."]},
      ],
      keyTakeaways: [
        "Un bloque es código que un método ejecuta con `yield`; no es un objeto hasta que lo capturas con `&`.",
        "Los bloques son closures: capturan las variables locales del lugar donde se definen.",
        "Las lambdas validan la aridad y su `return` es local; los procs son tolerantes y su `return` sale del método.",
        "Devuelve un `Enumerator` con `enum_for` cuando tu iterador se llama sin bloque.",
        "`&:metodo` convierte un símbolo en bloque gracias a `Symbol#to_proc`.",
      ],
    },
    {
      slug: "ruby-hashes-simbolos-y-colecciones",
      title: "Hashes, símbolos, arrays y rangos en Ruby",
      summary:
        "Domina las colecciones de Ruby: arrays, hashes con símbolos, rangos y conjuntos, con sus métodos esenciales y los errores típicos de mutación.",
      skillId: "ruby",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Casi todo el código de negocio en Ruby mueve datos entre arrays y hashes: parámetros de una petición, filas de una base de datos, respuestas JSON. Conocer bien estas estructuras y sus métodos te ahorra cientos de líneas de bucles manuales.",
        },
        { type: "h2", text: "Arrays" },
        {
          type: "p",
          text: "Un `Array` es una lista ordenada y dinámica que puede contener objetos de cualquier tipo. Los índices negativos cuentan desde el final y acceder fuera de rango devuelve `nil` en lugar de lanzar un error; si quieres que falle, usa `fetch`.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `nums = [3, 1, 4, 1, 5]
nums.first        # => 3
nums[-1]          # => 5
nums[10]          # => nil
nums.fetch(10, 0) # => 0 (valor por defecto)
nums << 9         # agrega al final (muta)
nums.uniq.sort    # => [1, 3, 4, 5, 9] (devuelve uno nuevo)
nums.sum          # => 23
%w[rojo verde azul]   # => ["rojo", "verde", "azul"]
primero, *resto = nums  # desestructuración`,
        },
        { type: "h2", text: "Símbolos y hashes" },
        {
          type: "p",
          text: "Un `Hash` asocia claves con valores y **conserva el orden de inserción**. Las claves pueden ser cualquier objeto, pero en código idiomático se usan símbolos para datos internos y cadenas para datos externos (como JSON recién parseado). La sintaxis `{ nombre: \"Ana\" }` es azúcar para `{ :nombre => \"Ana\" }`.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `usuario = { nombre: "Ana", edad: 31, roles: [:admin] }
usuario[:nombre]          # => "Ana"
usuario[:email]           # => nil
usuario.fetch(:email)     # => KeyError (útil para detectar errores pronto)
usuario.fetch(:email, "") # => ""

# Ruby 3.4 cambió inspect: {nombre: "Ana", edad: 31, roles: [:admin]}
p usuario

usuario.each { |clave, valor| puts "#{clave}=#{valor}" }
usuario.transform_values { it.to_s }
usuario.select { |k, _| k != :roles }
usuario.slice(:nombre, :edad)        # => {nombre: "Ana", edad: 31}

# Shorthand (Ruby 3.1+): el valor sale de la variable o método del mismo nombre
x = 1; y = 2
punto = { x:, y: }                  # => {x: 1, y: 2}

# Contadores con valor por defecto
conteo = Hash.new(0)
%w[a b a].each { conteo[it] += 1 }  # => {"a" => 2, "b" => 1}`,
          caption: "En Ruby 3.4, `Hash#inspect` muestra `{clave: valor}` para símbolos y `{\"k\" => v}` para el resto.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses `Hash.new([])` para agrupar: el array por defecto es **el mismo objeto** para todas las claves, así que `h[:a] << 1` lo modifica para todas y además no guarda la clave. Usa `Hash.new { |h, k| h[k] = [] }` o, mejor, `group_by`.",
        },
        {
          type: "p",
          text: "Un error clásico al integrar con APIs es mezclar claves `:nombre` y `\"nombre\"`: son distintas. `JSON.parse(texto, symbolize_names: true)` te da símbolos y `hash.transform_keys(&:to_sym)` convierte un hash existente. En Rails verás `HashWithIndifferentAccess`, que acepta ambas, pero en Ruby puro debes ser explícito.",
        },
        { type: "h2", text: "Rangos y Set" },
        {
          type: "p",
          text: "Un `Range` representa un intervalo: `1..5` incluye el 5 y `1...5` lo excluye. Son perezosos en memoria, funcionan con fechas y letras, y los rangos sin fin (`18..`) son muy prácticos en condiciones. `Set` garantiza elementos únicos con búsqueda en tiempo constante; en Ruby 3.4 ya no necesitas `require \"set\"`.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `(1..10).step(3).to_a      # => [1, 4, 7, 10]
('a'..'e').to_a.join        # => "abcde"
(18..).cover?(42)           # => true

permitidos = Set[:admin, :editor]
permitidos.include?(:admin) # => true (O(1), a diferencia de Array#include?)`,
        },
        { type: "h2", text: "Mutación y copias" },
        {
          type: "list",
          items: [
            "Las variables guardan **referencias**: `b = a` no copia el array; ambas apuntan al mismo objeto.",
            "`dup` y `clone` hacen copias **superficiales**: los objetos internos siguen compartidos.",
            "`freeze` impide modificar un objeto; es la base de constantes seguras como `ESTADOS = %i[activo inactivo].freeze`.",
            "Prefiere métodos que devuelven un objeto nuevo (`map`, `merge`) en funciones públicas y reserva los `!` para código local y medido.",
          ],
        },
        {
          type: "p",
          text: "Para datos estructurados pequeños, considera `Data.define(:x, :y)` (Ruby 3.2+): crea objetos de valor inmutables con igualdad por contenido, mucho más claros que pasar hashes sueltos por toda la aplicación.",
        },
        {"type": "h2", "text": "Elegir la estructura correcta"},
        {"type": "p", "text": "Una regla rápida para el día a día: si el orden y las posiciones importan, usa un `Array`; si accedes por un identificador, un `Hash`; si solo preguntas '¿está o no está?', un `Set`; y si el dato tiene campos fijos y conocidos, un `Data` o una clase. Buscar con `Array#include?` en una lista de diez mil elementos dentro de un bucle convierte un algoritmo lineal en cuadrático, y es uno de los problemas de rendimiento más fáciles de evitar."},
      ],
      keyTakeaways: [
        "Los hashes conservan el orden de inserción; usa símbolos como claves internas y `fetch` para fallar pronto.",
        "`:nombre` y `\"nombre\"` son claves distintas: convierte explícitamente al integrar JSON.",
        "Evita `Hash.new([])`; usa un bloque por defecto o `group_by`.",
        "Usa `Set` para pertenencia rápida y rangos (`1..`, `1...n`) para intervalos.",
        "Asignar no copia: `dup` es superficial y `freeze` protege constantes.",
      ],
    },
    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "ruby-enumerable-a-fondo",
      title: "Enumerable a fondo: map, reduce, each_with_object y lazy",
      summary:
        "Aprende a transformar colecciones como un rubyista: map, select, reduce, group_by, tally, each_slice, enumeradores perezosos y cuándo usar cada uno.",
      skillId: "ruby",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "`Enumerable` es un módulo que aporta más de cincuenta métodos a cualquier clase que defina `each`. Array, Hash, Range y Set lo incluyen, y tus propias clases también pueden hacerlo. Dominarlo es la diferencia entre escribir Ruby y escribir Java con sintaxis de Ruby.",
        },
        { type: "h2", text: "Los métodos que usarás todos los días" },
        {
          type: "code",
          lang: "ruby",
          code: `pedidos = [
  { cliente: "ana",  total: 120, estado: :pagado },
  { cliente: "beto", total: 40,  estado: :pendiente },
  { cliente: "ana",  total: 60,  estado: :pagado },
]

pagados = pedidos.select { it[:estado] == :pagado }
totales = pagados.map { it[:total] }             # => [120, 60]
pagados.sum { it[:total] }                       # => 180
pedidos.find { it[:total] > 100 }                # primer elemento o nil
pedidos.any? { it[:estado] == :pendiente }       # => true
pedidos.partition { it[:total] >= 50 }           # => [[grandes], [chicos]]
pedidos.group_by { it[:cliente] }                # => {"ana" => [...], "beto" => [...]}
pedidos.map { it[:cliente] }.tally               # => {"ana" => 2, "beto" => 1}
pedidos.max_by { it[:total] }                    # el pedido de 120
pedidos.sort_by { [-it[:total], it[:cliente]] }  # orden por varias claves
pedidos.sum { it[:total] }.fdiv(pedidos.size)    # promedio como Float`,
          caption: "Encadena operaciones pequeñas y con nombre en lugar de un bucle con cinco variables.",
        },
        { type: "h2", text: "reduce y each_with_object" },
        {
          type: "p",
          text: "`reduce` (alias `inject`) combina los elementos en un acumulador. Es ideal para operaciones matemáticas, pero cuando el acumulador es un hash o un array que vas llenando, `each_with_object` es más claro: no tienes que acordarte de devolver el acumulador en cada iteración, un error muy común con `reduce`.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `[1, 2, 3, 4].reduce(:+)           # => 10
[1, 2, 3, 4].reduce(1) { |acc, x| acc * x }  # => 24

# Índice por id: each_with_object devuelve el objeto acumulado
por_cliente = pedidos.each_with_object(Hash.new(0)) do |p, acc|
  acc[p[:cliente]] += p[:total]
end
# => {"ana" => 180, "beto" => 40}

# Alternativas más directas cuando existen
pedidos.to_h { [it[:cliente], it[:total]] }
pedidos.sum { it[:total] }`,
        },
        { type: "h2", text: "Iterar por grupos y ventanas" },
        {
          type: "list",
          items: [
            "`each_slice(100)` procesa en lotes: perfecto para inserciones masivas o llamadas a APIs con límite.",
            "`each_cons(2)` produce ventanas deslizantes: `[1,2,3].each_cons(2).to_a` da `[[1,2],[2,3]]`.",
            "`chunk_while` y `slice_when` agrupan elementos consecutivos según una condición entre vecinos.",
            "`each_with_index` y `with_index(1)` te dan el índice, empezando donde quieras.",
            "`zip` combina colecciones en paralelo y `flat_map` aplana un nivel tras mapear.",
          ],
        },
        {
          type: "code",
          lang: "ruby",
          code: `[1, 2, 3, 7, 8, 10].slice_when { |a, b| b != a + 1 }.to_a
# => [[1, 2, 3], [7, 8], [10]]

%w[ana beto].each.with_index(1) { |n, i| puts "#{i}. #{n}" }`,
        },
        { type: "h2", text: "Enumeradores y evaluación perezosa" },
        {
          type: "p",
          text: "Si llamas a `map` o `each` sin bloque obtienes un `Enumerator`, un objeto que sabe iterar pero aún no lo hizo. Con `.lazy` encadenas transformaciones que solo se calculan cuando pides resultados, lo que permite trabajar con colecciones enormes o infinitas, como las líneas de un archivo de varios gigas.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `(1..Float::INFINITY).lazy
  .map { it * it }
  .select(&:even?)
  .first(3)                 # => [4, 16, 36]

File.foreach("access.log").lazy
  .select { it.include?(" 500 ") }
  .first(10)                # no lee el archivo entero`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para incluir Enumerable en tu clase basta con `include Enumerable` y definir `each` que haga `yield` de cada elemento. Si además defines `<=>` en los elementos, obtienes `sort`, `min` y `max` gratis.",
        },
        { type: "h2", text: "Trade-offs de rendimiento" },
        {
          type: "p",
          text: "Cada paso de una cadena eager crea un array intermedio. Para colecciones de cientos de elementos no importa y la claridad gana. Para millones, considera `lazy`, combinar pasos (`sum` con bloque en vez de `map` más `sum`) o `filter_map`, que filtra y transforma en una sola pasada. Y mide con `benchmark-ips` antes de optimizar: YJIT en Ruby 3.4 acelera mucho los bloques simples y la intuición suele fallar.",
        },
        {"type": "h2", "text": "Errores comunes"},
        {"type": "list", "items": ["Usar `each` para construir un array nuevo con `<<`: casi siempre es un `map`, `select` o `filter_map` disfrazado.", "Llamar a `count` sin bloque sobre un enumerador perezoso infinito: se queda iterando para siempre.", "Mutar la colección mientras la recorres con `each`: el resultado es impredecible; construye una nueva o itera sobre una copia."]},
      ],
      keyTakeaways: [
        "Cualquier clase con `each` e `include Enumerable` obtiene decenas de métodos.",
        "Prefiere `each_with_object` a `reduce` cuando el acumulador es un hash o array.",
        "`tally`, `group_by`, `partition`, `sum` y `filter_map` reemplazan bucles manuales.",
        "Sin bloque, los iteradores devuelven un `Enumerator`; con `.lazy` procesas datos enormes o infinitos.",
        "Mide antes de optimizar; la claridad suele valer más que un array intermedio.",
      ],
    },
    {
      slug: "ruby-clases-modulos-y-mixins",
      title: "Clases, módulos y mixins en Ruby",
      summary:
        "Modela tu dominio con clases, attr_accessor, visibilidad, herencia y módulos como mixins; entiende include, extend, prepend y el orden de búsqueda.",
      skillId: "ruby",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Ruby es orientado a objetos de verdad, pero su estilo favorece la **composición mediante módulos** sobre las jerarquías profundas. En esta lección vas a ver cómo definir clases idiomáticas y cómo compartir comportamiento sin herencia múltiple.",
        },
        { type: "h2", text: "Una clase idiomática" },
        {
          type: "code",
          lang: "ruby",
          code: `# frozen_string_literal: true

class Cuenta
  include Comparable

  attr_reader :titular, :saldo

  def initialize(titular, saldo: 0)
    raise ArgumentError, "saldo negativo" if saldo.negative?

    @titular = titular
    @saldo = saldo
  end

  def depositar(monto)
    validar!(monto)
    @saldo += monto
    self            # permite encadenar
  end

  def <=>(otra) = saldo <=> otra.saldo   # método de una línea (Ruby 3.0+)

  def to_s = "#{titular}: #{saldo}"

  private

  def validar!(monto)
    raise ArgumentError, "monto inválido" unless monto.positive?
  end
end

a = Cuenta.new("Ana", saldo: 100)
b = Cuenta.new("Beto").depositar(50)
[a, b].max.titular   # => "Ana" (gracias a Comparable y <=>)`,
          caption: "Argumentos con nombre, attr_reader, métodos privados y Comparable.",
        },
        {
          type: "list",
          items: [
            "`attr_reader`, `attr_writer` y `attr_accessor` generan getters y setters; expón solo lo necesario.",
            "`private` afecta a los métodos definidos después; los privados se llaman sin receptor explícito (o con `self.`).",
            "`protected` permite que otras instancias de la misma clase llamen al método, útil en comparaciones.",
            "Los métodos de clase se definen con `def self.crear` y son ideales para constructores con nombre.",
            "Define `to_s` para mostrar y `inspect` para depurar; `==`, `eql?` y `hash` si el objeto es un valor que irá en hashes o sets.",
          ],
        },
        { type: "h2", text: "Herencia simple y super" },
        {
          type: "p",
          text: "Ruby solo permite heredar de una clase. `super` sin paréntesis reenvía los mismos argumentos que recibió el método actual; `super()` con paréntesis vacíos no envía ninguno. Esta sutileza causa errores frecuentes en `initialize`. Usa herencia cuando exista una relación real 'es un' y el padre esté diseñado para extenderse; en el resto de casos, módulos o composición.",
        },
        { type: "h2", text: "Módulos: espacios de nombres y mixins" },
        {
          type: "p",
          text: "Un `module` no se puede instanciar. Sirve para dos cosas: agrupar constantes y clases bajo un **espacio de nombres** (`Pagos::Stripe::Cliente`) y empaquetar métodos para mezclarlos en clases como **mixins**. Hay tres formas de mezclar y cada una inserta el módulo en un lugar distinto de la cadena de búsqueda de métodos.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `module Auditable
  def auditar(accion) = registro << "#{self.class.name}: #{accion}"
  def registro = (@registro ||= [])
end

module Logueado
  def depositar(monto)
    puts "depositando #{monto}"
    super                       # llama al depositar original de la clase
  end
end

module Fabrica
  def demo = new("Demo", saldo: 10)
end

class Cuenta
  include Auditable   # métodos de instancia; se busca DESPUÉS de la clase
  prepend Logueado    # se busca ANTES de la clase: ideal para envolver
  extend Fabrica      # métodos de clase: Cuenta.demo
end

Cuenta.ancestors
# => [Logueado, Cuenta, Auditable, Comparable, Object, Kernel, BasicObject]`,
        },
        {
          type: "callout",
          tone: "info",
          text: "`ancestors` muestra el **method lookup path**: Ruby busca el método en ese orden y ejecuta el primero que encuentra. Cuando algo 'no llama a tu método', imprime `ancestors` y `method(:nombre).owner` para ver quién lo está resolviendo.",
        },
        { type: "h2", text: "Duck typing y diseño" },
        {
          type: "p",
          text: "En Ruby importa lo que un objeto **responde**, no su clase. Un método que recibe 'algo que tenga `each`' funciona con arrays, sets, enumeradores o tus propias colecciones. Evita los `if obj.is_a?(Array)` encadenados; define una interfaz por convención y deja que cada objeto la implemente. Si quieres documentar tipos, existen RBS (incluido con Ruby) y Sorbet, que añaden verificación estática sin cambiar el lenguaje.",
        },
        {
          type: "p",
          text: "Un buen criterio de diseño: clases pequeñas con una responsabilidad, módulos para capacidades transversales (auditar, serializar, comparar) y objetos de valor con `Data.define` para conceptos inmutables como dinero o coordenadas. Evita los mixins que dependen de variables de instancia ocultas de la clase anfitriona: crean acoplamiento invisible.",
        },
        {"type": "h2", "text": "Errores comunes"},
        {"type": "list", "items": ["Exponer `attr_accessor` para todo: cualquier código podrá cambiar el estado sin pasar por tus validaciones. Empieza con `attr_reader` y agrega métodos con intención (`depositar`, `cancelar!`).", "Usar variables de clase `@@` en jerarquías: son compartidas entre la clase padre y todas las hijas, lo que provoca efectos sorprendentes. Prefiere variables de instancia de la clase o constantes.", "Definir `==` sin `hash` y `eql?`: los objetos 'iguales' no se comportarán como tales dentro de un `Hash` o un `Set`."]},
      ],
      keyTakeaways: [
        "Usa `attr_reader`, argumentos con nombre y `private` para clases claras y con poca superficie.",
        "`super` sin paréntesis reenvía los argumentos; `super()` no envía ninguno.",
        "`include` agrega métodos de instancia, `extend` métodos de clase y `prepend` envuelve métodos existentes.",
        "`ancestors` revela el orden de búsqueda de métodos y es clave para depurar mixins.",
        "Diseña con duck typing: importa a qué mensajes responde un objeto, no su clase.",
      ],
    },
    {
      slug: "ruby-excepciones-y-manejo-de-errores",
      title: "Excepciones y manejo de errores en Ruby",
      summary:
        "Lanza, rescata y diseña excepciones en Ruby: jerarquía StandardError, ensure, retry, errores propios y por qué nunca rescatar Exception.",
      skillId: "ruby",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un sistema en producción no se mide por cuántos errores evita, sino por cómo se comporta cuando inevitablemente ocurren. Ruby usa excepciones para señalar condiciones anómalas, y un buen diseño de errores hace que tu código sea más fácil de depurar, de monitorear y de mantener.",
        },
        { type: "h2", text: "raise, rescue, else y ensure" },
        {
          type: "code",
          lang: "ruby",
          code: `def leer_config(ruta)
  contenido = File.read(ruta)
  JSON.parse(contenido, symbolize_names: true)
rescue Errno::ENOENT
  warn "No existe #{ruta}; uso valores por defecto"
  {}
rescue JSON::ParserError => e
  raise ConfigInvalida, "#{ruta}: #{e.message}"   # traduce el error de bajo nivel
else
  # solo corre si no hubo excepción
ensure
  # SIEMPRE corre: liberar recursos, métricas, etc.
end`,
          caption: "Un método completo actúa como bloque begin implícito.",
        },
        {
          type: "p",
          text: "El cuerpo de un método, de un bloque `do ... end` y de una clase admite `rescue` directamente, sin `begin`. Los `rescue` se evalúan en orden, así que coloca las excepciones más específicas primero. `ensure` se ejecuta pase lo que pase, incluso si hay un `return`, y es el lugar para cerrar conexiones o liberar locks.",
        },
        { type: "h2", text: "La jerarquía y la regla de oro" },
        {
          type: "list",
          items: [
            "`Exception` es la raíz. Debajo están `StandardError` (errores de aplicación) y otras como `Interrupt`, `SystemExit`, `NoMemoryError` y `SignalException`.",
            "Un `rescue` sin clase captura `StandardError` y sus subclases, que es lo correcto en casi todos los casos.",
            "**Nunca** rescates `Exception`: atraparías `Ctrl+C`, `exit` y señales del sistema, y tu proceso dejaría de apagarse correctamente.",
            "Tus errores propios deben heredar de `StandardError` (o de una clase base de tu librería que herede de él).",
          ],
        },
        {
          type: "code",
          lang: "ruby",
          code: `module Pagos
  class Error < StandardError; end
  class TarjetaRechazada < Error
    attr_reader :codigo
    def initialize(codigo)
      @codigo = codigo
      super("Tarjeta rechazada (#{codigo})")
    end
  end
  class TiempoAgotado < Error; end
end

begin
  cobrar(pedido)
rescue Pagos::TarjetaRechazada => e
  notificar_cliente(e.codigo)
rescue Pagos::Error => e
  Rails.logger.error(e.full_message)  # cualquier otro error de pagos
end`,
          caption: "Una clase base por librería permite rescatar todos sus errores de una vez.",
        },
        { type: "h2", text: "retry con límite y causa original" },
        {
          type: "p",
          text: "`retry` vuelve a ejecutar el bloque `begin` desde el principio. Úsalo solo para errores transitorios (timeouts, conexiones reiniciadas), siempre con un contador y espera exponencial; un `retry` sin límite es un bucle infinito esperando ocurrir. Cuando lanzas una excepción dentro de un `rescue`, Ruby guarda la original en `e.cause`, así que no pierdes información al traducir errores.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `intentos = 0
begin
  intentos += 1
  cliente_http.get("/precios")
rescue Net::ReadTimeout, Errno::ECONNRESET
  raise if intentos >= 3
  sleep(0.2 * 2**intentos)   # backoff exponencial
  retry
end`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita `rescue => e; nil` o el modificador `valor = algo rescue nil`: silencian errores reales, incluidos `NoMethodError` por bugs tuyos. Si decides ignorar un error, rescata la clase exacta y registra por qué.",
        },
        { type: "h2", text: "Excepciones o valores de retorno" },
        {
          type: "p",
          text: "Las excepciones son para lo **excepcional**. Si un usuario no existe y es un caso esperado, devolver `nil` o un objeto resultado es más claro y barato que lanzar. La biblioteca estándar sigue esta convención con pares de métodos: `find_by` frente a `find!` en Rails, `Integer(\"x\", exception: false)` frente a `Integer(\"x\")`, o `fetch` frente a `[]`. Ofrece tú también la variante con `!` que lanza para que quien llama elija.",
        },
        {
          type: "p",
          text: "En producción, cada excepción no rescatada debe llegar a un servicio de monitoreo (Sentry, Honeybadger, AppSignal) con contexto: usuario, request id y parámetros filtrados. Y usa `e.full_message` o `e.backtrace` en los logs; el mensaje solo rara vez basta para reproducir el problema.",
        },
        {"type": "h2", "text": "Errores comunes"},
        {"type": "list", "items": ["Usar excepciones para el flujo normal, como cortar un bucle: es lento y confuso; usa `break`, `throw/catch` o valores de retorno.", "Perder el backtrace al relanzar con `raise e.message`: crea un error nuevo sin la traza original. Usa `raise` sin argumentos para relanzar la misma excepción.", "Rescatar demasiado código en un solo bloque: limita el `begin` a la línea que puede fallar para no ocultar errores de otras partes."]},
        {"type": "p", "text": "Finalmente, recuerda que `Timeout.timeout` interrumpe el código en cualquier punto, incluso dentro de un `ensure`, y puede dejar conexiones o locks a medio liberar. Prefiere los timeouts nativos de cada cliente (`open_timeout` y `read_timeout` en `Net::HTTP`, `statement_timeout` en PostgreSQL), que fallan de forma limpia y predecible."},
      ],
      keyTakeaways: [
        "`rescue` sin clase captura `StandardError`; nunca rescates `Exception`.",
        "Crea una jerarquía de errores propia con una clase base por librería o dominio.",
        "`ensure` siempre se ejecuta: úsalo para liberar recursos.",
        "Usa `retry` solo con límite de intentos y backoff para errores transitorios.",
        "Reserva las excepciones para lo excepcional y ofrece variantes `!` cuando tenga sentido.",
      ],
    },
    {
      slug: "ruby-gems-y-bundler",
      title: "Gems y Bundler: dependencias en Ruby",
      summary:
        "Gestiona dependencias con RubyGems y Bundler: Gemfile, Gemfile.lock, versiones pesimistas, grupos, bundle exec y cómo publicar tu propia gem.",
      skillId: "ruby",
      level: "intermedio",
      minutes: 14,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Una **gem** es un paquete de código Ruby con metadatos, versión y dependencias. RubyGems es el sistema que las instala y rubygems.org el repositorio público. **Bundler** resuelve qué versiones exactas de todas las gems de tu proyecto son compatibles entre sí y garantiza que todo el equipo, la CI y producción usen exactamente las mismas.",
        },
        { type: "h2", text: "El Gemfile" },
        {
          type: "code",
          lang: "ruby",
          code: `# Gemfile
source "https://rubygems.org"

ruby "~> 3.4"

gem "rails", "~> 8.0"
gem "pg", "~> 1.5"
gem "puma", ">= 6.0"
gem "faraday", "~> 2.12", require: false   # se carga manualmente

group :development, :test do
  gem "rspec-rails", "~> 7.0"
  gem "debug", platforms: %i[mri windows]
end

group :test do
  gem "webmock"
end`,
          caption: "Declara intenciones de versión; el lockfile fija las versiones reales.",
        },
        { type: "h2", text: "Restricciones de versión" },
        {
          type: "list",
          items: [
            "`\"~> 2.12\"` es el **operador pesimista**: permite `>= 2.12` y `< 3.0`. Es la opción habitual porque acepta mejoras compatibles según SemVer.",
            "`\"~> 2.12.1\"` es más estricto: `>= 2.12.1` y `< 2.13`, solo parches.",
            "`\">= 6.0\"` sin tope es arriesgado: una versión mayor futura puede romper tu app al actualizar.",
            "Sin restricción, Bundler toma la última compatible con el resto; aceptable para gems de desarrollo.",
          ],
        },
        { type: "h2", text: "Gemfile.lock y los comandos clave" },
        {
          type: "p",
          text: "Al ejecutar `bundle install`, Bundler resuelve el grafo de dependencias y escribe `Gemfile.lock` con la versión exacta de cada gem, incluidas las transitivas. **En aplicaciones, el lockfile se versiona siempre**: es lo que garantiza builds reproducibles. En gems (librerías) la convención moderna también es versionarlo para la CI, aunque no se publica con la gem.",
        },
        {
          type: "code",
          lang: "bash",
          code: `bundle install              # instala según el lockfile (o lo crea)
bundle add sidekiq          # agrega al Gemfile e instala
bundle update faraday       # actualiza solo esa gem (y lo mínimo necesario)
bundle outdated             # qué gems tienen versiones nuevas
bundle exec rspec           # ejecuta con las versiones del lockfile
bundle config set --local deployment true   # en CI/producción: lockfile congelado`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita `bundle update` sin argumentos en un proyecto grande: actualiza todo a la vez y si algo se rompe no sabrás qué fue. Actualiza gem por gem, lee el CHANGELOG de las versiones mayores y deja que herramientas como Dependabot o Renovate abran PRs pequeños.",
        },
        {
          type: "p",
          text: "`bundle exec` importa: sin él, un ejecutable como `rspec` podría resolverse a una versión instalada globalmente distinta de la del lockfile. Rails genera binstubs en `bin/` (`bin/rails`, `bin/rspec`) que ya cargan Bundler. Desde Ruby 3.4, varias librerías que antes eran parte de la biblioteca estándar, como `base64`, `bigdecimal`, `csv` y `mutex_m`, pasaron a ser **bundled gems**: si las usas, decláralas en tu Gemfile o Bundler emitirá errores al cargarlas.",
        },
        { type: "h2", text: "Crear y publicar una gem" },
        {
          type: "code",
          lang: "ruby",
          code: `# mi_gem.gemspec (generado con: bundle gem mi_gem)
Gem::Specification.new do |spec|
  spec.name          = "mi_gem"
  spec.version       = MiGem::VERSION
  spec.summary       = "Formatea montos en varias monedas"
  spec.required_ruby_version = ">= 3.2"
  spec.files         = Dir["lib/**/*.rb"]
  spec.add_dependency "bigdecimal", "~> 3.1"
  spec.metadata["rubygems_mfa_required"] = "true"
end`,
        },
        {
          type: "p",
          text: "En el gemspec, las dependencias se declaran con rangos amplios para no forzar versiones a tus usuarios, y las de desarrollo van en el Gemfile. Publica con `gem build` y `gem push`, o mejor con **trusted publishing** desde GitHub Actions, que evita guardar API keys. Activa MFA en tu cuenta de rubygems.org.",
        },
        { type: "h2", text: "Seguridad de la cadena de suministro" },
        {
          type: "p",
          text: "Cada gem es código de terceros que se ejecuta con todos tus permisos. Antes de agregar una, revisa su mantenimiento, descargas y dependencias transitivas. Ejecuta `bundle audit` (gem `bundler-audit`) en la CI para detectar versiones con CVE conocidos, y desconfía de nombres parecidos a gems populares: el typosquatting es un ataque real en rubygems.org.",
        },
        {"type": "p", "text": "Un último consejo práctico: cuando una gem cause problemas, `bundle info nombre` te dice qué versión está activa y dónde vive su código, y `bundle open nombre` lo abre en tu editor. Leer el código fuente de tus dependencias es una habilidad de senior y en Ruby es especialmente fácil porque las gems son, en su mayoría, archivos `.rb` legibles."},
      ],
      keyTakeaways: [
        "Bundler resuelve versiones compatibles y `Gemfile.lock` las fija para todos los entornos.",
        "El operador pesimista `~>` es la forma habitual de aceptar solo cambios compatibles.",
        "Usa `bundle exec` o binstubs para ejecutar con las versiones del lockfile.",
        "Actualiza gem por gem y audita vulnerabilidades con `bundle audit` en la CI.",
        "En Ruby 3.4 algunas librerías estándar son bundled gems y deben declararse en el Gemfile.",
      ],
    },
    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "ruby-metaprogramacion",
      title: "Metaprogramación en Ruby: define_method, method_missing y hooks",
      summary:
        "Descubre cómo Ruby genera código en tiempo de ejecución: send, define_method, method_missing, refinements y hooks, con sus riesgos y buenas prácticas.",
      skillId: "ruby",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La metaprogramación es escribir código que escribe o modifica código mientras el programa corre. En Ruby es natural porque las clases están **abiertas**, los métodos se pueden definir dinámicamente y el propio intérprete expone hooks para reaccionar a eventos como 'alguien incluyó este módulo'. Es lo que hace posible `has_many` en Rails o `let` en RSpec.",
        },
        { type: "h2", text: "Clases abiertas y self" },
        {
          type: "p",
          text: "Dentro del cuerpo de una clase, `self` es la propia clase, así que una línea como `attr_reader :nombre` no es sintaxis especial: es una llamada a un método de clase que define otros métodos. Entender quién es `self` en cada punto es la clave de toda la metaprogramación. También puedes reabrir cualquier clase, incluso `String`, para agregar métodos; esto se llama **monkey patching** y es peligroso en código compartido.",
        },
        { type: "h2", text: "send, public_send y define_method" },
        {
          type: "code",
          lang: "ruby",
          code: `class Pedido
  ESTADOS = %i[pendiente pagado enviado cancelado].freeze

  attr_reader :estado

  def initialize = @estado = :pendiente

  # Genera pendiente?, pagado?, ... y marcar_pagado!, ...
  ESTADOS.each do |e|
    define_method(:"#{e}?") { estado == e }
    define_method(:"marcar_#{e}!") { @estado = e; self }
  end
end

p = Pedido.new.marcar_pagado!
p.pagado?                 # => true
p.public_send(:enviado?)  # => false (respeta la visibilidad)
p.send(:initialize)       # send puede llamar métodos privados: cuidado`,
          caption: "define_method crea métodos con closures; aquí cada método recuerda su estado e.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca pases datos del usuario a `send`, `public_send`, `constantize` o `instance_variable_get`. `obj.send(params[:accion])` permite a un atacante invocar cualquier método, incluidos `system` o `eval` heredados de Kernel. Usa una lista blanca explícita.",
        },
        { type: "h2", text: "method_missing y respond_to_missing?" },
        {
          type: "p",
          text: "Cuando Ruby no encuentra un método en toda la cadena de ancestros, llama a `method_missing`. Sobrescribirlo permite responder a mensajes arbitrarios, como un objeto de configuración que expone `config.timeout` a partir de un hash. Si lo haces, implementa siempre `respond_to_missing?` para que `respond_to?` y `method` digan la verdad, y llama a `super` para los nombres que no manejas.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `class Config
  def initialize(datos) = @datos = datos.transform_keys(&:to_sym)

  def method_missing(nombre, *args)
    return @datos.fetch(nombre) if @datos.key?(nombre) && args.empty?
    super
  end

  def respond_to_missing?(nombre, incluir_privados = false)
    @datos.key?(nombre) || super
  end
end

c = Config.new("timeout" => 5)
c.timeout              # => 5
c.respond_to?(:timeout) # => true
c.retries              # => NoMethodError, como debe ser`,
        },
        {
          type: "p",
          text: "`method_missing` es más lento que un método real y oculta la interfaz a herramientas y lectores. Si conoces los nombres de antemano, genera métodos con `define_method` al inicializar: obtienes la misma ergonomía con mejor rendimiento y errores más claros.",
        },
        { type: "h2", text: "Hooks y class macros" },
        {
          type: "code",
          lang: "ruby",
          code: `module Validable
  def self.included(base)        # hook: se ejecuta al hacer include
    base.extend(ClassMethods)
  end

  module ClassMethods
    def validates_presence_of(*campos)
      (@validaciones ||= []).concat(campos)
    end

    def validaciones = @validaciones || []
  end

  def valido?
    self.class.validaciones.all? { !public_send(it).nil? }
  end
end

class Usuario
  include Validable
  attr_accessor :email
  validates_presence_of :email   # una 'macro' de clase, al estilo Rails
end`,
        },
        {
          type: "list",
          items: [
            "Otros hooks útiles: `inherited` (alguien heredó de mi clase), `extended`, `prepended` y `method_added`.",
            "`ActiveSupport::Concern` en Rails empaqueta este patrón `included` + `ClassMethods`.",
            "`instance_eval` y `class_eval` ejecutan un bloque con otro `self`: así funcionan los DSL de configuración.",
          ],
        },
        { type: "h2", text: "Refinements: monkey patching con alcance" },
        {
          type: "p",
          text: "Si de verdad necesitas agregar métodos a una clase ajena, los **refinements** limitan el cambio al archivo o módulo que hace `using`. Así evitas que tu `String#to_slug` colisione con el de otra gem. Son menos usados de lo que deberían precisamente porque mucha gente no los conoce.",
        },
        {
          type: "p",
          text: "La regla final: la metaprogramación es una herramienta para **librerías y frameworks**, donde elimina repetición para miles de usuarios. En código de aplicación, el código explícito y aburrido suele ser mejor: se lee, se busca con grep y lo entiende quien llegue al equipo el lunes.",
        },
        {"type": "p", "text": "Para depurar código metaprogramado, apóyate en la introspección: `obj.method(:nombre).source_location` te dice en qué archivo y línea se definió un método, `Clase.instance_methods(false)` lista solo los propios y `obj.singleton_methods` muestra los definidos sobre un objeto concreto. Con estas tres herramientas, la 'magia' de cualquier framework deja de ser misteriosa."},
      ],
      keyTakeaways: [
        "Entender quién es `self` en cada contexto es la base de la metaprogramación.",
        "`define_method` genera métodos con closures; prefiérelo a `method_missing` si conoces los nombres.",
        "Con `method_missing` implementa siempre `respond_to_missing?` y llama a `super`.",
        "Nunca pases entrada del usuario a `send` o `constantize`; usa listas blancas.",
        "Usa refinements en lugar de monkey patching global y reserva la magia para librerías.",
      ],
    },
    {
      slug: "ruby-pattern-matching",
      title: "Pattern matching en Ruby con case/in",
      summary:
        "Usa el pattern matching de Ruby para desestructurar hashes y arrays, validar JSON, aplicar guardas y hacer coincidir tus propias clases con deconstruct.",
      skillId: "ruby",
      level: "avanzado",
      minutes: 16,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Desde Ruby 3.0 el pattern matching es estable y se ha convertido en una herramienta excelente para trabajar con datos estructurados: respuestas de APIs, eventos de colas, comandos de un CLI. En lugar de una cascada de `if hash[:tipo] == ... && hash[:datos].is_a?(Hash)`, describes la **forma** que esperas y Ruby comprueba y extrae los valores en un solo paso.",
        },
        { type: "h2", text: "case/in frente a case/when" },
        {
          type: "p",
          text: "`case/when` compara con `===`. `case/in` va más allá: compara estructura, extrae variables y, si ningún patrón coincide y no hay `else`, lanza `NoMatchingPatternError`. Ese comportamiento es deliberado: obliga a manejar todos los casos o a decidir explícitamente qué hacer con lo desconocido.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `def procesar(evento)
  case evento
  in { tipo: "pago", monto: Integer => monto, moneda: "USD" | "EUR" => moneda }
    "Pago de #{monto} #{moneda}"
  in { tipo: "pago", monto: Integer => monto } if monto > 10_000
    "Pago grande en moneda local: revisar"
  in { tipo: "reembolso", pedido: { id: String => id } }
    "Reembolso del pedido #{id}"
  in { tipo: String => tipo }
    "Evento desconocido: #{tipo}"
  end
end

procesar({ tipo: "pago", monto: 50, moneda: "EUR", extra: true })
# => "Pago de 50 EUR"   (las claves extra se ignoran en patrones de hash)`,
          caption: "Patrones de hash, alternativas con |, bindings con => y guardas con if.",
        },
        { type: "h2", text: "Los tipos de patrón" },
        {
          type: "list",
          items: [
            "**Valor**: cualquier objeto que responda a `===`: literales, clases (`Integer`), rangos (`1..10`) y regex (`/\\A\\d+\\z/`).",
            "**Array**: `[x, y]` exige exactamente dos elementos; `[primero, *resto]` captura el resto; `[*, 3, *]` busca un elemento en cualquier posición (find pattern).",
            "**Hash**: `{ nombre: String }` coincide aunque haya claves extra; `**nil` exige que no haya más y `**resto` las captura.",
            "**Binding**: `Integer => n` comprueba y asigna; un identificador suelto como `x` asigna cualquier valor.",
            "**Pin**: `^variable` compara con el valor de una variable existente en lugar de reasignarla; `^(expresion)` funciona con expresiones.",
            "**Alternativa**: `:ok | :aceptado`; no puede combinarse con bindings dentro de las alternativas.",
          ],
        },
        {
          type: "code",
          lang: "ruby",
          code: `esperado = 200
case respuesta
in { status: ^esperado, body: }       # body: sin valor captura en una variable 'body'
  usar(body)
in { status: 400..499 => s }
  raise ClienteError, "HTTP #{s}"
end

# Forma de una línea
config = { db: { user: "app", port: 5432 } }
config => { db: { user:, port: } }    # lanza si no coincide; asigna user y port
puts "#{user}@#{port}"

if config in { db: { ssl: true } }    # devuelve true/false, no lanza
  activar_tls
end`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Las claves de los patrones de hash deben ser **símbolos**. Si recibes JSON, parsea con `JSON.parse(cuerpo, symbolize_names: true)` antes de hacer pattern matching, o ningún patrón coincidirá.",
        },
        { type: "h2", text: "Tus propias clases: deconstruct y deconstruct_keys" },
        {
          type: "p",
          text: "Cualquier objeto puede participar en el pattern matching. Para patrones de array, implementa `deconstruct` devolviendo un array; para patrones de hash, `deconstruct_keys(keys)` devolviendo un hash. El argumento `keys` te dice qué claves pide el patrón, para que puedas calcular solo esas si son costosas. `Data.define` y `Struct` ya los implementan.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `Punto = Data.define(:x, :y)

def cuadrante(p)
  case p
  in Punto[x: 0, y: 0] then :origen
  in Punto[x: Integer => x, y:] if x.positive? && y.positive? then :primero
  in Punto(x, y) if x.negative? then :izquierda   # patrón de array vía deconstruct
  in Punto then :otro
  end
end

cuadrante(Punto.new(x: 2, y: 3))   # => :primero`,
        },
        { type: "h2", text: "Cuándo usarlo y cuándo no" },
        {
          type: "p",
          text: "Brilla al validar y desestructurar entradas heterogéneas: webhooks, mensajes de colas, ASTs, comandos. No lo uses para reemplazar un simple `if x > 0`, ni como sustituto de polimorfismo: si estás haciendo `case` sobre el tipo de tus propios objetos de dominio en diez lugares, probablemente esos objetos deberían tener un método. Tampoco es un validador completo: para formularios complejos, librerías como `dry-validation` dan mensajes de error mejores.",
        },
      ],
      keyTakeaways: [
        "`case/in` compara estructura y extrae valores; sin coincidencia ni `else` lanza `NoMatchingPatternError`.",
        "Los patrones de hash ignoran claves extra; usa `**nil` para exigir exactitud.",
        "`^variable` fija un valor existente; `Clase => nombre` comprueba y asigna.",
        "`expr => patron` lanza si no coincide y `expr in patron` devuelve un booleano.",
        "Implementa `deconstruct` y `deconstruct_keys` para que tus clases participen.",
      ],
    },
    {
      slug: "ruby-concurrencia-fibers-y-ractors",
      title: "Concurrencia en Ruby: GVL, threads, fibers y Ractors",
      summary:
        "Entiende el GVL de Ruby y elige bien entre threads, fibers con Fiber Scheduler y Ractors para paralelismo real, con ejemplos y trade-offs.",
      skillId: "ruby",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La concurrencia en Ruby tiene fama de complicada por un componente del intérprete CRuby: el **GVL** (Global VM Lock). Entender qué bloquea y qué no te permite elegir la herramienta correcta en vez de reescribir en otro lenguaje algo que Ruby hace bien.",
        },
        { type: "h2", text: "El GVL en una frase" },
        {
          type: "p",
          text: "En CRuby, dentro de un mismo Ractor, **solo un thread ejecuta código Ruby a la vez**. Pero el GVL se libera durante operaciones de E/S bloqueantes (red, disco, `sleep`) y en algunas extensiones nativas. Consecuencia: los threads aceleran mucho el trabajo **limitado por E/S** (llamar APIs, consultar bases de datos) y casi nada el trabajo **limitado por CPU** (calcular, parsear, comprimir).",
        },
        { type: "h2", text: "Threads para E/S" },
        {
          type: "code",
          lang: "ruby",
          code: `require "net/http"

urls = %w[https://api.ejemplo.com/a https://api.ejemplo.com/b]
resultados = Queue.new

hilos = urls.map do |url|
  Thread.new do
    resp = Net::HTTP.get_response(URI(url))
    resultados << [url, resp.code]
  rescue => e
    resultados << [url, e.class.name]
  end
end
hilos.each(&:join)

# Estado compartido: protégelo con Mutex
contador = 0
candado = Mutex.new
10.times.map { Thread.new { 1000.times { candado.synchronize { contador += 1 } } } }.each(&:join)`,
          caption: "Queue es thread-safe; cualquier otro estado compartido necesita un Mutex.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El GVL **no** hace tu código thread-safe. `contador += 1` son varias operaciones y un cambio de thread entre ellas pierde incrementos. Usa `Mutex`, `Queue` o estructuras de `concurrent-ruby`, y evita las variables de clase y los memoizadores `||=` compartidos entre threads.",
        },
        { type: "h2", text: "Fibers y el Fiber Scheduler" },
        {
          type: "p",
          text: "Un `Fiber` es una corrutina: una unidad de ejecución ligera que se pausa y reanuda de forma cooperativa. Desde Ruby 3.0, el **Fiber Scheduler** permite que las operaciones de E/S estándar cedan el control automáticamente, así que miles de fibers pueden esperar respuestas de red en un solo thread sin cambiar el código de E/S. La gem `async` implementa ese scheduler y servidores como Falcon lo aprovechan.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `# Fiber básico: generador manual
gen = Fiber.new do
  3.times { |i| Fiber.yield i }
  :fin
end
gen.resume  # => 0
gen.resume  # => 1

# Con la gem async: 100 peticiones concurrentes en un solo thread
require "async"
require "net/http"

Async do |tarea|
  respuestas = 100.times.map do |i|
    tarea.async { Net::HTTP.get(URI("https://api.ejemplo.com/items/#{i}")) }
  end.map(&:wait)
end`,
        },
        {
          type: "p",
          text: "Los fibers consumen mucha menos memoria que los threads y no tienen condiciones de carrera por preempción, porque solo cambian en puntos de espera. A cambio, una operación de CPU larga bloquea a todos los demás fibers del thread.",
        },
        { type: "h2", text: "Ractors: paralelismo real" },
        {
          type: "p",
          text: "Un **Ractor** es un actor con su propio GVL, así que varios Ractors ejecutan código Ruby en paralelo en distintos núcleos. El precio es el aislamiento: los Ractors no comparten objetos mutables; se comunican enviando mensajes, y los objetos se copian o se mueven. Solo los objetos **compartibles** (inmutables y congelados en profundidad, como números, símbolos o `Ractor.make_shareable(obj)`) pueden verse desde varios.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `def primo?(n) = n > 1 && (2..Integer.sqrt(n)).none? { n % it == 0 }

rangos = [1..250_000, 250_001..500_000, 500_001..750_000, 750_001..1_000_000]
ractors = rangos.map do |r|
  Ractor.new(r) { |rango| rango.count { primo?(it) } }
end
total = ractors.sum(&:take)   # en Ruby 3.4; versiones posteriores usan Ractor#value`,
          caption: "Cada Ractor recibe su rango por argumento y trabaja en paralelo.",
        },
        {
          type: "p",
          text: "En Ruby 3.4 los Ractors siguen marcados como **experimentales**: emiten una advertencia al crearse, muchas gems no son compatibles porque usan estado global, y la API para recibir resultados ha cambiado entre versiones (`take` en 3.4, `value` y `Ractor::Port` en versiones posteriores). Úsalos para tareas de CPU aisladas y bien acotadas, no como base de una aplicación entera.",
        },
        { type: "h2", text: "Cómo elegir" },
        {
          type: "list",
          items: [
            "Muchas esperas de E/S en una app web o un worker: **threads** (Puma, Sidekiq) o **fibers** con `async`.",
            "CPU intensiva en paralelo: **procesos** (fork, Puma en modo cluster, varios workers) o Ractors si el código es aislable.",
            "Trabajo en segundo plano fiable: una cola como Sidekiq o Solid Queue, no threads sueltos que mueren con el proceso.",
            "Antes de paralelizar, perfila: activa YJIT (`RUBY_YJIT_ENABLE=1`) y elimina consultas N+1; suele rendir más que cualquier hilo.",
          ],
        },
      ],
      keyTakeaways: [
        "El GVL permite un solo thread ejecutando Ruby por Ractor, pero se libera en E/S.",
        "Threads y fibers son ideales para E/S; para CPU usa procesos o Ractors.",
        "El GVL no garantiza thread safety: protege el estado compartido con `Mutex` o `Queue`.",
        "El Fiber Scheduler y la gem `async` permiten miles de operaciones de E/S concurrentes en un thread.",
        "Los Ractors dan paralelismo real con objetos aislados, pero siguen siendo experimentales.",
      ],
    },
    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "ruby-testing-con-rspec-y-minitest",
      title: "Testing en Ruby con RSpec y Minitest",
      summary:
        "Escribe tests mantenibles en Ruby con Minitest y RSpec: estructura, matchers, dobles, let, tests de integración y una CI rápida y fiable.",
      skillId: "ruby",
      level: "intermedio",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La comunidad Ruby tiene una cultura de testing fuerte, en parte por necesidad: sin compilador que verifique tipos, los tests son tu red de seguridad para refactorizar. Hay dos frameworks dominantes: **Minitest**, incluido con Ruby y usado por defecto en Rails, y **RSpec**, con un DSL expresivo muy popular en empresas.",
        },
        { type: "h2", text: "Minitest: Ruby simple" },
        {
          type: "code",
          lang: "ruby",
          code: `# test/carrito_test.rb
require "minitest/autorun"
require_relative "../lib/carrito"

class CarritoTest < Minitest::Test
  def setup
    @carrito = Carrito.new
  end

  def test_total_vacio_es_cero
    assert_equal 0, @carrito.total
  end

  def test_aplica_descuento_por_volumen
    @carrito.agregar(precio: 100, cantidad: 10)
    assert_in_delta 900.0, @carrito.total, 0.001
  end

  def test_rechaza_cantidad_negativa
    error = assert_raises(ArgumentError) { @carrito.agregar(precio: 10, cantidad: -1) }
    assert_match(/cantidad/, error.message)
  end
end`,
          caption: "Clases y métodos normales: no hay magia que aprender.",
        },
        { type: "h2", text: "RSpec: especificaciones legibles" },
        {
          type: "code",
          lang: "ruby",
          code: `# spec/carrito_spec.rb
RSpec.describe Carrito do
  subject(:carrito) { described_class.new }

  describe "#total" do
    it "es cero cuando está vacío" do
      expect(carrito.total).to eq(0)
    end

    context "con 10 o más unidades" do
      before { carrito.agregar(precio: 100, cantidad: 10) }

      it "aplica un 10% de descuento" do
        expect(carrito.total).to be_within(0.001).of(900.0)
      end
    end
  end

  it "rechaza cantidades negativas" do
    expect { carrito.agregar(precio: 10, cantidad: -1) }
      .to raise_error(ArgumentError, /cantidad/)
  end
end`,
        },
        {
          type: "list",
          items: [
            "`describe` agrupa por unidad (clase o método) y `context` por situación ('cuando...', 'con...').",
            "`let` define valores perezosos y memorizados por ejemplo; `let!` los evalúa antes de cada test.",
            "Abusar de `let` anidados en cinco niveles hace los tests ilegibles: a veces una variable local es más clara.",
            "Cada `it` debe verificar un comportamiento; si el nombre lleva un 'y', probablemente son dos tests.",
          ],
        },
        { type: "h2", text: "Dobles de prueba con criterio" },
        {
          type: "p",
          text: "Los mocks y stubs aíslan tu código de dependencias lentas o externas. Úsalos en los **bordes** del sistema (APIs HTTP, pasarelas de pago, reloj) y no para cada colaborador interno: un test que mockea todo prueba la implementación, no el comportamiento, y se rompe con cualquier refactor. Usa `instance_double` en RSpec, que verifica que los métodos simulados existan de verdad en la clase.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `it "notifica cuando el pago falla" do
  pasarela = instance_double(Pasarela, cobrar: Resultado.fallo("sin fondos"))
  notificador = instance_double(Notificador, avisar: true)

  ProcesarPedido.new(pasarela:, notificador:).call(pedido)

  expect(notificador).to have_received(:avisar).with(pedido.cliente, /sin fondos/)
end

# Para HTTP real, bloquea la red y define respuestas
stub_request(:get, "https://api.tipo-cambio.com/usd").to_return(body: '{"eur":0.92}')`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ejecuta los tests en **orden aleatorio** (`--order random` en RSpec; Minitest ya lo hace) para detectar dependencias ocultas entre tests. Cuando uno falle de forma intermitente, reprodúcelo con la misma semilla (`--seed 1234`).",
        },
        { type: "h2", text: "La pirámide en una app Rails" },
        {
          type: "p",
          text: "Muchos tests unitarios rápidos para modelos, servicios y objetos de valor; un conjunto mediano de tests de request que verifican endpoints completos con la base de datos; y unos pocos tests de sistema con navegador (Capybara) para los flujos críticos como registro y pago. Usa factorías (`factory_bot`) o fixtures con datos mínimos, envuelve cada test en una transacción que se revierte y paraleliza la suite (`parallelize` en Rails) cuando pase de unos minutos.",
        },
        {
          type: "p",
          text: "Mide la cobertura con `simplecov`, pero no la conviertas en objetivo: 100% de cobertura con aserciones débiles no vale nada. Lo que importa es que un bug en una regla de negocio haga fallar al menos un test con un mensaje claro.",
        },
        {"type": "h2", "text": "Una CI rápida y fiable"},
        {"type": "list", "items": ["Falla el build ante cualquier test roto, advertencia de RuboCop o hallazgo de seguridad; un rojo tolerado acaba ignorado.", "Cachea las gems entre ejecuciones (`bundle config set path vendor/bundle` y la caché de tu CI) para ahorrar minutos en cada push.", "Congela el tiempo en los tests que dependen de fechas (`travel_to` en Rails o la gem `timecop`) para evitar fallos el 29 de febrero o al cambiar de zona horaria.", "Marca los tests lentos y vigila su evolución: `rspec --profile 10` muestra los diez más lentos."]},
        {"type": "p", "text": "Elegir entre ambos frameworks es más una cuestión de equipo que técnica: los dos son maduros, rápidos y bien integrados con Rails. Lo importante es la consistencia dentro de un proyecto y que los tests se lean como documentación del comportamiento esperado."},
      ],
      keyTakeaways: [
        "Minitest es Ruby simple e incluido; RSpec ofrece un DSL expresivo con `describe`, `context` y `let`.",
        "Usa dobles solo en los bordes del sistema y prefiere `instance_double` para verificar interfaces.",
        "Ejecuta en orden aleatorio y reproduce fallos intermitentes con la semilla.",
        "Equilibra unitarios, de request y pocos de sistema; paraleliza cuando la suite crezca.",
        "La cobertura es una señal, no un objetivo: importan las aserciones.",
      ],
    },
    {
      slug: "ruby-rails-rendimiento-y-seguridad",
      title: "Ruby en producción: Rails, rendimiento y seguridad",
      summary:
        "Lleva Ruby a producción: el contexto de Rails, YJIT, perfiles de memoria, consultas N+1 y las vulnerabilidades típicas y cómo evitarlas.",
      skillId: "ruby",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La mayoría del Ruby que se ejecuta en producción vive dentro de **Ruby on Rails**: GitHub, Shopify, GitLab y miles de startups lo usan. Aunque esta ruta es de Ruby y no de Rails, necesitas entender el contexto, porque es donde se ponen a prueba el rendimiento y la seguridad de tu código.",
        },
        { type: "h2", text: "Rails en contexto" },
        {
          type: "list",
          items: [
            "**Convención sobre configuración**: nombres de archivos, tablas y clases siguen reglas que eliminan configuración repetitiva.",
            "**Active Record** mapea tablas a clases; **Action Controller** maneja requests; **Active Job** encola trabajo en segundo plano.",
            "Rails 8 trae Solid Queue, Solid Cache y Solid Cable (respaldados por la base de datos), autenticación generada y despliegue con Kamal.",
            "Todo se apoya en lo que viste: bloques (`has_many ... do`), metaprogramación (`scope`), módulos (`concerns`) y Bundler.",
          ],
        },
        { type: "h2", text: "Rendimiento: primero mide" },
        {
          type: "p",
          text: "En aplicaciones web, la mayor parte del tiempo de respuesta suele estar en la base de datos y en servicios externos, no en Ruby. Usa un APM (AppSignal, Datadog, New Relic) o `rack-mini-profiler` para ver dónde se va cada milisegundo antes de tocar nada. El problema número uno es la consulta **N+1**: cargar una lista y luego hacer una consulta por cada elemento.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `# N+1: 1 consulta de pedidos + 1 por cada cliente
Pedido.limit(50).each { |p| puts p.cliente.nombre }

# Solución: precargar la asociación (2 consultas en total)
Pedido.includes(:cliente).limit(50).each { |p| puts p.cliente.nombre }

# Cargar solo lo necesario y procesar en lotes
Pedido.where(estado: :pagado).select(:id, :total).find_each(batch_size: 1000) do |p|
  Contabilidad.registrar(p)
end

# Rails 7+: detectar N+1 en desarrollo
class Pedido < ApplicationRecord
  self.strict_loading_by_default = true
end`,
          caption: "includes, select y find_each resuelven la mayoría de problemas de rendimiento con datos.",
        },
        {
          type: "p",
          text: "En el lado de Ruby, activa **YJIT**, el compilador JIT de CRuby: en Ruby 3.4 suele dar entre un 15% y un 30% más de rendimiento en Rails con solo `RUBY_YJIT_ENABLE=1` (Rails 7.2+ lo habilita automáticamente). Configura **jemalloc** o `MALLOC_ARENA_MAX=2` para reducir la fragmentación de memoria, y vigila las asignaciones: crear millones de objetos temporales presiona al recolector de basura. Herramientas como `stackprof`, `vernier` y `memory_profiler` te muestran dónde ocurren.",
        },
        {
          type: "code",
          lang: "ruby",
          code: `require "benchmark/ips"

Benchmark.ips do |x|
  x.report("map + sum") { datos.map { it[:total] }.sum }
  x.report("sum bloque") { datos.sum { it[:total] } }
  x.compare!
end`,
        },
        { type: "h2", text: "Seguridad específica de Ruby y Rails" },
        {
          type: "list",
          items: [
            "**Inyección SQL**: nunca interpoles en consultas: `where(\"email = '#{params[:email]}'\")` es vulnerable; usa `where(email: params[:email])` o placeholders `where(\"email = ?\", valor)`.",
            "**Asignación masiva**: filtra parámetros con `params.expect(usuario: [:nombre, :email])` (Rails 8) o `require.permit`; nunca pases `params` directo a `update`.",
            "**Ejecución de comandos**: `system(\"convert #{archivo}\")` permite inyección; usa la forma de varios argumentos `system(\"convert\", archivo)` y jamás `eval` con datos externos.",
            "**Deserialización**: `Marshal.load` y `YAML.unsafe_load` con datos no confiables permiten ejecutar código; usa `JSON.parse` o `YAML.safe_load`.",
            "**Metaprogramación con datos externos**: `send`, `constantize` y `public_send` con entrada del usuario abren la puerta a llamadas arbitrarias.",
            "**XSS**: las vistas escapan por defecto; cada `html_safe` o `raw` es una decisión de seguridad que debe revisarse.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Integra **Brakeman** (análisis estático de seguridad para Rails) y `bundle audit` en la CI y haz que fallen el build. Detectan la mayoría de las vulnerabilidades anteriores antes de que lleguen a producción, y su coste es casi nulo.",
        },
        { type: "h2", text: "Operación y despliegue" },
        {
          type: "p",
          text: "Un despliegue típico usa contenedores con una imagen oficial `ruby:3.4-slim`, Puma como servidor de aplicaciones (workers para CPU y threads para E/S, por ejemplo 2 workers por núcleo y 3 a 5 threads), y un proxy delante. Precompila assets y haz `bootsnap` en el build, ejecuta migraciones de forma segura (agregar columnas sin bloquear tablas grandes; la gem `strong_migrations` ayuda) y gestiona secretos con `credentials` cifradas o variables de entorno, nunca en el repositorio.",
        },
        {
          type: "p",
          text: "Para observabilidad, emite logs estructurados en JSON con request id, registra métricas de latencia y colas, y envía excepciones a un servicio de errores. Finalmente, mantén Ruby y Rails actualizados: cada versión trae mejoras de rendimiento y parches de seguridad, y saltarse varias versiones convierte una actualización rutinaria en un proyecto de meses.",
        },
      ],
      keyTakeaways: [
        "Rails es el contexto principal de Ruby en producción y se apoya en bloques, módulos y metaprogramación.",
        "Mide con un APM antes de optimizar; las consultas N+1 son el problema más común.",
        "Activa YJIT y jemalloc, y perfila asignaciones con `stackprof` o `memory_profiler`.",
        "Evita interpolar en SQL y comandos, filtra parámetros y no deserialices datos no confiables.",
        "Automatiza Brakeman y `bundle audit` en la CI y mantén Ruby y Rails al día.",
      ],
    },
  ],
};

export default track;
