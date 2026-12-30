import type { Lesson } from "../../types";

/** Ruby: Colecciones y bloques (lecciones 7–12). Ver docs/curriculum/ruby.md */
const lessons: Lesson[] = [
  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "ruby-hashes-y-simbolos",
    title: "Hashes y símbolos",
    summary: "Guarda datos por clave con hashes, entiende qué es un símbolo, elige entre :clave y \"clave\" y evita la trampa de Hash.new([]).",
    skillId: "ruby",
    level: "principiante",
    minutes: 8,
    module: "Colecciones y bloques",
    objective: "guardar datos por clave en un hash, elegir entre símbolos y cadenas como claves y evitar la trampa de `Hash.new([])`.",
    blocks: [
      {
        type: "p",
        text: "En la carta de una heladería quieres saber el precio de «dulce de leche» sin recorrer toda la lista. Con un array tendrías que revisar uno por uno hasta encontrarlo. Lo natural es buscar por nombre, como en un diccionario: buscas la palabra y lees su definición.",
      },
      {
        type: "term",
        term: "Hash",
        definition: "una colección de pares clave → valor. Buscas por la clave y obtienes el valor, sin recorrer todo. Conserva el orden en que agregaste los pares.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un hash es como la agenda de contactos del teléfono: buscas «Mamá» (la clave) y obtienes su número (el valor). No hay dos contactos con el mismo nombre: si guardas «Mamá» otra vez, reemplazas el número anterior.",
      },
      { type: "h2", text: "Crear y leer un hash" },
      {
        type: "code",
        lang: "ruby",
        code: `precios = { "dulce de leche" => 2500, "chocolate" => 2300 }
precios["chocolate"]          # => 2300
precios["frutilla"]           # => nil (la clave no existe)
precios["frutilla"] = 2200    # agrega o reemplaza
precios.key?("menta")         # => false
precios.fetch("menta")        # => KeyError: falla a tiempo
precios.fetch("menta", 0)     # => 0 (valor por defecto)

precios.each { |sabor, precio| puts "#{sabor}: #{precio}" }`,
      },
      {
        type: "p",
        text: "Igual que en los arrays, pedir una clave que no existe devuelve `nil`. `fetch` es la versión estricta: sin valor por defecto lanza `KeyError`, lo que te avisa justo donde está el problema. `each` recorre los pares en el orden en que se agregaron.",
      },
      { type: "h2", text: "Símbolos: nombres que no cambian" },
      {
        type: "term",
        term: "Símbolo",
        definition: "un nombre fijo que empieza con dos puntos, como `:nombre` o `:pagado`. Dos símbolos iguales son siempre el mismo objeto, por eso son ideales como etiquetas y claves.",
      },
      {
        type: "p",
        text: "Para datos de tu propio programa, como los campos de un pedido, Ruby usa símbolos como claves. La sintaxis `{ nombre: \"Ana\" }` es un atajo de `{ :nombre => \"Ana\" }`. Lee `estado: :pagado` como «la clave `:estado` con el valor `:pagado`».",
      },
      {
        type: "code",
        lang: "ruby",
        code: `pedido = { cliente: "Ana", total: 4800, estado: :pagado }
pedido[:cliente]       # => "Ana"
pedido["cliente"]      # => nil  ¡es otra clave!

pedido.slice(:cliente, :total)        # => {cliente: "Ana", total: 4800}
pedido.transform_values(&:to_s)       # todos los valores como texto
pedido.except(:estado)                # sin la clave :estado`,
      },
      {
        type: "check",
        question: "Recibes un pedido desde un JSON con `JSON.parse(texto)` y escribes `pedido[:total]`. Devuelve `nil`, aunque el JSON sí trae `total`. ¿Por qué?",
        options: [
          "Porque `JSON.parse` descarta los números y solo conserva los campos de texto.",
          "Porque `JSON.parse` crea claves de texto (`\"total\"`), y `:total` es una clave distinta.",
          "Porque los hashes creados desde un JSON no guardan números como valores, solo textos.",
        ],
        answer: 1,
        explanation: "`:total` y `\"total\"` son claves distintas. `JSON.parse` usa cadenas por defecto; pide símbolos con `JSON.parse(texto, symbolize_names: true)` o lee con `pedido[\"total\"]`.",
      },
      {
        type: "compare",
        caption: "¿Clave símbolo o clave texto?",
        columns: ["Símbolo `:total`", "Texto `\"total\"`"],
        rows: [
          { label: "Uso típico", values: ["Datos internos de tu programa", "Datos externos: JSON, CSV, formularios"] },
          { label: "Sintaxis corta", values: ["`{ total: 10 }`", "`{ \"total\" => 10 }`"] },
          { label: "Se puede modificar", values: ["No, es fijo", "Sí, salvo que esté congelado"] },
        ],
      },
      { type: "h2", text: "Valores por defecto y la trampa" },
      {
        type: "p",
        text: "Para contar cosas, `Hash.new(0)` crea un hash cuyo valor por defecto es 0. Así `conteo[sabor] += 1` funciona aunque la clave todavía no exista. Pero hay una trampa famosa cuando el valor por defecto es una lista.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `conteo = Hash.new(0)
%w[chocolate menta chocolate].each { |s| conteo[s] += 1 }
conteo   # => {"chocolate" => 2, "menta" => 1}

# MAL: todas las claves comparten la MISMA lista
grupos = Hash.new([])
grupos[:a] << 1
grupos[:b]   # => [1]  ¡y grupos sigue vacío!

# BIEN: un bloque crea una lista nueva por clave
grupos = Hash.new { |hash, clave| hash[clave] = [] }`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`Hash.new([])` devuelve siempre el mismo array para cualquier clave que falte, y `<<` modifica ese array compartido sin guardar la clave en el hash. Usa la forma con bloque o, mejor, `group_by`, que verás en unas lecciones.",
      },
      {
        type: "try",
        prompt: "Tienes `votos = %w[sí no sí sí no]`. Cuenta cuántos votos hay de cada opción con `Hash.new(0)` y un `each`. ¿Qué hash obtienes?",
        answer: "`conteo = Hash.new(0)` y luego `votos.each { |v| conteo[v] += 1 }` dan `{\"sí\" => 3, \"no\" => 2}`. En la lección de agrupar verás que `votos.tally` hace lo mismo en una sola palabra.",
      },
      {
        type: "check",
        question: "Quieres que tu programa falle claramente si la configuración no trae la clave `:api_key`. ¿Qué escribes?",
        options: [
          "`config[:api_key]`",
          "`config.fetch(:api_key)`",
          "`config[:api_key] || \"\"`",
        ],
        answer: 1,
        explanation: "`fetch` sin valor por defecto lanza `KeyError` con el nombre de la clave, justo al arrancar. Con el corchete obtendrías `nil` y el error aparecería mucho después; con `|| \"\"` ni siquiera te enterarías.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste varias veces llaves con `|s|` adentro, como `each { |s| ... }`. Eso es un bloque, la herramienta más característica de Ruby. En la próxima lección vas a entender cómo funciona.",
      },
    ],
    keyTakeaways: [
      "Un hash guarda pares clave → valor y conserva el orden de inserción.",
      "Los símbolos (`:total`) son nombres fijos: úsalos como claves internas; `:total` y `\"total\"` son claves distintas.",
      "`fetch` falla a tiempo cuando una clave debe existir; el corchete devuelve `nil`.",
      "`Hash.new(0)` sirve para contar; nunca uses `Hash.new([])`.",
    ],
  },
  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "ruby-bloques-y-yield",
    title: "Bloques y yield",
    summary: "La herramienta más característica de Ruby: pasa bloques a métodos, escribe métodos que los reciben con yield y entiende las closures.",
    skillId: "ruby",
    level: "principiante",
    minutes: 8,
    module: "Colecciones y bloques",
    objective: "pasar un bloque a un método, escribir métodos que reciben bloques con `yield` y explicar qué es una closure.",
    blocks: [
      {
        type: "p",
        text: "Quieres medir cuánto tarda una parte lenta de tu programa. Escribes el código para tomar la hora antes, tomarla después y restar. Mañana quieres medir otra parte y copias todo otra vez. Lo que cambia es solo el código del medio: el «envoltorio» es siempre igual.",
      },
      {
        type: "p",
        text: "Ruby resuelve esto con **bloques**: le pasas a un método un trozo de código para que él lo ejecute cuando le parezca. Ya los usaste en `3.times { puts \"hola\" }` y en `each { |s| ... }`. Ahora vas a escribir métodos que los reciben.",
      },
      {
        type: "term",
        term: "Bloque",
        definition: "un trozo de código entre llaves `{ }` o entre `do ... end` que pasas a un método. El método decide cuándo y cuántas veces ejecutarlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una mesera que lleva tu pedido especial a la cocina. La cocina (el método) tiene su rutina: prender el fuego, preparar el plato, servirlo. En el medio, sigue tus instrucciones particulares (el bloque). La rutina es siempre la misma; el pedido cambia.",
      },
      { type: "h2", text: "Llaves o do...end" },
      {
        type: "code",
        lang: "ruby",
        code: `[1, 2, 3].each { |n| puts n * 10 }       # una línea: llaves

[1, 2, 3].each do |n|                   # varias líneas: do...end
  doble = n * 2
  puts "#{n} por dos es #{doble}"
end

[1, 2, 3].map { it * 10 }                # => [10, 20, 30] (it: Ruby 3.4+)`,
      },
      {
        type: "p",
        text: "Lo que va entre barras, `|n|`, es el **parámetro del bloque**: el valor que el método le pasa en cada vuelta. La convención es usar llaves para una línea y `do...end` para varias. Desde Ruby 3.4, en bloques cortos de un solo parámetro puedes usar `it` sin declararlo.",
      },
      {
        type: "check",
        question: "En `pedidos.each do |pedido| ... end`, ¿quién decide cuántas veces se ejecuta el código del bloque?",
        options: [
          "El bloque, con un contador interno que Ruby reinicia en cada llamada.",
          "El método `each`: lo ejecuta una vez por cada elemento de `pedidos`.",
          "Ruby, que lo ejecuta siempre una sola vez, y `each` solo le pasa la lista.",
        ],
        answer: 1,
        explanation: "El bloque es solo código; el método que lo recibe decide cuándo ejecutarlo. `each` lo llama una vez por elemento, `times` tantas veces como el número, y otros métodos quizá ni lo llamen.",
      },
      { type: "h2", text: "Escribir tu propio método con bloque" },
      {
        type: "term",
        term: "yield",
        definition: "la palabra que usa un método para ejecutar el bloque que recibió. Lo que pongas después de `yield` llega como parámetro al bloque.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `def medir(etiqueta)
  inicio = Process.clock_gettime(Process::CLOCK_MONOTONIC)
  resultado = yield                    # ejecuta el bloque
  segundos = Process.clock_gettime(Process::CLOCK_MONOTONIC) - inicio
  puts "#{etiqueta}: #{(segundos * 1000).round(1)} ms"
  resultado                            # devuelve lo que dio el bloque
end

total = medir("suma grande") { (1..5_000_000).sum }`,
        caption: "El patrón «envolver»: preparar, ejecutar el bloque, cerrar.",
      },
      {
        type: "p",
        text: "`medir` toma la hora, ejecuta el bloque con `yield`, calcula cuánto pasó y devuelve el resultado del bloque. Puedes medir cualquier cosa sin repetir el envoltorio. Si quieres que el bloque sea opcional, pregunta con `block_given?` antes de llamar a `yield`.",
      },
      {
        type: "try",
        prompt: "Escribe un método `dos_veces` que ejecute su bloque dos veces, pasándole el número de vuelta (1 y 2). Úsalo con `dos_veces { |i| puts \"Vuelta #{i}\" }`.",
        answer: "`def dos_veces; yield 1; yield 2; end`. Cada `yield` ejecuta el bloque y le pasa un valor, que llega como `i`. Imprime «Vuelta 1» y «Vuelta 2». Una versión más general sería `def repetir(n) = n.times { |i| yield i + 1 }`.",
      },
      { type: "h2", text: "Los bloques recuerdan dónde nacieron" },
      {
        type: "term",
        term: "Closure",
        definition: "un bloque que puede leer y cambiar las variables del lugar donde se escribió, aunque se ejecute dentro de otro método.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `total = 0
[1200, 850, 430].each { |venta| total += venta }
total   # => 2480`,
      },
      {
        type: "p",
        text: "El bloque se ejecuta dentro de `each`, pero sigue viendo la variable `total` de afuera y la modifica. Eso es una closure. Es lo que hace que los bloques se sientan naturales: escribes el código donde están tus datos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con la precedencia: `puts [1, 2].map do |x| x * 2 end` le pasa el bloque a `puts`, no a `map`, y verás un `#<Enumerator ...>`. Las llaves se pegan al método más cercano. Si una línea con `do...end` hace algo raro, prueba con llaves.",
      },
      {
        type: "check",
        question: "Dentro de un bloque de `each` escribes `return` para saltear un elemento. ¿Qué pasa?",
        options: [
          "Se saltea ese elemento y `each` sigue con el próximo.",
          "Sale del método que contiene el `each`, no solo de esa vuelta.",
          "Ruby lo ignora, porque `return` no tiene efecto dentro de un bloque.",
        ],
        answer: 1,
        explanation: "En un bloque, `return` sale del método que lo contiene. Para saltar a la próxima vuelta se usa `next`, y para cortar todo el recorrido, `break`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con bloques, Ruby trae decenas de métodos listos para transformar colecciones: filtrar, sumar, ordenar, buscar. Juntos se llaman Enumerable y reemplazan casi todos los bucles que escribirías a mano.",
      },
    ],
    keyTakeaways: [
      "Un bloque es código que pasas a un método; el método decide cuándo ejecutarlo.",
      "Usa `{ }` para una línea y `do...end` para varias; `it` nombra el único parámetro en bloques cortos.",
      "`yield` ejecuta el bloque recibido y `block_given?` dice si llegó uno.",
      "Los bloques son closures; dentro de ellos usa `next` y `break`, no `return`.",
    ],
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    slug: "ruby-enumerable-transformar-colecciones",
    title: "Enumerable: transformar colecciones",
    summary: "Filtra, transforma, busca y ordena colecciones como un rubyista con map, select, sum, find, sort_by y filter_map, sin bucles manuales.",
    skillId: "ruby",
    level: "principiante",
    minutes: 8,
    module: "Colecciones y bloques",
    objective: "filtrar, transformar, buscar y ordenar colecciones con `map`, `select`, `sum`, `sort_by` y `filter_map`, sin bucles manuales.",
    blocks: [
      {
        type: "p",
        text: "Tienes la lista de pedidos del día y te piden: los nombres de los clientes que pagaron, el total cobrado y el pedido más grande. Con lo que sabes, escribirías un `each` con tres variables que vas llenando. Funciona, pero cuesta leerlo y es fácil equivocarse.",
      },
      {
        type: "term",
        term: "Enumerable",
        definition: "un conjunto de métodos que Ruby agrega a toda colección que se puede recorrer: arrays, hashes, rangos. Cada uno resuelve una tarea común con un bloque.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una línea de producción. Cada estación hace una sola cosa: una filtra las frutas golpeadas, otra las pela, otra las cuenta. Encadenar `select`, `map` y `sum` es armar esa línea: cada paso recibe lo que dejó el anterior.",
      },
      { type: "h2", text: "Los cinco que usarás todos los días" },
      {
        type: "code",
        lang: "ruby",
        code: `pedidos = [
  { cliente: "Ana",  total: 4800, pagado: true },
  { cliente: "Beto", total: 1200, pagado: false },
  { cliente: "Caro", total: 9100, pagado: true },
]

pagados = pedidos.select { it[:pagado] }       # filtra: 2 pedidos
pagados.map { it[:cliente] }                   # transforma: ["Ana", "Caro"]
pagados.sum { it[:total] }                     # => 13900
pedidos.find { it[:total] > 5000 }             # el primero que cumple
pedidos.max_by { it[:total] }                  # el pedido de Caro`,
      },
      {
        type: "list",
        items: [
          "`select` se queda con los que cumplen la condición; `reject`, con los que no.",
          "`map` devuelve una lista nueva, del mismo tamaño, con lo que devuelve el bloque.",
          "`find` devuelve el primer elemento que cumple, o `nil`.",
          "`sum`, `count`, `max_by` y `min_by` resumen la colección en un valor.",
        ],
      },
      {
        type: "check",
        question: "Quieres los emails de los usuarios activos. ¿Qué cadena es correcta?",
        options: [
          "`usuarios.map { it[:email] }.select { it[:activo] }`",
          "`usuarios.select { it[:activo] }.map { it[:email] }`",
          "`usuarios.find { it[:activo] }.map { it[:email] }`",
        ],
        answer: 1,
        explanation: "El orden importa: primero filtras los usuarios (que todavía tienen `:activo`) y después tomas el email. Si mapeas primero, te quedan textos sueltos que no saben si están activos. `find` devuelve un solo usuario, no una lista.",
      },
      { type: "h2", text: "Preguntar y ordenar" },
      {
        type: "code",
        lang: "ruby",
        code: `pedidos.any? { !it[:pagado] }          # => true: hay alguno sin pagar
pedidos.all? { it[:total].positive? }   # => true
pedidos.sort_by { it[:total] }          # de menor a mayor
pedidos.sort_by { -it[:total] }         # de mayor a menor
pedidos.partition { it[:pagado] }       # => [[pagados], [no pagados]]

# Filtrar y transformar en una pasada (descarta los nil)
pedidos.filter_map { it[:cliente] if it[:pagado] }   # => ["Ana", "Caro"]`,
      },
      {
        type: "p",
        text: "`sort_by` ordena según lo que devuelve el bloque; con un signo menos, al revés. `filter_map` combina filtrar y transformar: el bloque devuelve el valor o `nil`, y los `nil` se descartan. `any?` y `all?` responden preguntas sobre toda la colección.",
      },
      {
        type: "try",
        prompt: "Con la lista `pedidos` de arriba, escribe una línea que devuelva los nombres de los clientes con pedidos de más de 3000, ordenados de mayor a menor total.",
        answer: "`pedidos.select { it[:total] > 3000 }.sort_by { -it[:total] }.map { it[:cliente] }` da `[\"Caro\", \"Ana\"]`. Primero filtras, después ordenas (todavía tienes el total) y al final tomas el nombre.",
      },
      { type: "h2", text: "El bucle disfrazado" },
      {
        type: "p",
        text: "Una señal de que todavía piensas «en bucles»: crear una lista vacía, recorrer con `each` y agregar con `<<`. Casi siempre es un `map`, un `select` o un `filter_map` disfrazado. La versión con Enumerable es más corta, no tiene variables intermedias y se lee como lo que hace.",
      },
      {
        type: "compare",
        caption: "El mismo resultado, dos estilos",
        columns: ["Con each", "Con Enumerable"],
        rows: [
          { label: "Código", values: ["`r = []; lista.each { |x| r << x * 2 }`", "`lista.map { it * 2 }`"] },
          { label: "Variables auxiliares", values: ["Una lista que vas llenando", "Ninguna"] },
          { label: "Qué dice el código", values: ["Cómo se hace", "Qué se obtiene"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`map` devuelve lo que devuelve el bloque. Si tu bloque termina con `puts`, obtienes una lista de `nil`. Y si usas `each` esperando una lista transformada, recibes la lista original: `each` devuelve siempre lo que recorrió.",
      },
      {
        type: "check",
        question: "`[1, 2, 3].each { it * 10 }` devuelve…",
        options: [
          "`[10, 20, 30]`, porque `each` aplica el bloque a cada elemento.",
          "`[1, 2, 3]`, porque `each` devuelve la colección original.",
          "`nil`, porque `each` solo sirve para efectos como imprimir.",
        ],
        answer: 1,
        explanation: "`each` sirve para hacer algo con cada elemento (imprimir, guardar) y devuelve la colección que recorrió. Para obtener una lista transformada, usa `map`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya filtras, transformas y ordenas. Lo próximo es resumir: contar cuántas veces aparece cada cosa, agrupar ventas por categoría y acumular totales. Con eso podrás resolver tus primeros ejercicios.",
      },
    ],
    keyTakeaways: [
      "Enumerable trae métodos que reemplazan los bucles manuales: encadénalos como una línea de producción.",
      "`select`/`reject` filtran, `map` transforma, `find` busca uno y `sum`/`max_by` resumen.",
      "`sort_by` ordena por lo que devuelve el bloque; `filter_map` filtra y transforma en una pasada.",
      "`each` devuelve la colección original: si quieres una lista nueva, usa `map`.",
    ],
  },
  // ───────────────────────── 10 ─────────────────────────
  {
    slug: "ruby-agrupar-contar-y-acumular",
    title: "Agrupar, contar y acumular",
    summary: "Resume datos con tally, group_by, each_with_object y reduce, extrae palabras con scan y ordena por varios criterios a la vez.",
    skillId: "ruby",
    level: "intermedio",
    minutes: 8,
    module: "Colecciones y bloques",
    objective: "resumir datos con `tally`, `group_by`, `each_with_object` y `reduce`, y ordenar por varios criterios.",
    blocks: [
      {
        type: "p",
        text: "El dueño de un almacén te pasa el archivo de ventas del mes y pregunta: ¿cuánto vendí por categoría? ¿Cuáles son los productos que más se repiten? Son preguntas de «resumen»: muchas filas entran y salen pocas, agrupadas o contadas.",
      },
      { type: "h2", text: "Contar con tally" },
      {
        type: "code",
        lang: "ruby",
        code: `texto = "El pan, el queso y EL pan."
palabras = texto.downcase.scan(/[[:alnum:]]+/)
# => ["el", "pan", "el", "queso", "y", "el", "pan"]

palabras.tally
# => {"el" => 3, "pan" => 2, "queso" => 1, "y" => 1}`,
      },
      {
        type: "p",
        text: "`scan` busca todas las coincidencias de un patrón y devuelve una lista. El patrón `[[:alnum:]]+` significa «una o más letras o dígitos», incluidas tildes y eñes. Después `tally` cuenta cuántas veces aparece cada elemento y devuelve un hash.",
      },
      {
        type: "term",
        term: "Expresión regular",
        definition: "un patrón para buscar texto, escrito entre barras: `/[[:alnum:]]+/` describe «letras o dígitos seguidos». Ruby la usa en `scan`, `match?` y `split`.",
      },
      { type: "h2", text: "Ordenar por varios criterios" },
      {
        type: "p",
        text: "Quieres las palabras más frecuentes primero y, si empatan, en orden alfabético. `sort_by` acepta un array como criterio: compara primero el primer elemento y, si son iguales, el segundo. Para ordenar la cantidad de mayor a menor, la pones en negativo.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `conteo = { "pan" => 2, "el" => 3, "queso" => 1, "y" => 1 }
conteo.sort_by { |palabra, veces| [-veces, palabra] }
# => [["el", 3], ["pan", 2], ["queso", 1], ["y", 1]]

conteo.sort_by { |palabra, veces| [-veces, palabra] }.first(2)
# => [["el", 3], ["pan", 2]]`,
      },
      {
        type: "check",
        question: "Ordenas jugadores con `sort_by { |j| [-j[:puntos], j[:nombre]] }`. Ana y Beto tienen 10 puntos y Caro tiene 12. ¿En qué orden quedan?",
        options: [
          "Ana, Beto, Caro.",
          "Caro, Ana, Beto.",
          "Caro, Beto, Ana.",
        ],
        answer: 1,
        explanation: "Primero se compara `-puntos`: Caro (-12) va antes que los que tienen 10. Entre Ana y Beto empatan, así que decide el nombre en orden alfabético: Ana antes que Beto.",
      },
      { type: "h2", text: "Agrupar con group_by" },
      {
        type: "callout",
        tone: "analogy",
        text: "`group_by` es como ordenar la ropa limpia en pilas: le dices el criterio («por color») y te devuelve una pila por cada color. No suma ni cuenta nada; solo agrupa. Después decides qué hacer con cada pila.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `ventas = [
  { producto: "Yerba", categoria: "almacen", precio: "2300.50".to_r },
  { producto: "Leche", categoria: "lacteos", precio: "1200".to_r },
  { producto: "Arroz", categoria: "almacen", precio: "1800".to_r },
]

ventas.group_by { it[:categoria] }.sort.each do |categoria, items|
  total = items.sum { it[:precio] }
  puts "#{categoria} cantidad=#{items.size} total=#{format("%.2f", total)}"
end`,
        caption: "Imprime almacen cantidad=2 total=4100.50 y lacteos cantidad=1 total=1200.00",
      },
      {
        type: "p",
        text: "`group_by` devuelve un hash: cada categoría apunta a la lista de sus ventas. `sort` ordena ese hash por clave y lo convierte en pares. Con cada grupo sacas lo que quieras: cuántos hay, cuánto suman. Los precios con `to_r` hacen que la suma sea exacta.",
      },
      { type: "h2", text: "Acumular a tu manera" },
      {
        type: "term",
        term: "Acumulador",
        definition: "un valor que se va construyendo mientras recorres la colección: una suma, un hash de totales, una lista de resultados.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `[1, 2, 3, 4].reduce(:+)                 # => 10
[2, 3, 4].reduce(1) { |acc, n| acc * n }  # => 24

totales = ventas.each_with_object(Hash.new(0)) do |venta, acc|
  acc[venta[:categoria]] += venta[:precio]
end`,
      },
      {
        type: "p",
        text: "`reduce` combina todos los elementos en un valor: le das un valor inicial y un bloque que recibe el acumulador y el elemento. Cuando el acumulador es un hash o una lista que vas llenando, `each_with_object` es más claro, porque no tienes que acordarte de devolver el acumulador en cada vuelta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico con `reduce`: un bloque que termina en `acc[clave] += 1` devuelve el número, no el hash, y la vuelta siguiente falla con `undefined method '[]' for an instance of Integer`. Con `each_with_object` no pasa, porque el acumulador es siempre el mismo objeto.",
      },
      {
        type: "try",
        prompt: "Con la lista `ventas` de arriba, ¿cómo obtendrías la categoría con más ventas (en cantidad de productos), en una línea?",
        answer: "`ventas.map { it[:categoria] }.tally.max_by { |_, cantidad| cantidad }` da `[\"almacen\", 2]`. Primero tomas las categorías, `tally` las cuenta y `max_by` elige el par con la cantidad más alta. El guion bajo indica un parámetro que no usas.",
      },
      {
        type: "check",
        question: "Quieres el total vendido por vendedor a partir de 10.000 filas. ¿Qué opción es la más directa?",
        options: [
          "`filas.tally`, que cuenta y suma los montos de cada vendedor en un hash.",
          "`filas.each_with_object(Hash.new(0)) { |f, acc| acc[f[:vendedor]] += f[:monto] }`",
          "`filas.sort_by { it[:vendedor] }`, que deja juntas las filas de cada vendedor con su total.",
        ],
        answer: 1,
        explanation: "`tally` solo cuenta apariciones y `sort_by` solo ordena. Para sumar montos por vendedor necesitas un acumulador por clave: `each_with_object` con `Hash.new(0)`, o `group_by` seguido de `sum` en cada grupo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya resumes datos como en una planilla. Ahora practica con los dos ejercicios de abajo. Después verás rangos, conjuntos sin repetidos y cómo procesar archivos enormes sin cargarlos enteros en memoria.",
      },
    ],
    keyTakeaways: [
      "`scan` extrae coincidencias de un patrón y `tally` cuenta cuántas veces aparece cada una.",
      "`sort_by` con un array (`[-cantidad, nombre]`) ordena por varios criterios.",
      "`group_by` arma pilas por criterio; después resumes cada una con `size` o `sum`.",
      "Usa `reduce` para combinar en un valor y `each_with_object` cuando el acumulador es un hash o una lista.",
    ],
    practice: ["ruby-frecuencia-de-palabras", "ruby-resumen-por-categoria"],
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    slug: "ruby-rangos-set-y-lazy",
    title: "Rangos, Set y evaluación perezosa",
    summary: "Usa rangos y Set en Ruby, corta secuencias con slice_when y procesa archivos enormes o listas infinitas con lazy sin agotar la memoria.",
    skillId: "ruby",
    level: "intermedio",
    minutes: 8,
    module: "Colecciones y bloques",
    objective: "usar rangos y `Set`, cortar secuencias con `slice_when` y procesar datos enormes con `lazy`.",
    blocks: [
      {
        type: "p",
        text: "Un sistema de facturación te pide tres cosas: saber si una edad está entre 18 y 65, verificar rápido si un código de producto está en una lista de diez mil permitidos y revisar un archivo de registros de varios gigas buscando los primeros diez errores. Cada tarea tiene una herramienta justa.",
      },
      { type: "h2", text: "Rangos: intervalos con nombre" },
      {
        type: "term",
        term: "Rango",
        definition: "un intervalo de valores escrito con puntos: `1..5` incluye el 5 y `1...5` lo excluye. Funciona con números, letras y fechas.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `(1..5).to_a             # => [1, 2, 3, 4, 5]
(1...5).to_a            # => [1, 2, 3, 4]
(18..65).cover?(42)     # => true
(18..).cover?(90)       # => true  (rango sin fin: «18 o más»)
("a".."e").to_a.join    # => "abcde"
(1..10).step(3).to_a    # => [1, 4, 7, 10]`,
      },
      {
        type: "p",
        text: "`cover?` pregunta si un valor cae dentro del intervalo, sin recorrerlo. Un rango sin fin, como `18..`, se lee «de 18 en adelante». Los rangos también funcionan en `case/when`, como viste en la lección de decisiones.",
      },
      { type: "h2", text: "Set: pertenencia rápida y sin repetidos" },
      {
        type: "term",
        term: "Set",
        definition: "una colección sin elementos repetidos, pensada para preguntar «¿está o no está?» muy rápido, sin importar cuántos elementos tenga.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `permitidos = Set["A-100", "B-200", "C-300"]
permitidos.include?("B-200")    # => true, al instante
permitidos << "A-100"           # ya estaba: no se duplica
permitidos.size                 # => 3`,
        caption: "Desde Ruby 4.0, Set es parte del núcleo; desde 3.2 ya no hacía falta require.",
      },
      {
        type: "compare",
        caption: "Buscar un código entre 10.000",
        columns: ["`Array#include?`", "`Set#include?`"],
        rows: [
          { label: "Cómo busca", values: ["Revisa uno por uno", "Va directo, como un hash"] },
          { label: "Dentro de un bucle de 10.000 vueltas", values: ["Hasta 100 millones de comparaciones", "Unas 10.000 búsquedas directas"] },
          { label: "Repetidos", values: ["Permitidos", "Imposibles"] },
        ],
      },
      {
        type: "check",
        question: "Por cada uno de 50.000 pedidos verificas si el cliente está en una lista negra de 20.000 clientes. El programa tarda minutos. ¿Qué cambio ayuda más?",
        options: [
          "Ordenar la lista negra antes de buscar, para que `include?` termine antes.",
          "Convertir la lista negra en un `Set` una vez, antes del bucle.",
          "Usar `each` en lugar de `select`, que crea un array nuevo en cada vuelta.",
        ],
        answer: 1,
        explanation: "Con un array, cada `include?` puede revisar los 20.000 elementos. Con un `Set`, cada búsqueda es directa. Convertirlo una sola vez fuera del bucle reduce el trabajo de unos mil millones de comparaciones a 50.000 búsquedas directas.",
      },
      { type: "h2", text: "Cortar secuencias con slice_when" },
      {
        type: "code",
        lang: "ruby",
        code: `asientos = [1, 2, 3, 7, 8, 12]
tramos = asientos.slice_when { |a, b| b != a + 1 }.to_a
# => [[1, 2, 3], [7, 8], [12]]

tramos.map { |t| t.size > 1 ? "#{t.first}-#{t.last}" : t.first.to_s }
# => ["1-3", "7-8", "12"]`,
      },
      {
        type: "p",
        text: "`slice_when` mira cada par de vecinos y corta donde el bloque da verdadero: aquí, donde el siguiente asiento no es el consecutivo. Su pareja `chunk_while` hace lo inverso: mantiene juntos los vecinos mientras el bloque da verdadero. `flat_map` es útil después, cuando cada tramo produce uno o varios resultados.",
      },
      {
        type: "check",
        question: "Aplicas `[4, 5, 9, 10, 11].slice_when { |a, b| b != a + 1 }.to_a`. ¿Qué obtienes?",
        options: [
          "`[[4, 5, 9, 10, 11]]`, porque todos son números.",
          "`[[4, 5], [9, 10, 11]]`, porque corta entre el 5 y el 9.",
          "`[[4], [5], [9], [10], [11]]`, porque corta entre todos.",
        ],
        answer: 1,
        explanation: "El bloque da verdadero solo donde el siguiente no es el consecutivo: entre 5 y 9. Ahí corta y quedan dos tramos. Ojo: la lista tiene que estar ordenada y sin repetidos para que esto funcione.",
      },
      { type: "h2", text: "lazy: calcular solo lo necesario" },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina que buscas tres manzanas sanas en un cajón enorme. No vacías todo el cajón en la mesa para revisarlo: sacas de a una y paras cuando tienes tres. `lazy` hace eso con las colecciones: procesa elemento por elemento y se detiene cuando ya tiene lo que pediste.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `File.foreach("registros.log").lazy
  .select { it.include?(" 500 ") }
  .map(&:strip)
  .first(10)          # lee solo hasta encontrar 10 errores

(1..Float::INFINITY).lazy.map { it * it }.select(&:even?).first(3)
# => [4, 16, 36]`,
      },
      {
        type: "p",
        text: "Sin `lazy`, cada paso crea una lista completa: `select` leería las millones de líneas antes de pasar a `map`. Con `lazy`, cada línea pasa por toda la cadena y el trabajo termina al llegar a 10. `File.foreach` ayuda porque lee el archivo línea por línea en vez de cargarlo entero.",
      },
      {
        type: "try",
        prompt: "¿Qué pasaría si escribieras `(1..Float::INFINITY).map { it * it }.first(3)`, sin `lazy`?",
        answer: "El programa no terminaría nunca: `map` intenta crear la lista completa de un rango infinito antes de que `first` pueda tomar tres. Con `.lazy` delante, `map` produce valores de a uno y `first(3)` corta a tiempo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "`lazy` no es «más rápido» siempre: para listas de cientos de elementos agrega trabajo. Úsalo cuando la colección es enorme, infinita o cuando solo necesitas los primeros resultados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Practica con el ejercicio de rangos compactos: combina `uniq`, `sort` y `slice_when`. En la próxima lección verás cómo guardar un bloque en una variable para reutilizarlo: procs y lambdas.",
      },
    ],
    keyTakeaways: [
      "`1..5` incluye el final y `1...5` no; `cover?` pregunta si un valor está en el intervalo.",
      "`Set` no tiene repetidos y responde `include?` al instante, aunque tenga miles de elementos.",
      "`slice_when` corta una secuencia donde se rompe la condición entre vecinos.",
      "`lazy` y `File.foreach` procesan datos enormes o infinitos sin cargarlos enteros.",
    ],
    practice: ["ruby-rangos-compactos"],
  },
  // ───────────────────────── 12 ─────────────────────────
  {
    slug: "ruby-procs-y-lambdas",
    title: "Procs y lambdas: bloques que se guardan",
    summary: "Guarda comportamiento en una lambda, conviértelo en bloque con &, usa &:metodo y entiende en qué se diferencian lambdas y procs.",
    skillId: "ruby",
    level: "intermedio",
    minutes: 7,
    module: "Colecciones y bloques",
    objective: "guardar comportamiento en una lambda, usar `&:metodo` y explicar en qué se diferencian lambdas y procs.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda aplica distintos descuentos según la promoción: 10 % los lunes, 2x1 en bebidas, envío gratis para socios. Quieres guardar cada regla con un nombre, elegir cuál aplicar según el día y pasarla de un método a otro. Un bloque no sirve: desaparece apenas termina la llamada.",
      },
      {
        type: "term",
        term: "Lambda",
        definition: "un bloque convertido en objeto: lo guardas en una variable, lo pasas como argumento y lo ejecutas cuando quieras con `.call`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un bloque es como una instrucción que le dices en voz alta a alguien: sirve en ese momento y se pierde. Una lambda es la misma instrucción escrita en una tarjeta: la guardas en el cajón, la prestas y la sacas cuando haga falta.",
      },
      { type: "h2", text: "Crear y usar lambdas" },
      {
        type: "code",
        lang: "ruby",
        code: `diez_por_ciento = ->(total) { total * 0.9 }
sin_descuento   = ->(total) { total }

diez_por_ciento.call(1000)    # => 900.0
diez_por_ciento.(1000)        # lo mismo, forma corta

PROMOS = { lunes: diez_por_ciento, martes: sin_descuento }.freeze
PROMOS.fetch(:lunes).call(2000)   # => 1800.0`,
      },
      {
        type: "p",
        text: "`->(total) { ... }` crea una lambda que recibe un argumento. Como es un objeto, puedes guardarla en un hash y elegirla por nombre: aquí, la promo de cada día. Esto se llama «guardar comportamiento como dato» y es útil para validadores, reglas de negocio y estrategias.",
      },
      {
        type: "check",
        question: "¿Cuál de estos casos pide una lambda en lugar de un bloque?",
        options: [
          "Recorrer una lista una vez con `each` para imprimir cada elemento en pantalla.",
          "Guardar en la configuración la regla de redondeo que el sistema usará después.",
          "Sumar los totales de los pedidos con `sum` en una sola línea.",
        ],
        answer: 1,
        explanation: "Un bloque sirve para usar código en el momento, como en `each` o `sum`. Si el comportamiento tiene que guardarse y usarse después, necesitas un objeto: una lambda.",
      },
      { type: "h2", text: "El signo & convierte" },
      {
        type: "code",
        lang: "ruby",
        code: `precios = [1000, 2500]
precios.map(&diez_por_ciento)    # la lambda pasa como bloque: [900.0, 2250.0]

%w[ana beto].map(&:capitalize)   # => ["Ana", "Beto"]
# es lo mismo que: %w[ana beto].map { |n| n.capitalize }

def registrar(&accion)           # recibe el bloque como objeto
  @acciones ||= []
  @acciones << accion
end`,
      },
      {
        type: "p",
        text: "En una llamada, `&` convierte una lambda en bloque. Con un símbolo, `&:capitalize` crea un bloque que llama a ese método en cada elemento: es el atajo más usado de Ruby. En la definición de un método, `&accion` hace lo contrario: captura el bloque recibido como objeto para guardarlo.",
      },
      {
        type: "try",
        prompt: "Reescribe `nombres.map { |n| n.strip }` y `pedidos.select { |p| p.pagado? }` con el atajo `&:`.",
        answer: "`nombres.map(&:strip)` y `pedidos.select(&:pagado?)`. El atajo funciona cuando el bloque solo llama a un método sin argumentos sobre cada elemento. Si necesitas pasar argumentos, como `n.round(2)`, escribe el bloque completo.",
      },
      { type: "h2", text: "Lambdas y procs: dos diferencias" },
      {
        type: "term",
        term: "Proc",
        definition: "el otro tipo de bloque convertido en objeto, creado con `proc { }`. Las lambdas son una variante de Proc con reglas más estrictas.",
      },
      {
        type: "compare",
        caption: "Lambda frente a proc",
        columns: ["Lambda `->(x) { }`", "Proc `proc { |x| }`"],
        rows: [
          { label: "Si le pasas otra cantidad de argumentos", values: ["Lanza `ArgumentError`", "Rellena con `nil` o descarta los sobrantes"] },
          { label: "Qué hace `return` adentro", values: ["Sale solo de la lambda", "Sale del método donde se creó el proc"] },
          { label: "Se parece a", values: ["Un método", "Un bloque"] },
        ],
      },
      {
        type: "p",
        text: "La regla práctica: cuando guardes comportamiento como valor, usa lambdas, porque se comportan como un método y avisan si las llamas mal. Los procs aparecen sobre todo cuando capturas un bloque con `&` y rara vez los creas a mano.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un proc con `return` se ejecuta después de que terminó el método que lo creó, Ruby lanza `LocalJumpError`. Es una de las razones para preferir lambdas cuando el código se guarda y se usa más tarde.",
      },
      {
        type: "check",
        question: "`validar = ->(email, dominio) { email.end_with?(dominio) }`. Llamas `validar.call(\"ana@x.com\")`. ¿Qué pasa?",
        options: [
          "Devuelve `false`, porque `dominio` vale `nil` y ningún email termina en `nil`.",
          "Lanza `ArgumentError`: la lambda espera dos argumentos y recibió uno.",
          "Devuelve `true`, porque sin dominio no hay nada que rechazar.",
        ],
        answer: 1,
        explanation: "Las lambdas revisan la cantidad de argumentos, como un método. Un proc habría rellenado `dominio` con `nil` y el error aparecería después, más confuso, dentro de `end_with?`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora tus datos eran hashes y listas sueltas. Para un sistema real conviene darles forma y comportamiento propios: un `Pedido` que sabe calcular su total. Eso son las clases.",
      },
    ],
    keyTakeaways: [
      "Una lambda es un bloque convertido en objeto: se guarda, se pasa y se ejecuta con `.call`.",
      "`&` convierte una lambda en bloque; `&:metodo` llama a ese método en cada elemento.",
      "Las lambdas revisan los argumentos y su `return` es local; los procs son más permisivos.",
      "Usa lambdas para reglas guardadas como datos; usa bloques para todo lo demás.",
    ],
  },
];

export default lessons;
