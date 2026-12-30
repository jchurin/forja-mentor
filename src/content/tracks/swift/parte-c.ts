import type { Lesson } from "../../types";

/** Swift: fin de Cuando algo falla, Concurrencia, Apps con SwiftUI y En producción (lecciones 17–24). Ver docs/curriculum/swift.md */
const lessons: Lesson[] = [
  // ───────────────────────────── Cuando algo falla ─────────────────────────────
  {
    slug: "swift-arc-y-ciclos-de-referencias",
    title: "ARC y ciclos de referencias",
    summary: "Cómo Swift libera la memoria de las clases con ARC, por qué un ciclo de referencias produce fugas y cómo romperlo con weak.",
    skillId: "swift",
    level: "intermedio",
    minutes: 9,
    module: "Cuando algo falla",
    objective: `explicar cómo Swift libera memoria, detectar un ciclo de referencias y romperlo con \`weak\` o \`[weak self]\`.`,
    blocks: [
      {
        type: "p",
        text: `Un usuario abre y cierra la pantalla de un producto veinte veces. La app se vuelve cada vez más lenta y el sistema termina cerrándola. Nada lanzó un error: simplemente, cada pantalla que «cerraste» siguió viva en la memoria. Esto se llama **fuga de memoria**, y en Swift casi siempre tiene la misma causa.`,
      },
      {
        type: "term",
        term: "ARC (conteo automático de referencias)",
        definition: `el sistema con el que Swift libera la memoria de las clases: cuenta cuántas variables apuntan a cada objeto y lo borra cuando esa cuenta llega a cero.`,
      },
      {
        type: "term",
        term: "Referencia fuerte",
        definition: `una variable que apunta a un objeto y lo mantiene vivo. Es el tipo de referencia normal en Swift.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un globo atado con cuerdas. Cada variable que apunta al objeto es una persona que sostiene una cuerda. Mientras alguien sostenga una, el globo sigue ahí. Cuando todos sueltan, el globo se va: ARC libera la memoria. Solo aplica a clases (y a los actors, que verás más adelante); los structs se copian y no necesitan cuerdas.`,
      },
      { type: "h2", text: "Cómo libera ARC" },
      {
        type: "code",
        lang: "swift",
        code: `final class Pantalla {
    let nombre: String
    init(nombre: String) { self.nombre = nombre }
    deinit { print("Se liberó \\(nombre)") }   // se ejecuta al liberarse
}

var actual: Pantalla? = Pantalla(nombre: "Producto")  // cuenta: 1
actual = nil                                           // cuenta: 0
// imprime: Se liberó Producto`,
      },
      {
        type: "p",
        text: `\`deinit\` se ejecuta justo antes de que el objeto desaparezca. Como ARC libera en cuanto la cuenta llega a cero, sabes exactamente cuándo pasa: no hay pausas ni un «recolector» que pase cada tanto. Un \`print\` en \`deinit\` es la forma más rápida de comprobar que una pantalla se libera.`,
      },
      { type: "h2", text: "El ciclo: dos objetos que se sostienen" },
      {
        type: "term",
        term: "Ciclo de referencias",
        definition: `dos o más objetos que se apuntan entre sí con referencias fuertes. Su cuenta nunca llega a cero, así que nunca se liberan.`,
      },
      {
        type: "p",
        text: `Imagina un \`Cliente\` que tiene una \`Tarjeta\`, y una tarjeta que recuerda a su titular. Si las dos referencias son fuertes, aunque el resto del programa suelte a ambos, cada uno sigue sosteniendo la cuerda del otro. La solución es que una de las dos sea **débil**.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `final class Cliente {
    var tarjeta: Tarjeta?                  // fuerte: el cliente tiene la tarjeta
    deinit { print("Cliente liberado") }
}

final class Tarjeta {
    weak var titular: Cliente?             // débil: no mantiene vivo al cliente
    deinit { print("Tarjeta liberada") }
}`,
      },
      {
        type: "diagram",
        caption: "Con weak, la flecha de vuelta no cuenta: al soltar al cliente, se liberan los dos.",
        layout: "flow",
        nodes: [
          { label: "Tu código", sub: "suelta al cliente" },
          { label: "Cliente", sub: "cuenta: 0, se libera" },
          { label: "Tarjeta", sub: "titular weak → nil", highlight: true },
        ],
      },
      {
        type: "list",
        items: [
          `\`weak\`: no suma a la cuenta y se vuelve \`nil\` solo cuando el objeto se libera. Por eso siempre es un \`var\` opcional.`,
          `\`unowned\`: tampoco suma, pero no es opcional; si el objeto ya no existe, la app se cierra. Ante la duda, \`weak\`.`,
        ],
      },
      {
        type: "check",
        question: `Una \`Pantalla\` tiene \`var delegado: Coordinador?\` y el \`Coordinador\` guarda la pantalla en \`var pantalla: Pantalla?\`, ambas fuertes. Cierras la pantalla y no ves el mensaje de \`deinit\`. ¿Qué pasa?`,
        options: [
          "Es normal: `deinit` solo se ejecuta cuando el sistema cierra la app por completo.",
          "Hay un ciclo de referencias: cada uno mantiene vivo al otro. Una de las dos debe ser weak.",
          "Falta llamar a `deinit` a mano al cerrar la pantalla; Swift no lo ejecuta por su cuenta.",
        ],
        answer: 1,
        explanation: `Si \`deinit\` no aparece, el objeto sigue vivo. Dos referencias fuertes en direcciones opuestas forman un ciclo. Por convención, la del delegado se declara \`weak\`.`,
      },
      { type: "h2", text: "El caso más común: closures que capturan self" },
      {
        type: "term",
        term: "@escaping",
        definition: `la marca de un closure que una función guarda para ejecutarlo después, como un callback. Ese closure puede vivir tanto como el objeto que lo guarda.`,
      },
      {
        type: "p",
        text: `Si un objeto guarda un closure que usa \`self\`, el closure sostiene al objeto y el objeto sostiene al closure: otro ciclo. Pasa con callbacks, temporizadores y suscripciones. La solución es una **lista de captura** \`[weak self]\`, que captura al objeto de forma débil.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `final class PantallaPerfil {
    var nombre = ""
    let cargador = Cargador()

    func empezar() {
        cargador.alTerminar = { [weak self] resultado in
            guard let self else { return }   // la pantalla ya se cerró
            self.nombre = resultado
        }
    }
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: poner \`[weak self]\` en todos los closures por reflejo. Uno que no escapa, como el de \`map\` o \`filter\`, termina antes de que la función vuelva y no crea ciclos. Pregúntate siempre: ¿quién guarda este closure y cuánto tiempo vive?`,
      },
      {
        type: "try",
        prompt: `Tienes una clase \`Reloj\` que guarda \`var alSonar: (() -> Void)?\` y una \`PantallaAlarma\` que tiene un reloj y le asigna \`reloj.alSonar = { self.mostrarAviso() }\`. ¿Hay ciclo? ¿Cómo lo arreglas?`,
        answer: `Sí: la pantalla sostiene al reloj, el reloj sostiene al closure y el closure sostiene a la pantalla. Se arregla con \`reloj.alSonar = { [weak self] in self?.mostrarAviso() }\`.`,
      },
      {
        type: "check",
        question: `¿En cuál de estos casos NO hace falta \`[weak self]\`?`,
        options: [
          `Un closure guardado en una propiedad del propio objeto que usa \`self\`.`,
          `\`productos.map { self.formatear($0) }\` dentro de un método.`,
          "Un callback que el objeto registra en un temporizador que repite cada segundo.",
        ],
        answer: 1,
        explanation: `El closure de \`map\` se ejecuta y se descarta antes de que el método termine: nadie lo guarda, así que no hay ciclo. Los otros dos se guardan y viven tanto como el objeto.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes manejar errores y memoria. El próximo desafío es el tiempo: descargar datos de internet sin congelar la pantalla. En la próxima lección conocerás \`async/await\`, la forma moderna de escribir código que espera.`,
      },
    ],
    keyTakeaways: [
      "ARC libera un objeto en cuanto ninguna referencia fuerte lo sostiene; deinit lo confirma.",
      "Dos objetos que se apuntan con referencias fuertes forman un ciclo y nunca se liberan.",
      `\`weak\` rompe el ciclo: no mantiene vivo al objeto y se vuelve \`nil\` cuando se libera.`,
      `Usa \`[weak self]\` en closures que se guardan y usan \`self\`, no en todos.`,
    ],
  },

  // ───────────────────────────── Concurrencia ─────────────────────────────
  {
    slug: "swift-async-await-y-tareas",
    title: "async/await y tareas",
    summary: "Llama a funciones que esperan, como pedir datos a internet, sin congelar la app: async/await, async let, Task y cancelación.",
    skillId: "swift",
    level: "intermedio",
    minutes: 9,
    module: "Concurrencia",
    objective: `llamar a una función asíncrona sin congelar la app, lanzar trabajo en paralelo con \`async let\` y cancelar una tarea.`,
    blocks: [
      {
        type: "p",
        text: `Tu app pide el perfil del usuario a un servidor. La respuesta tarda dos segundos. Si el código se queda esperando sin hacer nada más, la pantalla se congela: los botones no responden y el usuario cree que la app se colgó. Necesitas que la app **siga atendiendo** mientras espera.`,
      },
      {
        type: "term",
        term: "Hilo principal",
        definition: `la línea de trabajo de la app que dibuja la pantalla y responde a los toques. Si se queda esperando algo, la app entera se congela.`,
      },
      {
        type: "term",
        term: "Función asíncrona",
        definition: `una función marcada con \`async\` que puede pausarse mientras espera algo lento, como la red, y dejar que el programa haga otras cosas mientras tanto.`,
      },
      {
        type: "term",
        term: "await",
        definition: `la palabra que se escribe al llamar a una función asíncrona. Marca un punto donde tu código puede pausarse hasta tener el resultado.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un mozo de restaurante. Toma el pedido de una mesa, lo lleva a la cocina y, mientras el plato se prepara, atiende otras mesas. No se queda parado frente a la cocina. Cada \`await\` es ese momento en que el mozo deja el pedido y va a hacer otra cosa hasta que el plato está listo.`,
      },
      { type: "h2", text: "Tu primera función asíncrona" },
      {
        type: "code",
        lang: "swift",
        code: `import Foundation

struct Perfil: Decodable { let nombre: String }

func cargarPerfil(id: Int) async throws -> Perfil {
    // URL escrita por nosotros: si está mal, es un error de programación
    let url = URL(string: "https://api.ejemplo.com/perfiles/\\(id)")!
    let (datos, _) = try await URLSession.shared.data(from: url)
    return try JSONDecoder().decode(Perfil.self, from: datos)
}`,
      },
      {
        type: "p",
        text: `\`async throws\` dice que la función puede pausarse y también fallar. Por eso se llama con \`try await\`. \`URLSession\` descarga los datos y \`JSONDecoder\` los convierte en un \`Perfil\` gracias a \`Decodable\`. El código se lee de arriba abajo, como si fuera instantáneo, pero no bloquea a nadie mientras espera.`,
      },
      {
        type: "check",
        question: `¿Qué pasa con la pantalla mientras \`try await cargarPerfil(id: 1)\` espera la respuesta del servidor?`,
        options: [
          "Se congela hasta que llega la respuesta, porque `await` espera en el hilo principal.",
          "Sigue respondiendo: la función está pausada y la app atiende otras cosas.",
          "Se cierra si tarda más de un segundo, porque el sistema mata la tarea.",
        ],
        answer: 1,
        explanation: `Esa es la gracia de \`await\`: pausar la función sin bloquear el hilo. La app sigue dibujando la pantalla y respondiendo a los toques mientras llega la respuesta.`,
      },
      { type: "h2", text: "Varias cosas a la vez con async let" },
      {
        type: "p",
        text: `La pantalla de inicio necesita el perfil y los pedidos. Si los pides uno tras otro, esperas la suma de los dos tiempos. Con \`async let\` los dos pedidos salen juntos y esperas solo al más lento.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `func cargarInicio() async throws -> (Perfil, [Pedido]) {
    async let perfil = cargarPerfil(id: 1)   // empieza ya
    async let pedidos = cargarPedidos()      // empieza ya, en paralelo
    return try await (perfil, pedidos)       // espera a los dos
}`,
      },
      {
        type: "diagram",
        caption: "Con async let, las dos descargas ocurren al mismo tiempo y el await espera a que terminen ambas.",
        layout: "flow",
        nodes: [
          { label: "cargarInicio", sub: "empieza" },
          { label: "Perfil + Pedidos", sub: "en paralelo", highlight: true },
          { label: "try await", sub: "espera a los dos" },
          { label: "Pantalla lista", sub: "con todos los datos" },
        ],
      },
      { type: "h2", text: "Tareas y cancelación" },
      {
        type: "term",
        term: "Task (tarea)",
        definition: `una unidad de trabajo asíncrono. \`Task { }\` crea una nueva desde código normal, por ejemplo al tocar un botón, y se puede cancelar.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `let tarea = Task {
    let perfil = try await cargarPerfil(id: 7)
    print("Hola, \\(perfil.nombre)")
}

// El usuario cerró la pantalla antes de que termine:
tarea.cancel()`,
      },
      {
        type: "p",
        text: `La cancelación es **cooperativa**: \`cancel()\` solo levanta una bandera. Las funciones del sistema como \`URLSession\` la respetan y lanzan \`CancellationError\`. En tus propios bucles largos debes revisarla con \`try Task.checkCancellation()\`. Para un número variable de descargas en paralelo existe \`withThrowingTaskGroup\`.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: mostrar «Ocurrió un error» cuando el usuario solo cerró la pantalla. Una tarea cancelada lanza \`CancellationError\`, que tu \`catch\` genérico también atrapa. Distingue ese caso y no muestres nada.`,
      },
      {
        type: "try",
        prompt: `Una pantalla de detalle descarga la foto del producto, su descripción y sus opiniones, tres pedidos independientes. Hoy se hacen uno detrás del otro y tardan 3 segundos en total. ¿Qué cambiarías?`,
        answer: `Lanzar las tres con \`async let foto = …\`, \`async let descripcion = …\`, \`async let opiniones = …\` y luego \`try await (foto, descripcion, opiniones)\`. Así el tiempo total se acerca al del pedido más lento, no a la suma.`,
      },
      {
        type: "check",
        question: `Tu función recorre 100.000 fotos para comprimirlas, dentro de una tarea que el usuario puede cancelar. Cancela y la función sigue trabajando hasta el final. ¿Por qué?`,
        options: [
          "Porque Swift no permite cancelar tareas que ya empezaron a ejecutarse; solo las que todavía esperan su turno.",
          `Porque la cancelación es cooperativa: el bucle debe revisarla, por ejemplo con \`try Task.checkCancellation()\`.`,
          "Porque hay que cancelarla dos veces: la primera solo avisa a la tarea y la segunda la detiene a la fuerza.",
        ],
        answer: 1,
        explanation: `Cancelar no detiene el código a la fuerza. Las APIs del sistema revisan la bandera, pero tu bucle no lo hace solo: tienes que comprobarla y salir.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Cuando varias tareas corren a la vez, aparece un peligro nuevo: dos que modifican el mismo dato al mismo tiempo. En la próxima lección verás cómo los actors y el modo Swift 6 lo impiden desde el compilador.`,
      },
    ],
    keyTakeaways: [
      `Una función \`async\` puede pausarse sin congelar la app; se llama con \`await\`.`,
      `\`async let\` lanza trabajo en paralelo y espera solo al más lento.`,
      `\`Task { }\` crea una tarea desde código normal y \`cancel()\` la cancela.`,
      "La cancelación es cooperativa: tus bucles largos deben revisarla.",
    ],
  },
  {
    slug: "swift-actors-y-sendable",
    title: "Actors, MainActor y Sendable",
    summary: "Evita que dos tareas pisen el mismo dato: actors, MainActor para la interfaz, Sendable y lo que revisa el compilador en el modo Swift 6.",
    skillId: "swift",
    level: "avanzado",
    minutes: 9,
    module: "Concurrencia",
    objective: `proteger estado compartido con un \`actor\`, decidir qué código va en el \`MainActor\` y entender los errores de concurrencia del modo Swift 6.`,
    blocks: [
      {
        type: "p",
        text: `Dos tareas suman puntos a la misma billetera al mismo tiempo: una lee 100, la otra lee 100, cada una suma 50 y las dos guardan 150. Se perdieron 50 puntos. El error aparece una vez cada mil, nunca en tu computadora, y es casi imposible de reproducir. Swift 6 lo ataca de raíz: el compilador no te deja escribirlo.`,
      },
      {
        type: "term",
        term: "Data race (carrera de datos)",
        definition: `cuando dos tareas acceden al mismo dato a la vez y al menos una lo modifica. El resultado depende de quién llega primero y puede corromper los datos.`,
      },
      {
        type: "term",
        term: "Actor",
        definition: `un tipo, parecido a una clase, que protege sus datos: solo deja entrar a una tarea a la vez. Desde afuera, se le habla con \`await\`.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una ventanilla de banco con una sola cajera. Aunque haya diez clientes, ella atiende de a uno, y nadie mete la mano en la caja. Un actor es esa ventanilla: las tareas hacen fila (por eso el \`await\`) y los datos de adentro nunca se tocan de a dos.`,
      },
      { type: "h2", text: "Un actor en código" },
      {
        type: "code",
        lang: "swift",
        code: `actor Billetera {
    private(set) var puntos = 0

    func sumar(_ cantidad: Int) {
        puntos += cantidad          // adentro: sin await, de a una tarea
    }
}

let billetera = Billetera()
await billetera.sumar(50)           // afuera: await, quizás hay fila
print(await billetera.puntos)`,
      },
      {
        type: "p",
        text: `Por dentro, el código del actor es normal. Desde afuera, cada acceso lleva \`await\` porque quizás otra tarea está siendo atendida. El compilador no te deja modificar \`puntos\` desde afuera: la única puerta es la ventanilla.`,
      },
      {
        type: "check",
        question: `Mil tareas llaman a \`await billetera.sumar(1)\` al mismo tiempo, empezando en 0. ¿Cuánto vale \`puntos\` al final?`,
        options: [
          "Un número menor que 1000, porque algunas se pisan.",
          "Exactamente 1000: el actor atiende de a una tarea por vez.",
          "No compila: no se puede llamar a un actor desde varias tareas.",
        ],
        answer: 1,
        explanation: `Esa es la garantía del actor: cada \`sumar\` se ejecuta completo antes del siguiente, así que ninguna suma se pierde.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Cuidado: si un método del actor hace \`await\` por dentro, mientras espera **otra tarea puede entrar**. Si revisas \`stock > 0\`, luego esperas un cobro y después restas, dos compras pueden pasar la revisión. Reserva el stock antes del \`await\` y vuelve a revisar el estado después.`,
      },
      { type: "h2", text: "MainActor: el hilo de la interfaz" },
      {
        type: "p",
        text: `La pantalla solo puede actualizarse desde el **hilo principal**. Swift lo representa con un actor global, \`@MainActor\`. Las vistas de SwiftUI ya viven ahí, y conviene marcar así a los modelos que alimentan la pantalla: el compilador garantiza que nunca los toques desde otro lado.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `@MainActor
final class PerfilModelo {
    var nombre = "Cargando…"

    func cargar() async {
        let perfil = try? await cargarPerfil(id: 1)  // la red no bloquea
        nombre = perfil?.nombre ?? "Sin conexión"   // de vuelta en el hilo principal
    }
}`,
      },
      {
        type: "p",
        text: `Muchas apps pasan casi todo el tiempo actualizando la pantalla, así que Swift permite que un módulo entero use el \`MainActor\` por defecto: el código es secuencial salvo donde pides concurrencia. Las versiones recientes de Xcode lo activan en los proyectos de app nuevos; búscalo como «Default Actor Isolation» en la configuración del proyecto.`,
      },
      { type: "h2", text: "Sendable: qué puede viajar entre tareas" },
      {
        type: "term",
        term: "Sendable",
        definition: `un protocolo que marca los tipos que se pueden pasar de una tarea a otra sin riesgo de carreras, porque no comparten datos que se puedan modificar.`,
      },
      {
        type: "compare",
        caption: "Qué tipos son seguros para cruzar entre tareas",
        columns: ["¿Es Sendable?", "Por qué"],
        rows: [
          { label: "Struct o enum con propiedades Sendable", values: ["Sí", "Se copian: cada tarea tiene el suyo"] },
          { label: "Actor", values: ["Sí", "Protege sus datos con la fila"] },
          { label: "Clase con var compartidas", values: ["No", "Dos tareas podrían modificarla a la vez"] },
          { label: "Clase final con solo let Sendable", values: ["Sí, si la marcas", "Nadie puede modificarla"] },
        ],
      },
      {
        type: "p",
        text: `En el **modo de lenguaje Swift 6**, pasar a otra tarea algo que no es \`Sendable\` es un error de compilación, no un aviso. Al principio molesta; a cambio, una carrera de datos deja de ser un bug misterioso en producción y pasa a ser un mensaje rojo en tu editor.`,
      },
      {
        type: "try",
        prompt: `Tienes una clase \`Carrito\` con \`var productos: [Producto]\` que usan la pantalla y una tarea de sincronización con el servidor. El compilador se queja de que no es Sendable. Propón dos soluciones.`,
        answer: `Una: marcarla \`@MainActor\`, para que todo acceso pase por el hilo principal (la tarea de sincronización le habla con \`await\`). Otra: convertirla en \`actor Carrito\`. Si solo necesitas pasar una foto de los datos, envía una copia en un struct \`Sendable\`.`,
      },
      {
        type: "check",
        question: `Para silenciar un error de concurrencia, alguien marca una clase con \`@unchecked Sendable\` sin cambiar nada más. ¿Qué opinas?`,
        options: [
          "Está bien: con esa marca el compilador revisa la clase por dentro y garantiza que es segura entre todos los hilos.",
          "Es peligroso: solo le dice al compilador «confía en mí»; la carrera de datos sigue si nada protege los datos.",
          "Está bien, porque `@unchecked Sendable` convierte la clase en un actor y serializa todos sus accesos.",
        ],
        answer: 1,
        explanation: `\`@unchecked\` apaga la verificación, no el problema. Solo es razonable si proteges los datos con otro mecanismo (por ejemplo, un candado) y lo documentas. Antes, prueba con un actor o con \`@MainActor\`.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya conoces el lenguaje completo: tipos, errores, memoria y concurrencia. Es momento de construir una pantalla de verdad. En la próxima lección empezarás con SwiftUI, el framework de Apple para interfaces.`,
      },
    ],
    keyTakeaways: [
      "Una data race ocurre cuando dos tareas tocan el mismo dato a la vez y una lo modifica.",
      `Un actor atiende de a una tarea por vez; desde afuera se le habla con \`await\`.`,
      `\`@MainActor\` reúne el código de la interfaz en el hilo principal.`,
      "En el modo Swift 6, pasar algo no Sendable entre tareas es un error de compilación.",
    ],
  },

  // ───────────────────────────── Apps con SwiftUI ─────────────────────────────
  {
    slug: "swift-swiftui-vistas-y-estado",
    title: "SwiftUI: vistas y estado",
    summary: "Arma pantallas con SwiftUI: vistas declarativas, modificadores, vistas previas y estado con @State y @Binding que redibuja solo.",
    skillId: "swift",
    level: "intermedio",
    minutes: 9,
    module: "Apps con SwiftUI",
    objective: `armar una pantalla con vistas y modificadores y hacerla reaccionar con \`@State\` y \`@Binding\`.`,
    blocks: [
      {
        type: "p",
        text: `En un carrito, el usuario toca «+» y tienen que cambiar la cantidad, el subtotal y el texto del botón «Pagar». Con las herramientas antiguas, tenías que acordarte de actualizar cada etiqueta a mano, y siempre se escapaba alguna. SwiftUI propone otra idea: describe cómo se ve la pantalla **según los datos**, y él se encarga de actualizarla.`,
      },
      {
        type: "term",
        term: "SwiftUI",
        definition: `el conjunto de herramientas (framework) de Apple para construir interfaces en iPhone, iPad, Mac, reloj y TV. Describes qué mostrar y SwiftUI se ocupa de dibujarlo y actualizarlo.`,
      },
      {
        type: "term",
        term: "Declarativo",
        definition: `un estilo donde describes el resultado que quieres («muestra la cantidad») en lugar de los pasos para lograrlo («busca la etiqueta y cambia su texto»).`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una planilla de cálculo. Escribes en una celda «= cantidad × precio» y, cuando cambias la cantidad, el total se recalcula solo. No vas celda por celda actualizando. En SwiftUI, cada vista es una fórmula que depende de los datos.`,
      },
      { type: "h2", text: "Vistas y modificadores" },
      {
        type: "code",
        lang: "swift",
        code: `import SwiftUI

struct TarjetaProducto: View {
    let nombre: String
    let precio: Int
    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(nombre).font(.headline)
            Text("$\\(precio)").foregroundStyle(.secondary)
        }
        .padding()
    }
}

#Preview { TarjetaProducto(nombre: "Yerba", precio: 3200) }`,
      },
      {
        type: "p",
        text: `Una vista es un \`struct\` que cumple \`View\` y tiene un \`body\` que describe su contenido. \`VStack\` apila en vertical (\`HStack\`, en horizontal). Los **modificadores** como \`.font\` o \`.padding()\` devuelven una vista nueva con ese cambio. \`#Preview\` muestra la vista en Xcode sin ejecutar la app.`,
      },
      {
        type: "check",
        question: `¿Por qué \`body\` devuelve \`some View\` y no un tipo concreto?`,
        options: [
          "Porque una vista puede devolver cualquier cosa, incluso un número o un texto suelto, y `some View` acepta todo eso sin quejarse.",
          "Porque el tipo real que arman stacks y modificadores es larguísimo; `some View` indica un tipo concreto que el compilador conoce.",
          "Porque las vistas son opcionales: `some View` significa que `body` puede devolver una vista o ninguna, según el estado.",
        ],
        answer: 1,
        explanation: `Cada modificador envuelve la vista en otro tipo, y el resultado tiene un nombre larguísimo. Con \`some View\` (lo viste con los genéricos) no tienes que escribirlo, y el compilador igual sabe exactamente cuál es.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `El orden de los modificadores importa: cada uno envuelve a lo anterior. \`.padding().background(.yellow)\` pinta el fondo incluyendo el margen; \`.background(.yellow).padding()\` pinta solo el contenido y deja el margen sin color.`,
      },
      { type: "h2", text: "@State: datos que redibujan la pantalla" },
      {
        type: "term",
        term: "@State",
        definition: `marca un dato que pertenece a la vista. Cuando cambia, SwiftUI vuelve a calcular el body y actualiza solo lo que cambió.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `struct Contador: View {
    @State private var cantidad = 1

    var body: some View {
        VStack {
            Text("Llevas \\(cantidad)")
            SelectorCantidad(cantidad: $cantidad)  // le pasa un binding
        }
    }
}

struct SelectorCantidad: View {
    @Binding var cantidad: Int                     // lee y escribe el estado del padre
    var body: some View { Stepper("Cantidad", value: $cantidad, in: 1...10) }
}`,
      },
      {
        type: "p",
        text: `\`Contador\` es el dueño de \`cantidad\`. La vista hija no tiene su propia copia: recibe un **binding** (con el prefijo \`$\`), un enlace que le permite leer y modificar el dato del padre. Así hay una única fuente de verdad, y el texto y el selector nunca muestran números distintos.`,
      },
      {
        type: "diagram",
        caption: "El dato vive en un solo lugar; la vista hija lo modifica a través del binding y todo se redibuja.",
        layout: "flow",
        nodes: [
          { label: "@State cantidad", sub: "en Contador", highlight: true },
          { label: "$cantidad", sub: "binding" },
          { label: "Stepper", sub: "el usuario toca +" },
          { label: "body se recalcula", sub: "Text muestra 2" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: hacer trabajo pesado dentro de \`body\`, como leer un archivo o ordenar miles de elementos. SwiftUI recalcula \`body\` muchas veces; cada cálculo caro vuelve lenta la pantalla. Mantén \`body\` como una descripción liviana.`,
      },
      {
        type: "try",
        prompt: `Agrega al \`Contador\` un texto con el subtotal, sabiendo que cada unidad cuesta 3200. ¿Necesitas un segundo \`@State\` para el subtotal?`,
        answer: `No: el subtotal se calcula a partir de \`cantidad\`. Basta con \`Text("Subtotal: $\\(cantidad * 3200)")\` dentro del \`VStack\`. Guardarlo en otro \`@State\` crearía dos fuentes de verdad que podrían desincronizarse.`,
      },
      {
        type: "check",
        question: `Una vista hija recibe la cantidad como \`let cantidad: Int\` e intenta cambiarla con un botón. No compila. ¿Qué debería recibir?`,
        options: [
          `Su propio \`@State var cantidad\`, copiando el valor del padre.`,
          `Un \`@Binding var cantidad: Int\`, y el padre le pasa \`$cantidad\`.`,
          `Una variable global.`,
        ],
        answer: 1,
        explanation: `Un \`@State\` propio crearía una copia que se desincroniza del padre. El binding conecta la hija con el dato original, y los cambios se ven en las dos.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `\`@State\` sirve para datos de una vista. ¿Y si varias pantallas comparten una lista de tareas que además viene del servidor? En la próxima lección verás los modelos \`@Observable\`, las listas y la carga de datos.`,
      },
    ],
    keyTakeaways: [
      "SwiftUI es declarativo: describes la pantalla según los datos y él la actualiza.",
      "Una vista es un struct con un body; los modificadores la envuelven y su orden importa.",
      `\`@State\` guarda datos de la vista y redibuja al cambiar.`,
      `\`@Binding\` deja que una vista hija modifique el dato del padre sin copiarlo.`,
    ],
  },
  {
    slug: "swift-swiftui-modelos-y-listas",
    title: "SwiftUI: modelos, listas y carga de datos",
    summary: "Comparte un modelo @Observable entre pantallas, muestra listas con Identifiable y carga datos con .task manejando cargando, listo y error.",
    skillId: "swift",
    level: "intermedio",
    minutes: 9,
    module: "Apps con SwiftUI",
    objective: `compartir un modelo \`@Observable\` entre pantallas, mostrar una lista y cargar datos con \`.task\`.`,
    blocks: [
      {
        type: "p",
        text: `Tu app de tareas tiene una lista, un contador en la pestaña de inicio y un formulario para agregar. Las tres pantallas necesitan las mismas tareas, y al abrir la app hay que traerlas del servidor. \`@State\` dentro de una sola vista ya no alcanza: necesitas un modelo compartido.`,
      },
      {
        type: "term",
        term: "@Observable",
        definition: `una marca para clases que avisa a SwiftUI cuando cambia alguna propiedad. Cada vista se redibuja solo si lee la propiedad que cambió.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un tablero de partidas en un aeropuerto. Hay una única fuente de datos (el sistema de vuelos) y muchas pantallas que la muestran. Cuando un vuelo se atrasa, solo cambian las filas de ese vuelo. Un modelo \`@Observable\` es esa fuente única, y cada vista es una pantalla del aeropuerto.`,
      },
      { type: "h2", text: "Un modelo y una lista" },
      {
        type: "code",
        lang: "swift",
        code: `struct Tarea: Identifiable { let id = UUID(); var titulo: String; var hecha = false }
@Observable @MainActor
final class ListaTareas {
    var tareas: [Tarea] = []
    func agregar(_ titulo: String) { tareas.append(Tarea(titulo: titulo)) }
}

struct PantallaTareas: View {
    @State private var modelo = ListaTareas()     // esta vista crea el modelo
    var body: some View {
        List($modelo.tareas) { $tarea in
            Toggle(tarea.titulo, isOn: $tarea.hecha)
        }
    }
}`,
      },
      {
        type: "list",
        items: [
          `La vista que **crea** el modelo lo guarda con \`@State\`, para que sobreviva cuando SwiftUI recalcula la vista.`,
          `\`List\` muestra una fila por tarea; con \`$\` cada fila recibe un binding para marcarla como hecha.`,
          `\`Identifiable\` le da a cada tarea un \`id\` estable para que SwiftUI sepa qué fila es cuál.`,
        ],
      },
      {
        type: "term",
        term: "Identifiable",
        definition: `un protocolo que exige una propiedad \`id\` única y estable. SwiftUI la usa para seguir a cada elemento de una lista aunque cambie de lugar.`,
      },
      {
        type: "check",
        question: `Una lista usa la posición de cada fila (0, 1, 2…) como identidad. Al borrar la primera, las casillas marcadas «saltan» a otras filas. ¿Por qué?`,
        options: [
          "Es un error conocido de SwiftUI que no tiene solución: al borrar, las casillas se redibujan en cualquier orden.",
          "Al borrar, todas las posiciones cambian y SwiftUI cree que cada fila es otra: falta un id estable por elemento.",
          "Porque las listas no pueden tener casillas propias; el estado de cada casilla debe vivir en la vista padre.",
        ],
        answer: 1,
        explanation: `La posición no identifica a una tarea: cambia cuando insertas o borras. Un \`id\` propio, como un \`UUID\` creado con la tarea, sigue siendo el mismo aunque se mueva.`,
      },
      { type: "h2", text: "Compartir el modelo con otras pantallas" },
      {
        type: "p",
        text: `Para que otras pantallas usen el mismo modelo, pásalo como parámetro o colócalo en el **entorno**: la vista de arriba hace \`.environment(modelo)\` y cualquier vista de más abajo lo lee con \`@Environment(ListaTareas.self) private var modelo\`. Todas ven y modifican la misma instancia, porque es una clase.`,
      },
      { type: "h2", text: "Cargar datos al aparecer" },
      {
        type: "p",
        text: `Para traer datos del servidor, el modificador \`.task\` lanza una tarea asíncrona cuando la vista aparece y la **cancela sola** cuando desaparece. Y para no mezclar «cargando», «listo» y «error» con varios \`Bool\`, usa el enum que ya conoces: \`enum Carga<T> { case cargando, listo(T), error(String) }\`.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `struct PantallaPedidos: View {
    @State private var estado: Carga<[Pedido]> = .cargando
    let api: any ClienteAPI                        // un protocolo: real o falso
    var body: some View {
        Group {
            switch estado {
            case .cargando: ProgressView()
            case .listo(let pedidos): List(pedidos) { Text($0.titulo) }
            case .error(let mensaje): Text(mensaje)
            }
        }
        .task { do { estado = .listo(try await api.pedidos()) } catch { estado = .error("No pudimos cargar tus pedidos") } }
    }
}`,
      },
      {
        type: "compare",
        caption: "Dónde vive cada dato en una app con SwiftUI",
        columns: ["Herramienta", "Ejemplo"],
        rows: [
          { label: "Dato de una sola vista", values: ["@State", "Si un menú está abierto"] },
          { label: "Dato del padre que la hija modifica", values: ["@Binding", "Un campo de texto de un formulario"] },
          { label: "Modelo compartido", values: ["Clase @Observable", "La lista de tareas o el carrito"] },
          { label: "Modelo para muchas vistas lejanas", values: ["@Environment", "La sesión del usuario"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: poner la lógica de negocio (validar, calcular totales, llamar a la red) dentro de las vistas. Queda imposible de probar sin abrir la pantalla. Llévala al modelo: la vista solo muestra y avisa lo que tocó el usuario.`,
      },
      {
        type: "try",
        prompt: `La pantalla de pedidos usa \`.onAppear { Task { … } }\` para cargar. Si el usuario entra y sale rápido varias veces, quedan descargas corriendo. ¿Qué cambiarías?`,
        answer: `Reemplazar \`.onAppear\` + \`Task\` por \`.task { … }\`: SwiftUI cancela la tarea cuando la vista desaparece, así no quedan descargas huérfanas que gasten datos y batería.`,
      },
      {
        type: "check",
        question: `La pestaña de inicio muestra «3 tareas pendientes» y la lista de tareas está en otra pestaña. Marcas una como hecha y el inicio sigue diciendo 3. ¿Qué es lo más probable?`,
        options: [
          "SwiftUI tarda unos minutos en actualizar las pestañas que no están visibles, para ahorrar batería.",
          "Cada pestaña creó su propio modelo con `@State`: hay dos listas distintas en lugar de una compartida.",
          "Hay que reiniciar la app, porque los contadores de la pestaña de inicio se calculan una sola vez al abrirla.",
        ],
        answer: 1,
        explanation: `Si cada pantalla crea su modelo, cada una tiene sus propias tareas. El modelo debe crearse una vez, arriba, y pasarse por parámetro o por \`.environment\`.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tu app ya funciona. Para trabajar en un equipo real falta asegurarte de que siga funcionando cuando alguien la cambie. En la próxima lección vas a organizar el código en paquetes y escribir tests con Swift Testing.`,
      },
    ],
    keyTakeaways: [
      `Una clase \`@Observable\` es un modelo compartido; SwiftUI redibuja solo las vistas que leen lo que cambió.`,
      "La vista que crea el modelo lo guarda con @State; las demás lo reciben por parámetro o por el entorno.",
      `Las listas necesitan elementos \`Identifiable\` con un id estable.`,
      `\`.task\` carga datos al aparecer y cancela al desaparecer; un enum modela cargando, listo y error.`,
    ],
  },

  // ───────────────────────────── En producción ─────────────────────────────
  {
    slug: "swift-paquetes-y-testing",
    title: "Paquetes y tests con Swift Testing",
    summary: "Organiza tu código en módulos con Package.swift y escribe tests con Swift Testing: @Test, #expect, casos con argumentos y dobles de prueba.",
    skillId: "swift",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: `organizar código en un paquete con \`Package.swift\` y escribir tests con \`@Test\`, \`#expect\` y dobles de prueba.`,
    blocks: [
      {
        type: "p",
        text: `Una compañera cambia el cálculo de descuentos para una promo. Todo parece bien, hasta que alguien nota que los clientes de otra provincia pagan de más desde hace una semana. Nadie lo probó, porque probar a mano cada caso en cada cambio es imposible. Para eso existen los tests automáticos.`,
      },
      {
        type: "term",
        term: "Test automático",
        definition: `código que ejecuta tu código con datos conocidos y comprueba que el resultado sea el esperado. Se corre en segundos, cada vez que hay un cambio.`,
      },
      {
        type: "term",
        term: "Módulo (target)",
        definition: `un grupo de archivos que se compila junto y decide qué muestra hacia afuera. En SwiftPM, cada target es un módulo.`,
      },
      { type: "h2", text: "Ordenar el código en paquetes" },
      {
        type: "code",
        lang: "swift",
        code: `// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "Tienda",
    platforms: [.iOS(.v17), .macOS(.v14)],
    targets: [
        .target(name: "Tienda"),                                   // Sources/Tienda
        .testTarget(name: "TiendaTests", dependencies: ["Tienda"]), // Tests/TiendaTests
    ]
)`,
        caption: "Con swift-tools-version 6.0, los targets usan el modo de lenguaje Swift 6.",
      },
      {
        type: "p",
        text: `\`Package.swift\` describe el proyecto: sus módulos, sus tests y las librerías de terceros que usa. En apps grandes es común separar la lógica (pagos, red, modelos) en paquetes locales: compilan por separado, se prueban sin la interfaz y nadie puede usar por accidente algo que no es \`public\`.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una cocina profesional. Cada estación (fríos, parrilla, postres) tiene su espacio y sus herramientas, y entrega platos por un mostrador. Nadie entra a revolver la estación ajena. Los módulos son esas estaciones, y lo \`public\` es el mostrador.`,
      },
      { type: "h2", text: "Tu primer test con Swift Testing" },
      {
        type: "code",
        lang: "swift",
        code: `import Testing
@testable import Tienda

@Test func descuentoDelDiezPorCiento() {
    #expect(precioConDescuento(1000, porcentaje: 10) == 900)
}

@Test(arguments: [-5, 101, 250])
func porcentajesInvalidosLanzanError(_ porcentaje: Int) {
    #expect(throws: ErrorDescuento.self) {
        try validarPorcentaje(porcentaje)
    }
}`,
      },
      {
        type: "list",
        items: [
          `\`@Test\` marca una función como test. \`@testable import\` deja usar lo interno del módulo.`,
          `\`#expect\` comprueba una condición; si falla, muestra los valores de cada lado.`,
          `Con \`arguments:\` el mismo test corre con cada valor y reporta cada caso por separado.`,
          `\`try #require(valor)\` abre un optional y detiene el test si es \`nil\`.`,
        ],
      },
      {
        type: "p",
        text: `Los ejecutas con \`swift test\` en la terminal o con Cmd+U en Xcode. Swift Testing viene con Swift 6 y corre los tests en paralelo. Verás también **XCTest**, el framework anterior: sigue siendo el que se usa para tests que tocan la interfaz, y ambos conviven en el mismo proyecto.`,
      },
      {
        type: "check",
        question: `Quieres probar que \`validarEmail\` rechaza "", "ana", "ana@" y "@x.com". ¿Cuál es la mejor forma con Swift Testing?`,
        options: [
          "Cuatro funciones de test casi iguales, una por email, para que cada fallo tenga su propio nombre.",
          `Un solo \`@Test(arguments: ["", "ana", "ana@", "@x.com"])\` que recibe el email como parámetro.`,
          "Un test con un bucle `for` sobre los cuatro emails, que se detiene en el primer fallo.",
        ],
        answer: 1,
        explanation: `Los tests con argumentos evitan repetir código y reportan cada caso por separado: si falla solo "ana@", lo ves enseguida. Un bucle esconde los casos que vienen después del primer fallo.`,
      },
      { type: "h2", text: "Dobles de prueba para lo que no controlas" },
      {
        type: "p",
        text: `Un test que llama a la pasarela de pagos real es lento, cuesta dinero y falla si se cae internet. Como viste en la lección de protocolos, la solución es depender de un protocolo y, en los tests, usar una versión falsa. Si el doble guarda datos y se usa desde tareas, conviene que sea un \`actor\`.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `actor PasarelaFalsa: Pasarela {
    private(set) var cobros: [Int] = []
    func cobrar(centavos: Int) async throws -> Bool {
        cobros.append(centavos)
        return true
    }
}

@Test func pagarCobraUnaSolaVez() async throws {
    let pasarela = PasarelaFalsa()
    try await ServicioPagos(pasarela: pasarela).pagar(centavos: 900)
    #expect(await pasarela.cobros == [900])
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: tests que dependen de la hora actual, del orden de un diccionario o de la red. Pasan hoy y fallan mañana sin que nadie cambie nada. Inyecta el reloj y los servicios externos como dependencias, igual que la pasarela.`,
      },
      {
        type: "try",
        prompt: `Tienes \`func esFinDeSemana() -> Bool\` que usa \`Date()\` por dentro. ¿Cómo la cambiarías para poder probarla con un sábado y un martes fijos?`,
        answer: `Recibir la fecha como parámetro con valor por defecto: \`func esFinDeSemana(_ fecha: Date = Date()) -> Bool\`. En la app la llamas sin argumentos; en el test le pasas una fecha fija y el resultado es siempre el mismo.`,
      },
      {
        type: "check",
        question: `Un test de checkout falla una vez cada veinte ejecuciones, sin cambios en el código. El equipo propone reintentarlo automáticamente hasta que pase. ¿Qué opinas?`,
        options: [
          "Buena idea: si pasa una vez, el código funciona, y el fallo ocasional es culpa de la máquina de integración continua.",
          "Mala idea: un test intermitente suele esconder una carrera de datos o una dependencia de la red o del reloj.",
          "Mejor borrarlo, porque un test que a veces falla no aporta información y solo frena las entregas.",
        ],
        answer: 1,
        explanation: `Reintentar tapa el síntoma. Si el test es intermitente, el código o el test dependen de algo no controlado, y ese mismo problema puede aparecer en producción.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Con tests, sabes que tu app hace lo que debe. Falta asegurarte de que no haga lo que no debe: filtrar contraseñas o confiar en datos manipulados. La próxima lección trata de seguridad en apps Swift.`,
      },
    ],
    keyTakeaways: [
      `\`Package.swift\` define módulos y tests; separar la lógica en paquetes la hace más fácil de probar.`,
      `Swift Testing usa \`@Test\` y \`#expect\`, y \`arguments:\` prueba muchos casos sin repetir código.`,
      "Las dependencias externas se reemplazan por dobles de prueba que cumplen el mismo protocolo.",
      "Un test intermitente es una señal de un problema real, no algo para reintentar.",
    ],
  },
  {
    slug: "swift-seguridad-en-apps",
    title: "Seguridad en apps Swift",
    summary: "Guarda tokens en el Keychain, no escondas secretos en la app, mantén HTTPS, valida datos externos y registra sin filtrar datos personales.",
    skillId: "swift",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "guardar secretos en el Keychain, validar datos externos y registrar sin filtrar datos personales.",
    blocks: [
      {
        type: "p",
        text: `Una app de delivery guarda el token de sesión en la configuración común del teléfono, tiene la clave de su servicio de mapas escrita en el código y registra el correo de cada cliente en los logs. Nada de eso «rompe» la app, pero cualquiera con un poco de curiosidad puede robar sesiones, gastar la cuenta de mapas o leer datos personales.`,
      },
      {
        type: "term",
        term: "Token de sesión",
        definition: `un código que el servidor le da a la app después de iniciar sesión. Quien lo tenga puede actuar como ese usuario, así que vale tanto como la contraseña.`,
      },
      {
        type: "term",
        term: "Keychain (llavero)",
        definition: `el almacén cifrado del sistema de Apple para contraseñas, tokens y claves. Lo protege el propio dispositivo.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `\`UserDefaults\`, la configuración común de la app, es un cajón de la cocina: práctico para preferencias como el modo oscuro, pero cualquiera que entra lo abre. El Keychain es la caja fuerte de la casa. Las llaves del auto no van en el cajón.`,
      },
      { type: "h2", text: "Secretos en su lugar" },
      {
        type: "code",
        lang: "swift",
        code: `import Foundation
import Security

func guardarToken(_ token: String, cuenta: String) -> Bool {
    let consulta: [String: Any] = [
        kSecClass as String: kSecClassGenericPassword,
        kSecAttrService as String: "com.tuapp.sesion",
        kSecAttrAccount as String: cuenta,
    ]
    SecItemDelete(consulta as CFDictionary)        // borra el anterior si existía
    var nuevo = consulta
    nuevo[kSecValueData as String] = Data(token.utf8)
    nuevo[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
    return SecItemAdd(nuevo as CFDictionary, nil) == errSecSuccess
}`,
        caption: "WhenUnlockedThisDeviceOnly: solo se lee con el teléfono desbloqueado y no viaja a copias de seguridad de otro equipo.",
      },
      {
        type: "p",
        text: `La API del Keychain es antigua y usa diccionarios con claves raras, por eso los equipos suelen envolverla en un pequeño tipo propio, como esta función. Lo importante es la regla: **tokens y contraseñas al Keychain**; preferencias inofensivas, a \`UserDefaults\`.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Todo lo que va dentro de la app se puede extraer: el código, los textos y cualquier clave escrita en él. Una clave privada de un servicio pago dentro del binario **no es secreta**. Las operaciones que necesitan secretos van en tu servidor, y la app le pide a tu servidor que las haga.`,
      },
      {
        type: "check",
        question: `Tu app llama a una API de inteligencia artificial que cobra por uso, con la clave escrita en una constante del código. ¿Cuál es el riesgo y la solución?`,
        options: [
          "Ninguno: el código compilado no se puede leer, así que la clave queda escondida dentro del binario de la app.",
          "Cualquiera puede extraer la clave del binario y gastar tu cuenta: la app debe llamar a tu servidor, que guarda la clave.",
          "Basta con guardar la clave en `UserDefaults` en lugar del código, porque ese almacenamiento es privado y solo lo lee tu app.",
        ],
        answer: 1,
        explanation: `Un binario se puede inspeccionar con herramientas gratuitas. Ni el código ni \`UserDefaults\` protegen un secreto que la app reparte a todos sus usuarios: el secreto tiene que quedarse en el servidor.`,
      },
      { type: "h2", text: "Desconfía de lo que llega de afuera" },
      {
        type: "p",
        text: `Apple exige HTTPS por defecto con **App Transport Security** (ATS). No lo desactives para toda la app; si un dominio antiguo lo necesita, declara una excepción solo para él. Y trata como no confiable todo lo que llega: respuestas del servidor, enlaces que abren tu app y textos del usuario.`,
      },
      {
        type: "term",
        term: "Deep link",
        definition: `un enlace que abre tu app en una pantalla concreta, como \`miapp://pedido/42\`. Cualquiera puede crearlo y mandarlo, así que su contenido no es confiable.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `struct PedidoDTO: Decodable { let id: Int; let cantidad: Int }

struct Pedido {
    let id: Int
    let cantidad: Int

    init(validando dto: PedidoDTO) throws {
        guard dto.id > 0, (1...100).contains(dto.cantidad) else {
            throw ErrorValidacion.fueraDeRango
        }
        id = dto.id
        cantidad = dto.cantidad
    }
}`,
        caption: "Decodable revisa la forma del JSON; tu inicializador revisa que los valores tengan sentido.",
      },
      {
        type: "try",
        prompt: `Tu app abre \`miapp://transferir?monto=5000&destino=123\` y hace la transferencia directamente. ¿Qué podría salir mal y cómo lo arreglas?`,
        answer: `Cualquiera puede mandar ese enlace por mensaje: un toque y el usuario transfiere dinero sin querer. El enlace solo debe **abrir** la pantalla con los datos precargados y validados (monto positivo, destino con formato correcto), y la transferencia requiere que el usuario confirme, idealmente con Face ID.`,
      },
      { type: "h2", text: "Logs sin datos personales" },
      {
        type: "p",
        text: `Para registrar lo que pasa usa \`Logger\`, del sistema de logs de Apple. Sus valores de texto se ocultan por defecto en los dispositivos de los usuarios: aparecen como \`<private>\` salvo que los marques como públicos. Marca públicos solo datos inofensivos, como un número de pedido.`,
      },
      {
        type: "code",
        lang: "swift",
        code: `import os

let log = Logger(subsystem: "com.tuapp", category: "pagos")

func registrarPago(pedido: Int, email: String, aprobado: Bool) {
    log.info("Pago del pedido \\(pedido, privacy: .public): \\(aprobado, privacy: .public)")
    log.debug("Cliente \\(email, privacy: .private(mask: .hash))")  // nunca el email en claro
}`,
      },
      {
        type: "check",
        question: `Para depurar un problema de inicio de sesión, alguien agrega \`log.info("Token: \\(token, privacy: .public)")\`. ¿Qué harías en la revisión de código?`,
        options: [
          "Aprobarlo: los logs solo los ve el equipo de desarrollo y se borran solos después de unos días.",
          "Rechazarlo: un token en un log público puede acabar en informes, capturas o herramientas de terceros.",
          "Aprobarlo si se usa `debug` en lugar de `info`, porque los mensajes de depuración nunca salen del dispositivo.",
        ],
        answer: 1,
        explanation: `Los logs viajan: a informes de fallos, a soporte, a capturas de pantalla. Un token público en un log es una sesión robada esperando a que alguien la lea.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tu app es correcta y segura. Queda el último tramo: que sea rápida, llegue a manos de los usuarios y que, cuando algo falle en un teléfono ajeno, puedas saber qué pasó. Es el tema de la última lección.`,
      },
    ],
    keyTakeaways: [
      "Tokens y contraseñas van al Keychain; UserDefaults es solo para preferencias inofensivas.",
      "Nada dentro de la app es secreto: las claves privadas se quedan en tu servidor.",
      "Mantén HTTPS (ATS) y valida respuestas del servidor, deep links y entradas del usuario.",
      `\`Logger\` oculta los textos por defecto: nunca hagas públicos tokens ni datos personales.`,
    ],
  },
  {
    slug: "swift-rendimiento-y-publicacion",
    title: "Rendimiento, publicación y errores comunes",
    summary: "Mide con Instruments antes de optimizar, automatiza tests en CI, publica por TestFlight, lee informes de fallos y evita los errores más comunes.",
    skillId: "swift",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "medir con Instruments, publicar una versión por TestFlight, leer un informe de fallos y evitar los errores más comunes.",
    blocks: [
      {
        type: "p",
        text: `Tu app de chat va bien en tu iPhone, pero los usuarios con teléfonos más viejos dicen que la lista de mensajes «se traba». Y después de publicar, empiezan a llegar reseñas de una estrella: «se cierra al abrir». Para resolver las dos cosas necesitas datos, no intuiciones.`,
      },
      {
        type: "term",
        term: "Instruments",
        definition: `la herramienta de Xcode que mide tu app mientras corre: dónde gasta tiempo, cuánta memoria usa y si deja objetos sin liberar.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Optimizar sin medir es como un mecánico que cambia piezas al azar porque «el auto hace un ruido». Instruments es el escáner que se conecta al motor y dice qué pieza falla. Primero mides, después arreglas lo que el escáner señala.`,
      },
      { type: "h2", text: "Medir antes de optimizar" },
      {
        type: "list",
        items: [
          `Mide siempre en modo **Release**: en Debug el código no está optimizado y lo lento puede no ser lo mismo. En Xcode, Product → Profile ya usa Release.`,
          `**Time Profiler** muestra qué funciones gastan más tiempo. **Allocations** y **Leaks** muestran memoria que crece o no se libera.`,
          `Si la pantalla se traba, busca trabajo pesado en el hilo principal: leer archivos, decodificar JSON grande o procesar imágenes.`,
        ],
      },
      {
        type: "p",
        text: `Un caso clásico que Instruments encuentra enseguida: buscar con \`contains\` en un array dentro de un bucle. Con 2.000 mensajes y 50.000 usuarios bloqueados, son millones de comparaciones. Con un \`Set\`, cada búsqueda es casi instantánea:`,
      },
      {
        type: "code",
        lang: "swift",
        code: `// Lento: por cada mensaje, recorre todo el array de bloqueados
let visibles = mensajes.filter { !bloqueados.contains($0.autor) }

// Rápido: el Set responde contains casi al instante
let bloqueadosSet = Set(bloqueados)
let visiblesRapido = mensajes.filter { !bloqueadosSet.contains($0.autor) }`,
      },
      {
        type: "check",
        question: `Un compañero propone reescribir toda la lista de mensajes «porque SwiftUI es lento». ¿Qué harías primero?`,
        options: [
          "Reescribirla con UIKit, que siempre es más rápido que SwiftUI para listas largas, sin importar su contenido.",
          "Medir con Instruments en Release para ver dónde se va el tiempo: suele ser un cálculo caro, no el framework.",
          "Reducir la cantidad de mensajes que se muestran a 10 y cargar el resto solo cuando el usuario lo pida.",
        ],
        answer: 1,
        explanation: `Sin medir, reescribir es apostar. Instruments suele mostrar algo concreto, como un \`body\` que ordena miles de elementos o una búsqueda cuadrática, que se arregla en pocas líneas.`,
      },
      { type: "h2", text: "Del código a los usuarios" },
      {
        type: "term",
        term: "TestFlight",
        definition: `el servicio de Apple para repartir versiones de prueba de tu app a testers antes de publicarla en la App Store.`,
      },
      {
        type: "p",
        text: `El camino habitual: cada cambio pasa los tests en **integración continua** (CI), un servidor que compila y prueba cada pull request. Luego archivas la app en Xcode (Product → Archive), la subes a App Store Connect y la repartes por TestFlight. Cuando los testers la aprueban, la envías a revisión para la App Store.`,
      },
      {
        type: "code",
        lang: "bash",
        code: `swift test                                    # lógica en paquetes (también en Linux)
xcodebuild test -scheme Tienda \\
  -destination 'platform=iOS Simulator,name=iPhone 17'   # usa un simulador instalado`,
        caption: "Los comandos típicos de un paso de CI. Los tests de la app de iPhone necesitan un runner con macOS.",
      },
      {
        type: "diagram",
        caption: "El recorrido de una versión desde tu rama hasta los usuarios.",
        layout: "flow",
        nodes: [
          { label: "Pull request", sub: "CI corre los tests" },
          { label: "Archive", sub: "build Release firmado" },
          { label: "TestFlight", sub: "testers internos y externos", highlight: true },
          { label: "App Store", sub: "revisión de Apple" },
          { label: "Informes de fallos", sub: "Xcode Organizer" },
        ],
      },
      { type: "h2", text: "Cuando falla en el teléfono de otro" },
      {
        type: "p",
        text: `Los fallos de usuarios reales llegan al **Organizer** de Xcode (o a una herramienta de informes de fallos). Para que el informe diga «línea 42 de Carrito.swift» en lugar de direcciones de memoria, necesita los **dSYM**, los archivos de símbolos de esa versión; Xcode los incluye al subir. MetricKit, además, te entrega métricas de rendimiento y bloqueos de usuarios reales.`,
      },
      {
        type: "list",
        items: [
          `\`!\`, \`try!\` e índices fuera de rango: cada uno es un posible cierre. Búscalos en cada revisión de código.`,
          `Trabajo pesado en el hilo principal: la app se traba y el sistema puede cerrarla.`,
          `Ciclos de referencias en closures guardados: la memoria crece pantalla tras pantalla.`,
          `\`catch {}\` vacíos y \`@unchecked Sendable\` sin protección: esconden errores reales.`,
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: publicar sin probar en un teléfono real y antiguo. El simulador corre en tu Mac, que es mucho más rápido que el iPhone de muchos de tus usuarios. Antes de cada versión importante, prueba en el dispositivo más modesto que soportes.`,
      },
      {
        type: "try",
        prompt: `Llega un informe: la app se cierra en \`Carrito.total\` con «Fatal error: Unexpectedly found nil while unwrapping an Optional value». ¿Qué buscas en el código y cómo lo arreglas?`,
        answer: `Ese mensaje lo produce un \`!\` sobre un optional vacío. Busca \`!\` dentro de \`total\`, por ejemplo \`Int(precioTexto)!\` o \`precios[sku]!\`, y reemplázalo por \`guard let\` o \`??\` con un manejo que tenga sentido. Luego agrega un test con ese caso para que no vuelva.`,
      },
      {
        type: "check",
        question: `Tu informe de fallos solo muestra direcciones de memoria sin nombres de funciones. ¿Qué falta?`,
        options: [
          "Compilar en Debug para que el informe incluya más información sobre cada función que falló en el dispositivo.",
          "Los dSYM de esa versión: archivos de símbolos que traducen las direcciones a funciones y líneas.",
          "Agregar más `print` al código para ver en qué función estaba la app al cerrarse.",
        ],
        answer: 1,
        explanation: `Sin los símbolos de la versión exacta, el informe no se puede traducir. Por eso se conservan los dSYM de cada build publicado.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Terminaste la ruta: ya sabes escribir Swift moderno, construir pantallas con SwiftUI y llevar una app a producción. El paso siguiente es practicar: resuelve los ejercicios de la ruta y arma una app pequeña de punta a punta, con tests desde el primer día.`,
      },
    ],
    keyTakeaways: [
      "Mide con Instruments en Release antes de optimizar.",
      `Un \`contains\` sobre un array dentro de un bucle es lento: usa un \`Set\`.`,
      "CI prueba cada cambio; TestFlight reparte versiones de prueba antes de la App Store.",
      `Conserva los dSYM para leer los fallos y revisa cada \`!\` y \`try!\` en code review.`,
    ],
  },
];

export default lessons;
