import type { Lesson } from "../../types";

/** Rust: Primeros pasos, Ownership y Modelar datos (lecciones 1–8). Ver docs/curriculum/rust.md */
const lessons: Lesson[] = [
  // ───────────────────────── Primeros pasos ─────────────────────────
  {
    slug: "rust-que-es-y-tu-primer-programa",
    title: "Qué es Rust y tu primer programa",
    summary: "Qué problema resuelve Rust, cómo instalarlo con rustup, crear un proyecto con Cargo y leer un error del compilador sin asustarte.",
    skillId: "rust",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "instalar Rust, crear y ejecutar un proyecto con Cargo y leer un mensaje de error del compilador.",
    blocks: [
      {
        type: "p",
        text: "Imagina el servicio que procesa los pagos de una billetera virtual. Tiene que ser muy rápido, usar poca memoria y no fallar nunca. Durante décadas, ese tipo de programas se escribió en C o C++: rapidísimos, pero con una trampa. Un pequeño descuido con la memoria y el programa se cae, o peor, abre una puerta a un atacante.",
      },
      {
        type: "p",
        text: "Rust nació para quitar esa trampa. Es tan rápido como C, pero revisa tu programa **antes** de ejecutarlo y se niega a compilarlo si encuentra un uso peligroso de la memoria. Por eso lo usan empresas para navegadores, sistemas operativos, servidores y herramientas de línea de comandos.",
      },
      {
        type: "term",
        term: "Compilador",
        definition: "el programa que traduce tu código a un ejecutable que la computadora entiende. En Rust se llama `rustc` y, además de traducir, revisa que tu código sea seguro.",
      },
      {
        type: "term",
        term: "Seguridad de memoria",
        definition: "la garantía de que tu programa nunca lee ni escribe en un lugar de la memoria que ya no le pertenece, que es la causa de muchísimos cuelgues y fallas de seguridad.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un inspector de obra que revisa los planos antes de que empiece la construcción. Al principio parece exigente y lento, porque te devuelve los planos con correcciones. Pero el edificio que se construye no se derrumba. El compilador de Rust es ese inspector: cuesta más pasar la revisión, y a cambio fallan muchas menos cosas en producción.",
      },
      { type: "h2", text: "Instalar Rust y crear tu primer proyecto" },
      {
        type: "p",
        text: "Rust se instala con **rustup**, una herramienta que descarga el compilador y lo mantiene actualizado. En Linux y macOS se instala con el comando de abajo; en Windows, con el instalador de la página rustup.rs. Rust publica una versión nueva cada seis semanas, y `rustup update` te deja en la última.",
      },
      {
        type: "term",
        term: "Cargo",
        definition: "la herramienta que viene con Rust para crear proyectos, compilarlos, ejecutarlos, correr sus tests y descargar bibliotecas de otras personas. La vas a usar todos los días.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Linux y macOS (en Windows: instalador de rustup.rs)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

rustc --version     # comprueba que quedó instalado
cargo new saludo    # crea la carpeta saludo/ con un proyecto
cd saludo
cargo run           # compila y ejecuta`,
      },
      {
        type: "p",
        text: "`cargo new` crea una carpeta con un archivo `Cargo.toml`, que describe el proyecto, y un archivo `src/main.rs` con el código. Ábrelo y reemplaza su contenido por este:",
      },
      {
        type: "code",
        lang: "rust",
        code: `fn main() {
    let nombre = "Lucía";
    println!("Hola, {nombre}!");
    println!("2 + 3 = {}", 2 + 3);
}`,
        caption: "src/main.rs: el punto de partida de todo programa en Rust.",
      },
      {
        type: "p",
        text: "Línea por línea: `fn main()` define la función principal, la que se ejecuta al arrancar. `let nombre = ...` guarda un texto en una variable. `println!` muestra una línea en pantalla; el signo `!` indica que es una **macro**, una especie de función especial. Las llaves `{nombre}` se reemplazan por el valor de la variable, y `{}` vacías por el siguiente valor que pases.",
      },
      {
        type: "check",
        question: "Ejecutas `cargo run` dos veces seguidas sin cambiar nada. La segunda vez es casi instantánea. ¿Por qué?",
        options: [
          "Porque la segunda vez Rust ejecuta el código fuente directamente, sin compilarlo de nuevo.",
          "Porque Cargo ve que el código no cambió y reutiliza el ejecutable que ya había compilado.",
          "Porque Rust guarda el resultado del programa y lo muestra de nuevo sin volver a ejecutarlo.",
        ],
        answer: 1,
        explanation: "Rust siempre ejecuta un programa compilado. Cargo solo vuelve a compilar lo que cambió; si nada cambió, reutiliza el ejecutable de la carpeta `target/`. El programa sí se ejecuta de nuevo.",
      },
      { type: "h2", text: "Leer un error del compilador" },
      {
        type: "p",
        text: "Vas a ver muchos errores al empezar, y está bien: son el inspector haciendo su trabajo. Lo bueno es que los mensajes de Rust son de los más claros que existen. Si escribes mal el nombre de la variable, por ejemplo `{nombr}`, verás algo así:",
      },
      {
        type: "code",
        lang: "text",
        code: `error[E0425]: cannot find value \`nombr\` in this scope
 --> src/main.rs:3:22
  |
3 |     println!("Hola, {nombr}!");
  |                      ^^^^^
help: a local variable with a similar name exists
  |
3 |     println!("Hola, {nombre}!");`,
      },
      {
        type: "list",
        items: [
          "La primera línea dice qué pasó: no encuentra un valor llamado `nombr`.",
          "La flecha `-->` indica el archivo, la línea 3 y la columna 22.",
          "Los `^^^^^` subrayan el lugar exacto del problema.",
          "La línea `help` propone el arreglo: usar `nombre`.",
        ],
      },
      {
        type: "try",
        prompt: "En tu proyecto, borra las comillas de cierre de \"Lucía\" y ejecuta `cargo run`. Lee el error de arriba abajo: ¿en qué línea dice que está el problema y qué sugiere?",
        answer: "El compilador avisa que hay un texto sin terminar (unterminated double quote string) y señala la línea donde empieza. Lo importante es el hábito: leer el mensaje completo, ir a la línea indicada y mirar la sugerencia antes de cambiar nada al azar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: leer solo la primera palabra del error y empezar a cambiar cosas al azar. Lee el mensaje entero, incluida la ayuda. Si quieres una explicación larga de un código como `E0425`, ejecuta `rustc --explain E0425`.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Rust es lento para programar porque el compilador rechaza mucho código». ¿Cuál es la mejor respuesta?",
        options: [
          "Es cierto, y por eso Rust solo se usa en proyectos chicos donde hay tiempo de pelear con el compilador.",
          "El compilador rechaza código que en otros lenguajes fallaría al ejecutarse: cuesta al principio y ahorra errores.",
          "El compilador rechaza código al azar para que el programa sea más rápido, y por eso hay que reintentar.",
        ],
        answer: 1,
        explanation: "Las quejas del compilador no son arbitrarias: señalan errores reales que otros lenguajes dejan pasar. Ese esfuerzo inicial se paga con menos cuelgues y fallas de seguridad cuando el programa ya está en uso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes Rust instalado y un programa corriendo. En la próxima lección vas a guardar datos en variables, conocer los tipos de números de Rust y ver por qué una variable no puede cambiar a menos que tú lo pidas.",
      },
    ],
    keyTakeaways: [
      "Rust combina la velocidad de C con seguridad de memoria verificada antes de ejecutar.",
      "rustup instala y actualiza Rust; Cargo crea, compila y ejecuta tus proyectos.",
      "`cargo run` compila y ejecuta; el código vive en `src/main.rs`.",
      "Los errores del compilador indican qué pasó, dónde y cómo arreglarlo: léelos completos.",
    ],
  },
  {
    slug: "rust-variables-tipos-y-mutabilidad",
    title: "Variables, tipos y mutabilidad",
    summary: "Guarda datos en variables, elige el tipo de número correcto, pide permiso para cambiar valores con mut y evita los desbordamientos.",
    skillId: "rust",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "declarar variables con el tipo adecuado, decidir cuándo usar `mut` y evitar que un cálculo se desborde.",
    blocks: [
      {
        type: "p",
        text: "Estás programando el inventario de una tienda de ropa. Tienes un precio, una cantidad en stock y un porcentaje de descuento. Necesitas guardar esos datos y hacer cuentas con ellos. Además, quieres que nadie cambie el precio por accidente en medio del programa, pero el stock sí tiene que poder bajar con cada venta.",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un nombre que le das a un valor para usarlo después, como `precio` o `stock`. En Rust se crea con `let`.",
      },
      {
        type: "term",
        term: "Inmutable",
        definition: "que no puede cambiar después de creado. En Rust las variables son inmutables por defecto; para poder cambiarlas escribes `mut`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una etiqueta impresa frente a una pizarra. Por defecto, Rust te da etiquetas impresas: una vez pegadas, no se borran. Si necesitas algo que cambie, pides una pizarra con `mut`. Así, cuando alguien lee tu código, sabe al instante qué valores pueden moverse y cuáles no.",
      },
      { type: "h2", text: "let, mut y los tipos básicos" },
      {
        type: "code",
        lang: "rust",
        code: `fn main() {
    let precio = 1500;             // inmutable: el tipo i32 se deduce solo
    let mut stock: u32 = 10;       // mut: este valor puede cambiar
    stock -= 3;                    // se vendieron 3
    let descuento = 0.15;          // con decimales: f64
    let en_oferta = true;          // bool: verdadero o falso
    let total = precio as f64 * (1.0 - descuento);
    let precio = "agotado";        // sombreado: una variable nueva, mismo nombre
    println!("{stock} en stock, total {total:.2}, {en_oferta}, {precio}");
}`,
      },
      {
        type: "p",
        text: "Rust deduce el tipo de casi todo. Cuando quieres uno concreto, lo escribes tras dos puntos, como en `stock: u32`. Los números enteros vienen en varios tamaños: `i32` o `i64` admiten negativos (la `i` es de integer, entero), y `u32` o `u64` solo positivos (la `u` es de unsigned, sin signo). Los números con decimales son `f64`.",
      },
      {
        type: "p",
        text: "Rust no mezcla tipos solo. Para multiplicar el precio entero por un `f64`, lo conviertes con `as f64`. Y la última línea antes de `println!` muestra el **sombreado**: un nuevo `let` con el mismo nombre crea otra variable que tapa a la anterior. Es útil para transformar un dato, por ejemplo de texto a número, sin inventar otro nombre.",
      },
      {
        type: "check",
        question: "Escribes `let stock = 10;` y más abajo `stock = 7;`. El compilador da un error. ¿Qué arreglo es el correcto si el stock realmente tiene que cambiar?",
        options: [
          "Escribir `let mut stock = 10;` en la declaración.",
          "Cambiar el tipo a `u64`, que sí se puede modificar.",
          "Poner `stock = 7;` dentro de llaves.",
        ],
        answer: 0,
        explanation: "Las variables son inmutables por defecto, sin importar su tipo. Si el valor tiene que cambiar, lo declaras con `mut`. El tipo y las llaves no tienen nada que ver con ese permiso.",
      },
      { type: "h2", text: "Cuando un número no cabe: el desbordamiento" },
      {
        type: "p",
        text: "Cada tipo de número tiene un máximo. Un `u8` llega hasta 255; un `i64`, a unos nueve trillones. ¿Qué pasa si sumas y te pasas? Eso se llama desbordamiento, y es la fuente de bugs famosos en sistemas de dinero y de reservas.",
      },
      {
        type: "term",
        term: "Desbordamiento (overflow)",
        definition: "lo que ocurre cuando el resultado de una cuenta no cabe en el tipo del número, por ejemplo sumar 10 a un `u8` que vale 250.",
      },
      {
        type: "p",
        text: "En modo de desarrollo, Rust detiene el programa con un error si una cuenta se desborda. Pero al compilar para producción con `--release`, ese control se apaga para ganar velocidad, y el número «da la vuelta» en silencio. Por eso, cuando una cuenta puede pasarse, se usan métodos que dicen explícitamente qué hacer:",
      },
      {
        type: "code",
        lang: "rust",
        code: `fn main() {
    let saldo: u8 = 250;
    println!("{:?}", saldo.checked_add(10));   // None: avisa que no cabe
    println!("{}", saldo.saturating_add(10));  // 255: se queda en el máximo
    println!("{}", saldo.wrapping_add(10));    // 4: da la vuelta, a propósito

    let grande = i64::MAX as i128 + 1;         // i128 tiene lugar de sobra
    println!("{grande}");
}`,
      },
      {
        type: "compare",
        caption: "Tres formas de sumar cuando el resultado puede no caber",
        columns: ["Qué devuelve", "Cuándo usarlo"],
        rows: [
          { label: "`checked_add`", values: ["`Some(resultado)` o `None` si no cabe", "Dinero, cantidades: quieres enterarte del problema"] },
          { label: "`saturating_add`", values: ["El máximo del tipo si se pasa", "Contadores o barras de progreso"] },
          { label: "`wrapping_add`", values: ["El valor que «dio la vuelta»", "Casos especiales, como cálculos de hash"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: sumar muchos `i64` en una variable `i64` y confiar en que «nunca va a pasar». En producción el total puede dar la vuelta y quedar negativo sin ningún aviso. Si sumas valores grandes, acumula en un `i128` o usa `checked_add`.",
      },
      {
        type: "check",
        question: "Tu app suma los montos de miles de transferencias en un `i64`. En pruebas funciona, pero en producción aparece un total negativo. ¿Qué pasó y cómo lo arreglas?",
        options: [
          "Un monto venía negativo y lo restó; hay que usar `u64` para que los montos no tengan signo.",
          "La suma se desbordó y en `--release` da la vuelta en silencio: usa `i128` o `checked_add`.",
          "Rust redondea los números grandes en `i64`; hay que usar `f64`, que tiene más rango para sumar.",
        ],
        answer: 1,
        explanation: "En modo release el desbordamiento no detiene el programa: el valor da la vuelta. Un tipo más grande o `checked_add` lo evitan. `f64` no sirve para dinero, porque pierde precisión con decimales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar datos y hacer cuentas seguras. En la próxima lección vas a agrupar instrucciones en funciones y a tomar decisiones con `if` y bucles.",
      },
    ],
    keyTakeaways: [
      "Las variables se crean con `let` y son inmutables por defecto; `mut` permite cambiarlas.",
      "`i32`/`i64` admiten negativos, `u32`/`u64` solo positivos y `f64` lleva decimales.",
      "Rust no mezcla tipos solo: conviertes con `as`.",
      "En `--release` el desbordamiento da la vuelta en silencio: usa `checked_*`, `saturating_*` o un tipo más grande.",
    ],
  },
  {
    slug: "rust-funciones-y-control-de-flujo",
    title: "Funciones, decisiones y bucles",
    summary: "Escribe funciones con parámetros y tipos de retorno, toma decisiones con if y repite trabajo con for, while y loop.",
    skillId: "rust",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "escribir funciones que reciben datos y devuelven un resultado, y controlar el programa con `if`, `for`, `while` y `loop`.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda online cobra el envío según el peso del paquete y si es exprés o no. Ese cálculo aparece en el carrito, en la factura y en el resumen del pedido. Si copias la misma cuenta en tres lugares, el día que cambie la tarifa vas a olvidarte de uno. Necesitas escribirla una sola vez y usarla donde haga falta.",
      },
      {
        type: "term",
        term: "Función",
        definition: "un bloque de código con nombre que recibe datos (parámetros), hace un trabajo y puede devolver un resultado. Se define con `fn`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una función es como una receta de cocina con ingredientes indicados: «para 2 personas, 300 gramos de harina». En Rust, la receta dice exactamente qué tipo de ingrediente acepta y qué plato entrega. Si le pasas otra cosa, el compilador te avisa antes de cocinar.",
      },
      { type: "h2", text: "Funciones con tipos claros" },
      {
        type: "code",
        lang: "rust",
        code: `fn costo_envio(peso_kg: u32, expres: bool) -> u32 {
    let base = if expres { 900 } else { 500 };  // if devuelve un valor
    base + peso_kg * 100                        // sin ; al final: es el resultado
}

fn main() {
    for peso in 1..=3 {                          // recorre 1, 2 y 3
        println!("{peso} kg: {}", costo_envio(peso, false));
    }
    println!("exprés: {}", costo_envio(2, true));
}`,
      },
      {
        type: "p",
        text: "En la firma `fn costo_envio(peso_kg: u32, expres: bool) -> u32`, cada parámetro lleva su tipo y la flecha `->` indica qué devuelve. En Rust esos tipos son obligatorios: así cualquiera entiende la función sin leer su interior.",
      },
      {
        type: "term",
        term: "Expresión",
        definition: "un trozo de código que produce un valor, como `2 + 3` o `if expres { 900 } else { 500 }`. Si le pones `;` al final, se convierte en una instrucción que no devuelve nada.",
      },
      {
        type: "p",
        text: "La última línea de la función, `base + peso_kg * 100`, no lleva punto y coma. Eso la convierte en el valor que se devuelve. También existe `return`, pero se usa sobre todo para salir antes de tiempo. Del mismo modo, `if` es una expresión: puedes guardar su resultado en una variable, como hace `let base`.",
      },
      {
        type: "check",
        question: "Agregas un `;` al final de `base + peso_kg * 100`. El compilador dice «expected `u32`, found `()`». ¿Qué significa?",
        options: [
          "Que la cuenta da un número demasiado grande para un `u32` y el compilador lo convierte en `()`.",
          "Que con el `;` la última línea ya no devuelve el valor: la función devuelve `()` y prometía un `u32`.",
          "Que falta escribir el tipo de la variable `base`, y sin él Rust la trata como el tipo vacío `()`.",
        ],
        answer: 1,
        explanation: "`()` es el «valor vacío» de Rust. Con el punto y coma, la cuenta se calcula y se descarta. El compilador incluso sugiere: «remove this semicolon to return this value».",
      },
      { type: "h2", text: "Repetir trabajo: for, while y loop" },
      {
        type: "list",
        items: [
          "`for x in 1..=3` recorre un rango o una colección. Es el bucle más común y el más seguro.",
          "`while condicion { ... }` repite mientras la condición sea verdadera.",
          "`loop { ... }` repite para siempre hasta que encuentra un `break`. Puede devolver un valor con `break valor`.",
          "`1..5` va de 1 a 4; `1..=5` incluye el 5.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        code: `fn main() {
    let mut intentos = 0;
    let codigo = loop {
        intentos += 1;
        if intentos == 3 {
            break 4821;           // sale del loop y devuelve el valor
        }
    };
    println!("código {codigo} tras {intentos} intentos");
}`,
      },
      {
        type: "try",
        prompt: "Escribe una función `fn es_par(n: u32) -> bool` y úsala en un `for` para imprimir solo los números pares del 1 al 10. Pista: el operador `%` da el resto de una división.",
        answer: "Una solución: `fn es_par(n: u32) -> bool { n % 2 == 0 }` y en `main`: `for n in 1..=10 { if es_par(n) { println!(\"{n}\"); } }`. Fíjate en que `es_par` no necesita `return`: su única línea, sin punto y coma, es el resultado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En Rust la condición de un `if` tiene que ser un `bool`. Escribir `if stock { ... }` con un número da error; escribe `if stock > 0 { ... }`. Esto evita confusiones comunes de otros lenguajes, donde el 0 cuenta como «falso».",
      },
      {
        type: "check",
        question: "Necesitas pedirle al usuario una contraseña hasta que la escriba bien, sin saber cuántas veces va a fallar. ¿Qué bucle encaja mejor?",
        options: [
          "`for i in 1..=3`, porque siempre hay tres intentos y después se bloquea la cuenta.",
          "`loop` (o `while`), que repite hasta que se cumpla la condición y sales con `break`.",
          "Ninguno: hay que copiar el código de la pregunta varias veces, una por cada intento.",
        ],
        answer: 1,
        explanation: "Cuando no sabes cuántas vueltas habrá, `loop` con `break` o `while` son la opción natural. `for` brilla cuando recorres un rango o una colección conocida.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con variables, funciones y bucles ya puedes escribir programas pequeños. Ahora llega la idea que hace único a Rust: quién es el dueño de cada dato y qué pasa cuando lo pasas a una función.",
      },
    ],
    keyTakeaways: [
      "Las funciones declaran el tipo de cada parámetro y de lo que devuelven.",
      "La última expresión sin `;` es el valor que devuelve la función.",
      "`if` es una expresión y su condición tiene que ser un `bool`.",
      "`for` recorre rangos y colecciones; `while` y `loop` repiten hasta una condición.",
    ],
  },
  // ───────────────────────── El corazón de Rust: ownership ─────────────────────────
  {
    slug: "rust-ownership-y-movimientos",
    title: "Ownership: cada dato tiene un dueño",
    summary: "La idea central de Rust: cada valor tiene un único dueño, pasarlo lo mueve y se libera solo al terminar. Copy, Clone y por qué existen.",
    skillId: "rust",
    level: "principiante",
    minutes: 9,
    module: "El corazón de Rust: ownership",
    objective: "predecir cuándo un valor se mueve, cuándo se copia y cuándo se libera, y leer el error «borrow of moved value».",
    blocks: [
      {
        type: "p",
        text: "Todo programa pide memoria para guardar datos, como la lista de productos de un carrito, y en algún momento tiene que devolverla. En C la devuelves a mano: si te olvidas, la memoria se acaba; si la devuelves dos veces, el programa se rompe. En Python o Java, un «recolector de basura» la limpia por ti, pero gasta tiempo y memoria extra mientras trabaja.",
      },
      {
        type: "p",
        text: "Rust eligió un tercer camino: reglas que el compilador verifica, de modo que la memoria se libera sola, en el momento justo, sin recolector. Esas reglas se llaman **ownership** (propiedad) y son la idea más importante de esta ruta.",
      },
      {
        type: "term",
        term: "Heap",
        definition: "la zona de memoria donde se guardan los datos que pueden crecer o cuyo tamaño no se conoce de antemano, como un texto que escribe el usuario. Hay que pedirla y devolverla.",
      },
      {
        type: "term",
        term: "Dueño (owner)",
        definition: "la variable responsable de un valor. Cuando el dueño deja de existir, Rust libera el valor automáticamente.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la única llave de un casillero. Quien tiene la llave es el dueño. Si se la das a otra persona, tú ya no puedes abrir el casillero: la llave se **movió**. Y cuando el último dueño se va del edificio, el casillero se vacía y queda libre para otro. Nadie puede vaciarlo dos veces ni quedarse con una llave que ya no abre nada.",
      },
      { type: "h2", text: "Las tres reglas" },
      {
        type: "list",
        ordered: true,
        items: [
          "Cada valor tiene un único dueño.",
          "Asignar el valor a otra variable o pasarlo a una función **mueve** la propiedad al nuevo dueño.",
          "Cuando el dueño sale de su bloque `{ }`, el valor se libera.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        code: `fn procesar(pedido: String) {
    println!("procesando {pedido}");
} // aquí 'pedido' sale de alcance y su memoria se libera

fn main() {
    let a = String::from("pedido-42");   // a es el dueño del texto
    let b = a;                           // el dueño ahora es b
    // println!("{a}");                  // error: borrow of moved value: \`a\`
    procesar(b);                         // b se mueve a la función
    // println!("{b}");                  // error: b ya no es dueño de nada
}`,
      },
      {
        type: "p",
        text: "`String::from` crea un texto en el heap. Al escribir `let b = a`, Rust no duplica el texto: le pasa la propiedad a `b`, y `a` queda inutilizable. Si intentas usar `a`, el compilador te frena con el error «borrow of moved value». Lo mismo ocurre al pasar `b` a `procesar`: la función se queda con el texto y lo libera al terminar.",
      },
      {
        type: "check",
        question: "Llamas a `procesar(nombre)` y en la línea siguiente haces `println!(\"{nombre}\")`, donde `nombre` es un `String`. ¿Qué pasa?",
        options: [
          "Funciona: la función recibe una copia del texto y el original sigue en `nombre`.",
          "No compila: el `String` se movió a `procesar` y `nombre` ya no es su dueño.",
          "Compila, pero imprime un texto vacío, porque `procesar` vació el `String`.",
        ],
        answer: 1,
        explanation: "Pasar un `String` a una función lo mueve. Después de la llamada, `nombre` no puede usarse. En la próxima lección vas a ver cómo prestar el valor en lugar de entregarlo.",
      },
      { type: "h2", text: "Copy y Clone: cuándo se duplica" },
      {
        type: "p",
        text: "Si haces `let x = 5; let y = x;`, las dos variables siguen funcionando. ¿Por qué no se movió? Porque los números, los `bool` y los `char` son pequeños y de tamaño fijo: copiarlos es barato. Esos tipos son `Copy` y se duplican automáticamente.",
      },
      {
        type: "compare",
        caption: "Qué pasa al hacer let b = a según el tipo",
        columns: ["Tipos Copy (i32, f64, bool, char)", "Tipos con heap (String, Vec)"],
        rows: [
          { label: "Qué hace `let b = a`", values: ["Copia el valor", "Mueve la propiedad"] },
          { label: "¿Se puede usar `a` después?", values: ["Sí", "No"] },
          { label: "Duplicar a propósito", values: ["No hace falta", "`a.clone()`, de forma explícita"] },
        ],
      },
      {
        type: "p",
        text: "Para los tipos que guardan datos en el heap existe `clone()`, que crea una copia completa e independiente. Rust te obliga a escribirlo para que el costo se vea en el código: clonar una lista de un millón de productos no es gratis.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: llenar el código de `.clone()` para que el compilador deje de quejarse. Clonar una vez un texto corto está bien. Clonar dentro de un bucle que procesa miles de datos vuelve lento tu programa. En la próxima lección verás la alternativa habitual: prestar.",
      },
      {
        type: "try",
        prompt: "Predice qué líneas compilan: `let p = 3.5; let q = p; println!(\"{p}\");` y `let s = String::from(\"hola\"); let t = s.clone(); println!(\"{s} {t}\");`.",
        answer: "Las dos compilan. La primera, porque `f64` es `Copy`: `q` recibe una copia y `p` sigue vivo. La segunda, porque `clone()` crea un segundo texto independiente: `s` y `t` son dueños de textos distintos.",
      },
      {
        type: "check",
        question: "Dentro de una función creas `let reporte = String::from(\"ventas\");` y no lo devuelves ni lo pasas a nadie. ¿Qué pasa con esa memoria cuando la función termina?",
        options: [
          "Queda ocupada hasta que el programa se cierre, porque nadie la devolvió ni la liberó.",
          "Se libera sola al final de la función, porque `reporte`, su dueño, sale de alcance.",
          "Hay que liberarla a mano con una instrucción especial antes de salir de la función.",
        ],
        answer: 1,
        explanation: "Esa es la tercera regla: cuando el dueño sale de su bloque, Rust libera el valor automáticamente. No hay recolector de basura ni liberación manual, y no puedes olvidarte.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Mover datos de un lado a otro sería incómodo para todo. Si una función solo necesita leer el pedido, no tiene sentido entregárselo para siempre. En la próxima lección vas a aprender a prestar valores con referencias.",
      },
    ],
    keyTakeaways: [
      "Cada valor tiene un único dueño y se libera automáticamente cuando el dueño sale de su bloque.",
      "Asignar o pasar un `String` o un `Vec` mueve la propiedad: la variable original queda inutilizable.",
      "Los tipos pequeños como números y `bool` son `Copy` y se duplican solos.",
      "`clone()` hace una copia completa y explícita: úsalo con conciencia de su costo.",
    ],
  },
  {
    slug: "rust-prestamos-y-referencias",
    title: "Préstamos: usar un valor sin quedártelo",
    summary: "Presta valores con & y &mut, entiende la regla de muchos lectores o un solo escritor y por qué evita bugs que en otros lenguajes llegan a producción.",
    skillId: "rust",
    level: "principiante",
    minutes: 9,
    module: "El corazón de Rust: ownership",
    objective: "pasar datos a funciones con `&` y `&mut` sin moverlos, y corregir los errores más comunes del borrow checker.",
    blocks: [
      {
        type: "p",
        text: "Tienes la lista de precios de un carrito y dos funciones: una calcula el total y otra aplica un descuento. Si cada función se quedara con la lista, después de calcular el total ya no podrías aplicar el descuento. Lo que necesitas es **prestar** la lista: que la función la use y te la devuelva al terminar.",
      },
      {
        type: "term",
        term: "Referencia",
        definition: "un préstamo de un valor: permite usarlo sin ser su dueño. Se escribe `&valor` para leer y `&mut valor` para modificar.",
      },
      {
        type: "term",
        term: "Borrow checker",
        definition: "la parte del compilador que revisa que todos los préstamos sean seguros: que nadie use un valor prestado después de liberado ni lo modifique mientras otro lo lee.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un documento compartido. Muchas personas pueden **leerlo** a la vez sin problema. Pero si alguien lo está **editando**, nadie más debería leerlo ni editarlo en ese momento, porque vería un texto a medio cambiar. Rust aplica exactamente esa regla a tus datos, y la revisa antes de ejecutar.",
      },
      { type: "h2", text: "& para leer, &mut para modificar" },
      {
        type: "code",
        lang: "rust",
        code: `fn total(precios: &Vec<u32>) -> u32 {          // préstamo para leer
    precios.iter().sum()
}
fn aplicar_descuento(precios: &mut Vec<u32>, pct: u32) {  // préstamo para modificar
    for p in precios.iter_mut() {
        *p -= *p * pct / 100;                       // *p: el valor al que apunta p
    }
}

fn main() {
    let mut precios = vec![1000, 2500, 400];        // vec! crea una lista
    let t = total(&precios);                        // presta: no mueve
    aplicar_descuento(&mut precios, 10);
    println!("antes {t}, ahora {precios:?}");       // la lista sigue siendo nuestra
}`,
      },
      {
        type: "p",
        text: "`vec![...]` crea un `Vec`, una lista que puede crecer. Al llamar `total(&precios)`, la función recibe un préstamo de solo lectura y `main` sigue siendo dueña. `iter()` recorre la lista y `sum()` suma sus elementos. Para modificar, la variable tiene que ser `mut` y el préstamo, `&mut`; `iter_mut()` recorre prestando cada elemento para cambiarlo, y `*p` significa «el valor al que apunta `p`». `{precios:?}` imprime la lista completa.",
      },
      { type: "h2", text: "La regla de oro" },
      {
        type: "p",
        text: "En cada momento puedes tener **muchos préstamos de lectura (`&`) o un solo préstamo de escritura (`&mut`)**, nunca las dos cosas a la vez. Parece una restricción caprichosa, pero evita una familia entera de bugs.",
      },
      {
        type: "code",
        lang: "rust",
        code: `fn main() {
    let mut precios = vec![1000, 2500, 400];
    let primero = &precios[0];        // préstamo de lectura
    // precios.push(99);              // error: push necesita &mut mientras 'primero' se usa
    println!("primero: {primero}");   // último uso de 'primero'
    precios.push(99);                 // ahora sí: el préstamo ya terminó
}`,
      },
      {
        type: "p",
        text: "¿Por qué `push` no puede convivir con `primero`? Porque al agregar un elemento, el `Vec` puede mudarse a un lugar más grande de la memoria, y `primero` quedaría apuntando a la dirección vieja. En C++ eso es un bug silencioso; en Rust, un error de compilación. Fíjate también en que el préstamo termina en su **último uso**, no al final del bloque.",
      },
      {
        type: "diagram",
        caption: "Un mismo valor admite muchos lectores o un solo escritor, nunca ambos al mismo tiempo.",
        layout: "nested",
        root: {
          label: "precios (dueño: main)",
          children: [
            { label: "Opción A: varios &precios", sub: "todos pueden leer a la vez" },
            { label: "Opción B: un solo &mut precios", sub: "uno modifica, nadie más mira", highlight: true },
          ],
        },
      },
      {
        type: "check",
        question: "Tienes `let r1 = &datos;` y `let r2 = &datos;`, y los usas para imprimir. ¿Qué pasa?",
        options: [
          "No compila: solo puede haber una referencia por valor.",
          "Compila: puede haber muchos préstamos de lectura al mismo tiempo.",
          "Compila, pero `r2` hace una copia de `datos` para no chocar con `r1`.",
        ],
        answer: 1,
        explanation: "Leer a la vez no es peligroso, así que Rust permite tantos `&` como quieras. Lo que prohíbe es mezclar lectores con un escritor, o tener dos escritores.",
      },
      { type: "h2", text: "Cómo dejar de pelear con el borrow checker" },
      {
        type: "list",
        items: [
          "Usa el dato prestado y termina con él antes de modificar el original.",
          "Si una función solo lee, pídele `&`; si modifica, `&mut`; si se queda con el dato, que lo reciba por valor.",
          "Entre elementos de una misma lista, guarda posiciones (índices) en lugar de referencias.",
          "Clonar un dato pequeño una vez es aceptable; clonar en un bucle grande, no.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una función no puede devolver una referencia a una variable creada adentro, porque esa variable se libera al salir. El compilador lo rechaza. La solución casi siempre es devolver el valor completo (por ejemplo, un `String`) y que quien llama sea el nuevo dueño.",
      },
      {
        type: "check",
        question: "El compilador rechaza tu código: tienes una referencia a un producto de una lista y, mientras la usas, intentas borrar otro producto de esa lista. ¿Cuál es el arreglo más razonable?",
        options: [
          "Copiar lo que necesitas del producto (por ejemplo, su precio) o terminar de usarlo, y después borrar.",
          "Envolver todo en un bloque `unsafe` para que el compilador no revise los préstamos de la lista.",
          "Hacer `mut` la referencia al producto, así el préstamo de lectura pasa a permitir el borrado.",
        ],
        answer: 0,
        explanation: "Borrar modifica la lista, así que necesita un préstamo exclusivo. Acortar la vida del préstamo de lectura, o quedarte con una copia del dato pequeño, resuelve el conflicto sin trucos. `unsafe` no desactiva el borrow checker.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste `&Vec<u32>`. En la próxima lección vas a conocer una forma todavía mejor de prestar listas y textos: los slices, y la diferencia entre `String` y `&str`, que confunde a todos al principio.",
      },
    ],
    keyTakeaways: [
      "Una referencia presta un valor sin moverlo: `&` para leer y `&mut` para modificar.",
      "Regla de oro: muchos `&` o un solo `&mut`, nunca ambos a la vez.",
      "Un préstamo termina en su último uso: acórtalo y el compilador colabora.",
      "No puedes devolver una referencia a algo creado dentro de la función: devuelve el valor.",
    ],
  },
  {
    slug: "rust-strings-y-slices",
    title: "Textos y porciones: String, &str y slices",
    summary: "La diferencia entre String y &str, cómo recibir textos y listas con slices, recorrer palabras y no romper el programa con una ñ.",
    skillId: "rust",
    level: "principiante",
    minutes: 8,
    module: "El corazón de Rust: ownership",
    objective: "elegir entre `String` y `&str`, recibir textos y listas con slices y recorrer texto sin cortarlo en medio de un carácter.",
    blocks: [
      {
        type: "p",
        text: "Vas a escribir una función que saca el dominio de un email: de `ana@ejemplo.com` quieres `ejemplo.com`. Podrías crear un texto nuevo con esas letras, pero el dominio ya está escrito dentro del email. ¿No sería mejor señalar esa parte, sin copiar nada?",
      },
      {
        type: "term",
        term: "Slice",
        definition: "un préstamo de una parte continua de una lista o un texto: dónde empieza y cuántos elementos tiene. Se escribe `&[T]` para listas y `&str` para texto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `String` es un libro que es tuyo: puedes escribirle páginas o arrancarlas. Un `&str` es un señalador que dice «de la página 10 a la 12»: te permite leer esa parte, pero no es dueño del libro. Muchos señaladores pueden apuntar al mismo libro, siempre que el libro siga existiendo.",
      },
      { type: "h2", text: "String frente a &str" },
      {
        type: "compare",
        caption: "Los dos tipos de texto que vas a ver todo el tiempo",
        columns: ["String", "&str"],
        rows: [
          { label: "¿Es dueño del texto?", values: ["Sí, vive en el heap", "No, es un préstamo"] },
          { label: "¿Puede crecer?", values: ["Sí: `push_str`, `push`", "No: solo lectura"] },
          { label: "Ejemplos", values: ["`String::from(\"hola\")`, `format!(...)`", "`\"hola\"`, una parte de un `String`"] },
          { label: "Úsalo para", values: ["Guardar o devolver texto", "Recibir texto en una función"] },
        ],
      },
      {
        type: "code",
        lang: "rust",
        code: `fn dominio(email: &str) -> Option<&str> {
    let (_, dominio) = email.split_once('@')?;  // divide en el primer @
    Some(dominio)                               // un slice del mismo texto
}

fn main() {
    let email = String::from("ana@ejemplo.com");
    println!("{:?}", dominio(&email));          // Some("ejemplo.com")
    println!("{:?}", dominio("sin-arroba"));    // None
}`,
      },
      {
        type: "p",
        text: "La función recibe `&str`, así que acepta un literal como `\"sin-arroba\"` y también un `&String`, que Rust convierte solo. El resultado es un slice del mismo email: no se copió ni una letra. `Option` indica que puede no haber dominio; en unas lecciones lo verás a fondo. Por ahora, lee `?` como «si no hay arroba, devuelve que no hay resultado».",
      },
      {
        type: "check",
        question: "Escribes una función que solo imprime un nombre. ¿Qué tipo de parámetro conviene?",
        options: [
          "`nombre: String`, porque es el tipo de texto principal y la función se queda con él.",
          "`nombre: &str`, porque solo lee y así acepta literales y préstamos de `String`.",
          "`nombre: &mut String`, por si más adelante hace falta cambiar el nombre al imprimir.",
        ],
        answer: 1,
        explanation: "Si la función solo lee, `&str` es lo más flexible: no obliga a quien llama a entregar su texto ni a crear un `String`. `&mut` daría un permiso de escritura que no necesitas.",
      },
      { type: "h2", text: "Slices de listas" },
      {
        type: "p",
        text: "Lo mismo vale para listas. Una función que suma precios debería recibir `&[u32]`, no `&Vec<u32>`: así funciona con un `Vec`, con un arreglo fijo o con solo una parte de la lista, como `&precios[1..3]`, que toma los elementos en las posiciones 1 y 2.",
      },
      {
        type: "code",
        lang: "rust",
        code: `fn total(precios: &[u32]) -> u32 {
    precios.iter().sum()
}

fn main() {
    let precios = vec![1000, 2500, 400, 800];
    println!("{}", total(&precios));        // toda la lista
    println!("{}", total(&precios[1..3]));  // solo 2500 y 400
    for palabra in "tres palabras sueltas".split_whitespace() {
        println!("{palabra}");              // cada palabra es un &str
    }
}`,
      },
      { type: "h2", text: "Cuidado con la ñ y los emojis" },
      {
        type: "p",
        text: "Los textos de Rust están en UTF-8: las letras comunes ocupan un byte, pero la `ñ`, las tildes y los emojis ocupan dos o más. Por eso `texto.len()` cuenta bytes, no letras, y cortar con `&texto[0..2]` puede caer justo en medio de una `ñ`.",
      },
      {
        type: "term",
        term: "UTF-8",
        definition: "la forma estándar de guardar texto en bytes. Admite cualquier idioma y emoji, pero cada carácter puede ocupar de 1 a 4 bytes.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cortar un `&str` en una posición que no es límite de carácter detiene el programa con un error (panic). Con `\"año\"`, `&s[0..2]` falla porque la `ñ` ocupa los bytes 1 y 2. Para texto de usuarios usa `chars()`, `split_whitespace()`, `split_once()` o `strip_prefix()`, que respetan los caracteres.",
      },
      {
        type: "try",
        prompt: "¿Qué imprime `println!(\"{} {}\", \"año\".len(), \"año\".chars().count());`? Piénsalo antes de mirar.",
        answer: "Imprime `4 3`. La palabra tiene 3 caracteres, pero la `ñ` ocupa 2 bytes, así que `len()` da 4. Si necesitas contar letras para mostrar al usuario, usa `chars().count()`.",
      },
      {
        type: "check",
        question: "Un formulario corta los nombres a 10 bytes con `&nombre[..10]`. Un día llega «María José Núñez» y el servidor se cae. ¿Por qué?",
        options: [
          "Porque el nombre tiene espacios y los slices de `&str` no aceptan cortar en medio de dos palabras.",
          "Porque el byte 10 cae en medio de un carácter de varios bytes, como la `é`, y eso da panic.",
          "Porque los nombres de más de 10 caracteres no caben en un `&str` y la copia se sale del buffer.",
        ],
        answer: 1,
        explanation: "Las letras con tilde ocupan dos bytes. Si el corte cae entre ellos, Rust se niega a crear un texto inválido y detiene el programa. Corta por caracteres, por ejemplo con `nombre.chars().take(10).collect::<String>()`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya dominas la idea central de Rust: dueños, préstamos y porciones. Ahora vas a usarla para modelar datos propios, empezando por los structs: un producto, un cliente, un pedido.",
      },
    ],
    keyTakeaways: [
      "`String` es dueño de su texto y puede crecer; `&str` es un préstamo de solo lectura.",
      "Recibe `&str` y `&[T]` en funciones que solo leen: aceptan más tipos y no copian.",
      "`len()` cuenta bytes, no letras: la `ñ` y las tildes ocupan más de uno.",
      "Para texto de usuarios usa `chars()`, `split_whitespace()` o `split_once()` en lugar de cortar por posición.",
    ],
  },
  // ───────────────────────── Modelar datos ─────────────────────────
  {
    slug: "rust-structs-y-metodos",
    title: "Structs y métodos: tus propios tipos",
    summary: "Agrupa datos relacionados en un struct, agrégale métodos con impl, decide entre &self, &mut self y self, y genera código con derive.",
    skillId: "rust",
    level: "principiante",
    minutes: 8,
    module: "Modelar datos",
    objective: "definir un struct con métodos, elegir el tipo de `self` adecuado y usar `#[derive]` para imprimirlo y compararlo.",
    blocks: [
      {
        type: "p",
        text: "En tu tienda, un producto tiene un código, un nombre y un precio. Si los guardas en tres variables sueltas, tarde o temprano vas a pasar el precio de un producto con el nombre de otro. Lo natural es agruparlos en una sola cosa llamada «producto», con sus propias reglas, por ejemplo que el descuento nunca supere el 100 %.",
      },
      {
        type: "term",
        term: "Struct",
        definition: "un tipo propio que agrupa varios datos con nombre, llamados campos. Por ejemplo, un `Producto` con `sku`, `nombre` y `precio`.",
      },
      {
        type: "term",
        term: "Método",
        definition: "una función que pertenece a un tipo y se llama con un punto, como `producto.precio()`. Se definen dentro de un bloque `impl`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un struct es como un formulario impreso con casilleros fijos: «código», «nombre», «precio». Cada producto es un formulario lleno. Los métodos son las instrucciones que vienen al dorso: «para aplicar un descuento, haz esto». Todo viaja junto y nadie olvida un casillero.",
      },
      { type: "h2", text: "Definir el struct y sus métodos" },
      {
        type: "code",
        lang: "rust",
        code: `#[derive(Debug, Clone, PartialEq)]
pub struct Producto {
    pub nombre: String,
    precio_centavos: u64,                 // privado: solo se cambia con métodos
}
impl Producto {
    pub fn new(nombre: &str, precio_centavos: u64) -> Self {
        Self { nombre: nombre.to_string(), precio_centavos }
    }
    pub fn precio(&self) -> u64 { self.precio_centavos }          // lee
    pub fn aplicar_descuento(&mut self, pct: u64) {               // modifica
        self.precio_centavos -= self.precio_centavos * pct.min(100) / 100;
    }
    pub fn into_nombre(self) -> String { self.nombre }            // consume
}`,
      },
      {
        type: "p",
        text: "`new` no recibe `self`: es una **función asociada**, el «constructor» por convención, y se llama `Producto::new(\"Remera\", 1500)`. `Self` es un atajo para el nombre del tipo. El precio se guarda en centavos con un entero, porque los `f64` pierden precisión con el dinero.",
      },
      {
        type: "p",
        text: "Lo que va delante de cada campo y método importa. Sin `pub`, el campo es privado: solo el código del mismo módulo puede tocarlo. Por eso `precio_centavos` solo cambia a través de `aplicar_descuento`, que se asegura de no pasar del 100 %.",
      },
      {
        type: "compare",
        caption: "El primer parámetro de un método dice qué hace con el valor",
        columns: ["Significa", "Ejemplo"],
        rows: [
          { label: "`&self`", values: ["Solo lee el producto", "`precio()`"] },
          { label: "`&mut self`", values: ["Lo modifica en su lugar", "`aplicar_descuento()`"] },
          { label: "`self`", values: ["Lo consume: después no se puede usar", "`into_nombre()`"] },
        ],
      },
      {
        type: "check",
        question: "Llamas `remera.aplicar_descuento(10)` y el compilador dice que `remera` no es mutable. ¿Qué cambias?",
        options: [
          "Declaras `let mut remera = Producto::new(...)`, porque el método pide `&mut self`.",
          "Cambias el método para que reciba `self` en lugar de `&mut self`, así no pide `mut`.",
          "Haces público el campo `precio_centavos` y lo modificas directamente desde afuera.",
        ],
        answer: 0,
        explanation: "Un método con `&mut self` necesita un préstamo de escritura, y solo se puede tomar de una variable `mut`. Recibir `self` consumiría el producto y abrir el campo rompería la regla del descuento.",
      },
      { type: "h2", text: "derive: código que se escribe solo" },
      {
        type: "p",
        text: "La línea `#[derive(Debug, Clone, PartialEq)]` le pide al compilador que genere capacidades estándar: `Debug` permite imprimir con `{:?}`, `Clone` habilita `.clone()` y `PartialEq` permite comparar con `==`. Sin ella, `println!(\"{p:?}\")` no compilaría.",
      },
      {
        type: "term",
        term: "Trait",
        definition: "una capacidad que un tipo declara tener, como «se puede imprimir» (`Debug`) o «se puede comparar» (`PartialEq`). `derive` implementa las más comunes por ti. Las verás a fondo más adelante.",
      },
      {
        type: "try",
        prompt: "Agrega al struct un método `fn es_caro(&self) -> bool` que devuelva `true` si el precio supera los 10.000 centavos. ¿Qué tipo de `self` elegiste y por qué?",
        answer: "`pub fn es_caro(&self) -> bool { self.precio_centavos > 10_000 }`. Usa `&self` porque solo lee el precio. El guion bajo en `10_000` es solo para leer mejor el número; Rust lo ignora.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si un struct no necesita nombres en sus campos, existe la forma corta: `struct Centavos(u64);`. Se llama *tupla struct* y es ideal para darle un tipo propio a un número, de modo que nunca confundas centavos con unidades de stock.",
      },
      {
        type: "check",
        question: "Quieres que `into_nombre` te devuelva el nombre sin copiar el texto. ¿Por qué recibe `self` y no `&self`?",
        options: [
          "Porque con `self` el método se queda con el producto y puede entregar su `String`; con `&self` solo prestarlo.",
          "Porque `self` es más rápido que `&self` en todos los casos, ya que evita seguir un puntero en cada acceso.",
          "Porque los métodos que devuelven `String` siempre tienen que recibir `self`, es una regla del compilador.",
        ],
        answer: 0,
        explanation: "Para mover el `String` hacia afuera, el método tiene que ser dueño del producto, y eso es lo que significa recibir `self`. Después de llamarlo, el producto original ya no se puede usar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los structs agrupan datos que van siempre juntos. Pero un pedido puede estar pendiente, pagado o enviado, y cada estado tiene datos distintos. Para eso Rust tiene los enums, que vas a ver en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un struct agrupa datos relacionados; sus métodos se definen en un bloque `impl`.",
      "`&self` lee, `&mut self` modifica y `self` consume el valor.",
      "Los campos son privados por defecto; `pub` los abre a otros módulos.",
      "`#[derive(Debug, Clone, PartialEq)]` genera impresión, clonado y comparación.",
    ],
  },
  {
    slug: "rust-enums-y-match",
    title: "Enums y match: un valor, varias formas",
    summary: "Modela estados con enums que llevan datos, trátalos todos con match exhaustivo y conoce los patrones más útiles: guardas, rangos y slices.",
    skillId: "rust",
    level: "principiante",
    minutes: 9,
    module: "Modelar datos",
    objective: "modelar los estados de un proceso con un enum y tratarlos todos con `match`, sin dejar casos sin cubrir.",
    blocks: [
      {
        type: "p",
        text: "Un pedido de una app de delivery pasa por estados: pendiente, pagado, enviado o cancelado. Cuando está pagado tiene un monto; cuando está enviado, un número de seguimiento; cuando se cancela, un motivo. Si usas un struct con todos esos campos opcionales, nada impide un pedido «pendiente» con número de seguimiento. ¿Cómo haces para que ese estado imposible ni siquiera se pueda escribir?",
      },
      {
        type: "term",
        term: "Enum",
        definition: "un tipo que puede ser exactamente una de varias opciones, llamadas variantes. Cada variante puede llevar sus propios datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el semáforo de la app que te muestra el estado del pedido: está en una sola luz a la vez. Un enum es eso, pero cada luz puede traer su propia tarjeta: la luz «enviado» trae el número de seguimiento y la luz «pagado», el monto. No existe una luz que traiga datos de otra.",
      },
      { type: "h2", text: "Variantes con datos" },
      {
        type: "code",
        lang: "rust",
        code: `enum EstadoPedido {
    Pendiente,
    Pagado { monto: u64 },
    Enviado { seguimiento: String },
    Cancelado(String),                          // el motivo
}
fn describir(estado: &EstadoPedido) -> String {
    match estado {
        EstadoPedido::Pendiente => "esperando el pago".to_string(),
        EstadoPedido::Pagado { monto } if *monto > 100_000 => "pago grande: revisar".to_string(),
        EstadoPedido::Pagado { monto } => format!("pagado: {monto}"),
        EstadoPedido::Enviado { seguimiento } => format!("en camino ({seguimiento})"),
        EstadoPedido::Cancelado(motivo) => format!("cancelado: {motivo}"),
    }
}`,
      },
      {
        type: "p",
        text: "Cada variante lleva solo los datos que tienen sentido en ese estado. `match` compara el valor con cada **patrón**, de arriba abajo, y ejecuta el primero que coincide. Al coincidir, saca los datos de adentro: en `Enviado { seguimiento }`, la variable `seguimiento` queda disponible en ese brazo. `format!` arma un `String` igual que `println!`, pero sin imprimirlo.",
      },
      {
        type: "term",
        term: "Patrón",
        definition: "una forma que se compara con un valor y, si coincide, extrae sus partes en variables. Por ejemplo, `Pagado { monto }` o `(x, y)`.",
      },
      {
        type: "check",
        question: "Agregas una variante nueva `Devuelto` al enum y compilas. ¿Qué pasa con la función `describir`?",
        options: [
          "Compila igual y `Devuelto` cae en el último brazo del `match`, el que está más abajo.",
          "El compilador da un error: el `match` no cubre `Devuelto`, y te señala dónde agregarlo.",
          "Compila, pero el programa se detiene con un panic si llega un pedido devuelto.",
        ],
        answer: 1,
        explanation: "`match` es **exhaustivo**: tiene que cubrir todas las variantes. Al agregar una, el compilador te lista cada `match` que quedó incompleto. Es una red de seguridad enorme en proyectos grandes.",
      },
      { type: "h2", text: "Patrones útiles en el día a día" },
      {
        type: "list",
        items: [
          "Guardas: `Pagado { monto } if *monto > 100_000` agrega una condición extra al patrón.",
          "Rangos y alternativas: `1..=9 => \"dígito\"` o `'a' | 'e' | 'i' => \"vocal\"`.",
          "Comodín: `_ => ...` atrapa todo lo que no coincidió antes.",
          "Desestructurar: `let (x, y) = punto;` saca las partes de una tupla.",
          "Slices: `[\"GET\", ruta] => ...` reconoce una lista de dos elementos que empieza con «GET».",
        ],
      },
      {
        type: "code",
        lang: "rust",
        code: `fn ejecutar(linea: &str) -> String {
    let partes: Vec<&str> = linea.split_whitespace().collect();
    match partes.as_slice() {
        ["SALUDAR", nombre] => format!("hola, {nombre}"),
        ["AYUDA"] => "comandos: SALUDAR, AYUDA".to_string(),
        [] => "línea vacía".to_string(),
        [comando, ..] => format!("no conozco {comando}"),
    }
}`,
        caption: "Despachar comandos de texto con patrones de slice: un uso muy común en herramientas de consola.",
      },
      {
        type: "p",
        text: "`collect()` junta las palabras en un `Vec<&str>` y `as_slice()` lo convierte en un slice para poder compararlo con patrones. `[comando, ..]` significa «al menos un elemento: llama `comando` al primero e ignora el resto».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Evita el comodín `_` en un `match` sobre tus propios enums. Si lo usas, el día que agregues una variante el compilador ya no te avisará, y la nueva caerá en silencio en el brazo genérico. Escribe cada variante y deja `_` para valores abiertos, como números o textos.",
      },
      {
        type: "try",
        prompt: "Escribe un `match` sobre un número `n: u32` que devuelva «cero» para 0, «pocos» del 1 al 9 y «muchos» para el resto.",
        answer: "`match n { 0 => \"cero\", 1..=9 => \"pocos\", _ => \"muchos\" }`. Aquí el comodín está bien: los números no son un enum tuyo y no tiene sentido listarlos todos.",
      },
      {
        type: "check",
        question: "En una app de pagos, una transacción puede ser aprobada (con un código), rechazada (con un motivo) o en revisión. ¿Qué modelo es mejor?",
        options: [
          "Un struct con `aprobada: bool`, `codigo: String` y `motivo: String`.",
          "Un enum con `Aprobada { codigo }`, `Rechazada { motivo }` y `EnRevision`.",
          "Tres variables separadas que se actualizan juntas en cada cambio de estado.",
        ],
        answer: 1,
        explanation: "Con el enum es imposible una transacción aprobada con motivo de rechazo, y `match` te obliga a tratar los tres casos. El struct permite combinaciones absurdas que tendrías que revisar a mano.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Rust usa enums para resolver un problema que tienen casi todos los lenguajes: el valor nulo. En la próxima lección vas a conocer `Option`, el enum que reemplaza a `null`.",
      },
    ],
    keyTakeaways: [
      "Un enum es una de varias variantes, y cada una lleva solo los datos que le corresponden.",
      "`match` es exhaustivo: el compilador te avisa si falta una variante.",
      "Los patrones extraen datos y admiten guardas, rangos, comodines y slices.",
      "Evita `_` en tus propios enums para no perder el aviso al agregar variantes.",
    ],
  },
];

export default lessons;
