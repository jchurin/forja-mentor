import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "rust-estadisticas-basicas",
    skillId: "rust",
    kind: "io",
    language: "rust",
    title: "Estadísticas sin desbordamientos",
    difficulty: 1,
    minutes: 12,
    prompt: [
      { type: "p", text: "La entrada trae `n` y luego `n` enteros (`i64`) separados por espacios o saltos de línea. Imprime cuatro líneas: `min: X`, `max: Y`, `suma: S` y `promedio: P`, con el promedio **con dos decimales**. Si `n = 0`, imprime solo `sin datos`." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
5
3 -1 4 1 5
Salida:
min: -1
max: 5
suma: 12
promedio: 2.40` },
      { type: "callout", tone: "warning", text: "La suma de varios `i64` grandes **no cabe en un `i64`**. En modo release Rust no hace panic por overflow: el valor da la vuelta en silencio. Acumula en `i128` (`x as i128`) para obtener el resultado exacto." },
    ],
    hints: [
      "`input.split_whitespace()` y `parse::<i64>()` te dan los números sin importar los saltos de línea.",
      "`format!(\"{:.2}\", x)` (o `{x:.2}` en `println!`) formatea con dos decimales.",
    ],
    starterCode: `use std::io::{self, Read};

fn main() {
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).unwrap();
    let mut tokens = input.split_whitespace();
    let n: usize = tokens.next().and_then(|t| t.parse().ok()).unwrap_or(0);

    // TODO: lee los n números y calcula min, max, suma y promedio
    if n == 0 {
        println!("sin datos");
    }
}
`,
    solution: `use std::io::{self, Read};

fn main() {
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).expect("no se pudo leer stdin");
    let mut tokens = input.split_whitespace();

    let n: usize = tokens.next().and_then(|t| t.parse().ok()).unwrap_or(0);
    let nums: Vec<i64> = tokens.take(n).filter_map(|t| t.parse().ok()).collect();

    if nums.is_empty() {
        println!("sin datos");
        return;
    }

    let min = nums.iter().min().unwrap();
    let max = nums.iter().max().unwrap();
    let suma: i128 = nums.iter().map(|&x| x as i128).sum();
    let promedio = suma as f64 / nums.len() as f64;

    println!("min: {min}");
    println!("max: {max}");
    println!("suma: {suma}");
    println!("promedio: {promedio:.2}");
}
`,
    tests: [
      { name: "ejemplo del enunciado", input: "5\n3 -1 4 1 5\n", expected: "min: -1\nmax: 5\nsuma: 12\npromedio: 2.40\n" },
      { name: "sin datos", input: "0\n", expected: "sin datos\n" },
    ],
    hiddenTests: [
      { name: "un solo número", input: "1\n7\n", expected: "min: 7\nmax: 7\nsuma: 7\npromedio: 7.00\n" },
      { name: "suma mayor que i64::MAX", input: "3\n9000000000000000000 9000000000000000000 9000000000000000000\n", expected: "min: 9000000000000000000\nmax: 9000000000000000000\nsuma: 27000000000000000000\npromedio: 9000000000000000000.00\n" },
      { name: "negativos en varias líneas", input: "4\n-10 -20\n-30 -41\n", expected: "min: -41\nmax: -10\nsuma: -101\npromedio: -25.25\n" },
      { name: "promedio no entero", input: "2\n1 2\n", expected: "min: 1\nmax: 2\nsuma: 3\npromedio: 1.50\n" },
    ],
  },
  {
    id: "rust-agrupar-anagramas",
    skillId: "rust",
    kind: "io",
    language: "rust",
    title: "Agrupar anagramas con HashMap y BTreeSet",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "La entrada es una lista de palabras separadas por espacios o saltos de línea. Dos palabras son anagramas si tienen exactamente los mismos caracteres (`char`) en cualquier orden; se distinguen mayúsculas de minúsculas. Las palabras repetidas cuentan una sola vez." },
      { type: "p", text: "Imprime un grupo por línea, con sus palabras ordenadas y separadas por un espacio. Ordena los grupos por tamaño descendente y, a igual tamaño, por su primera palabra. Todas las comparaciones de texto usan el orden natural de `str` en Rust (por bytes UTF-8, así que las mayúsculas van antes que las minúsculas y `ñ` va después de `z`). Si no hay palabras, imprime `sin palabras`." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
amor roma ramo perro mora
Salida:
amor mora ramo roma
perro` },
      { type: "callout", tone: "tip", text: "La clave del grupo es la palabra con sus `char` ordenados. `entry(clave).or_default().insert(palabra)` sobre un `HashMap<String, BTreeSet<&str>>` agrupa, deduplica y ordena en un solo paso, y los `&str` toman prestado del `String` de entrada sin copiar." },
    ],
    hints: [
      "Ordenar `Vec<char>` con `sort_unstable()` y volver a `String` con `into_iter().collect()`.",
      "`sort_by(|a, b| b.len().cmp(&a.len()).then_with(|| a[0].cmp(b[0])))` combina dos criterios.",
    ],
    starterCode: `use std::collections::HashMap;
use std::io::{self, Read};

fn clave(palabra: &str) -> String {
    // TODO: devuelve los caracteres ordenados
    palabra.to_string()
}

fn main() {
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).unwrap();
    let grupos: HashMap<String, Vec<&str>> = HashMap::new();
    for palabra in input.split_whitespace() {
        let _k = clave(palabra);
        // TODO: agrupa
    }
    if grupos.is_empty() {
        println!("sin palabras");
    }
}
`,
    solution: `use std::collections::{BTreeSet, HashMap};
use std::io::{self, Read};

fn clave(palabra: &str) -> String {
    let mut letras: Vec<char> = palabra.chars().collect();
    letras.sort_unstable();
    letras.into_iter().collect()
}

fn main() {
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).unwrap();

    let mut grupos: HashMap<String, BTreeSet<&str>> = HashMap::new();
    for palabra in input.split_whitespace() {
        grupos.entry(clave(palabra)).or_default().insert(palabra);
    }

    if grupos.is_empty() {
        println!("sin palabras");
        return;
    }

    let mut lista: Vec<Vec<&str>> = grupos.into_values().map(|g| g.into_iter().collect()).collect();
    lista.sort_by(|a, b| b.len().cmp(&a.len()).then_with(|| a[0].cmp(b[0])));

    for grupo in lista {
        println!("{}", grupo.join(" "));
    }
}
`,
    tests: [
      { name: "ejemplo del enunciado", input: "amor roma ramo perro mora\n", expected: "amor mora ramo roma\nperro\n" },
      { name: "repetidas cuentan una vez", input: "sol los sol luna\n", expected: "los sol\nluna\n" },
    ],
    hiddenTests: [
      { name: "entrada vacía", input: "", expected: "sin palabras\n" },
      { name: "mayúsculas y unicode", input: "Roma amor\nñu uñ\n", expected: "uñ ñu\nRoma\namor\n" },
      { name: "grupos de una letra ordenados", input: "b a c ab ba\n", expected: "ab ba\na\nb\nc\n" },
      { name: "varios grupos del mismo tamaño", input: "tres rest pala alpa erst lapa zzz\n", expected: "alpa lapa pala\nerst rest tres\nzzz\n" },
    ],
  },
  {
    id: "rust-calculadora-rpn",
    skillId: "rust",
    kind: "io",
    language: "rust",
    title: "Calculadora RPN con Result y aritmética verificada",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "Cada línea es una expresión en **notación polaca inversa** (RPN) con enteros `i64` y los operadores `+ - * /` separados por espacios; por ejemplo `5 1 2 + 4 * + 3 -` vale 14. La división trunca hacia cero, como el operador `/` de Rust. Las líneas vacías se ignoran." },
      { type: "p", text: "Imprime el resultado de cada línea, o un error con uno de estos mensajes exactos:" },
      { type: "list", items: [
        "`ERROR: division por cero` si se divide entre 0.",
        "`ERROR: desbordamiento` si alguna operación no cabe en `i64` (incluido `i64::MIN / -1`).",
        "`ERROR: expresion invalida` si hay un token que no es número ni operador, faltan operandos o al final no queda exactamente un valor en la pila.",
      ] },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
3 4 +
4 0 /
2 3 4
Salida:
7
ERROR: division por cero
ERROR: expresion invalida` },
      { type: "callout", tone: "tip", text: "Modela los fallos con un `enum` que implemente `Display` y escribe `fn evaluar(expr: &str) -> Result<i64, ErrorRpn>`. Con `?` y `ok_or` el camino feliz queda limpio, y `checked_add`, `checked_mul`, etc. convierten el overflow en `None` en lugar de un panic o un valor incorrecto." },
    ],
    hints: [
      "`-3` es un número (su `parse` funciona); `-` solo es el operador.",
      "Comprueba la división entre cero **antes** de llamar a `checked_div`, porque ambas cosas devuelven `None`.",
    ],
    starterCode: `use std::io::{self, BufRead};

fn evaluar(expr: &str) -> Result<i64, String> {
    let mut pila: Vec<i64> = Vec::new();
    for tok in expr.split_whitespace() {
        // TODO: operadores y errores
        if let Ok(n) = tok.parse::<i64>() {
            pila.push(n);
        }
    }
    pila.pop().ok_or_else(|| "expresion invalida".to_string())
}

fn main() {
    for linea in io::stdin().lock().lines() {
        let linea = linea.unwrap();
        match evaluar(&linea) {
            Ok(v) => println!("{v}"),
            Err(e) => println!("ERROR: {e}"),
        }
    }
}
`,
    solution: `use std::fmt;
use std::io::{self, BufRead};

#[derive(Debug, PartialEq)]
enum ErrorRpn {
    DivisionPorCero,
    Desbordamiento,
    Invalida,
}

impl fmt::Display for ErrorRpn {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        let msg = match self {
            ErrorRpn::DivisionPorCero => "division por cero",
            ErrorRpn::Desbordamiento => "desbordamiento",
            ErrorRpn::Invalida => "expresion invalida",
        };
        write!(f, "{msg}")
    }
}

fn aplicar(op: &str, a: i64, b: i64) -> Result<i64, ErrorRpn> {
    let r = match op {
        "+" => a.checked_add(b),
        "-" => a.checked_sub(b),
        "*" => a.checked_mul(b),
        "/" => {
            if b == 0 {
                return Err(ErrorRpn::DivisionPorCero);
            }
            a.checked_div(b)
        }
        _ => return Err(ErrorRpn::Invalida),
    };
    r.ok_or(ErrorRpn::Desbordamiento)
}

fn evaluar(expr: &str) -> Result<i64, ErrorRpn> {
    let mut pila: Vec<i64> = Vec::new();
    for tok in expr.split_whitespace() {
        match tok {
            "+" | "-" | "*" | "/" => {
                let b = pila.pop().ok_or(ErrorRpn::Invalida)?;
                let a = pila.pop().ok_or(ErrorRpn::Invalida)?;
                pila.push(aplicar(tok, a, b)?);
            }
            _ => pila.push(tok.parse().map_err(|_| ErrorRpn::Invalida)?),
        }
    }
    match pila.as_slice() {
        [unico] => Ok(*unico),
        _ => Err(ErrorRpn::Invalida),
    }
}

fn main() {
    let stdin = io::stdin();
    for linea in stdin.lock().lines() {
        let linea = linea.unwrap();
        if linea.trim().is_empty() {
            continue;
        }
        match evaluar(&linea) {
            Ok(v) => println!("{v}"),
            Err(e) => println!("ERROR: {e}"),
        }
    }
}
`,
    tests: [
      { name: "operaciones básicas", input: "3 4 +\n5 1 2 + 4 * + 3 -\n2 3 4\n", expected: "7\n14\nERROR: expresion invalida\n" },
      { name: "división", input: "4 0 /\n7 2 /\n-7 2 /\n", expected: "ERROR: division por cero\n3\n-3\n" },
    ],
    hiddenTests: [
      { name: "desbordamientos", input: "9223372036854775807 1 +\n-9223372036854775808 -1 /\n", expected: "ERROR: desbordamiento\nERROR: desbordamiento\n" },
      { name: "tokens inválidos y líneas vacías", input: "+\n1 x +\n\n42\n", expected: "ERROR: expresion invalida\nERROR: expresion invalida\n42\n" },
      { name: "negativos y cero", input: "3 -4 *\n10 2 - 3 -\n0 5 /\n", expected: "-12\n5\n0\n" },
      { name: "multiplicación grande", input: "4611686018427387904 2 *\n4611686018427387903 2 *\n", expected: "ERROR: desbordamiento\n9223372036854775806\n" },
    ],
  },
  {
    id: "rust-fusionar-intervalos",
    skillId: "rust",
    kind: "io",
    language: "rust",
    title: "Fusionar intervalos con slices y pattern matching",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "La entrada trae `n` y luego `n` pares `a b` (enteros `i64`) que representan intervalos cerrados `[a, b]`. Si un par viene invertido (`a > b`), intercámbialo. Fusiona los intervalos que se solapan o se tocan (`[1,4]` y `[4,5]` se fusionan en `[1,5]`; `[1,2]` y `[3,4]` no)." },
      { type: "p", text: "Imprime los intervalos resultantes ordenados por inicio, uno por línea (`a b`), y al final `total: L`, donde `L` es la suma de las longitudes `b - a` de los intervalos fusionados." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
4
1 3
2 6
8 10
15 18
Salida:
1 6
8 10
15 18
total: 10` },
      { type: "callout", tone: "info", text: "Tras ordenar, basta una pasada: compara cada intervalo con el último del resultado usando `out.last_mut()` y un `match` con guarda (`Some(u) if a <= u.1 => ...`). Es O(n log n) y no necesita índices manuales." },
    ],
    hints: [
      "Las tuplas `(i64, i64)` se ordenan lexicográficamente con `sort_unstable()`.",
      "`chunks_exact(2)` recorre un slice de números de dos en dos.",
    ],
    starterCode: `use std::io::{self, Read};

fn fusionar(v: Vec<(i64, i64)>) -> Vec<(i64, i64)> {
    // TODO: ordena y fusiona
    v
}

fn main() {
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).unwrap();
    let nums: Vec<i64> = input.split_whitespace().filter_map(|t| t.parse().ok()).collect();
    let intervalos: Vec<(i64, i64)> = nums.get(1..).unwrap_or(&[]).chunks_exact(2).map(|p| (p[0], p[1])).collect();
    for (a, b) in fusionar(intervalos) {
        println!("{a} {b}");
    }
    println!("total: 0");
}
`,
    solution: `use std::io::{self, Read};

fn fusionar(mut v: Vec<(i64, i64)>) -> Vec<(i64, i64)> {
    v.sort_unstable();
    let mut out: Vec<(i64, i64)> = Vec::with_capacity(v.len());
    for (a, b) in v {
        match out.last_mut() {
            Some(ultimo) if a <= ultimo.1 => ultimo.1 = ultimo.1.max(b),
            _ => out.push((a, b)),
        }
    }
    out
}

fn main() {
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).unwrap();
    let nums: Vec<i64> = input.split_whitespace().filter_map(|t| t.parse().ok()).collect();
    let n = nums.first().copied().unwrap_or(0) as usize;

    let intervalos: Vec<(i64, i64)> = nums.get(1..).unwrap_or(&[])
        .chunks_exact(2)
        .take(n)
        .map(|p| if p[0] <= p[1] { (p[0], p[1]) } else { (p[1], p[0]) })
        .collect();

    let fusionados = fusionar(intervalos);
    let mut total: i64 = 0;
    for (a, b) in &fusionados {
        println!("{a} {b}");
        total += b - a;
    }
    println!("total: {total}");
}
`,
    tests: [
      { name: "ejemplo del enunciado", input: "4\n1 3\n2 6\n8 10\n15 18\n", expected: "1 6\n8 10\n15 18\ntotal: 10\n" },
      { name: "intervalos que se tocan", input: "2\n1 4\n4 5\n", expected: "1 5\ntotal: 4\n" },
    ],
    hiddenTests: [
      { name: "sin intervalos", input: "0\n", expected: "total: 0\n" },
      { name: "invertidos, negativos y de longitud cero", input: "3\n5 1\n-3 -1\n0 0\n", expected: "-3 -1\n0 0\n1 5\ntotal: 6\n" },
      { name: "uno contiene a los demás", input: "3\n1 10\n2 3\n4 5\n", expected: "1 10\ntotal: 9\n" },
      { name: "desordenados que encadenan", input: "3\n1 2\n3 4\n2 3\n", expected: "1 4\ntotal: 3\n" },
      { name: "adyacentes pero separados", input: "2\n3 4\n1 2\n", expected: "1 2\n3 4\ntotal: 2\n" },
    ],
  },
  {
    id: "rust-cache-lru",
    skillId: "rust",
    kind: "io",
    language: "rust",
    title: "Una caché LRU con HashMap y BTreeMap",
    difficulty: 3,
    minutes: 35,
    prompt: [
      { type: "p", text: "Implementa una caché **LRU** (least recently used). La primera línea trae la capacidad `c` (puede ser 0). Cada línea siguiente es un comando:" },
      { type: "list", items: [
        "`PUT <clave> <valor>` guarda el valor (`i64`). Si la clave ya existe, actualiza el valor y la marca como la más reciente. Si es nueva y la caché está llena, primero expulsa la clave usada hace más tiempo. Con capacidad 0 no guarda nada.",
        "`GET <clave>` imprime el valor, o `NULL` si no está. Un `GET` exitoso también cuenta como uso.",
      ] },
      { type: "p", text: "Ignora las líneas mal formadas. Al terminar imprime `ORDEN:` seguido de las claves presentes, de la más reciente a la más antigua, separadas por un espacio. Las claves pueden contener cualquier carácter Unicode excepto espacios." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
2
PUT a 1
PUT b 2
GET a
PUT c 3
GET b
GET c
Salida:
1
NULL
3
ORDEN: c a` },
      { type: "callout", tone: "tip", text: "Lleva un reloj lógico `u64` que aumenta con cada uso. Guarda `clave -> (valor, marca)` en un `HashMap` y `marca -> clave` en un `BTreeMap`: la entrada más antigua es `pop_first()`. Cada operación queda en O(log n) sin listas enlazadas ni `unsafe`, y el borrow checker no te pelea." },
    ],
    hints: [
      "Cuando actualices la marca de una clave, borra la marca vieja del `BTreeMap` antes de insertar la nueva.",
      "`match partes.as_slice() { [\"GET\", k] => ..., [\"PUT\", k, v] => ..., _ => {} }` despacha comandos con slice patterns.",
    ],
    starterCode: `use std::collections::HashMap;
use std::io::{self, BufRead};

fn main() {
    let stdin = io::stdin();
    let mut lineas = stdin.lock().lines().map(|l| l.unwrap());
    let capacidad: usize = lineas.next().and_then(|l| l.trim().parse().ok()).unwrap_or(0);
    let mut datos: HashMap<String, i64> = HashMap::new();
    let _ = capacidad;

    for linea in lineas {
        let partes: Vec<&str> = linea.split_whitespace().collect();
        match partes.as_slice() {
            ["GET", k] => match datos.get(*k) {
                Some(v) => println!("{v}"),
                None => println!("NULL"),
            },
            ["PUT", k, v] => {
                // TODO: respeta la capacidad y expulsa la clave menos reciente
                if let Ok(v) = v.parse() {
                    datos.insert(k.to_string(), v);
                }
            }
            _ => {}
        }
    }
    println!("ORDEN:");
}
`,
    solution: `use std::collections::{BTreeMap, HashMap};
use std::io::{self, BufRead, Write};

struct Lru {
    capacidad: usize,
    reloj: u64,
    datos: HashMap<String, (i64, u64)>,
    por_uso: BTreeMap<u64, String>,
}

impl Lru {
    fn new(capacidad: usize) -> Self {
        Lru { capacidad, reloj: 0, datos: HashMap::new(), por_uso: BTreeMap::new() }
    }

    fn tocar(&mut self, clave: &str) {
        if let Some((_, marca)) = self.datos.get_mut(clave) {
            self.por_uso.remove(marca);
            self.reloj += 1;
            *marca = self.reloj;
            self.por_uso.insert(self.reloj, clave.to_string());
        }
    }

    fn get(&mut self, clave: &str) -> Option<i64> {
        let valor = self.datos.get(clave)?.0;
        self.tocar(clave);
        Some(valor)
    }

    fn put(&mut self, clave: &str, valor: i64) {
        if self.capacidad == 0 {
            return;
        }
        if let Some(entrada) = self.datos.get_mut(clave) {
            entrada.0 = valor;
            self.tocar(clave);
            return;
        }
        if self.datos.len() == self.capacidad {
            if let Some((_, victima)) = self.por_uso.pop_first() {
                self.datos.remove(&victima);
            }
        }
        self.reloj += 1;
        self.datos.insert(clave.to_string(), (valor, self.reloj));
        self.por_uso.insert(self.reloj, clave.to_string());
    }

    fn orden(&self) -> Vec<&str> {
        self.por_uso.values().rev().map(String::as_str).collect()
    }
}

fn main() {
    let stdin = io::stdin();
    let mut lineas = stdin.lock().lines().map(|l| l.unwrap());
    let capacidad: usize = lineas.next().and_then(|l| l.trim().parse().ok()).unwrap_or(0);
    let mut cache = Lru::new(capacidad);
    let mut out = io::BufWriter::new(io::stdout().lock());

    for linea in lineas {
        let partes: Vec<&str> = linea.split_whitespace().collect();
        match partes.as_slice() {
            ["GET", k] => match cache.get(k) {
                Some(v) => writeln!(out, "{v}").unwrap(),
                None => writeln!(out, "NULL").unwrap(),
            },
            ["PUT", k, v] => {
                if let Ok(v) = v.parse() {
                    cache.put(k, v);
                }
            }
            _ => {}
        }
    }
    writeln!(out, "ORDEN: {}", cache.orden().join(" ")).unwrap();
}
`,
    tests: [
      { name: "ejemplo del enunciado", input: "2\nPUT a 1\nPUT b 2\nGET a\nPUT c 3\nGET b\nGET c\n", expected: "1\nNULL\n3\nORDEN: c a\n" },
      { name: "actualizar una clave existente", input: "1\nPUT x 5\nPUT x 7\nGET x\nGET y\n", expected: "7\nNULL\nORDEN: x\n" },
    ],
    hiddenTests: [
      { name: "capacidad cero", input: "0\nPUT a 1\nGET a\n", expected: "NULL\nORDEN:\n" },
      { name: "secuencia larga de expulsiones", input: "3\nPUT a 1\nPUT b 2\nPUT c 3\nGET a\nPUT d 4\nGET b\nGET a\nPUT c 30\nPUT e 5\nGET d\nGET c\n", expected: "1\nNULL\n1\nNULL\n30\nORDEN: c e a\n" },
      { name: "claves unicode y valores negativos", input: "2\nGET z\nPUT ñ -1\nGET ñ\n", expected: "NULL\n-1\nORDEN: ñ\n" },
      { name: "PUT existente refresca la recencia", input: "2\nPUT a 1\nPUT b 2\nPUT a 10\nPUT c 3\nGET a\nGET b\n", expected: "10\nNULL\nORDEN: a c\n" },
      { name: "líneas mal formadas se ignoran", input: "2\nPUT a\nPUT a uno\nDEL a\nPUT b 2\nGET b\n", expected: "2\nORDEN: b\n" },
    ],
  },
];

export default exercises;
