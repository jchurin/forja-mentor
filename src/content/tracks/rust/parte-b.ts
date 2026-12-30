import type { Lesson } from "../../types";

/** Rust: Option, errores y proyectos, colecciones y abstracciones (lecciones 9–16). Ver docs/curriculum/rust.md */
const lessons: Lesson[] = [
  {
    slug: "rust-option-en-lugar-de-null",
    title: "Option: un valor que puede no estar",
    summary: "Rust no tiene null: usa Option con match, if let, let else, ? y unwrap_or, y aprende cuándo unwrap es una bomba de tiempo.",
    skillId: "rust",
    level: "principiante",
    minutes: 8,
    module: "Modelar datos",
    objective: "trabajar con valores que pueden faltar usando `Option`, `if let`, `let else` y `?`, sin provocar cuelgues con `unwrap`.",
    blocks: [
      {
        type: "p",
        text: "Buscas un producto por su código en el catálogo de la tienda. A veces existe y a veces no. En muchos lenguajes, la búsqueda fallida devuelve `null`, y si olvidas revisarlo, el programa explota más tarde con un error del tipo «no se puede leer el precio de null». Es tan común que su propio inventor lo llamó «el error de los mil millones de dólares».",
      },
      {
        type: "term",
        term: "Option",
        definition: "un enum de la biblioteca estándar con dos variantes: `Some(valor)` cuando hay un valor y `None` cuando no lo hay. Reemplaza a `null`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una caja de regalo cerrada. Puede traer algo adentro o estar vacía, y no lo sabes hasta abrirla. Rust no te deja usar el regalo sin abrir la caja primero: tienes que decir qué haces si está vacía. Con `null`, en cambio, te dan una caja que parece llena y descubres que estaba vacía cuando ya la usaste.",
      },
      { type: "h2", text: "Devolver y abrir un Option" },
      {
        type: "code",
        lang: "rust",
        code: `fn buscar_precio(catalogo: &[(&str, u32)], sku: &str) -> Option<u32> {
    for (codigo, precio) in catalogo {
        if *codigo == sku {
            return Some(*precio);         // lo encontré
        }
    }
    None                                  // no estaba
}
fn main() {
    let catalogo = [("A1", 1500), ("B2", 900)];
    match buscar_precio(&catalogo, "Z9") {
        Some(p) => println!("cuesta {p}"),
        None => println!("ese código no existe"),
    }
}`,
      },
      {
        type: "p",
        text: "El catálogo es una lista de pares: código y precio. Como el `for` recorre préstamos de cada par, `*precio` toma el número al que apunta. La firma `-> Option<u32>` avisa a quien llama: «quizás no haya precio». Un `Option<u32>` no es un `u32`, así que no puedes sumarle nada directamente. El compilador te obliga a abrirlo, por ejemplo con `match`, y a decidir qué pasa con `None`.",
      },
      {
        type: "check",
        question: "Intentas escribir `let total = buscar_precio(&catalogo, \"A1\") + 500;`. ¿Qué pasa?",
        options: [
          "Funciona y da 2000, porque Rust saca el valor del `Option` automáticamente al sumar.",
          "No compila: no puedes sumar un número a un `Option<u32>` sin sacar el valor y tratar `None`.",
          "Compila, pero da 500 si el producto no existe, porque `None` cuenta como cero en la suma.",
        ],
        answer: 1,
        explanation: "`Option<u32>` y `u32` son tipos distintos. Esa es justamente la protección: es imposible olvidarte del caso en que el producto no existe.",
      },
      { type: "h2", text: "Formas cortas de abrir la caja" },
      {
        type: "list",
        items: [
          "`if let Some(p) = valor { ... }`: haz algo solo si hay valor.",
          "`let Some(p) = valor else { return; };`: saca el valor o sal de la función.",
          "`valor.unwrap_or(0)`: usa un valor por defecto si no hay nada.",
          "`valor?` dentro de una función que devuelve `Option`: si es `None`, devuelve `None` en el acto.",
        ],
      },
      {
        type: "code",
        lang: "rust",
        code: `fn precio_con_envio(catalogo: &[(&str, u32)], sku: &str) -> Option<u32> {
    let precio = buscar_precio(catalogo, sku)?;      // si es None, sale con None
    Some(precio + 500)
}
fn mostrar(catalogo: &[(&str, u32)], sku: &str) {
    let Some(precio) = buscar_precio(catalogo, sku) else {
        println!("{sku} no existe");
        return;                                      // let-else: sal si no hay valor
    };
    println!("{sku} cuesta {precio}");
    let cantidad: u32 = "tres".parse().ok().unwrap_or(1);   // texto inválido → 1
    println!("{cantidad} unidades");
}`,
      },
      {
        type: "p",
        text: "La última línea muestra un truco muy usado al leer datos: `parse()` intenta convertir texto en número, y `.ok()` transforma su resultado en un `Option`: `Some(número)` si pudo y `None` si no. Después, `unwrap_or(1)` elige un valor por defecto. Muchas funciones de la biblioteca devuelven `Option`, como `lista.first()`, `lista.iter().max()` o `texto.find('@')`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`unwrap()` saca el valor de un `Option` y, si es `None`, **detiene el programa** con un panic. En un servidor, un solo dato inesperado puede tirar el proceso. Úsalo en pruebas y prototipos. En producción usa `?`, `unwrap_or`, `let else` o, si de verdad es imposible que falte, `expect(\"por qué nunca falta\")`.",
      },
      {
        type: "try",
        prompt: "Tienes `let edades = vec![34, 19, 52];`. Escribe una línea que imprima la edad máxima, o «sin datos» si la lista está vacía, sin usar `unwrap`.",
        answer: "Por ejemplo: `match edades.iter().max() { Some(m) => println!(\"{m}\"), None => println!(\"sin datos\") }`. `max()` devuelve `Option` porque una lista vacía no tiene máximo; así Rust te obliga a pensar en ese caso.",
      },
      {
        type: "check",
        question: "Lees la cantidad de un formulario: `let n: u32 = texto.parse().unwrap();`. Un usuario escribe «diez». ¿Qué pasa y qué es mejor?",
        options: [
          "Rust convierte «diez» en 10 automáticamente, porque `parse` reconoce números escritos en palabras.",
          "Hace panic. Mejor tratar el error, por ejemplo con `texto.parse().ok().unwrap_or(1)`, o avisar.",
          "`n` queda en cero y el programa sigue, porque `unwrap` devuelve el valor por defecto del tipo.",
        ],
        answer: 1,
        explanation: "`parse` no adivina palabras: falla, y `unwrap` convierte esa falla en un panic. Con datos que escribe una persona, siempre trata el caso inválido de forma explícita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "`Option` dice «puede no haber valor», pero no explica **por qué**. Cuando algo falla, como leer un archivo, quieres saber el motivo. Para eso Rust tiene `Result`, el protagonista de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`Option<T>` es `Some(valor)` o `None`, y reemplaza a `null`.",
      "El compilador no te deja usar el valor sin tratar el caso `None`.",
      "`if let`, `let else`, `unwrap_or` y `?` abren un `Option` sin ceremonia.",
      "`unwrap()` hace panic si no hay valor: evítalo en producción o usa `expect` con un motivo.",
    ],
    practice: ["rust-estadisticas-basicas"],
  },
  // ───────────────────────── Errores y proyectos ─────────────────────────
  {
    slug: "rust-errores-con-result",
    title: "Errores con Result y el operador ?",
    summary: "Distingue un panic de un error esperable, devuelve Result con el motivo del fallo y propaga errores con ? sin llenar el código de match.",
    skillId: "rust",
    level: "intermedio",
    minutes: 9,
    module: "Errores y proyectos",
    objective: "escribir funciones que devuelven `Result`, propagar errores con `?` y decidir cuándo un fallo merece un panic.",
    blocks: [
      {
        type: "p",
        text: "Tu servidor lee el puerto donde escuchar desde un archivo de configuración. Pueden pasar varias cosas: que el archivo no exista, que diga «ochenta» en lugar de un número o que todo salga bien. Si algo falla, no quieres que el programa explote sin explicación: quieres un mensaje claro que diga qué pasó.",
      },
      {
        type: "term",
        term: "Result",
        definition: "un enum con dos variantes: `Ok(valor)` si la operación salió bien y `Err(error)` si falló, con información sobre el motivo.",
      },
      {
        type: "term",
        term: "Panic",
        definition: "la forma en que Rust detiene el hilo actual ante un error que no debería pasar nunca, como un bug. Muestra un mensaje y, en el hilo principal, termina el programa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cajero automático. Si no tienes saldo, te devuelve la tarjeta con un mensaje: «saldo insuficiente». Eso es un `Result`: un fallo esperable, explicado, y tú decides qué hacer. Si el cajero se incendia, se apaga por completo. Eso es un panic: algo que no debería ocurrir y ante lo que no tiene sentido seguir.",
      },
      { type: "h2", text: "Devolver Result" },
      {
        type: "code",
        lang: "rust",
        code: `use std::num::ParseIntError;

fn leer_puerto(texto: &str) -> Result<u16, ParseIntError> {
    texto.trim().parse::<u16>()          // Ok(8080) o Err(motivo)
}

fn main() {
    for entrada in [" 8080 ", "ochenta", "99999"] {
        match leer_puerto(entrada) {
            Ok(p) => println!("escuchando en {p}"),
            Err(e) => println!("'{entrada}' no sirve: {e}"),
        }
    }
}`,
      },
      {
        type: "p",
        text: "`trim()` quita los espacios de los bordes y `parse::<u16>()` intenta convertir el texto en un número de 0 a 65.535, el rango de los puertos. Devuelve `Result<u16, ParseIntError>`: el número, o un error que explica por qué no se pudo. «ochenta» falla por no ser un número y «99999» por ser demasiado grande para un `u16`.",
      },
      {
        type: "check",
        question: "¿Cuál de estos fallos debería ser un `Result` y no un panic?",
        options: [
          "El usuario escribió una fecha con formato incorrecto en un formulario.",
          "Una función interna recibe un índice que tu propio código garantiza que siempre es válido, y aun así está fuera de rango.",
          "Ninguno: en Rust todos los errores son panics.",
        ],
        answer: 0,
        explanation: "Que un usuario escriba mal es esperable: devuelves un `Result` y le muestras el problema. Un índice imposible que igual aparece indica un bug en tu código, y ahí detenerse con un panic es razonable.",
      },
      { type: "h2", text: "El operador ?: propagar sin ruido" },
      {
        type: "p",
        text: "Si cada llamada que puede fallar necesitara un `match`, el código se llenaría de ruido. El operador `?` lo resume: si el resultado es `Ok(v)`, entrega `v` y sigue; si es `Err(e)`, sale de la función devolviendo ese error a quien la llamó.",
      },
      {
        type: "term",
        term: "Propagar un error",
        definition: "devolverle el error a la función que te llamó, en lugar de resolverlo en el lugar, para que lo maneje quien tiene más contexto.",
      },
      {
        type: "code",
        lang: "rust",
        code: `fn dividir(a: i64, b: i64) -> Result<i64, String> {
    if b == 0 { return Err("división por cero".to_string()); }
    a.checked_div(b).ok_or("desbordamiento".to_string())  // None → Err
}
fn por_persona(total: &str, personas: &str) -> Result<i64, String> {
    let t: i64 = total.parse().map_err(|_| format!("total inválido: {total}"))?;
    let p: i64 = personas.parse().map_err(|_| format!("personas inválido: {personas}"))?;
    dividir(t, p)
}
fn main() -> Result<(), String> {
    println!("{}", por_persona("9000", "3")?);   // 3000
    println!("{}", por_persona("9000", "0")?);   // sale con Err: división por cero
    Ok(())
}`,
      },
      {
        type: "p",
        text: "Hay tres piezas nuevas. `ok_or` convierte un `Option` en un `Result`: `None` pasa a ser el error que indiques. `map_err` cambia el tipo de error por un mensaje propio; `|_| ...` es una función corta escrita en el lugar, un closure, que verás más adelante. Y `main` también puede devolver `Result`: si termina en `Err`, Rust imprime el error y sale con un código de fallo.",
      },
      {
        type: "diagram",
        caption: "Con ?, el error sube función por función hasta quien sabe qué hacer con él.",
        layout: "flow",
        nodes: [
          { label: "parse()", sub: "falla: Err" },
          { label: "por_persona", sub: "? devuelve el Err" },
          { label: "main", sub: "? devuelve el Err", highlight: true },
          { label: "Rust", sub: "imprime el error y sale" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`?` solo funciona dentro de funciones que devuelven `Result` (u `Option`). Si lo usas en una función que devuelve, por ejemplo, `u32`, el compilador te pedirá cambiar el tipo de retorno. Es una señal útil: esa función puede fallar y su firma debería decirlo.",
      },
      {
        type: "check",
        question: "En `por_persona`, el texto `total` es «nueve mil». ¿Qué pasa al ejecutar la línea que lo convierte?",
        options: [
          "El programa hace panic en `parse`, porque el texto no es un número y no hay `unwrap_or`.",
          "`parse` falla, `map_err` arma «total inválido: nueve mil» y `?` devuelve ese `Err` enseguida.",
          "`t` queda en cero y la división sigue, así que la función devuelve `Ok(0)` a quien la llamó.",
        ],
        answer: 1,
        explanation: "`?` corta la función en el primer error y lo entrega a quien llamó. No hay panic ni valores inventados: el error viaja hacia arriba con un mensaje claro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Usar `String` como error sirve para empezar, pero en un proyecto real quieres errores con tipo propio y bibliotecas que te ahorren trabajo. Antes de verlas, necesitas saber cómo se organiza un proyecto de Rust y cómo se agregan bibliotecas de otras personas.",
      },
    ],
    keyTakeaways: [
      "`Result<T, E>` es `Ok(valor)` o `Err(error)`: el fallo forma parte de la firma.",
      "Usa `Result` para fallos esperables y panic solo para bugs o estados imposibles.",
      "`?` entrega el valor si es `Ok` y devuelve el error a quien llamó si es `Err`.",
      "`ok_or` convierte un `Option` en `Result` y `map_err` cambia el tipo de error.",
    ],
    practice: ["rust-calculadora-rpn"],
  },
  {
    slug: "rust-modulos-crates-y-cargo",
    title: "Módulos, crates y dependencias con Cargo",
    summary: "Reparte tu código en módulos, agrega bibliotecas de crates.io, entiende Cargo.toml y Cargo.lock, y usa clippy y rustfmt desde el día uno.",
    skillId: "rust",
    level: "intermedio",
    minutes: 9,
    module: "Errores y proyectos",
    objective: "organizar un proyecto en módulos, agregar y versionar dependencias con Cargo y dejarlo listo para trabajar en equipo.",
    blocks: [
      {
        type: "p",
        text: "Tu programa de la tienda ya tiene productos, pedidos y cálculos de envío, todo en un `main.rs` de mil líneas. Buscar algo es una pesadilla. Además, necesitas leer archivos JSON y no quieres escribir ese código desde cero: seguro que alguien ya lo hizo bien. Toca ordenar la casa y aprender a usar bibliotecas.",
      },
      {
        type: "term",
        term: "Módulo",
        definition: "una sección con nombre dentro de tu código, normalmente un archivo, que agrupa funciones y tipos relacionados. Se declara con `mod`.",
      },
      {
        type: "term",
        term: "Crate",
        definition: "la unidad que compila Rust: un programa ejecutable o una biblioteca. Tu proyecto es un crate, y las bibliotecas de otros que descargas también.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cocina profesional. Cada módulo es una estación: la de postres, la de carnes. El crate es el restaurante completo. Y Cargo es el encargado de compras: anota en una lista qué ingredientes necesitas de otros proveedores (las dependencias) y guarda la factura exacta de lo que compró para repetir el pedido idéntico.",
      },
      { type: "h2", text: "Repartir el código en módulos" },
      {
        type: "code",
        lang: "rust",
        code: `// src/envio.rs
pub fn costo(peso_kg: u32) -> u32 {
    500 + peso_kg * 100
}
fn redondear(x: u32) -> u32 { x / 10 * 10 }   // privada: solo se usa aquí

// src/main.rs
mod envio;                    // busca el código en src/envio.rs
use envio::costo;             // trae el nombre para usarlo corto

fn main() {
    println!("{}", costo(3));
    println!("{}", envio::costo(5));   // también con la ruta completa
}`,
      },
      {
        type: "p",
        text: "`mod envio;` le dice a Rust que existe un módulo y que su código está en `src/envio.rs`. Todo es privado por defecto: solo lo marcado con `pub` se puede usar desde afuera. Por eso `main` puede llamar a `costo` pero no a `redondear`. `use` acorta el nombre, como un acceso directo.",
      },
      {
        type: "check",
        question: "En `main.rs` llamas `envio::redondear(42)` y el compilador dice «function `redondear` is private». ¿Qué significa?",
        options: [
          "Que el archivo `envio.rs` no existe o no está declarado con `mod envio;`.",
          "Que `redondear` no tiene `pub`, así que solo se usa dentro del módulo `envio`.",
          "Que falta escribir `use envio::redondear;` al principio de `main.rs`.",
        ],
        answer: 1,
        explanation: "La privacidad es por defecto. `use` no cambia los permisos: solo acorta nombres. Si de verdad necesitas la función afuera, la marcas `pub`; si no, mejor que siga privada.",
      },
      { type: "h2", text: "Dependencias: Cargo.toml y Cargo.lock" },
      {
        type: "p",
        text: "Las bibliotecas públicas de Rust están en **crates.io**. Para agregar una, ejecuta `cargo add serde --features derive` (serde convierte datos a JSON y otros formatos). Cargo la anota en `Cargo.toml` y la descarga al compilar.",
      },
      {
        type: "code",
        lang: "toml",
        code: `[package]
name = "tienda"
version = "0.1.0"
edition = "2024"          # versión de las reglas del lenguaje

[dependencies]
serde = { version = "1", features = ["derive"] }
serde_json = "1"

[dev-dependencies]        # solo para los tests
pretty_assertions = "1"`,
      },
      {
        type: "term",
        term: "Versionado semántico (semver)",
        definition: "una convención para numerar versiones como `1.4.2`: si cambia el primer número, puede haber cambios que rompen tu código; si cambian los otros, no debería.",
      },
      {
        type: "p",
        text: "`version = \"1\"` significa «cualquier 1.x.y», porque dentro del mismo número mayor no debería romperse nada. Al compilar, Cargo elige versiones exactas y las guarda en `Cargo.lock`. Ese archivo hace que todo el equipo, y el servidor de integración continua (el que compila y prueba cada cambio de forma automática), compile exactamente lo mismo.",
      },
      {
        type: "compare",
        caption: "Los dos archivos de Cargo",
        columns: ["Cargo.toml", "Cargo.lock"],
        rows: [
          { label: "Quién lo escribe", values: ["Tú (o `cargo add`)", "Cargo, automáticamente"] },
          { label: "Qué dice", values: ["Rangos: «serde 1.x»", "Versiones exactas: «serde 1.0.228»"] },
          { label: "¿Va al repositorio?", values: ["Sí", "Sí: así todos compilan lo mismo"] },
        ],
      },
      { type: "h2", text: "Las herramientas del día a día" },
      {
        type: "list",
        items: [
          "`cargo check`: revisa tipos y préstamos sin generar el ejecutable. Es el ciclo más rápido.",
          "`cargo fmt`: da formato al código con el estilo oficial. Se acabaron las discusiones de estilo.",
          "`cargo clippy`: cientos de consejos que detectan código mejorable o con bugs sutiles.",
          "rust-analyzer en tu editor: autocompletado, tipos y errores mientras escribes.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Cuando el proyecto crece, un **workspace** agrupa varios crates en un mismo repositorio, por ejemplo `dominio`, `api` y `cli`, con un único `Cargo.lock`. Y las **features** activan partes opcionales de una biblioteca, como `derive` en serde: activa solo las que uses, así compilas menos.",
      },
      {
        type: "try",
        prompt: "Un compañero no sube `Cargo.lock` al repositorio «porque se genera solo». Una semana después, la integración continua falla con un error en una dependencia que nadie tocó. ¿Qué pasó?",
        answer: "Sin `Cargo.lock`, cada compilación vuelve a elegir versiones dentro de los rangos de `Cargo.toml`. Salió una versión nueva de una dependencia (o de una dependencia de ella) con un problema y el servidor la tomó. Subiendo `Cargo.lock`, todos usan las mismas versiones y actualizar pasa a ser una decisión explícita con `cargo update`.",
      },
      {
        type: "check",
        question: "Quieres el ciclo más rápido para saber si tu código compila mientras programas. ¿Qué comando usas?",
        options: [
          "`cargo build --release`, porque optimiza y compila más rápido.",
          "`cargo check`, que revisa todo sin generar el ejecutable.",
          "`cargo fmt`, que corrige los errores de compilación del código.",
        ],
        answer: 1,
        explanation: "`cargo check` hace todas las verificaciones del compilador y se salta la parte más lenta, que es generar el ejecutable. `--release` es todavía más lento porque optimiza, y `fmt` solo acomoda el formato.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes agregar bibliotecas. En la próxima lección vas a usar dos de las más populares, thiserror y anyhow, para que tus errores tengan tipo propio y mensajes con contexto.",
      },
    ],
    keyTakeaways: [
      "`mod` declara un módulo; todo es privado salvo lo marcado con `pub`.",
      "Las dependencias se agregan con `cargo add` y se anotan en `Cargo.toml`.",
      "`Cargo.lock` fija versiones exactas: súbelo al repositorio.",
      "`cargo check`, `cargo fmt` y `cargo clippy` forman el ciclo diario.",
    ],
  },
  {
    slug: "rust-errores-propios-thiserror-y-anyhow",
    title: "Errores propios con thiserror y anyhow",
    summary: "Crea un enum de error con mensajes claros, deja que ? convierta errores con From y elige entre thiserror y anyhow según el tipo de proyecto.",
    skillId: "rust",
    level: "intermedio",
    minutes: 9,
    module: "Errores y proyectos",
    objective: "definir un tipo de error propio, convertir errores ajenos con `?` y elegir entre thiserror y anyhow.",
    blocks: [
      {
        type: "p",
        text: "Tu función de configuración puede fallar por tres motivos: no se pudo leer el archivo, el puerto no es un número o falta una clave obligatoria. Con `String` como error, quien llama solo recibe un texto. No puede decidir, por ejemplo, «si falta el archivo, uso valores por defecto; si el puerto está mal, me detengo».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los códigos de un turno médico rechazado: «sin cobertura», «fecha llena», «falta la orden». La recepción reacciona distinto a cada uno. Un texto libre como «no se pudo» obliga a adivinar. Un enum de error es esa lista de códigos: cada motivo tiene su variante y se puede tratar con `match`.",
      },
      { type: "h2", text: "Un enum de error y su mensaje" },
      {
        type: "p",
        text: "Para que un enum sea un buen error necesita un mensaje legible. Eso se logra implementando el trait `Display`, el que usa `{}` al imprimir. Escribirlo a mano se ve así:",
      },
      {
        type: "code",
        lang: "rust",
        code: `use std::fmt;

#[derive(Debug)]
enum ErrorPago {
    SinSaldo,
    TarjetaVencida { mes: u8, anio: u16 },
}
impl fmt::Display for ErrorPago {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            ErrorPago::SinSaldo => write!(f, "saldo insuficiente"),
            ErrorPago::TarjetaVencida { mes, anio } => write!(f, "tarjeta vencida en {mes}/{anio}"),
        }
    }
}`,
      },
      {
        type: "p",
        text: "No te preocupes por cada detalle de la firma de `fmt`: se copia siempre igual. Lo importante es que `write!` funciona como `format!`, pero escribe el texto en `f`. Con esto, `println!(\"{e}\")` muestra «saldo insuficiente». Funciona, pero es repetitivo, y por eso existe una biblioteca que lo escribe por ti.",
      },
      {
        type: "term",
        term: "Macro derive",
        definition: "código que genera más código a partir de una anotación `#[derive(...)]`. Ya usaste `Debug`; las bibliotecas pueden agregar las suyas, como `Error` de thiserror.",
      },
      { type: "h2", text: "thiserror: el mismo enum, sin repetir" },
      {
        type: "code",
        lang: "rust",
        code: `use thiserror::Error;

#[derive(Debug, Error)]
pub enum ErrorConfig {
    #[error("no se pudo leer el archivo: {0}")]
    Io(#[from] std::io::Error),
    #[error("puerto inválido: {0}")]
    Puerto(#[from] std::num::ParseIntError),
    #[error("falta la clave {0}")]
    Falta(String),
}
pub fn leer_puerto(ruta: &str) -> Result<u16, ErrorConfig> {
    let texto = std::fs::read_to_string(ruta)?;   // io::Error → ErrorConfig::Io
    Ok(texto.trim().parse()?)                      // ParseIntError → ErrorConfig::Puerto
}`,
      },
      {
        type: "p",
        text: "`#[error(\"...\")]` define el mensaje de cada variante; `{0}` es el dato que lleva adentro. `#[from]` genera la conversión desde el error original. Gracias a eso, `?` transforma solo un `io::Error` en `ErrorConfig::Io`. Quien llama puede hacer `match` y reaccionar a cada caso.",
      },
      {
        type: "term",
        term: "From",
        definition: "un trait que define cómo convertir un tipo en otro. El operador `?` lo usa para transformar el error que recibe en el tipo de error que devuelve tu función.",
      },
      {
        type: "check",
        question: "Quitas el `#[from]` de la variante `Io` y compilas. ¿Qué línea deja de compilar y por qué?",
        options: [
          "La de `parse()?`, porque los errores de número se convertían pasando por la variante `Io`.",
          "La de `read_to_string(ruta)?`: `?` ya no sabe convertir un `io::Error` en `ErrorConfig`.",
          "Ninguna: `?` convierte cualquier error en cualquier otro, tenga o no `#[from]` la variante.",
        ],
        answer: 1,
        explanation: "`?` necesita una conversión `From` del error recibido al error de la función. Sin `#[from]`, esa conversión no existe para `io::Error`, así que tendrías que escribir `.map_err(ErrorConfig::Io)?`.",
      },
      { type: "h2", text: "anyhow: para la aplicación final" },
      {
        type: "p",
        text: "En el `main` de una aplicación o una herramienta de consola, casi nunca haces `match` sobre los errores: los muestras y terminas. Ahí brilla **anyhow**: su tipo `anyhow::Result` acepta cualquier error y `with_context` agrega una frase que explica qué estabas haciendo.",
      },
      {
        type: "code",
        lang: "rust",
        code: `use anyhow::{Context, Result};

fn main() -> Result<()> {
    let ruta = "config/puerto.txt";
    let puerto = leer_puerto(ruta).with_context(|| format!("leyendo {ruta}"))?;
    println!("escuchando en {puerto}");
    Ok(())
}
// Si falla, se ve algo así:
// Error: leyendo config/puerto.txt
//
// Caused by:
//     0: no se pudo leer el archivo: No such file or directory (os error 2)`,
      },
      {
        type: "compare",
        caption: "Cuándo usar cada biblioteca",
        columns: ["thiserror", "anyhow"],
        rows: [
          { label: "Para qué", values: ["Bibliotecas y capas de dominio", "Aplicaciones, `main`, herramientas de consola"] },
          { label: "Quien llama…", values: ["…hace `match` sobre cada variante", "…muestra el error y termina"] },
          { label: "Lo que aporta", values: ["Mensajes y `From` generados", "Un error para todo y contexto legible"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "No pongas `anyhow::Result` en la API pública de una biblioteca: quien la use no podrá distinguir los errores. La combinación habitual es la del ejemplo: el módulo de dominio expone un enum con thiserror y el binario usa anyhow para agregar contexto.",
      },
      {
        type: "check",
        question: "Escribes una biblioteca de pagos que usarán otros equipos. Necesitan saber si un pago falló por saldo o por tarjeta vencida para mostrar mensajes distintos. ¿Qué eliges para el error?",
        options: [
          "Un enum con thiserror, para que puedan hacer `match` sobre cada causa.",
          "`anyhow::Error`, porque acepta cualquier error y lo muestra con contexto.",
          "Un `String` con el mensaje, para que lo comparen con `==`.",
        ],
        answer: 0,
        explanation: "Quienes usan la biblioteca necesitan distinguir casos, y un enum se lo permite con ayuda del compilador. Comparar textos es frágil: cambias una coma y el código de otros deja de funcionar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes modelar datos y fallos. Ahora toca trabajar con muchos datos a la vez: listas, diccionarios y conjuntos, y cómo elegir la colección correcta para cada problema.",
      },
    ],
    keyTakeaways: [
      "Un enum de error permite que quien llama reaccione distinto a cada causa.",
      "`Display` da el mensaje legible; thiserror lo genera con `#[error]` y `#[from]`.",
      "`?` convierte errores usando `From`.",
      "thiserror para bibliotecas y dominio; anyhow con `with_context` para la aplicación final.",
    ],
  },
  // ───────────────────────── Colecciones y abstracciones ─────────────────────────
  {
    slug: "rust-colecciones-vec-hashmap-y-btreemap",
    title: "Colecciones: Vec, HashMap y BTreeMap",
    summary: "Elige la colección correcta: Vec para listas, HashMap para buscar por clave, BTreeMap para mantener orden, y la API entry para contar y agrupar.",
    skillId: "rust",
    level: "intermedio",
    minutes: 9,
    module: "Colecciones y abstracciones",
    objective: "elegir entre `Vec`, `HashMap`, `BTreeMap`, conjuntos y `VecDeque`, y contar o agrupar datos con la API `entry`.",
    blocks: [
      {
        type: "p",
        text: "Recibes las reseñas de una app de delivery y quieres saber cuántas veces aparece cada palabra. Con una lista tendrías que recorrerla entera cada vez para buscar si la palabra ya estaba: con miles de palabras, se vuelve lentísimo. Lo que necesitas es una estructura donde buscar por palabra sea instantáneo.",
      },
      {
        type: "term",
        term: "HashMap",
        definition: "una colección de pares clave → valor, como un diccionario: buscas por la clave y obtienes el valor casi al instante, sin recorrer todo. No guarda ningún orden.",
      },
      {
        type: "term",
        term: "BTreeMap",
        definition: "igual que un HashMap, pero mantiene las claves ordenadas. Buscar es un poco más lento, a cambio de poder recorrer en orden o pedir la clave más chica.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `Vec` es una fila de casilleros numerados: perfecto si sabes el número. Un `HashMap` es un guardarropa con tickets: entregas el ticket y te dan tu abrigo al momento, aunque los abrigos estén colgados sin orden. Un `BTreeMap` es una agenda alfabética: buscar te lleva un poquito más, pero puedes recorrerla de la A a la Z.",
      },
      { type: "h2", text: "Contar y agrupar con entry" },
      {
        type: "code",
        lang: "rust",
        code: `use std::collections::{BTreeMap, HashMap};

fn main() {
    let texto = "rico rápido rico caro rápido rico";
    let mut cuenta: HashMap<&str, u32> = HashMap::new();
    for palabra in texto.split_whitespace() {
        *cuenta.entry(palabra).or_insert(0) += 1;   // crea en 0 si no existe y suma
    }
    let mut por_largo: BTreeMap<usize, Vec<&str>> = BTreeMap::new();
    for palabra in texto.split_whitespace() {
        por_largo.entry(palabra.chars().count()).or_default().push(palabra);
    }
    println!("{:?}", cuenta.get("rico"));           // Some(3)
    println!("{por_largo:?}");                      // ordenado por largo
}`,
      },
      {
        type: "p",
        text: "`entry(palabra)` busca la clave una sola vez y te da su lugar. `or_insert(0)` lo crea con 0 si no existía, y el `*... += 1` suma sobre el valor guardado. `or_default()` hace lo mismo con el valor por defecto del tipo: para un `Vec`, una lista vacía. Por último, `get` devuelve un `Option`, porque la clave puede no estar.",
      },
      {
        type: "check",
        question: "Imprimes un `HashMap` dos veces en dos ejecuciones distintas del programa y las claves salen en otro orden. ¿Es un bug?",
        options: [
          "Sí: el `HashMap` perdió datos entre una ejecución y otra, y reordenó las claves que quedaron.",
          "No: `HashMap` no garantiza orden. Para un orden estable, usa `BTreeMap` u ordena las claves.",
          "Sí: hay que llamar a `sort()` sobre el `HashMap` después de insertar las claves para fijar el orden.",
        ],
        answer: 1,
        explanation: "El orden de un `HashMap` depende de cómo se distribuyen las claves internamente y puede cambiar entre ejecuciones. Para salidas ordenadas o reproducibles, usa `BTreeMap`.",
      },
      { type: "h2", text: "Qué colección elegir" },
      {
        type: "compare",
        caption: "Las colecciones de la biblioteca estándar y su uso típico",
        columns: ["Para qué sirve", "Ejemplo real"],
        rows: [
          { label: "`Vec<T>`", values: ["Lista en orden; la opción por defecto", "Los productos de un carrito"] },
          { label: "`HashMap<K, V>`", values: ["Buscar rápido por clave", "Stock por código de producto"] },
          { label: "`BTreeMap<K, V>`", values: ["Claves ordenadas, rangos, mínimo", "Turnos por horario"] },
          { label: "`HashSet` / `BTreeSet`", values: ["Valores sin repetir", "Clientes únicos del día"] },
          { label: "`VecDeque<T>`", values: ["Fila: entrar por atrás, salir por adelante", "Pedidos en espera de cocina"] },
        ],
      },
      {
        type: "p",
        text: "Un `Vec` también tiene métodos que vas a usar todo el tiempo: `push` agrega al final, `pop` saca el último y devuelve un `Option`, `sort` o `sort_unstable` ordenan, `dedup` quita repetidos consecutivos y `last_mut` presta el último elemento para modificarlo. Las tuplas se ordenan por su primer elemento y, si empatan, por el siguiente.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Acceder con `lista[10]` cuando la lista tiene 3 elementos provoca un panic. Si la posición viene de un usuario o de otro sistema, usa `lista.get(10)`, que devuelve `None` en lugar de detener el programa. Con los mapas pasa lo mismo: `mapa[\"x\"]` hace panic si la clave no existe; `mapa.get(\"x\")` no.",
      },
      {
        type: "try",
        prompt: "Te llegan los emails de las compras del día, con repetidos. Quieres mostrarlos sin repetir y en orden alfabético. ¿Qué colección usarías y por qué?",
        answer: "Un `BTreeSet<String>` (o `BTreeSet<&str>`): un conjunto descarta los repetidos solo y la versión `BTree` los mantiene ordenados. Insertas cada email con `insert` y al recorrerlo ya salen en orden alfabético.",
      },
      {
        type: "check",
        question: "Una cocina recibe pedidos y debe prepararlos en el orden en que llegaron: entran por un extremo y salen por el otro. ¿Qué colección encaja mejor?",
        options: [
          "`VecDeque`, que agrega al final y saca del principio de forma eficiente.",
          "`HashMap`, porque es la más rápida para guardar y buscar pedidos por número.",
          "`BTreeSet`, porque mantiene los pedidos ordenados a medida que van llegando.",
        ],
        answer: 0,
        explanation: "Es una fila: `push_back` para los que llegan y `pop_front` para el siguiente a preparar. `BTreeSet` ordena por valor, no por llegada, y descartaría pedidos iguales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para recorrer colecciones has usado bucles `for`. Rust tiene una forma más expresiva y tan rápida como un bucle: los iteradores, con `map`, `filter` y `collect`.",
      },
    ],
    keyTakeaways: [
      "`Vec` es la colección por defecto; `HashMap` busca por clave sin orden y `BTreeMap` mantiene las claves ordenadas.",
      "La API `entry` con `or_insert` u `or_default` cuenta y agrupa con una sola búsqueda.",
      "Los conjuntos descartan repetidos y `VecDeque` sirve para filas.",
      "`get` devuelve `Option`; indexar con `[]` hace panic si no existe.",
    ],
    practice: ["rust-agrupar-anagramas", "rust-fusionar-intervalos"],
  },
  {
    slug: "rust-iteradores-sin-bucles",
    title: "Iteradores: transformar datos sin bucles",
    summary: "Encadena map, filter, sum y collect para transformar colecciones, elige entre iter, iter_mut e into_iter y entiende por qué son perezosos.",
    skillId: "rust",
    level: "intermedio",
    minutes: 9,
    module: "Colecciones y abstracciones",
    objective: "transformar y resumir colecciones encadenando adaptadores de iteradores, y elegir entre `iter`, `iter_mut` e `into_iter`.",
    blocks: [
      {
        type: "p",
        text: "Tienes los pedidos del día y quieres el total facturado de los que están pagados. Con un `for` creas una variable acumuladora, recorres, preguntas con `if` y sumas. Funciona, pero cada reporte nuevo repite la misma estructura y es fácil equivocarse con un índice o con la variable. ¿Y si pudieras describir *qué* quieres en lugar de *cómo* recorrer?",
      },
      {
        type: "term",
        term: "Iterador",
        definition: "algo que entrega los elementos de una secuencia de a uno. Sobre él se encadenan operaciones como «quédate con estos» o «transforma cada uno».",
      },
      {
        type: "term",
        term: "Closure",
        definition: "una función corta sin nombre que se escribe en el lugar: `|p| p.total` recibe `p` y devuelve su total. La lección de closures la verá a fondo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cinta transportadora en una fábrica. Los pedidos pasan de a uno: una estación descarta los no pagados (`filter`), la siguiente saca el total (`map`) y la última los suma (`sum`). Lo curioso: la cinta no se mueve hasta que alguien al final pide el resultado. Así funcionan los iteradores de Rust.",
      },
      { type: "h2", text: "Encadenar operaciones" },
      {
        type: "code",
        lang: "rust",
        code: `struct Pedido { cliente: String, total: u32, pagado: bool }

fn reporte(pedidos: &[Pedido]) {
    let facturado: u32 = pedidos.iter().filter(|p| p.pagado).map(|p| p.total).sum();
    let grandes: Vec<&str> = pedidos.iter()
        .filter(|p| p.total > 10_000)
        .map(|p| p.cliente.as_str())
        .collect();                                     // junta el resultado en un Vec
    let mayor = pedidos.iter().max_by_key(|p| p.total); // Option<&Pedido>
    let (pagados, pendientes): (Vec<&Pedido>, Vec<&Pedido>) =
        pedidos.iter().partition(|p| p.pagado);
    println!("{facturado} {grandes:?} {}", pagados.len() + pendientes.len());
    if let Some(p) = mayor { println!("mayor compra: {}", p.cliente); }
}`,
      },
      {
        type: "p",
        text: "Lee la primera línea de izquierda a derecha: recorre los pedidos, quédate con los pagados, toma su total y súmalos. `collect()` junta los resultados en la colección que indicas en el tipo, aquí un `Vec<&str>`. `max_by_key` devuelve el elemento con el valor más alto, como `Option`, porque la lista podría estar vacía. `partition` separa en dos listas según una condición.",
      },
      {
        type: "check",
        question: "Escribes `pedidos.iter().map(|p| p.total * 2);` y no haces nada más con el resultado. ¿Qué pasa?",
        options: [
          "Se duplican los totales de todos los pedidos dentro del `Vec` original.",
          "Nada: los iteradores son perezosos y no trabajan hasta que algo los consume.",
          "El programa hace panic porque el resultado del `map` no se guardó en ninguna variable.",
        ],
        answer: 1,
        explanation: "`map` solo describe la transformación. Sin un consumidor al final, la cinta nunca se mueve. Rust muestra una advertencia: «iterators are lazy and do nothing unless consumed».",
      },
      { type: "h2", text: "iter, iter_mut e into_iter" },
      {
        type: "p",
        text: "Hay tres formas de recorrer una colección y corresponden a lo que ya sabes de ownership: prestar para leer, prestar para modificar o entregar la propiedad.",
      },
      {
        type: "compare",
        caption: "Las tres formas de recorrer un Vec",
        columns: ["Qué entrega", "¿Sigue disponible la colección?"],
        rows: [
          { label: "`v.iter()`", values: ["`&T`: préstamos para leer", "Sí"] },
          { label: "`v.iter_mut()`", values: ["`&mut T`: préstamos para modificar", "Sí, ya modificada"] },
          { label: "`v.into_iter()` o `for x in v`", values: ["`T`: cada elemento, con propiedad", "No: se consumió"] },
        ],
      },
      {
        type: "code",
        lang: "rust",
        code: `fn main() {
    let mut precios = vec![1000, 2500, 400];
    for p in precios.iter_mut() { *p += 100; }          // modifica en el lugar
    for (i, p) in precios.iter().enumerate() {          // enumerate: posición y valor
        println!("#{i}: {p}");
    }
    let textos = vec!["10", "20", "x"];
    let numeros: Result<Vec<u32>, _> = textos.iter().map(|t| t.parse::<u32>()).collect();
    println!("{numeros:?}");                            // Err: "x" no es un número
}`,
      },
      {
        type: "p",
        text: "El último ejemplo muestra un truco valioso: `collect` puede armar un `Result<Vec<_>, _>`. Si todos los textos se convierten bien, obtienes `Ok` con la lista; con el primer error, se detiene y te devuelve ese `Err`. El `_` en el tipo le pide a Rust que deduzca esa parte solo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los iteradores no son más lentos que un bucle: el compilador fusiona toda la cadena en un único bucle optimizado, y muchas veces hasta elimina las comprobaciones de límites que haría un acceso con índice. En Rust, legibilidad y velocidad van juntas.",
      },
      {
        type: "try",
        prompt: "Con una lista `edades: Vec<u32>`, escribe una cadena que cuente cuántas personas son mayores de 17.",
        answer: "`let mayores = edades.iter().filter(|e| **e > 17).count();`. El doble `*` aparece porque `iter()` entrega `&u32` y `filter` presta cada elemento otra vez; también puedes escribir `.filter(|&&e| e > 17)`. `count()` es el consumidor que cuenta lo que pasa el filtro.",
      },
      {
        type: "check",
        question: "Haces `for p in pedidos { ... }` con `pedidos: Vec<Pedido>` y después intentas usar `pedidos.len()`. El compilador se queja. ¿Por qué?",
        options: [
          "Porque `for` sobre el `Vec` usa `into_iter` y lo consume; recorre `&pedidos` para seguir usándolo.",
          "Porque `len()` no existe en los `Vec`: para saber cuántos elementos hay se usa `count()`.",
          "Porque dentro del `for` no se puede leer `p` sin clonarlo, y eso deja el `Vec` bloqueado.",
        ],
        answer: 0,
        explanation: "`for x in v` entrega cada elemento con propiedad, así que el `Vec` se mueve al bucle. Si solo necesitas leer, `for p in &pedidos` presta la lista y la deja disponible.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Has usado `sum`, `max` y `collect` con tipos muy distintos. ¿Cómo sabe Rust que esos tipos se pueden sumar, comparar o juntar? La respuesta son los traits, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Los iteradores describen qué hacer con los datos: `filter`, `map`, `sum`, `collect` y muchos más.",
      "Son perezosos: no hacen nada hasta que un consumidor los recorre.",
      "`iter` presta, `iter_mut` presta para modificar e `into_iter` consume la colección.",
      "`collect` puede armar un `Vec`, un `HashMap` o un `Result` que se detiene en el primer error.",
    ],
    practice: ["rust-cache-lru"],
  },
  {
    slug: "rust-traits-comportamiento-compartido",
    title: "Traits: comportamiento compartido",
    summary: "Define capacidades comunes con traits, impleméntalas para tus tipos, agrega métodos por defecto y conecta tus tipos con Display y From.",
    skillId: "rust",
    level: "intermedio",
    minutes: 9,
    module: "Colecciones y abstracciones",
    objective: "definir un trait, implementarlo para varios tipos e integrar tus tipos con los traits estándar `Display` y `From`.",
    blocks: [
      {
        type: "p",
        text: "Tu app avisa a los clientes que su pedido salió. Algunos prefieren email, otros SMS y otros notificaciones push. Cada canal se envía de forma distinta, pero el resto del programa no debería preocuparse por eso: solo quiere decir «avisa a este cliente». Necesitas una forma de expresar «todo lo que sepa enviar un mensaje».",
      },
      {
        type: "term",
        term: "Trait",
        definition: "un conjunto de métodos que un tipo se compromete a tener, como un contrato. Cualquier tipo que lo implemente puede usarse donde se pide ese trait.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el enchufe de la pared. No le importa si conectas una heladera o un cargador: cualquier aparato con la ficha correcta funciona. El trait es la forma de la ficha; cada tipo que lo implementa es un aparato distinto. A diferencia de los enchufes, en Rust puedes agregarle una ficha nueva a un aparato que ya existía.",
      },
      { type: "h2", text: "Definir e implementar un trait" },
      {
        type: "code",
        lang: "rust",
        code: `trait Notificador {
    fn enviar(&self, destino: &str, mensaje: &str) -> Result<(), String>;
    fn canal(&self) -> &str { "genérico" }       // método por defecto
}
struct Email { remitente: String }
struct Sms;                                      // sin campos: solo aporta comportamiento`,
      },
      {
        type: "p",
        text: "El trait declara qué métodos existen. `enviar` no tiene cuerpo: cada tipo que implemente el trait debe escribirlo. `canal` sí lo tiene: es un **método por defecto**, que se hereda tal cual o se reemplaza. Ahora, las implementaciones:",
      },
      {
        type: "code",
        lang: "rust",
        code: `impl Notificador for Email {
    fn enviar(&self, destino: &str, mensaje: &str) -> Result<(), String> {
        if !destino.contains('@') { return Err(format!("{destino} no es un email")); }
        println!("{} → {destino}: {mensaje}", self.remitente);
        Ok(())
    }
    fn canal(&self) -> &str { "email" }          // reemplaza el de por defecto
}
impl Notificador for Sms {
    fn enviar(&self, destino: &str, m: &str) -> Result<(), String> { println!("SMS {destino}: {m}"); Ok(()) }
}`,
      },
      {
        type: "p",
        text: "Cada `impl Notificador for Tipo` cumple el contrato para un tipo. `Sms` solo escribe `enviar` y hereda `canal`, que devolverá «genérico»; `Email` reemplaza `canal` con su propia versión. Desde ahora, cualquier código que necesite «algo que envíe mensajes» puede recibir un `Email` o un `Sms`.",
      },
      {
        type: "check",
        question: "Creas `struct Push;` y escribes `impl Notificador for Push {}`, sin métodos. ¿Qué pasa?",
        options: [
          "Compila: `Push` hereda todos los métodos del trait, incluso los que no tienen cuerpo.",
          "No compila: falta implementar `enviar`, que no tiene cuerpo por defecto.",
          "Compila, pero `enviar` devuelve siempre `Ok` sin enviar nada al usuario.",
        ],
        answer: 1,
        explanation: "Los métodos sin cuerpo en el trait son obligatorios. El compilador te dice exactamente cuál falta: «missing `enviar` in implementation».",
      },
      { type: "h2", text: "Los traits de la biblioteca estándar" },
      {
        type: "p",
        text: "Casi todo en Rust funciona con traits. `println!(\"{}\")` pide `Display`; `==` pide `PartialEq`; `+` pide `Add`; `.clone()` pide `Clone`. Si implementas esos traits para tus tipos, se integran con el lenguaje como si fueran de fábrica.",
      },
      {
        type: "code",
        lang: "rust",
        code: `use std::fmt;
#[derive(Debug, Clone, Copy, PartialEq)]
struct Dinero { centavos: i64 }
impl fmt::Display for Dinero {                     // habilita {} en println!
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "\${}.{:02}", self.centavos / 100, self.centavos.abs() % 100)
    }
}
impl From<i64> for Dinero {                        // habilita Dinero::from(1500) y .into()
    fn from(centavos: i64) -> Self { Dinero { centavos } }
}
fn main() {
    let precio: Dinero = 1999.into();
    println!("{precio}");                           // $19.99
}`,
      },
      {
        type: "p",
        text: "`{:02}` rellena con ceros hasta dos cifras, así 5 centavos se ven como `05`. Al implementar `From<i64>`, Rust te regala `Into`: por eso funciona `1999.into()` cuando el tipo de destino está claro. Así trabaja también `?` con los errores, como viste en la lección anterior.",
      },
      {
        type: "callout",
        tone: "info",
        text: "**La regla del huérfano:** solo puedes implementar un trait para un tipo si el trait o el tipo son de tu crate. No puedes implementar `Display` para `Vec<u8>`, porque ninguno es tuyo. La salida es envolverlo en un tipo propio, `struct Bytes(Vec<u8>);`, e implementar el trait para ese envoltorio. A esto se le llama *patrón newtype*.",
      },
      {
        type: "try",
        prompt: "Agrega al trait `Notificador` un método por defecto `fn enviar_a_todos(&self, destinos: &[&str], mensaje: &str) -> usize` que envíe a cada destino y devuelva cuántos envíos salieron bien.",
        answer: "Una forma: `fn enviar_a_todos(&self, destinos: &[&str], mensaje: &str) -> usize { destinos.iter().filter(|d| self.enviar(d, mensaje).is_ok()).count() }`. Al ser un método por defecto, `Email`, `Sms` y cualquier canal futuro lo tienen sin escribir nada más.",
      },
      {
        type: "check",
        question: "Quieres que `println!(\"{pedido}\")` muestre un pedido de forma amigable para el cliente. ¿Qué haces?",
        options: [
          "Agregar `#[derive(Display)]` al struct `Pedido`.",
          "Implementar el trait `fmt::Display` para `Pedido`.",
          "Usar `{:?}`, que es lo mismo pero más corto de escribir.",
        ],
        answer: 1,
        explanation: "`Display` no se puede derivar con la biblioteca estándar, porque Rust no puede adivinar cómo quieres mostrar tu tipo a un usuario. `{:?}` usa `Debug`, pensado para programadores, no para clientes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes varios tipos con el mismo trait. ¿Cómo escribes una función que acepte cualquiera de ellos, o una lista que mezcle emails y SMS? Eso es lo que resuelven los genéricos y `dyn`, en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un trait es un contrato de métodos que varios tipos pueden implementar.",
      "Los métodos sin cuerpo son obligatorios; los que tienen cuerpo son por defecto.",
      "Implementar `Display`, `From` o `PartialEq` integra tus tipos con el lenguaje.",
      "La regla del huérfano se resuelve envolviendo el tipo ajeno en uno propio (newtype).",
    ],
  },
  {
    slug: "rust-genericos-impl-y-dyn",
    title: "Genéricos, impl Trait y dyn Trait",
    summary: "Escribe funciones que sirven para muchos tipos con genéricos y bounds, entiende la monomorfización y usa dyn Trait para mezclar tipos distintos.",
    skillId: "rust",
    level: "intermedio",
    minutes: 9,
    module: "Colecciones y abstracciones",
    objective: "escribir funciones genéricas con restricciones de traits y decidir entre despacho estático (`impl Trait`) y dinámico (`dyn Trait`).",
    blocks: [
      {
        type: "p",
        text: "Necesitas una función que encuentre el mayor de una lista. Hoy son precios `u32`, mañana fechas, pasado mañana puntajes `f64`. Escribir tres funciones iguales que solo cambian en el tipo es tedioso y peligroso: si arreglas un bug en una, te olvidas de las otras. Quieres escribirla una sola vez para «cualquier tipo que se pueda comparar».",
      },
      {
        type: "term",
        term: "Genérico",
        definition: "un tipo de comodín, como `T`, que se reemplaza por un tipo concreto cuando usas la función. Permite escribir código que sirve para muchos tipos.",
      },
      {
        type: "term",
        term: "Bound (restricción)",
        definition: "lo que le exiges a un genérico, escrito como `T: PartialOrd`: «sirve cualquier `T` que se pueda comparar».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un genérico es como un molde de galletas que sirve para cualquier masa, con una condición escrita en el molde: «la masa tiene que poder hornearse». Esa condición es el bound. El compilador revisa cada masa que le pasas y rechaza la que no cumple, antes de prender el horno.",
      },
      { type: "h2", text: "Funciones genéricas con bounds" },
      {
        type: "code",
        lang: "rust",
        code: `fn mayor<T: PartialOrd + Copy>(lista: &[T]) -> Option<T> {
    let mut max = *lista.first()?;
    for &x in lista {
        if x > max { max = x; }
    }
    Some(max)
}
fn main() {
    println!("{:?}", mayor(&[1200, 400, 3100]));    // Some(3100)
    println!("{:?}", mayor(&[4.5, 9.1, 2.0]));      // Some(9.1)
    println!("{:?}", mayor::<u8>(&[]));             // None
}`,
      },
      {
        type: "p",
        text: "`<T: PartialOrd + Copy>` declara el genérico y sus exigencias: que se pueda comparar con `>` y copiar. `lista.first()?` toma el primer elemento o devuelve `None` si la lista está vacía, y `for &x in lista` copia cada elemento en `x`. Si intentas llamar a `mayor` con un tipo que no se compara, el compilador lo rechaza en la llamada. En el último ejemplo, `::<u8>` indica el tipo a mano, porque con una lista vacía Rust no puede deducirlo.",
      },
      {
        type: "term",
        term: "Monomorfización",
        definition: "lo que hace el compilador con los genéricos: crea una copia especializada de la función para cada tipo concreto que usas, como si la hubieras escrito a mano.",
      },
      {
        type: "p",
        text: "Gracias a la monomorfización, el código genérico es tan rápido como el escrito para un tipo concreto. El costo está en la compilación: más tiempo y un ejecutable algo más grande. Hay una forma corta de escribir genéricos en parámetros, `impl Trait`: `fn avisar(n: &impl Notificador)` equivale a `fn avisar<N: Notificador>(n: &N)`.",
      },
      {
        type: "check",
        question: "Llamas a `mayor` con una lista de un struct `Cliente` que no implementa `PartialOrd`. ¿Qué pasa?",
        options: [
          "Compila y compara los clientes por su primer campo, como en un struct derivado.",
          "No compila: `Cliente` no cumple el bound `PartialOrd`, y el error lo indica.",
          "Compila, pero hace panic al comparar el primer par de clientes de la lista.",
        ],
        answer: 1,
        explanation: "Los bounds se verifican en compilación. Si quieres comparar clientes, implementas o derivas `PartialOrd` para `Cliente`, y ahí decides cómo se ordenan.",
      },
      { type: "h2", text: "dyn Trait: mezclar tipos distintos" },
      {
        type: "p",
        text: "Los genéricos resuelven un tipo por llamada. Pero ¿y si quieres una lista con emails **y** SMS a la vez, o elegir el canal según la configuración mientras el programa corre? Para eso existe `dyn Trait`: «algún tipo que implementa este trait, que sabremos al ejecutar».",
      },
      {
        type: "code",
        lang: "rust",
        code: `fn canales(usar_sms: bool) -> Vec<Box<dyn Notificador>> {
    let mut lista: Vec<Box<dyn Notificador>> =
        vec![Box::new(Email { remitente: "avisos@tienda.com".to_string() })];
    if usar_sms {
        lista.push(Box::new(Sms));
    }
    lista
}
fn avisar_a_todos(destino: &str) {
    for canal in canales(true) {
        let _ = canal.enviar(destino, "Tu pedido salió");   // let _ = ignora el Result a propósito
    }
}`,
      },
      {
        type: "p",
        text: "Cada elemento puede ser de un tipo distinto y de tamaño distinto, así que se guarda en una `Box`: una caja en el heap de tamaño fijo que apunta al valor. Al llamar a `enviar`, Rust busca en una pequeña tabla cuál es el método del tipo real. Ese salto cuesta un poquito y evita algunas optimizaciones, pero da mucha flexibilidad.",
      },
      {
        type: "compare",
        caption: "Despacho estático frente a dinámico",
        columns: ["Genéricos / impl Trait", "dyn Trait"],
        rows: [
          { label: "Cuándo se elige el tipo", values: ["Al compilar", "Al ejecutar"] },
          { label: "Mezclar tipos en una lista", values: ["No", "Sí, con `Box<dyn Trait>`"] },
          { label: "Velocidad", values: ["Máxima: llamada directa", "Un pequeño salto por llamada"] },
          { label: "Uso típico", values: ["Funciones utilitarias, código caliente", "Plugins, canales, configuración"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "No todo trait puede usarse como `dyn`. Si tiene métodos genéricos o que devuelven `Self`, el compilador dirá que no es *dyn compatible*. Si te pasa, considera si de verdad necesitas mezclar tipos o si alcanza con un genérico o un enum.",
      },
      {
        type: "check",
        question: "Tu sistema lee de un archivo de configuración qué canales de aviso activar. ¿Qué enfoque encaja?",
        options: [
          "Un genérico `<N: Notificador>`, porque es más rápido y el compilador elige el canal al leer el archivo.",
          "`Vec<Box<dyn Notificador>>`: los tipos concretos se conocen al ejecutar y pueden ser varios.",
          "Escribir una función distinta para cada combinación posible de canales y elegirla con un `match`.",
        ],
        answer: 1,
        explanation: "Cuando la elección depende de datos que llegan al ejecutar y necesitas mezclar tipos, `dyn Trait` es la herramienta. El pequeño costo por llamada es irrelevante frente a enviar un email.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora usaste closures como `|p| p.total` sin pensar mucho. En la próxima lección vas a ver cómo capturan variables, por qué existen tres traits para ellas y qué hace la palabra `move`.",
      },
    ],
    keyTakeaways: [
      "Los genéricos con bounds como `T: PartialOrd` escriben una función para muchos tipos.",
      "La monomorfización los hace tan rápidos como el código escrito a mano.",
      "`impl Trait` en un parámetro es una forma corta de escribir un genérico.",
      "`dyn Trait` en una `Box` permite mezclar tipos elegidos al ejecutar, con un pequeño costo por llamada.",
    ],
  },
];

export default lessons;
