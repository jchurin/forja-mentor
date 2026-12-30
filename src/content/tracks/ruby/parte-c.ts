import type { Lesson } from "../../types";

/** Ruby: Objetos y datos, y el inicio de El ecosistema (lecciones 13–18). Ver docs/curriculum/ruby.md */
const lessons: Lesson[] = [
  // ───────────────────────── 13 ─────────────────────────
  {
    slug: "ruby-clases-y-objetos",
    title: "Clases y objetos",
    summary: "Escribe tus propias clases en Ruby: initialize, variables de instancia, attr_reader, métodos privados, to_s y comparaciones con Comparable.",
    skillId: "ruby",
    level: "intermedio",
    minutes: 8,
    module: "Objetos y datos",
    objective: "escribir una clase con `initialize`, `attr_reader`, métodos privados y `Comparable`.",
    blocks: [
      {
        type: "p",
        text: "En tu app de billetera virtual, cada cuenta es un hash: `{ titular: \"Ana\", saldo: 100 }`. Cualquier parte del código puede escribir `cuenta[:saldo] = -500` y nadie se entera. Las reglas (no aceptar depósitos negativos, no quedar en rojo) están repartidas por todos lados o, peor, no están.",
      },
      {
        type: "term",
        term: "Clase",
        definition: "el molde con el que se fabrican objetos de un tipo: qué datos guarda cada uno y qué sabe hacer. `Cuenta` es la clase; la cuenta de Ana es un objeto hecho con ese molde.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el formulario para abrir una cuenta en un banco. El formulario en blanco es la clase: dice qué datos hacen falta. Cada formulario completado es un objeto distinto, con sus propios datos. Y solo el cajero (los métodos de la cuenta) puede cambiar el saldo.",
      },
      { type: "h2", text: "Tu primera clase" },
      {
        type: "code",
        lang: "ruby",
        code: `class Cuenta
  attr_reader :titular, :saldo

  def initialize(titular, saldo: 0)
    @titular = titular
    @saldo = saldo
  end

  def depositar(monto)
    raise ArgumentError, "monto inválido" unless monto.positive?
    @saldo += monto
    self
  end
end`,
        caption: "Uso: Cuenta.new(\"Ana\", saldo: 100).depositar(50).saldo devuelve 150.",
      },
      {
        type: "p",
        text: "`Cuenta.new` crea un objeto y llama a `initialize` con los argumentos. Las variables con `@`, como `@saldo`, son **variables de instancia**: cada objeto tiene las suyas y viven mientras viva el objeto. `attr_reader :saldo` crea un método para leerla desde afuera, pero no para cambiarla. Devolver `self` permite encadenar llamadas.",
      },
      {
        type: "term",
        term: "Variable de instancia",
        definition: "una variable que empieza con `@` y pertenece a un objeto concreto. La cuenta de Ana y la de Beto tienen cada una su propio `@saldo`.",
      },
      {
        type: "check",
        question: "Con la clase de arriba, alguien escribe `cuenta.saldo = 1_000_000`. ¿Qué pasa?",
        options: [
          "El saldo cambia a un millón, porque los atributos de Ruby son públicos para leer y escribir.",
          "Error `NoMethodError`: `attr_reader` crea el método para leer, no para escribir.",
          "Ruby lo ignora en silencio y el saldo queda como estaba antes.",
        ],
        answer: 1,
        explanation: "`attr_reader` define `saldo`, pero no `saldo=`. Así, la única forma de cambiar el saldo es `depositar`, que valida el monto. Si quisieras permitirlo, usarías `attr_accessor`, pero aquí romperías la regla.",
      },
      { type: "h2", text: "Lo privado se queda adentro" },
      {
        type: "code",
        lang: "ruby",
        code: `class Cuenta
  include Comparable

  def <=>(otra) = saldo <=> otra.saldo
  def to_s = "#{titular}: $#{saldo}"

  private

  def validar!(monto)
    raise ArgumentError, "monto inválido" unless monto.positive?
  end
end`,
        caption: "Ruby permite reabrir la clase y agregar métodos.",
      },
      {
        type: "p",
        text: "Todo lo que va después de `private` solo se puede llamar desde dentro del objeto. Así escondes los detalles y dejas a la vista solo lo que otros deben usar. `raise` lanza un error y corta el método; lo verás a fondo en la lección de excepciones. `to_s` define cómo se muestra el objeto en `puts` y en la interpolación.",
      },
      {
        type: "p",
        text: "`<=>` es el operador «nave espacial»: devuelve -1, 0 o 1 según cuál sea menor. Con `include Comparable` y ese método, tu clase gana gratis `<`, `>`, `between?` y `clamp`, y una lista de cuentas puede usar `max` o `sort`.",
      },
      {
        type: "compare",
        caption: "Hash suelto frente a clase",
        columns: ["`{ titular:, saldo: }`", "`Cuenta`"],
        rows: [
          { label: "Quién puede cambiar el saldo", values: ["Cualquiera, con cualquier valor", "Solo `depositar`, que valida"] },
          { label: "Dónde están las reglas", values: ["Repartidas por el código", "En un solo lugar"] },
          { label: "Si escribes mal un campo", values: ["`nil` silencioso", "`NoMethodError` al instante"] },
        ],
      },
      {
        type: "try",
        prompt: "Agrega a `Cuenta` un método `retirar(monto)` que no permita dejar el saldo en negativo. ¿Qué haces si el monto es mayor que el saldo?",
        answer: "Una opción: `def retirar(monto); validar!(monto); raise ArgumentError, \"saldo insuficiente\" if monto > saldo; @saldo -= monto; self; end`. Lanzar un error deja claro que la operación no ocurrió; en la lección de excepciones verás cómo crear un error propio como `SaldoInsuficiente`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para el ejercicio de caché de abajo: los hashes de Ruby recuerdan el orden de inserción. Si borras una clave con `delete` y la vuelves a guardar, pasa al final; `shift` quita la primera. Encapsula eso en una clase con `get` y `put`.",
      },
      {
        type: "check",
        question: "Creas `a = Cuenta.new(\"Ana\")` y `b = Cuenta.new(\"Beto\")`, y haces `a.depositar(100)`. ¿Cuánto vale `b.saldo`?",
        options: [
          "100, porque las dos cuentas son de la misma clase.",
          "0, porque cada objeto tiene su propio `@saldo`.",
          "`nil`, porque Beto nunca depositó.",
        ],
        answer: 1,
        explanation: "La clase es el molde; cada objeto tiene sus propias variables de instancia. `b` arrancó con el valor por defecto `saldo: 0` y nada lo cambió.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Pronto vas a querer que varias clases compartan comportamiento: que tanto `Cuenta` como `Pedido` sepan registrar su historial. En Ruby eso se hace sobre todo con módulos, y un poco con herencia.",
      },
    ],
    keyTakeaways: [
      "Una clase es el molde; `new` crea objetos y llama a `initialize`.",
      "Las variables con `@` pertenecen a cada objeto; `attr_reader` las expone solo para leer.",
      "Lo que va después de `private` queda escondido: deja a la vista solo lo necesario.",
      "Define `to_s` para mostrar y `<=>` con `Comparable` para comparar y ordenar.",
    ],
    practice: ["ruby-cache-lru"],
  },
  // ───────────────────────── 14 ─────────────────────────
  {
    slug: "ruby-modulos-mixins-y-herencia",
    title: "Módulos, mixins y herencia",
    summary: "Comparte comportamiento entre clases con herencia y módulos: include, extend, prepend, super sin sorpresas, ancestors y duck typing.",
    skillId: "ruby",
    level: "intermedio",
    minutes: 8,
    module: "Objetos y datos",
    objective: "compartir comportamiento con `include`, `extend` y `prepend`, usar `super` sin sorpresas y leer `ancestors`.",
    blocks: [
      {
        type: "p",
        text: "Tu sistema tiene cuentas, pedidos y usuarios, y los tres necesitan guardar un historial de cambios para auditoría. Copiar el mismo código en tres clases es la receta para que un día una de las copias quede desactualizada. Necesitas escribirlo una vez y «enchufarlo» donde haga falta.",
      },
      { type: "h2", text: "Herencia: un hijo de una sola clase" },
      {
        type: "code",
        lang: "ruby",
        code: `class Cuenta
  def initialize(titular)
    @titular = titular
  end
end

class CuentaSueldo < Cuenta
  def initialize(titular, empleador)
    super(titular)          # llama al initialize de Cuenta
    @empleador = empleador
  end
end`,
      },
      {
        type: "p",
        text: "`CuentaSueldo < Cuenta` dice «una cuenta sueldo es una cuenta»: hereda todos sus métodos y puede agregar o cambiar algunos. `super` llama a la versión del padre. Ruby solo permite **un** padre, así que la herencia sirve para relaciones «es un» claras, no para compartir cualquier cosa.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`super` sin paréntesis reenvía **todos** los argumentos que recibió el método actual. En el ejemplo, un `super` sin paréntesis le pasaría `titular` y `empleador` al padre, que espera solo uno: `ArgumentError`. Escribe `super(titular)` o `super()` cuando quieras elegir qué pasar.",
      },
      {
        type: "check",
        question: "En `def initialize(nombre, edad)` de una clase hija, escribes `super` sin paréntesis y el padre tiene `def initialize(nombre)`. ¿Qué pasa?",
        options: [
          "Funciona: Ruby le pasa al padre solo los argumentos que necesita, en orden.",
          "Falla con `ArgumentError`: `super` le pasa los dos argumentos al padre.",
          "No llama al padre: sin paréntesis, `super` se ignora.",
        ],
        answer: 1,
        explanation: "Sin paréntesis, `super` reenvía exactamente los argumentos recibidos. El padre recibe dos y espera uno. La solución es `super(nombre)`.",
      },
      { type: "h2", text: "Módulos: comportamiento para enchufar" },
      {
        type: "term",
        term: "Módulo",
        definition: "un paquete de métodos y constantes que no puede crear objetos. Se «mezcla» en clases para darles comportamiento, o agrupa clases bajo un nombre común.",
      },
      {
        type: "term",
        term: "Mixin",
        definition: "un módulo que se incluye en una clase para sumarle métodos. Una clase puede incluir muchos mixins, aunque tenga un solo padre.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La herencia es como tu apellido: viene de una sola familia. Los mixins son como los cursos que tomas: primeros auxilios, inglés, manejo. Puedes sumar todos los que quieras, sin importar tu familia.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `module Auditable
  def registrar(accion)
    historial << "#{self.class.name}: #{accion}"
  end

  def historial = (@historial ||= [])
end

class Cuenta
  include Auditable
end

class Pedido
  include Auditable
end`,
      },
      {
        type: "p",
        text: "Con `include`, los métodos del módulo pasan a ser métodos de cada objeto de la clase. Ahora cuentas y pedidos saben `registrar`. Los módulos también sirven como **espacios de nombres**: `Pagos::Cliente` y `Envios::Cliente` pueden convivir sin chocar.",
      },
      { type: "h2", text: "include, extend, prepend y ancestors" },
      {
        type: "compare",
        caption: "Tres formas de mezclar un módulo",
        columns: ["Qué agrega", "Uso típico"],
        rows: [
          { label: "`include`", values: ["Métodos a cada objeto, buscados después de la clase", "Comportamiento compartido (`Comparable`, `Auditable`)"] },
          { label: "`extend`", values: ["Métodos a la clase misma", "Constructores como `Cuenta.demo`"] },
          { label: "`prepend`", values: ["Métodos buscados antes que los de la clase", "Envolver un método y llamar al original con `super`"] },
        ],
      },
      {
        type: "p",
        text: "Cuando envías un mensaje, Ruby busca el método en una fila ordenada de clases y módulos y usa el primero que encuentra. `Cuenta.ancestors` te muestra esa fila. Si «tu método no se ejecuta», mira `ancestors` y `objeto.method(:nombre).owner` para saber quién lo está respondiendo.",
      },
      {
        type: "try",
        prompt: "En irb, define `module Saludo; def hola = \"hola\"; end` y `class Persona; include Saludo; end`. Ejecuta `Persona.ancestors`. ¿Dónde aparece `Saludo`?",
        answer: "Aparece justo después de `Persona`: `[Persona, Saludo, Object, Kernel, BasicObject]` (en algunas consolas verás algún módulo más). Ruby busca primero en la clase y después en el módulo incluido. Con `prepend`, `Saludo` aparecería antes que `Persona`.",
      },
      { type: "h2", text: "Duck typing: importa lo que sabe hacer" },
      {
        type: "p",
        text: "En Ruby casi nunca preguntas «¿eres una `Cuenta`?». Preguntas, en la práctica, «¿sabes `depositar`?». Si un objeto responde al mensaje, sirve. Se llama **duck typing**: «si camina como pato y hace cua, es un pato». Por eso los módulos y los métodos con buen nombre importan más que las jerarquías largas.",
      },
      {
        type: "check",
        question: "Quieres que `Cuenta`, `Pedido` y `Usuario` sepan exportarse a JSON del mismo modo, y no tienen nada más en común. ¿Qué eliges?",
        options: [
          "Una clase padre `Exportable` de la que hereden las tres.",
          "Un módulo `Exportable` que incluyen las tres.",
          "Copiar el método en cada clase.",
        ],
        answer: 1,
        explanation: "No son «un tipo de» algo común, solo comparten una habilidad: eso es un mixin. Con herencia gastarías el único padre que tienen, y copiar el método multiplica los lugares para equivocarse.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus objetos ya validan sus reglas y lanzan errores cuando algo está mal. En la próxima lección vas a aprender a manejar esos errores: rescatarlos, crear los tuyos y reintentar cuando tenga sentido.",
      },
    ],
    keyTakeaways: [
      "Una clase hereda de un solo padre con `<`; úsalo para relaciones «es un» claras.",
      "`super` sin paréntesis reenvía todos los argumentos; elige con `super(x)` o `super()`.",
      "Los módulos se mezclan con `include` (objetos), `extend` (la clase) o `prepend` (envolver).",
      "`ancestors` muestra dónde busca Ruby cada método; en Ruby importa lo que un objeto sabe hacer.",
    ],
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    slug: "ruby-excepciones-y-errores",
    title: "Excepciones: cuando algo sale mal",
    summary: "Rescata errores con rescue y ensure, crea tu propia jerarquía de excepciones, reintenta con límite y entiende por qué nunca rescatar Exception.",
    skillId: "ruby",
    level: "intermedio",
    minutes: 8,
    module: "Objetos y datos",
    objective: "rescatar errores con `rescue` y `ensure`, crear excepciones propias y reintentar con límite.",
    blocks: [
      {
        type: "p",
        text: "Tu app cobra con una pasarela de pagos. A veces la tarjeta es rechazada, a veces la red tarda demasiado y a veces hay un bug en tu código. Son tres problemas muy distintos: al cliente le avisas, la red la reintentas y el bug lo quieres ver en tus alertas. Tratarlos igual es un error.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un objeto que Ruby «lanza» cuando algo sale mal y que corta la ejecución normal hasta que alguien la «rescata». Si nadie la rescata, el programa termina con un mensaje.",
      },
      { type: "h2", text: "raise, rescue y ensure" },
      {
        type: "code",
        lang: "ruby",
        code: `def leer_config(ruta)
  JSON.parse(File.read(ruta), symbolize_names: true)
rescue Errno::ENOENT
  warn "No existe #{ruta}; uso valores por defecto"
  {}
rescue JSON::ParserError => e
  raise ConfigInvalida, "#{ruta} está mal escrito: #{e.message}"
ensure
  puts "Lectura de configuración terminada"
end`,
      },
      {
        type: "p",
        text: "Si algo falla dentro del método, Ruby busca el primer `rescue` que coincida con el tipo de error. `=> e` guarda la excepción para leer su mensaje. `ensure` corre **siempre**, haya error o no: es el lugar para cerrar archivos o conexiones. Un método funciona como un bloque `begin` implícito, así que no hace falta escribirlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las alarmas de un edificio. Cada piso tiene un responsable para cierto tipo de alarma: el de seguridad atiende intrusos, el de mantenimiento, pérdidas de agua. Si nadie en el piso sabe qué hacer, la alarma sube al siguiente. Si llega a la planta baja sin respuesta, se evacua el edificio: el programa termina.",
      },
      {
        type: "check",
        question: "Un método abre un archivo, lo procesa y debe cerrarlo aunque el procesamiento falle. ¿Dónde va el cierre?",
        options: [
          "Al final del método, después del procesamiento.",
          "En `ensure`, que se ejecuta siempre.",
          "En `rescue`, porque solo hace falta cerrar si hay error.",
        ],
        answer: 1,
        explanation: "Si el cierre va al final y algo falla antes, nunca se ejecuta. En `rescue` solo correría con error. `ensure` corre en los dos casos. En Ruby, además, `File.open(ruta) { |f| ... }` con bloque cierra el archivo por ti.",
      },
      { type: "h2", text: "La jerarquía y la regla de oro" },
      {
        type: "diagram",
        caption: "Un rescue sin clase captura StandardError y todo lo que cuelga de él, que es lo que quieres casi siempre.",
        layout: "nested",
        root: {
          label: "Exception",
          sub: "la raíz: nunca la rescates",
          children: [
            { label: "Interrupt, SystemExit", sub: "Ctrl+C, exit, señales" },
            {
              label: "StandardError",
              sub: "errores de aplicación",
              highlight: true,
              children: [{ label: "ArgumentError, KeyError…" }, { label: "Pagos::Error", sub: "tus errores", highlight: true }],
            },
          ],
        },
      },
      {
        type: "p",
        text: "**Nunca** escribas `rescue Exception`: atraparías el Ctrl+C y la orden de apagar el proceso, y tu programa dejaría de responder a ellas. Tus errores propios heredan de `StandardError`, idealmente a través de una clase base por cada área de tu sistema.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `module Pagos
  class Error < StandardError; end
  class TarjetaRechazada < Error; end
  class TiempoAgotado < Error; end
end

begin
  cobrar(pedido)
rescue Pagos::TarjetaRechazada => e
  avisar_al_cliente(e.message)
rescue Pagos::Error => e
  registrar_error(e)        # cualquier otro error de pagos
end`,
      },
      { type: "h2", text: "Reintentar con límite" },
      {
        type: "code",
        lang: "ruby",
        code: `intentos = 0
begin
  intentos += 1
  cliente_http.get("/precios")
rescue Net::ReadTimeout
  raise if intentos >= 3       # se rinde y relanza el mismo error
  sleep(0.2 * 2**intentos)     # espera cada vez más
  retry
end`,
      },
      {
        type: "p",
        text: "`retry` vuelve a ejecutar el `begin` desde el principio. Úsalo solo para errores pasajeros, como una red lenta, y siempre con un contador: sin límite es un bucle infinito. `raise` solo, sin argumentos, relanza la misma excepción y conserva el rastro de dónde ocurrió.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Evita `valor = algo rescue nil` y los `rescue` vacíos: esconden también tus bugs, como un `NoMethodError` por un nombre mal escrito. Rescata la clase exacta que esperas y deja que lo inesperado llegue a tus alertas.",
      },
      {
        type: "try",
        prompt: "Tu método `buscar_usuario(id)` puede no encontrar al usuario. ¿Lanzarías una excepción o devolverías `nil`? Piensa en quién llama al método.",
        answer: "Depende de si es normal no encontrarlo. Si es esperable (un buscador), devolver `nil` es más simple. Si debería existir siempre (el usuario de la sesión), una excepción avisa del problema. Muchas librerías ofrecen las dos versiones: `find_by` devuelve `nil` y `find` lanza error.",
      },
      {
        type: "check",
        question: "La pasarela responde «tarjeta rechazada». ¿Conviene reintentar con `retry`?",
        options: [
          "Sí, siempre conviene reintentar tres veces, porque las pasarelas fallan a menudo.",
          "No: el rechazo no es pasajero; reintentar no cambia nada y puede duplicar cobros.",
          "Sí, pero sin límite de intentos, hasta que la pasarela termine aceptando la tarjeta.",
        ],
        answer: 1,
        explanation: "`retry` sirve para fallas pasajeras, como un tiempo agotado. Un rechazo es una respuesta definitiva: hay que avisar al cliente. Reintentar cobros también puede duplicarlos si la pasarela no los protege.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos errores vienen de datos que no tienen la forma esperada: un JSON sin un campo, un comando mal escrito. Ruby tiene una herramienta para validar la forma de los datos y extraer valores en un solo paso: el pattern matching.",
      },
    ],
    keyTakeaways: [
      "`rescue` atrapa errores por tipo, en orden; `ensure` se ejecuta siempre.",
      "Nunca rescates `Exception`: tus errores heredan de `StandardError` con una clase base por área.",
      "`retry` solo para fallas pasajeras y con un límite de intentos.",
      "No escondas errores con `rescue nil`: rescata la clase exacta que esperas.",
    ],
  },
  // ───────────────────────── 16 ─────────────────────────
  {
    slug: "ruby-pattern-matching-case-in",
    title: "Pattern matching con case/in",
    summary: "Valida y desestructura hashes, arrays y objetos Data con case/in: patrones de valor, array y hash, guardas, pin y la forma de una línea.",
    skillId: "ruby",
    level: "intermedio",
    minutes: 9,
    module: "Objetos y datos",
    objective: "validar y desestructurar hashes, arrays y objetos `Data` con `case/in`, guardas y pin.",
    blocks: [
      {
        type: "p",
        text: "Tu app recibe avisos (webhooks) de una pasarela de pagos. Algunos son pagos, otros reembolsos, y a veces llega uno con un campo faltante. Con `if` terminarías escribiendo `if evento[:tipo] == \"pago\" && evento[:monto].is_a?(Integer) && ...` en cascada. Lo que quieres es describir la forma esperada y que Ruby la compruebe.",
      },
      {
        type: "term",
        term: "Pattern matching",
        definition: "comparar un dato con un patrón que describe su forma («un hash con `tipo` igual a \"pago\" y un `monto` entero») y, si coincide, extraer sus partes en variables.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el juego de encastre de los niños: la pieza con forma de estrella solo entra en el hueco de estrella. Cada `in` es un hueco con una forma; Ruby prueba la pieza en cada hueco, en orden, y se queda con el primero donde encaja.",
      },
      { type: "h2", text: "Patrones de hash" },
      {
        type: "code",
        lang: "ruby",
        code: `def procesar(evento)
  case evento
  in { tipo: "pago", monto: Integer => monto } if monto > 100_000
    "Pago grande de #{monto}: revisar"
  in { tipo: "pago", monto: Integer => monto }
    "Pago de #{monto}"
  in { tipo: "reembolso", pedido: { id: String => id } }
    "Reembolso del pedido #{id}"
  in { tipo: String => tipo }
    "Evento desconocido: #{tipo}"
  end
end`,
      },
      {
        type: "p",
        text: "Cada `in` describe una forma. `Integer => monto` comprueba que el valor sea entero **y** lo guarda en `monto`. El `if` al final es una **guarda**: una condición extra. Los patrones de hash ignoran las claves que no mencionas, y se pueden anidar, como el `pedido` del reembolso.",
      },
      {
        type: "check",
        question: "Llega `{ tipo: \"pago\", monto: \"500\" }` (el monto como texto). ¿Con cuál rama coincide?",
        options: [
          "Con «Pago de 500», porque Ruby convierte el texto `\"500\"` en número al comparar con `Integer`.",
          "Con «Evento desconocido: pago»: `\"500\"` no es `Integer` y la última rama solo pide un `tipo` de texto.",
          "Con ninguna: lanza `NoMatchingPatternError` porque el monto no es un número.",
        ],
        answer: 1,
        explanation: "Las dos ramas de pago exigen un `Integer`. La última solo pide que `tipo` sea un `String`, así que esa coincide. Si tampoco coincidiera y no hubiera `else`, Ruby lanzaría `NoMatchingPatternError`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las claves de los patrones de hash son símbolos. Si el webhook llega como JSON, parsea con `JSON.parse(cuerpo, symbolize_names: true)`; con claves de texto, ningún patrón coincidirá.",
      },
      { type: "h2", text: "Patrones de array" },
      {
        type: "code",
        lang: "ruby",
        code: `case linea.split
in ["deposito", /\\A[1-9]\\d*\\z/ => n]
  depositar(Integer(n))
in ["transferir", /\\A[1-9]\\d*\\z/ => n, destino]
  transferir(Integer(n), destino)
in ["saldo"]
  mostrar_saldo
else
  puts "comando inválido"
end`,
        caption: "La expresión regular exige un entero positivo sin ceros a la izquierda.",
      },
      {
        type: "p",
        text: "Un patrón de array exige la cantidad exacta de elementos: `[\"saldo\"]` no coincide con `[\"saldo\", \"extra\"]`. Cada posición puede ser un valor fijo, una clase, una expresión regular o un nombre que captura cualquier cosa, como `destino`. `[primero, *resto]` captura el resto. El `else` atrapa todo lo que no encaja.",
      },
      {
        type: "list",
        items: [
          "`\"ok\" | \"aceptado\"`: alternativas, una u otra.",
          "`^esperado`: el **pin** compara con el valor de una variable que ya existe, en lugar de capturar.",
          "`{ nombre: String, **nil }`: exige que no haya otras claves.",
        ],
      },
      { type: "h2", text: "Tus objetos también encajan" },
      {
        type: "term",
        term: "Data",
        definition: "una forma corta de crear objetos de valor inmutables con campos fijos: `Punto = Data.define(:x, :y)`. Dos objetos con los mismos datos son iguales.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `Pago = Data.define(:monto, :moneda)

def describir(pago)
  case pago
  in Pago[monto: 0] then "gratis"
  in Pago[monto:, moneda: "USD"] then "#{monto} dólares"
  in Pago[monto:, moneda:] then "#{monto} #{moneda}"
  end
end

describir(Pago.new(monto: 50, moneda: "USD"))   # => "50 dólares"`,
      },
      {
        type: "p",
        text: "`Pago[monto: 0]` comprueba que sea un `Pago` y que su monto sea cero. `monto:` sin valor captura el campo en una variable del mismo nombre. Tus propias clases pueden participar definiendo `deconstruct_keys`, que devuelve un hash con sus campos.",
      },
      {
        type: "try",
        prompt: "Escribe una línea que extraiga `usuario` y `puerto` de `config = { db: { usuario: \"app\", puerto: 5432 } }` usando `=>`.",
        answer: "`config => { db: { usuario:, puerto: } }`. Después de esa línea, `usuario` vale `\"app\"` y `puerto` vale `5432`. Si la forma no coincide, lanza `NoMatchingPatternError`. Para solo preguntar sin lanzar error, usa `config in { db: { puerto: Integer } }`, que devuelve `true` o `false`.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos el pattern matching aporta más?",
        options: [
          "Para comprobar si un número es mayor que cero, escribiendo una rama `in` por cada caso.",
          "Para validar y desarmar comandos o mensajes con formas distintas que llegan de afuera.",
          "Para reemplazar todos los `if` del programa, porque `case in` siempre es más rápido.",
        ],
        answer: 1,
        explanation: "Brilla cuando los datos pueden tener varias formas y hay que validar y extraer a la vez: webhooks, comandos, mensajes de colas. Para una comparación simple, un `if` es más claro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con el ejercicio de abajo vas a armar un intérprete de comandos con `case/in`. Después salimos del lenguaje al ecosistema: cómo usar librerías de otras personas con gems y Bundler.",
      },
    ],
    keyTakeaways: [
      "`case/in` compara la forma de los datos y extrae valores en el mismo paso.",
      "`Clase => nombre` comprueba y captura; las guardas `if` agregan condiciones.",
      "Los patrones de array exigen la cantidad exacta; los de hash ignoran claves extra y usan símbolos.",
      "`Data.define` crea objetos de valor que encajan en patrones; sin coincidencia ni `else`, Ruby lanza `NoMatchingPatternError`.",
    ],
    practice: ["ruby-comandos-con-pattern-matching"],
  },
  // ───────────────────────── 17 ─────────────────────────
  {
    slug: "ruby-gems-y-bundler",
    title: "Gems y Bundler",
    summary: "Gestiona dependencias en Ruby: qué es una gem, el Gemfile, Gemfile.lock, el operador ~>, bundle exec y cómo actualizar sin romper nada.",
    skillId: "ruby",
    level: "intermedio",
    minutes: 8,
    module: "El ecosistema y Ruby avanzado",
    objective: "declarar dependencias en un `Gemfile`, explicar para qué sirve `Gemfile.lock` y actualizar gems sin romper el proyecto.",
    blocks: [
      {
        type: "p",
        text: "Tu app necesita hablar con una base de datos, enviar correos y leer archivos de Excel. Programar todo desde cero llevaría meses. Otras personas ya lo resolvieron y lo publicaron. El problema es otro: que tu compu, la de tu compañera y el servidor usen **exactamente** las mismas versiones.",
      },
      {
        type: "term",
        term: "Gem",
        definition: "un paquete de código Ruby listo para usar, con nombre, versión y dependencias. Se publican en rubygems.org y se instalan con el comando `gem`.",
      },
      {
        type: "term",
        term: "Bundler",
        definition: "la herramienta que lee la lista de gems de tu proyecto, encuentra versiones compatibles entre sí y garantiza que todos usen las mismas.",
      },
      { type: "h2", text: "El Gemfile: lo que pides" },
      {
        type: "code",
        lang: "ruby",
        code: `# Gemfile
source "https://rubygems.org"

gem "pg", "~> 1.5"              # base de datos PostgreSQL
gem "faraday", "~> 2.12"        # llamadas HTTP
gem "csv"                       # desde Ruby 3.4 ya no viene incluida

group :development, :test do
  gem "rspec", "~> 3.13"
  gem "rubocop", require: false
end`,
      },
      {
        type: "p",
        text: "El `Gemfile` es la lista de gems que tu proyecto necesita, con las versiones que aceptas. Los grupos separan lo que solo hace falta para desarrollar y testear. Algunas librerías que antes venían con Ruby, como `csv`, hoy son gems aparte y hay que declararlas.",
      },
      {
        type: "term",
        term: "Operador pesimista (~>)",
        definition: "la forma habitual de aceptar versiones compatibles. `~> 2.12` permite 2.12, 2.13 o 2.99, pero no 3.0, que podría romper tu código.",
      },
      {
        type: "check",
        question: "Tu Gemfile dice `gem \"faraday\", \"~> 2.12\"`. Sale la versión 3.0 con cambios grandes. ¿Qué hace `bundle update faraday`?",
        options: [
          "Instala la 3.0, porque `bundle update` siempre trae la más nueva.",
          "Se queda en la última 2.x: `~> 2.12` no acepta la 3.0.",
          "Desinstala faraday, porque la 2.12 quedó obsoleta.",
        ],
        answer: 1,
        explanation: "El operador pesimista acepta cambios menores (2.13, 2.14…) pero corta antes de la siguiente versión mayor. Para pasar a la 3.0, cambias el Gemfile a propósito y lees qué cambió.",
      },
      { type: "h2", text: "Gemfile.lock: lo que obtuviste" },
      {
        type: "callout",
        tone: "analogy",
        text: "El `Gemfile` es tu lista del supermercado: «leche, cualquier marca entera». El `Gemfile.lock` es el ticket: «Leche entera marca X, 1 litro, lote 4521». Con el ticket, cualquiera puede comprar exactamente lo mismo que tú.",
      },
      {
        type: "p",
        text: "Al ejecutar `bundle install`, Bundler elige versiones concretas de cada gem, incluidas las dependencias de tus dependencias, y las anota en `Gemfile.lock`. En una aplicación, ese archivo **siempre** se sube al repositorio: es lo que hace que la CI y producción instalen lo mismo que tú probaste.",
      },
      {
        type: "code",
        lang: "bash",
        code: `bundle install            # instala lo que dice el lock (o lo crea)
bundle add sidekiq        # agrega una gem al Gemfile y la instala
bundle update faraday     # actualiza solo esa gem
bundle outdated           # muestra qué gems tienen versiones nuevas
bundle exec rspec         # ejecuta con las versiones del lock`,
      },
      {
        type: "p",
        text: "`bundle exec` importa: sin él, el comando `rspec` podría usar otra versión instalada en tu computadora. En los proyectos con Rails verás atajos en `bin/`, como `bin/rails`, que ya hacen esto por ti.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No ejecutes `bundle update` sin nombre de gem en un proyecto grande: actualiza todo a la vez y, si algo se rompe, no sabrás qué fue. Actualiza de a una, lee las notas de las versiones mayores y deja que Dependabot o Renovate te abran cambios pequeños.",
      },
      { type: "h2", text: "Cada gem es código ajeno" },
      {
        type: "p",
        text: "Una gem se ejecuta con todos los permisos de tu app. Antes de agregar una, mira si se mantiene y cuántas dependencias trae. Desconfía de nombres casi iguales a gems populares: es un ataque real. Y suma `bundle audit` a la CI para detectar versiones con fallas de seguridad conocidas.",
      },
      {
        type: "try",
        prompt: "Clonas un proyecto y `bundle exec rspec` falla en tu compu, pero pasa en la CI. ¿Qué dos cosas revisarías primero?",
        answer: "Primero, la versión de Ruby: compara `ruby -v` con `.ruby-version`. Segundo, que instalaste lo que dice el lock con `bundle install` y que no modificaste `Gemfile.lock` sin querer (`git status`). Casi siempre la diferencia está en una de las dos.",
      },
      {
        type: "check",
        question: "Un compañero propone borrar `Gemfile.lock` del repositorio «porque genera conflictos». ¿Qué problema traería?",
        options: [
          "Ninguno: Bundler lo regenera igual en todos lados y siempre elige exactamente las mismas versiones.",
          "Cada máquina podría instalar versiones distintas, y lo que anda en tu compu fallaría en producción.",
          "Las gems dejarían de instalarse, porque `bundle install` necesita el lock para arrancar.",
        ],
        answer: 1,
        explanation: "Sin el lock, cada `bundle install` elige las versiones más nuevas que permite el Gemfile en ese momento. Los conflictos del lock se resuelven ejecutando `bundle install` después de unir los cambios, no borrándolo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Al leer el código de gems populares, y sobre todo de Rails, vas a encontrar líneas como `has_many :pedidos` que crean métodos de la nada. Es metaprogramación, y en la próxima lección vas a entender cómo funciona y cuándo no usarla.",
      },
    ],
    keyTakeaways: [
      "Una gem es un paquete de código; Bundler encuentra versiones compatibles para todo el proyecto.",
      "El `Gemfile` declara lo que aceptas; `Gemfile.lock` fija lo que se instaló y siempre se versiona.",
      "`~>` acepta cambios compatibles y frena antes de la siguiente versión mayor.",
      "Usa `bundle exec`, actualiza de a una gem y audita con `bundle audit` en la CI.",
    ],
  },
  // ───────────────────────── 18 ─────────────────────────
  {
    slug: "ruby-metaprogramacion-con-criterio",
    title: "Metaprogramación con criterio",
    summary: "Entiende la «magia» de Ruby y Rails: self, send, define_method, method_missing y hooks, con sus riesgos de seguridad y cuándo evitarla.",
    skillId: "ruby",
    level: "avanzado",
    minutes: 9,
    module: "El ecosistema y Ruby avanzado",
    objective: "leer y escribir código que define métodos con `define_method`, entender `method_missing` y decidir cuándo no usar esta magia.",
    blocks: [
      {
        type: "p",
        text: "Abres un modelo de Rails y ves `has_many :pedidos`. Una sola línea, y de pronto el objeto tiene `pedidos`, `pedidos.create` y varios métodos más que no aparecen escritos en ningún lado. ¿De dónde salen? De código que escribe código mientras el programa corre.",
      },
      {
        type: "term",
        term: "Metaprogramación",
        definition: "escribir código que crea o modifica métodos y clases mientras el programa se ejecuta. Es lo que permite que una línea como `attr_reader :saldo` defina un método.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una fábrica de sellos. En vez de escribir a mano «Pagado», «Enviado» y «Cancelado» en cada hoja, fabricas un sello para cada palabra con una sola máquina. Muy eficiente, pero quien lee la hoja no ve la máquina: solo ve el sello y tiene que adivinar de dónde salió.",
      },
      { type: "h2", text: "Quién es self" },
      {
        type: "p",
        text: "Dentro del cuerpo de una clase, `self` es la propia clase. Por eso `attr_reader :saldo` no es sintaxis especial: es una llamada a un método de la clase que, a su vez, define otro método. Entender quién es `self` en cada lugar es la clave para que la «magia» deje de serlo.",
      },
      {
        type: "term",
        term: "self",
        definition: "el objeto que está ejecutando el código en ese momento. Dentro de un método es el objeto; en el cuerpo de una clase, la clase misma.",
      },
      { type: "h2", text: "define_method: fabricar métodos" },
      {
        type: "code",
        lang: "ruby",
        code: `class Pedido
  ESTADOS = %i[pendiente pagado enviado].freeze
  attr_reader :estado

  def initialize = @estado = :pendiente

  ESTADOS.each do |e|
    define_method(:"#{e}?") { estado == e }
    define_method(:"marcar_#{e}!") { @estado = e; self }
  end
end

Pedido.new.marcar_pagado!.pagado?   # => true`,
      },
      {
        type: "p",
        text: "El `each` corre una sola vez, cuando Ruby lee la clase, y crea seis métodos: `pendiente?`, `marcar_pendiente!`, y así con cada estado. Si mañana agregas `:cancelado` a la lista, sus métodos aparecen solos. Cada método recuerda su `e` porque el bloque es una closure.",
      },
      {
        type: "check",
        question: "Agregas `:devuelto` a `ESTADOS`. ¿Qué tienes que escribir para que exista `marcar_devuelto!`?",
        options: [
          "El método `marcar_devuelto!` a mano, debajo del `each`, como los demás.",
          "Nada más: el `each` con `define_method` lo crea al cargar la clase.",
          "Reiniciar Ruby con una opción especial que regenere los métodos.",
        ],
        answer: 1,
        explanation: "Esa es la ventaja: los métodos se generan a partir de la lista. La desventaja es que si buscas `marcar_devuelto!` con el buscador del editor, no lo encuentras escrito en ningún lado.",
      },
      { type: "h2", text: "send y method_missing" },
      {
        type: "p",
        text: "`objeto.public_send(:pagado?)` envía un mensaje cuyo nombre decides mientras el programa corre. `send` hace lo mismo pero puede llamar métodos privados. Y cuando un objeto no tiene un método, Ruby llama a `method_missing`; sobrescribirlo permite responder a mensajes inventados, como `config.timeout` a partir de un hash.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `class Config
  def initialize(datos) = @datos = datos

  def method_missing(nombre, *args)
    @datos.key?(nombre) ? @datos[nombre] : super
  end

  def respond_to_missing?(nombre, privados = false)
    @datos.key?(nombre) || super
  end
end

Config.new(timeout: 5).timeout   # => 5`,
      },
      {
        type: "p",
        text: "Si usas `method_missing`, define también `respond_to_missing?` para que `respond_to?` diga la verdad, y llama a `super` con lo que no manejas: así un nombre mal escrito sigue dando `NoMethodError`. Si conoces los nombres de antemano, `define_method` es más rápido y más claro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca pases datos del usuario a `send`, `public_send` o `constantize`. `pedido.send(params[:accion])` permite a un atacante llamar cualquier método, incluidos los que borran datos o ejecutan comandos. Usa una lista blanca: `pedido.public_send(accion) if ACCIONES.include?(accion)`.",
      },
      { type: "h2", text: "Hooks y la regla final" },
      {
        type: "p",
        text: "Ruby avisa cuando pasan ciertas cosas: `self.included(base)` se ejecuta cuando alguien incluye tu módulo, e `inherited` cuando alguien hereda de tu clase. Así funcionan los `concerns` de Rails y las «macros» de clase como `validates`. Para depurar, `objeto.method(:nombre).source_location` te dice en qué archivo y línea nació un método.",
      },
      {
        type: "try",
        prompt: "En un proyecto Rails ves `usuario.activar!` y no lo encuentras buscando `def activar!`. ¿Cómo averiguas dónde está definido?",
        answer: "En la consola (`bin/rails console`), ejecuta `usuario.method(:activar!).source_location`: devuelve el archivo y la línea. `usuario.method(:activar!).owner` te dice qué clase o módulo lo define. Probablemente lo generó un `enum` o un `define_method`.",
      },
      {
        type: "check",
        question: "Tu equipo escribe una app de facturación. Alguien propone usar `method_missing` para que `factura.total_en_usd`, `total_en_eur` y otros funcionen «para cualquier moneda». ¿Qué responderías?",
        options: [
          "Perfecto: cuanta más magia, menos código, y así sumar una moneda nueva no requiere tocar la clase ni los tests.",
          "Mejor un método explícito como `total_en(:usd)`: se lee, se busca y falla claro con monedas inexistentes.",
          "Mejor usar `send` con la moneda que escribe el usuario, así no hace falta `method_missing`.",
        ],
        answer: 1,
        explanation: "La metaprogramación vale en librerías que usan miles de personas. En código de aplicación, lo explícito gana: un argumento resuelve lo mismo sin esconder métodos. Y `send` con datos del usuario sería un agujero de seguridad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya entiendes la «magia» del ecosistema. Lo próximo es hacer varias cosas a la vez: llamar a tres APIs sin esperarlas en fila. Para eso necesitas entender el GVL de Ruby y los threads.",
      },
    ],
    keyTakeaways: [
      "La metaprogramación crea métodos mientras el programa corre; `attr_reader` y `has_many` son ejemplos.",
      "`define_method` genera métodos a partir de datos; prefiérelo a `method_missing` si conoces los nombres.",
      "Con `method_missing`, define `respond_to_missing?` y llama a `super` para lo que no manejas.",
      "Nunca uses `send` o `constantize` con datos del usuario; en código de aplicación, lo explícito gana.",
    ],
  },
];

export default lessons;
