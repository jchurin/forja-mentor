import type { Track } from "../types";

const track: Track = {
  slug: "php",
  title: "PHP moderno de cero a producción",
  description:
    "Aprende PHP 8.3/8.4 como se escribe hoy: tipos estrictos, POO moderna, Composer y PSR, bases de datos seguras, rendimiento con OPcache y testing con PHPUnit.",
  kind: "tecnologia",
  icon: "🐘",
  skillIds: ["php"],
  lessons: [
    // ───────────────────────── FUNDAMENTOS ─────────────────────────
    {
      slug: "php-ciclo-de-vida-de-una-peticion",
      title: "Cómo se ejecuta PHP: el ciclo de vida de una petición",
      summary:
        "Entiende el modelo share-nothing de PHP, qué hacen PHP-FPM y OPcache, y cómo viaja una petición HTTP desde Nginx hasta tu código y de vuelta.",
      skillId: "php",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "PHP impulsa una enorme parte de la web, desde WordPress hasta plataformas con millones de usuarios construidas con Laravel o Symfony. Antes de escribir una sola línea conviene entender su **modelo de ejecución**, porque explica casi todas sus decisiones de diseño: por qué no necesitas preocuparte por fugas de memoria entre peticiones, por qué una variable global no sobrevive al siguiente request y por qué el caché de opcodes es tan importante.",
        },
        { type: "h2", text: "El modelo share-nothing" },
        {
          type: "p",
          text: "En su forma clásica, PHP arranca cada petición desde cero: carga tus archivos, ejecuta el script, envía la respuesta y **destruye todo el estado**. Ninguna petición comparte memoria con otra. Esto se llama arquitectura **share-nothing** y tiene consecuencias muy prácticas: un error que corrompe el estado solo afecta a esa petición, escalar horizontalmente es trivial (cualquier servidor puede atender cualquier request) y la memoria se libera sola al final. El precio es que todo lo que deba persistir (sesiones, caché, datos) tiene que vivir fuera del proceso: en una base de datos, en Redis o en archivos.",
        },
        { type: "h2", text: "SAPI: cómo se conecta PHP con el mundo" },
        {
          type: "p",
          text: "El motor de PHP (Zend Engine) se comunica con el exterior mediante una **SAPI** (Server API). Las más importantes hoy son:",
        },
        {
          type: "list",
          items: [
            "`cli`: la línea de comandos. La usas para scripts, Composer, tests y comandos como `php artisan`. Lee de `STDIN` y escribe en `STDOUT`.",
            "`fpm-fcgi` (**PHP-FPM**): un gestor de procesos FastCGI. Es la opción estándar en producción detrás de Nginx o Caddy. Mantiene un pool de procesos *worker* listos para atender peticiones.",
            "`apache2handler` (mod_php): PHP embebido en Apache. Sigue existiendo, pero en proyectos nuevos se prefiere FPM.",
            "Servidores de aplicación como **FrankenPHP**, RoadRunner o Swoole: mantienen la aplicación cargada en memoria entre peticiones (modo *worker*). Ganan mucho rendimiento, pero rompen el modelo share-nothing y exigen cuidado con el estado global.",
          ],
        },
        { type: "h2", text: "El viaje de una petición" },
        {
          type: "list",
          ordered: true,
          items: [
            "El navegador envía `GET /productos?page=2` y Nginx lo recibe. Si es un archivo estático lo sirve directamente.",
            "Si no, Nginx reenvía la petición por FastCGI a PHP-FPM, que asigna un worker libre del pool.",
            "PHP compila tu script a **opcodes** (instrucciones de la máquina virtual). Si **OPcache** está activo, reutiliza los opcodes ya compilados en memoria compartida y se salta este paso.",
            "PHP rellena las superglobales: `$_GET`, `$_POST`, `$_SERVER`, `$_COOKIE`, `$_FILES`.",
            "Tu código se ejecuta: normalmente un único punto de entrada (`public/index.php`) que carga el autoloader de Composer y despacha la ruta.",
            "La salida (`echo`, plantillas) y las cabeceras (`header()`) vuelven por FastCGI a Nginx y de ahí al cliente.",
            "Al terminar, PHP libera variables, cierra conexiones no persistentes y el worker queda listo para la siguiente petición.",
          ],
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// public/index.php: el front controller típico
declare(strict_types=1);

require __DIR__ . '/../vendor/autoload.php';

$path   = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET' && $path === '/salud') {
    header('Content-Type: application/json');
    echo json_encode(['ok' => true, 'php' => PHP_VERSION]);
    exit;
}

http_response_code(404);
echo 'No encontrado';`,
          caption: "Un único punto de entrada recibe todas las peticiones y decide qué responder.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Para desarrollar no necesitas Nginx: `php -S localhost:8000 -t public` levanta el servidor web integrado. Nunca lo uses en producción; atiende una petición a la vez y no está pensado para tráfico real.",
        },
        { type: "h2", text: "Instalación y herramientas" },
        {
          type: "p",
          text: "Trabaja con una versión con soporte activo: PHP 8.3 o 8.4 en el momento de escribir esto. Cada versión menor recibe dos años de correcciones y dos más solo de seguridad, así que planifica actualizaciones periódicas. En Linux usa los paquetes de tu distribución o repositorios mantenidos; en macOS, Homebrew; y en cualquier sistema, contenedores Docker con las imágenes oficiales `php:8.4-fpm`. Comprueba tu instalación con `php -v` y las extensiones cargadas con `php -m`.",
        },
        {
          type: "p",
          text: "La configuración vive en `php.ini`. Ejecuta `php --ini` para saber qué archivo se está usando, porque CLI y FPM suelen tener archivos distintos: un clásico error es cambiar `memory_limit` en uno y probar con el otro. En desarrollo activa `display_errors=On` y `error_reporting=E_ALL`; en producción, `display_errors=Off` y `log_errors=On`, para no filtrar rutas ni datos internos al usuario.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En modo worker (FrankenPHP, Octane, RoadRunner) una propiedad estática o un singleton que acumula datos crece petición tras petición. Si migras a ese modelo, revisa todo el estado global y estático de tu aplicación.",
        },
        { type: "h2", text: "Por qué importa este modelo" },
        {
          type: "p",
          text: "Entender el ciclo de vida te ayuda a decidir bien: las conexiones a la base de datos se abren por petición (o se reutilizan con conexiones persistentes, con sus riesgos), el trabajo pesado se manda a colas para no bloquear al worker, y el número de workers de FPM (`pm.max_children`) se dimensiona según la memoria que consume cada petición. Muchas caídas en producción vienen de un pool de FPM agotado por peticiones lentas, no de PHP en sí.",
        },
      ],
      keyTakeaways: [
        "PHP clásico es share-nothing: cada petición empieza de cero y libera todo al terminar.",
        "En producción lo habitual es Nginx + PHP-FPM, con OPcache evitando recompilar scripts.",
        "CLI y FPM pueden usar archivos `php.ini` distintos; compruébalo con `php --ini`.",
        "Los servidores en modo worker son más rápidos, pero exigen cuidar el estado global.",
      ],
    },
    {
      slug: "php-tipos-y-strict-types",
      title: "Tipos en PHP: declaraciones, strict_types y comparaciones",
      summary:
        "Aprende el sistema de tipos de PHP 8: escalares, uniones, nullables, never y mixed, el efecto real de strict_types y por qué usar === y match.",
      skillId: "php",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "PHP nació como un lenguaje de tipado débil y muy permisivo, y ese pasado todavía se nota. Pero el PHP moderno tiene un sistema de tipos expresivo que, bien usado, atrapa errores antes de que lleguen a producción. Esta lección te enseña a declarar tipos, a entender qué hace exactamente `declare(strict_types=1)` y a evitar las trampas de las comparaciones flexibles.",
        },
        { type: "h2", text: "Los tipos que puedes declarar" },
        {
          type: "list",
          items: [
            "Escalares: `int`, `float`, `string`, `bool`.",
            "Compuestos: `array`, `object`, `callable`, `iterable` y cualquier nombre de clase o interfaz.",
            "Nullable: `?string` equivale a `string|null`.",
            "Uniones (`int|string`) e intersecciones (`Countable&ArrayAccess`), y desde PHP 8.2 tipos DNF como `(A&B)|null`.",
            "Especiales: `void` (no devuelve nada), `never` (nunca retorna: lanza o termina), `mixed` (cualquier cosa), `static` y `self`.",
            "Literales `true`, `false` y `null` como tipos independientes desde PHP 8.2.",
          ],
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
declare(strict_types=1);

function precioConIva(float $base, float $tasa = 0.21): float
{
    return round($base * (1 + $tasa), 2);
}

function buscarUsuario(int|string $id): ?array
{
    // devuelve null si no existe
    return $id === 1 ? ['id' => 1, 'nombre' => 'Lucía'] : null;
}

function fallar(string $mensaje): never
{
    throw new RuntimeException($mensaje);
}

echo precioConIva(100);        // 121
echo precioConIva("100");      // TypeError con strict_types`,
          caption: "Con strict_types, pasar un string donde se espera float lanza TypeError.",
        },
        { type: "h2", text: "Qué hace realmente strict_types" },
        {
          type: "p",
          text: "Sin `strict_types`, PHP aplica **coerción**: si una función espera `int` y le pasas `\"5\"`, lo convierte silenciosamente a `5`. Con `declare(strict_types=1)` al inicio del archivo, esa conversión se prohíbe y obtienes un `TypeError`. Hay matices importantes:",
        },
        {
          type: "list",
          items: [
            "Se declara **por archivo** y afecta a las **llamadas que se hacen desde ese archivo**, no a las funciones definidas en él. Lo que importa es dónde está la llamada.",
            "La única conversión permitida en modo estricto es de `int` a `float` (ampliación sin pérdida).",
            "Afecta a parámetros, valores de retorno y propiedades tipadas.",
            "No cambia los operadores: `\"5\" + 3` sigue siendo `8` aunque uses modo estricto.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Pon `declare(strict_types=1);` en todos tus archivos. Los estándares de código modernos lo exigen y herramientas como PHP-CS-Fixer pueden añadirlo automáticamente.",
        },
        { type: "h2", text: "Comparaciones: == frente a ===" },
        {
          type: "p",
          text: "El operador `==` compara con conversión de tipos y `===` compara valor **y** tipo. PHP 8 corrigió la peor rareza histórica: `0 == \"abc\"` era `true` y ahora es `false`, porque al comparar un número con un string no numérico se compara como string. Aun así quedan sorpresas como `\"1e3\" == \"1000\"` (ambos son strings numéricos, así que es `true`) o `null == false`. La regla práctica: usa siempre `===` y `!==` salvo que tengas un motivo explícito.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
var_dump(0 == "abc");      // false en PHP 8 (true en PHP 7)
var_dump("1e3" == "1000"); // true: strings numéricos
var_dump("1e3" === "1000"); // false
var_dump(in_array("abc", [0]));        // false en PHP 8
var_dump(in_array("1", [1, 2], true)); // false: comparación estricta

$codigo = 404;
$texto = match ($codigo) {
    200, 201 => 'OK',
    404      => 'No encontrado',
    500      => 'Error del servidor',
    default  => 'Desconocido',
};`,
        },
        {
          type: "p",
          text: "La expresión `match` (PHP 8.0) es la alternativa moderna a `switch`: compara con `===`, devuelve un valor, no necesita `break` y lanza `UnhandledMatchError` si ningún brazo coincide y no hay `default`. Eso convierte un olvido silencioso en un error visible.",
        },
        { type: "h2", text: "Propiedades tipadas y valores por defecto" },
        {
          type: "p",
          text: "Las propiedades de clase también pueden tiparse. Una propiedad tipada sin valor por defecto empieza en estado **no inicializado**: leerla antes de asignarla lanza un `Error`, lo que es mucho mejor que obtener un `null` inesperado. Combina esto con la promoción de constructor para escribir clases compactas y seguras, como verás en la lección de POO.",
        },
        {
          type: "p",
          text: "Los tipos en tiempo de ejecución son solo la mitad de la historia. Herramientas de análisis estático como **PHPStan** o **Psalm** entienden anotaciones como `@param list<int>` o `@return array<string, User>` y detectan errores sin ejecutar el código. En equipos profesionales es habitual exigir PHPStan en nivel alto dentro del pipeline de CI.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los tipos de arrays no son genéricos en tiempo de ejecución: `array` acepta cualquier contenido. Para expresar `list<User>` necesitas docblocks y un analizador estático.",
        },
      ],
      keyTakeaways: [
        "`strict_types` se declara por archivo y afecta a las llamadas hechas desde ese archivo.",
        "Usa `===` por defecto; `==` aplica conversiones con reglas difíciles de recordar.",
        "`match` compara estrictamente, devuelve un valor y falla si ningún caso coincide.",
        "Complementa los tipos nativos con PHPStan o Psalm para tipos genéricos en arrays.",
      ],
    },
    {
      slug: "php-arrays-y-funciones-de-arrays",
      title: "Arrays en PHP: listas, diccionarios y funciones esenciales",
      summary:
        "Domina el array de PHP como lista y mapa ordenado: desestructuración, spread, array_map, array_filter, ordenación y trampas de claves.",
      skillId: "php",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En PHP, el `array` es la estructura de datos para todo: lista, diccionario, pila, cola o conjunto. Internamente es un **mapa ordenado** (una tabla hash que recuerda el orden de inserción) con claves enteras o strings. Esta flexibilidad es cómoda, pero también fuente de errores sutiles si no entiendes cómo se comportan las claves.",
        },
        { type: "h2", text: "Listas y mapas" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
declare(strict_types=1);

$lenguajes = ['php', 'go', 'rust'];          // lista: claves 0, 1, 2
$lenguajes[] = 'python';                       // añade al final

$usuario = [
    'id'     => 7,
    'nombre' => 'Andrés',
    'roles'  => ['admin', 'editor'],
];

echo $usuario['nombre'];                       // Andrés
echo $usuario['email'] ?? 'sin email';         // operador null coalescing
var_dump(array_is_list($lenguajes));           // true (PHP 8.1)

// Desestructuración
[$primero, , $tercero] = $lenguajes;
['id' => $id, 'nombre' => $nombre] = $usuario;

// Spread: también con claves string desde PHP 8.1
$base  = ['debug' => false, 'cache' => true];
$final = [...$base, 'debug' => true];          // debug sobrescrito`,
        },
        {
          type: "p",
          text: "El operador `??` devuelve el lado derecho si la clave no existe o vale `null`, sin emitir el aviso `Undefined array key`. Úsalo para valores opcionales, pero no lo uses para ocultar datos que deberían existir: ahí es mejor fallar pronto.",
        },
        { type: "h2", text: "Las trampas de las claves" },
        {
          type: "list",
          items: [
            "Los strings con forma de entero decimal se convierten en claves enteras: `['1' => 'a']` tiene la clave `1` (int). `'01'` en cambio se queda como string.",
            "Los floats se truncan a entero (y desde PHP 8.1 eso emite un aviso de deprecación si pierde decimales), y los `bool` se convierten en 0 o 1.",
            "`array_merge` renumera las claves enteras, mientras que el operador `+` conserva las del primer array e ignora las repetidas del segundo.",
            "Tras un `unset` o un `array_filter`, la lista queda con huecos: `array_values()` la vuelve a indexar desde 0.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si devuelves un array filtrado como JSON, `json_encode` generará un objeto en lugar de una lista cuando las claves no sean 0..n-1. Aplica `array_values()` antes de serializar.",
        },
        { type: "h2", text: "Programación funcional con arrays" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
$pedidos = [
    ['cliente' => 'ana',  'total' => 120.0, 'pagado' => true],
    ['cliente' => 'beto', 'total' => 35.5,  'pagado' => false],
    ['cliente' => 'ana',  'total' => 60.0,  'pagado' => true],
];

$pagados = array_filter($pedidos, fn(array $p) => $p['pagado']);
$totales = array_map(fn(array $p) => $p['total'], $pagados);
$suma    = array_sum($totales);                       // 180.0

$porCliente = array_reduce($pedidos, function (array $acc, array $p) {
    $acc[$p['cliente']] = ($acc[$p['cliente']] ?? 0) + $p['total'];
    return $acc;
}, []);
// ['ana' => 180.0, 'beto' => 35.5]

$nombres = array_column($pedidos, 'cliente');         // ['ana','beto','ana']
$unicos  = array_values(array_unique($nombres));     // ['ana','beto']

usort($pedidos, fn($a, $b) => $b['total'] <=> $a['total']);`,
          caption: "filter, map, reduce y el operador nave espacial <=> para ordenar.",
        },
        {
          type: "p",
          text: "Fíjate en el orden de argumentos: `array_map` recibe primero la función y `array_filter` primero el array. Es una inconsistencia histórica que conviene memorizar. Por defecto `array_filter` pasa solo el valor; con `ARRAY_FILTER_USE_KEY` o `ARRAY_FILTER_USE_BOTH` puedes recibir también la clave.",
        },
        { type: "h2", text: "Ordenar sin sorpresas" },
        {
          type: "p",
          text: "Las funciones de ordenación modifican el array **por referencia** y devuelven `true`, no el array ordenado. `sort` y `rsort` reindexan; `asort` y `arsort` ordenan por valor conservando claves; `ksort` ordena por clave. Para criterios propios usa `usort`, `uasort` o `uksort` con el operador `<=>`, que devuelve -1, 0 o 1. Desde PHP 8.0 la ordenación es **estable**: los elementos iguales conservan su orden original, algo que puedes aprovechar para ordenar por varios criterios.",
        },
        {
          type: "p",
          text: "Para ordenar por varios campos, compara arrays con la nave espacial: `[$b['total'], $a['cliente']] <=> [$a['total'], $b['cliente']]` ordena por total descendente y, en caso de empate, por cliente ascendente. Es más legible que encadenar condiciones.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Cuando un array asociativo empieza a tener siempre las mismas claves, es una señal de que necesitas una clase o un objeto de valor: ganarás tipos, autocompletado y validación.",
        },
        { type: "h2", text: "Funciones de búsqueda útiles" },
        {
          type: "p",
          text: "Para comprobar si una clave existe usa `array_key_exists` (cuenta también las claves con valor `null`) o `isset` (más rápido, pero devuelve `false` si el valor es `null`). Para buscar valores, `in_array` y `array_search` aceptan un tercer argumento `true` para comparar estrictamente; actívalo siempre. `array_key_first` y `array_key_last` obtienen los extremos sin mover el puntero interno, y PHP 8.4 añade `array_find`, `array_any` y `array_all` para buscar con un predicado sin escribir bucles manuales.",
        },
      ],
      keyTakeaways: [
        "El array de PHP es un mapa ordenado: sirve como lista y como diccionario.",
        "Las claves numéricas en string se convierten a enteros; `array_values()` reindexa listas.",
        "`array_map`, `array_filter`, `array_reduce` y `array_column` cubren la mayoría de transformaciones.",
        "Las funciones `sort` ordenan por referencia y son estables desde PHP 8.",
      ],
    },
    {
      slug: "php-funciones-closures-y-callables",
      title: "Funciones, closures y callables en PHP",
      summary:
        "Escribe funciones expresivas con argumentos nombrados y variádicos, domina closures, arrow functions y la sintaxis de callables de primera clase.",
      skillId: "php",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Las funciones son la unidad básica de reutilización. PHP 8 añadió mejoras que cambian cómo se escriben: **argumentos nombrados**, arrow functions, la sintaxis de callables de primera clase y tipos de retorno más precisos. Dominarlas te permite escribir APIs claras y código funcional legible.",
        },
        { type: "h2", text: "Parámetros: por defecto, nombrados y variádicos" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
declare(strict_types=1);

function crearSlug(string $texto, string $separador = '-', bool $minusculas = true): string
{
    $slug = preg_replace('/[^\p{L}\p{N}]+/u', $separador, trim($texto));
    return $minusculas ? mb_strtolower(trim($slug, $separador)) : $slug;
}

echo crearSlug('Hola Mundo PHP');                 // hola-mundo-php
echo crearSlug('Hola Mundo', minusculas: false);  // Hola-Mundo (argumento nombrado)

function sumar(int ...$numeros): int               // variádico
{
    return array_sum($numeros);
}

echo sumar(1, 2, 3);          // 6
echo sumar(...[4, 5]);        // 9: desempaquetado con spread`,
        },
        {
          type: "p",
          text: "Los **argumentos nombrados** permiten saltarte parámetros opcionales y hacen legibles las llamadas con booleanos. El coste: el nombre del parámetro pasa a ser parte de tu API pública, así que renombrarlo puede romper a quien te llama. En bibliotecas, trátalo como un cambio incompatible.",
        },
        { type: "h2", text: "Paso por valor y por referencia" },
        {
          type: "p",
          text: "Por defecto los argumentos se pasan **por valor**. Los arrays también, aunque PHP usa *copy-on-write*: no copia nada hasta que modificas el array dentro de la función, así que pasar arrays grandes no es caro. Los objetos se pasan como un identificador, por lo que modificar sus propiedades sí afecta al original. Con `&$param` pasas por referencia, pero úsalo con moderación: el código con referencias es difícil de razonar y una referencia olvidada tras un `foreach (... as &$v)` es un bug clásico.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Después de `foreach ($items as &$item)` haz siempre `unset($item)`. Si no, el siguiente bucle que use `$item` sobrescribirá el último elemento del array.",
        },
        { type: "h2", text: "Closures y arrow functions" },
        {
          type: "p",
          text: "Una **closure** es una función anónima que puede capturar variables del ámbito donde se crea. Con `function () use ($x)` capturas por valor de forma explícita (o por referencia con `use (&$x)`). Las **arrow functions** `fn($x) => expresión` capturan automáticamente por valor todo lo que usan, pero solo admiten una expresión.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
$iva = 0.21;

$conIva  = fn(float $p): float => $p * (1 + $iva);   // captura $iva por valor
$contador = function () use (&$total): void {        // captura por referencia
    $total++;
};

function multiplicador(int $factor): Closure
{
    return fn(int $n): int => $n * $factor;
}

$doble = multiplicador(2);
echo $doble(21);                     // 42

// Callables de primera clase (PHP 8.1)
$longitud = strlen(...);
$mayus    = array_map(strtoupper(...), ['a', 'b']);   // ['A', 'B']

class Precio
{
    public function __construct(private float $valor) {}
    public function formatear(): string { return number_format($this->valor, 2); }
}
$fmt = (new Precio(9.5))->formatear(...);
echo $fmt();                          // 9.50`,
          caption: "Closures, fábricas de funciones y la sintaxis strlen(...) para obtener un Closure.",
        },
        {
          type: "p",
          text: "La sintaxis `funcion(...)` crea un `Closure` a partir de cualquier función o método, respetando su visibilidad y su ámbito. Es preferible a los antiguos callables en string (`'strtoupper'`) o en array (`[$obj, 'metodo']`), que los analizadores estáticos y los IDE no siempre pueden seguir y que fallan solo en tiempo de ejecución.",
        },
        { type: "h2", text: "Closures estáticas y $this" },
        {
          type: "p",
          text: "Una closure definida dentro de un método captura `$this` automáticamente. Eso mantiene vivo el objeto mientras la closure exista, lo que puede retrasar su liberación. Si no necesitas `$this`, declara la closure como `static function` o `static fn`: es una micro-optimización y deja clara tu intención. Con `Closure::bind` o `$closure->call($obj)` puedes cambiar el contexto, una técnica que usan algunos frameworks pero que rara vez necesitas en código de aplicación.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si una closure crece más de unas pocas líneas o se reutiliza, conviértela en una función o método con nombre. Ganarás legibilidad, tests y trazas de error más claras.",
        },
        { type: "h2", text: "Funciones puras y efectos secundarios" },
        {
          type: "p",
          text: "Una función **pura** depende solo de sus argumentos y no modifica nada externo: es trivial de probar y de reutilizar. En aplicaciones reales siempre habrá efectos (base de datos, correo, reloj), pero conviene empujarlos a los bordes y mantener la lógica de negocio en funciones y métodos puros. Evita también `global` y las variables `static` dentro de funciones para guardar estado: funcionan, pero esconden dependencias y se comportan de forma distinta en servidores con modo worker, donde ese estado sobrevive entre peticiones.",
        },
      ],
      keyTakeaways: [
        "Los argumentos nombrados mejoran la legibilidad, pero convierten el nombre del parámetro en API pública.",
        "Los arrays se pasan por valor con copy-on-write; los objetos se comparten por identificador.",
        "Las arrow functions capturan por valor automáticamente; las closures con `use` lo hacen de forma explícita.",
        "Usa `funcion(...)` para crear callables seguros en lugar de strings o arrays.",
      ],
    },
    // ───────────────────────── INTERMEDIO ─────────────────────────
    {
      slug: "php-poo-moderna-interfaces-traits-enums",
      title: "POO moderna en PHP: interfaces, traits, enums y readonly",
      summary:
        "Diseña clases con PHP 8.3/8.4: promoción de constructor, interfaces, traits, enums respaldados, propiedades readonly y property hooks.",
      skillId: "php",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La orientación a objetos de PHP ha madurado muchísimo. Con PHP 8.x puedes modelar dominios con objetos inmutables, enums con comportamiento y contratos claros, escribiendo una fracción del código que necesitabas hace unos años. Esta lección recorre las herramientas que usarás a diario y cuándo conviene cada una.",
        },
        { type: "h2", text: "Clases compactas con promoción de constructor" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
declare(strict_types=1);

namespace App\Dominio;

final readonly class Dinero
{
    public function __construct(
        public int $centimos,
        public string $moneda = 'EUR',
    ) {
        if ($centimos < 0) {
            throw new \InvalidArgumentException('El importe no puede ser negativo');
        }
    }

    public function sumar(Dinero $otro): static
    {
        if ($otro->moneda !== $this->moneda) {
            throw new \LogicException('Monedas distintas');
        }
        return new static($this->centimos + $otro->centimos, $this->moneda);
    }
}

$total = (new Dinero(1500))->sumar(new Dinero(250));
echo $total->centimos;   // 1750
// $total->centimos = 0; // Error: propiedad readonly`,
          caption: "Un objeto de valor inmutable: readonly class + promoción de constructor.",
        },
        {
          type: "p",
          text: "La **promoción de constructor** declara y asigna propiedades directamente en la firma. Las propiedades `readonly` (8.1) solo se pueden inicializar una vez, desde dentro de la clase; las clases `readonly` (8.2) hacen readonly todas sus propiedades. Para modificar un objeto inmutable devuelves uno nuevo, como hace `sumar`. Marca tus clases como `final` por defecto: la herencia es un acoplamiento fuerte y es mejor habilitarla a propósito.",
        },
        { type: "h2", text: "Interfaces, clases abstractas y traits" },
        {
          type: "list",
          items: [
            "Una **interfaz** define un contrato sin implementación. Úsalas en las fronteras (repositorios, pasarelas de pago, notificadores) para poder cambiar implementaciones y crear dobles en tests.",
            "Una **clase abstracta** comparte implementación parcial entre subclases. Úsala con moderación; la composición suele ser más flexible.",
            "Un **trait** copia métodos y propiedades en la clase que lo usa. Es reutilización horizontal, útil para piezas pequeñas y transversales (por ejemplo, `HasTimestamps`), pero no crea un tipo: no puedes tipar un parámetro como un trait.",
            "Las interfaces pueden declarar constantes, los traits también desde PHP 8.2, y PHP 8.3 añade **constantes de clase tipadas**: `const string VERSION = '1.0';`.",
          ],
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
interface Notificador
{
    public function enviar(string $destino, string $mensaje): void;
}

trait RegistraEnvios
{
    private array $enviados = [];
    protected function registrar(string $destino): void { $this->enviados[] = $destino; }
    public function total(): int { return count($this->enviados); }
}

final class NotificadorEmail implements Notificador
{
    use RegistraEnvios;

    #[\Override]                       // PHP 8.3: falla si el método no sobrescribe nada
    public function enviar(string $destino, string $mensaje): void
    {
        // ... enviar el correo
        $this->registrar($destino);
    }
}`,
        },
        { type: "h2", text: "Enums: estados con tipos" },
        {
          type: "p",
          text: "Los **enums** (8.1) reemplazan las constantes sueltas y los strings mágicos. Un enum puro define casos; un enum **respaldado** asocia a cada caso un `int` o `string` que puedes guardar en base de datos. Pueden implementar interfaces, tener métodos y constantes, y se comparan con `===` porque cada caso es una instancia única.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
enum EstadoPedido: string
{
    case Pendiente = 'pendiente';
    case Pagado    = 'pagado';
    case Enviado   = 'enviado';
    case Cancelado = 'cancelado';

    public function puedeCambiarA(self $nuevo): bool
    {
        return match ($this) {
            self::Pendiente => in_array($nuevo, [self::Pagado, self::Cancelado], true),
            self::Pagado    => $nuevo === self::Enviado,
            self::Enviado, self::Cancelado => false,
        };
    }
}

$estado = EstadoPedido::from('pendiente');        // ValueError si no existe
$otro   = EstadoPedido::tryFrom('perdido');       // null
var_dump($estado->puedeCambiarA(EstadoPedido::Pagado)); // true
echo count(EstadoPedido::cases());                 // 4`,
          caption: "match exhaustivo: si añades un caso y no lo contemplas, obtendrás UnhandledMatchError.",
        },
        { type: "h2", text: "PHP 8.4: property hooks y visibilidad asimétrica" },
        {
          type: "p",
          text: "PHP 8.4 trae dos novedades que eliminan mucho código repetitivo de getters y setters. Los **property hooks** permiten asociar lógica `get` y `set` a una propiedad, y la **visibilidad asimétrica** permite que una propiedad sea pública para leer pero privada para escribir: `public private(set) string $email`. También puedes encadenar métodos sobre `new` sin paréntesis extra: `new Carrito()->agregar(...)`.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// Requiere PHP 8.4
final class Usuario
{
    public private(set) int $intentos = 0;

    public string $email {
        set(string $valor) {
            if (!filter_var($valor, FILTER_VALIDATE_EMAIL)) {
                throw new InvalidArgumentException('Email inválido');
            }
            $this->email = mb_strtolower($valor);
        }
    }

    public string $dominio {
        get => substr($this->email, strpos($this->email, '@') + 1);
    }
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Si tu servidor aún corre PHP 8.3, los property hooks y `private(set)` producen un error de sintaxis. Fija la versión mínima en `composer.json` con `\"php\": \">=8.4\"` antes de usarlos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prefiere composición e interfaces a jerarquías profundas. Una buena heurística: clases `final`, dependencias inyectadas por constructor y objetos de valor inmutables para conceptos del dominio como dinero, emails o fechas.",
        },
      ],
      keyTakeaways: [
        "La promoción de constructor y las clases `readonly` permiten objetos de valor inmutables en pocas líneas.",
        "Interfaces para contratos, traits para reutilización horizontal pequeña, `final` por defecto.",
        "Los enums respaldados modelan estados con seguridad de tipos y se persisten con `from` y `tryFrom`.",
        "PHP 8.4 añade property hooks y visibilidad asimétrica para reemplazar getters y setters triviales.",
      ],
    },
    {
      slug: "php-errores-y-excepciones",
      title: "Errores y excepciones en PHP: Throwable, jerarquías y buenas prácticas",
      summary:
        "Diferencia Error y Exception, diseña excepciones de dominio, usa finally correctamente y configura el manejo global de errores en PHP 8.",
      skillId: "php",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un buen manejo de errores separa el código profesional del que falla de forma misteriosa en producción. PHP 8 unificó casi todo bajo excepciones, pero todavía conviven avisos (warnings, deprecations) heredados del pasado. Saber qué es cada cosa y dónde capturarla es clave para tener aplicaciones robustas y fáciles de depurar.",
        },
        { type: "h2", text: "La jerarquía Throwable" },
        {
          type: "code",
          lang: "text",
          code: String.raw`Throwable (interfaz)
├── Error                   errores del motor: normalmente bugs
│   ├── TypeError
│   ├── ValueError
│   ├── ArgumentCountError
│   ├── ArithmeticError
│   │   └── DivisionByZeroError
│   └── UnhandledMatchError
└── Exception               condiciones excepcionales recuperables
    ├── RuntimeException
    │   └── PDOException ...
    ├── LogicException
    │   └── InvalidArgumentException ...
    └── JsonException`,
        },
        {
          type: "p",
          text: "Los `Error` indican fallos de programación: llamar a un método inexistente, pasar un tipo incorrecto, dividir entre cero con `intdiv`. En general no deberías capturarlos para seguir como si nada, sino dejar que lleguen al manejador global, que registra el fallo y devuelve un 500. Las `Exception` representan situaciones que tu aplicación puede anticipar y gestionar: un recurso que no existe, un servicio externo caído, datos inválidos.",
        },
        { type: "h2", text: "Excepciones de dominio" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
declare(strict_types=1);

namespace App\Pagos;

class PagoException extends \RuntimeException {}

final class FondosInsuficientes extends PagoException
{
    public static function para(int $saldo, int $importe): self
    {
        return new self(sprintf('Saldo %d insuficiente para pagar %d', $saldo, $importe));
    }
}

final class Pasarela
{
    public function cobrar(int $saldo, int $importe): int
    {
        if ($importe > $saldo) {
            throw FondosInsuficientes::para($saldo, $importe);
        }
        return $saldo - $importe;
    }
}

try {
    (new Pasarela())->cobrar(100, 250);
} catch (FondosInsuficientes $e) {
    echo 'Rechazado: ' . $e->getMessage();
} catch (PagoException | \JsonException $e) {   // captura múltiple
    error_log($e->getMessage());
    throw new \RuntimeException('Error procesando el pago', previous: $e);
} finally {
    // siempre se ejecuta: liberar locks, cerrar archivos...
}`,
          caption: "Una jerarquía propia permite capturar con precisión y encadenar la causa original con previous.",
        },
        {
          type: "list",
          items: [
            "Crea una excepción base por módulo (`PagoException`) y subclases específicas. Así quien llama puede capturar a distintos niveles de detalle.",
            "Usa constructores con nombre (`FondosInsuficientes::para`) para mensajes consistentes.",
            "Al relanzar, pasa siempre la excepción original como `previous`: conservas la traza completa.",
            "Desde PHP 8.0 puedes escribir `catch (Exception)` sin variable si no la usas, y `throw` es una expresión: `$valor = $x ?? throw new Exception()`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca escribas `catch (\\Throwable $e) {}` vacío. Tragarte errores convierte un fallo evidente en datos corruptos o comportamientos imposibles de depurar semanas después.",
        },
        { type: "h2", text: "finally y el flujo de control" },
        {
          type: "p",
          text: "El bloque `finally` se ejecuta tanto si hay excepción como si no, e incluso si el `try` hace `return`. Es el lugar para liberar recursos. Cuidado: si `finally` hace a su vez un `return`, ese valor reemplaza al del `try` y además **descarta** cualquier excepción en curso. Evita `return` dentro de `finally`.",
        },
        { type: "h2", text: "Warnings, deprecations y el manejador global" },
        {
          type: "p",
          text: "Algunas funciones antiguas no lanzan excepciones sino que emiten un warning y devuelven `false`, como `file_get_contents` con un archivo inexistente. Para tratarlo todo de forma uniforme, muchas aplicaciones convierten los avisos en `ErrorException` y registran un manejador para lo que nadie capturó:",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
set_error_handler(function (int $nivel, string $msg, string $archivo, int $linea): bool {
    if (!(error_reporting() & $nivel)) {
        return false;               // respetar el operador @ y la configuración
    }
    throw new ErrorException($msg, 0, $nivel, $archivo, $linea);
});

set_exception_handler(function (Throwable $e): void {
    error_log((string) $e);         // en producción: logger PSR-3 con contexto
    http_response_code(500);
    echo 'Ha ocurrido un error. Inténtalo más tarde.';
});

$datos = json_decode('{mal json', flags: JSON_THROW_ON_ERROR); // lanza JsonException`,
        },
        {
          type: "p",
          text: "Frameworks como Laravel y Symfony ya traen esto configurado y muestran páginas de error detalladas solo en desarrollo. En tus propios scripts, usa `JSON_THROW_ON_ERROR` en `json_encode` y `json_decode`, y el modo `PDO::ERRMODE_EXCEPTION` en bases de datos (el predeterminado desde PHP 8.0), para no depender de comprobar valores de retorno.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Registra las excepciones con contexto estructurado (id de usuario, id de petición, parámetros relevantes) y nunca con datos sensibles como contraseñas o tokens.",
        },
      ],
      keyTakeaways: [
        "`Error` señala bugs del programa; `Exception`, situaciones previstas y recuperables.",
        "Diseña jerarquías de excepciones por módulo y encadena la causa con `previous`.",
        "No uses `return` en `finally` ni bloques `catch` vacíos.",
        "Convierte warnings en `ErrorException` y centraliza el manejo con `set_exception_handler`.",
      ],
    },
    {
      slug: "php-composer-autoloading-y-psr",
      title: "Composer, autoloading PSR-4 y los estándares PSR",
      summary:
        "Gestiona dependencias con Composer, entiende composer.lock y el versionado semántico, configura PSR-4 y conoce los PSR que usa la industria.",
      skillId: "php",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**Composer** es el gestor de dependencias de PHP y, a la vez, el responsable de cargar tus clases automáticamente. Prácticamente todo proyecto moderno empieza con un `composer.json`. Junto a los estándares **PSR** del PHP-FIG, es lo que permite que bibliotecas de autores distintos encajen sin fricción.",
        },
        { type: "h2", text: "composer.json y composer.lock" },
        {
          type: "code",
          lang: "json",
          code: String.raw`{
    "name": "forja/tienda",
    "type": "project",
    "require": {
        "php": "^8.3",
        "ext-pdo": "*",
        "monolog/monolog": "^3.7",
        "guzzlehttp/guzzle": "^7.9"
    },
    "require-dev": {
        "phpunit/phpunit": "^11.5",
        "phpstan/phpstan": "^2.0"
    },
    "autoload": {
        "psr-4": { "App\\": "src/" }
    },
    "autoload-dev": {
        "psr-4": { "Tests\\": "tests/" }
    },
    "scripts": {
        "test": "phpunit",
        "analyse": "phpstan analyse src --level=8"
    },
    "config": { "sort-packages": true }
}`,
        },
        {
          type: "list",
          items: [
            "`composer require paquete` añade una dependencia; `composer require --dev` la añade solo para desarrollo.",
            "`composer.lock` registra la versión **exacta** instalada de cada paquete. Se versiona en Git en las aplicaciones, para que todos (y producción) instalen exactamente lo mismo.",
            "`composer install` instala lo que dice el lock; `composer update` resuelve de nuevo las restricciones y reescribe el lock. En CI y despliegues usa siempre `install`.",
            "`^3.7` significa compatible según semver: `>=3.7.0 <4.0.0`. `~3.7` significa `>=3.7 <4.0` y `~3.7.1` significa `>=3.7.1 <3.8`.",
            "`composer audit` revisa vulnerabilidades conocidas en tus dependencias; ejecútalo en CI.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca subas la carpeta `vendor/` al repositorio ni edites archivos dentro de ella: se regenera con `composer install` y cualquier cambio se perderá. Si necesitas modificar un paquete, haz un fork o usa un parche.",
        },
        { type: "h2", text: "Autoloading PSR-4" },
        {
          type: "p",
          text: "PSR-4 define cómo un nombre de clase se traduce en una ruta de archivo. Con la configuración anterior, el prefijo de namespace `App\\` apunta a `src/`, así que la clase `App\\Pagos\\Pasarela` debe vivir en `src/Pagos/Pasarela.php`. La regla es simple: un archivo por clase, mismo nombre (respetando mayúsculas, porque Linux distingue) y subcarpetas que reflejan los sub-namespaces.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// src/Pagos/Pasarela.php
declare(strict_types=1);

namespace App\Pagos;

use Psr\Log\LoggerInterface;

final class Pasarela
{
    public function __construct(private LoggerInterface $logger) {}
}

// public/index.php
require __DIR__ . '/../vendor/autoload.php';

$pasarela = new App\Pagos\Pasarela($logger);  // Composer carga src/Pagos/Pasarela.php`,
        },
        {
          type: "p",
          text: "Por dentro, Composer registra una función con `spl_autoload_register` que se ejecuta la primera vez que usas una clase no cargada. En producción genera un **mapa de clases** optimizado con `composer install --no-dev --optimize-autoloader` (o `--classmap-authoritative`, que además evita buscar en disco clases que no estén en el mapa). Si añades una clase y no se encuentra, prueba `composer dump-autoload`.",
        },
        { type: "h2", text: "Los PSR que debes conocer" },
        {
          type: "list",
          items: [
            "**PSR-1 y PSR-12** (hoy ampliado por **PER Coding Style**): estilo de código. Clases en `PascalCase`, métodos en `camelCase`, cuatro espacios. Automatízalo con PHP-CS-Fixer o PHP_CodeSniffer.",
            "**PSR-4**: autoloading, el que acabas de ver.",
            "**PSR-3**: interfaz de logger (`LoggerInterface`). Monolog la implementa.",
            "**PSR-7 y PSR-17**: mensajes HTTP inmutables (`RequestInterface`, `ResponseInterface`) y sus fábricas.",
            "**PSR-11**: contenedor de dependencias (`ContainerInterface` con `get` y `has`).",
            "**PSR-15**: middlewares y manejadores de peticiones HTTP.",
            "**PSR-18**: cliente HTTP. **PSR-6 y PSR-16**: interfaces de caché. **PSR-14**: despachador de eventos.",
          ],
        },
        {
          type: "p",
          text: "La gran ventaja de programar contra interfaces PSR es la **intercambiabilidad**: si tu clase depende de `Psr\\Log\\LoggerInterface` y no de Monolog directamente, puedes cambiar de implementación o usar un logger falso en tests sin tocar tu código.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ejecuta `composer validate --strict` y `composer audit` en tu pipeline de CI. Detectan un `composer.json` mal formado, un lock desactualizado y dependencias con vulnerabilidades publicadas.",
        },
        { type: "h2", text: "Elegir y mantener dependencias" },
        {
          type: "p",
          text: "Cada paquete que añades es código de terceros que se ejecuta con todos los permisos de tu aplicación. Antes de instalar uno, revisa en Packagist su actividad reciente, número de mantenedores, versiones de PHP soportadas y si tiene tests. Actualiza con frecuencia y en pasos pequeños: `composer outdated` muestra qué hay disponible y `composer update vendor/paquete --with-dependencies` limita el alcance. Las herramientas como Dependabot o Renovate abren pull requests automáticos que tu suite de tests valida. Un proyecto que lleva dos años sin actualizar dependencias convierte cada actualización en una migración arriesgada.",
        },
      ],
      keyTakeaways: [
        "Versiona `composer.lock` en aplicaciones y usa `composer install` en CI y producción.",
        "PSR-4 mapea prefijos de namespace a carpetas: un archivo por clase con el mismo nombre.",
        "Optimiza el autoloader en producción con `--no-dev --optimize-autoloader`.",
        "Depende de interfaces PSR (logger, HTTP, contenedor, caché) para poder cambiar implementaciones.",
      ],
    },
    {
      slug: "php-pdo-y-consultas-preparadas",
      title: "Bases de datos con PDO: consultas preparadas y transacciones",
      summary:
        "Conéctate a MySQL, PostgreSQL o SQLite con PDO, usa consultas preparadas contra la inyección SQL y maneja transacciones de forma segura.",
      skillId: "php",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "**PDO** (PHP Data Objects) es la capa de acceso a datos estándar de PHP. Ofrece una misma API para MySQL, PostgreSQL, SQLite, SQL Server y otros motores. Aunque en el día a día uses un ORM como Eloquent o Doctrine, ambos están construidos sobre PDO, y entenderlo te permite depurar problemas de rendimiento, escribir consultas complejas y, sobre todo, evitar la inyección SQL.",
        },
        { type: "h2", text: "Conexión bien configurada" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
declare(strict_types=1);

$dsn = 'mysql:host=127.0.0.1;port=3306;dbname=tienda;charset=utf8mb4';

$pdo = new PDO($dsn, getenv('DB_USER') ?: 'app', getenv('DB_PASS') ?: '', [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // por defecto desde PHP 8
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,                  // preparadas reales en el servidor
]);`,
          caption: "charset=utf8mb4 en el DSN y credenciales desde variables de entorno.",
        },
        {
          type: "list",
          items: [
            "`utf8mb4` es el UTF-8 completo de MySQL (el antiguo `utf8` no admite emojis). Declararlo en el DSN también protege contra ciertos ataques basados en codificaciones.",
            "`ERRMODE_EXCEPTION` hace que cualquier error lance `PDOException` en lugar de devolver `false` silenciosamente.",
            "Desactivar `EMULATE_PREPARES` en MySQL hace que los valores viajen separados de la consulta y que los enteros vuelvan como `int`.",
            "Nunca escribas credenciales en el código: léelas del entorno o de un gestor de secretos.",
          ],
        },
        { type: "h2", text: "Consultas preparadas" },
        {
          type: "p",
          text: "Una consulta preparada separa el **código SQL** de los **datos**. El servidor recibe primero la plantilla con marcadores y después los valores, que nunca se interpretan como SQL. Es la defensa principal contra la inyección SQL y además permite reutilizar la consulta compilada.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// MAL: concatenar entrada del usuario
// $pdo->query("SELECT * FROM usuarios WHERE email = '$email'");

// BIEN: marcadores con nombre
$stmt = $pdo->prepare('SELECT id, nombre FROM usuarios WHERE email = :email AND activo = :activo');
$stmt->execute(['email' => $email, 'activo' => 1]);
$usuario = $stmt->fetch();            // array asociativo o false

// Marcadores posicionales y varias filas
$stmt = $pdo->prepare('SELECT id, total FROM pedidos WHERE usuario_id = ? AND total > ?');
$stmt->execute([$usuario['id'], 50]);
foreach ($stmt as $fila) {            // itera sin cargar todo en memoria
    echo $fila['id'], ': ', $fila['total'], PHP_EOL;
}

// Listas IN (...): genera un marcador por elemento
$ids = [3, 8, 15];
$marcas = implode(',', array_fill(0, count($ids), '?'));
$stmt = $pdo->prepare("SELECT * FROM productos WHERE id IN ($marcas)");
$stmt->execute($ids);
$productos = $stmt->fetchAll();`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los marcadores solo sirven para **valores**, no para nombres de tabla, columnas ni direcciones de `ORDER BY`. Si esas partes dependen del usuario, valídalas contra una lista blanca: `$col = in_array($orden, ['nombre', 'fecha'], true) ? $orden : 'fecha';`.",
        },
        { type: "h2", text: "Transacciones" },
        {
          type: "p",
          text: "Cuando varias escrituras deben aplicarse todas o ninguna (descontar stock y crear el pedido, mover dinero entre cuentas), envuélvelas en una transacción. El patrón seguro es: iniciar, ejecutar, confirmar, y ante cualquier excepción deshacer y relanzar.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
function transferir(PDO $pdo, int $origen, int $destino, int $centimos): void
{
    $pdo->beginTransaction();
    try {
        $stmt = $pdo->prepare('SELECT saldo FROM cuentas WHERE id = ? FOR UPDATE');
        $stmt->execute([$origen]);
        $saldo = (int) $stmt->fetchColumn();
        if ($saldo < $centimos) {
            throw new DomainException('Saldo insuficiente');
        }
        $pdo->prepare('UPDATE cuentas SET saldo = saldo - ? WHERE id = ?')->execute([$centimos, $origen]);
        $pdo->prepare('UPDATE cuentas SET saldo = saldo + ? WHERE id = ?')->execute([$centimos, $destino]);
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        throw $e;
    }
}`,
          caption: "FOR UPDATE bloquea la fila de origen para evitar condiciones de carrera entre transferencias simultáneas.",
        },
        {
          type: "p",
          text: "Fíjate en que la comprobación de saldo y la actualización ocurren dentro de la misma transacción con un bloqueo de fila. Sin `FOR UPDATE`, dos peticiones simultáneas podrían leer el mismo saldo y ambas pasar la validación. Otra alternativa es una actualización condicional: `UPDATE cuentas SET saldo = saldo - ? WHERE id = ? AND saldo >= ?` y comprobar `rowCount()`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para depurar el rendimiento, activa el registro de consultas lentas de tu motor y usa `EXPLAIN` sobre las consultas que genera tu aplicación. La mayoría de problemas se resuelven con un índice adecuado.",
        },
        { type: "h2", text: "Modos de obtención útiles" },
        {
          type: "p",
          text: "Además de `FETCH_ASSOC`, PDO ofrece modos que ahorran código: `fetchColumn()` devuelve un único valor (ideal para `COUNT(*)`), `fetchAll(PDO::FETCH_KEY_PAIR)` crea un mapa `id => nombre` a partir de dos columnas, `FETCH_GROUP` agrupa filas por la primera columna y `FETCH_CLASS` hidrata objetos de una clase. Para insertar, `lastInsertId()` devuelve el id generado; en PostgreSQL es más fiable usar `INSERT ... RETURNING id` y leerlo con `fetchColumn()`.",
        },
      ],
      keyTakeaways: [
        "Configura PDO con `ERRMODE_EXCEPTION`, `utf8mb4` y credenciales desde el entorno.",
        "Usa siempre consultas preparadas para valores; valida nombres de columnas con listas blancas.",
        "Envuelve escrituras relacionadas en transacciones con `rollBack` en el `catch`.",
        "Evita condiciones de carrera con `FOR UPDATE` o actualizaciones condicionales.",
      ],
    },
    // ───────────────────────── AVANZADO ─────────────────────────
    {
      slug: "php-sesiones-y-cookies",
      title: "Sesiones y cookies en PHP: estado sobre un protocolo sin estado",
      summary:
        "Cómo funcionan las sesiones de PHP, cómo configurar cookies seguras con HttpOnly, Secure y SameSite, y cómo escalar sesiones con Redis.",
      skillId: "php",
      level: "avanzado",
      minutes: 17,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "HTTP no tiene estado: cada petición llega sin memoria de las anteriores. Para saber que dos peticiones vienen del mismo usuario, la web usa **cookies**, y PHP construye sobre ellas su mecanismo de **sesiones**. Configurarlas mal es una de las causas más comunes de robos de cuenta, así que vale la pena entenderlas a fondo.",
        },
        { type: "h2", text: "Cookies: qué son y cómo enviarlas" },
        {
          type: "p",
          text: "Una cookie es un par nombre-valor que el servidor pide guardar al navegador con la cabecera `Set-Cookie`, y que el navegador devuelve en cada petición siguiente al mismo sitio en la cabecera `Cookie`. Como viaja por cabeceras, debes llamar a `setcookie()` **antes** de enviar cualquier salida; si no, verás el aviso `headers already sent`.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
setcookie('tema', 'oscuro', [
    'expires'  => time() + 60 * 60 * 24 * 365,
    'path'     => '/',
    'secure'   => true,      // solo por HTTPS
    'httponly' => true,      // inaccesible desde JavaScript
    'samesite' => 'Lax',     // no se envía en la mayoría de peticiones cross-site
]);

$tema = $_COOKIE['tema'] ?? 'claro';   // valor enviado por el cliente: NO es confiable`,
        },
        {
          type: "list",
          items: [
            "`HttpOnly` impide que un script inyectado (XSS) lea la cookie con `document.cookie`.",
            "`Secure` evita que viaje por HTTP sin cifrar.",
            "`SameSite=Lax` (el valor por defecto de los navegadores modernos) bloquea el envío en peticiones POST desde otros sitios y mitiga CSRF; `Strict` es aún más restrictivo y `None` exige `Secure`.",
            "El cliente puede modificar cualquier cookie. Nunca guardes en ella datos en los que confíes (como `es_admin=1`) sin firmarlos o cifrarlos.",
          ],
        },
        { type: "h2", text: "Cómo funcionan las sesiones" },
        {
          type: "p",
          text: "Al llamar a `session_start()`, PHP busca una cookie (por defecto `PHPSESSID`) con un identificador aleatorio. Si existe, carga los datos asociados desde el almacenamiento (archivos por defecto) en `$_SESSION`; si no, genera un id nuevo y envía la cookie. Al terminar la petición, serializa `$_SESSION` y la guarda. Los datos viven en el **servidor**; el cliente solo tiene el identificador.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// Configuración segura antes de session_start()
ini_set('session.use_strict_mode', '1');     // rechaza ids no generados por el servidor
ini_set('session.use_only_cookies', '1');    // nunca ids en la URL
session_set_cookie_params([
    'lifetime' => 0,
    'path'     => '/',
    'secure'   => true,
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

function iniciarSesion(int $usuarioId): void
{
    session_regenerate_id(true);             // previene la fijación de sesión
    $_SESSION['usuario_id'] = $usuarioId;
    $_SESSION['login_en']   = time();
}

function cerrarSesion(): void
{
    $_SESSION = [];
    session_destroy();
    setcookie(session_name(), '', ['expires' => time() - 3600, 'path' => '/']);
}`,
          caption: "Regenera el id al iniciar sesión o cambiar privilegios.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si no regeneras el identificador al autenticar, un atacante que logró que la víctima usara un id conocido (fijación de sesión) quedará autenticado como ella en cuanto inicie sesión.",
        },
        { type: "h2", text: "Bloqueos y escalabilidad" },
        {
          type: "p",
          text: "El manejador de archivos **bloquea** la sesión mientras la petición está abierta. Si una página lanza varias peticiones AJAX en paralelo, se ejecutarán en serie porque cada una espera el bloqueo. Cuando solo necesites leer, libera el bloqueo pronto con `session_write_close()`, o abre la sesión en modo lectura con `session_start(['read_and_close' => true])`.",
        },
        {
          type: "p",
          text: "Con varios servidores detrás de un balanceador, las sesiones en archivos locales no sirven: el usuario perdería la sesión al caer en otro servidor. Las soluciones habituales son guardar sesiones en **Redis** o Memcached (con la extensión `phpredis`: `session.save_handler=redis`), o en la base de datos implementando `SessionHandlerInterface`. Evita las sesiones *sticky* del balanceador como única solución: complican los despliegues y la tolerancia a fallos.",
        },
        { type: "h2", text: "Sesiones frente a tokens" },
        {
          type: "p",
          text: "Para aplicaciones web del mismo dominio, la sesión con cookie `HttpOnly` sigue siendo la opción más segura y simple. Para APIs consumidas por apps móviles o terceros se usan tokens (tokens opacos guardados en base de datos o JWT). Los JWT no se pueden revocar fácilmente antes de expirar y guardarlos en `localStorage` los expone a XSS; no los adoptes solo porque están de moda.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Implementa expiración por inactividad guardando la marca de tiempo de la última actividad en la sesión y comprobándola en cada petición; `session.gc_maxlifetime` por sí solo no es una garantía fiable.",
        },
      ],
      keyTakeaways: [
        "Las cookies viajan por cabeceras y el cliente puede alterarlas: nunca confíes en su contenido sin firma.",
        "Configura las cookies de sesión con `Secure`, `HttpOnly` y `SameSite`, y activa `use_strict_mode`.",
        "Llama a `session_regenerate_id(true)` al iniciar sesión para prevenir la fijación de sesión.",
        "Con varios servidores, guarda las sesiones en Redis o en base de datos y libera bloqueos pronto.",
      ],
    },
    {
      slug: "php-rendimiento-opcache-y-jit",
      title: "Rendimiento en PHP: OPcache, preloading, JIT y generadores",
      summary:
        "Exprime PHP en producción: configura OPcache y preloading, entiende cuándo ayuda el JIT, ahorra memoria con generadores y perfila antes de optimizar.",
      skillId: "php",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "PHP 8 es varias veces más rápido que PHP 5, pero el rendimiento real de una aplicación depende sobre todo de la configuración y de lo que hace tu código: consultas, llamadas a servicios externos y uso de memoria. En esta lección verás las palancas de configuración más importantes y las técnicas de código que realmente marcan la diferencia.",
        },
        { type: "h2", text: "OPcache: no recompilar en cada petición" },
        {
          type: "p",
          text: "Sin caché, cada petición lee y compila todos los archivos PHP a opcodes. **OPcache** guarda esos opcodes en memoria compartida entre los workers de FPM, eliminando el trabajo de compilación. Es la optimización más importante y en producción debe estar siempre activa.",
        },
        {
          type: "code",
          lang: "ini",
          code: String.raw`; php.ini de producción
opcache.enable=1
opcache.memory_consumption=256        ; MB de memoria compartida
opcache.interned_strings_buffer=16
opcache.max_accelerated_files=20000   ; mayor que el número de archivos del proyecto
opcache.validate_timestamps=0         ; no comprobar cambios en disco
opcache.save_comments=1               ; necesario para atributos/anotaciones en docblocks

; Preloading (PHP 7.4+): carga clases al arrancar FPM
opcache.preload=/var/www/app/preload.php
opcache.preload_user=www-data

; JIT (PHP 8.0+)
opcache.jit=tracing
opcache.jit_buffer_size=64M`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Con `opcache.validate_timestamps=0` PHP ignora los cambios en los archivos. Tu proceso de despliegue debe recargar PHP-FPM (`systemctl reload php8.4-fpm`) o usar `opcache_reset()`; si no, seguirás sirviendo el código antiguo.",
        },
        {
          type: "p",
          text: "El **preloading** va un paso más allá: al arrancar FPM ejecuta un script que carga clases (por ejemplo el núcleo del framework) y las deja enlazadas en memoria para todas las peticiones. Las ganancias suelen ser modestas (un pequeño porcentaje) y cualquier cambio en esas clases exige reiniciar FPM, así que mide antes de adoptarlo.",
        },
        { type: "h2", text: "JIT: cuándo ayuda y cuándo no" },
        {
          type: "p",
          text: "El **JIT** (compilación justo a tiempo, PHP 8.0) traduce opcodes calientes a código máquina nativo. Brilla en cargas **intensivas en CPU**: cálculo numérico, procesamiento de imágenes en PHP puro, algoritmos con bucles largos. En una aplicación web típica, donde la mayor parte del tiempo se va esperando a la base de datos o a la red, la mejora suele ser pequeña. PHP 8.4 renovó la implementación interna del JIT, pero la recomendación se mantiene: actívalo, mide con tráfico realista y quédate con lo que los números digan.",
        },
        { type: "h2", text: "Generadores: memoria constante" },
        {
          type: "p",
          text: "Cargar un archivo CSV de un millón de filas en un array puede consumir cientos de megas y superar el `memory_limit`. Un **generador** con `yield` produce los elementos de uno en uno y mantiene un consumo de memoria constante.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
declare(strict_types=1);

/** @return Generator<int, array<string, string>> */
function leerCsv(string $ruta): Generator
{
    $f = fopen($ruta, 'r') ?: throw new RuntimeException("No se pudo abrir $ruta");
    try {
        $cabecera = fgetcsv($f, escape: '');
        while (($fila = fgetcsv($f, escape: '')) !== false) {
            yield array_combine($cabecera, $fila);
        }
    } finally {
        fclose($f);
    }
}

$total = 0.0;
foreach (leerCsv('ventas.csv') as $venta) {
    $total += (float) $venta['importe'];
}
printf("Total: %.2f | pico de memoria: %.1f MB\n", $total, memory_get_peak_usage() / 1048576);`,
          caption: "El pico de memoria no depende del tamaño del archivo.",
        },
        { type: "h2", text: "Mide antes de optimizar" },
        {
          type: "list",
          items: [
            "Perfila con herramientas como **Xdebug** (modo profiler, solo en desarrollo), **SPX**, Blackfire o un APM (Datadog, New Relic, Tideways) en producción.",
            "Busca primero consultas N+1, consultas sin índice y llamadas HTTP síncronas a servicios lentos: suelen ser el 90 % del problema.",
            "Cachea resultados costosos en Redis o APCu con expiración y una estrategia clara de invalidación.",
            "Mueve el trabajo lento (emails, PDFs, integraciones) a colas para responder rápido al usuario.",
            "Dimensiona PHP-FPM: `pm.max_children` aproximadamente igual a la memoria disponible dividida entre la memoria media por worker.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Actualizar la versión de PHP es una de las optimizaciones más baratas: cada versión menor trae mejoras de rendimiento y seguridad. Mantén tu proyecto en una versión con soporte activo.",
        },
        { type: "h2", text: "Pequeños detalles que suman" },
        {
          type: "p",
          text: "Algunas costumbres de código tienen impacto medible en rutas calientes: calcula `count()` fuera de la condición del bucle, usa `isset($mapa[$clave])` en lugar de `in_array` cuando buscas en listas grandes (convierte la lista en mapa con `array_flip`), y construye strings largos con `implode` sobre un array en lugar de concatenar en bucles enormes. Pero no sacrifiques legibilidad por micro-optimizaciones sin un perfil que las justifique: una consulta mal indexada cuesta más que miles de estas decisiones juntas.",
        },
      ],
      keyTakeaways: [
        "OPcache es imprescindible en producción; con `validate_timestamps=0` recarga FPM en cada despliegue.",
        "El JIT ayuda en código intensivo en CPU, poco en aplicaciones limitadas por E/S.",
        "Los generadores procesan grandes volúmenes de datos con memoria constante.",
        "Perfila con datos reales: los cuellos de botella suelen estar en la base de datos y la red.",
      ],
    },
    // ───────────────────────── EN PRODUCCIÓN ─────────────────────────
    {
      slug: "php-seguridad-web-xss-sqli-csrf",
      title: "Seguridad web en PHP: XSS, inyección SQL, CSRF y contraseñas",
      summary:
        "Protege tus aplicaciones PHP contra XSS, inyección SQL y CSRF, almacena contraseñas con password_hash y aplica cabeceras y configuración seguras.",
      skillId: "php",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "PHP tiene mala fama en seguridad, pero la mayoría de las vulnerabilidades no vienen del lenguaje sino de código que mezcla datos y código: HTML con entrada del usuario, SQL concatenado, formularios sin protección. Las defensas son conocidas y sistemáticas. Si las aplicas siempre, eliminas la gran mayoría de los ataques del OWASP Top 10.",
        },
        { type: "h2", text: "XSS: escapa al imprimir, según el contexto" },
        {
          type: "p",
          text: "El **Cross-Site Scripting** ocurre cuando un dato controlado por el atacante se imprime como HTML y el navegador lo ejecuta como script. La defensa principal es **escapar en la salida**, en el momento de imprimir y según el contexto (HTML, atributo, JavaScript, URL). Para HTML usa `htmlspecialchars` con `ENT_QUOTES` y UTF-8.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
function e(string $valor): string
{
    return htmlspecialchars($valor, ENT_QUOTES | ENT_SUBSTITUTE | ENT_HTML5, 'UTF-8');
}

$comentario = $_POST['comentario'] ?? '';
?>
<p><?= e($comentario) ?></p>
<a href="/perfil?nombre=<?= e(rawurlencode($nombre)) ?>">Perfil</a>
<script>
  const config = <?= json_encode($config, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_THROW_ON_ERROR) ?>;
</script>`,
          caption: "Cada contexto tiene su función de escape: HTML, URL y JavaScript.",
        },
        {
          type: "list",
          items: [
            "Los motores de plantillas (Blade, Twig) escapan por defecto. No desactives ese escape (`{!! !!}` o `|raw`) con datos de usuario.",
            "Si necesitas permitir HTML (un editor enriquecido), sanéalo con una biblioteca como HTML Purifier o el `HtmlSanitizer` de Symfony, nunca con expresiones regulares propias.",
            "Añade una **Content-Security-Policy** que impida scripts inline y de orígenes desconocidos: es una segunda línea de defensa si un escape falla.",
            "Valida `href` y `src`: un `javascript:alert(1)` pasa intacto por `htmlspecialchars`. Permite solo esquemas `http` y `https`.",
          ],
        },
        { type: "h2", text: "Inyección SQL" },
        {
          type: "p",
          text: "Ya lo viste en la lección de PDO: usa **consultas preparadas** para todos los valores y listas blancas para identificadores (columnas, direcciones de orden). Escapar con `addslashes` no es una defensa. Los ORM protegen por defecto, pero no en métodos *raw* (`whereRaw`, `DB::raw`) cuando concatenas entrada del usuario.",
        },
        { type: "h2", text: "CSRF" },
        {
          type: "p",
          text: "El **Cross-Site Request Forgery** engaña al navegador de una víctima autenticada para que envíe una petición que no quería (cambiar su email, transferir dinero), aprovechando que las cookies se envían solas. Las defensas: un **token CSRF** aleatorio por sesión incluido en cada formulario y verificado en el servidor, cookies `SameSite=Lax` o `Strict`, y no realizar cambios de estado con peticiones GET.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
session_start();
$_SESSION['csrf'] ??= bin2hex(random_bytes(32));

// En la plantilla del formulario se imprime un campo oculto:
// <input type="hidden" name="_token" value="(token escapado con e())">

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['_token'] ?? '';
    if (!is_string($token) || !hash_equals($_SESSION['csrf'], $token)) {
        http_response_code(419);
        exit('Token CSRF inválido');
    }
}`,
          caption: "hash_equals compara en tiempo constante para no filtrar información por tiempos de respuesta.",
        },
        { type: "h2", text: "Contraseñas" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
$hash = password_hash($password, PASSWORD_DEFAULT);   // bcrypt hoy; puede cambiar a futuro
// guarda $hash (VARCHAR(255)), nunca la contraseña

if (password_verify($intento, $hash)) {
    if (password_needs_rehash($hash, PASSWORD_DEFAULT)) {
        $hash = password_hash($intento, PASSWORD_DEFAULT);  // actualiza el algoritmo o coste
    }
    // login correcto
}

$hashArgon = password_hash($password, PASSWORD_ARGON2ID);  // si tu PHP lo soporta`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses `md5`, `sha1` ni `sha256` para contraseñas: son rápidos a propósito y se rompen por fuerza bruta con GPUs. `password_hash` genera la sal automáticamente y usa algoritmos lentos diseñados para esto. Para tokens aleatorios usa `random_bytes`, nunca `rand` o `uniqid`.",
        },
        { type: "h2", text: "Configuración y otras defensas" },
        {
          type: "list",
          items: [
            "En producción: `display_errors=Off`, `expose_php=Off` y logs fuera del directorio público.",
            "Solo la carpeta `public/` debe ser accesible por la web; `vendor/`, `.env` y el código fuente, nunca.",
            "Valida subidas de archivos por contenido (`finfo`), renómbralas y guárdalas fuera de la raíz web.",
            "Nunca uses `unserialize` con datos del usuario (permite inyección de objetos); usa JSON.",
            "Limita la tasa de intentos de login y aplica cabeceras como `Strict-Transport-Security` y `X-Content-Type-Options: nosniff`.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Mantén PHP y tus dependencias actualizados y ejecuta `composer audit` en CI: muchas brechas reales vienen de bibliotecas con vulnerabilidades ya publicadas.",
        },
        { type: "h2", text: "Valida la entrada, escapa la salida" },
        {
          type: "p",
          text: "Resume todo con una regla: **valida en la entrada** (tipo, formato, longitud, rango; rechaza lo que no esperas en lugar de intentar limpiarlo) y **escapa en la salida** según el destino. Son defensas complementarias: la validación protege tu lógica de negocio y el escape protege al intérprete que recibe los datos (navegador, base de datos, shell). Si alguna vez necesitas ejecutar comandos del sistema, usa `escapeshellarg` en cada argumento o, mejor, evita la shell por completo pasando un array a `proc_open`.",
        },
      ],
      keyTakeaways: [
        "Escapa en la salida según el contexto; las plantillas modernas lo hacen por defecto.",
        "Consultas preparadas para valores y listas blancas para identificadores SQL.",
        "Protege formularios con tokens CSRF verificados con `hash_equals` y cookies `SameSite`.",
        "Contraseñas con `password_hash` y `password_verify`; tokens con `random_bytes`.",
      ],
    },
    {
      slug: "php-testing-con-phpunit",
      title: "Testing en PHP con PHPUnit y análisis estático",
      summary:
        "Escribe tests unitarios y de integración con PHPUnit 11, usa data providers y dobles de prueba, mide cobertura y añade PHPStan a tu pipeline.",
      skillId: "php",
      level: "avanzado",
      minutes: 19,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Los tests son lo que te permite cambiar código con confianza: refactorizar, actualizar PHP o una dependencia y saber en minutos si algo se rompió. **PHPUnit** es el framework de testing estándar de PHP; Pest, muy popular en Laravel, está construido sobre él. Junto con el análisis estático, forman la red de seguridad de cualquier proyecto serio.",
        },
        { type: "h2", text: "Tu primer test" },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
// tests/Unit/DineroTest.php
declare(strict_types=1);

namespace Tests\Unit;

use App\Dominio\Dinero;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

#[CoversClass(Dinero::class)]
final class DineroTest extends TestCase
{
    #[Test]
    public function suma_importes_de_la_misma_moneda(): void
    {
        $total = (new Dinero(1500))->sumar(new Dinero(250));

        $this->assertSame(1750, $total->centimos);
    }

    #[Test]
    public function rechaza_importes_negativos(): void
    {
        $this->expectException(\InvalidArgumentException::class);
        new Dinero(-1);
    }

    #[Test]
    #[DataProvider('casosDeSuma')]
    public function suma_varios_casos(int $a, int $b, int $esperado): void
    {
        $this->assertSame($esperado, (new Dinero($a))->sumar(new Dinero($b))->centimos);
    }

    public static function casosDeSuma(): iterable
    {
        yield 'ceros'     => [0, 0, 0];
        yield 'normal'    => [100, 50, 150];
        yield 'grandes'   => [PHP_INT_MAX - 1, 1, PHP_INT_MAX];
    }
}`,
          caption: "PHPUnit 10+ usa atributos; los data providers deben ser métodos estáticos.",
        },
        {
          type: "list",
          items: [
            "Estructura cada test en **Arrange, Act, Assert**: preparar, ejecutar, comprobar.",
            "Usa `assertSame` (compara con `===`) en lugar de `assertEquals`, que compara con `==` y puede ocultar diferencias de tipo.",
            "Nombra los tests describiendo el comportamiento, no el método: `rechaza_importes_negativos` dice más que `testConstructor`.",
            "Ejecuta con `vendor/bin/phpunit`, filtra con `--filter suma` y configura suites en `phpunit.xml`.",
          ],
        },
        { type: "h2", text: "Dobles de prueba" },
        {
          type: "p",
          text: "Cuando la clase bajo prueba depende de algo lento o externo (una API de pagos, el correo), sustitúyelo por un doble. PHPUnit distingue entre **stubs** (`createStub`), que devuelven respuestas predefinidas, y **mocks** (`createMock`), que además verifican cómo se les llamó. Para dependencias propias, una clase falsa escrita a mano que implemente la interfaz suele ser más clara que un mock con muchas expectativas.",
        },
        {
          type: "code",
          lang: "php",
          code: String.raw`<?php
public function test_envia_notificacion_al_confirmar_pedido(): void
{
    $notificador = $this->createMock(Notificador::class);
    $notificador->expects($this->once())
        ->method('enviar')
        ->with('ana@example.com', $this->stringContains('confirmado'));

    $servicio = new ConfirmarPedido($notificador);
    $servicio->ejecutar(pedidoId: 42, email: 'ana@example.com');
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Abusar de los mocks acopla los tests a la implementación: cada refactor rompe tests aunque el comportamiento no cambie. Mockea las fronteras del sistema (red, correo, reloj), no cada colaborador interno.",
        },
        { type: "h2", text: "Tests de integración y cobertura" },
        {
          type: "p",
          text: "Los tests unitarios no detectan que tu SQL está mal escrito. Para repositorios y consultas, escribe tests de integración contra una base de datos real (SQLite en memoria para casos simples, o el mismo motor de producción en un contenedor de CI) envolviendo cada test en una transacción que se deshace al final. La cobertura se mide con `XDEBUG_MODE=coverage vendor/bin/phpunit --coverage-html coverage` o con PCOV, que es más rápido. Úsala para encontrar código sin probar, no como un número que perseguir.",
        },
        { type: "h2", text: "Análisis estático y pipeline" },
        {
          type: "p",
          text: "**PHPStan** y **Psalm** leen tu código sin ejecutarlo y detectan llamadas a métodos inexistentes, tipos incompatibles, `null` no comprobados y ramas imposibles. Empieza en un nivel bajo y súbelo progresivamente; en proyectos heredados, usa un *baseline* para ignorar los errores existentes y bloquear solo los nuevos. Un pipeline de CI típico en PHP ejecuta: `composer validate`, `composer install`, PHP-CS-Fixer en modo `--dry-run`, PHPStan, PHPUnit y `composer audit`. Para refactorizaciones automáticas y actualizaciones de versión, **Rector** reescribe código de forma segura.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ejecuta los tests en la misma versión de PHP que producción, y añade al pipeline la siguiente versión menor para descubrir deprecaciones antes de actualizar.",
        },
        { type: "h2", text: "Del test al despliegue" },
        {
          type: "p",
          text: "Los tests son el primer paso de un despliegue fiable. Después vienen el resto de prácticas de producción: construir un artefacto inmutable (imagen Docker o paquete) con `composer install --no-dev --optimize-autoloader`, inyectar la configuración por variables de entorno, registrar logs estructurados en JSON a la salida estándar o con un logger PSR-3, exponer un endpoint de salud y vigilar métricas de errores y latencia con un APM. Cuando algo falle en producción, convierte el fallo en un test que lo reproduzca antes de corregirlo: así no vuelve a ocurrir.",
        },
      ],
      keyTakeaways: [
        "Escribe tests con atributos de PHPUnit, nombres descriptivos y la estructura Arrange-Act-Assert.",
        "Prefiere `assertSame` a `assertEquals` para comparar con tipo.",
        "Mockea solo las fronteras externas y prueba la persistencia con tests de integración reales.",
        "Combina PHPUnit, PHPStan, PHP-CS-Fixer y `composer audit` en el pipeline de CI.",
      ],
    },
  ],
};

export default track;
