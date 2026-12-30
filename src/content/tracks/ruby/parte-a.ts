import type { Lesson } from "../../types";

/** Ruby: Primeros pasos y el inicio de Colecciones y bloques (lecciones 1–6). Ver docs/curriculum/ruby.md */
const lessons: Lesson[] = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "ruby-que-es-y-primer-programa",
    title: "Qué es Ruby y tu primer programa",
    summary: "Qué problema resuelve Ruby, cómo instalarlo con un gestor de versiones, cómo probar ideas en irb y cómo ejecutar tu primer archivo .rb.",
    skillId: "ruby",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "instalar Ruby con un gestor de versiones, probar código en `irb` y ejecutar tu primer archivo `.rb`.",
    blocks: [
      {
        type: "p",
        text: "Imagina que llevas las cuentas de una pequeña librería en una planilla. Cada semana copias ventas, sumas a mano y armas un resumen. Te lleva una hora y siempre se te escapa algún error. Un programa corto podría leer las ventas y escribir el resumen en un segundo.",
      },
      {
        type: "p",
        text: "**Ruby** es un lenguaje de programación pensado para que ese tipo de programas se lean casi como frases. Su creador, Yukihiro Matsumoto, lo diseñó con una meta declarada: que programar sea agradable para las personas. Hoy se usa para scripts, herramientas y, sobre todo, aplicaciones web con Ruby on Rails, como GitHub o Shopify.",
      },
      {
        type: "term",
        term: "Intérprete",
        definition: "el programa que lee tu código Ruby y lo ejecuta línea por línea. Cuando escribes `ruby archivo.rb`, el comando `ruby` es el intérprete.",
      },
      { type: "h2", text: "Instalar Ruby sin dolores de cabeza" },
      {
        type: "p",
        text: "Tu sistema operativo quizá ya trae un Ruby, pero suele ser viejo y te obliga a usar permisos de administrador para instalar librerías. Lo habitual en los equipos es un **gestor de versiones** como `mise` o `rbenv`: instala la versión que pidas y permite que cada proyecto use la suya.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un gestor de versiones como un llavero con varias llaves. Cada proyecto tiene una cerradura distinta (Ruby 3.4, Ruby 4.0) y el gestor elige la llave correcta al entrar a la carpeta. El archivo `.ruby-version` es la etiqueta que dice qué llave usar.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Instala Ruby 4.0 y fíjalo para la carpeta actual (crea .ruby-version)
mise use ruby@4.0
ruby -v        # muestra la versión instalada

# Abre la consola interactiva para probar ideas
irb`,
        caption: "Con rbenv la idea es la misma: rbenv install y rbenv local.",
      },
      {
        type: "check",
        question: "Tu equipo mantiene una app en Ruby 3.4 y tú empiezas un proyecto nuevo en Ruby 4.0, en la misma computadora. ¿Qué te conviene?",
        options: [
          "Instalar Ruby 4.0 encima de la 3.4 y actualizar la app vieja a la fuerza para que funcione.",
          "Usar un gestor de versiones y que cada proyecto declare su versión en `.ruby-version`.",
          "Tener dos computadoras, una para cada versión, porque Ruby no admite dos instalaciones.",
        ],
        answer: 1,
        explanation: "El gestor de versiones permite convivir varias versiones: al entrar en cada carpeta, lee `.ruby-version` y usa la que corresponde. Así no rompes la app vieja ni frenas la nueva.",
      },
      { type: "h2", text: "irb: tu laboratorio" },
      {
        type: "term",
        term: "irb",
        definition: "la consola interactiva de Ruby: escribes una línea, presionas Enter y ves el resultado al instante. Ideal para probar ideas antes de escribirlas en un archivo.",
      },
      {
        type: "p",
        text: "Dentro de `irb`, escribe `2 + 3` y verás `=> 5`. La flecha muestra el valor que devolvió esa expresión. Prueba `\"hola\".upcase` o `10.0 / 4`. Para salir, escribe `exit`. Úsalo sin miedo: nada de lo que hagas ahí se guarda.",
      },
      { type: "h2", text: "Tu primer archivo" },
      {
        type: "code",
        lang: "ruby",
        code: `# resumen.rb
ventas = [1200, 850, 430]
total = ventas.sum

puts "Ventas registradas: #{ventas.size}"
puts "Total de la semana: #{total}"`,
        caption: "Ejecútalo con: ruby resumen.rb",
      },
      {
        type: "p",
        text: "Las líneas que empiezan con `#` son comentarios: notas para personas que Ruby ignora. `ventas` guarda una lista de números y `ventas.sum` los suma. `puts` imprime una línea en la terminal. Lo que va entre `#{` y `}` dentro de las comillas se reemplaza por su valor: se llama interpolación y la verás seguido.",
      },
      {
        type: "try",
        prompt: "Copia el archivo, agrega una venta de `990` a la lista y una línea que muestre el promedio usando `total / ventas.size`. ¿Qué número obtienes?",
        answer: "Con cuatro ventas, el total es 3470 y el promedio da 867, sin decimales: al dividir dos enteros, Ruby devuelve un entero y descarta el resto. Lo arreglarás en la lección de números con `fdiv` o usando un número decimal.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `ruby resumen` sin la extensión, o ejecutar el comando desde otra carpeta. Ruby responde «No such file or directory». Revisa con `ls` (o `dir` en Windows) que estás en la carpeta donde guardaste el archivo.",
      },
      {
        type: "check",
        question: "Ejecutas `ruby resumen.rb` y ves `Total de la semana: #{total}` literal, con llaves y todo. ¿Qué pasó?",
        options: [
          "La variable `total` no existe, y Ruby muestra el nombre en lugar del valor.",
          "Usaste comillas simples: en Ruby solo las comillas dobles interpolan.",
          "`puts` no puede imprimir números y deja el código de interpolación tal cual.",
        ],
        answer: 1,
        explanation: "Con comillas simples, Ruby muestra el texto tal cual. La interpolación con `#{}` solo funciona entre comillas dobles. Si la variable no existiera, verías un error, no el texto literal.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya ejecutaste Ruby. En la próxima lección vas a entender la idea que explica todo el lenguaje: en Ruby todo es un objeto, y programar es enviarles mensajes.",
      },
    ],
    keyTakeaways: [
      "Ruby es un lenguaje interpretado pensado para que el código se lea con facilidad.",
      "Instálalo con un gestor de versiones (`mise`, `rbenv`) y fija la versión con `.ruby-version`.",
      "`irb` sirve para probar ideas al instante; los programas se guardan en archivos `.rb`.",
      "`puts` imprime y `#{}` interpola valores, solo entre comillas dobles.",
    ],
  },
  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "ruby-objetos-y-mensajes",
    title: "Todo es un objeto que recibe mensajes",
    summary: "La idea central de Ruby: todo es un objeto y programar es enviarle mensajes. Lee 1 + 2 como 1.+(2) y entiende los métodos con ? y !.",
    skillId: "ruby",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué significa «enviar un mensaje», leer `1 + 2` como `1.+(2)` e interpretar los métodos que terminan en `?` y `!`.",
    blocks: [
      {
        type: "p",
        text: "En la lección anterior escribiste `ventas.sum` y `\"hola\".upcase`. Tal vez te preguntaste por qué hay un punto en el medio. Ese punto es la clave para entender Ruby: no estás llamando a una función suelta, le estás pidiendo algo a un objeto.",
      },
      {
        type: "term",
        term: "Objeto",
        definition: "un dato que, además de guardar un valor, sabe hacer cosas. El texto `\"hola\"` es un objeto que sabe ponerse en mayúsculas, contar sus letras o darse vuelta.",
      },
      {
        type: "term",
        term: "Método",
        definition: "algo que un objeto sabe hacer, con un nombre. `upcase` es un método de los textos; `sum`, un método de las listas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. No entras a la cocina a cocinar: le pides al mesero «un café». El mesero sabe qué hacer con ese pedido. En Ruby, el objeto es el mesero y el método es el pedido. Tú solo envías el mensaje; cómo se cumple es asunto del objeto.",
      },
      { type: "h2", text: "Incluso los números son objetos" },
      {
        type: "p",
        text: "En muchos lenguajes, los números son datos «simples» sin métodos. En Ruby no hay excepciones: `5`, `true`, `nil` y hasta las clases son objetos. Por eso puedes escribir `-7.abs` para el valor absoluto o `3.times` para repetir algo tres veces.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `5.class              # => Integer
-7.abs               # => 7
"hola".length        # => 4
3.times { puts "¡Hola!" }

# El + también es un mensaje: estas dos líneas son lo mismo
1 + 2                # => 3
1.+(2)               # => 3`,
        caption: "Pruébalo en irb: cada línea devuelve un valor.",
      },
      {
        type: "p",
        text: "La última parte sorprende: `1 + 2` es una forma cómoda de escribir `1.+(2)`, es decir, enviarle al objeto `1` el mensaje `+` con el argumento `2`. Ruby agrega esa «azúcar» para que el código se lea natural, pero por debajo todo funciona igual: objetos recibiendo mensajes.",
      },
      {
        type: "check",
        question: "Escribes `\"3\" + \"4\"` en irb. ¿Qué devuelve y por qué?",
        options: [
          "`7`, porque Ruby convierte los textos a números cuando ve el operador `+`.",
          "`\"34\"`, porque el objeto texto `\"3\"` entiende `+` como «unir textos».",
          "Un error, porque `+` solo existe para números y los textos se unen con `concat`.",
        ],
        answer: 1,
        explanation: "Cada objeto decide qué hace con el mensaje `+`. Los números suman y los textos se unen. Ruby nunca convierte un texto en número por su cuenta: para eso usarás `to_i`, como verás pronto.",
      },
      { type: "h2", text: "Preguntar qué sabe hacer un objeto" },
      {
        type: "p",
        text: "Como todo es un objeto, puedes preguntarle cosas. `5.class` dice de qué tipo es. `5.respond_to?(:abs)` responde `true` si el objeto entiende ese mensaje. Y `\"hola\".methods` lista todo lo que sabe hacer. Estas preguntas te ayudan a explorar sin buscar en internet.",
      },
      { type: "h2", text: "Los signos ? y ! en los nombres" },
      {
        type: "list",
        items: [
          "Un método que termina en `?` responde una pregunta con `true` o `false`: `[].empty?`, `5.even?`, `\"hola\".include?(\"ol\")`.",
          "Un método que termina en `!` es la versión «peligrosa»: suele modificar el objeto en lugar de devolver uno nuevo, como `upcase!`.",
          "Los paréntesis son opcionales: `puts(\"hola\")` y `puts \"hola\"` son lo mismo.",
        ],
      },
      {
        type: "code",
        lang: "ruby",
        code: `nombre = "ana"
nombre.upcase    # => "ANA"  (devuelve un texto nuevo)
nombre           # => "ana"  (el original no cambió)
nombre.upcase!   # => "ANA"  (modifica el original)
nombre           # => "ANA"`,
      },
      {
        type: "try",
        prompt: "En irb, crea `lista = [3, 1, 2]`. Llama a `lista.sort` y después mira `lista`. Luego llama a `lista.sort!` y mira `lista` otra vez. ¿Qué cambió en cada caso?",
        answer: "`lista.sort` devuelve `[1, 2, 3]` pero `lista` sigue siendo `[3, 1, 2]`. `lista.sort!` ordena la misma lista, así que después `lista` vale `[1, 2, 3]`. El `!` te avisa que el objeto original cambia.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El `!` no es una regla del lenguaje, es una convención. Algunos métodos modifican el objeto sin llevarlo, como `<<` para agregar a una lista. Si dudas, prueba en irb o lee la documentación con `ri Array#sort`.",
      },
      {
        type: "check",
        question: "Ves en un código ajeno `if carrito.vacio?`. Sin leer la definición, ¿qué puedes suponer?",
        options: [
          "Que vacía el carrito y devuelve la cantidad de productos que quitó.",
          "Que devuelve `true` o `false` según si el carrito está vacío.",
          "Que lanza un error si el carrito está vacío, como un control de seguridad.",
        ],
        answer: 1,
        explanation: "Por convención, el `?` marca una pregunta que responde verdadero o falso. Un método que vaciara el carrito se llamaría algo como `vaciar!`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes que todo es un objeto. Ahora toca trabajar con dos de los más usados: los textos y los números, y aprender a leer datos que escribe el usuario.",
      },
    ],
    keyTakeaways: [
      "En Ruby todo es un objeto, incluidos números, `true`, `nil` y las clases.",
      "Programar es enviar mensajes: `1 + 2` es azúcar para `1.+(2)`.",
      "Los métodos con `?` responden preguntas; los que llevan `!` suelen modificar el objeto.",
      "`class`, `respond_to?` y `methods` te permiten explorar un objeto en irb.",
    ],
  },
  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "ruby-texto-numeros-y-entrada",
    title: "Texto, números y leer la entrada",
    summary: "Lee datos de la entrada estándar, conviértelos en números sin sorpresas y muestra resultados con interpolación, format y decimales exactos.",
    skillId: "ruby",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer datos de la entrada, convertirlos en números sin sorpresas y mostrar resultados con interpolación y `format`.",
    blocks: [
      {
        type: "p",
        text: "Quieres un programita para dividir la cuenta de una cena: escribes el total y la cantidad de personas, y te dice cuánto paga cada una. Para eso tu programa tiene que leer lo que escribe el usuario, convertirlo en número y mostrar el resultado con dos decimales.",
      },
      {
        type: "term",
        term: "Entrada estándar (stdin)",
        definition: "el canal por donde un programa recibe texto: lo que escribes en la terminal o el contenido de un archivo que le pasas con `<`. En Ruby se lee con `gets` o `$stdin`.",
      },
      { type: "h2", text: "Leer una línea" },
      {
        type: "code",
        lang: "ruby",
        code: `print "Total de la cuenta: "
total = gets.chomp.to_f      # lee "4800\\n" y lo convierte en 4800.0

print "Personas: "
personas = Integer(gets)     # falla si no es un entero válido

por_persona = total / personas
puts "Cada uno paga #{format("%.2f", por_persona)}"`,
        caption: "Ejecútalo con ruby cuenta.rb y escribe los valores.",
      },
      {
        type: "p",
        text: "`gets` lee una línea, **incluido** el salto de línea final. `chomp` lo quita. `to_f` convierte el texto en número decimal y `to_i`, en entero. Sin `chomp`, comparar `gets == \"si\"` nunca daría verdadero, porque lo que llegó fue `\"si\\n\"`.",
      },
      {
        type: "check",
        question: "Tu programa hace `edad = gets.to_i` y el usuario escribe `veinte`. ¿Qué vale `edad`?",
        options: [
          "`20`, porque Ruby entiende números escritos en palabras en español e inglés.",
          "`0`, porque `to_i` devuelve cero si el texto no empieza con dígitos.",
          "Un error `ArgumentError`.",
        ],
        answer: 1,
        explanation: "`to_i` y `to_f` nunca fallan: convierten lo que pueden y si no pueden devuelven 0. Es cómodo, pero esconde errores. Si quieres que falle con datos inválidos, usa `Integer(texto)` o `Float(texto)`.",
      },
      { type: "h2", text: "Dos formas de convertir" },
      {
        type: "compare",
        caption: "Convertir el texto que escribió el usuario",
        columns: ["`\"42\".to_i`", "`Integer(\"42\")`"],
        rows: [
          { label: "Con \"42\"", values: ["42", "42"] },
          { label: "Con \"42abc\"", values: ["42 (ignora el resto)", "Error: no es un entero"] },
          { label: "Con \"hola\"", values: ["0", "Error: no es un entero"] },
          { label: "Cuándo usarlo", values: ["Datos confiables", "Datos del usuario que deben validarse"] },
        ],
      },
      { type: "h2", text: "Leer toda la entrada de una vez" },
      {
        type: "p",
        text: "Muchos programas reciben un archivo entero, por ejemplo `ruby resumen.rb < ventas.txt`. Ahí conviene leer todo junto con `$stdin.read`, que devuelve un único texto, y partirlo en líneas con `lines` o `each_line`. `strip` quita espacios al principio y al final, y `split` corta un texto en partes.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `lineas = $stdin.read.lines.map(&:strip).reject(&:empty?)
n = Integer(lineas.first)
lineas.drop(1).first(n).each do |linea|
  producto, precio = linea.split(";").map(&:strip)
  puts "#{producto.capitalize}: #{precio}"
end`,
      },
      {
        type: "p",
        text: "`map(&:strip)` aplica `strip` a cada línea y `reject(&:empty?)` descarta las vacías; los verás a fondo en las lecciones de bloques. La idea: leer todo, quitar espacios y líneas vacías, tomar la primera línea como cantidad y procesar el resto. `split(\";\")` convierte `\"pan;850\"` en `[\"pan\", \"850\"]`.",
      },
      { type: "h2", text: "Números con decimales y dinero" },
      {
        type: "term",
        term: "Float",
        definition: "un número con decimales guardado de forma aproximada. Es rápido, pero no puede representar exactamente valores como 0,1.",
      },
      {
        type: "p",
        text: "Prueba `0.1 + 0.2` en irb: da `0.30000000000000004`. No es un error de Ruby, pasa en casi todos los lenguajes. Para dinero, usa centavos enteros, `BigDecimal` o un `Rational`, que guarda la fracción exacta: `\"0.10\".to_r` es exactamente un décimo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dividir dos enteros descarta los decimales: `7 / 2` da `3`. Si necesitas el resultado con decimales, usa `7.fdiv(2)` (da `3.5`) o convierte uno de los dos con `to_f`. Para mostrar dos decimales, usa `format(\"%.2f\", valor)`.",
      },
      {
        type: "try",
        prompt: "Escribe en irb `format(\"%.2f\", 10 / 3)` y después `format(\"%.2f\", 10.fdiv(3))`. ¿Por qué dan distinto?",
        answer: "El primero da `\"3.00\"`: `10 / 3` es una división entera que vale 3, y `format` solo agrega ceros. El segundo da `\"3.33\"`, porque `fdiv` divide con decimales. El formato no recupera decimales que la división ya perdió.",
      },
      {
        type: "check",
        question: "Sumas los precios `\"19.90\"`, `\"5.10\"` y `\"0.10\"` de un archivo y quieres el total exacto con dos decimales. ¿Qué opción es más segura?",
        options: [
          "Sumar con `to_f` y confiar en que el resultado sale bien, porque son solo dos decimales.",
          "Sumar con `to_r` (fracciones exactas) y mostrar con `format(\"%.2f\", total)`.",
          "Sumar los textos con `+` y mostrar el resultado, que Ruby convierte a número al final.",
        ],
        answer: 1,
        explanation: "Con `to_r` cada precio es una fracción exacta y la suma no acumula errores de redondeo. Al final, `format` lo muestra con dos decimales. Sumar textos con `+` los uniría en lugar de sumarlos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya lees datos y los conviertes. Para que tu programa reaccione distinto según lo que llega (una cuenta en cero, un dato que falta) necesitas decisiones, y Ruby tiene una regla muy simple sobre qué es verdadero.",
      },
    ],
    keyTakeaways: [
      "`gets` lee una línea con su salto final: quítalo con `chomp`.",
      "`to_i` y `to_f` nunca fallan; `Integer()` y `Float()` rechazan datos inválidos.",
      "`$stdin.read` lee toda la entrada; `lines`, `strip` y `split` la ordenan.",
      "Para dinero, evita sumar `Float`: usa centavos, `BigDecimal` o `to_r`, y muestra con `format(\"%.2f\", valor)`.",
    ],
  },
  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "ruby-decisiones-nil-y-verdad",
    title: "Decisiones: if, case y la verdad según Ruby",
    summary: "Decide con if, unless y case/when, aprende la regla de verdad de Ruby (solo false y nil son falsos) y maneja nil con &. y ||.",
    skillId: "ruby",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "decidir con `if`, `unless` y `case`, predecir qué valores son verdaderos y manejar `nil` con `&.` y `||`.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda online cobra envío gratis desde cierto monto, aplica un descuento a los clientes frecuentes y debe saludar por nombre, aunque algunos clientes no cargaron su nombre. Cada una de esas reglas es una decisión, y la última trae un problema clásico: qué hacer cuando un dato no existe.",
      },
      { type: "h2", text: "if, unless y el modificador" },
      {
        type: "code",
        lang: "ruby",
        code: `total = 18_000

if total >= 20_000
  envio = 0
elsif total >= 10_000
  envio = 1_500
else
  envio = 3_000
end

puts "Envío gratis" if envio.zero?
puts "Te faltan #{20_000 - total}" unless envio.zero?`,
        caption: "Los guiones bajos en 20_000 solo ayudan a leer: Ruby los ignora.",
      },
      {
        type: "p",
        text: "`if` evalúa una condición y ejecuta el bloque que corresponde; `elsif` (sin la «e» de else) agrega otra opción y `end` cierra. `unless` es «si no». Para una sola línea, Ruby permite poner la condición al final: se lee como una frase en español.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "En Ruby, `if` devuelve un valor. Puedes escribir `envio = if total >= 20_000 then 0 else 3_000 end` o, para casos simples, el ternario `condición ? valor_si : valor_no`, como en `envio = total >= 20_000 ? 0 : 3_000`. Evita `unless` con `else`: se vuelve difícil de leer.",
      },
      { type: "h2", text: "Qué es verdadero en Ruby" },
      {
        type: "term",
        term: "nil",
        definition: "el objeto que representa «nada» o «no hay valor». Lo devuelve, por ejemplo, buscar en una lista algo que no está.",
      },
      {
        type: "p",
        text: "La regla de Ruby es de las más simples que existen: **solo `false` y `nil` son falsos**. Todo lo demás es verdadero, incluidos el `0`, el texto vacío `\"\"` y la lista vacía `[]`. Esto sorprende a quien viene de JavaScript o Python, donde el cero y el texto vacío cuentan como falsos.",
      },
      {
        type: "check",
        question: "Un formulario guarda `cupon = \"\"` cuando el usuario no escribe nada. Tu código dice `aplicar_descuento if cupon`. ¿Qué pasa?",
        options: [
          "No aplica el descuento, porque el texto vacío es falso.",
          "Aplica el descuento, porque en Ruby el texto vacío es verdadero.",
          "Lanza un error, porque `cupon` está vacío.",
        ],
        answer: 1,
        explanation: "Solo `false` y `nil` son falsos. Un texto vacío es verdadero, así que se aplicaría el descuento sin cupón. Pregunta explícitamente: `unless cupon.empty?`, o normaliza a `nil` los datos vacíos.",
      },
      { type: "h2", text: "Convivir con nil" },
      {
        type: "p",
        text: "El error más común de Ruby es `undefined method 'upcase' for nil`: le enviaste un mensaje a `nil`, que no lo entiende. Pasa cuando un dato que esperabas no llegó. Hay dos herramientas cortas para manejarlo.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `cliente = buscar_cliente(42)      # puede devolver nil

# &. (navegación segura): si cliente es nil, devuelve nil sin error
nombre = cliente&.nombre

# || devuelve el primer valor verdadero: un valor por defecto
saludo = "Hola, #{nombre || "visitante"}"

# ||= asigna solo si la variable es nil o false
moneda ||= "ARS"`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en `&.` como preguntar «¿hay alguien en casa?» antes de tocar el timbre. Si no hay nadie (`nil`), te vas sin hacer ruido. Pero ojo: si usas `&.` en todas partes, nunca te enteras de que faltaba alguien que sí debía estar.",
      },
      { type: "h2", text: "case/when: muchas opciones" },
      {
        type: "code",
        lang: "ruby",
        code: `categoria = case total
            when 0...10_000      then "chica"
            when 10_000...50_000 then "mediana"
            else "grande"
            end`,
        caption: "case también devuelve un valor. 0...10_000 es un rango sin el 10_000.",
      },
      {
        type: "p",
        text: "`case/when` compara un valor con varias opciones. Funciona con números, textos, rangos y hasta clases: `when Integer` coincide con cualquier entero. Más adelante verás `case/in`, su hermano más poderoso, que además compara la forma de los datos.",
      },
      {
        type: "try",
        prompt: "Escribe un `case` que reciba una nota del 1 al 10 y devuelva \"desaprobado\" (1 a 3), \"aprobado\" (4 a 7) o \"distinguido\" (8 a 10). Usa rangos.",
        answer: "Una solución: `resultado = case nota when 1..3 then \"desaprobado\" when 4..7 then \"aprobado\" when 8..10 then \"distinguido\" end`. Si la nota no está en ningún rango, `case` devuelve `nil`; puedes agregar un `else` que avise del dato inválido.",
      },
      {
        type: "check",
        question: "`usuario&.email&.downcase` devuelve `nil`. ¿Qué puedes concluir con seguridad?",
        options: [
          "Que el usuario no existe, porque `&.` solo se detiene en el primer eslabón.",
          "Que el usuario no existe o no tiene email: `&.` no te dice cuál de los dos.",
          "Que el email está en mayúsculas y `downcase` no pudo convertirlo.",
        ],
        answer: 1,
        explanation: "Cada `&.` corta la cadena si encuentra `nil`, así que el resultado `nil` puede venir de cualquier eslabón. Si te importa distinguirlos, pregunta por separado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya decides y manejas lo que falta. El siguiente paso es empaquetar lógica para reutilizarla: escribir tus propios métodos, con argumentos claros y nombres que se entiendan.",
      },
    ],
    keyTakeaways: [
      "`if`, `elsif`, `unless` y `case` devuelven un valor; el modificador `puts x if cond` sirve para una línea.",
      "Solo `false` y `nil` son falsos: `0`, `\"\"` y `[]` son verdaderos.",
      "`&.` evita errores con `nil` y `||` da un valor por defecto; úsalos donde la falta de dato es normal.",
      "`case/when` compara con números, rangos, textos y clases.",
    ],
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "ruby-metodos-y-argumentos",
    title: "Métodos y argumentos",
    summary: "Escribe tus propios métodos en Ruby: valores por defecto, argumentos con nombre, retorno implícito, métodos de una línea y nombres idiomáticos.",
    skillId: "ruby",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "escribir métodos con valores por defecto y argumentos con nombre, aprovechar el retorno implícito y nombrar con las convenciones de Ruby.",
    blocks: [
      {
        type: "p",
        text: "Tu programa de la tienda calcula el envío en tres lugares distintos: el carrito, el resumen del pedido y el correo de confirmación. Un día cambia el monto del envío gratis y tienes que corregirlo tres veces. Si olvidas una, el cliente ve dos precios distintos.",
      },
      {
        type: "p",
        text: "La solución es escribir la regla una sola vez, con un nombre, y usarla donde haga falta. Eso es un **método**. Ya usaste muchos (`upcase`, `sum`); ahora vas a crear los tuyos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un método es como una receta escrita en una tarjeta. La escribes una vez, con sus ingredientes (los argumentos), y cualquiera puede seguirla. Si cambias la receta, todos los que la usan obtienen la versión nueva.",
      },
      { type: "h2", text: "Definir y llamar" },
      {
        type: "code",
        lang: "ruby",
        code: `def costo_envio(total, gratis_desde = 20_000)
  return 0 if total >= gratis_desde
  total >= 10_000 ? 1_500 : 3_000
end

costo_envio(25_000)            # => 0
costo_envio(12_000)            # => 1500
costo_envio(12_000, 10_000)    # => 0`,
      },
      {
        type: "p",
        text: "`def` abre el método y `end` lo cierra. `gratis_desde = 20_000` es un valor por defecto: si no lo pasas, vale 20.000. Lo más llamativo es que no hay `return` al final: en Ruby, **un método devuelve el valor de su última expresión**. `return` se usa solo para salir antes, como en la primera línea.",
      },
      {
        type: "term",
        term: "Retorno implícito",
        definition: "la regla de Ruby por la que un método devuelve automáticamente el valor de la última línea que ejecutó, sin escribir `return`.",
      },
      {
        type: "check",
        question: "Este método termina con `puts \"Total: #{total}\"`. ¿Qué devuelve al llamarlo?",
        options: [
          "El texto `\"Total: ...\"`, porque es lo último que el método escribe en pantalla.",
          "`nil`, porque `puts` imprime pero devuelve `nil`, y es la última expresión.",
          "El valor de `total`, porque es la única variable que se usa en esa línea.",
        ],
        answer: 1,
        explanation: "La última expresión es `puts`, que imprime en pantalla y devuelve `nil`. Error típico: un método que «muestra» el resultado en lugar de devolverlo, y quien lo llama recibe `nil`.",
      },
      { type: "h2", text: "Argumentos con nombre" },
      {
        type: "p",
        text: "Imagina una llamada como `crear_pedido(42, true, false, 3)`. ¿Qué significa cada valor? Nadie lo sabe sin abrir la definición. Los **argumentos con nombre** resuelven eso: quien llama escribe el nombre de cada dato, en cualquier orden.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `def crear_pedido(cliente_id, envio_express: false, regalo: false)
  { cliente_id:, envio_express:, regalo: }
end

crear_pedido(42, regalo: true)
# => {cliente_id: 42, envio_express: false, regalo: true}

# Método de una línea, para cosas cortas
def con_iva(precio) = (precio * 1.21).round(2)`,
        caption: "{ cliente_id:, ... } es un atajo para { cliente_id: cliente_id, ... }.",
      },
      {
        type: "p",
        text: "Si un argumento con nombre no tiene valor por defecto (`def pagar(monto:)`), es obligatorio, y olvidarlo da un error claro: `missing keyword: :monto`. La forma `def nombre(x) = expresión` sirve para métodos de una sola expresión.",
      },
      {
        type: "compare",
        caption: "Dos formas de pasar opciones a un método",
        columns: ["Por posición", "Con nombre"],
        rows: [
          { label: "Llamada", values: ["`crear_pedido(42, false, true)`", "`crear_pedido(42, regalo: true)`"] },
          { label: "Se entiende sin leer la definición", values: ["No", "Sí"] },
          { label: "Si se agrega una opción nueva", values: ["Hay que revisar cada llamada", "Las llamadas viejas siguen funcionando"] },
        ],
      },
      { type: "h2", text: "Nombres que se leen bien" },
      {
        type: "list",
        items: [
          "`snake_case` para métodos y variables: `costo_envio`, no `costoEnvio`.",
          "Termina en `?` lo que responde sí o no: `envio_gratis?(total)`.",
          "Usa dos espacios de indentación; RuboCop o Standard revisan el estilo automáticamente.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe un método `envio_gratis?` que reciba `total` y, con nombre, `minimo:` (por defecto 20.000), y devuelva `true` o `false`. ¿Hace falta un `if`?",
        answer: "No hace falta: `def envio_gratis?(total, minimo: 20_000) = total >= minimo`. La comparación ya devuelve `true` o `false`, y por el retorno implícito ese es el resultado. Escribir `if total >= minimo then true else false end` es redundante.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las variables locales no se ven dentro de un método: si defines `iva = 1.21` fuera y lo usas dentro de `def`, Ruby dirá `undefined local variable`. Pasa el dato como argumento o usa una constante con mayúscula: `IVA = 1.21`.",
      },
      {
        type: "check",
        question: "Defines `def pagar(monto:, cuotas: 1)`. ¿Cuál de estas llamadas falla?",
        options: [
          "`pagar(monto: 5_000)`",
          "`pagar(cuotas: 3, monto: 5_000)`",
          "`pagar(5_000)`",
        ],
        answer: 2,
        explanation: "`monto:` es un argumento con nombre obligatorio, así que hay que escribir su nombre. El orden no importa y `cuotas` tiene valor por defecto. `pagar(5_000)` lo pasa por posición y Ruby lo rechaza.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus métodos ya reciben datos sueltos. Pero un pedido tiene varios productos y una tienda tiene muchos pedidos: necesitas colecciones. Empiezas por la más simple, el array.",
      },
    ],
    keyTakeaways: [
      "Un método se define con `def ... end` y devuelve su última expresión; `return` sirve para salir antes.",
      "Los argumentos con nombre hacen las llamadas legibles y permiten agregar opciones sin romper nada.",
      "`def nombre(x) = expresión` define métodos de una línea.",
      "Nombra en `snake_case` y termina en `?` los métodos que responden sí o no.",
    ],
  },
  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "ruby-arrays-y-referencias",
    title: "Arrays: listas y referencias",
    summary: "Crea, lee y modifica arrays en Ruby, desestructura valores y entiende por qué dos variables pueden apuntar a la misma lista.",
    skillId: "ruby",
    level: "principiante",
    minutes: 7,
    module: "Colecciones y bloques",
    objective: "crear, leer y modificar arrays y predecir cuándo dos variables apuntan al mismo objeto.",
    blocks: [
      {
        type: "p",
        text: "Una app de delivery muestra los últimos pedidos de un cliente, en orden. No sabes cuántos son: pueden ser dos o doscientos. Crear una variable por pedido es imposible. Necesitas una sola variable que guarde una lista que crece.",
      },
      {
        type: "term",
        term: "Array",
        definition: "una lista ordenada de objetos. Cada elemento tiene una posición (índice) que empieza en 0. Puede crecer, achicarse y mezclar tipos.",
      },
      { type: "h2", text: "Leer y agregar" },
      {
        type: "code",
        lang: "ruby",
        code: `pedidos = ["pizza", "empanadas", "sushi"]
pedidos[0]          # => "pizza"  (el primero es el 0)
pedidos[-1]         # => "sushi"  (los negativos cuentan desde el final)
pedidos[10]         # => nil      (fuera de rango, sin error)
pedidos.fetch(10, "nada")   # => "nada"

pedidos << "helado"         # agrega al final (modifica la lista)
pedidos.size                # => 4
pedidos.include?("sushi")   # => true
%w[rojo verde azul]         # => ["rojo", "verde", "azul"]`,
      },
      {
        type: "p",
        text: "Pedir una posición que no existe devuelve `nil` en lugar de un error. Es cómodo, pero puede esconder bugs: un `nil` aparece lejos de donde se originó. Si esa posición **tiene** que existir, usa `fetch`: sin valor por defecto, lanza un error claro en el momento justo.",
      },
      {
        type: "check",
        question: "`notas = [7, 9, 4]`. ¿Qué devuelve `notas[3]`?",
        options: [
          "`4`, el último elemento, porque Ruby ajusta el índice.",
          "`nil`, porque las posiciones van de 0 a 2.",
          "Un error `IndexError`, porque la posición 3 no existe.",
        ],
        answer: 1,
        explanation: "Con tres elementos, las posiciones válidas son 0, 1 y 2. El corchete fuera de rango devuelve `nil`; el error solo aparece con `fetch`. Para el último elemento, usa `notas[-1]` o `notas.last`.",
      },
      { type: "h2", text: "Desarmar una lista en variables" },
      {
        type: "code",
        lang: "ruby",
        code: `primero, segundo = ["Ana", "Beto", "Caro"]
primero      # => "Ana"

ganador, *resto = ["Ana", "Beto", "Caro"]
resto        # => ["Beto", "Caro"]

nombre, precio = "pan;850".split(";")`,
      },
      {
        type: "p",
        text: "Asignar una lista a varias variables las reparte por posición. El asterisco `*resto` junta todo lo que sobra. La última línea es muy común al leer archivos: partes una línea con `split` y nombras cada parte en un solo paso.",
      },
      { type: "h2", text: "Las variables guardan referencias" },
      {
        type: "callout",
        tone: "analogy",
        text: "Una variable no es una caja con la lista adentro: es una etiqueta pegada a la lista. Si escribes `b = a`, pegas una segunda etiqueta en **la misma** lista. Lo que hagas a través de `b` se ve desde `a`, porque hay una sola lista.",
      },
      {
        type: "term",
        term: "Referencia",
        definition: "lo que guarda una variable: una forma de llegar a un objeto, no una copia de él. Dos variables pueden referirse al mismo objeto.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `originales = ["pizza", "sushi"]
copia = originales
copia << "tacos"
originales   # => ["pizza", "sushi", "tacos"]  ¡cambió!

independiente = originales.dup     # una lista nueva
MENU = %w[pizza sushi].freeze      # nadie puede modificarla
MENU << "tacos"                    # => FrozenError`,
      },
      {
        type: "p",
        text: "`dup` crea una lista nueva con los mismos elementos. Ojo: es una copia **superficial**, los objetos de adentro siguen siendo compartidos. `freeze` congela un objeto para que nadie lo modifique; es lo habitual en constantes como `MENU`.",
      },
      {
        type: "try",
        prompt: "Escribe un método `agregar_extra(lista)` que haga `lista << \"extra\"` y devuelva la lista. Llámalo con una variable `pedido = [\"pizza\"]` y mira `pedido` después. ¿Cómo lo cambiarías para no tocar la lista original?",
        answer: "Después de la llamada, `pedido` vale `[\"pizza\", \"extra\"]`: el método recibió una referencia a la misma lista y la modificó. Para no tocarla, devuelve una lista nueva: `def agregar_extra(lista) = lista + [\"extra\"]`. El `+` crea un array nuevo en vez de modificar el que recibió.",
      },
      {
        type: "check",
        question: "Un método recibe la lista de pedidos del cliente y la ordena con `sort!` para mostrarla. Otra parte del programa luego muestra los pedidos «en el orden en que llegaron». ¿Qué ves?",
        options: [
          "El orden de llegada, porque Ruby le pasa a cada método una copia independiente de la lista.",
          "Los pedidos ordenados, porque `sort!` cambió la misma lista que usa todo el programa.",
          "Un error, porque `sort!` deja la lista congelada después de ordenarla.",
        ],
        answer: 1,
        explanation: "El método recibió una referencia, no una copia. `sort!` reordenó esa lista y el cambio se ve en todas partes. Usa `sort`, que devuelve una lista nueva, cuando no quieras afectar a nadie más.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los arrays guardan cosas por posición. Pero muchas veces quieres buscar por un nombre: el precio de «pizza», el email del cliente 42. Para eso existen los hashes y los símbolos.",
      },
    ],
    keyTakeaways: [
      "Un array es una lista ordenada que empieza en la posición 0; los índices negativos cuentan desde el final.",
      "El corchete fuera de rango devuelve `nil`; `fetch` falla a tiempo cuando el dato debe existir.",
      "Las variables guardan referencias: `b = a` no copia, y `dup` copia solo un nivel.",
      "`freeze` protege constantes; prefiere métodos que devuelven una lista nueva en lugar de modificar la que recibes.",
    ],
  },
];

export default lessons;
