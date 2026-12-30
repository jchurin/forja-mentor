import type { Lesson } from "../../types";

/** PHP: final de Funciones y datos, Objetos y proyectos, y comienzo de La web y los datos (lecciones 9–16). Ver docs/curriculum/php.md */
const lessons: Lesson[] = [
  // ───────────────────────── 9 ─────────────────────────
  {
    slug: "php-strings-unicode-y-regex",
    title: "Texto de verdad: Unicode y expresiones regulares",
    summary: "Trabaja con texto con tildes y eñes usando mb_*, busca patrones con preg_match_all y preg_split, y valida números que llegan como texto.",
    skillId: "php",
    level: "intermedio",
    minutes: 9,
    module: "Funciones y datos",
    objective: "contar y transformar texto con tildes y eñes, buscar patrones con `preg_*` y validar números que llegan como texto.",
    blocks: [
      {
        type: "p",
        text: "Quieres saber qué palabras se repiten más en las reseñas de la panadería. Pruebas con `strlen('ñandú')` y PHP dice 7, aunque la palabra tiene 5 letras. Después pasas «PAN DE CAMPO Ñ» a minúsculas con `strtolower` y la Ñ queda igual. No es un bug de PHP: es la diferencia entre bytes y caracteres.",
      },
      {
        type: "term",
        term: "UTF-8",
        definition: "la forma más usada de guardar texto en bytes. Las letras básicas ocupan 1 byte; la ñ, las tildes y los emojis ocupan 2 a 4. Es la codificación que deberías usar siempre.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un tren de vagones: cada byte es un vagón, y cada letra es un pasajero. Casi todos los pasajeros viajan en un vagón, pero la ñ y las tildes ocupan dos. Las funciones clásicas de PHP cuentan vagones; las funciones `mb_` cuentan pasajeros.",
      },
      { type: "h2", text: "Funciones de texto que entienden Unicode" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$palabra = 'Ñandú';

echo strlen($palabra);           // 7: cuenta bytes
echo mb_strlen($palabra);        // 5: cuenta caracteres
echo mb_strtolower($palabra);    // ñandú
echo mb_substr($palabra, 0, 3);  // Ñan

echo trim('  pan  ');                        // 'pan'
echo str_contains('pan de campo', 'campo');  // 1 (true)
$partes = explode(',', 'pan,budín,chipá');   // ['pan', 'budín', 'chipá']
echo implode(' | ', $partes);                // pan | budín | chipá`,
      },
      {
        type: "p",
        text: "Las funciones con prefijo `mb_` («multibyte») trabajan con caracteres: úsalas cuando el texto pueda tener tildes, eñes o emojis, o sea, casi siempre con texto de personas. `explode` corta un string por un separador e `implode` hace lo inverso. `str_contains`, `str_starts_with` y `str_ends_with` responden lo que su nombre dice.",
      },
      {
        type: "check",
        question: "Un formulario limita el nombre a 20 caracteres y lo validas con `strlen($nombre) > 20`. Un cliente llamado «Iñaki Núñez Ibáñez» (18 caracteres) no puede registrarse. ¿Por qué?",
        options: [
          "Porque los espacios cuentan doble en `strlen` y el nombre tiene dos espacios.",
          "Porque `strlen` cuenta bytes y cada tilde o ñ ocupa 2: hay que usar `mb_strlen`.",
          "Porque `strlen` no funciona con mayúsculas y las cuenta como dos caracteres.",
        ],
        answer: 1,
        explanation: "El nombre tiene 18 caracteres, pero ocupa 23 bytes: cada ñ y cada letra con tilde ocupa 2. `strlen` cuenta bytes, así que con texto en español casi siempre da más que los caracteres que ve una persona. Para límites de longitud pensados en personas, usa `mb_strlen`.",
      },
      { type: "h2", text: "Buscar patrones con expresiones regulares" },
      {
        type: "term",
        term: "Expresión regular",
        definition: "un patrón que describe qué texto buscas, como «una o más letras seguidas» o «un código de 4 dígitos». En PHP se usan con las funciones `preg_`.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
$resena = '¡El PAN estaba rico! El pan, el mejor.';

preg_match_all('/[\\p{L}\\p{N}]+/u', mb_strtolower($resena), $m);
$conteo = array_count_values($m[0]);   // ['el' => 3, 'pan' => 2, ...]
arsort($conteo);

$numeros = preg_split('/\\s+/', trim('3   5 -2 10'));   // ['3', '5', '-2', '10']
$valido  = preg_match('/^\\d{4}$/', '1425') === 1;      // true: 4 dígitos`,
        caption: "El modificador u al final del patrón es imprescindible con texto UTF-8.",
      },
      {
        type: "p",
        text: "Lee el patrón por partes: `\\p{L}` es «cualquier letra de cualquier idioma», `\\p{N}` «cualquier dígito», los corchetes dicen «uno de estos» y `+` «uno o más seguidos». `preg_match_all` guarda todas las coincidencias en `$m[0]`. `\\s+` en `preg_split` significa «uno o más espacios», así que corta aunque haya varios. `^` y `$` marcan el inicio y el final del texto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Sin la `u` final, `preg_` trabaja con bytes y puede partir una ñ por la mitad. Y no intentes validar emails o HTML con una expresión regular casera: para emails usa `filter_var($email, FILTER_VALIDATE_EMAIL)`.",
      },
      { type: "h2", text: "Números que llegan como texto" },
      {
        type: "p",
        text: "Archivos CSV, formularios y la terminal entregan texto. Antes de calcular, valida. `(int) 'abc'` da 0 sin avisar, así que no sirve para validar. `filter_var` con `FILTER_VALIDATE_INT` devuelve el entero o `false`, y `is_numeric` dice si un texto es un número válido, con decimales incluidos.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
var_dump(filter_var('-3', FILTER_VALIDATE_INT));    // int(-3)
var_dump(filter_var('3.5', FILTER_VALIDATE_INT));   // bool(false)
var_dump(is_numeric('19.99'));                       // bool(true)
var_dump(is_numeric('19,99'));                       // bool(false): coma no

// Dinero: pásalo a centavos enteros antes de sumar
$centavos = (int) round((float) '19.99' * 100);     // 1999
printf('%.2f', $centavos / 100);                     // 19.99`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los decimales de la computadora no son exactos: `0.1 + 0.2` no da exactamente 0.3. Para dinero, trabaja en centavos con enteros y divide por 100 solo al mostrar. En sistemas grandes se usan librerías de dinero o la extensión `bcmath`.",
      },
      {
        type: "try",
        prompt: "Recibes la línea `'budín, 2, 3500'`. Sepárala en tres campos sin espacios sobrantes y valida que la cantidad sea un entero y el precio un número.",
        answer: "`$campos = array_map('trim', explode(',', $linea));` da `['budín', '2', '3500']`. Luego `filter_var($campos[1], FILTER_VALIDATE_INT) !== false` comprueba la cantidad e `is_numeric($campos[2])` el precio. Comprueba también que haya exactamente 3 campos con `count($campos) === 3` antes de leerlos.",
      },
      {
        type: "check",
        question: "Lees la cantidad de un CSV con `$cantidad = (int) $campo;`. Una línea trae `'dos'` en ese campo. ¿Qué pasa?",
        options: [
          "PHP lanza un error en esa conversión y te enteras de cuál es la línea mala del CSV.",
          "`$cantidad` vale 0 en silencio y la venta se suma como si no existiera.",
          "`$cantidad` vale 2, porque PHP entiende números escritos en palabras en español.",
        ],
        answer: 1,
        explanation: "La conversión con `(int)` nunca falla: lo que no entiende lo vuelve 0. Para datos externos, valida primero con `filter_var` o `is_numeric` y cuenta o rechaza las líneas inválidas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes procesar texto línea por línea. Pero ¿qué pasa si el archivo de ventas pesa 2 GB? Cargarlo entero haría que PHP se quede sin memoria. En la próxima lección vas a ver los generadores, que leen datos de a uno.",
      },
    ],
    keyTakeaways: [
      "Con texto de personas usa funciones `mb_`: `strlen` cuenta bytes, `mb_strlen` cuenta caracteres.",
      "Las funciones `preg_` buscan patrones; con UTF-8 agrega siempre el modificador `u`.",
      "Valida números externos con `filter_var` o `is_numeric`: `(int)` convierte lo inválido en 0 sin avisar.",
      "Para dinero, trabaja en centavos enteros y divide solo al mostrar.",
    ],
    practice: ["php-suma-promedio-maximo", "php-frecuencia-de-palabras", "php-agrupar-ventas-csv"],
  },
  // ───────────────────────── 10 ─────────────────────────
  {
    slug: "php-generadores-y-archivos-grandes",
    title: "Generadores: archivos grandes con poca memoria",
    summary: "Procesa archivos enormes en PHP sin quedarte sin memoria: memory_limit, leer línea por línea y generadores con yield.",
    skillId: "php",
    level: "intermedio",
    minutes: 7,
    module: "Funciones y datos",
    objective: "procesar un archivo enorme línea por línea con un generador sin superar `memory_limit`.",
    blocks: [
      {
        type: "p",
        text: "La panadería exporta todas sus ventas del año en un CSV (un archivo de texto con un dato por línea y los campos separados por comas) de 2 GB. Tu script hace `file('ventas.csv')` para tener todas las líneas en un array y, a los pocos segundos, muere con `Allowed memory size exhausted`. El problema no es el cálculo: es intentar tener todo el archivo en memoria a la vez.",
      },
      {
        type: "term",
        term: "memory_limit",
        definition: "el máximo de memoria que PHP deja usar a un script. Existe para que un programa con un error no se coma toda la memoria del servidor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la caja del supermercado. Nadie pone todo el carrito sobre el mostrador de una vez: la cinta trae los productos de a uno, la cajera los pasa y el mostrador nunca se llena. Un generador es esa cinta: entrega un dato, espera a que lo uses y recién entonces trae el siguiente.",
      },
      { type: "h2", text: "Un generador con yield" },
      {
        type: "term",
        term: "Generador",
        definition: "una función que, en lugar de devolver un array completo, entrega los valores de a uno con `yield`. Se recorre con `foreach` como si fuera un array.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
declare(strict_types=1);

function leerCsv(string $ruta): Generator
{
    $f = fopen($ruta, 'r') ?: throw new RuntimeException("No se pudo abrir $ruta");
    try {
        $cabecera = fgetcsv($f, escape: '');
        while (($fila = fgetcsv($f, escape: '')) !== false) {
            yield array_combine($cabecera, $fila);   // entrega una fila y pausa
        }
    } finally {
        fclose($f);                                   // se cierra aunque algo falle
    }
}`,
      },
      {
        type: "p",
        text: "`fopen` abre el archivo sin leerlo entero; si falla, `?: throw` corta el programa con un error claro (las excepciones tienen su propia lección más adelante). `fgetcsv` lee una sola línea y la separa en campos (el `escape: ''` desactiva un comportamiento antiguo de PHP con las barras invertidas). `yield` entrega la fila, con la cabecera como claves, y **pausa** la función hasta que el `foreach` pida la siguiente. El bloque `finally` cierra el archivo pase lo que pase.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
$total = 0;
foreach (leerCsv('ventas.csv') as $venta) {
    $total += (int) $venta['centavos'];
}
printf("Total: %.2f\\n", $total / 100);
printf("Memoria máxima: %.1f MB\\n", memory_get_peak_usage() / 1048576);`,
        caption: "La memoria máxima es casi la misma con 1.000 filas o con 10 millones.",
      },
      {
        type: "check",
        question: "Agregas un `echo 'empiezo';` como primera línea de `leerCsv` y escribes `$filas = leerCsv('ventas.csv');` sin ningún `foreach`. ¿Se muestra «empiezo»?",
        options: [
          "Sí, porque llamaste a la función y su primera línea se ejecuta enseguida.",
          "No: llamar a un generador solo crea el objeto; el código corre al pedir el primer valor.",
          "Sí, y además lee todo el archivo por adelantado para tener las filas listas.",
        ],
        answer: 1,
        explanation: "Los generadores son perezosos: no hacen nada hasta que los recorres. Esto sorprende al principio, por ejemplo cuando esperas que un error de «archivo no encontrado» aparezca en la llamada y aparece recién en el `foreach`.",
      },
      { type: "h2", text: "Cuándo usarlos y sus límites" },
      {
        type: "compare",
        caption: "Array completo frente a generador",
        columns: ["Array (file, fetchAll)", "Generador (yield)"],
        rows: [
          { label: "Memoria", values: ["Crece con el tamaño de los datos", "Casi constante"] },
          { label: "Recorrer dos veces", values: ["Sí", "No: hay que crear otro"] },
          { label: "Saber cuántos hay", values: ["`count()` al instante", "Solo recorriendo hasta el final"] },
          { label: "Ideal para", values: ["Datos chicos que reusas", "Archivos grandes, exportaciones, resultados de BD"] },
        ],
      },
      {
        type: "p",
        text: "Los generadores brillan en importaciones, exportaciones y reportes sobre muchos datos. Si el array es chico y lo vas a recorrer varias veces, un array común es más simple. Un generador que ya terminó no se puede volver a recorrer: si lo intentas, PHP lanza una excepción.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar un generador y después convertirlo en array con `iterator_to_array` «para comodidad». Vuelves a cargar todo en memoria y pierdes la ventaja. Si necesitas varios cálculos, hazlos todos en el mismo recorrido.",
      },
      {
        type: "try",
        prompt: "Escribe un generador `soloPagadas(iterable $ventas)` que reciba las ventas de `leerCsv` y entregue solo las que tengan `'estado' === 'pagada'`. ¿Cómo lo combinarías con el `foreach` de arriba?",
        answer: "`function soloPagadas(iterable $ventas): Generator { foreach ($ventas as $v) { if ($v['estado'] === 'pagada') { yield $v; } } }`. Se encadenan: `foreach (soloPagadas(leerCsv('ventas.csv')) as $venta) { ... }`. Cada fila pasa por los dos generadores de a una, y la memoria sigue siendo casi constante.",
      },
      {
        type: "check",
        question: "Necesitas el total vendido y la cantidad de ventas de un CSV de 3 GB. ¿Qué enfoque conviene?",
        options: [
          "Cargar el archivo con `file()` y usar `array_sum` y `count` sobre las líneas.",
          "Recorrer el generador una sola vez, acumulando el total y un contador.",
          "Recorrer el generador dos veces: una para sumar los importes y otra para contar.",
        ],
        answer: 1,
        explanation: "Con `file()` te quedas sin memoria, y un generador terminado no se puede recorrer de nuevo. Acumular todo lo que necesitas en un solo recorrido es la forma eficiente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora representaste productos y pedidos con arrays. Funciona, pero un error de escritura en una clave (`'precoi'`) no te avisa nada. En el próximo módulo vas a modelar tus datos con clases y objetos, y PHP empezará a atrapar esos errores por ti.",
      },
    ],
    keyTakeaways: [
      "Cargar un archivo grande entero en un array puede superar `memory_limit`.",
      "Un generador entrega valores de a uno con `yield` y se recorre con `foreach`, con memoria casi constante.",
      "Los generadores son perezosos: no ejecutan nada hasta que los recorres, y no se pueden recorrer dos veces.",
      "Usa `try`/`finally` dentro del generador para cerrar archivos pase lo que pase.",
    ],
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    slug: "php-clases-y-objetos",
    title: "Clases y objetos",
    summary: "Modela tus datos con clases en PHP: constructor con promoción, propiedades readonly, visibilidad, objetos de valor inmutables y cómo se comparten los objetos.",
    skillId: "php",
    level: "intermedio",
    minutes: 9,
    module: "Objetos y proyectos",
    objective: "escribir una clase con promoción de constructor, propiedades `readonly` y visibilidad asimétrica, y crear objetos de valor inmutables.",
    blocks: [
      {
        type: "p",
        text: "En tu código, un producto es un array: `['nombre' => 'budín', 'precio' => 3500]`. Un día alguien escribe `$p['precoi']` y PHP solo muestra un aviso perdido en un log. Otro le pone precio negativo y nadie lo frena. Los arrays aceptan cualquier cosa; para datos importantes quieres algo que se defienda solo.",
      },
      {
        type: "term",
        term: "Clase",
        definition: "un molde que describe qué datos tiene algo (sus propiedades) y qué puede hacer (sus métodos). Por ejemplo, la clase `Producto`.",
      },
      {
        type: "term",
        term: "Objeto",
        definition: "una cosa concreta creada con el molde: el budín de 3500 es un objeto de la clase `Producto`. Se crea con `new`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una clase es como el formulario de alta de un producto en el sistema: tiene campos fijos, cada uno con su formato, y no te deja guardarlo con el precio vacío. Cada producto cargado con ese formulario es un objeto. La analogía se rompe en algo: el objeto, además de datos, trae sus propias acciones, como «aplicar descuento».",
      },
      { type: "h2", text: "Tu primera clase" },
      {
        type: "code",
        lang: "php",
        code: `final class Producto
{
    public function __construct(
        public readonly string $nombre,
        public readonly int $precioCentavos,
    ) {
        if ($precioCentavos < 0) {
            throw new InvalidArgumentException('El precio no puede ser negativo');
        }
    }
    public function conDescuento(float $porcentaje): self
    {
        return new self($this->nombre, (int) round($this->precioCentavos * (1 - $porcentaje)));
    }
}`,
      },
      {
        type: "p",
        text: "`__construct` es el **constructor**: se ejecuta al hacer `new Producto('budín', 350000)`. Escribir `public readonly string $nombre` dentro de sus paréntesis declara la propiedad y le asigna el valor en un solo paso (se llama promoción de constructor). `$this` es «este objeto». Si el precio es negativo, `throw` corta todo con un error y el objeto ni siquiera llega a existir (verás `throw` a fondo en la lección de excepciones).",
      },
      {
        type: "term",
        term: "readonly",
        definition: "una propiedad que se asigna una sola vez, al construir el objeto, y después no se puede cambiar. Intentarlo lanza un `Error`.",
      },
      {
        type: "check",
        question: "Con la clase de arriba, haces `$budin = new Producto('budín', 350000);` y después `$budin->precioCentavos = 100;`. ¿Qué pasa?",
        options: [
          "El precio pasa a 100 y el objeto original queda modificado.",
          "PHP lanza un `Error`: la propiedad es `readonly` y ya fue asignada.",
          "Se crea un producto nuevo con precio 100 y `$budin` pasa a apuntarlo.",
        ],
        answer: 1,
        explanation: "Una propiedad `readonly` solo se escribe una vez. Para «cambiar» el precio, el diseño de la clase te ofrece `conDescuento`, que devuelve un objeto **nuevo** y deja intacto el original.",
      },
      { type: "h2", text: "Objetos inmutables y por qué convienen" },
      {
        type: "p",
        text: "`Producto` es un **objeto de valor**: representa un dato y nunca cambia después de creado. Para modificarlo, devuelves uno nuevo, como hace `conDescuento`. Así nadie te cambia un precio «por detrás». Si todas las propiedades son readonly, puedes escribir `final readonly class Producto` y ahorrarte repetir `readonly`. `final` significa que nadie puede heredar de la clase; es un buen valor por defecto.",
      },
      {
        type: "p",
        text: "Ojo con una diferencia clave respecto de los arrays: los objetos **se comparten**. Si pasas un objeto a una función y esta cambia una propiedad, el cambio se ve afuera, porque ambos apuntan al mismo objeto. Es otra razón para preferir objetos inmutables en datos de negocio.",
      },
      {
        type: "compare",
        caption: "Array asociativo frente a objeto",
        columns: ["Array", "Objeto de una clase"],
        rows: [
          { label: "Clave mal escrita", values: ["Aviso y `null`", "Error claro, y el editor te avisa antes"] },
          { label: "Validar datos", values: ["Lo haces en cada lugar", "Una vez, en el constructor"] },
          { label: "Pasarlo a una función", values: ["Se copia", "Se comparte el mismo objeto"] },
          { label: "Acciones propias", values: ["No", "Sí: métodos"] },
        ],
      },
      {
        type: "check",
        question: "Una función `aplicarPromo(Pedido $pedido)` hace `$pedido->descuento = 0.2;` (la propiedad no es readonly). Después de llamarla, ¿el pedido original tiene descuento?",
        options: [
          "No, la función recibió una copia del pedido, como pasa con los arrays.",
          "Sí: los objetos se comparten, así que la función cambió el mismo pedido.",
          "Depende de si la función devuelve el pedido modificado con `return` al terminar.",
        ],
        answer: 1,
        explanation: "Al pasar un objeto, la función recibe una referencia al mismo objeto, no una copia. Por eso los cambios se ven afuera aunque no haya `return`. Los arrays se comportan al revés: se copian.",
      },
      { type: "h2", text: "Leer en público, escribir en privado" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// Requiere PHP 8.4 o posterior
final class Carrito
{
    public private(set) int $totalCentavos = 0;   // todos leen, solo la clase escribe

    public function agregar(Producto $p, int $cantidad = 1): void
    {
        $this->totalCentavos += $p->precioCentavos * $cantidad;
    }
}

$carrito = new Carrito();
$carrito->agregar(new Producto('budín', 350000), 2);
echo $carrito->totalCentavos;    // 700000`,
      },
      {
        type: "p",
        text: "No todo puede ser inmutable: un carrito cambia a medida que agregas cosas. La **visibilidad asimétrica** `public private(set)` deja que cualquiera lea el total, pero solo los métodos de la clase pueden modificarlo. `private` significa «solo desde adentro de la clase» y `public`, «desde cualquier lado». Antes de PHP 8.4 esto se hacía con una propiedad privada y un método `getTotal()`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si tu servidor corre una versión anterior a 8.4, `private(set)` es un error de sintaxis. Declara la versión mínima del proyecto en `composer.json` (lo verás en la lección de Composer) antes de usar novedades de una versión.",
      },
      {
        type: "try",
        prompt: "Diseña una clase `Email` que reciba un string en el constructor, lance `InvalidArgumentException` si no es un email válido y guarde el valor en minúsculas en una propiedad readonly.",
        answer: "`final readonly class Email { public string $valor; public function __construct(string $valor) { if (filter_var($valor, FILTER_VALIDATE_EMAIL) === false) { throw new InvalidArgumentException('Email inválido'); } $this->valor = mb_strtolower($valor); } }`. Aquí no se usa promoción porque el valor se transforma antes de guardarlo. Desde entonces, cualquier función que reciba un `Email` sabe que es válido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes clases que se defienden solas. El siguiente paso es lograr que se puedan intercambiar: pagar con tarjeta o con transferencia sin reescribir el checkout. Para eso están las interfaces, que verás en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Una clase es un molde con propiedades y métodos; un objeto es una instancia creada con `new`.",
      "La promoción de constructor declara y asigna propiedades en un paso; el constructor es el lugar para validar.",
      "Las propiedades `readonly` permiten objetos de valor inmutables: para cambiarlos, devuelves uno nuevo.",
      "Los objetos se comparten al pasarlos a funciones; `public private(set)` (PHP 8.4+) deja leer sin dejar escribir.",
    ],
  },
  // ───────────────────────── 12 ─────────────────────────
  {
    slug: "php-interfaces-traits-y-composicion",
    title: "Interfaces, traits y composición",
    summary: "Define contratos con interfaces, inyecta dependencias por constructor y decide entre interfaz, clase abstracta y trait en PHP.",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "Objetos y proyectos",
    objective: "definir un contrato con una interfaz, inyectar dependencias por constructor y decidir entre interfaz, clase abstracta y trait.",
    blocks: [
      {
        type: "p",
        text: "Tu checkout cobra con una pasarela de pagos y el código la usa directamente en diez lugares. Ahora el negocio quiere sumar transferencias, y en los tests no quieres cobrar de verdad cada vez. Si el checkout depende de una pasarela concreta, cada cambio te obliga a tocarlo todo.",
      },
      {
        type: "term",
        term: "Interfaz",
        definition: "un contrato que dice qué métodos debe tener una clase, sin decir cómo funcionan. Cualquier clase que lo cumpla se puede usar donde se pida esa interfaz.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un enchufe. La pared no sabe si le conectas una lámpara, un cargador o una licuadora: solo exige que la ficha tenga la forma correcta. La interfaz es la forma del enchufe; cada clase que la implementa es un aparato distinto que encaja.",
      },
      { type: "h2", text: "Un contrato y dos implementaciones" },
      {
        type: "code",
        lang: "php",
        code: `<?php
interface MedioDePago
{
    public function cobrar(int $centavos, string $referencia): bool;
}

final class PagoConTarjeta implements MedioDePago
{
    public function cobrar(int $centavos, string $referencia): bool
    {
        return true;   // aquí iría la llamada a la API de la pasarela
    }
}`,
      },
      {
        type: "p",
        text: "`implements MedioDePago` es una promesa: la clase tiene un método `cobrar` con esa firma exacta. Si falta o tiene otros tipos, PHP no la deja cargar. Y cualquier otra clase puede cumplir el mismo contrato, por ejemplo una que no cobre nada:",
      },
      {
        type: "code",
        lang: "php",
        code: `final class PagoFalso implements MedioDePago   // un doble para tests
{
    public array $cobros = [];

    public function cobrar(int $centavos, string $referencia): bool
    {
        $this->cobros[] = $centavos;   // no cobra: solo anota
        return true;
    }
}`,
      },
      { type: "h2", text: "Pedir lo que necesitas por el constructor" },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "en lugar de que una clase cree por su cuenta lo que necesita, se lo pasan desde afuera, normalmente por el constructor.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
final class Checkout
{
    public function __construct(private MedioDePago $pago) {}

    public function confirmar(int $centavos, string $pedidoId): string
    {
        return $this->pago->cobrar($centavos, $pedidoId) ? 'pagado' : 'rechazado';
    }
}

$enProduccion = new Checkout(new PagoConTarjeta());
$enTests      = new Checkout(new PagoFalso());`,
      },
      {
        type: "p",
        text: "`Checkout` pide «algo que sea un `MedioDePago`», no una clase concreta. Así, el mismo código funciona con tarjeta, con transferencia o con el doble de pruebas. Laravel y Symfony traen un **contenedor** que arma estos objetos automáticamente, pero la idea es la misma: las dependencias entran por el constructor.",
      },
      {
        type: "check",
        question: "Tu jefa pide sumar pagos con billetera virtual. Con el diseño de arriba, ¿qué tienes que cambiar en `Checkout`?",
        options: [
          "Agregar un `if` por cada medio de pago dentro de `confirmar` y probar cada rama.",
          "Nada: creas `PagoConBilletera implements MedioDePago` y se lo pasas al constructor.",
          "Hacer que `Checkout` herede de la nueva clase para que tenga disponible su método de cobro.",
        ],
        answer: 1,
        explanation: "Ese es el beneficio de depender de una interfaz: agregar una implementación nueva no toca el código que la usa. Los `if` por tipo crecen sin fin y la herencia acopla dos cosas que no tienen relación.",
      },
      { type: "h2", text: "Traits y clases abstractas" },
      {
        type: "p",
        text: "Un **trait** es un bloque de métodos que se «pega» dentro de varias clases con `use NombreDelTrait;`, como copiar y pegar pero sin duplicar el código. Sirve para piezas chicas y repetidas, como registrar fechas de creación. Una **clase abstracta** es una clase incompleta que otras extienden con `extends`: comparte código, pero ata a las hijas para siempre.",
      },
      {
        type: "compare",
        caption: "Tres herramientas, tres usos",
        columns: ["Sirve para", "Ojo con"],
        rows: [
          { label: "Interfaz", values: ["Definir contratos en las fronteras: pagos, correo, repositorios", "Nada en particular: es la opción por defecto"] },
          { label: "Clase abstracta", values: ["Compartir código entre clases muy parecidas", "La herencia acopla: un cambio en la madre afecta a todas"] },
          { label: "Trait", values: ["Reutilizar métodos chicos en clases distintas", "No es un tipo: no puedes pedir un trait como parámetro"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si sobrescribes un método heredado, márcalo con el atributo `#[\\Override]` (PHP 8.3+). Si alguien renombra el método original, PHP te avisará en lugar de dejar un método huérfano que ya no sobrescribe nada.",
      },
      {
        type: "try",
        prompt: "Tu app envía avisos por email y, desde ahora, también por WhatsApp. Diseña la interfaz y piensa qué clase recibiría el notificador por constructor.",
        answer: "Una interfaz `Notificador` con `public function enviar(string $destino, string $mensaje): void;` y dos clases: `NotificadorEmail` y `NotificadorWhatsapp`. La clase que confirma pedidos recibe `Notificador $notificador` en su constructor. En tests, le pasas un notificador falso que anota los mensajes en un array.",
      },
      {
        type: "check",
        question: "Un compañero propone que `PagoConTarjeta`, `PagoConTransferencia` y `Checkout` hereden todos de una clase `Base` «para compartir código». ¿Cuál es el problema?",
        options: [
          "Ninguno, la herencia es la mejor forma de reutilizar código entre clases de un mismo módulo.",
          "Que acopla clases sin relación: un cambio en `Base` puede romperlas a todas. Mejor interfaces.",
          "Que PHP no permite heredar de una misma clase más de dos veces dentro de un mismo proyecto.",
        ],
        answer: 1,
        explanation: "La herencia tiene sentido para «es un tipo de» muy estable. Para compartir comportamiento entre cosas distintas, conviene componer: pasar objetos por constructor y depender de interfaces. Por eso muchos equipos marcan las clases `final` por defecto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Viste `bool` y strings como `'pagado'` para el estado de un pedido. Un typo como `'pagdo'` pasaría sin aviso. En la próxima lección vas a usar enums para que PHP solo acepte estados que existen.",
      },
    ],
    keyTakeaways: [
      "Una interfaz define un contrato; cualquier clase que lo implemente puede usarse donde se pide.",
      "Pide las dependencias por el constructor y depende de interfaces: así cambias implementaciones y testeas con dobles.",
      "Los traits reutilizan métodos chicos; las clases abstractas comparten código a costa de acoplar.",
      "Prefiere composición e interfaces a jerarquías de herencia; `final` es un buen valor por defecto.",
    ],
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    slug: "php-enums-estados-con-tipos",
    title: "Enums: estados con tipos",
    summary: "Modela estados con enums en PHP: casos, enums respaldados por string, from y tryFrom, métodos propios y transiciones validadas con match.",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "Objetos y proyectos",
    objective: "modelar estados con un enum respaldado, convertirlo desde texto con `from`/`tryFrom` y validar transiciones con `match`.",
    blocks: [
      {
        type: "p",
        text: "Los pedidos de la panadería pasan por varios estados: pendiente, pagado, enviado, entregado o cancelado. Hoy son strings sueltos en el código. Alguien escribió `'pagdo'` en un lugar y esos pedidos nunca se enviaron. Otro pasó un pedido cancelado a «enviado». Nada en el código lo impidió.",
      },
      {
        type: "term",
        term: "Enum",
        definition: "un tipo con una lista cerrada de valores posibles, llamados casos. Una variable de ese tipo solo puede valer uno de esos casos, nada más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la perilla de una lavadora: solo puedes elegir los programas que trae (rápido, delicado, algodón). No hay forma de girarla hasta «algodnó». Un string es como escribir el programa a mano en un papel; un enum es la perilla.",
      },
      { type: "h2", text: "Tu primer enum" },
      {
        type: "code",
        lang: "php",
        code: `<?php
enum Estado: string
{
    case Pendiente = 'pendiente';
    case Pagado    = 'pagado';
    case Enviado   = 'enviado';
    case Entregado = 'entregado';
    case Cancelado = 'cancelado';
}

$estado = Estado::Pagado;
echo $estado->value;                      // 'pagado' (para guardar en la BD)
var_dump($estado === Estado::Pagado);     // bool(true)
echo count(Estado::cases());              // 5`,
      },
      {
        type: "term",
        term: "Enum respaldado",
        definition: "un enum cuyos casos tienen además un valor `string` o `int` asociado, ideal para guardarlo en una base de datos o recibirlo de un formulario.",
      },
      {
        type: "p",
        text: "`enum Estado: string` declara un enum respaldado por strings. Cada `case` es un valor posible, y `->value` da el texto asociado. Los casos se comparan con `===`. `Estado::cases()` devuelve todos los casos, útil para armar un menú desplegable. Si una función pide `Estado $estado`, PHP no acepta ninguna otra cosa.",
      },
      { type: "h2", text: "Del texto al enum: from y tryFrom" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$desdeBd   = Estado::from('enviado');      // Estado::Enviado
$invalido  = Estado::tryFrom('pagdo');     // null
$explota   = Estado::from('pagdo');        // ValueError

$estado = Estado::tryFrom(trim($entrada))
    ?? throw new InvalidArgumentException("Estado desconocido: $entrada");`,
      },
      {
        type: "p",
        text: "`from` convierte un texto en su caso y lanza `ValueError` si no existe: úsalo cuando el dato **debe** ser válido, como lo que leíste de tu propia base. `tryFrom` devuelve `null` si no existe: úsalo con datos de usuarios, para decidir tú qué responder. En PHP, `throw` también puede ir después de `??`, como en el ejemplo.",
      },
      {
        type: "check",
        question: "Un formulario envía el estado elegido por el usuario y quieres mostrar «estado inválido» si alguien manda cualquier cosa. ¿Qué usas?",
        options: [
          "`Estado::from($texto)`, porque es más estricto y devuelve `null` si no existe.",
          "`Estado::tryFrom($texto)` y compruebas si devolvió `null` para mostrar el mensaje.",
          "Comparar el texto con cada caso del enum usando `==` dentro de un `foreach` sobre `cases()`.",
        ],
        answer: 1,
        explanation: "Con datos que vienen de afuera, lo inválido es esperable: `tryFrom` te deja manejarlo con un mensaje claro. `from` lanzaría un `ValueError` que, si nadie lo captura, termina en un error 500.",
      },
      { type: "h2", text: "Un enum con reglas propias" },
      {
        type: "code",
        lang: "php",
        code: `<?php
enum Estado: string
{
    // ... los mismos casos de arriba

    public function puedePasarA(self $nuevo): bool
    {
        return match ($this) {
            self::Pendiente => in_array($nuevo, [self::Pagado, self::Cancelado], true),
            self::Pagado    => in_array($nuevo, [self::Enviado, self::Cancelado], true),
            self::Enviado   => $nuevo === self::Entregado,
            self::Entregado, self::Cancelado => false,
        };
    }
}`,
      },
      {
        type: "p",
        text: "Los enums pueden tener métodos. Aquí cada estado sabe a cuáles puede pasar. `self` significa «este mismo enum». El `match` no tiene `default` a propósito: si mañana agregas el caso `Devuelto` y te olvidas de contemplarlo, el `match` lanza `UnhandledMatchError` en lugar de dejar pasar transiciones sin control.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: comparar con el texto (`$estado->value === 'pagado'`) por todo el código. Vuelves a tener strings sueltos. Compara con el caso (`$estado === Estado::Pagado`) y usa `->value` solo al guardar o mostrar.",
      },
      {
        type: "check",
        question: "Un pedido está en `Estado::Enviado` y el panel intenta cancelarlo. ¿Qué devuelve `Estado::Enviado->puedePasarA(Estado::Cancelado)`?",
        options: [
          "`true`, porque cancelar siempre está permitido.",
          "`false`, porque desde `Enviado` solo se puede pasar a `Entregado`.",
          "Lanza `UnhandledMatchError`, porque `Cancelado` no tiene caso propio.",
        ],
        answer: 1,
        explanation: "El `match` evalúa el estado actual (`$this`), no el nuevo. Para `Enviado` la regla es `$nuevo === self::Entregado`, que con `Cancelado` da `false`. El `UnhandledMatchError` solo aparecería si el estado actual no tuviera ningún caso.",
      },
      {
        type: "try",
        prompt: "Agrega al enum un método `etiqueta(): string` que devuelva un texto amable para mostrar al cliente, como «En camino» para `Enviado`.",
        answer: "`public function etiqueta(): string { return match ($this) { self::Pendiente => 'Esperando pago', self::Pagado => 'Pago recibido', self::Enviado => 'En camino', self::Entregado => 'Entregado', self::Cancelado => 'Cancelado' }; }`. Así la lógica de presentación del estado vive en un solo lugar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cuando una transición no está permitida, ¿qué haces? ¿Devuelves `false`, imprimes un mensaje, cortas el programa? En la próxima lección vas a ver las excepciones, la forma ordenada de avisar que algo salió mal y decidir quién se encarga.",
      },
    ],
    keyTakeaways: [
      "Un enum es una lista cerrada de valores: PHP no acepta otro valor donde se pide ese tipo.",
      "Los enums respaldados asocian un `string` o `int` a cada caso para guardarlo o recibirlo como texto.",
      "`from` lanza `ValueError` ante un valor desconocido; `tryFrom` devuelve `null`.",
      "Un `match` sin `default` sobre `$this` hace que un caso nuevo olvidado se note enseguida.",
    ],
    practice: ["php-maquina-de-estados-con-enum"],
  },
  // ───────────────────────── 14 ─────────────────────────
  {
    slug: "php-errores-y-excepciones",
    title: "Errores y excepciones",
    summary: "Distingue Error de Exception en PHP, lanza y captura excepciones propias, usa finally, encadena la causa con previous y evita los catch vacíos.",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "Objetos y proyectos",
    objective: "distinguir `Error` de `Exception`, crear excepciones propias, encadenar la causa y no esconder bugs con `catch` vacíos.",
    blocks: [
      {
        type: "p",
        text: "Un cliente intenta pagar con saldo insuficiente. La función de pago está tres llamadas más abajo que el controlador que muestra la página. Si devuelve `false`, cada función intermedia tiene que revisar y pasar ese `false` hacia arriba, y basta que una se olvide para que el pedido se marque como pagado.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un objeto que se «lanza» con `throw` cuando algo sale mal. Corta la ejecución y sube por las llamadas hasta que algún `catch` lo atrapa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la alarma de incendio de un edificio. Quien ve el fuego no tiene que avisar piso por piso: tira de la palanca y la alarma llega a quien está preparado para responder. `throw` es tirar de la palanca y `catch`, el equipo que responde. Si nadie responde, el edificio se evacúa: tu programa se detiene con un error.",
      },
      { type: "h2", text: "Lanzar y capturar" },
      {
        type: "code",
        lang: "php",
        code: `<?php
final class SaldoInsuficiente extends RuntimeException
{
    public static function para(int $saldo, int $importe): self
    {
        return new self("Saldo $saldo insuficiente para pagar $importe");
    }
}
function cobrar(int $saldo, int $importe): int
{
    if ($importe > $saldo) {
        throw SaldoInsuficiente::para($saldo, $importe);
    }
    return $saldo - $importe;
}`,
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
try {
    $saldo = cobrar(1000, 2500);
    echo 'Pago aprobado';
} catch (SaldoInsuficiente $e) {
    echo 'No alcanza el saldo: ' . $e->getMessage();
} finally {
    echo "\\nFin del intento de pago";      // se ejecuta siempre
}`,
      },
      {
        type: "p",
        text: "Crear tu propia clase de excepción (`extends RuntimeException`) permite capturar exactamente ese problema. El método estático `para` arma mensajes siempre iguales. En el `try` va el código que puede fallar; `catch` atrapa un tipo de excepción concreto; `finally` corre siempre, haya error o no, y es el lugar para liberar recursos.",
      },
      {
        type: "check",
        question: "En el ejemplo, `cobrar(1000, 2500)` lanza la excepción. ¿Se muestra «Pago aprobado»?",
        options: [
          "Sí, porque está dentro del `try` y todo el bloque se ejecuta antes del `catch`.",
          "No: al lanzarse la excepción, el resto del `try` se salta y se pasa al `catch`.",
          "Sí, pero después del mensaje del `catch`, cuando se ejecuta el `finally`.",
        ],
        answer: 1,
        explanation: "`throw` corta la ejecución en ese punto. Las líneas siguientes del `try` no corren; PHP salta al primer `catch` que coincida con el tipo y después ejecuta el `finally`.",
      },
      { type: "h2", text: "Error y Exception no son lo mismo" },
      {
        type: "diagram",
        caption: "Todo lo que se puede lanzar en PHP es Throwable. Las dos ramas significan cosas distintas.",
        layout: "nested",
        root: {
          label: "Throwable",
          sub: "todo lo que se puede lanzar",
          children: [
            { label: "Error", sub: "bugs: tipos, métodos que no existen", children: [{ label: "TypeError" }, { label: "ValueError" }] },
            { label: "Exception", sub: "situaciones previstas", highlight: true, children: [{ label: "RuntimeException" }, { label: "JsonException" }] },
          ],
        },
      },
      {
        type: "p",
        text: "Un `Error` casi siempre es un bug: llamaste a un método que no existe o pasaste un tipo equivocado. No se captura para seguir como si nada: se deja llegar al manejador general, que lo registra y responde con un error 500. Una `Exception` es algo que puede pasar en un día normal: un saldo insuficiente, un servicio externo caído, un JSON mal formado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca escribas `catch (Throwable $e) {}` vacío. Te «arregla» el error hoy y te deja datos corruptos o fallas imposibles de rastrear mañana. Si capturas algo, haz algo útil: muestra un mensaje, reintenta o registra el error con contexto.",
      },
      { type: "h2", text: "Relanzar sin perder la causa" },
      {
        type: "code",
        lang: "php",
        code: `<?php
try {
    $datos = json_decode($respuesta, true, flags: JSON_THROW_ON_ERROR);
} catch (JsonException $e) {
    throw new RuntimeException('La pasarela respondió algo ilegible', previous: $e);
}`,
      },
      {
        type: "p",
        text: "Muchas veces conviene traducir un error técnico a uno que tenga sentido en tu app. Al relanzar, pasa la excepción original en `previous`: así el log muestra las dos y no pierdes la pista. `JSON_THROW_ON_ERROR` hace que `json_decode` lance una excepción en lugar de devolver `null` en silencio. Úsalo siempre.",
      },
      {
        type: "try",
        prompt: "Tu función `leerConfig(string $ruta)` usa `file_get_contents`, que devuelve `false` si el archivo no existe. Hazla lanzar una excepción clara en ese caso.",
        answer: "`$contenido = @file_get_contents($ruta); if ($contenido === false) { throw new RuntimeException(\"No se pudo leer la configuración en $ruta\"); }`. Algunas funciones antiguas de PHP avisan con `false` y un warning en lugar de excepciones; envolverlas así te deja un manejo uniforme. Los frameworks convierten los warnings en excepciones automáticamente.",
      },
      {
        type: "check",
        question: "En producción, una API externa a veces tarda y falla. ¿Dónde tiene sentido capturar esa excepción?",
        options: [
          "En cada función, con `catch (Throwable)`, para que nada se rompa y el usuario nunca vea un error.",
          "Donde puedas hacer algo útil: reintentar, avisar o usar un dato en caché. En el resto, dejarla subir.",
          "En ningún lado: las excepciones de servicios externos no se capturan, se dejan llegar al navegador.",
        ],
        answer: 1,
        explanation: "Capturar sin poder resolver solo esconde el problema. La regla es atrapar en el nivel que sabe qué hacer. Lo que nadie maneja llega al manejador global, que registra el error y responde un 500 genérico.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu proyecto ya tiene varias clases: productos, pagos, estados, excepciones. Tenerlas todas en un archivo es inmanejable, y cargarlas a mano con `require` también. En la próxima lección vas a organizarlas con namespaces y Composer.",
      },
    ],
    keyTakeaways: [
      "`throw` corta la ejecución y la excepción sube hasta el primer `catch` de su tipo; `finally` corre siempre.",
      "`Error` señala bugs; `Exception`, situaciones previstas que tu app puede manejar.",
      "Crea excepciones propias para capturar con precisión y relanza con `previous` para no perder la causa.",
      "Nunca dejes un `catch` vacío; usa `JSON_THROW_ON_ERROR` para que JSON falle de forma visible.",
    ],
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    slug: "php-composer-namespaces-y-autoloading",
    title: "Composer, namespaces y autoloading",
    summary: "Organiza un proyecto PHP: namespaces, autoloading PSR-4, dependencias con Composer, composer.lock, versiones con ^ y composer audit.",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "Objetos y proyectos",
    objective: "crear un proyecto con Composer, organizar clases con PSR-4 y explicar para qué sirve `composer.lock`.",
    blocks: [
      {
        type: "p",
        text: "Tu proyecto tiene 40 clases y cada archivo empieza con una pila de `require 'Producto.php';`. Si te olvidas uno, error. Además, quieres usar una librería para registrar logs, y una de tus clases se llama `Logger`, igual que la de la librería. Necesitas orden: nombres que no choquen y clases que se carguen solas.",
      },
      {
        type: "term",
        term: "Namespace",
        definition: "un «apellido» para tus clases, como `App\\Pagos`. Dos clases pueden llamarse `Logger` si viven en namespaces distintos.",
      },
      {
        type: "term",
        term: "Composer",
        definition: "la herramienta estándar de PHP para instalar librerías de otros (dependencias) y cargar tus clases automáticamente.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una biblioteca. El namespace es la sección y el estante (Historia › Argentina); el nombre de la clase, el título del libro. El autoloading es el bibliotecario que, cuando pides un libro por su ubicación, va al estante y te lo trae sin que tengas que cargar todos los libros al entrar.",
      },
      { type: "h2", text: "Del nombre de la clase a la carpeta" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// src/Pagos/PagoConTarjeta.php
declare(strict_types=1);

namespace App\\Pagos;

use Psr\\Log\\LoggerInterface;     // una interfaz de otra librería

final class PagoConTarjeta implements MedioDePago
{
    public function __construct(private LoggerInterface $logger) {}
}`,
      },
      {
        type: "term",
        term: "PSR-4",
        definition: "la regla estándar para ubicar clases: el namespace sigue las carpetas y el nombre de la clase es el nombre del archivo.",
      },
      {
        type: "diagram",
        caption: "Con PSR-4, el prefijo App\\ apunta a src/ y el resto del nombre sigue las carpetas.",
        layout: "flow",
        nodes: [
          { label: "App\\Pagos\\PagoConTarjeta", sub: "nombre completo de la clase", highlight: true },
          { label: "App\\ → src/", sub: "regla en composer.json" },
          { label: "src/Pagos/PagoConTarjeta.php", sub: "archivo que se carga" },
        ],
      },
      {
        type: "check",
        question: "Creaste la clase `App\\Pedidos\\Estado` en el archivo `src/pedidos/estado.php`. En tu Mac funciona, pero en el servidor Linux dice «Class not found». ¿Por qué?",
        options: [
          "Porque Linux no soporta enums y hay que reescribir `Estado` como una clase con constantes.",
          "Porque Linux distingue mayúsculas: PSR-4 busca `src/Pedidos/Estado.php`.",
          "Porque falta un `require` del archivo, que en macOS Composer agrega solo y en Linux no.",
        ],
        answer: 1,
        explanation: "En macOS y Windows los nombres de archivo no distinguen mayúsculas, en Linux sí. El nombre de las carpetas y del archivo debe coincidir exactamente con el namespace y la clase. Es un error muy común que solo aparece al desplegar.",
      },
      { type: "h2", text: "composer.json y composer.lock" },
      {
        type: "code",
        lang: "json",
        code: `{
    "require": {
        "php": ">=8.4",
        "monolog/monolog": "^3.0"
    },
    "require-dev": {
        "phpunit/phpunit": "^13.0"
    },
    "autoload": {
        "psr-4": { "App\\\\": "src/" }
    }
}`,
        caption: "En JSON la barra invertida se escribe doble: App\\\\ significa App\\.",
      },
      {
        type: "p",
        text: "`composer init` crea este archivo y `composer require monolog/monolog` agrega una dependencia y la instala en la carpeta `vendor/`. `require-dev` es para herramientas que solo usas en desarrollo, como los tests. Tu código carga todo con una sola línea: `require __DIR__ . '/vendor/autoload.php';`. Desde ahí, cualquier clase se carga sola la primera vez que la usas.",
      },
      {
        type: "p",
        text: "`^3.0` significa «cualquier 3.x, pero no la 4», porque un cambio de número principal puede romper cosas. Al instalar, Composer anota en `composer.lock` la versión **exacta** que eligió de cada paquete. Ese archivo se sube al repositorio para que todo el equipo y el servidor instalen exactamente lo mismo.",
      },
      {
        type: "check",
        question: "Tu `composer.json` pide `\"monolog/monolog\": \"^3.0\"`. Sale la versión 4.0 de Monolog. ¿Qué pasa la próxima vez que alguien ejecuta `composer update`?",
        options: [
          "Se instala la 4.0, porque `^` significa «esta versión o cualquier otra más nueva».",
          "Se queda en la última 3.x: `^3.0` no acepta un cambio de número principal.",
          "Composer da error porque hay una versión nueva que no coincide con el lock.",
        ],
        answer: 1,
        explanation: "`^3.0` significa «3.0 o más, pero menos que 4.0». Pasar a la 4 es una decisión tuya: cambias la restricción, lees qué cambió y corres los tests.",
      },
      {
        type: "compare",
        caption: "Los dos comandos que más se confunden",
        columns: ["composer install", "composer update"],
        rows: [
          { label: "Qué hace", values: ["Instala las versiones exactas del lock", "Busca versiones nuevas y reescribe el lock"] },
          { label: "Cuándo", values: ["Al clonar el proyecto, en CI y en producción", "Cuando decides actualizar dependencias"] },
          { label: "Riesgo", values: ["Ninguno: es reproducible", "Puede traer cambios: hay que correr los tests"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca subas `vendor/` al repositorio ni edites archivos dentro: se regenera con `composer install` y tus cambios se pierden. Y ejecuta `composer audit` seguido: revisa si alguna dependencia tiene vulnerabilidades conocidas.",
      },
      {
        type: "try",
        prompt: "Un compañero clona el repo, ejecuta `composer update` «para tener todo» y sube el lock nuevo. Al día siguiente producción falla con un error en una librería. ¿Qué pasó y qué debería haber hecho?",
        answer: "`update` resolvió versiones más nuevas que las que el equipo había probado y el lock nuevo las llevó a producción. Al clonar se usa `composer install`, que respeta el lock. Actualizar es una decisión aparte: `composer update paquete`, correr los tests y revisar el cambio en un pull request.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Los **PSR** son estándares que acuerda la comunidad PHP. Además de PSR-4, vas a ver PSR-3 (interfaz de logger, como `LoggerInterface`), PSR-7 (peticiones y respuestas HTTP) y el estilo de código PER. Depender de interfaces PSR te deja cambiar de librería sin tocar tu código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un proyecto ordenado. Es hora de conectarlo a la web: en el próximo módulo vas a recibir peticiones de verdad, leer formularios y responder HTML o JSON.",
      },
    ],
    keyTakeaways: [
      "Los namespaces evitan choques de nombres; PSR-4 hace que el namespace siga las carpetas.",
      "Composer instala dependencias en `vendor/` y carga tus clases solas con `vendor/autoload.php`.",
      "`composer.lock` fija las versiones exactas: súbelo al repo y usa `composer install` en CI y producción.",
      "No subas `vendor/` y ejecuta `composer audit` para detectar dependencias vulnerables.",
    ],
  },
  // ───────────────────────── 16 ─────────────────────────
  {
    slug: "php-peticiones-y-respuestas-http",
    title: "Peticiones y respuestas HTTP",
    summary: "Atiende peticiones web en PHP: front controller, $_GET, $_POST y $_SERVER, leer JSON, validar datos y responder con el código de estado correcto.",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "La web y los datos",
    objective: "leer datos de una petición, validarlos y responder HTML o JSON con el código de estado correcto desde un front controller.",
    blocks: [
      {
        type: "p",
        text: "La app móvil de la panadería necesita una API: `GET /productos` para listar y `POST /pedidos` para crear un pedido. También hay un formulario de contacto en la web. Todo eso llega a PHP como peticiones HTTP, y tu código tiene que leer qué piden, validar lo que mandan y contestar algo que el cliente entienda.",
      },
      {
        type: "term",
        term: "Superglobales",
        definition: "arrays que PHP llena solo en cada petición: `$_GET` (datos de la URL), `$_POST` (datos de un formulario), `$_SERVER` (método, ruta, cabeceras) y `$_COOKIE`.",
      },
      {
        type: "term",
        term: "Código de estado",
        definition: "un número que acompaña cada respuesta y dice cómo salió: 200 bien, 201 creado, 404 no existe, 422 datos inválidos, 500 error del servidor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la recepción de un hotel. Todas las personas entran por la misma puerta y el recepcionista decide a dónde va cada una: «reservas, piso 2», «restaurante, al fondo». Un **front controller** es ese recepcionista: un único archivo, `public/index.php`, recibe todas las peticiones y decide qué código atiende cada una.",
      },
      { type: "h2", text: "Un único punto de entrada" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// public/index.php
declare(strict_types=1);
require __DIR__ . '/../vendor/autoload.php';

$metodo = $_SERVER['REQUEST_METHOD'];
$ruta   = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

match (true) {
    $metodo === 'GET'  && $ruta === '/productos' => listarProductos(),
    $metodo === 'POST' && $ruta === '/pedidos'   => crearPedido(),
    default => responderJson(['error' => 'No encontrado'], 404),
};`,
      },
      {
        type: "p",
        text: "`$_SERVER['REQUEST_METHOD']` dice si es GET, POST, etc., y `parse_url` saca la ruta sin el `?page=2` del final. El `match (true)` elige el primer caso cuya condición es verdadera. En proyectos reales esto lo hace un **router** de un framework como Laravel o Symfony, pero por debajo funciona así.",
      },
      {
        type: "check",
        question: "Abres `/productos?categoria=panes`. ¿Dónde lees el valor `panes`?",
        options: [
          "En `$_POST['categoria']`, porque es un filtro.",
          "En `$_GET['categoria']`, porque viene en la URL.",
          "En `$_SERVER['categoria']`, junto con la ruta.",
        ],
        answer: 1,
        explanation: "Todo lo que va después del `?` en la URL llega en `$_GET`, sin importar el método. `$_POST` tiene los campos de un formulario enviado por POST. Recuerda que ambos son texto y pueden faltar: usa `??` y valida.",
      },
      { type: "h2", text: "Leer, validar y responder" },
      {
        type: "code",
        lang: "php",
        code: `<?php
function responderJson(array $datos, int $estado = 200): never
{
    http_response_code($estado);
    header('Content-Type: application/json');
    echo json_encode($datos, JSON_THROW_ON_ERROR);
    exit;   // la respuesta está completa: no se ejecuta nada más
}`,
      },
      {
        type: "p",
        text: "`http_response_code` fija el código de estado y `header` agrega cabeceras a la respuesta, como el tipo de contenido. El tipo `never` avisa que la función nunca vuelve: termina la petición con `exit`. Con eso, crear un pedido queda así:",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
function crearPedido(): never
{
    $body = json_decode(file_get_contents('php://input'), true, flags: JSON_THROW_ON_ERROR);
    $cantidad = filter_var($body['cantidad'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
    if ($cantidad === false) {
        responderJson(['error' => 'La cantidad debe ser un entero mayor a 0'], 422);
    }
    responderJson(['id' => 123, 'cantidad' => $cantidad], 201);
}`,
      },
      {
        type: "p",
        text: "Una API recibe JSON en el cuerpo de la petición, que se lee con `file_get_contents('php://input')`. `filter_var` valida que la cantidad sea un entero de al menos 1. Si no lo es, respondes 422 con un mensaje claro; si todo va bien, 201 «creado». En un framework, en lugar de `exit` devolverías un objeto respuesta, pero la idea es la misma.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las cabeceras viajan **antes** que el contenido. Si haces un `echo` (o hay un espacio antes de `<?php`) y después llamas a `header()`, PHP avisa `headers already sent` y la cabecera no se envía. Por eso muchos archivos de solo PHP omiten el `?>` final.",
      },
      {
        type: "try",
        prompt: "Recibes `POST /contacto` desde un formulario HTML con los campos `email` y `mensaje`. Escribe en palabras (o en código) qué validarías y qué responderías en cada caso.",
        answer: "Leer `$_POST['email'] ?? ''` y `$_POST['mensaje'] ?? ''`. Validar el email con `filter_var($email, FILTER_VALIDATE_EMAIL)` y que el mensaje no esté vacío ni supere un largo razonable (`mb_strlen`). Si algo falla, volver a mostrar el formulario con el error y código 422. Si todo está bien, guardar o enviar y redirigir con `header('Location: /gracias', true, 303)` para que recargar la página no reenvíe el formulario.",
      },
      {
        type: "check",
        question: "Un cliente envía `cantidad: \"abc\"` a tu API. ¿Qué respuesta es la correcta?",
        options: [
          "200 con el pedido creado y cantidad 0, para no frenar la compra.",
          "422 con un mensaje que explique qué campo está mal.",
          "500, porque el servidor no pudo procesar el pedido completo.",
        ],
        answer: 1,
        explanation: "El error es del cliente, no del servidor, así que no corresponde un 500. Y aceptar el pedido con cantidad 0 esconde el problema. Un 4xx con un mensaje claro le dice al cliente qué corregir.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API ya recibe pedidos, pero el `id => 123` es inventado: falta guardarlos de verdad. En la próxima lección vas a conectarte a una base de datos con PDO, y a hacerlo sin abrir la puerta a la inyección SQL.",
      },
    ],
    keyTakeaways: [
      "Un front controller (`public/index.php`) recibe todas las peticiones y decide qué código las atiende.",
      "`$_GET`, `$_POST` y `$_SERVER` traen los datos de la petición; el JSON de una API se lee de `php://input`.",
      "Valida todo lo que llega y responde con el código de estado correcto: 201, 404, 422…",
      "Llama a `header()` antes de imprimir cualquier cosa, o PHP no podrá enviar las cabeceras.",
    ],
  },
];

export default lessons;
