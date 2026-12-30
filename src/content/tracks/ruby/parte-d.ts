import type { Lesson } from "../../types";

/** Ruby: concurrencia y En producción (lecciones 19–24). Ver docs/curriculum/ruby.md */
const lessons: Lesson[] = [
  // ───────────────────────── 19 ─────────────────────────
  {
    slug: "ruby-threads-y-el-gvl",
    title: "Threads y el GVL",
    summary: "Entiende el GVL de Ruby, cuándo los threads aceleran tu programa (esperas de red) y cuándo no (cálculo), y protege datos con Mutex y Queue.",
    skillId: "ruby",
    level: "avanzado",
    minutes: 8,
    module: "El ecosistema y Ruby avanzado",
    objective: "decidir cuándo los threads aceleran un programa Ruby y proteger el estado compartido con `Mutex` y `Queue`.",
    blocks: [
      {
        type: "p",
        text: "Tu comparador de precios consulta tres tiendas online. Cada una tarda un segundo en responder, así que el programa tarda tres: pregunta a la primera, espera, pregunta a la segunda, espera… Casi todo ese tiempo tu programa no hace nada, solo espera. ¿No podría preguntar a las tres a la vez?",
      },
      {
        type: "term",
        term: "Thread (hilo)",
        definition: "una línea de ejecución dentro de tu programa. Con varios threads, el programa puede avanzar en varias tareas a la vez, por ejemplo esperar tres respuestas de red al mismo tiempo.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `require "net/http"

urls = %w[https://tienda-a.example/precio https://tienda-b.example/precio]

hilos = urls.map do |url|
  Thread.new { Net::HTTP.get(URI(url)) }   # cada pedido en su thread
end

precios = hilos.map(&:value)   # espera a cada uno y toma su resultado`,
        caption: "Con threads, el tiempo total se acerca al de la tienda más lenta, no a la suma.",
      },
      {
        type: "p",
        text: "`Thread.new` arranca el bloque en un hilo nuevo y sigue de largo sin esperar. `value` espera a que ese hilo termine y devuelve lo que devolvió el bloque. Los pedidos viajan a la vez, así que esperas más o menos lo que tarda el más lento.",
      },
      { type: "h2", text: "El GVL: un solo turno para hablar" },
      {
        type: "term",
        term: "GVL (Global VM Lock)",
        definition: "un candado del intérprete de Ruby que deja que solo un thread ejecute código Ruby a la vez. Se suelta mientras un thread espera la red, el disco o un `sleep`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina una reunión con un solo micrófono. Solo habla quien lo tiene. Pero si alguien dice «voy a buscar un dato, ya vuelvo» y se va, suelta el micrófono y otro puede hablar. Los threads de Ruby funcionan así: mientras uno espera la red, otro ejecuta código.",
      },
      {
        type: "compare",
        caption: "¿Los threads aceleran tu programa?",
        columns: ["Esperas de red o disco", "Cálculo puro"],
        rows: [
          { label: "Ejemplos", values: ["Llamar APIs, consultar la base, leer archivos", "Calcular primos, comprimir, procesar imágenes en Ruby"] },
          { label: "¿Ayudan los threads?", values: ["Mucho: el GVL se suelta mientras esperan", "Casi nada: se turnan el GVL"] },
          { label: "Herramienta", values: ["Threads o fibers", "Varios procesos o Ractors"] },
        ],
      },
      {
        type: "check",
        question: "Tu script redimensiona 1.000 fotos con código Ruby puro y lo separas en 8 threads. Tarda casi lo mismo. ¿Por qué?",
        options: [
          "Porque 8 threads son pocos para 1.000 fotos; con 100 threads el trabajo se repartiría mucho mejor.",
          "Porque es cálculo puro: por el GVL, los threads se turnan para ejecutar Ruby, no van en paralelo.",
          "Porque los threads de Ruby solo sirven en Rails y en un script suelto no se activan.",
        ],
        answer: 1,
        explanation: "El GVL deja ejecutar Ruby a un thread por vez. Con esperas de red los threads ayudan, porque esperan juntos; con cálculo puro, no. Para eso usarás procesos o Ractors, como verás en la próxima lección.",
      },
      { type: "h2", text: "El GVL no te protege de las carreras" },
      {
        type: "p",
        text: "Que haya un solo micrófono no significa que todo sea seguro. `contador += 1` son tres pasos: leer, sumar y guardar. Ruby puede cambiar de thread entre esos pasos, y dos threads leen el mismo valor viejo: se pierde una suma. A esto se le llama **condición de carrera**.",
      },
      {
        type: "term",
        term: "Mutex",
        definition: "un candado que solo un thread puede tener a la vez. El código dentro de `synchronize` se ejecuta entero antes de que otro thread pueda entrar.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `vendidos = 0
candado = Mutex.new

hilos = 10.times.map do
  Thread.new do
    1_000.times { candado.synchronize { vendidos += 1 } }
  end
end
hilos.each(&:join)
vendidos   # => 10000, siempre

resultados = Queue.new   # una cola segura entre threads: push y pop`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los datos compartidos entre threads son la fuente de bugs más difíciles de reproducir: fallan una vez cada mil. Evita las variables de clase y los `@cache ||= ...` compartidos. Si los threads tienen que pasarse datos, usa `Queue`; si deben tocar el mismo dato, `Mutex`.",
      },
      {
        type: "try",
        prompt: "En un servidor web como Puma, varios threads atienden visitas a la vez. Tu código guarda el usuario actual en una variable de clase `@@usuario_actual`. ¿Qué podría pasar?",
        answer: "Dos visitas simultáneas comparten la misma variable: el thread de Ana podría leer el usuario que acaba de guardar el thread de Beto, y Ana vería datos de Beto. Lo que pertenece a una visita debe vivir en variables locales o en objetos creados para esa visita.",
      },
      {
        type: "check",
        question: "Cinco threads agregan resultados a una misma lista con `lista << dato`. ¿Qué es lo más seguro?",
        options: [
          "Nada: el GVL ya hace segura cualquier operación entre threads, incluido `<<`.",
          "Usar una `Queue`, pensada para que varios threads agreguen y saquen datos.",
          "Usar más threads para que terminen antes y haya menos tiempo para que choquen.",
        ],
        answer: 1,
        explanation: "El GVL no garantiza que tus operaciones sean seguras entre threads. `Queue` está diseñada para eso. Otra opción es que cada thread devuelva su resultado y juntarlos con `value`, sin compartir nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los threads resuelven las esperas, pero son pesados si necesitas miles. Y no ayudan con el cálculo. En la próxima lección verás las otras tres herramientas: fibers, procesos y Ractors.",
      },
    ],
    keyTakeaways: [
      "Los threads aceleran el trabajo que espera (red, disco), porque el GVL se suelta mientras esperan.",
      "Con cálculo puro en Ruby, los threads se turnan el GVL y casi no ganan velocidad.",
      "El GVL no evita las condiciones de carrera: protege los datos compartidos con `Mutex`.",
      "Para pasar datos entre threads, usa `Queue` o el `value` de cada thread.",
    ],
  },
  // ───────────────────────── 20 ─────────────────────────
  {
    slug: "ruby-fibers-procesos-y-ractors",
    title: "Fibers, procesos y Ractors",
    summary: "Elige entre fibers con async, varios procesos y Ractors según el trabajo: miles de esperas de red o cálculo en paralelo en varios núcleos.",
    skillId: "ruby",
    level: "avanzado",
    minutes: 8,
    module: "El ecosistema y Ruby avanzado",
    objective: "elegir entre fibers, procesos y Ractors según el tipo de trabajo y explicar sus límites.",
    blocks: [
      {
        type: "p",
        text: "Tienes dos problemas nuevos. El primero: un bot que mantiene abiertas miles de conexiones a la vez, cada una casi siempre esperando. Con un thread por conexión, el servidor se queda sin memoria. El segundo: un informe que hace cálculos pesados y tarda diez minutos usando un solo núcleo de una máquina que tiene ocho.",
      },
      { type: "h2", text: "Fibers: miles de esperas livianas" },
      {
        type: "term",
        term: "Fiber",
        definition: "una tarea muy liviana que se pausa cuando espera algo (la red, un archivo) y deja trabajar a otra. Miles de fibers pueden convivir dentro de un solo thread.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un mesero con muchas mesas no se queda parado junto a una mientras el cliente lee la carta. Toma el pedido, pasa a otra mesa y vuelve cuando lo llaman. Un fiber hace eso: cada vez que espera, cede el turno. Pero si el mesero se pone a lavar platos media hora, nadie más es atendido.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `require "async"      # gem "async"
require "net/http"
# urls: la lista de direcciones que quieres consultar
Async do |tarea|
  respuestas = urls.map do |url|
    tarea.async { Net::HTTP.get(URI(url)) }   # un fiber por pedido
  end.map(&:wait)
  puts "Llegaron #{respuestas.size} respuestas"
end`,
      },
      {
        type: "p",
        text: "La gem `async` usa el **Fiber Scheduler** de Ruby: cuando un fiber espera la red, el scheduler lo pausa y despierta a otro. No cambias tu código de red, solo lo envuelves. A cambio, una tarea de cálculo larga dentro de un fiber frena a todos los demás, igual que el mesero lavando platos.",
      },
      {
        type: "check",
        question: "Un servicio de chat mantiene 20.000 conexiones abiertas que casi siempre esperan mensajes. ¿Qué herramienta encaja mejor?",
        options: [
          "Un thread por conexión: 20.000 threads, que Ruby reparte entre los núcleos.",
          "Fibers con `async`: son livianos y cada uno cede el turno mientras espera.",
          "Un proceso por conexión, para que una caída no afecte a los demás chats.",
        ],
        answer: 1,
        explanation: "Cada thread y cada proceso consumen bastante memoria; 20.000 serían demasiados. Los fibers son mucho más livianos y están pensados justo para muchas esperas al mismo tiempo.",
      },
      { type: "h2", text: "Procesos: cálculo en paralelo, a la antigua" },
      {
        type: "p",
        text: "Para usar varios núcleos, lo más probado en Ruby es correr **varios procesos**: cada uno es un programa Ruby separado, con su propio GVL y su propia memoria. Así trabaja Puma cuando levantas varios «workers» (procesos que atienden visitas), y lo mismo hacen las colas de trabajos como Sidekiq o Solid Queue.",
      },
      {
        type: "term",
        term: "Proceso",
        definition: "un programa en ejecución, con su propia memoria. Dos procesos Ruby no comparten variables: si necesitan hablar, lo hacen a través de una base de datos, una cola o un archivo.",
      },
      { type: "h2", text: "Ractors: paralelismo dentro de un proceso" },
      {
        type: "term",
        term: "Ractor",
        definition: "una unidad de ejecución aislada con su propio GVL. Varios Ractors ejecutan Ruby en paralelo en distintos núcleos, pero no pueden compartir objetos que se puedan modificar.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `def primo?(n) = n > 1 && (2..Integer.sqrt(n)).none? { n % it == 0 }

tramos = [1..250_000, 250_001..500_000, 500_001..750_000, 750_001..1_000_000]

ractors = tramos.map do |tramo|
  Ractor.new(tramo) { |t| t.count { primo?(it) } }
end

total = ractors.sum(&:value)   # Ruby 4.0: value espera el resultado`,
        caption: "Cada Ractor recibe su tramo como argumento y trabaja en su núcleo.",
      },
      {
        type: "p",
        text: "Cada Ractor recibe su parte por argumento, no por una variable de afuera: así no comparten nada. En Ruby 4.0 los Ractors siguen siendo **experimentales**: muestran una advertencia, la forma de pedir resultados cambió entre versiones (antes era `take`, hoy es `value`) y muchas gems no funcionan dentro de ellos.",
      },
      {
        type: "diagram",
        caption: "Cómo elegir según el tipo de trabajo",
        layout: "nested",
        root: {
          label: "¿Qué hace tu programa?",
          children: [
            { label: "Espera red o disco", children: [{ label: "Pocas esperas: threads" }, { label: "Miles de esperas: fibers", highlight: true }] },
            { label: "Calcula mucho", children: [{ label: "Lo probado: procesos", highlight: true }, { label: "Experimental: Ractors" }] },
          ],
        },
      },
      {
        type: "try",
        prompt: "Tu app web tarda en enviar correos de bienvenida, y la visita espera a que se envíen. ¿Lanzarías un `Thread.new` para enviarlos? Piensa qué pasa si el servidor se reinicia.",
        answer: "Un thread suelto muere con el proceso: si el servidor se reinicia, los correos pendientes se pierden sin aviso. Lo correcto es una cola de trabajos (Solid Queue, Sidekiq): el pedido queda guardado, un worker lo procesa y, si falla, lo reintenta.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Antes de paralelizar, mide. Muchas veces el programa es lento por una consulta repetida a la base de datos o por no tener YJIT activado, no por falta de núcleos. Lo verás en la lección de rendimiento.",
      },
      {
        type: "check",
        question: "Un informe calcula estadísticas pesadas en Ruby y depende de varias gems. Quieres usar los 8 núcleos hoy, en producción. ¿Qué es lo más seguro?",
        options: [
          "Ractors, porque son la herramienta más nueva y ya funcionan con todas las gems.",
          "Dividir el trabajo en varios procesos o workers de una cola, cada uno con su parte.",
          "Más threads, uno por núcleo, para que cada uno calcule su parte en paralelo.",
        ],
        answer: 1,
        explanation: "Los procesos dan paralelismo real y funcionan con cualquier gem. Los Ractors todavía son experimentales y muchas gems no los soportan. Los threads no ayudan con el cálculo por el GVL.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto terminas el lenguaje. Entras a la parte de producción: cómo un equipo se asegura de que el código funciona antes de publicarlo. Empiezas por los tests.",
      },
    ],
    keyTakeaways: [
      "Los fibers son livianos y ceden el turno al esperar: ideales para miles de esperas de red.",
      "Para cálculo en paralelo, lo probado son varios procesos, cada uno con su GVL.",
      "Los Ractors dan paralelismo dentro de un proceso, pero en Ruby 4.0 siguen siendo experimentales.",
      "El trabajo en segundo plano va en una cola de trabajos, no en threads sueltos.",
    ],
  },
  // ───────────────────────── 21 ─────────────────────────
  {
    slug: "ruby-testing-minitest-y-rspec",
    title: "Tests con Minitest y RSpec",
    summary: "Escribe tests en Ruby con Minitest y RSpec, usa dobles solo en los bordes del sistema y reproduce un test intermitente con su semilla.",
    skillId: "ruby",
    level: "intermedio",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests con Minitest y RSpec, usar dobles solo en los bordes y reproducir un test intermitente con la semilla.",
    blocks: [
      {
        type: "p",
        text: "Cambias la fórmula del descuento por volumen de tu carrito. Funciona para el caso que probaste a mano, pero sin darte cuenta rompiste los carritos vacíos, que ahora devuelven un error. Te enteras por un cliente enojado. Un test lo habría detectado en un segundo, antes de publicar.",
      },
      {
        type: "term",
        term: "Test automatizado",
        definition: "un pedazo de código que ejecuta tu programa con datos conocidos y verifica que el resultado sea el esperado. Se corre con un comando, todas las veces que quieras.",
      },
      {
        type: "p",
        text: "En Ruby no hay un compilador que revise los tipos antes de ejecutar, así que los tests son tu red de seguridad para cambiar código con confianza. Hay dos herramientas dominantes: **Minitest**, que viene con Ruby y es la que usa Rails por defecto, y **RSpec**, muy popular en empresas.",
      },
      { type: "h2", text: "Minitest: Ruby simple" },
      {
        type: "code",
        lang: "ruby",
        code: `require "minitest/autorun"
require_relative "../lib/carrito"

class CarritoTest < Minitest::Test
  def setup = @carrito = Carrito.new

  def test_total_vacio_es_cero
    assert_equal 0, @carrito.total
  end

  def test_rechaza_cantidad_negativa
    error = assert_raises(ArgumentError) { @carrito.agregar(precio: 10, cantidad: -1) }
    assert_match(/cantidad/, error.message)
  end
end`,
        caption: "Ejecútalo con: ruby -Itest test/carrito_test.rb",
      },
      {
        type: "p",
        text: "Cada método que empieza con `test_` es un test. `setup` corre antes de cada uno, así que todos empiezan con un carrito nuevo. `assert_equal` compara lo esperado con lo obtenido, en ese orden. `assert_raises` verifica que el bloque lance el error indicado.",
      },
      {
        type: "check",
        question: "Escribes `assert_equal @carrito.total, 900` y el test falla. El mensaje dice «Expected: 850, Actual: 900». ¿Qué está mal?",
        options: [
          "El carrito calcula 900 y debería dar 850: el error está en cómo se suma el total del carrito.",
          "Invertiste los argumentos: el esperado va primero; el carrito dio 850 y esperabas 900.",
          "Minitest no puede comparar números enteros y hay que usar `assert_in_delta`.",
        ],
        answer: 1,
        explanation: "`assert_equal` espera `(esperado, obtenido)`. Al invertirlos, el mensaje de error dice lo contrario de lo que pasó y te manda a buscar el bug en el lugar equivocado.",
      },
      { type: "h2", text: "RSpec: tests que se leen como frases" },
      {
        type: "code",
        lang: "ruby",
        code: `RSpec.describe Carrito do
  subject(:carrito) { described_class.new }

  context "con 10 o más unidades" do
    before { carrito.agregar(precio: 100, cantidad: 10) }

    it "aplica un 10 % de descuento" do
      expect(carrito.total).to eq(900)
    end
  end
end`,
      },
      {
        type: "p",
        text: "`describe` agrupa por clase o método y `context` por situación. Cada `it` describe un comportamiento. `expect(...).to eq(...)` se lee casi en español. Elegir entre RSpec y Minitest es más una decisión de equipo que técnica: lo importante es usar uno solo por proyecto.",
      },
      { type: "h2", text: "Dobles solo en los bordes" },
      {
        type: "term",
        term: "Doble de prueba",
        definition: "un objeto falso que reemplaza a uno real durante un test, por ejemplo una pasarela de pagos que siempre responde «aprobado» sin cobrar de verdad.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un doble es como el muñeco de pruebas de choque: lo usas en lugar de una persona porque la prueba real sería peligrosa o cara. Pero si reemplazas todo el auto por muñecos, ya no estás probando el auto.",
      },
      {
        type: "p",
        text: "Usa dobles en los bordes del sistema: APIs externas, pagos, correo, el reloj. Para HTTP, la gem `webmock` bloquea la red y te deja definir respuestas. En RSpec, `instance_double(Pasarela)` verifica que el doble solo tenga métodos que la clase real tiene, así el test no queda desactualizado.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Minitest y RSpec (con `--order random`) ejecutan los tests en orden aleatorio para descubrir tests que dependen de otros. Si uno falla «a veces», copia la semilla que muestra la salida y repítelo con `--seed 1234` hasta encontrar la causa.",
      },
      {
        type: "try",
        prompt: "Un test pasa solo, pero falla cuando corre toda la suite. ¿Qué sospechas y cómo lo investigas?",
        answer: "Sospecha de estado compartido: otro test deja datos, una variable global o el reloj congelado, y este depende de eso. Corre la suite con la semilla del fallo para reproducirlo y luego reduce: ejecuta solo los tests que corrieron antes hasta encontrar al culpable.",
      },
      {
        type: "check",
        question: "¿Cuál de estos tests aporta más confianza en la regla «desde 10 unidades hay 10 % de descuento»?",
        options: [
          "Uno que reemplaza `Carrito#total` por un doble que devuelve 900 y verifica que dé 900.",
          "Uno que verifica 9 unidades sin descuento y otro con 10 unidades con descuento, usando el carrito real.",
          "Uno que solo verifica que `total` no lance errores.",
        ],
        answer: 1,
        explanation: "Si reemplazas el método que quieres probar por un doble, no pruebas nada. Probar justo antes y justo en el límite (9 y 10) con el código real es lo que detecta un error en la regla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus tests verifican que el código hace lo que debe. Falta asegurarse de que no hace lo que **no** debe: que un atacante no pueda usarlo en tu contra. Eso es la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Minitest viene con Ruby y es simple; RSpec ofrece `describe`, `context` e `it` que se leen como frases.",
      "En `assert_equal`, el valor esperado va primero.",
      "Usa dobles solo en los bordes (APIs, pagos, reloj) y prueba tu propio código de verdad.",
      "Corre los tests en orden aleatorio y reproduce los intermitentes con la semilla.",
    ],
  },
  // ───────────────────────── 22 ─────────────────────────
  {
    slug: "ruby-seguridad-especifica",
    title: "Seguridad en Ruby y Rails",
    summary: "Evita las vulnerabilidades típicas de Ruby y Rails: inyección SQL y de comandos, deserialización insegura, send con datos del usuario y XSS.",
    skillId: "ruby",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "detectar y corregir inyección SQL, inyección de comandos, deserialización insegura y `send` con datos del usuario.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene un buscador de pedidos por email. Un día alguien escribe en el buscador `' OR '1'='1` y ve los pedidos de todos los clientes. Nadie hackeó el servidor: tu propio código armó una consulta con el texto del usuario adentro, y la base de datos obedeció.",
      },
      {
        type: "term",
        term: "Inyección",
        definition: "un ataque en el que un dato que escribe el usuario termina interpretado como código: SQL para la base de datos, un comando para el sistema operativo o Ruby para el intérprete.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como dictarle una carta a alguien que escribe todo lo que dices. Si dices «escribe: querido cliente, punto, y además transfiere mil pesos a mi cuenta», un secretario distraído lo hace. La defensa es separar siempre lo que es **orden** de lo que es **dato**.",
      },
      { type: "h2", text: "Inyección SQL" },
      {
        type: "code",
        lang: "ruby",
        code: `# MAL: el texto del usuario entra en el SQL
Pedido.where("email = '#{params[:email]}'")

# BIEN: el dato viaja aparte y la base nunca lo ejecuta
Pedido.where(email: params[:email])
Pedido.where("creado_en > ?", params[:desde])`,
      },
      {
        type: "p",
        text: "En la primera línea, la interpolación pega el texto del usuario dentro de la consulta y puede cambiar su significado. En las otras dos, Rails manda la consulta y el dato por separado: aunque el usuario escriba SQL, se trata como texto común. La regla: **nunca interpoles** datos externos en SQL.",
      },
      {
        type: "check",
        question: "¿Cuál de estas consultas es segura con `params[:orden]` escrito por el usuario?",
        options: [
          "`Producto.order(\"#{params[:orden]} DESC\")`, porque el `DESC` fijo impide inyectar nada.",
          "`Producto.order(precio: :desc) if params[:orden] == \"precio\"`, con una lista blanca.",
          "`Producto.order(params[:orden])` sin revisar, porque Rails escapa los nombres de columna.",
        ],
        answer: 1,
        explanation: "Los nombres de columnas no pueden ir como dato aparte, así que la defensa es una lista blanca: solo aceptas valores que conoces. Interpolar o pasar el parámetro directo deja la puerta abierta.",
      },
      { type: "h2", text: "Comandos del sistema" },
      {
        type: "code",
        lang: "ruby",
        code: `# MAL: un nombre como "foto.jpg; rm -rf ~" ejecuta dos comandos
system("convert #{archivo} miniatura.png")

# BIEN: cada argumento va por separado, sin pasar por la shell
system("convert", archivo, "miniatura.png")`,
      },
      {
        type: "p",
        text: "Con un solo texto, Ruby se lo pasa a la shell, que interpreta `;`, `|` y `&&` como órdenes. Con varios argumentos, Ruby ejecuta el programa directamente y el nombre del archivo es solo un nombre. Lo mismo vale para las comillas invertidas y `exec`. Y jamás uses `eval` con datos externos.",
      },
      { type: "h2", text: "Deserialización y send" },
      {
        type: "term",
        term: "Deserializar",
        definition: "convertir datos guardados o recibidos (texto o bytes) de vuelta en objetos Ruby. Algunos formatos pueden crear cualquier objeto y, con datos maliciosos, ejecutar código.",
      },
      {
        type: "list",
        items: [
          "`Marshal.load` con datos que no generaste tú permite ejecutar código: no lo uses con datos externos.",
          "`YAML.unsafe_load` también; usa `YAML.safe_load` o `YAML.load`, que en versiones actuales ya es seguro.",
          "Para recibir datos, `JSON.parse` crea solo hashes, arrays, textos y números.",
          "`send`, `public_send` y `constantize` con datos del usuario: siempre con lista blanca.",
        ],
      },
      { type: "h2", text: "En Rails: parámetros y vistas" },
      {
        type: "p",
        text: "Dos errores típicos más. Pasar `params` directo a `update` permite que alguien agregue `admin: true` al formulario: filtra con `params.expect(usuario: [:nombre, :email])`, de Rails 8, o con `require` y `permit`. Y las vistas escapan el HTML por defecto: cada `html_safe` o `raw` es una puerta a XSS que alguien debe revisar.",
      },
      {
        type: "term",
        term: "XSS",
        definition: "un ataque en el que un texto del usuario se muestra como HTML o JavaScript en la página de otra persona y se ejecuta en su navegador.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No confíes solo en la memoria. Suma a la CI **Brakeman**, que analiza una app Rails buscando estos patrones, y `bundle audit`, que avisa de gems con fallas conocidas. Haz que el build falle si encuentran algo: son gratis y atrapan la mayoría de los errores de arriba.",
      },
      {
        type: "try",
        prompt: "Encuentras `send(params[:accion])` en un controlador para ejecutar `aprobar` o `rechazar`. Reescríbelo de forma segura.",
        answer: "Una opción: `ACCIONES = %w[aprobar rechazar].freeze` y luego `accion = params[:accion]; raise ArgumentError, \"acción inválida\" unless ACCIONES.include?(accion); pedido.public_send(accion)`. Mejor todavía: un `case` explícito que llame a `pedido.aprobar` o `pedido.rechazar`, sin metaprogramación.",
      },
      {
        type: "check",
        question: "Un compañero guarda el carrito del usuario en una cookie con `Marshal.dump` y lo lee con `Marshal.load` en cada visita. ¿Cuál es el riesgo?",
        options: [
          "Ninguno, porque la cookie la generó el servidor y el navegador no puede cambiar su contenido.",
          "Que el usuario modifique la cookie y `Marshal.load` cree objetos que ejecuten código en tu servidor.",
          "Que la cookie ocupa demasiado espacio y el navegador la corta sin avisar cuando supera los 4 KB.",
        ],
        answer: 1,
        explanation: "Lo que viaja al navegador puede volver modificado. Si llega a `Marshal.load`, un atacante puede construir datos que ejecuten código. Guarda en la cookie solo un identificador firmado y el carrito en el servidor, o usa JSON.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código es correcto y seguro. Falta que sea rápido. En la próxima lección vas a medir dónde se va el tiempo, activar YJIT y eliminar el problema de rendimiento más común de las apps Ruby.",
      },
    ],
    keyTakeaways: [
      "Nunca interpoles datos del usuario en SQL: usa hashes o `?` y listas blancas para columnas.",
      "Llama a programas externos con argumentos separados (`system(\"cmd\", arg)`) y nunca uses `eval` con datos externos.",
      "No uses `Marshal.load` ni `YAML.unsafe_load` con datos que no controlas; prefiere JSON.",
      "Filtra `params`, revisa cada `html_safe` y automatiza Brakeman y `bundle audit` en la CI.",
    ],
  },
  // ───────────────────────── 23 ─────────────────────────
  {
    slug: "ruby-rendimiento-medir-y-yjit",
    title: "Rendimiento: medir, YJIT y N+1",
    summary: "Haz más rápida una app Ruby sin adivinar: mide con benchmark-ips y un perfilador, activa YJIT, elimina consultas N+1 y reduce objetos creados.",
    skillId: "ruby",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "medir con `benchmark-ips` y un perfilador, activar YJIT y eliminar consultas N+1.",
    blocks: [
      {
        type: "p",
        text: "La página de pedidos de tu tienda tarda tres segundos en cargar. Alguien del equipo propone reescribir el cálculo de totales «porque Ruby es lento». Otro quiere agregar threads. Nadie midió nada. Lo más probable es que ambos optimicen algo que no es el problema.",
      },
      { type: "h2", text: "Primero mide" },
      {
        type: "term",
        term: "Perfilador",
        definition: "una herramienta que observa tu programa mientras corre y te dice en qué métodos o consultas se va el tiempo o la memoria.",
      },
      {
        type: "p",
        text: "En una app web, la mayor parte del tiempo suele irse en la base de datos y en servicios externos, no en el código Ruby. Herramientas como `rack-mini-profiler` en desarrollo o un APM en producción (AppSignal, Datadog, New Relic, Skylight) te muestran cuánto tarda cada parte de una visita.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Optimizar sin medir es como bajar de peso cortándose el pelo: algo pierdes, pero no es lo que importaba. El perfilador es la balanza: te dice dónde está el peso antes de que decidas qué cortar.",
      },
      { type: "h2", text: "El problema N+1" },
      {
        type: "term",
        term: "Consulta N+1",
        definition: "cargar una lista con una consulta y después hacer una consulta más por cada elemento. Con 50 pedidos, son 51 viajes a la base de datos en lugar de 2.",
      },
      {
        type: "code",
        lang: "ruby",
        code: `# N+1: 1 consulta de pedidos + 1 por cada cliente
Pedido.limit(50).each { |p| puts p.cliente.nombre }

# Precargando la asociación: 2 consultas en total
Pedido.includes(:cliente).limit(50).each { |p| puts p.cliente.nombre }

# Muchos registros: de a lotes, sin cargarlos todos en memoria
Pedido.where(estado: :pagado).find_each(batch_size: 1_000) do |p|
  Contabilidad.registrar(p)
end`,
        caption: "Ejemplos con Active Record, la capa de base de datos de Rails.",
      },
      {
        type: "check",
        question: "Tu página muestra 200 productos con el nombre de su categoría y el log muestra 201 consultas casi iguales. ¿Qué haces?",
        options: [
          "Agregar más servidores para repartir las consultas.",
          "Precargar las categorías con `includes(:categoria)`.",
          "Reescribir el cálculo de precios, que se repite por cada producto.",
        ],
        answer: 1,
        explanation: "201 consultas para 200 productos es la firma del N+1: una para la lista y una por cada categoría. `includes` trae todas las categorías en una consulta más. Más servidores solo repartirían el mismo desperdicio.",
      },
      { type: "h2", text: "YJIT: velocidad gratis" },
      {
        type: "term",
        term: "YJIT",
        definition: "un compilador incluido en Ruby que, mientras el programa corre, convierte el código que más se usa en instrucciones de máquina, para que se ejecute más rápido.",
      },
      {
        type: "p",
        text: "Se activa con `ruby --yjit` o con la variable de entorno `RUBY_YJIT_ENABLE=1`, y las versiones recientes de Rails lo encienden solas si está disponible. Suele dar una mejora notable en apps web a cambio de algo más de memoria. Ruby 4.0 trae además ZJIT, un compilador nuevo todavía experimental: no lo uses en producción por ahora.",
      },
      { type: "h2", text: "Comparar dos versiones" },
      {
        type: "code",
        lang: "ruby",
        code: `require "benchmark/ips"     # gem "benchmark-ips"

pedidos = Array.new(10_000) { { total: rand(1_000) } }

Benchmark.ips do |x|
  x.report("map + sum")  { pedidos.map { it[:total] }.sum }
  x.report("sum bloque") { pedidos.sum { it[:total] } }
  x.compare!
end`,
      },
      {
        type: "p",
        text: "`benchmark-ips` ejecuta cada versión muchas veces y te dice cuántas por segundo logra, y cuánto más rápida es una que otra. La versión `sum` con bloque no crea una lista intermedia. Crear muchos objetos que se tiran enseguida también cuesta: `memory_profiler` te dice dónde se crean.",
      },
      {
        type: "try",
        prompt: "Un compañero dice que `each_with_object` es más lento que `reduce` y quiere cambiarlo en todo el proyecto. ¿Qué le pides antes?",
        answer: "Que lo mida con `benchmark-ips` sobre datos parecidos a los reales y que muestre, con el perfilador, que esa parte importa en el tiempo total. Una mejora de microsegundos en código que corre pocas veces no compensa el cambio ni el riesgo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "En servidores Linux, Ruby suele usar menos memoria con el asignador **jemalloc** o con `MALLOC_ARENA_MAX=2`. El Dockerfile que genera Rails ya incluye jemalloc. Mide la memoria antes y después del cambio.",
      },
      {
        type: "check",
        question: "Después de medir, ves que el 85 % del tiempo de una página se va en una sola consulta lenta. ¿Qué conviene mirar primero?",
        options: [
          "Activar ZJIT en producción, que acelera todo el código Ruby de la página.",
          "La consulta: un índice faltante, traer menos columnas o menos filas.",
          "Cambiar `map` por `each` en las vistas, que crea menos objetos.",
        ],
        answer: 1,
        explanation: "Si el 85 % está en la base de datos, cualquier mejora en el código Ruby solo toca el 15 % restante. Un índice o una consulta mejor escrita puede bajar el tiempo total mucho más.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya es correcta, segura y rápida. En la última lección la llevas a producción: cómo se despliega una app Ruby y cuáles son los errores que más se repiten en los equipos.",
      },
    ],
    keyTakeaways: [
      "Mide antes de optimizar: en apps web, el tiempo suele estar en la base de datos y los servicios externos.",
      "El N+1 se reconoce por muchas consultas casi iguales y se resuelve con `includes`.",
      "YJIT acelera Ruby con solo activarlo; ZJIT, en Ruby 4.0, todavía es experimental.",
      "Compara alternativas con `benchmark-ips` y busca objetos innecesarios con `memory_profiler`.",
    ],
  },
  // ───────────────────────── 24 ─────────────────────────
  {
    slug: "ruby-despliegue-y-errores-comunes",
    title: "Del código a producción",
    summary: "Cómo se despliega una app Ruby: Puma, contenedores, CI, configuración y logs, y los errores más comunes de un equipo nuevo en Ruby.",
    skillId: "ruby",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "describir cómo se despliega una app Ruby (Puma, contenedores, CI) y evitar los errores más comunes de un equipo nuevo en Ruby.",
    blocks: [
      {
        type: "p",
        text: "Tu app funciona en tu computadora con `bin/rails server`. Ahora tiene que atender clientes reales las 24 horas, sobrevivir a reinicios, actualizarse sin cortar el servicio y avisarte cuando algo falla. Entre «funciona en mi compu» y «funciona en producción» hay varios pasos, y en Ruby casi todos están resueltos por herramientas estándar.",
      },
      { type: "h2", text: "Las piezas de un despliegue" },
      {
        type: "term",
        term: "Servidor de aplicaciones",
        definition: "el programa que recibe las visitas HTTP y se las pasa a tu código Ruby. En el mundo Ruby, el más usado es **Puma**.",
      },
      {
        type: "diagram",
        caption: "Una visita llega al proxy, Puma la reparte entre sus procesos y threads, y el trabajo lento va a una cola.",
        layout: "flow",
        nodes: [
          { label: "Proxy", sub: "HTTPS, archivos estáticos" },
          { label: "Puma", sub: "procesos × threads", highlight: true },
          { label: "Tu app", sub: "Rails, Sinatra o Rack" },
          { label: "Base de datos", sub: "PostgreSQL o MySQL" },
          { label: "Cola de trabajos", sub: "Solid Queue, Sidekiq" },
        ],
      },
      {
        type: "p",
        text: "Puma combina lo que viste en concurrencia: varios **procesos** (workers) para usar los núcleos, y varios **threads** por proceso para atender visitas que esperan la base de datos. Lo habitual es un worker por núcleo y pocos threads por worker; el número justo se ajusta midiendo.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM ruby:4.0-slim
WORKDIR /app
ENV RAILS_ENV=production BUNDLE_DEPLOYMENT=1 BUNDLE_WITHOUT="development:test"

COPY Gemfile Gemfile.lock ./
RUN bundle install
COPY . .
RUN bundle exec bootsnap precompile app/ lib/

CMD ["bundle", "exec", "puma", "-C", "config/puma.rb"]`,
        caption: "Versión simplificada: las apps Rails ya traen un Dockerfile completo y optimizado.",
      },
      {
        type: "p",
        text: "La imagen instala exactamente lo que dice `Gemfile.lock` (`BUNDLE_DEPLOYMENT` impide cambiarlo) y deja afuera las gems de desarrollo. Copiar primero el Gemfile aprovecha la caché: si solo cambias código, Docker no reinstala las gems. Rails trae **Kamal** para desplegar estas imágenes en tus servidores sin cortar el servicio.",
      },
      {
        type: "check",
        question: "Tu app tiene 4 workers de Puma con 5 threads cada uno, y la base de datos acepta 10 conexiones. ¿Qué problema aparecerá con mucho tráfico?",
        options: [
          "Ninguno: todos los threads de un mismo worker comparten una sola conexión, así que solo se usan 4.",
          "Hasta 20 threads pueden pedir conexión a la vez y la base solo acepta 10: habrá esperas y errores.",
          "Puma se negará a arrancar, porque necesita una conexión libre por cada thread.",
        ],
        answer: 1,
        explanation: "Cada thread que consulta la base necesita su propia conexión. 4 × 5 = 20 threads compiten por 10 conexiones. Hay que ajustar el pool de conexiones, la cantidad de threads o el límite de la base.",
      },
      { type: "h2", text: "Configuración, CI y logs" },
      {
        type: "list",
        items: [
          "Secretos y contraseñas en variables de entorno o en las credenciales cifradas de Rails, nunca en el repositorio.",
          "Una CI que corre tests, RuboCop, Brakeman y `bundle audit`, y bloquea el despliegue si algo falla.",
          "Logs en JSON con un identificador por visita, y los errores no rescatados enviados a un servicio como Sentry u Honeybadger.",
          "Migraciones de base de datos que no bloqueen tablas grandes, ejecutadas como paso del despliegue.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Desplegar sin logs ni alertas es como manejar de noche con las luces apagadas: puede que llegues, pero si chocas, te enteras por el golpe. Los logs y las alertas son los faros: te muestran el problema antes de que lo sufran tus clientes.",
      },
      { type: "h2", text: "Los errores que más se repiten" },
      {
        type: "list",
        items: [
          "Mutar textos literales: agrega `# frozen_string_literal: true` arriba de cada archivo y crea textos modificables con `+\"\"` o `String.new`.",
          "`rescue Exception` o `rescue nil`: esconden bugs y señales del sistema.",
          "`Hash.new([])` y estado compartido entre threads (`@@variables`, `||=` en clases).",
          "Consultas N+1 y `send` con datos del usuario.",
          "Quedarse en versiones viejas de Ruby y Rails: cada salto pendiente hace la próxima actualización más difícil.",
        ],
      },
      {
        type: "try",
        prompt: "Tu equipo publica los viernes a última hora y, cuando algo falla, nadie sabe qué versión está en producción. Propón dos cambios concretos.",
        answer: "Por ejemplo: desplegar desde la CI con cada cambio aprobado (pequeño, frecuente y cualquier día que haya alguien para mirar), y etiquetar cada despliegue con el commit para saber qué corre. Sumar una alerta de errores ligada a esa versión permite volver atrás rápido.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para seguir creciendo: los tipos estáticos con RBS o Sorbet ayudan en equipos grandes, y leer el código de tus gems con `bundle open nombre` es una habilidad de senior. En Ruby es especialmente fácil, porque casi todo son archivos `.rb` legibles.",
      },
      {
        type: "check",
        question: "Un error aparece solo en producción: `FrozenError: can't modify frozen String`. En tu compu no pasa. ¿Qué sospechas primero?",
        options: [
          "Que el servidor de producción es más lento y Ruby congela los textos que tardan demasiado en procesarse.",
          "Que algo modifica un texto congelado, como un literal con `frozen_string_literal: true` o una constante con `freeze`.",
          "Que Ruby tiene un bug en la versión de producción, y hay que actualizarlo antes de tocar el código.",
        ],
        answer: 1,
        explanation: "`FrozenError` significa que alguien quiso cambiar un objeto congelado. Busca en el rastro del error la línea que usa `<<`, `upcase!` o similar sobre ese texto, y crea una copia modificable con `+texto` o `dup`. Que solo pase en producción suele indicar datos o caminos de código distintos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes leer y escribir Ruby idiomático, entender la «magia» del ecosistema y trabajar con criterio en producción. El siguiente paso es practicar en un proyecto real, idealmente con Rails, y revisar los ejercicios de esta ruta cuando quieras repasar.",
      },
    ],
    keyTakeaways: [
      "Puma atiende las visitas con procesos (núcleos) y threads (esperas); ajusta el pool de conexiones a esa cuenta.",
      "La imagen de producción instala exactamente el `Gemfile.lock` y deja afuera desarrollo y test.",
      "Secretos fuera del repo, CI que bloquea ante fallos, logs estructurados y alertas de errores.",
      "Evita los clásicos: mutar literales, `rescue Exception`, `Hash.new([])`, N+1 y versiones desactualizadas.",
    ],
  },
];

export default lessons;
