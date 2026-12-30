import type { Lesson } from "../../types";

/** Rust: closures, lifetimes, concurrencia y producción (lecciones 17–24). Ver docs/curriculum/rust.md */
const lessons: Lesson[] = [
  {
    slug: "rust-closures-y-captura",
    title: "Closures: funciones que recuerdan su entorno",
    summary: "Cómo capturan variables los closures, qué significan Fn, FnMut y FnOnce, cuándo usar move y cómo recibir closures en tus funciones.",
    skillId: "rust",
    level: "intermedio",
    minutes: 8,
    module: "Colecciones y abstracciones",
    objective: "escribir funciones que reciben closures, elegir entre `Fn`, `FnMut` y `FnOnce` y saber cuándo hace falta `move`.",
    blocks: [
      {
        type: "p",
        text: "Tu app consulta el precio a un proveedor que a veces no responde. Quieres una función `reintentar` que pruebe varias veces cualquier operación: consultar precios, enviar un email, guardar en la base. La operación cambia en cada caso, así que la función tiene que recibirla como parámetro. Y esa operación, a veces, necesita usar variables de afuera, como la dirección del proveedor.",
      },
      {
        type: "term",
        term: "Capturar",
        definition: "lo que hace un closure cuando usa una variable definida afuera de él: la guarda para usarla después, ya sea prestada o tomando su propiedad.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un closure es como una nota adhesiva con una instrucción y algunos objetos pegados: «llama a este número» con la tarjeta del proveedor abrochada. Puede llevar la tarjeta prestada (mirarla), llevarla para anotar en ella o quedársela para siempre. Rust distingue esos tres casos porque cambian quién puede usar la tarjeta después.",
      },
      { type: "h2", text: "Tres formas de capturar, tres traits" },
      {
        type: "code",
        lang: "rust",
        code: `fn main() {
    let minimo = 1000;
    let es_caro = |precio: u32| precio > minimo;     // lee 'minimo': Fn
    println!("{}", es_caro(1500));

    let mut llamadas = 0;
    let mut contar = || llamadas += 1;               // modifica 'llamadas': FnMut
    contar();
    contar();
    println!("llamadas: {llamadas}");

    let reporte = String::from("ventas.csv");
    let enviar = move || reporte;                    // se queda con 'reporte': FnOnce
    println!("enviado {}", enviar());                // enviar() solo se puede llamar una vez
}`,
      },
      {
        type: "p",
        text: "Los parámetros van entre barras: `|precio: u32|`. Rust elige solo la forma de captura más liviana que funcione y, según lo que hace el closure, implementa uno o más de estos traits. La palabra `move` obliga al closure a quedarse con la propiedad de lo que captura.",
      },
      {
        type: "compare",
        caption: "Los tres traits de los closures",
        columns: ["Qué hace con lo capturado", "Cuántas veces se puede llamar"],
        rows: [
          { label: "`Fn`", values: ["Solo lo lee", "Muchas, incluso desde varios lugares a la vez"] },
          { label: "`FnMut`", values: ["Lo modifica", "Muchas, de a una por vez"] },
          { label: "`FnOnce`", values: ["Lo consume o lo entrega", "Una sola"] },
        ],
      },
      {
        type: "check",
        question: "Un closure hace `total += precio` sobre una variable `total` de afuera. ¿Qué trait implementa?",
        options: [
          "`Fn`, porque todos los closures son `Fn` por defecto.",
          "`FnMut`, porque modifica una variable capturada.",
          "`FnOnce`, porque solo puede sumar una vez a `total`.",
        ],
        answer: 1,
        explanation: "Modificar lo capturado exige acceso exclusivo, y eso es `FnMut`. Se puede llamar muchas veces, pero no desde dos lugares a la vez. Además, la variable del closure debe declararse con `let mut`.",
      },
      { type: "h2", text: "Recibir closures en tus funciones" },
      {
        type: "code",
        lang: "rust",
        code: `fn reintentar<F>(mut operacion: F, intentos: u32) -> Result<String, String>
where F: FnMut(u32) -> Result<String, String> {   // cualquier closure con esta forma
    let mut ultimo = Err("sin intentos".to_string());
    for n in 1..=intentos {
        ultimo = operacion(n);
        if ultimo.is_ok() { break; }
    }
    ultimo
}
fn main() {
    let proveedor = "precios.norte";
    let r = reintentar(|n| if n < 3 { Err(format!("{proveedor} no responde")) } else { Ok("1500".into()) }, 5);
    println!("{r:?}");                            // Ok("1500") en el tercer intento
}`,
      },
      {
        type: "p",
        text: "`reintentar` es genérica en `F`, y el bound `FnMut(u32) -> Result<String, String>` dice qué closures acepta: los que reciben un número de intento y devuelven un `Result`. El bloque `where` es otra forma de escribir bounds, más cómoda cuando son largos. Pide `FnMut`, la opción más flexible para quien llama, porque acepta tanto closures que solo leen como closures que modifican.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: pasar un closure a un hilo o a una tarea async sin `move`. El hilo puede vivir más que la función que lo creó, así que no puede llevar préstamos de sus variables locales. El compilador dice «closure may outlive the current function» y sugiere agregar `move`. Esa sugerencia casi siempre es la correcta.",
      },
      {
        type: "try",
        prompt: "Ordena una lista de pedidos `Vec<(String, u32)>` (cliente, total) de mayor a menor total usando un closure. Pista: `sort_by_key` recibe un closure que dice por qué ordenar, y `std::cmp::Reverse` invierte el orden.",
        answer: "`pedidos.sort_by_key(|p| std::cmp::Reverse(p.1));`. El closure recibe cada pedido y devuelve la clave de orden. También funciona `pedidos.sort_by(|a, b| b.1.cmp(&a.1));`, que compara dos pedidos a mano.",
      },
      {
        type: "check",
        question: "Una función recibe `f: impl FnOnce() -> String` y la llama dos veces. ¿Qué pasa?",
        options: [
          "Funciona, y la segunda vez devuelve un texto vacío porque lo capturado ya se usó.",
          "No compila: un `FnOnce` solo garantiza una llamada. Para más, pide `FnMut` o `Fn`.",
          "Compila, pero hace panic en la segunda llamada, cuando el closure ya fue consumido.",
        ],
        answer: 1,
        explanation: "El bound describe qué promete el closure. `FnOnce` solo promete una llamada, y el compilador lo hace cumplir. Pedir el trait más permisivo que necesitas da flexibilidad a quien llama sin romper esa garantía.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste que un préstamo no puede vivir más que su dueño. Hasta ahora el compilador lo calculó solo. En la próxima lección vas a ver los casos en que necesita tu ayuda: los lifetimes.",
      },
    ],
    keyTakeaways: [
      "Un closure es una función corta que puede capturar variables de su entorno.",
      "`Fn` lee lo capturado, `FnMut` lo modifica y `FnOnce` lo consume.",
      "`move` hace que el closure se quede con la propiedad: imprescindible en hilos y tareas async.",
      "Para recibir closures, usa un genérico con bound como `F: FnMut(u32) -> T`.",
    ],
  },
  {
    slug: "rust-lifetimes-cuanto-vive-un-prestamo",
    title: "Lifetimes: cuánto vive un préstamo",
    summary: "Qué es un lifetime, por qué a veces hay que anotarlo, cómo funcionan las reglas de elisión, structs con referencias y qué significa 'static.",
    skillId: "rust",
    level: "intermedio",
    minutes: 9,
    module: "Colecciones y abstracciones",
    objective: "leer y escribir anotaciones de lifetime en funciones y structs, y resolver el error «missing lifetime specifier».",
    blocks: [
      {
        type: "p",
        text: "Escribes una función que recibe dos textos y devuelve el más largo, por ejemplo para mostrar el título más descriptivo de un producto. Parece trivial, pero el compilador la rechaza con un error que asusta: «missing lifetime specifier». ¿Qué le falta a una función de tres líneas?",
      },
      {
        type: "term",
        term: "Lifetime",
        definition: "el tramo del programa durante el cual una referencia es válida. Empieza cuando tomas el préstamo y termina antes de que el dueño libere el valor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un libro de la biblioteca prestado con fecha de devolución. Si le prestas ese libro a un amigo, tu préstamo a él no puede durar más que el tuyo con la biblioteca. Un lifetime es esa fecha. La anotación no cambia cuándo vence nada: solo le dice al compilador qué préstamo depende de cuál, para que verifique las fechas.",
      },
      { type: "h2", text: "El problema y la anotación" },
      {
        type: "code",
        lang: "rust",
        code: `// No compila: error[E0106]: missing lifetime specifier
// fn mas_largo(a: &str, b: &str) -> &str { ... }
fn mas_largo<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}
fn main() {
    let titulo = String::from("Zapatillas urbanas de cuero");
    let elegido;
    {
        let corto = String::from("Zapatillas");
        elegido = mas_largo(&titulo, &corto);
        println!("{elegido}");      // bien: 'corto' sigue vivo aquí
    }
    // println!("{elegido}");      // error: 'corto' no vive lo suficiente
}`,
      },
      {
        type: "p",
        text: "El resultado es un préstamo de `a` o de `b`, y el compilador no sabe de cuál. Necesita saber cuánto tiempo puede usarlo quien llama. `<'a>` declara un nombre de lifetime y `&'a str` lo aplica: «el resultado vale mientras valgan **las dos** entradas». Por eso, fuera del bloque, el compilador rechaza usar `elegido`: `corto` ya se liberó y podría ser el elegido.",
      },
      {
        type: "check",
        question: "¿Qué hace la anotación `'a` en `mas_largo`?",
        options: [
          "Hace que los dos textos vivan más tiempo, hasta el final del programa, para que la función funcione.",
          "Describe la relación entre los préstamos: el resultado no puede vivir más que la entrada más corta.",
          "Copia los textos al llamar a la función para que el resultado sea independiente de las entradas.",
        ],
        answer: 1,
        explanation: "Las anotaciones no alargan ni acortan la vida de nada. Solo le cuentan al compilador cómo se relacionan las referencias, y él verifica que el código respete esa relación.",
      },
      { type: "h2", text: "Por qué casi nunca los escribes" },
      {
        type: "term",
        term: "Elisión de lifetimes",
        definition: "las reglas con las que el compilador completa los lifetimes por ti en los casos comunes, para que no tengas que escribirlos.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Cada parámetro que es referencia recibe su propio lifetime.",
          "Si hay una sola referencia de entrada, la salida toma su lifetime: `fn primera_palabra(s: &str) -> &str` compila sin anotar.",
          "En un método con `&self`, la salida toma el lifetime de `self`.",
        ],
      },
      {
        type: "p",
        text: "Solo cuando hay varias referencias de entrada y una de salida, fuera de un método, como en `mas_largo`, tienes que escribirlos. Con la práctica, vas a reconocer el patrón enseguida.",
      },
      { type: "h2", text: "Structs que guardan préstamos" },
      {
        type: "code",
        lang: "rust",
        code: `struct LineaLog<'a> {
    nivel: &'a str,                 // préstamos de la línea original: no copia texto
    mensaje: &'a str,
}
fn parsear(linea: &str) -> Option<LineaLog<'_>> {
    let (nivel, mensaje) = linea.split_once(": ")?;
    Some(LineaLog { nivel, mensaje })
}
fn main() {
    let log = String::from("ERROR: sin conexión con el banco");
    if let Some(l) = parsear(&log) {
        println!("[{}] {}", l.nivel, l.mensaje);
    }
}`,
      },
      {
        type: "p",
        text: "Un struct con referencias necesita un parámetro de lifetime: `LineaLog<'a>` no puede vivir más que el texto del que tomó prestados sus campos. `'_` significa «el lifetime que corresponda, deducido por el compilador». Es ideal para procesar miles de líneas de log sin copiar texto.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "**'static** significa «puede vivir todo el programa». Los literales como `\"hola\"` son `&'static str` porque están dentro del ejecutable. Como restricción, `T: 'static` no exige que el valor viva para siempre: exige que no contenga préstamos de vida corta. Un `String` o un `Vec<u32>` la cumplen.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el compilador sugiere agregar `'static` a una referencia o te tienta usar `Box::leak`, casi nunca es la solución: suele indicar que el struct debería ser dueño de sus datos. Usar `String` en lugar de `&str` en un struct que se guarda o se envía a otro hilo elimina el problema de raíz.",
      },
      {
        type: "try",
        prompt: "¿Por qué esta función no compila? `fn saludo() -> &str { let s = String::from(\"hola\"); &s }`. ¿Cómo la arreglas?",
        answer: "Devuelve un préstamo de `s`, que se libera al terminar la función: la referencia quedaría apuntando a memoria liberada. Ninguna anotación lo arregla. La solución es devolver el valor completo: `fn saludo() -> String { String::from(\"hola\") }`, y quien llama pasa a ser el dueño.",
      },
      {
        type: "check",
        question: "Un struct `Sesion<'a>` guarda un `&'a str` con el token del usuario. Quieres guardar sesiones en un caché global que vive todo el programa y las anotaciones se están volviendo un lío. ¿Qué haces?",
        options: [
          "Haces que `Sesion` sea dueña del token con un `String`, y desaparece el lifetime.",
          "Agregas `'static` a todas las referencias del struct hasta que el código compile.",
          "Usas `unsafe` para que el compilador no revise los préstamos de `Sesion`.",
        ],
        answer: 0,
        explanation: "Los structs con referencias son buenos para vistas de corta vida. Para datos que se guardan mucho tiempo, que el struct sea dueño de sus datos es más simple y correcto. Forzar `'static` no se puede con un token leído al ejecutar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cerraste el bloque de abstracciones. Ahora vas a ver qué hacer cuando un valor necesita varios dueños, y cómo Rust lleva sus reglas de seguridad a programas que hacen muchas cosas a la vez.",
      },
    ],
    keyTakeaways: [
      "Un lifetime es el tramo en que una referencia es válida; las anotaciones describen relaciones, no alargan nada.",
      "Las reglas de elisión cubren la mayoría de las funciones y métodos.",
      "Un struct con referencias necesita un parámetro de lifetime; si molesta, que sea dueño de sus datos.",
      "`T: 'static` significa «sin préstamos de vida corta», no «vive para siempre».",
    ],
  },
  // ───────────────────────── Concurrencia sin miedo ─────────────────────────
  {
    slug: "rust-smart-pointers-box-rc-y-refcell",
    title: "Smart pointers: Box, Rc y RefCell",
    summary: "Cuándo un valor necesita vivir en el heap, tener varios dueños o cambiar a través de una referencia compartida: Box, Rc, Weak, RefCell y Drop.",
    skillId: "rust",
    level: "avanzado",
    minutes: 9,
    module: "Concurrencia sin miedo",
    objective: "elegir entre `Box`, `Rc` y `RefCell` según el problema, y evitar las fugas de memoria por referencias circulares.",
    blocks: [
      {
        type: "p",
        text: "Las reglas de ownership cubren casi todo, pero hay casos incómodos. Un menú de categorías se contiene a sí mismo: una categoría tiene subcategorías, que tienen subcategorías. Un catálogo de imágenes es compartido por varios productos y nadie es «el» dueño. Para esos casos existen tipos especiales que actúan como referencias con superpoderes.",
      },
      {
        type: "term",
        term: "Smart pointer",
        definition: "un tipo que se usa como una referencia, pero además administra el valor al que apunta: por ejemplo, lo guarda en el heap o cuenta cuántos dueños tiene.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un control remoto compartido en una casa. `Box` es un control con un solo dueño. `Rc` es un control que lleva la cuenta de cuántas personas lo están usando: cuando la última lo suelta, se guarda. `RefCell` es una regla de la casa que se controla en el momento: si dos quieren cambiar de canal a la vez, alguien grita y se detiene todo.",
      },
      { type: "h2", text: "Box: un dueño, en el heap" },
      {
        type: "code",
        lang: "rust",
        code: `enum Categoria {
    Hoja(String),
    Grupo(String, Vec<Categoria>),          // un Vec ya guarda en el heap
}
enum Expr {
    Num(i64),
    Suma(Box<Expr>, Box<Expr>),             // sin Box, el tamaño sería infinito
}
fn eval(e: &Expr) -> i64 {
    match e {
        Expr::Num(n) => *n,
        Expr::Suma(a, b) => eval(a) + eval(b),
    }
}`,
      },
      {
        type: "p",
        text: "Rust necesita saber el tamaño de cada tipo al compilar. Una `Expr` que contiene otra `Expr` directamente tendría tamaño infinito. `Box<Expr>` guarda la expresión interna en el heap y ocupa lo mismo que una dirección de memoria. Ya conoces otro uso: `Box<dyn Trait>`, para guardar tipos distintos detrás del mismo trait.",
      },
      { type: "h2", text: "Rc y RefCell: varios dueños y cambios compartidos" },
      {
        type: "term",
        term: "Conteo de referencias",
        definition: "llevar la cuenta de cuántos dueños tiene un valor. `Rc::clone` suma uno, soltar un `Rc` resta uno, y en cero el valor se libera.",
      },
      {
        type: "code",
        lang: "rust",
        code: `use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let carrito = Rc::new(RefCell::new(vec!["remera"]));   // un carrito compartido
    let vista_web = Rc::clone(&carrito);                    // no copia: suma un dueño
    let vista_app = Rc::clone(&carrito);
    vista_app.borrow_mut().push("gorra");                   // préstamo de escritura
    println!("{:?}", vista_web.borrow());                   // ["remera", "gorra"]
    println!("dueños: {}", Rc::strong_count(&carrito));     // 3
}`,
      },
      {
        type: "term",
        term: "Mutabilidad interior",
        definition: "poder modificar un valor a través de una referencia compartida, con las reglas de préstamo verificadas al ejecutar en lugar de al compilar. Es lo que ofrece `RefCell`.",
      },
      {
        type: "p",
        text: "`Rc` solo permite leer, porque varios dueños modificando a la vez romperían la regla de oro. `RefCell` traslada esa regla al momento de ejecutar: `borrow()` presta para leer y `borrow_mut()` para escribir. Si pides `borrow_mut()` mientras otro préstamo sigue vivo, el programa hace panic en lugar de corromper los datos.",
      },
      {
        type: "check",
        question: "Tienes `let lectura = datos.borrow();` y, sin soltarla, llamas a `datos.borrow_mut()`. ¿Qué pasa?",
        options: [
          "El compilador lo rechaza, igual que si mezclaras dos préstamos normales `&` y `&mut` del mismo valor.",
          "Compila, pero al ejecutar hace panic con «already borrowed»: `RefCell` revisa en ese momento.",
          "Funciona y la lectura ve los cambios, porque `RefCell` está hecho para leer y escribir a la vez.",
        ],
        answer: 1,
        explanation: "Con `RefCell`, el compilador ya no puede revisar los préstamos: los revisa el programa al ejecutar. La regla es la misma, pero el error llega más tarde y como panic. Por eso conviene usarlo solo cuando de verdad hace falta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos `Rc` que se apuntan entre sí forman un **ciclo**: ninguno llega a cero y la memoria nunca se libera. Rust no lo impide. Rómpelo con `Weak`, una referencia que no cuenta como dueño, por ejemplo del hijo hacia el padre en un árbol de categorías. `Rc::downgrade` la crea y `upgrade()` devuelve un `Option`.",
      },
      {
        type: "compare",
        caption: "Qué smart pointer elegir",
        columns: ["Dueños", "¿Se puede modificar?"],
        rows: [
          { label: "`Box<T>`", values: ["Uno", "Sí, como cualquier valor propio"] },
          { label: "`Rc<T>`", values: ["Varios, en un solo hilo", "No"] },
          { label: "`Rc<RefCell<T>>`", values: ["Varios, en un solo hilo", "Sí, verificado al ejecutar"] },
          { label: "`Arc<Mutex<T>>`", values: ["Varios, entre hilos", "Sí (lo verás en la próxima lección)"] },
        ],
      },
      {
        type: "check",
        question: "En una app de escritorio, varias ventanas muestran la misma configuración y cualquiera puede cambiar el tema de claro a oscuro. Todo corre en un solo hilo. ¿Qué tipo encaja?",
        options: [
          "`Box<Config>`, porque guarda la configuración en el heap y todas las ventanas pueden verla.",
          "`Rc<RefCell<Config>>`: `Rc` da varios dueños y `RefCell` permite modificar desde cualquiera.",
          "`Rc<Config>`, porque ya permite varios dueños y cualquiera de ellos puede cambiar el tema.",
        ],
        answer: 1,
        explanation: "`Box` tiene un solo dueño y `Rc` solo permite leer. Para varios dueños que además modifican, en un solo hilo, la combinación es `Rc<RefCell<T>>`. Si hubiera varios hilos, sería `Arc<Mutex<T>>`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Todos estos tipos liberan lo que administran gracias al trait `Drop`, que se ejecuta cuando el valor sale de alcance. Ese mismo mecanismo cierra archivos y devuelve conexiones sin que escribas nada, y se conoce como RAII. Si tu diseño se llena de `Rc<RefCell<...>>`, detente: muchas veces un `Vec` con índices es más simple y más rápido.",
      },
      {
        type: "try",
        prompt: "Modelas una red social: cada usuario tiene una lista de amigos, y la amistad es mutua. Si usas `Rc` en las dos direcciones, ¿qué problema aparece y qué alternativa propondrías?",
        answer: "Cada par de amigos forma un ciclo de `Rc`, así que esos usuarios nunca se liberan. Una alternativa simple: guardar los usuarios en un `Vec` o un `HashMap` y que cada usuario tenga los identificadores (números) de sus amigos, no referencias. También podrías usar `Weak`, pero los índices suelen ser más claros.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "`Rc` y `RefCell` funcionan en un solo hilo. En la próxima lección vas a hacer varias cosas a la vez con hilos, y vas a ver cómo Rust evita en compilación los errores de concurrencia más temidos.",
      },
    ],
    keyTakeaways: [
      "`Box` guarda un valor en el heap con un dueño: tipos recursivos y `dyn Trait`.",
      "`Rc` permite varios dueños en un hilo contando referencias; `Weak` rompe los ciclos.",
      "`RefCell` permite modificar a través de un préstamo compartido y verifica la regla al ejecutar.",
      "`Drop` libera recursos automáticamente; si abundan los `Rc<RefCell<…>>`, revisa el diseño.",
    ],
  },
  {
    slug: "rust-hilos-canales-y-mutex",
    title: "Hilos, canales y Mutex: concurrencia sin miedo",
    summary: "Reparte trabajo en hilos con spawn y scope, comunícalos con canales, comparte estado con Arc y Mutex, y entiende cómo Send y Sync evitan data races.",
    skillId: "rust",
    level: "avanzado",
    minutes: 10,
    module: "Concurrencia sin miedo",
    objective: "repartir trabajo entre hilos, comunicarlos con canales o compartir estado con `Arc<Mutex<T>>`, y entender los errores de `Send` y `Sync`.",
    blocks: [
      {
        type: "p",
        text: "Tienes que generar 10.000 facturas en PDF y tu computadora tiene 8 núcleos. Si lo haces de a una, usas un solo núcleo y los demás miran. Repartir el trabajo entre varios hilos lo haría mucho más rápido. El problema: en casi todos los lenguajes, dos hilos que tocan el mismo dato a la vez producen errores rarísimos, que aparecen una vez cada mil ejecuciones.",
      },
      {
        type: "term",
        term: "Hilo",
        definition: "una línea de ejecución independiente dentro de tu programa. Varios hilos corren al mismo tiempo, cada uno en un núcleo si hay disponibles.",
      },
      {
        type: "term",
        term: "Data race",
        definition: "cuando dos hilos acceden al mismo dato a la vez y al menos uno lo modifica, sin coordinarse. El resultado es impredecible y difícil de reproducir.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cocina con varios cocineros. Pueden trabajar en paralelo si cada uno tiene su tabla (datos propios). Pueden pasarse platos por una ventanilla (canales). Y si comparten la única batidora, tienen que respetar un turno: quien la usa la tiene en la mano y los demás esperan (Mutex). Rust revisa estas reglas antes de abrir la cocina.",
      },
      { type: "h2", text: "Lanzar hilos" },
      {
        type: "code",
        lang: "rust",
        code: `use std::thread;

fn main() {
    let facturas = vec![101, 102, 103];
    let h = thread::spawn(move || facturas.len());     // move: el hilo se lleva 'facturas'
    println!("procesadas: {}", h.join().unwrap());       // join espera al hilo

    let mut montos = vec![100, 250, 75, 400];
    let (izq, der) = montos.split_at_mut(2);             // dos mitades que no se pisan
    thread::scope(|s| {
        s.spawn(|| izq.iter_mut().for_each(|m| *m += 10));
        s.spawn(|| der.iter_mut().for_each(|m| *m += 20));
    });                                                  // aquí ambos hilos ya terminaron
    println!("{montos:?}");                              // [110, 260, 95, 420]
}`,
      },
      {
        type: "p",
        text: "`thread::spawn` lanza un hilo que podría vivir más que la función que lo creó, así que exige `move`: el hilo se lleva sus datos. `join()` espera a que termine y devuelve su resultado. `thread::scope` garantiza que todos sus hilos terminan antes de salir del bloque, por eso sus hilos sí pueden tomar prestados datos locales, como las dos mitades de `montos`.",
      },
      {
        type: "check",
        question: "Dentro de `thread::scope`, dos hilos intentan modificar el mismo `Vec` completo con `&mut`. ¿Qué pasa?",
        options: [
          "Funciona, pero a veces da resultados incorrectos si los dos hilos escriben la misma posición.",
          "No compila: no puede haber dos préstamos `&mut` del mismo valor a la vez, ni en hilos distintos.",
          "Rust coordina los hilos automáticamente y hace que cada uno espere su turno para escribir.",
        ],
        answer: 1,
        explanation: "Es la misma regla de oro de siempre, aplicada a hilos: un solo escritor a la vez. Por eso el ejemplo divide la lista en dos mitades que no se solapan, con `split_at_mut`. Lo que en otros lenguajes es una data race, en Rust es un error de compilación.",
      },
      { type: "h2", text: "Canales y estado compartido" },
      {
        type: "code",
        lang: "rust",
        code: `use std::{sync::{mpsc, Arc, Mutex}, thread};
fn main() {
    let (tx, rx) = mpsc::channel();                  // tx envía, rx recibe
    let vendidos = Arc::new(Mutex::new(0u32));       // contador compartido
    for caja in 1..=3 {
        let (tx, vendidos) = (tx.clone(), Arc::clone(&vendidos));
        thread::spawn(move || {
            *vendidos.lock().unwrap() += 1;          // turno exclusivo para modificar
            tx.send(format!("caja {caja} cerró")).unwrap();
        });
    }
    drop(tx);                                        // suelta el emisor original
    for msg in rx { println!("{msg}"); }             // termina cuando no quedan emisores
    println!("ventas: {}", vendidos.lock().unwrap());
}`,
      },
      {
        type: "p",
        text: "Un canal `mpsc` (en inglés, «varios productores, un consumidor») permite que muchos hilos envíen mensajes a un receptor; enviar un valor mueve su propiedad. Para compartir un dato que cambia, se combina `Arc`, la versión de `Rc` segura entre hilos, con `Mutex`, que da acceso de a uno: `lock()` espera el turno y lo suelta al salir del bloque.",
      },
      {
        type: "term",
        term: "Send y Sync",
        definition: "dos traits que el compilador asigna solo. `Send`: el tipo puede pasarse a otro hilo. `Sync`: puede compartirse por referencia entre hilos. `Rc` y `RefCell` no los cumplen.",
      },
      {
        type: "p",
        text: "Si intentas mandar un `Rc` a otro hilo, el compilador lo rechaza con «`Rc<...>` cannot be sent between threads safely». No es un capricho: el contador de `Rc` no está preparado para que dos hilos lo cambien a la vez. La solución es usar `Arc`, y `Mutex` en lugar de `RefCell`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Rust evita las data races, pero **no los deadlocks**: dos hilos que esperan, cada uno, el lock que tiene el otro, y se quedan quietos para siempre. Toma los locks siempre en el mismo orden, mantenlos el menor tiempo posible y no hagas operaciones lentas, como leer archivos, mientras tienes uno tomado.",
      },
      {
        type: "try",
        prompt: "En el ejemplo, ¿qué pasaría si borras la línea `drop(tx);`?",
        answer: "El `for msg in rx` nunca terminaría. El receptor espera mientras exista algún emisor, y el `tx` original de `main` seguiría vivo aunque los hilos ya hubieran terminado. Por eso se suelta explícitamente antes de leer.",
      },
      {
        type: "check",
        question: "Necesitas sumar los precios de un millón de productos usando todos los núcleos. ¿Qué es lo más simple?",
        options: [
          "Crear un millón de hilos, uno por producto, y sumar los resultados al final del cálculo.",
          "Usar el crate rayon: cambiar `iter()` por `par_iter()` reparte el trabajo entre los núcleos.",
          "Un `Arc<Mutex<u64>>` donde cada hilo suma un producto, así el total queda siempre protegido.",
        ],
        answer: 1,
        explanation: "Un hilo por dato es carísimo, y un único `Mutex` haría que todos esperen su turno todo el tiempo. rayon divide la colección en partes, las suma en paralelo y combina los resultados. Es la herramienta habitual para paralelizar cálculos sobre datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los hilos son ideales para cálculos pesados. Pero un servidor que atiende diez mil conexiones pasa la mayor parte del tiempo esperando la red, no calculando. Para eso existe async, que verás con Tokio en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`thread::spawn` necesita `move`; `thread::scope` permite que los hilos tomen prestados datos locales.",
      "Los canales mueven valores entre hilos; `Arc<Mutex<T>>` comparte estado que cambia.",
      "`Send` y `Sync` convierten las data races en errores de compilación.",
      "Rust no evita deadlocks: locks cortos y siempre en el mismo orden.",
    ],
  },
  {
    slug: "rust-async-con-tokio",
    title: "Async con Tokio: miles de tareas que esperan",
    summary: "Cómo funcionan async y await en Rust, el runtime Tokio, join!, spawn, timeout y select!, y por qué nunca debes bloquear el runtime.",
    skillId: "rust",
    level: "avanzado",
    minutes: 10,
    module: "Concurrencia sin miedo",
    objective: "escribir código async con Tokio que hace varias esperas a la vez, con plazos máximos, sin bloquear el runtime.",
    blocks: [
      {
        type: "p",
        text: "Tu API consulta el precio de un producto a tres proveedores y cada uno tarda medio segundo en responder. De a uno, el cliente espera un segundo y medio. Con un hilo por consulta funciona, pero si atiendes miles de clientes a la vez, miles de hilos consumen memoria de sobra. Casi todo ese tiempo los hilos solo están esperando la red.",
      },
      {
        type: "term",
        term: "Future",
        definition: "un valor que representa un trabajo que terminará más adelante, como la respuesta de un proveedor. Una `async fn` devuelve un future; `.await` espera su resultado.",
      },
      {
        type: "term",
        term: "Runtime",
        definition: "el motor que ejecuta los futures: los avanza, los pausa mientras esperan y los retoma cuando hay novedades. Rust no trae uno incluido; el más usado es Tokio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mozo en un restaurante. No se queda parado junto a la cocina esperando cada plato: toma el pedido de una mesa, lo deja en cocina y atiende a otra. Cuando un plato está listo, vuelve a buscarlo. Un puñado de mozos atiende muchas mesas. Los hilos del runtime son los mozos y cada `.await` es el momento en que el mozo deja un pedido y va a otra mesa.",
      },
      { type: "h2", text: "async, await y varias esperas a la vez" },
      {
        type: "code",
        lang: "rust",
        code: `use std::time::Duration;
use tokio::time::{sleep, timeout};
async fn precio(proveedor: &str) -> u32 {
    sleep(Duration::from_millis(500)).await;     // simula la red: cede el hilo mientras espera
    proveedor.len() as u32 * 100
}
#[tokio::main]                                   // arranca el runtime y ejecuta main en él
async fn main() {
    let (a, b, c) = tokio::join!(precio("norte"), precio("sur"), precio("centro"));
    println!("{a} {b} {c}");                     // las tres esperas se solapan: ~0,5 s
    match timeout(Duration::from_millis(100), precio("lento")).await {
        Ok(p) => println!("a tiempo: {p}"),
        Err(_) => println!("el proveedor tardó demasiado"),
    }
}`,
      },
      {
        type: "p",
        text: "Para usarlo agregas `tokio = { version = \"1\", features = [\"full\"] }` a `Cargo.toml`; en producción conviene activar solo las features que uses. `tokio::join!` espera los tres futures a la vez, así que el total tarda lo que el más lento. `timeout` pone un plazo máximo: si se vence, devuelve `Err` y descarta la consulta.",
      },
      {
        type: "check",
        question: "Llamas a `precio(\"norte\");` sin `.await` y sin pasarlo a `join!`. ¿Qué pasa?",
        options: [
          "La consulta se hace en segundo plano en otro hilo y el resultado se descarta cuando termina.",
          "Nada: un future no trabaja hasta que alguien lo espera con `.await` o lo entrega al runtime.",
          "El programa espera medio segundo en esa línea, igual que si hubieras escrito `.await` al final.",
        ],
        answer: 1,
        explanation: "Los futures de Rust son perezosos, como los iteradores. Llamar a la función solo prepara el trabajo. Rust incluso muestra la advertencia «futures do nothing unless you `.await` or poll them».",
      },
      { type: "h2", text: "Tareas independientes y cancelación" },
      {
        type: "p",
        text: "`tokio::spawn(async move { ... })` lanza una tarea independiente, parecida a un hilo pero muchísimo más liviana: puedes tener cientos de miles. Devuelve un manejador que puedes esperar con `.await` para obtener su resultado. Como la tarea puede moverse entre hilos del runtime, su contenido tiene que ser `Send`, igual que con los hilos.",
      },
      {
        type: "code",
        lang: "rust",
        code: `use tokio::sync::mpsc;
use tokio::time::{sleep, Duration};

async fn trabajador(mut pedidos: mpsc::Receiver<String>) {
    loop {
        tokio::select! {                              // espera lo que llegue primero
            Some(p) = pedidos.recv() => println!("preparando {p}"),
            _ = sleep(Duration::from_secs(30)) => {
                println!("30 s sin pedidos: apagando");
                break;
            }
        }
    }
}`,
      },
      {
        type: "p",
        text: "`select!` espera varios futures y se queda con el primero que termina; los demás se **cancelan**. En Rust, cancelar un future es simplemente descartarlo. Es la base de los plazos máximos y de los apagados ordenados de un servidor.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error más común en async: **bloquear el runtime**. Las tareas solo ceden el hilo en un `.await`. Si una tarea llama a `std::thread::sleep`, lee un archivo con `std::fs` o hace un cálculo de varios segundos, congela a todas las demás tareas de ese hilo. Usa `tokio::time::sleep`, `tokio::fs`, y para trabajo pesado, `tokio::task::spawn_blocking`.",
      },
      {
        type: "compare",
        caption: "Hilos o async: cuál usar",
        columns: ["Hilos (std::thread, rayon)", "Async (Tokio)"],
        rows: [
          { label: "Ideal para", values: ["Cálculos pesados en todos los núcleos", "Muchas esperas: red, base de datos"] },
          { label: "Cuántos a la vez", values: ["Decenas o cientos", "Cientos de miles de tareas"] },
          { label: "Ejemplo", values: ["Generar 10.000 PDFs", "Una API con miles de conexiones"] },
        ],
      },
      {
        type: "try",
        prompt: "Dentro de una tarea async necesitas comprimir un archivo grande, algo que tarda varios segundos de CPU. ¿Cómo lo harías sin frenar a las demás tareas?",
        answer: "Con `tokio::task::spawn_blocking(move || comprimir(ruta)).await`. Ese trabajo corre en un grupo de hilos aparte, pensado para tareas que bloquean, y la tarea async solo espera el resultado con `.await`, cediendo su hilo mientras tanto.",
      },
      {
        type: "check",
        question: "Un servidor async responde lento a todos cuando un endpoint genera un reporte. En ese endpoint se lee un archivo con `std::fs::read_to_string`. ¿Cuál es la causa más probable?",
        options: [
          "Tokio es lento con archivos, así que conviene mover el reporte a otro servicio aparte.",
          "La lectura síncrona bloquea el hilo del runtime; hay que usar `tokio::fs` o `spawn_blocking`.",
          "Falta agregar más `.await` en otras partes del código para que las tareas se repartan.",
        ],
        answer: 1,
        explanation: "Una llamada bloqueante dentro de una tarea async no cede el hilo. Mientras espera el disco, ninguna otra tarea de ese hilo avanza. Las versiones async de la biblioteca, o `spawn_blocking`, lo resuelven.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes escribir Rust para casos reales. El último módulo es para llevarlo a producción con confianza: tests, rendimiento, despliegue y seguridad.",
      },
    ],
    keyTakeaways: [
      "Una `async fn` devuelve un future perezoso: no hace nada sin `.await` o un runtime.",
      "Tokio aporta el runtime: `#[tokio::main]`, `join!`, `spawn`, `timeout` y `select!`.",
      "Cancelar en Rust es descartar el future; `select!` y `timeout` lo usan.",
      "Nunca bloquees el runtime: usa APIs async o `spawn_blocking` para trabajo pesado.",
    ],
  },
  // ───────────────────────── En producción ─────────────────────────
  {
    slug: "rust-testing-unitarios-integracion-y-doc",
    title: "Tests en Rust: unitarios, de integración y de documentación",
    summary: "Escribe tests con #[test] y assert_eq!, prueba errores y panics, separa tests de integración en tests/ y convierte tu documentación en tests.",
    skillId: "rust",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests unitarios, de integración y de documentación con Cargo, incluidos los casos de error.",
    blocks: [
      {
        type: "p",
        text: "El compilador de Rust atrapa errores de memoria y de tipos, pero no sabe que el envío nacional cuesta 900 y no 90. Un día alguien cambia la fórmula, todo compila y los clientes pagan de menos durante una semana. Los tests son la red que atrapa esos errores de lógica, y en Rust vienen incluidos: no hay que instalar nada.",
      },
      {
        type: "term",
        term: "Test unitario",
        definition: "una función pequeña que prueba una sola pieza de tu código, como una función de cálculo, y verifica que el resultado sea el esperado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la lista de control de un piloto antes de despegar: «combustible, ok; frenos, ok». No reemplaza al piloto, pero garantiza que nada básico se pasó por alto, y se repite antes de cada vuelo. `cargo test` es esa lista: la corres antes de cada cambio que subes.",
      },
      { type: "h2", text: "Tus primeros tests" },
      {
        type: "code",
        lang: "rust",
        code: `pub fn costo_envio(peso_g: u32, zona: &str) -> Result<u32, String> {
    let base = match zona {
        "local" => 300,
        "nacional" => 900,
        otra => return Err(format!("zona desconocida: {otra}")),
    };
    Ok(base + peso_g / 1000 * 150)
}
#[cfg(test)]                     // este módulo solo se compila con cargo test
mod tests {
    use super::*;                // trae todo lo del módulo de arriba
    #[test] fn envio_local_liviano() { assert_eq!(costo_envio(500, "local"), Ok(300)); }
    #[test] fn zona_invalida() { assert!(costo_envio(100, "luna").unwrap_err().contains("luna")); }
}`,
      },
      {
        type: "p",
        text: "`#[test]` marca una función como test. `assert_eq!(a, b)` falla si los valores son distintos y muestra los dos; `assert!(condición)` falla si la condición es falsa. `#[cfg(test)]` hace que el módulo solo exista al correr tests, así no engorda tu programa. Como vive en el mismo archivo, puede probar también funciones privadas.",
      },
      {
        type: "check",
        question: "Corres `cargo test` y un test falla con «left: Ok(450), right: Ok(300)». ¿Qué te dice?",
        options: [
          "Que el test está mal escrito y hay que borrarlo, porque `assert_eq!` no compara valores `Ok`.",
          "Que la función devolvió `Ok(450)` y el test esperaba `Ok(300)`: hay un bug o cambió la regla.",
          "Que el compilador no pudo compilar el test y muestra los dos valores que intentó evaluar.",
        ],
        answer: 1,
        explanation: "`assert_eq!` muestra lo que obtuvo y lo que esperaba. El paso siguiente es decidir quién tiene razón: si la regla no cambió, el bug está en la función; si cambió, actualizas el test a propósito.",
      },
      { type: "h2", text: "Tres lugares para tests" },
      {
        type: "compare",
        caption: "Los tipos de tests que Cargo entiende",
        columns: ["Dónde viven", "Qué prueban"],
        rows: [
          { label: "Unitarios", values: ["En el mismo archivo, en `mod tests`", "Piezas internas, incluso privadas"] },
          { label: "De integración", values: ["En la carpeta `tests/`", "Solo la API pública, como un usuario externo"] },
          { label: "De documentación", values: ["En comentarios `///`", "Que los ejemplos de la documentación funcionen"] },
        ],
      },
      {
        type: "code",
        lang: "rust",
        code: `/// Calcula el costo de envío en centavos.
///
/// \`\`\`
/// assert_eq!(tienda::costo_envio(2500, "nacional"), Ok(1200));
/// \`\`\`
pub fn costo_envio(peso_g: u32, zona: &str) -> Result<u32, String> {
    // ... el mismo código de arriba
}`,
        caption: "El bloque de código del comentario se compila y se ejecuta con cargo test: la documentación nunca queda vieja.",
      },
      {
        type: "list",
        items: [
          "`cargo test envio` corre solo los tests cuyo nombre contiene «envio».",
          "`cargo test -- --nocapture` muestra lo que imprimen los tests con `println!`.",
          "Un test puede devolver `Result<(), String>` y usar `?` adentro.",
          "`#[should_panic]` marca un test que debe terminar en panic.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los tests corren en paralelo, en varios hilos. Si dos tests escriben el mismo archivo fijo o cambian la misma variable global, fallan al azar: hoy pasan, mañana no. Usa archivos temporales distintos por test y evita el estado global.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para código que habla con servicios externos, define un trait, como el `Notificador` que ya viste, y en los tests usa una implementación falsa que guarda los mensajes en un `Vec`. Y para encontrar casos borde que no imaginaste, el crate `proptest` genera cientos de entradas al azar y reduce cualquier fallo al caso mínimo.",
      },
      {
        type: "try",
        prompt: "Escribe un test para `costo_envio` que verifique que 12.000 gramos a zona nacional cuestan 900 + 12 × 150, usando `?` en lugar de `unwrap`.",
        answer: "`#[test] fn nacional_pesado() -> Result<(), String> { let costo = costo_envio(12_000, \"nacional\")?; assert_eq!(costo, 900 + 12 * 150); Ok(()) }`. Si la función devuelve `Err`, el `?` hace fallar el test mostrando el error.",
      },
      {
        type: "check",
        question: "Quieres comprobar que tu biblioteca funciona tal como la usará otro equipo, sin acceder a funciones privadas. ¿Dónde escribes ese test?",
        options: [
          "En el `mod tests` del mismo archivo, que es donde Rust busca los tests de la biblioteca.",
          "En un archivo dentro de la carpeta `tests/`, que solo ve la API pública del crate.",
          "En `main.rs`, llamando a las funciones a mano y revisando lo que imprimen.",
        ],
        answer: 1,
        explanation: "Los tests de integración se compilan como un crate aparte y solo pueden usar lo marcado con `pub`. Así compruebas la experiencia real de quien usa tu biblioteca.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests tienes confianza para cambiar el código. La próxima lección te muestra cómo hacerlo más rápido sin adivinar, y cómo llevar tu programa a un servidor.",
      },
    ],
    keyTakeaways: [
      "`#[test]`, `assert_eq!` y `assert!` alcanzan para empezar; `cargo test` corre todo.",
      "Unitarios en `mod tests`, de integración en `tests/` y de documentación en comentarios `///`.",
      "Prueba también los casos de error, no solo el camino feliz.",
      "Los tests corren en paralelo: nada de archivos fijos ni estado global compartido.",
    ],
  },
  {
    slug: "rust-rendimiento-y-despliegue",
    title: "Rendimiento y despliegue",
    summary: "Compila en release, mide con benchmarks y profilers antes de optimizar, aplica las mejoras que más rinden y despliega un binario liviano con logs útiles.",
    skillId: "rust",
    level: "avanzado",
    minutes: 10,
    module: "En producción",
    objective: "medir el rendimiento de un programa Rust, aplicar las optimizaciones más rentables y prepararlo para correr en un servidor.",
    blocks: [
      {
        type: "p",
        text: "Tu servicio de reportes tarda 4 segundos en responder y alguien propone reescribir media aplicación «para que sea más rápida». Antes de tocar nada, hay una pregunta que casi nadie hace: ¿dónde se van esos 4 segundos? Optimizar sin medir es como arreglar un auto cambiando piezas al azar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un médico: antes de recetar, pide análisis. El profiler es el análisis de tu programa: te dice qué función consume el tiempo. Muchas veces el culpable es algo pequeño, como leer un archivo línea por línea sin buffer, y no el algoritmo que todos sospechaban.",
      },
      { type: "h2", text: "Primero: compilar en release" },
      {
        type: "p",
        text: "`cargo build` compila en modo desarrollo: rápido de compilar, lento al ejecutar. `cargo build --release` activa las optimizaciones y el resultado puede ser muchas veces más rápido. Puedes ajustar ese modo en `Cargo.toml`:",
      },
      {
        type: "code",
        lang: "toml",
        code: `[profile.release]
lto = "thin"                  # optimiza entre crates: algo más lento de compilar
codegen-units = 1             # mejores optimizaciones a cambio de compilar más lento
debug = "line-tables-only"    # info mínima para perfilar y tener trazas útiles
overflow-checks = true        # opcional: panic ante desbordamientos también en release`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca saques conclusiones de rendimiento con un build de desarrollo: puede ser decenas de veces más lento que release, y lo que parece lento ahí puede no serlo en producción. Mide siempre con `--release`.",
      },
      { type: "h2", text: "Medir: benchmarks y profilers" },
      {
        type: "term",
        term: "Benchmark",
        definition: "una prueba que mide cuánto tarda un trozo de código, repitiéndolo muchas veces para obtener un número confiable.",
      },
      {
        type: "term",
        term: "Profiler",
        definition: "una herramienta que observa tu programa mientras corre y te muestra en qué funciones se va el tiempo.",
      },
      {
        type: "code",
        lang: "rust",
        code: `// benches/envio.rs (criterion como dev-dependency y harness = false en Cargo.toml)
use criterion::{criterion_group, criterion_main, Criterion};
use std::hint::black_box;

fn bench_envio(c: &mut Criterion) {
    c.bench_function("envio nacional", |b| {
        b.iter(|| tienda::costo_envio(black_box(12_000), black_box("nacional")))
    });
}
criterion_group!(benches, bench_envio);
criterion_main!(benches);`,
      },
      {
        type: "p",
        text: "El crate criterion ejecuta la función muchas veces, aplica estadística y te dice si un cambio mejoró o empeoró el tiempo. `black_box` evita que el compilador, muy astuto, descubra que el resultado es siempre igual y se salte el cálculo. Se corre con `cargo bench`. Para ver el programa completo, `cargo flamegraph` dibuja un gráfico donde las funciones más anchas son las que más tiempo consumen.",
      },
      {
        type: "check",
        question: "Tu benchmark dice que una función tarda 0 nanosegundos. ¿Qué es lo más probable?",
        options: [
          "Que Rust es tan rápido que la función no cuesta nada y el reloj no llega a medirla.",
          "Que el compilador eliminó el cálculo porque nadie usaba el resultado; usa `black_box`.",
          "Que el benchmark está en modo desarrollo, que no mide el tiempo de las funciones.",
        ],
        answer: 1,
        explanation: "El optimizador borra trabajo cuyo resultado nadie usa. `black_box` le impide hacer suposiciones, así medimos el cálculo real.",
      },
      { type: "h2", text: "Lo que más rinde optimizar" },
      {
        type: "list",
        items: [
          "Leer y escribir con buffer: `BufReader` y `BufWriter` leen y escriben en bloques, en lugar de ir al disco por cada línea.",
          "Evitar copias: recibir `&str` en lugar de `String` y quitar `clone()` innecesarios.",
          "Reservar memoria de una vez: `Vec::with_capacity(n)` y reutilizar buffers con `clear()`.",
          "Elegir bien la colección: buscar en un `Vec` de 100.000 elementos en lugar de un `HashMap` cuesta caro.",
          "Paralelizar con rayon, pero solo después de optimizar la versión de un hilo.",
        ],
      },
      { type: "h2", text: "Llevarlo a un servidor" },
      {
        type: "p",
        text: "Rust genera un ejecutable nativo que no necesita instalar nada en el servidor. Lo habitual es construirlo dentro de Docker en dos etapas: una imagen con el compilador para construir y otra mínima, sin compilador, para ejecutar. El resultado son imágenes muy livianas que arrancan en milisegundos. Ejecútalo siempre con un usuario sin privilegios de administrador.",
      },
      {
        type: "p",
        text: "Para saber qué pasa en producción, usa el crate `tracing`: escribe logs estructurados, por ejemplo en JSON, y agrupa los mensajes de cada petición. Con la variable de entorno `RUST_LOG=info` o `RUST_LOG=debug` cambias el nivel de detalle sin recompilar.",
      },
      {
        type: "try",
        prompt: "Tu programa procesa un CSV de 2 millones de líneas en 40 segundos. El profiler muestra que el 70 % del tiempo se va en una función que llama a `linea.to_string()` para cada línea antes de separarla por comas. ¿Qué probarías primero?",
        answer: "Evitar la copia: trabajar directamente con `&str` (`linea.split(',')`) en lugar de crear un `String` por línea. Además, confirmar que el archivo se lee con un `BufReader`. Y medir de nuevo después del cambio, con `--release`, para comprobar la mejora en lugar de suponerla.",
      },
      {
        type: "check",
        question: "Un compañero quiere reescribir el servicio con hilos «porque está lento», sin haber medido. ¿Cuál es el mejor primer paso?",
        options: [
          "Hacerlo: más hilos siempre es más rápido, sin importar dónde está el problema.",
          "Compilar en release y usar un profiler para ver dónde se va el tiempo, y después decidir.",
          "Cambiar todos los `Vec` por `HashMap`, que son más rápidos para buscar datos.",
        ],
        answer: 1,
        explanation: "Sin medir, es fácil invertir días en la parte equivocada. A veces el cuello de botella es una lectura sin buffer o una copia en un bucle, y se arregla en una línea.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu programa es rápido y está desplegado. Queda la última pieza para trabajar en un equipo real: qué hace `unsafe`, cómo proteger tus dependencias y qué errores de seguridad son propios de Rust.",
      },
    ],
    keyTakeaways: [
      "Mide siempre en `--release`; el modo desarrollo no sirve para comparar rendimiento.",
      "criterion con `black_box` mide funciones; un profiler o `cargo flamegraph` muestra dónde se va el tiempo.",
      "Lo que más rinde: I/O con buffer, menos copias, reservar memoria y la colección correcta.",
      "Despliega un binario en una imagen mínima, sin root, con logs de `tracing` ajustables por `RUST_LOG`.",
    ],
  },
  {
    slug: "rust-unsafe-ffi-y-seguridad-de-dependencias",
    title: "Unsafe, FFI y seguridad en producción",
    summary: "Qué permite unsafe y cómo encapsularlo, llamar a C con FFI, auditar dependencias con cargo audit y evitar los errores de seguridad típicos de Rust.",
    skillId: "rust",
    level: "avanzado",
    minutes: 10,
    module: "En producción",
    objective: "reconocer cuándo se justifica `unsafe`, revisar las dependencias de un proyecto y evitar los errores de seguridad más comunes en Rust.",
    blocks: [
      {
        type: "p",
        text: "Tu empresa tiene una biblioteca de C que calcula impuestos y nadie quiere reescribirla. Para usarla desde Rust, el compilador no puede verificar que ese código de C respete sus reglas. Al mismo tiempo, tu proyecto ya depende de 200 crates de otras personas. ¿Cómo sabes que alguno no tiene una vulnerabilidad conocida?",
      },
      {
        type: "term",
        term: "unsafe",
        definition: "una palabra clave que habilita unas pocas operaciones que el compilador no puede verificar, como usar direcciones de memoria crudas o llamar a código de C. Su corrección pasa a ser tu responsabilidad.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la zona de alto voltaje de una fábrica. Casi toda la planta es segura para cualquiera, y una pequeña sala con un cartel de advertencia solo la abre personal capacitado, con un procedimiento escrito. En Rust, el código `unsafe` es esa sala: chica, señalizada y revisada con cuidado, para que el resto del programa siga siendo seguro.",
      },
      { type: "h2", text: "Qué permite unsafe (y qué no)" },
      {
        type: "p",
        text: "`unsafe` **no apaga** el borrow checker ni la revisión de tipos. Solo habilita, entre otras cosas, leer a través de punteros crudos, llamar funciones marcadas como `unsafe` (todas las de C lo son) y modificar variables globales `static mut`. El patrón correcto es encerrarlo en una función pequeña con una interfaz segura, que verifique las condiciones antes de entrar.",
      },
      {
        type: "term",
        term: "FFI",
        definition: "Foreign Function Interface: el mecanismo para que Rust llame a funciones escritas en otro lenguaje, normalmente C, o sea llamado desde él.",
      },
      {
        type: "code",
        lang: "rust",
        code: `use std::ffi::{c_char, CString};

unsafe extern "C" {                                // edición 2024: el bloque se marca unsafe
    fn strlen(s: *const c_char) -> usize;          // función de la biblioteca de C
}
/// Interfaz segura: quien la llama no necesita unsafe.
pub fn largo_c(texto: &str) -> Result<usize, std::ffi::NulError> {
    let c = CString::new(texto)?;                  // texto al estilo C, con un 0 al final
    // SAFETY: c es un texto C válido, terminado en 0, que vive durante toda la llamada.
    Ok(unsafe { strlen(c.as_ptr()) })
}
fn main() {
    println!("{:?}", largo_c("factura"));          // Ok(7)
}`,
      },
      {
        type: "p",
        text: "C espera textos terminados en un byte 0, así que `CString::new` hace la conversión y falla si el texto ya tiene un 0 adentro. El bloque `unsafe` es mínimo y lleva un comentario `// SAFETY:` que explica por qué es correcto: es la convención del ecosistema, y clippy puede exigirla. Quien use `largo_c` no ve nada inseguro.",
      },
      {
        type: "check",
        question: "Un compañero envuelve una función entera en `unsafe` para que el borrow checker «deje de molestar». ¿Qué pasa?",
        options: [
          "El borrow checker deja de revisar esa función y el código compila aunque los préstamos choquen.",
          "Nada cambia en los préstamos: `unsafe` no apaga el borrow checker, solo habilita pocas cosas más.",
          "La función se vuelve más rápida, porque el compilador saca los chequeos de préstamos al ejecutar.",
        ],
        answer: 1,
        explanation: "Es uno de los mitos más comunes. Las reglas de préstamo siguen activas dentro de `unsafe`. Si el compilador se queja, la solución es reorganizar el ownership, no esconder el código.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si tu proyecto tiene `unsafe`, ejecuta sus tests con **Miri**: `rustup +nightly component add miri` y luego `cargo +nightly miri test`. Miri ejecuta el programa paso a paso y detecta usos inválidos de memoria que los tests normales no ven.",
      },
      { type: "h2", text: "Tus dependencias también son tu código" },
      {
        type: "code",
        lang: "bash",
        code: `cargo install cargo-audit cargo-deny
cargo audit          # compara Cargo.lock con la base de vulnerabilidades RustSec
cargo deny check     # licencias, crates prohibidos, duplicados y avisos de seguridad
cargo tree -d        # dependencias repetidas en versiones distintas`,
      },
      {
        type: "p",
        text: "Cada crate que agregas corre con los mismos permisos que tu programa, y algunos ejecutan código **en tu máquina al compilar**, mediante scripts `build.rs` y macros. Antes de agregar uno, revisa que esté mantenido y sea usado por otros. Sube `Cargo.lock` y corre `cargo audit` en la integración continua para enterarte de las vulnerabilidades nuevas.",
      },
      {
        type: "compare",
        caption: "Errores de seguridad comunes en proyectos Rust",
        columns: ["El riesgo", "Cómo evitarlo"],
        rows: [
          { label: "`unwrap()` o `v[i]` con datos de usuarios", values: ["Un dato malicioso provoca panic y tira el servicio", "Valida y usa `get`, `?` o `unwrap_or`"] },
          { label: "Desbordamiento en cuentas de dinero", values: ["En release da la vuelta en silencio", "`checked_*` o `overflow-checks = true`"] },
          { label: "`Vec::with_capacity(n)` con `n` de la red", values: ["Agota la memoria del servidor", "Pon límites antes de reservar"] },
          { label: "`#[derive(Debug)]` en tipos con contraseñas", values: ["El secreto termina en los logs", "Un `Debug` propio que lo oculte, o el crate `secrecy`"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu API recibe en la cabecera de una petición la cantidad de elementos que vienen después, y el código hace `Vec::with_capacity(cantidad)`. ¿Qué podría hacer un atacante y cómo lo evitas?",
        answer: "Enviar una cantidad enorme, como cuatro mil millones, para que el servidor intente reservar muchísima memoria y se caiga o se vuelva lento para todos. Se evita poniendo un máximo razonable antes de reservar (por ejemplo, rechazar valores por encima de 10.000) o reservando a medida que llegan los datos reales.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Como está escrito en Rust, nuestro servicio es seguro y no necesitamos revisar dependencias». ¿Qué le respondes?",
        options: [
          "Tiene razón: Rust garantiza que no hay vulnerabilidades en el código que compila, incluidas las dependencias.",
          "Rust evita errores de memoria en el código seguro, no los de lógica, `unsafe` malo ni crates comprometidos.",
          "Solo hay que revisar las dependencias escritas en C, porque los crates en Rust no pueden tener fallas.",
        ],
        answer: 1,
        explanation: "La seguridad de memoria elimina una clase enorme de vulnerabilidades, no todas. Un crate puede tener un bug de lógica, un bloque `unsafe` incorrecto o haber sido comprometido. `cargo audit` y una revisión de dependencias siguen siendo necesarios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes escribir, testear, optimizar, desplegar y proteger programas en Rust. Para seguir, practica con los ejercicios, lee código de crates populares y suma la ruta de Docker o la de diseño de sistemas para llevar tus servicios a escala.",
      },
    ],
    keyTakeaways: [
      "`unsafe` habilita unas pocas operaciones extra; no apaga el borrow checker.",
      "Encierra `unsafe` en funciones pequeñas con interfaz segura, comentarios `// SAFETY:` y tests con Miri.",
      "Audita dependencias con `cargo audit` y `cargo deny` en la integración continua.",
      "Cuida los panics con datos de usuarios, el desbordamiento, las reservas sin límite y los secretos en logs.",
    ],
  },
];

export default lessons;
