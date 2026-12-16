import type { Track } from "../types";

const track: Track = {
  slug: "rust",
  title: "Rust de cero a producción",
  description:
    "Domina Rust paso a paso: Cargo, ownership y borrowing, lifetimes, traits, errores, iteradores, smart pointers, concurrencia sin miedo, async con Tokio, unsafe y FFI, testing, rendimiento y seguridad.",
  kind: "tecnologia",
  icon: "🦀",
  skillIds: ["rust"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "rust-cargo-y-herramientas",
      title: "Cargo, rustup y el ecosistema de herramientas",
      summary:
        "Instala Rust con rustup, crea proyectos con Cargo, entiende Cargo.toml, ediciones, perfiles, features y workspaces, y usa clippy y rustfmt.",
      skillId: "rust",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Rust promete algo que parecía imposible: el rendimiento y el control de C y C++ con **seguridad de memoria garantizada en compilación**, sin recolector de basura. El precio es una curva de aprendizaje inicial, sobre todo con el borrow checker. La buena noticia es que el ecosistema de herramientas es de los mejores que existen, y aprenderlo primero te hará mucho más productivo.",
        },
        { type: "h2", text: "rustup: el gestor de toolchains" },
        {
          type: "p",
          text: "`rustup` instala y actualiza el compilador (`rustc`), Cargo y la biblioteca estándar. Rust publica una versión estable cada seis semanas con garantía de compatibilidad hacia atrás, así que actualizar con `rustup update` es rutina. También gestiona canales (`stable`, `beta`, `nightly`), componentes como `clippy` o `rust-src`, y targets para compilación cruzada.",
        },
        {
          type: "code",
          lang: "bash",
          code: `rustup update                          # última versión estable
rustup component add clippy rustfmt    # linter y formateador
rustup target add x86_64-unknown-linux-musl   # target para binarios estáticos

cargo new inventario          # binario (src/main.rs)
cargo new --lib dominio       # biblioteca (src/lib.rs)
cd inventario
cargo run                     # compila y ejecuta en modo debug
cargo check                   # solo verifica tipos y préstamos: el ciclo más rápido
cargo build --release         # binario optimizado en target/release/
cargo test                    # tests unitarios, de integración y de documentación
cargo clippy -- -D warnings   # cientos de lints; falla si hay avisos
cargo fmt                     # estilo oficial
cargo doc --open              # documentación de tu crate y sus dependencias`,
        },
        { type: "h2", text: "Cargo.toml y Cargo.lock" },
        {
          type: "code",
          lang: "toml",
          code: `[package]
name = "inventario"
version = "0.1.0"
edition = "2021"
rust-version = "1.80"        # versión mínima de Rust soportada (MSRV)

[dependencies]
serde = { version = "1", features = ["derive"] }
tokio = { version = "1", features = ["rt-multi-thread", "macros"] }
thiserror = "2"

[dev-dependencies]
proptest = "1"               # solo para tests

[profile.release]
lto = "thin"
codegen-units = 1
panic = "abort"`,
        },
        {
          type: "p",
          text: "Las versiones usan **semver** con requisitos de tipo caret por defecto: `\"1\"` acepta cualquier `1.x.y`. `Cargo.lock` fija las versiones exactas resueltas; comitéalo siempre en aplicaciones (y hoy también se recomienda en bibliotecas, para builds de CI reproducibles). `cargo update` actualiza dentro de los rangos permitidos y `cargo tree` muestra el árbol de dependencias, útil para descubrir duplicados.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Las **ediciones** (2015, 2018, 2021, 2024) permiten cambios incompatibles en la sintaxis sin romper el ecosistema: cada crate declara la suya y crates de ediciones distintas se enlazan sin problema. La edición 2024 se estabilizó con Rust 1.85; los ejercicios de esta ruta usan 2021, que sigue siendo muy común. `cargo fix --edition` migra la mayor parte automáticamente.",
        },
        { type: "h2", text: "Features, perfiles y workspaces" },
        {
          type: "list",
          items: [
            "Las **features** activan código opcional en compilación (`#[cfg(feature = \"json\")]`). Son aditivas: activar una nunca debería romper otra.",
            "Los **perfiles** (`dev`, `release`, y los que definas) controlan optimización, información de depuración, LTO y comportamiento ante overflow.",
            "Un **workspace** agrupa varios crates con un único `Cargo.lock` y un directorio `target/` compartido: ideal para separar dominio, API y CLI.",
            "Un crate puede tener un `lib.rs` y varios binarios en `src/bin/`, todos compartiendo la biblioteca.",
          ],
        },
        {
          type: "code",
          lang: "toml",
          code: `# Cargo.toml en la raíz del repositorio
[workspace]
members = ["crates/dominio", "crates/api", "crates/cli"]
resolver = "2"

[workspace.dependencies]
serde = { version = "1", features = ["derive"] }   # versiones centralizadas`,
        },
        { type: "h2", text: "El editor y el compilador como mentores" },
        {
          type: "p",
          text: "Instala **rust-analyzer** en tu editor: autocompletado, tipos inferidos en línea, refactorizaciones y errores mientras escribes. Y lee los mensajes de `rustc` completos: suelen explicar el problema, señalar las líneas implicadas y proponer la corrección. Con `rustc --explain E0382` obtienes una explicación extendida de cualquier código de error.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Configura CI con `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings` y `cargo test`. Clippy detecta desde clones innecesarios hasta patrones con bugs sutiles, y aplicarlo desde el primer día evita discusiones de estilo en las revisiones.",
        },
      ],
      keyTakeaways: [
        "`rustup` gestiona versiones y componentes; Rust estable sale cada seis semanas.",
        "`cargo check` es tu ciclo rápido; `cargo build --release` produce el binario optimizado.",
        "Comitea `Cargo.lock`; las versiones siguen semver con requisitos caret.",
        "Ediciones, features, perfiles y workspaces organizan proyectos grandes sin romper el ecosistema.",
        "rust-analyzer, clippy y rustfmt desde el primer día, también en CI.",
      ],
    },
    {
      slug: "rust-ownership-y-borrowing",
      title: "Ownership y borrowing: el corazón de Rust",
      summary:
        "Entiende las reglas de ownership, los movimientos, Copy y Clone, las referencias & y &mut, los slices y cómo razona el borrow checker.",
      skillId: "rust",
      level: "principiante",
      minutes: 20,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Rust gestiona la memoria sin recolector de basura y sin `free` manual gracias a un sistema de **ownership** verificado en compilación. Entenderlo bien es la diferencia entre pelear contra el compilador y que el compilador trabaje para ti. Las reglas son pocas; sus consecuencias, profundas.",
        },
        { type: "h2", text: "Las tres reglas" },
        {
          type: "list",
          ordered: true,
          items: [
            "Cada valor tiene un único **dueño** (owner): la variable que lo contiene.",
            "Solo puede haber un dueño a la vez; asignar o pasar el valor **mueve** la propiedad.",
            "Cuando el dueño sale de alcance, el valor se libera (se llama a `drop`).",
          ],
        },
        {
          type: "code",
          lang: "rust",
          code: `fn main() {
    let a = String::from("pedido-42"); // a es dueño del buffer en el heap
    let b = a;                          // MOVIMIENTO: ahora b es el dueño
    // println!("{a}");                 // error E0382: borrow of moved value

    let c = b.clone();                  // copia profunda explícita
    consumir(b);                        // b se mueve a la función
    println!("{c}");                    // c sigue siendo válido

    let x = 5;
    let y = x;                          // i32 es Copy: se copia, x sigue válido
    println!("{x} {y}");
} // aquí se libera c; b ya se liberó al terminar consumir

fn consumir(s: String) {
    println!("procesando {s}");
} // s sale de alcance: se libera el String`,
        },
        {
          type: "p",
          text: "Los tipos simples que viven por completo en la pila (enteros, `f64`, `bool`, `char`, tuplas y arreglos de tipos `Copy`) implementan `Copy`: se duplican bit a bit y no hay movimiento. Los tipos que poseen recursos (`String`, `Vec`, `Box`, archivos) no pueden ser `Copy`, porque duplicarlos implicaría dos dueños liberando lo mismo. Para ellos existe `Clone`, una copia profunda **explícita** que hace visible el costo.",
        },
        { type: "h2", text: "Préstamos: & y &mut" },
        {
          type: "p",
          text: "Mover valores a cada función sería incómodo. Las **referencias** permiten usar un valor sin tomar su propiedad. La regla de oro del borrow checker es: en un momento dado puedes tener **muchas referencias compartidas (`&T`) o una sola referencia mutable (`&mut T`)**, nunca ambas. Así es imposible que alguien lea un dato mientras otro lo modifica, lo que elimina en compilación las data races y bugs como invalidar un iterador.",
        },
        {
          type: "code",
          lang: "rust",
          code: `fn total(precios: &[u32]) -> u32 {      // préstamo compartido de un slice
    precios.iter().sum()
}

fn aplicar_descuento(precios: &mut Vec<u32>, pct: u32) {
    for p in precios.iter_mut() {
        *p -= *p * pct / 100;               // * desreferencia
    }
}

fn main() {
    let mut precios = vec![1000, 2500, 400];
    let t = total(&precios);                // presta, no mueve
    aplicar_descuento(&mut precios, 10);    // préstamo exclusivo
    println!("{t} -> {:?}", precios);

    let primero = &precios[0];
    // precios.push(99);                    // error: push pide &mut mientras 'primero' vive
    println!("{primero}");
    precios.push(99);                       // OK: 'primero' ya no se usa (NLL)
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "¿Por qué `push` no puede coexistir con `primero`? Porque `push` puede realocar el buffer del `Vec` y dejar `primero` apuntando a memoria liberada. En C++ eso es comportamiento indefinido; en Rust, un error de compilación. Desde 2018 el borrow checker usa **NLL** (non-lexical lifetimes): un préstamo termina en su último uso, no al final del bloque.",
        },
        { type: "h2", text: "Slices y &str" },
        {
          type: "p",
          text: "Un slice (`&[T]` o `&str`) es una referencia a una porción contigua: un puntero más una longitud. `&str` es la forma idiomática de recibir texto de solo lectura, porque acepta literales, `&String` (por deref coercion) y subcadenas sin copiar. Del mismo modo, prefiere `&[T]` a `&Vec<T>` en los parámetros.",
        },
        {
          type: "code",
          lang: "rust",
          code: `fn dominio(email: &str) -> Option<&str> {
    email.split_once('@').map(|(_, d)| d)  // devuelve un slice del mismo texto
}

let e = String::from("ana@ejemplo.com");
assert_eq!(dominio(&e), Some("ejemplo.com"));
assert_eq!(dominio("sin-arroba"), None);`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Indexar un `&str` por bytes (`&s[0..2]`) hace **panic** si el corte cae en medio de un carácter UTF-8 multibyte, como la `ñ`. Usa `chars()`, `char_indices()` o métodos como `split_once` y `strip_prefix` para operar sobre texto de usuarios.",
        },
        { type: "h2", text: "Cómo dejar de pelear con el borrow checker" },
        {
          type: "list",
          items: [
            "Acota los préstamos: obtén el dato, úsalo y suelta la referencia antes de mutar.",
            "Prefiere devolver valores nuevos o recibir `&mut` a mantener referencias de larga vida.",
            "Usa índices o identificadores en lugar de referencias entre elementos de una misma colección.",
            "Clonar no es pecado cuando el dato es pequeño o se clona una vez; sí lo es en un bucle caliente. Mide.",
            "Si de verdad necesitas varios dueños o mutación compartida, existen `Rc`, `Arc` y `RefCell` (lo verás en la lección de smart pointers).",
          ],
        },
      ],
      keyTakeaways: [
        "Cada valor tiene un único dueño; al salir de alcance se libera automáticamente.",
        "Asignar o pasar un tipo no `Copy` lo mueve; `clone()` hace explícita la copia profunda.",
        "Muchas `&T` o una sola `&mut T`: esta regla elimina data races en compilación.",
        "Recibe `&str` y `&[T]` en parámetros de solo lectura.",
        "Los préstamos terminan en su último uso (NLL): acótalos y el compilador colabora.",
      ],
    },
    {
      slug: "rust-structs-enums-y-pattern-matching",
      title: "Structs, enums y pattern matching",
      summary:
        "Modela dominios con structs y enums con datos, métodos en impl, Option, match exhaustivo, if let, let else y derive de traits comunes.",
      skillId: "rust",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Los tipos de Rust están pensados para que **los estados inválidos sean irrepresentables**. Los structs agrupan datos; los enums representan alternativas que pueden llevar datos distintos; y `match` obliga a tratar todos los casos. Esta combinación, heredada de los lenguajes funcionales, reemplaza a la herencia, a los nulos y a muchos `if` defensivos.",
        },
        { type: "h2", text: "Structs y bloques impl" },
        {
          type: "code",
          lang: "rust",
          code: `#[derive(Debug, Clone, PartialEq)]
pub struct Producto {
    pub sku: String,
    pub nombre: String,
    precio_centavos: u64, // privado: solo se modifica con métodos
}

impl Producto {
    // función asociada (sin self): el "constructor" idiomático
    pub fn new(sku: &str, nombre: &str, precio_centavos: u64) -> Self {
        Self { sku: sku.to_string(), nombre: nombre.to_string(), precio_centavos }
    }

    pub fn precio(&self) -> u64 {          // &self: solo lectura
        self.precio_centavos
    }

    pub fn aplicar_descuento(&mut self, pct: u8) { // &mut self: modifica
        let pct = u64::from(pct.min(100));
        self.precio_centavos -= self.precio_centavos * pct / 100;
    }

    pub fn into_sku(self) -> String {      // self: consume el producto
        self.sku
    }
}`,
        },
        {
          type: "p",
          text: "El tipo de receptor comunica la intención: `&self` lee, `&mut self` modifica y `self` consume. La visibilidad es privada por defecto y se abre con `pub`, por campo y por método. Los atributos `#[derive]` generan implementaciones de traits estándar: `Debug` para imprimir con `{:?}`, `Clone`, `PartialEq` para `==`, `Hash` para usar el tipo como clave, `Default` para un valor inicial.",
        },
        { type: "h2", text: "Enums con datos" },
        {
          type: "code",
          lang: "rust",
          code: `#[derive(Debug)]
enum EstadoPedido {
    Pendiente,
    Pagado { monto: u64, referencia: String },
    Enviado { guia: String },
    Cancelado(MotivoCancelacion),
}

#[derive(Debug)]
enum MotivoCancelacion {
    SinStock,
    PedidoPorCliente,
    PagoRechazado { codigo: u16 },
}

fn describir(e: &EstadoPedido) -> String {
    match e {
        EstadoPedido::Pendiente => "esperando pago".into(),
        EstadoPedido::Pagado { monto, .. } if *monto > 1_000_000 => "pago grande: revisar".into(),
        EstadoPedido::Pagado { referencia, .. } => format!("pagado ({referencia})"),
        EstadoPedido::Enviado { guia } => format!("en camino, guía {guia}"),
        EstadoPedido::Cancelado(MotivoCancelacion::PagoRechazado { codigo }) => {
            format!("pago rechazado con código {codigo}")
        }
        EstadoPedido::Cancelado(m) => format!("cancelado: {m:?}"),
    }
}`,
          caption: "Cada variante lleva exactamente los datos que tienen sentido en ese estado.",
        },
        {
          type: "p",
          text: "Compara esto con un struct con campos opcionales `guia`, `referencia` y `motivo`: nada impediría un pedido \"pendiente\" con guía de envío. Con el enum, ese estado no puede construirse. Y si mañana agregas la variante `Devuelto`, el compilador te señalará cada `match` que debe tratarla.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Evita el brazo comodín `_` en `match` sobre enums de tu propio dominio: perderías el aviso del compilador cuando agregues variantes. Úsalo solo cuando de verdad quieras agrupar \"todo lo demás\".",
        },
        { type: "h2", text: "Option y las formas cortas de match" },
        {
          type: "p",
          text: "Rust no tiene `null`. La posible ausencia se expresa con `Option<T>`, un enum con `Some(T)` y `None`. El compilador no te deja usar el valor sin tratar el caso `None`. Para casos de un solo patrón hay formas más ligeras que `match`:",
        },
        {
          type: "code",
          lang: "rust",
          code: `fn buscar<'a>(catalogo: &'a [Producto], sku: &str) -> Option<&'a Producto> {
    catalogo.iter().find(|p| p.sku == sku)
}

fn precio_con_envio(catalogo: &[Producto], sku: &str) -> Option<u64> {
    let p = buscar(catalogo, sku)?;          // ? en Option: devuelve None si no hay
    Some(p.precio() + 500)
}

fn imprimir(catalogo: &[Producto], sku: &str) {
    if let Some(p) = buscar(catalogo, sku) {
        println!("{} cuesta {}", p.nombre, p.precio());
    }

    let Some(p) = buscar(catalogo, sku) else {  // let-else (Rust 1.65+)
        eprintln!("sku {sku} no existe");
        return;
    };
    println!("{p:?}");

    let barato = buscar(catalogo, sku).map(|p| p.precio() < 1000).unwrap_or(false);
    let es_pagado = matches!(EstadoPedido::Pendiente, EstadoPedido::Pagado { .. });
    println!("{barato} {es_pagado}");
}`,
        },
        { type: "h2", text: "Patrones en todas partes" },
        {
          type: "list",
          items: [
            "Desestructurar tuplas y structs: `let (x, y) = punto;`, `let Producto { sku, .. } = p;`.",
            "Rangos y alternativas: `1..=9 => \"dígito\"`, `'a' | 'e' | 'i' | 'o' | 'u' => \"vocal\"`.",
            "Guardas con `if` para condiciones adicionales, como en el ejemplo del pago grande.",
            "Enlaces con `@`: `n @ 1..=100 => usar(n)`.",
            "Slice patterns: `[primero, .., ultimo]` o `[\"GET\", ruta]` para despachar comandos.",
            "`while let Some(x) = pila.pop() { ... }` recorre mientras el patrón coincida.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "`unwrap()` sobre un `None` provoca panic. Está bien en tests y prototipos, pero en código de producción prefiere `?`, `unwrap_or`, `ok_or` o un `match` explícito; y si de verdad es imposible que falle, usa `expect(\"motivo\")` para documentar por qué.",
        },
      ],
      keyTakeaways: [
        "Los structs agrupan datos y los bloques `impl` definen métodos con `&self`, `&mut self` o `self`.",
        "Los enums con datos hacen irrepresentables los estados inválidos.",
        "`match` es exhaustivo: el compilador te avisa cuando agregas variantes.",
        "`Option<T>` reemplaza a `null`; usa `?`, `if let`, `let else` y combinadores.",
        "`#[derive]` genera `Debug`, `Clone`, `PartialEq`, `Hash` y más sin código manual.",
      ],
    },
    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "rust-manejo-de-errores",
      title: "Manejo de errores: Result, ? y errores propios",
      summary:
        "Diferencia panic de Result, propaga errores con ?, define enums de error con Display y From, y aplica los enfoques de thiserror y anyhow.",
      skillId: "rust",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Rust separa dos tipos de fallo. Los **irrecuperables** (un bug, un invariante roto) se señalan con `panic!`, que desenrolla la pila del hilo. Los **recuperables** (un archivo que no existe, una entrada inválida, una red caída) se representan con `Result<T, E>`, un enum con `Ok(T)` y `Err(E)` que el compilador te obliga a tratar. No hay excepciones invisibles: si una función puede fallar, su firma lo dice.",
        },
        { type: "h2", text: "Result y el operador ?" },
        {
          type: "code",
          lang: "rust",
          code: `use std::fs;
use std::num::ParseIntError;

fn leer_puerto(ruta: &str) -> Result<u16, String> {
    let texto = match fs::read_to_string(ruta) {
        Ok(t) => t,
        Err(e) => return Err(format!("leer {ruta}: {e}")),
    };
    texto.trim().parse::<u16>().map_err(|e: ParseIntError| format!("puerto inválido: {e}"))
}

// lo mismo, idiomático: ? propaga el error y convierte su tipo con From
fn leer_puerto_v2(ruta: &str) -> Result<u16, Box<dyn std::error::Error>> {
    let texto = fs::read_to_string(ruta)?;
    let puerto = texto.trim().parse::<u16>()?;
    Ok(puerto)
}`,
        },
        {
          type: "p",
          text: "`expr?` equivale a: si es `Ok(v)`, entrega `v`; si es `Err(e)`, retorna inmediatamente `Err(From::from(e))`. Esa conversión con `From` es la que permite que errores de tipos distintos (`io::Error`, `ParseIntError`) se propaguen a un tipo de error común. `?` también funciona con `Option` en funciones que devuelven `Option`.",
        },
        { type: "h2", text: "Un enum de error propio" },
        {
          type: "p",
          text: "`Box<dyn Error>` es cómodo, pero el llamador no puede distinguir los casos sin trucos. En una biblioteca o en una capa de dominio, define un enum que implemente `Display` y `std::error::Error`, con conversiones `From` para que `?` funcione.",
        },
        {
          type: "code",
          lang: "rust",
          code: `use std::fmt;
use std::io;

#[derive(Debug)]
pub enum ConfigError {
    Io(io::Error),
    Puerto(std::num::ParseIntError),
    Falta(&'static str),
}

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ConfigError::Io(e) => write!(f, "no se pudo leer la configuración: {e}"),
            ConfigError::Puerto(e) => write!(f, "puerto inválido: {e}"),
            ConfigError::Falta(clave) => write!(f, "falta la clave obligatoria {clave}"),
        }
    }
}

impl std::error::Error for ConfigError {
    fn source(&self) -> Option<&(dyn std::error::Error + 'static)> {
        match self {
            ConfigError::Io(e) => Some(e),
            ConfigError::Puerto(e) => Some(e),
            ConfigError::Falta(_) => None,
        }
    }
}

impl From<io::Error> for ConfigError {
    fn from(e: io::Error) -> Self { ConfigError::Io(e) }
}

impl From<std::num::ParseIntError> for ConfigError {
    fn from(e: std::num::ParseIntError) -> Self { ConfigError::Puerto(e) }
}`,
        },
        { type: "h2", text: "thiserror y anyhow: qué resuelve cada uno" },
        {
          type: "p",
          text: "Escribir `Display`, `source` y `From` a mano es repetitivo. Dos crates muy populares del ecosistema lo resuelven con enfoques distintos:",
        },
        {
          type: "list",
          items: [
            "**thiserror** genera esas implementaciones con atributos: `#[error(\"puerto inválido: {0}\")]` define el mensaje y `#[from]` crea el `From` y el `source`. Es para **bibliotecas** y capas de dominio, donde el llamador necesita un tipo concreto que pueda inspeccionar con `match`.",
            "**anyhow** ofrece un tipo `anyhow::Error` que envuelve cualquier error y el trait `Context` para añadir contexto: `fs::read_to_string(ruta).with_context(|| format!(\"leer {ruta}\"))?`. Es para **aplicaciones** (binarios, CLIs, `main`), donde los errores se reportan más que se inspeccionan.",
            "Combinarlos es habitual: el crate de dominio expone un enum con thiserror y el binario usa anyhow para agregar contexto y mostrar la cadena completa de causas.",
          ],
        },
        {
          type: "code",
          lang: "rust",
          code: `// main puede devolver Result: si es Err, imprime el error con Debug y sale con código 1
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let puerto = leer_puerto_v2("puerto.txt")?;
    println!("escuchando en {puerto}");
    Ok(())
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cada `unwrap()` en código de producción es un posible `panic` que tumba el hilo, y en un servidor puede ser una vía de denegación de servicio con una entrada maliciosa. Reserva `unwrap` para tests y para casos realmente imposibles, y en esos usa `expect(\"por qué no puede fallar\")`.",
        },
        { type: "h2", text: "Cuándo hacer panic" },
        {
          type: "p",
          text: "Es razonable hacer panic ante un error de programación: un índice fuera de rango que tu lógica garantiza que no ocurre, un estado imposible o una configuración inválida al arrancar (fallar rápido es mejor que servir mal). `debug_assert!` comprueba invariantes solo en modo debug. Si compilas con `panic = \"abort\"`, el panic termina el proceso sin desenrollar: binarios más pequeños, pero no podrás capturarlo con `std::panic::catch_unwind`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para depurar errores con `Box<dyn Error>` o anyhow, recorre la cadena con `source()` o imprime con `{:#}` en anyhow para ver todas las causas en una línea. Exporta `RUST_BACKTRACE=1` para obtener el backtrace de un panic.",
        },
      ],
      keyTakeaways: [
        "`panic!` para bugs e invariantes rotos; `Result<T, E>` para fallos esperables.",
        "`?` propaga errores y los convierte con `From`; también funciona con `Option`.",
        "En bibliotecas define enums de error con `Display`, `Error` y `From` (o thiserror).",
        "En aplicaciones, anyhow con `.context()` agrega contexto legible.",
        "Evita `unwrap()` en producción; usa `expect` con un motivo cuando sea realmente imposible.",
      ],
    },
    {
      slug: "rust-traits-y-genericos",
      title: "Traits y genéricos",
      summary:
        "Define comportamiento compartido con traits, usa genéricos con bounds, impl Trait y dyn Trait, tipos asociados y entiende la monomorfización.",
      skillId: "rust",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los **traits** son la forma en que Rust define comportamiento compartido: parecidos a las interfaces, pero más potentes. Puedes implementarlos para tus tipos y para tipos ajenos, darles métodos por defecto, usarlos para restringir genéricos o como objetos con despacho dinámico. Casi toda la biblioteca estándar se apoya en ellos: `Display`, `Iterator`, `From`, `Clone`, `Send`.",
        },
        { type: "h2", text: "Definir e implementar traits" },
        {
          type: "code",
          lang: "rust",
          code: `pub trait Notificador {
    fn canal(&self) -> &str;
    fn enviar(&self, destino: &str, mensaje: &str) -> Result<(), String>;

    // método por defecto: los implementadores lo heredan o lo sobrescriben
    fn enviar_a_todos(&self, destinos: &[&str], mensaje: &str) -> usize {
        destinos.iter().filter(|d| self.enviar(d, mensaje).is_ok()).count()
    }
}

pub struct Email { pub remitente: String }
pub struct Sms;

impl Notificador for Email {
    fn canal(&self) -> &str { "email" }
    fn enviar(&self, destino: &str, mensaje: &str) -> Result<(), String> {
        if !destino.contains('@') {
            return Err(format!("{destino} no es un email"));
        }
        println!("[{}] {} -> {destino}: {mensaje}", self.canal(), self.remitente);
        Ok(())
    }
}

impl Notificador for Sms {
    fn canal(&self) -> &str { "sms" }
    fn enviar(&self, destino: &str, mensaje: &str) -> Result<(), String> {
        println!("[sms] {destino}: {}", &mensaje[..mensaje.len().min(160)]);
        Ok(())
    }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cuidado con el ejemplo de SMS: `&mensaje[..160]` corta por bytes y haría panic si el byte 160 cae en medio de una `ñ` o un emoji. En código real trunca con `mensaje.chars().take(160).collect::<String>()` o buscando un límite válido con `is_char_boundary`.",
        },
        { type: "h2", text: "Genéricos con bounds" },
        {
          type: "code",
          lang: "rust",
          code: `use std::fmt::Display;

// tres formas equivalentes de pedir "cualquier T que implemente Notificador"
fn avisar<N: Notificador>(n: &N, destino: &str) { let _ = n.enviar(destino, "hola"); }
fn avisar2(n: &impl Notificador, destino: &str) { let _ = n.enviar(destino, "hola"); }
fn avisar3<N>(n: &N, destino: &str)
where
    N: Notificador,
{
    let _ = n.enviar(destino, "hola");
}

fn mayor<T: PartialOrd + Copy>(xs: &[T]) -> Option<T> {
    let mut it = xs.iter().copied();
    let primero = it.next()?;
    Some(it.fold(primero, |m, x| if x > m { x } else { m }))
}

fn etiqueta<T: Display>(valor: T) -> String {
    format!("<{valor}>")
}`,
        },
        {
          type: "p",
          text: "Los genéricos se **monomorfizan**: el compilador genera una copia especializada de la función para cada tipo concreto con que se usa. El resultado es tan rápido como si la hubieras escrito a mano para cada tipo, con llamadas directas e inlining, a costa de más tiempo de compilación y un binario algo mayor.",
        },
        { type: "h2", text: "dyn Trait: despacho dinámico" },
        {
          type: "p",
          text: "Cuando necesitas una colección de tipos distintos que comparten un trait, o elegir la implementación en tiempo de ejecución, usa un **objeto trait**: `Box<dyn Notificador>` o `&dyn Notificador`. Se llama a los métodos a través de una vtable, con un pequeño costo de indirección y sin inlining.",
        },
        {
          type: "code",
          lang: "rust",
          code: `fn canales_configurados(usar_sms: bool) -> Vec<Box<dyn Notificador>> {
    let mut v: Vec<Box<dyn Notificador>> = vec![Box::new(Email { remitente: "no-reply@tienda.com".into() })];
    if usar_sms {
        v.push(Box::new(Sms));
    }
    v
}

fn main() {
    for n in canales_configurados(true) {
        n.enviar_a_todos(&["ana@x.com", "+5491100000000"], "Tu pedido salió");
    }
}`,
        },
        {
          type: "list",
          items: [
            "Genéricos (`impl Trait`, `<T: Trait>`): un solo tipo concreto por llamada, máximo rendimiento.",
            "`dyn Trait`: tipos heterogéneos en tiempo de ejecución, código más pequeño, llamada indirecta.",
            "Un trait solo puede usarse como `dyn` si es *dyn-compatible* (antes llamado object safe): por ejemplo, sus métodos no pueden ser genéricos ni devolver `Self`.",
            "`impl Trait` en posición de retorno oculta el tipo concreto (`fn pares() -> impl Iterator<Item = u32>`), pero siempre es un único tipo.",
          ],
        },
        { type: "h2", text: "Tipos asociados, traits estándar y la regla del huérfano" },
        {
          type: "p",
          text: "Algunos traits declaran **tipos asociados** en lugar de parámetros: `Iterator` tiene `type Item`, porque cada iterador produce un único tipo de elemento. Implementar traits estándar integra tu tipo con el lenguaje: `Display` para `{}`, `From` para conversiones (y obtienes `Into` gratis), `Add` para el operador `+`, `Default`, `FromStr` para `parse()`.",
        },
        {
          type: "code",
          lang: "rust",
          code: `use std::ops::Add;

#[derive(Debug, Clone, Copy, PartialEq, Default)]
struct Dinero { centavos: i64 }

impl Add for Dinero {
    type Output = Dinero;
    fn add(self, otro: Dinero) -> Dinero { Dinero { centavos: self.centavos + otro.centavos } }
}

impl std::fmt::Display for Dinero {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "{}.{:02}", self.centavos / 100, self.centavos.abs() % 100)
    }
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "La **regla del huérfano** (orphan rule) exige que el trait o el tipo sean de tu crate para poder implementarlo: no puedes implementar `Display` para `Vec<u8>`. Si lo necesitas, usa el patrón *newtype*: `struct Bytes(Vec<u8>);` y implementa el trait para tu envoltorio.",
        },
      ],
      keyTakeaways: [
        "Los traits definen comportamiento compartido y admiten métodos por defecto.",
        "Los genéricos con bounds se monomorfizan: despacho estático y sin costo en tiempo de ejecución.",
        "`dyn Trait` permite colecciones heterogéneas con despacho dinámico vía vtable.",
        "Implementa traits estándar (`Display`, `From`, `Add`, `FromStr`) para integrarte con el lenguaje.",
        "La regla del huérfano se resuelve con el patrón newtype.",
      ],
    },
    {
      slug: "rust-lifetimes",
      title: "Lifetimes sin miedo",
      summary:
        "Qué son los lifetimes, cómo funcionan las reglas de elisión, cuándo anotarlos en funciones y structs, qué significa 'static y errores típicos.",
      skillId: "rust",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los **lifetimes** son la parte de Rust con peor fama y, a la vez, una de las más simples conceptualmente. Un lifetime es el tramo de código durante el cual una referencia es válida. El compilador ya los calcula siempre; las anotaciones como `'a` solo existen para que **describas la relación** entre las referencias que entran y salen de una función o un struct cuando el compilador no puede deducirla.",
        },
        { type: "h2", text: "El problema que resuelven" },
        {
          type: "code",
          lang: "rust",
          code: `fn mas_largo(a: &str, b: &str) -> &str {   // error E0106: missing lifetime specifier
    if a.len() >= b.len() { a } else { b }
}`,
        },
        {
          type: "p",
          text: "¿Por qué falla? El resultado es una referencia a `a` o a `b`, y el compilador necesita saber durante cuánto tiempo el llamador puede usarla. Con una anotación declaras la relación: \"el resultado vive como mínimo lo que viva la más corta de las dos entradas\".",
        },
        {
          type: "code",
          lang: "rust",
          code: `fn mas_largo<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let externo = String::from("pedido confirmado");
    let resultado;
    {
        let interno = String::from("ok");
        resultado = mas_largo(&externo, &interno);
        println!("{resultado}");   // OK: interno sigue vivo aquí
    }
    // println!("{resultado}");    // error: interno no vive lo suficiente
}`,
          caption: "La anotación no cambia cuánto viven los valores: solo describe la relación para que el compilador la verifique.",
        },
        { type: "h2", text: "Reglas de elisión" },
        {
          type: "p",
          text: "En la mayoría de las funciones no escribes lifetimes porque el compilador aplica tres **reglas de elisión**:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Cada parámetro que es referencia recibe su propio lifetime.",
            "Si hay exactamente un lifetime de entrada, se asigna a todas las referencias de salida.",
            "Si uno de los parámetros es `&self` o `&mut self`, su lifetime se asigna a las salidas.",
          ],
        },
        {
          type: "p",
          text: "Por eso `fn primera_palabra(s: &str) -> &str` compila sin anotaciones (regla 2) y un método `fn nombre(&self) -> &str` también (regla 3). Solo con varias referencias de entrada y una de salida, fuera de un método, debes anotar.",
        },
        { type: "h2", text: "Structs que guardan referencias" },
        {
          type: "p",
          text: "Un struct que contiene una referencia necesita un parámetro de lifetime: el struct no puede vivir más que el dato prestado. Es un patrón muy útil para parsers y vistas que evitan copiar texto.",
        },
        {
          type: "code",
          lang: "rust",
          code: `struct LineaLog<'a> {
    nivel: &'a str,
    mensaje: &'a str,
}

impl<'a> LineaLog<'a> {
    fn parsear(linea: &'a str) -> Option<LineaLog<'a>> {
        let (nivel, mensaje) = linea.split_once(": ")?;
        Some(LineaLog { nivel, mensaje })
    }

    fn es_error(&self) -> bool {
        self.nivel == "ERROR"
    }
}

fn errores(log: &str) -> Vec<LineaLog<'_>> {  // '_ : "el lifetime inferido de log"
    log.lines().filter_map(LineaLog::parsear).filter(|l| l.es_error()).collect()
}

fn main() {
    let contenido = String::from("INFO: arranque\\nERROR: sin conexión\\nERROR: timeout");
    for e in errores(&contenido) {
        println!("{}", e.mensaje);
    }
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si un struct con lifetimes empieza a contagiar anotaciones por todo tu código, considera que posea sus datos (`String` en lugar de `&str`). Los structs con referencias son ideales para vistas de corta vida; para datos que se guardan o se envían a otros hilos, el ownership es más simple.",
        },
        { type: "h2", text: "'static y bounds de lifetime" },
        {
          type: "p",
          text: "`'static` significa \"puede vivir durante todo el programa\". Los literales de texto son `&'static str` porque están en el binario. Como bound, `T: 'static` no significa que el valor viva para siempre, sino que **no contiene referencias prestadas de vida corta**: un `String` o un `Vec<u32>` cumplen `'static`. Por eso `std::thread::spawn` exige `F: 'static`: el hilo podría sobrevivir a la función que lo creó.",
        },
        {
          type: "list",
          items: [
            "No puedes devolver una referencia a una variable local: el valor se libera al salir de la función. Devuelve el valor con propiedad.",
            "Si el compilador sugiere añadir `'static` a una referencia, casi nunca es la solución: suele indicar que debes poseer el dato.",
            "`T: 'a` significa que todas las referencias dentro de `T` viven al menos `'a`.",
            "El lifetime anónimo `'_` hace explícito que hay un préstamo sin ponerle nombre, y es la forma recomendada en tipos de retorno como `Vec<LineaLog<'_>>`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita `Box::leak` y los `static mut` para \"arreglar\" un error de lifetimes. Convierten un error de compilación claro en una fuga de memoria o en código `unsafe`. Reestructura el ownership: quién crea el dato, quién lo usa y quién lo libera.",
        },
      ],
      keyTakeaways: [
        "Un lifetime es el tramo de código en el que una referencia es válida.",
        "Las anotaciones describen relaciones entre referencias; no alargan la vida de nada.",
        "Las reglas de elisión cubren la mayoría de las funciones y métodos.",
        "Los structs con referencias necesitan un parámetro de lifetime; si molesta, posee los datos.",
        "`T: 'static` significa \"sin préstamos de vida corta\", no \"vive para siempre\".",
      ],
    },
    {
      slug: "rust-colecciones-iteradores-y-closures",
      title: "Colecciones, iteradores y closures",
      summary:
        "Vec, HashMap con la API entry, BTreeMap y VecDeque, iteradores perezosos con map, filter y collect, y closures con Fn, FnMut y FnOnce.",
      skillId: "rust",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Gran parte del código Rust real consiste en transformar colecciones con **iteradores** y **closures**. Bien usados, producen código declarativo, sin índices ni errores de límites, que el compilador optimiza hasta igualar un bucle escrito a mano: son abstracciones de costo cero.",
        },
        { type: "h2", text: "Las colecciones de std" },
        {
          type: "list",
          items: [
            "`Vec<T>`: arreglo dinámico contiguo; la opción por defecto para secuencias.",
            "`VecDeque<T>`: cola de doble extremo con `push_front`/`pop_front` en O(1).",
            "`HashMap<K, V>` y `HashSet<T>`: tablas hash. Su hasher por defecto (SipHash) resiste ataques de denegación de servicio por colisiones.",
            "`BTreeMap<K, V>` y `BTreeSet<T>`: ordenados por clave; útiles para rangos, salidas deterministas y obtener mínimo o máximo.",
            "`BinaryHeap<T>`: cola de prioridad (máximo primero; envuelve en `std::cmp::Reverse` para mínimo).",
          ],
        },
        {
          type: "code",
          lang: "rust",
          code: `use std::collections::{BTreeMap, HashMap};

fn main() {
    let texto = "el perro y el gato y el loro";

    // la API entry evita buscar dos veces la misma clave
    let mut frecuencias: HashMap<&str, usize> = HashMap::new();
    for palabra in texto.split_whitespace() {
        *frecuencias.entry(palabra).or_insert(0) += 1;
    }

    // agrupar con or_default
    let mut por_largo: BTreeMap<usize, Vec<&str>> = BTreeMap::new();
    for palabra in texto.split_whitespace() {
        por_largo.entry(palabra.len()).or_default().push(palabra);
    }

    let mut v = Vec::with_capacity(8); // preasignar evita realocaciones
    v.extend([3, 1, 2]);
    v.sort_unstable();
    v.dedup();
    println!("{frecuencias:?} {por_largo:?} {v:?}");
}`,
        },
        { type: "h2", text: "Iteradores: iter, iter_mut e into_iter" },
        {
          type: "p",
          text: "Un iterador es cualquier tipo que implementa `Iterator`, cuyo único método obligatorio es `next(&mut self) -> Option<Self::Item>`. Sobre él se construyen decenas de adaptadores. Cada colección ofrece tres formas de recorrerla, que corresponden a los tres modos de acceso de ownership:",
        },
        {
          type: "list",
          items: [
            "`iter()` produce `&T`: lectura, la colección sigue disponible.",
            "`iter_mut()` produce `&mut T`: modificas los elementos en el lugar.",
            "`into_iter()` produce `T`: consume la colección y te entrega la propiedad de cada elemento. Es lo que usa `for x in v`.",
          ],
        },
        {
          type: "code",
          lang: "rust",
          code: `#[derive(Debug)]
struct Pedido { cliente: String, total: u32, pagado: bool }

fn reporte(pedidos: &[Pedido]) {
    let facturado: u32 = pedidos.iter().filter(|p| p.pagado).map(|p| p.total).sum();

    let mut clientes: Vec<&str> = pedidos.iter().map(|p| p.cliente.as_str()).collect();
    clientes.sort_unstable();
    clientes.dedup();

    let (pagados, pendientes): (Vec<&Pedido>, Vec<&Pedido>) =
        pedidos.iter().partition(|p| p.pagado);

    let mayor = pedidos.iter().max_by_key(|p| p.total).map(|p| &p.cliente);

    for (i, p) in pedidos.iter().enumerate().skip(1).step_by(2) {
        println!("#{i}: {}", p.cliente);
    }

    // collect en Result: se detiene en el primer error
    let numeros: Result<Vec<u32>, _> = "10,20,x".split(',').map(str::parse::<u32>).collect();

    println!("{facturado} {clientes:?} {} {} {mayor:?} {numeros:?}", pagados.len(), pendientes.len());
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Los iteradores son **perezosos**: `map` y `filter` no hacen nada hasta que un consumidor (`collect`, `sum`, `for`, `count`, `find`) los recorre. Por eso puedes encadenar diez adaptadores sin crear colecciones intermedias, y el compilador fusiona todo en un solo bucle.",
        },
        { type: "h2", text: "Closures y sus tres traits" },
        {
          type: "p",
          text: "Un closure es una función anónima que captura variables de su entorno. Rust elige automáticamente la forma de captura menos restrictiva que funcione, y según lo que haga el closure implementa uno o varios de estos traits:",
        },
        {
          type: "list",
          items: [
            "`Fn`: solo lee lo capturado; puede llamarse muchas veces, incluso en paralelo.",
            "`FnMut`: modifica lo capturado; requiere acceso exclusivo para llamarlo.",
            "`FnOnce`: consume lo capturado (lo mueve fuera); solo puede llamarse una vez.",
          ],
        },
        {
          type: "code",
          lang: "rust",
          code: `fn reintentar<F>(mut intento: F, max: u32) -> Result<String, String>
where
    F: FnMut(u32) -> Result<String, String>,
{
    let mut ultimo = Err("sin intentos".to_string());
    for n in 1..=max {
        ultimo = intento(n);
        if ultimo.is_ok() { break; }
    }
    ultimo
}

fn main() {
    let umbral = 3;                        // capturado por referencia (Fn)
    let es_valido = |x: u32| x >= umbral;

    let mut llamadas = 0;                  // capturado por &mut (FnMut)
    let r = reintentar(|n| { llamadas += 1; if es_valido(n) { Ok(format!("ok en {n}")) } else { Err("falló".into()) } }, 5);

    let nombre = String::from("reporte.csv");
    let consumir = move || nombre;         // move + devolverlo: FnOnce
    let n = consumir();
    // consumir();                         // error: ya se consumió

    println!("{r:?} tras {llamadas} llamadas, {n}");
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "La palabra clave `move` obliga al closure a tomar la propiedad de lo que captura. Es imprescindible al pasar closures a hilos o tareas async que pueden vivir más que la función actual. Si necesitas compartir y no mover, clona antes un `Arc` y mueve el clon.",
        },
      ],
      keyTakeaways: [
        "Elige la colección por su patrón de acceso: `Vec` por defecto, `HashMap` para búsqueda, `BTreeMap` para orden.",
        "La API `entry` inserta o actualiza con una sola búsqueda.",
        "`iter`, `iter_mut` e `into_iter` corresponden a prestar, prestar mutable y consumir.",
        "Los iteradores son perezosos y de costo cero; `collect` puede construir `Vec`, `HashMap` o `Result`.",
        "Los closures implementan `Fn`, `FnMut` o `FnOnce` según cómo usen lo capturado; `move` toma la propiedad.",
      ],
    },
    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "rust-smart-pointers",
      title: "Smart pointers: Box, Rc, RefCell y Arc",
      summary:
        "Cuándo usar Box, Rc y Weak, mutabilidad interior con Cell y RefCell, Arc para compartir entre hilos, y los traits Deref y Drop.",
      skillId: "rust",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Las referencias `&T` cubren la mayoría de los casos, pero no todos. A veces necesitas datos en el heap con tamaño desconocido en compilación, varios dueños de un mismo valor o modificar algo a través de una referencia compartida. Para eso existen los **smart pointers**: structs que se comportan como punteros (implementan `Deref`) y gestionan recursos al liberarse (implementan `Drop`).",
        },
        { type: "h2", text: "`Box<T>`: un dueño, en el heap" },
        {
          type: "p",
          text: "`Box<T>` guarda un valor en el heap con un único dueño. Cuesta lo mismo que un puntero y se libera al salir de alcance. Lo usarás en tres situaciones: **tipos recursivos** (cuyo tamaño sería infinito sin indirección), **objetos trait** (`Box<dyn Error>`) y para mover valores grandes sin copiarlos.",
        },
        {
          type: "code",
          lang: "rust",
          code: `#[derive(Debug)]
enum Expr {
    Num(i64),
    Suma(Box<Expr>, Box<Expr>),
    Mul(Box<Expr>, Box<Expr>),
}

fn eval(e: &Expr) -> i64 {
    match e {
        Expr::Num(n) => *n,
        Expr::Suma(a, b) => eval(a) + eval(b),  // deref coercion: &Box<Expr> -> &Expr
        Expr::Mul(a, b) => eval(a) * eval(b),
    }
}

fn main() {
    // (2 + 3) * 4
    let e = Expr::Mul(Box::new(Expr::Suma(Box::new(Expr::Num(2)), Box::new(Expr::Num(3)))), Box::new(Expr::Num(4)));
    println!("{}", eval(&e)); // 20
}`,
        },
        { type: "h2", text: "`Rc<T>` y `Weak<T>`: varios dueños en un hilo" },
        {
          type: "p",
          text: "`Rc<T>` (reference counted) permite que varias partes del programa sean dueñas del mismo valor. `Rc::clone(&x)` no copia los datos: incrementa un contador. Cuando el último `Rc` se libera, el valor también. Es útil para grafos, cachés compartidas o árboles donde varios nodos referencian el mismo dato. El contenido de un `Rc` es inmutable.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Dos `Rc` que se apuntan mutuamente forman un **ciclo** y nunca se liberan: es una fuga de memoria que Rust no previene (las fugas son seguras en términos de memoria, pero siguen siendo bugs). Rompe los ciclos con `Weak<T>`, una referencia que no cuenta como dueño; por ejemplo, de un nodo hijo hacia su padre.",
        },
        { type: "h2", text: "Mutabilidad interior: Cell y RefCell" },
        {
          type: "p",
          text: "A veces necesitas modificar algo a través de una referencia compartida: un contador de accesos, una caché perezosa, un nodo de grafo compartido. `Cell<T>` lo permite para tipos `Copy` intercambiando valores completos. `RefCell<T>` traslada las reglas de préstamo a **tiempo de ejecución**: `borrow()` y `borrow_mut()` devuelven guardias, y violar la regla de \"muchos lectores o un escritor\" provoca un panic.",
        },
        {
          type: "code",
          lang: "rust",
          code: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

#[derive(Debug)]
struct Nodo {
    nombre: String,
    padre: RefCell<Weak<Nodo>>,       // no es dueño: evita el ciclo
    hijos: RefCell<Vec<Rc<Nodo>>>,    // dueño de sus hijos
}

fn nuevo(nombre: &str) -> Rc<Nodo> {
    Rc::new(Nodo { nombre: nombre.into(), padre: RefCell::new(Weak::new()), hijos: RefCell::new(vec![]) })
}

fn main() {
    let raiz = nuevo("/");
    let src = nuevo("src");
    *src.padre.borrow_mut() = Rc::downgrade(&raiz);
    raiz.hijos.borrow_mut().push(Rc::clone(&src));

    let padre = src.padre.borrow().upgrade();  // Option<Rc<Nodo>>
    println!("padre de src: {:?}", padre.map(|p| p.nombre.clone()));
    println!("dueños de src: {}", Rc::strong_count(&src)); // 2

    let celda = RefCell::new(vec![1, 2]);
    let lector = celda.borrow();
    // let escritor = celda.borrow_mut();  // panic: already borrowed
    println!("{lector:?}");
}`,
        },
        { type: "h2", text: "`Arc<T>`: compartir entre hilos" },
        {
          type: "p",
          text: "`Rc` usa un contador no atómico, por eso no implementa `Send` y el compilador impide enviarlo a otro hilo. Su equivalente concurrente es `Arc<T>` (atomic reference counted), algo más costoso por usar operaciones atómicas. Para mutar datos compartidos entre hilos, combínalo con `Mutex<T>` o `RwLock<T>`, los equivalentes concurrentes de `RefCell`.",
        },
        {
          type: "list",
          items: [
            "`Box<T>`: un dueño, heap, tipos recursivos y `dyn Trait`.",
            "`Rc<T>`: varios dueños, un solo hilo, solo lectura.",
            "`Rc<RefCell<T>>`: varios dueños con mutación, un solo hilo, verificado en ejecución.",
            "`Arc<T>`: varios dueños entre hilos, solo lectura.",
            "`Arc<Mutex<T>>` o `Arc<RwLock<T>>`: varios dueños con mutación entre hilos.",
            "`Cow<'a, T>` (clone on write): presta cuando puede y clona solo si necesita modificar.",
          ],
        },
        { type: "h2", text: "Deref y Drop" },
        {
          type: "p",
          text: "`Deref` permite usar un smart pointer como si fuera el valor (`box.metodo()`), y habilita la **deref coercion** que convierte `&String` en `&str` o `&Box<T>` en `&T` automáticamente. `Drop` define qué ocurre al liberar el valor: cerrar un archivo, devolver una conexión al pool, soltar un lock. Este patrón, RAII, hace que los recursos se liberen de forma determinista sin `finally` ni `defer`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si tu diseño se llena de `Rc<RefCell<...>>`, detente a pensar: suele ser señal de que estás trasladando un diseño orientado a objetos con referencias cruzadas. Muchas veces un `Vec` con índices (un arena) o pasar `&mut` explícitamente produce código más simple y más rápido.",
        },
      ],
      keyTakeaways: [
        "`Box<T>` pone datos en el heap con un dueño: tipos recursivos y objetos trait.",
        "`Rc<T>` comparte propiedad en un hilo; rompe ciclos con `Weak<T>`.",
        "`RefCell<T>` verifica préstamos en ejecución y hace panic si se violan.",
        "`Arc<T>` con `Mutex`/`RwLock` es el equivalente entre hilos.",
        "`Drop` libera recursos de forma determinista (RAII).",
      ],
    },
    {
      slug: "rust-concurrencia-hilos-y-canales",
      title: "Concurrencia sin miedo: hilos, canales, Send y Sync",
      summary:
        "Hilos con spawn y scope, canales mpsc, Arc con Mutex y RwLock, atómicos y cómo Send y Sync eliminan las data races en compilación.",
      skillId: "rust",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "En la mayoría de los lenguajes, una data race es un bug que aparece en producción una vez cada mil ejecuciones. En Rust seguro es **un error de compilación**. El mismo sistema de ownership que gestiona la memoria, más dos traits marcadores, `Send` y `Sync`, garantiza que ningún dato se comparta entre hilos de forma insegura. La comunidad lo llama *fearless concurrency*.",
        },
        { type: "h2", text: "Hilos: spawn, join y move" },
        {
          type: "code",
          lang: "rust",
          code: `use std::thread;

fn main() {
    let datos = vec![1, 2, 3];

    // move: el hilo toma la propiedad de 'datos' (podría vivir más que main)
    let h = thread::spawn(move || datos.iter().sum::<i32>());

    let suma = h.join().expect("el hilo hizo panic");
    println!("{suma}");

    // hilos con alcance (Rust 1.63+): pueden PRESTAR datos locales
    let mut precios = vec![100, 250, 75, 400];
    let (izq, der) = precios.split_at_mut(2);
    thread::scope(|s| {
        s.spawn(|| izq.iter_mut().for_each(|p| *p += 10));
        s.spawn(|| der.iter_mut().for_each(|p| *p += 20));
    }); // aquí se garantiza que ambos hilos terminaron
    println!("{precios:?}"); // [110, 260, 95, 420]
}`,
        },
        {
          type: "p",
          text: "`thread::spawn` exige un closure `'static` porque el hilo podría sobrevivir a la función que lo lanzó. `thread::scope` levanta esa restricción: garantiza que todos los hilos terminan antes de salir del bloque, así que pueden tomar prestados datos locales, incluso de forma mutable sobre partes disjuntas, como con `split_at_mut`.",
        },
        { type: "h2", text: "Canales: comunicar en lugar de compartir" },
        {
          type: "code",
          lang: "rust",
          code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel::<(usize, u64)>();

    for id in 0..4 {
        let tx = tx.clone(); // un emisor por hilo
        thread::spawn(move || {
            let parcial: u64 = (id as u64 * 1000..(id as u64 + 1) * 1000).sum();
            tx.send((id, parcial)).unwrap();
        });
    }
    drop(tx); // suelta el emisor original: si no, el for de abajo nunca termina

    let total: u64 = rx.iter().map(|(_, p)| p).sum();
    println!("total = {total}");
}`,
          caption: "mpsc: múltiples productores, un consumidor. El receptor termina cuando se liberan todos los emisores.",
        },
        {
          type: "p",
          text: "Enviar un valor por un canal **mueve** su propiedad al receptor: después de `send`, el hilo emisor ya no puede tocarlo. `mpsc::sync_channel(n)` crea un canal acotado que bloquea al emisor cuando está lleno, una forma simple de aplicar contrapresión.",
        },
        { type: "h2", text: "Estado compartido: `Arc<Mutex<T>>`" },
        {
          type: "code",
          lang: "rust",
          code: `use std::collections::HashMap;
use std::sync::{Arc, Mutex, RwLock};
use std::sync::atomic::{AtomicU64, Ordering};
use std::thread;

fn main() {
    let stock = Arc::new(Mutex::new(HashMap::from([("A1", 10u32)])));
    let config = Arc::new(RwLock::new(String::from("v1")));
    let peticiones = Arc::new(AtomicU64::new(0));

    let hilos: Vec<_> = (0..8).map(|_| {
        let (stock, config, peticiones) = (Arc::clone(&stock), Arc::clone(&config), Arc::clone(&peticiones));
        thread::spawn(move || {
            peticiones.fetch_add(1, Ordering::Relaxed);
            let _version = config.read().unwrap().clone();      // muchos lectores
            let mut s = stock.lock().unwrap();                  // un escritor
            if let Some(n) = s.get_mut("A1") {
                *n = n.saturating_sub(1);
            }
        }) // el guardia del lock se libera aquí (Drop)
    }).collect();

    for h in hilos { h.join().unwrap(); }
    println!("{:?} {}", stock.lock().unwrap(), peticiones.load(Ordering::Relaxed));
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Si un hilo hace panic con el lock tomado, el `Mutex` queda **envenenado** y `lock()` devuelve `Err(PoisonError)` para avisar que el dato podría estar inconsistente. Por eso es habitual `lock().unwrap()`: propaga el panic. Si puedes recuperarte, usa `into_inner()` sobre el error para obtener el guardia igualmente.",
        },
        { type: "h2", text: "Send y Sync" },
        {
          type: "list",
          items: [
            "Un tipo es `Send` si es seguro **transferir su propiedad** a otro hilo. Casi todo lo es; `Rc<T>` no, porque su contador no es atómico.",
            "Un tipo es `Sync` si es seguro **compartir referencias** `&T` entre hilos. `RefCell<T>` no lo es; `Mutex<T>` sí.",
            "El compilador los implementa automáticamente cuando todos los campos los cumplen, y los exige en las firmas de `thread::spawn` y similares.",
            "Implementarlos a mano requiere `unsafe impl`: solo tiene sentido en tipos de bajo nivel que gestionan su propia sincronización.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Rust previene data races, pero **no deadlocks** ni condiciones de carrera lógicas. Toma los locks siempre en el mismo orden, mantenlos el menor tiempo posible (no hagas I/O con un lock tomado) y recuerda que el guardia vive hasta el final de su alcance: usa un bloque `{}` o `drop(guardia)` para soltarlo antes.",
        },
        {
          type: "p",
          text: "Para paralelismo de datos (procesar una colección grande en todos los núcleos), el crate **rayon** permite cambiar `iter()` por `par_iter()` y repartir el trabajo con work stealing, manteniendo las garantías de seguridad. Para trabajo dominado por I/O, como servidores con miles de conexiones, la herramienta adecuada es async, que verás en la siguiente lección.",
        },
      ],
      keyTakeaways: [
        "`thread::spawn` necesita closures `move` y `'static`; `thread::scope` permite prestar datos locales.",
        "Los canales `mpsc` transfieren propiedad entre hilos; suelta los emisores para cerrar el canal.",
        "`Arc<Mutex<T>>` y `Arc<RwLock<T>>` comparten estado mutable; los atómicos sirven para contadores.",
        "`Send` y `Sync` hacen que las data races sean errores de compilación.",
        "Rust no previene deadlocks: orden de locks consistente y secciones críticas cortas.",
      ],
    },
    {
      slug: "rust-async-y-tokio",
      title: "Async en Rust con Tokio",
      summary:
        "Cómo funcionan los futures y async/await en Rust, el runtime de Tokio, spawn, join!, select!, timeouts, spawn_blocking y la cancelación.",
      skillId: "rust",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Un servidor que atiende diez mil conexiones no puede dedicar un hilo del sistema a cada una: la memoria y los cambios de contexto lo hundirían. Async permite que un puñado de hilos atienda miles de tareas que pasan la mayor parte del tiempo **esperando I/O**. El modelo de Rust es peculiar: el lenguaje define `async`/`await` y el trait `Future`, pero no incluye un runtime; lo eliges tú, y el estándar de facto es **Tokio**.",
        },
        { type: "h2", text: "Futures perezosos" },
        {
          type: "p",
          text: "Una `async fn` no ejecuta nada al llamarla: devuelve un `Future`, una máquina de estados que el compilador genera a partir de tu código. Un **ejecutor** la avanza llamando a `poll`; cuando la operación no puede continuar (el socket no tiene datos), devuelve `Pending` y registra un *waker* que avisará cuando haya progreso. Cada `.await` es un punto donde la tarea puede ceder el hilo a otras.",
        },
        {
          type: "code",
          lang: "toml",
          code: `[dependencies]
tokio = { version = "1", features = ["full"] }   # en producción, activa solo las features que uses
reqwest = { version = "0.12", features = ["json"] }
anyhow = "1"`,
        },
        {
          type: "code",
          lang: "rust",
          code: `use std::time::Duration;
use tokio::time::{sleep, timeout};

async fn precio(proveedor: &str) -> anyhow::Result<u32> {
    sleep(Duration::from_millis(100)).await; // simula I/O: cede el hilo mientras espera
    Ok(proveedor.len() as u32 * 100)
}

#[tokio::main] // crea el runtime multihilo y ejecuta main dentro de él
async fn main() -> anyhow::Result<()> {
    // concurrencia dentro de una misma tarea: ambas esperas se solapan
    let (a, b) = tokio::join!(precio("norte"), precio("sur"));
    println!("{} {}", a?, b?);

    // tareas independientes que el runtime reparte entre sus hilos
    let mut tareas = Vec::new();
    for p in ["a", "bb", "ccc"] {
        tareas.push(tokio::spawn(async move { precio(p).await }));
    }
    for t in tareas {
        println!("{}", t.await??); // primer ?: la tarea hizo panic; segundo: error propio
    }

    // un plazo máximo para cualquier future
    match timeout(Duration::from_millis(50), precio("lento")).await {
        Ok(r) => println!("a tiempo: {}", r?),
        Err(_) => println!("timeout"),
    }
    Ok(())
}`,
        },
        { type: "h2", text: "select! y la cancelación" },
        {
          type: "p",
          text: "En Rust, **cancelar un future es soltarlo** (drop). `tokio::select!` espera varios futures y, cuando el primero termina, descarta los demás. Es la base de timeouts, apagados elegantes y carreras entre réplicas.",
        },
        {
          type: "code",
          lang: "rust",
          code: `use tokio::sync::mpsc;

async fn worker(mut rx: mpsc::Receiver<String>, mut apagar: tokio::sync::watch::Receiver<bool>) {
    loop {
        tokio::select! {
            Some(trabajo) = rx.recv() => procesar(trabajo).await,
            _ = apagar.changed() => {
                println!("apagando: drenar y salir");
                break;
            }
        }
    }
}

async fn procesar(t: String) { println!("procesando {t}"); }`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Como un future puede soltarse en cualquier `.await`, tu código debe ser **seguro ante cancelación**: si escribes la mitad de un mensaje y luego esperas, la otra mitad puede no enviarse nunca. Revisa la documentación de cada método usado en `select!` (Tokio indica cuáles son cancel safe) y evita dejar estado a medias entre dos `.await`.",
        },
        { type: "h2", text: "No bloquees el runtime" },
        {
          type: "p",
          text: "Las tareas async son **cooperativas**: solo ceden el hilo en un `.await`. Si una tarea ejecuta código bloqueante (`std::thread::sleep`, lectura síncrona de archivos, un cálculo de varios segundos, un `Mutex` de std retenido mucho tiempo), congela a todas las demás tareas de ese hilo worker y la latencia se dispara.",
        },
        {
          type: "list",
          items: [
            "Usa las versiones async: `tokio::time::sleep`, `tokio::fs`, `tokio::net`.",
            "Para código bloqueante o intensivo en CPU, `tokio::task::spawn_blocking(move || ...)` lo ejecuta en un pool de hilos aparte.",
            "Un `std::sync::Mutex` está bien en async si la sección crítica es corta y **no cruza un `.await`**; si necesitas mantener el lock a través de un `.await`, usa `tokio::sync::Mutex`.",
            "Usa canales de `tokio::sync` (`mpsc`, `oneshot`, `broadcast`, `watch`) para comunicar tareas.",
          ],
        },
        { type: "h2", text: "Send, 'static y async en traits" },
        {
          type: "p",
          text: "`tokio::spawn` exige que el future sea `Send + 'static`, porque el runtime puede moverlo entre hilos. Si mantienes un valor que no es `Send` (como un `Rc` o un guardia de `std::sync::Mutex`) vivo a través de un `.await`, el future deja de ser `Send` y el compilador lo rechaza con un error largo pero preciso: suelta el valor antes del `.await`. Desde Rust 1.75 puedes declarar `async fn` directamente en traits, aunque si necesitas exigir que el future devuelto sea `Send` o usar el trait como `dyn`, el crate `async-trait` o firmas explícitas siguen siendo habituales.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para observar un sistema async en producción, instrumenta con el crate `tracing` (spans por petición que siguen a la tarea a través de los `.await`) y usa `tokio-console` en desarrollo para ver tareas bloqueadas o que nunca terminan.",
        },
      ],
      keyTakeaways: [
        "Una `async fn` devuelve un `Future` perezoso; sin `.await` o un ejecutor, no hace nada.",
        "Tokio aporta el runtime: `#[tokio::main]`, `spawn`, `join!`, `select!` y `timeout`.",
        "Cancelar es soltar el future: escribe código seguro ante cancelación.",
        "Nunca bloquees el runtime; usa APIs async o `spawn_blocking`.",
        "`tokio::spawn` exige futures `Send + 'static`: no cruces un `.await` con un `Rc` o un guardia de std.",
      ],
    },
    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "rust-testing-y-rendimiento",
      title: "Testing y rendimiento en Rust",
      summary:
        "Tests unitarios, de integración y de documentación, property testing, benchmarks, perfiles de release y técnicas para medir y optimizar Rust.",
      skillId: "rust",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "El compilador de Rust elimina categorías enteras de bugs, pero no verifica tu lógica de negocio. Los tests siguen siendo imprescindibles, y Cargo los integra sin configuración. En cuanto al rendimiento, Rust te da el control para lograr velocidades de C, siempre que midas en lugar de adivinar.",
        },
        { type: "h2", text: "Tests unitarios" },
        {
          type: "code",
          lang: "rust",
          code: `pub fn calcular_envio(peso_g: u32, zona: &str) -> Result<u32, String> {
    let base = match zona {
        "local" => 300,
        "nacional" => 900,
        otra => return Err(format!("zona desconocida: {otra}")),
    };
    if peso_g == 0 {
        return Err("el peso debe ser mayor que cero".into());
    }
    Ok(base + (peso_g / 1000) * 150)
}

#[cfg(test)] // solo se compila con cargo test
mod tests {
    use super::*;

    #[test]
    fn local_liviano() {
        assert_eq!(calcular_envio(500, "local"), Ok(300));
    }

    #[test]
    fn zona_invalida() {
        let err = calcular_envio(100, "luna").unwrap_err();
        assert!(err.contains("luna"), "mensaje inesperado: {err}");
    }

    #[test]
    fn devuelve_result() -> Result<(), String> {
        let costo = calcular_envio(12_000, "nacional")?;
        assert_eq!(costo, 900 + 12 * 150);
        Ok(())
    }

    #[test]
    #[should_panic(expected = "índice")]
    fn panics_documentados() {
        let v: Vec<u32> = vec![];
        let _ = v.get(3).expect("índice fuera de rango");
    }
}`,
        },
        {
          type: "list",
          items: [
            "Los tests unitarios viven en el mismo archivo, en un módulo `#[cfg(test)]`, y pueden probar funciones privadas.",
            "Los **tests de integración** van en `tests/*.rs` y solo ven la API pública del crate, como un usuario externo.",
            "Los **doc tests**: los bloques de código en comentarios `///` se compilan y ejecutan con `cargo test`, así que tu documentación nunca queda desactualizada.",
            "`cargo test nombre` filtra tests; `cargo test -- --nocapture` muestra la salida de `println!`; `#[ignore]` marca tests lentos que corres con `-- --ignored`.",
            "Los tests corren en paralelo en hilos: no compartas estado global ni archivos fijos entre ellos.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "El **property testing** con el crate `proptest` genera cientos de entradas aleatorias y, si encuentra un fallo, lo reduce al caso mínimo. Propiedades típicas: serializar y deserializar devuelve el original; ordenar es idempotente; el total nunca es negativo. Para fuzzing guiado por cobertura existe `cargo fuzz`, basado en libFuzzer.",
        },
        { type: "h2", text: "Benchmarks" },
        {
          type: "p",
          text: "Los benchmarks integrados (`#[bench]`) siguen siendo inestables, así que en la práctica se usa el crate **criterion** (o alternativas como divan): ejecuta muchas iteraciones, aplica estadística y te dice si un cambio es significativo. Coloca los benchmarks en `benches/` y ejecútalos con `cargo bench`. Usa `std::hint::black_box` para que el optimizador no elimine el cálculo que quieres medir.",
        },
        {
          type: "code",
          lang: "rust",
          code: `// benches/envio.rs (con criterion como dev-dependency y harness = false)
use criterion::{criterion_group, criterion_main, Criterion};
use std::hint::black_box;
use tienda::calcular_envio;

fn bench_envio(c: &mut Criterion) {
    c.bench_function("envio nacional", |b| {
        b.iter(|| calcular_envio(black_box(12_000), black_box("nacional")))
    });
}

criterion_group!(benches, bench_envio);
criterion_main!(benches);`,
        },
        { type: "h2", text: "Perfiles de compilación" },
        {
          type: "code",
          lang: "toml",
          code: `[profile.release]
opt-level = 3
lto = "fat"          # optimización entre crates: más lento de compilar, más rápido al ejecutar
codegen-units = 1    # mejores optimizaciones a costa de paralelismo al compilar
debug = "line-tables-only"  # símbolos mínimos para perfilar y tener backtraces útiles
overflow-checks = true      # opcional: panic ante overflow también en release`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca midas rendimiento con un build de debug: puede ser de 10 a 100 veces más lento que release, y las conclusiones no se trasladan. Perfila siempre con `--release` e información de depuración habilitada.",
        },
        { type: "h2", text: "Medir y optimizar" },
        {
          type: "p",
          text: "Para encontrar los puntos calientes usa un profiler de muestreo: `perf` en Linux, Instruments en macOS o `cargo flamegraph`, que genera un flame graph en un comando. Para memoria, `heaptrack` o `dhat`. Con los datos en mano, las optimizaciones más rentables en Rust suelen ser:",
        },
        {
          type: "list",
          items: [
            "Eliminar asignaciones: `Vec::with_capacity`, reutilizar buffers con `clear()`, recibir `&str` en lugar de `String`.",
            "Eliminar clones innecesarios que el borrow checker \"pedía\": muchas veces una referencia o reordenar el código basta.",
            "Preferir iteradores a indexar: el compilador puede eliminar las comprobaciones de límites.",
            "Elegir la estructura correcta: `HashMap` frente a `BTreeMap`, o un `Vec` ordenado con búsqueda binaria para pocas claves.",
            "Usar `BufReader` y `BufWriter` para I/O: una llamada al sistema por línea es carísima.",
            "Paralelizar con rayon solo después de optimizar el código secuencial.",
          ],
        },
      ],
      keyTakeaways: [
        "Tests unitarios en `#[cfg(test)]`, de integración en `tests/` y doc tests en los comentarios `///`.",
        "Los tests pueden devolver `Result` y usar `?`; `should_panic` documenta panics esperados.",
        "proptest y cargo fuzz encuentran casos borde que no imaginaste.",
        "Mide con criterion y `black_box`, siempre en `--release`.",
        "Perfila con flamegraphs y ataca primero asignaciones, clones e I/O sin buffer.",
      ],
    },
    {
      slug: "rust-unsafe-ffi-y-seguridad",
      title: "Unsafe, FFI y seguridad en producción",
      summary:
        "Qué permite unsafe, cómo construir abstracciones seguras, FFI con C, Miri, y prácticas de seguridad: cargo audit, cargo deny, overflow y panics.",
      skillId: "rust",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Rust seguro garantiza la ausencia de comportamiento indefinido, pero hay cosas que el compilador no puede verificar: hablar con una biblioteca de C, manipular memoria cruda para una estructura de datos de alto rendimiento, interactuar con el hardware. Para eso existe `unsafe`. Entenderlo bien, y saber cuándo **no** usarlo, junto con las prácticas de seguridad del ecosistema, es lo que se espera de un ingeniero Rust en producción.",
        },
        { type: "h2", text: "Qué permite realmente unsafe" },
        {
          type: "p",
          text: "`unsafe` **no desactiva** el borrow checker ni la verificación de tipos. Solo habilita unas pocas operaciones adicionales cuya corrección pasa a ser tu responsabilidad:",
        },
        {
          type: "list",
          items: [
            "Desreferenciar punteros crudos (`*const T`, `*mut T`).",
            "Llamar funciones marcadas `unsafe`, incluidas todas las de FFI.",
            "Acceder o modificar variables `static mut`.",
            "Implementar traits `unsafe` como `Send` y `Sync`.",
            "Acceder a campos de una `union`.",
          ],
        },
        {
          type: "code",
          lang: "rust",
          code: `/// Divide un slice mutable en dos mitades disjuntas.
/// (std ya ofrece split_at_mut; esto ilustra cómo se implementa)
pub fn dividir_mut<T>(v: &mut [T], mitad: usize) -> (&mut [T], &mut [T]) {
    assert!(mitad <= v.len(), "mitad fuera de rango");
    let len = v.len();
    let ptr = v.as_mut_ptr();
    // SAFETY: mitad <= len (verificado arriba), así que ambos rangos están dentro
    // del slice original y no se solapan; los lifetimes de salida están atados a 'v'.
    unsafe {
        (
            std::slice::from_raw_parts_mut(ptr, mitad),
            std::slice::from_raw_parts_mut(ptr.add(mitad), len - mitad),
        )
    }
}`,
          caption: "Una abstracción segura: la API pública no puede usarse de forma que provoque comportamiento indefinido.",
        },
        {
          type: "p",
          text: "El patrón clave es la **abstracción segura**: encapsular el `unsafe` en una función pequeña cuya interfaz pública sea segura para cualquier llamador, verificando las precondiciones antes del bloque. Documenta cada bloque con un comentario `// SAFETY:` que explique por qué se cumplen los invariantes; clippy puede exigirlo con el lint `undocumented_unsafe_blocks`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ejecuta los tests de cualquier código con `unsafe` bajo **Miri** (`rustup +nightly component add miri` y `cargo +nightly miri test`). Miri interpreta tu programa y detecta comportamiento indefinido: accesos fuera de límites, uso después de liberar, violaciones de aliasing y lecturas de memoria sin inicializar.",
        },
        { type: "h2", text: "FFI: llamar a C y ser llamado desde C" },
        {
          type: "code",
          lang: "rust",
          code: `use std::ffi::{c_char, CStr, CString};

extern "C" {
    fn strlen(s: *const c_char) -> usize; // de la libc
}

pub fn longitud_c(texto: &str) -> Result<usize, std::ffi::NulError> {
    let c = CString::new(texto)?; // falla si texto contiene un byte 0 interno
    // SAFETY: c es un puntero válido a un string terminado en 0 que vive durante la llamada.
    Ok(unsafe { strlen(c.as_ptr()) })
}

/// Expuesta para que la llame código C: nombre sin mangling y ABI de C.
#[no_mangle]
pub extern "C" fn tienda_saludo_len(nombre: *const c_char) -> i64 {
    if nombre.is_null() {
        return -1;
    }
    // SAFETY: el contrato documentado exige un string C válido y terminado en 0.
    let s = unsafe { CStr::from_ptr(nombre) };
    s.to_str().map(|t| t.chars().count() as i64).unwrap_or(-1)
}`,
        },
        {
          type: "list",
          items: [
            "Usa los tipos de `std::ffi` (`c_char`, `c_int`, `CStr`, `CString`) y `#[repr(C)]` en los structs que crucen la frontera.",
            "En la edición 2024 los bloques se escriben `unsafe extern \"C\" { ... }` y el atributo `#[unsafe(no_mangle)]`, para que el riesgo sea explícito.",
            "Un panic que cruza la frontera hacia C es un error grave: captura los panics con `std::panic::catch_unwind` en las funciones exportadas o compila con `panic = \"abort\"`.",
            "Define con claridad quién libera cada memoria: lo que asigna Rust lo libera Rust, y viceversa.",
            "Herramientas como `bindgen` (C hacia Rust) y `cbindgen` (Rust hacia C) generan las declaraciones; para C++ existe `cxx`.",
          ],
        },
        { type: "h2", text: "Seguridad de la cadena de suministro" },
        {
          type: "code",
          lang: "bash",
          code: `cargo install cargo-audit cargo-deny
cargo audit                 # compara Cargo.lock con la base de datos RustSec
cargo deny check            # licencias, crates prohibidos, duplicados y advisories
cargo tree -d               # dependencias duplicadas en versiones distintas
cargo geiger                # (opcional) cuánto unsafe hay en tu árbol de dependencias`,
        },
        {
          type: "p",
          text: "Cada crate que agregas es código de terceros que se ejecuta con tus permisos, y los scripts `build.rs` y las macros procedurales se ejecutan **en tu máquina al compilar**. Revisa la reputación y el mantenimiento antes de agregar dependencias, fija versiones con `Cargo.lock`, ejecuta `cargo audit` en CI y considera `cargo vet` para auditar dependencias en organizaciones grandes.",
        },
        { type: "h2", text: "Errores de seguridad propios de Rust" },
        {
          type: "list",
          items: [
            "**Overflow aritmético**: en release da la vuelta en silencio. En cálculos de dinero, tamaños o índices usa `checked_*`, `saturating_*` o activa `overflow-checks`.",
            "**Panics como denegación de servicio**: un `unwrap`, una indexación `v[i]` o un corte de `&str` con una entrada maliciosa tumban el hilo o la tarea. Valida y usa `get()`.",
            "**Asignaciones sin límite**: `Vec::with_capacity(n)` con un `n` que viene de la red puede agotar la memoria. Acota tamaños al deserializar.",
            "**Secretos en memoria y logs**: no derives `Debug` en tipos con contraseñas o tokens (implementa uno que los oculte) y usa crates como `zeroize` o `secrecy`.",
            "**Comparaciones de secretos** en tiempo constante (crate `subtle`) para evitar ataques de tiempo.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Que un crate esté escrito en Rust no lo hace automáticamente seguro: puede contener `unsafe` incorrecto, lógica vulnerable o dependencias comprometidas. La seguridad de memoria elimina una clase enorme de vulnerabilidades, no todas.",
        },
        { type: "h2", text: "Operar en producción" },
        {
          type: "p",
          text: "Para el despliegue, Rust produce binarios nativos sin runtime: compila con el target `x86_64-unknown-linux-musl` para un binario estático o usa una imagen distroless con glibc, siempre como usuario no root. Instrumenta con `tracing` y `tracing-subscriber` (logs estructurados en JSON y spans), exporta métricas y trazas con OpenTelemetry, y configura `RUST_LOG` para ajustar niveles sin recompilar. Mantén el toolchain actualizado: las versiones estables corrigen también problemas de seguridad de la biblioteca estándar.",
        },
      ],
      keyTakeaways: [
        "`unsafe` habilita unas pocas operaciones extra; no apaga el borrow checker.",
        "Encapsula `unsafe` en abstracciones seguras, con comentarios `// SAFETY:` y tests bajo Miri.",
        "En FFI usa `CStr`/`CString`, `#[repr(C)]` y evita que un panic cruce la frontera.",
        "Audita dependencias con `cargo audit` y `cargo deny` en CI.",
        "Cuida overflow, panics ante entradas maliciosas, asignaciones sin límite y secretos en logs.",
      ],
    },
  ],
};

export default track;
