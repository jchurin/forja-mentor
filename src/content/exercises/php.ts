import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "php-suma-promedio-maximo",
    skillId: "php",
    kind: "io",
    language: "php",
    title: "Suma, promedio y máximo",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "Recibes una única línea con enteros separados por uno o más espacios. Imprime tres líneas: `Suma: S`, `Promedio: P` con **dos decimales** y `Max: M`. Si la línea está vacía o solo tiene espacios, imprime únicamente `Sin datos`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3 5 -2 10
Salida:
Suma: 16
Promedio: 4.00
Max: 10`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "`preg_split('/\\s+/', $linea)` separa por cualquier cantidad de espacios, y `printf('%.2f', $x)` formatea con dos decimales.",
      },
    ],
    hints: [
      "Haz `trim` de la línea antes de comprobar si está vacía: `explode(' ', '')` devuelve `['']`, no un array vacío.",
      "`array_sum`, `count` y `max` resuelven casi todo el ejercicio.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

$linea = trim((string) fgets(STDIN));

// TODO: convierte la línea en un array de enteros,
// trata el caso vacío e imprime Suma, Promedio y Max.
`,
    solution: String.raw`<?php
declare(strict_types=1);

$linea = trim((string) fgets(STDIN));
$numeros = $linea === '' ? [] : array_map('intval', preg_split('/\s+/', $linea));

if ($numeros === []) {
    echo "Sin datos\n";
    exit;
}

$suma = array_sum($numeros);
printf("Suma: %d\n", $suma);
printf("Promedio: %.2f\n", $suma / count($numeros));
printf("Max: %d\n", max($numeros));
`,
    tests: [
      { name: "ejemplo", input: "3 5 -2 10\n", expected: "Suma: 16\nPromedio: 4.00\nMax: 10\n" },
      { name: "promedio con decimales", input: "1 2 3 4\n", expected: "Suma: 10\nPromedio: 2.50\nMax: 4\n" },
    ],
    hiddenTests: [
      { name: "línea vacía", input: "\n", expected: "Sin datos\n" },
      { name: "solo espacios", input: "   \n", expected: "Sin datos\n" },
      { name: "negativos", input: "-5 -10 3\n", expected: "Suma: -12\nPromedio: -4.00\nMax: 3\n" },
      { name: "un solo negativo", input: "-7\n", expected: "Suma: -7\nPromedio: -7.00\nMax: -7\n" },
      { name: "grandes y redondeo", input: "1000000000 2000000000 3000000000\n", expected: "Suma: 6000000000\nPromedio: 2000000000.00\nMax: 3000000000\n" },
    ],
  },
  {
    id: "php-frecuencia-de-palabras",
    skillId: "php",
    kind: "io",
    language: "php",
    title: "Las palabras más frecuentes (con Unicode)",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un entero `k` (k ≥ 1). El resto de la entrada es un texto de una o varias líneas. Una **palabra** es una secuencia de letras o dígitos Unicode (`[\\p{L}\\p{N}]+`), sin distinguir mayúsculas de minúsculas: conviértelas a minúsculas con `mb_strtolower`.",
      },
      {
        type: "p",
        text: "Imprime las `k` palabras más frecuentes, una por línea, con el formato `palabra cantidad`. Ordena por cantidad descendente y, en caso de empate, por la palabra en orden de bytes con `strcmp`. Si hay menos de `k` palabras distintas, imprímelas todas. Si no hay ninguna palabra, imprime `(sin palabras)`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
El gato y el perro. ¡EL GATO!
Salida:
el 3
gato 2`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con las palabras numéricas como `2024`: al usarlas como clave de array, PHP las convierte en enteros. Y el operador `<=>` compara strings numéricos como números, así que para desempatar usa `strcmp` con strings.",
      },
    ],
    hints: [
      "`preg_match_all('/[\\p{L}\\p{N}]+/u', $texto, $m)` encuentra todas las palabras; el modificador `u` es imprescindible para UTF-8.",
      "Con `usort` puedes combinar criterios: `($b[1] <=> $a[1]) ?: strcmp($a[0], $b[0])`.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

$k = (int) trim((string) fgets(STDIN));
$texto = (string) stream_get_contents(STDIN);

// TODO: extrae las palabras, cuéntalas y ordena.
$conteo = [];

foreach ($conteo as $palabra => $n) {
    echo $palabra, ' ', $n, "\n";
}
`,
    solution: String.raw`<?php
declare(strict_types=1);

$k = (int) trim((string) fgets(STDIN));
$texto = (string) stream_get_contents(STDIN);

preg_match_all('/[\p{L}\p{N}]+/u', mb_strtolower($texto), $m);

$conteo = [];
foreach ($m[0] as $palabra) {
    $conteo[$palabra] = ($conteo[$palabra] ?? 0) + 1;
}

if ($conteo === []) {
    echo "(sin palabras)\n";
    exit;
}

$pares = [];
foreach ($conteo as $palabra => $n) {
    $pares[] = [(string) $palabra, $n];   // las claves numéricas vuelven como int
}

usort($pares, fn(array $a, array $b): int => ($b[1] <=> $a[1]) ?: strcmp($a[0], $b[0]));

foreach (array_slice($pares, 0, max(0, $k)) as [$palabra, $n]) {
    echo $palabra, ' ', $n, "\n";
}
`,
    tests: [
      { name: "ejemplo", input: "2\nEl gato y el perro. ¡EL GATO!\n", expected: "el 3\ngato 2\n" },
      { name: "k mayor que las palabras", input: "10\nUno, dos; dos. Tres tres tres\n", expected: "tres 3\ndos 2\nuno 1\n" },
    ],
    hiddenTests: [
      { name: "acentos y eñes", input: "2\nCañón cañón ÑANDÚ ñandú café\n", expected: "cañón 2\nñandú 2\n" },
      { name: "desempate alfabético", input: "4\nb a c b a\n", expected: "a 2\nb 2\nc 1\n" },
      { name: "palabras numéricas", input: "3\n10 9 9 100 10\n", expected: "10 2\n9 2\n100 1\n" },
      { name: "sin palabras", input: "2\n--- ¡¿?! ...\n", expected: "(sin palabras)\n" },
      { name: "varias líneas", input: "2\nlínea uno\nlínea dos\n\nuno\n", expected: "línea 2\nuno 2\n" },
    ],
  },
  {
    id: "php-maquina-de-estados-con-enum",
    skillId: "php",
    kind: "io",
    language: "php",
    title: "Máquina de estados de un pedido con enums",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Modela el ciclo de vida de un pedido con un **enum respaldado**. Los estados son `pendiente`, `pagado`, `enviado`, `entregado` y `cancelado`. El pedido empieza en `pendiente` y las transiciones permitidas son:",
      },
      {
        type: "list",
        items: [
          "`pendiente` → `pagado` o `cancelado`",
          "`pagado` → `enviado` o `cancelado`",
          "`enviado` → `entregado`",
          "`entregado` y `cancelado` son estados finales.",
        ],
      },
      {
        type: "p",
        text: "Cada línea de la entrada es el estado al que se intenta pasar (quita espacios alrededor e ignora líneas vacías; los nombres distinguen mayúsculas). Por cada línea imprime `actual -> nuevo` si la transición es válida, `ERROR estado desconocido: X` si el nombre no existe, o `ERROR no se puede pasar de A a B` si no está permitida (el estado no cambia en los errores). Al final imprime `FINAL: estado`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
pagado
enviado
pagado
volando
Salida:
pendiente -> pagado
pagado -> enviado
ERROR no se puede pasar de enviado a pagado
ERROR estado desconocido: volando
FINAL: enviado`,
      },
      {
        type: "callout",
        tone: "info",
        text: "`Estado::tryFrom($texto)` devuelve el caso o `null`, y un `match` sobre `$this` dentro del enum mantiene todas las reglas en un único lugar.",
      },
    ],
    hints: [
      "Añade al enum un método `puedePasarA(self $otro): bool` que use `match ($this)`.",
      "Usa `$estado->value` para imprimir el nombre del estado.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

enum Estado: string
{
    case Pendiente = 'pendiente';
    // TODO: completa los casos y las reglas de transición
}

$estado = Estado::Pendiente;

while (($linea = fgets(STDIN)) !== false) {
    $evento = trim($linea);
    // TODO: valida y aplica la transición
}

echo "FINAL: {$estado->value}\n";
`,
    solution: String.raw`<?php
declare(strict_types=1);

enum Estado: string
{
    case Pendiente = 'pendiente';
    case Pagado    = 'pagado';
    case Enviado   = 'enviado';
    case Entregado = 'entregado';
    case Cancelado = 'cancelado';

    /** @return list<self> */
    public function siguientes(): array
    {
        return match ($this) {
            self::Pendiente => [self::Pagado, self::Cancelado],
            self::Pagado    => [self::Enviado, self::Cancelado],
            self::Enviado   => [self::Entregado],
            self::Entregado, self::Cancelado => [],
        };
    }

    public function puedePasarA(self $otro): bool
    {
        return in_array($otro, $this->siguientes(), true);
    }
}

$estado = Estado::Pendiente;

while (($linea = fgets(STDIN)) !== false) {
    $evento = trim($linea);
    if ($evento === '') {
        continue;
    }
    $nuevo = Estado::tryFrom($evento);
    if ($nuevo === null) {
        echo "ERROR estado desconocido: $evento\n";
    } elseif (!$estado->puedePasarA($nuevo)) {
        echo "ERROR no se puede pasar de {$estado->value} a {$nuevo->value}\n";
    } else {
        echo "{$estado->value} -> {$nuevo->value}\n";
        $estado = $nuevo;
    }
}

echo "FINAL: {$estado->value}\n";
`,
    tests: [
      {
        name: "ejemplo",
        input: "pagado\nenviado\npagado\nvolando\n",
        expected: "pendiente -> pagado\npagado -> enviado\nERROR no se puede pasar de enviado a pagado\nERROR estado desconocido: volando\nFINAL: enviado\n",
      },
      { name: "cancelación directa", input: "cancelado\n", expected: "pendiente -> cancelado\nFINAL: cancelado\n" },
    ],
    hiddenTests: [
      { name: "sin eventos", input: "", expected: "FINAL: pendiente\n" },
      {
        name: "espacios, mayúsculas y saltos",
        input: "\n  pagado  \nPAGADO\nentregado\nenviado\nentregado\n",
        expected: "pendiente -> pagado\nERROR estado desconocido: PAGADO\nERROR no se puede pasar de pagado a entregado\npagado -> enviado\nenviado -> entregado\nFINAL: entregado\n",
      },
      {
        name: "estado final cancelado",
        input: "pagado\ncancelado\npagado\nenviado\n",
        expected: "pendiente -> pagado\npagado -> cancelado\nERROR no se puede pasar de cancelado a pagado\nERROR no se puede pasar de cancelado a enviado\nFINAL: cancelado\n",
      },
      {
        name: "entregado es final",
        input: "pagado\nenviado\nentregado\ncancelado\n",
        expected: "pendiente -> pagado\npagado -> enviado\nenviado -> entregado\nERROR no se puede pasar de entregado a cancelado\nFINAL: entregado\n",
      },
    ],
  },
  {
    id: "php-agrupar-ventas-csv",
    skillId: "php",
    kind: "io",
    language: "php",
    title: "Agrupar ventas de un CSV por categoría",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Recibes un CSV simple (sin comillas). La primera línea es la cabecera `categoria,producto,cantidad,precio` y debes ignorarla. Cada línea siguiente es una venta. Calcula el total por categoría como la suma de `cantidad × precio`.",
      },
      {
        type: "list",
        items: [
          "Quita espacios alrededor de cada campo e ignora las líneas vacías.",
          "Una línea es **inválida** si no tiene exactamente 4 campos, si la categoría está vacía, si `cantidad` no es un entero (puede ser negativo, por devoluciones) o si `precio` no es numérico o es negativo.",
          "Para evitar errores de coma flotante, redondea cada precio a céntimos antes de multiplicar y trabaja con enteros.",
          "Imprime `categoria: total` con **dos decimales** y punto decimal, ordenado por total descendente y, en empate, por categoría con `strcmp`. Al final imprime `Lineas invalidas: N`.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
categoria,producto,cantidad,precio
libros,Dune,2,19.99
musica,Vinilo,1,30
libros,Quijote,1,10.01
roto
musica,CD,x,5
Salida:
libros: 49.99
musica: 30.00
Lineas invalidas: 2`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "`number_format($centimos / 100, 2, '.', '')` da siempre dos decimales sin separador de miles. Recuerda que una categoría como `2024` se convierte en clave entera.",
      },
    ],
    hints: [
      "`preg_match('/^-?\\d+$/', $cantidad)` valida enteros; `is_numeric` valida el precio.",
      "Calcula los céntimos con `(int) round((float) $precio * 100) * (int) $cantidad`.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

fgets(STDIN); // cabecera
$totales = [];
$invalidas = 0;

while (($linea = fgets(STDIN)) !== false) {
    $campos = explode(',', trim($linea));
    // TODO: valida la línea y acumula el total de su categoría
}

// TODO: ordena e imprime
echo "Lineas invalidas: $invalidas\n";
`,
    solution: String.raw`<?php
declare(strict_types=1);

fgets(STDIN); // cabecera
$totales = [];
$invalidas = 0;

while (($linea = fgets(STDIN)) !== false) {
    $linea = trim($linea);
    if ($linea === '') {
        continue;
    }
    $campos = array_map('trim', explode(',', $linea));
    if (count($campos) !== 4) {
        $invalidas++;
        continue;
    }
    [$categoria, , $cantidad, $precio] = $campos;
    if ($categoria === '' || !preg_match('/^-?\d+$/', $cantidad) || !is_numeric($precio) || (float) $precio < 0) {
        $invalidas++;
        continue;
    }
    $centimos = (int) round((float) $precio * 100) * (int) $cantidad;
    $totales[$categoria] = ($totales[$categoria] ?? 0) + $centimos;
}

$filas = [];
foreach ($totales as $cat => $c) {
    $filas[] = [(string) $cat, $c];
}
usort($filas, fn(array $a, array $b): int => ($b[1] <=> $a[1]) ?: strcmp($a[0], $b[0]));

foreach ($filas as [$cat, $c]) {
    echo $cat, ': ', number_format($c / 100, 2, '.', ''), "\n";
}
echo "Lineas invalidas: $invalidas\n";
`,
    tests: [
      {
        name: "ejemplo",
        input: "categoria,producto,cantidad,precio\nlibros,Dune,2,19.99\nmusica,Vinilo,1,30\nlibros,Quijote,1,10.01\nroto\nmusica,CD,x,5\n",
        expected: "libros: 49.99\nmusica: 30.00\nLineas invalidas: 2\n",
      },
      {
        name: "orden por total",
        input: "categoria,producto,cantidad,precio\na,x,1,1.10\nb,y,1,2.20\n",
        expected: "b: 2.20\na: 1.10\nLineas invalidas: 0\n",
      },
    ],
    hiddenTests: [
      { name: "solo cabecera", input: "categoria,producto,cantidad,precio\n", expected: "Lineas invalidas: 0\n" },
      {
        name: "devoluciones que anulan",
        input: "categoria,producto,cantidad,precio\nlibros,A,3,0.10\nlibros,B,-1,0.30\nzapatos,C,1,0\n",
        expected: "libros: 0.00\nzapatos: 0.00\nLineas invalidas: 0\n",
      },
      {
        name: "todas las validaciones",
        input: "categoria,producto,cantidad,precio\nb,x,1,5\na,y,2,2.5\nc,z,1,-3\n,w,1,1\nd,v,1.5,2\ne,u,1,abc\n",
        expected: "a: 5.00\nb: 5.00\nLineas invalidas: 4\n",
      },
      {
        name: "categorías numéricas, espacios y unicode",
        input: "categoria,producto,cantidad,precio\n 2024 ,x,1,3\n100,y,1,3\nñu,z,10,0.333\n",
        expected: "ñu: 3.30\n100: 3.00\n2024: 3.00\nLineas invalidas: 0\n",
      },
    ],
  },
  {
    id: "php-almacen-con-transacciones",
    skillId: "php",
    kind: "io",
    language: "php",
    title: "Almacén clave-valor con transacciones anidadas",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Implementa un pequeño almacén clave-valor en memoria que soporte **transacciones anidadas**, como las de una base de datos. Cada línea es un comando (el nombre del comando no distingue mayúsculas; claves y valores sí, y no contienen espacios):",
      },
      {
        type: "list",
        items: [
          "`SET k v`: asigna el valor `v` a la clave `k`.",
          "`GET k`: imprime el valor o `NULL` si no existe.",
          "`DELETE k`: elimina la clave (no hace nada si no existe).",
          "`COUNT v`: imprime cuántas claves tienen exactamente el valor `v`.",
          "`BEGIN`: abre una transacción (pueden anidarse).",
          "`ROLLBACK`: deshace los cambios de la transacción más interna y la cierra. Si no hay ninguna abierta, imprime `NO TRANSACTION`.",
          "`COMMIT`: confirma y cierra **todas** las transacciones abiertas. Si no hay ninguna, imprime `NO TRANSACTION`.",
          "Cualquier otro comando imprime `ERROR comando desconocido: X`, con X tal como llegó. Ignora las líneas vacías.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
SET a 10
BEGIN
SET a 20
GET a
BEGIN
DELETE a
GET a
ROLLBACK
GET a
ROLLBACK
GET a
ROLLBACK
COUNT 10
Salida:
20
NULL
20
10
NO TRANSACTION
1`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Gracias al copy-on-write de PHP, guardar una copia del array al hacer `BEGIN` es barato hasta que se modifica. Una alternativa más eficiente en memoria es guardar un registro de deshacer con el valor previo de cada clave tocada.",
      },
    ],
    hints: [
      "Mantén una pila (`array`) de instantáneas: `BEGIN` apila el estado actual y `ROLLBACK` lo restaura con `array_pop`.",
      "`COMMIT` simplemente vacía la pila: los cambios ya están aplicados en el estado actual.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

$datos = [];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if ($partes === []) {
        continue;
    }
    switch (strtoupper($partes[0])) {
        case 'SET':
            $datos[$partes[1]] = $partes[2];
            break;
        case 'GET':
            echo $datos[$partes[1]] ?? 'NULL', "\n";
            break;
        // TODO: DELETE, COUNT, BEGIN, ROLLBACK, COMMIT y comandos desconocidos
    }
}
`,
    solution: String.raw`<?php
declare(strict_types=1);

final class Almacen
{
    /** @var array<string, string> */
    private array $datos = [];
    /** @var list<array<string, string>> */
    private array $pila = [];

    public function set(string $k, string $v): void { $this->datos[$k] = $v; }
    public function get(string $k): string { return $this->datos[$k] ?? 'NULL'; }
    public function delete(string $k): void { unset($this->datos[$k]); }

    public function count(string $v): int
    {
        return count(array_filter($this->datos, fn(string $x): bool => $x === $v));
    }

    public function begin(): void { $this->pila[] = $this->datos; } // copy-on-write

    public function rollback(): bool
    {
        if ($this->pila === []) {
            return false;
        }
        $this->datos = array_pop($this->pila);
        return true;
    }

    public function commit(): bool
    {
        if ($this->pila === []) {
            return false;
        }
        $this->pila = [];
        return true;
    }
}

$db = new Almacen();

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if ($partes === []) {
        continue;
    }
    $cmd = strtoupper($partes[0]);
    switch ($cmd) {
        case 'SET':    $db->set($partes[1], $partes[2]); break;
        case 'GET':    echo $db->get($partes[1]), "\n"; break;
        case 'DELETE': $db->delete($partes[1]); break;
        case 'COUNT':  echo $db->count($partes[1]), "\n"; break;
        case 'BEGIN':  $db->begin(); break;
        case 'ROLLBACK':
            if (!$db->rollback()) echo "NO TRANSACTION\n";
            break;
        case 'COMMIT':
            if (!$db->commit()) echo "NO TRANSACTION\n";
            break;
        default:
            echo "ERROR comando desconocido: {$partes[0]}\n";
    }
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "SET a 10\nBEGIN\nSET a 20\nGET a\nBEGIN\nDELETE a\nGET a\nROLLBACK\nGET a\nROLLBACK\nGET a\nROLLBACK\nCOUNT 10\n",
        expected: "20\nNULL\n20\n10\nNO TRANSACTION\n1\n",
      },
      { name: "sin transacciones", input: "SET x 5\nGET x\nGET y\nCOUNT 5\n", expected: "5\nNULL\n1\n" },
      {
        name: "commit cierra todo",
        input: "BEGIN\nSET a 1\nBEGIN\nSET b 1\nCOUNT 1\nCOMMIT\nROLLBACK\nGET a\nGET b\n",
        expected: "2\nNO TRANSACTION\n1\n1\n",
      },
    ],
    hiddenTests: [
      { name: "rollback y commit sin transacción", input: "ROLLBACK\nCOMMIT\nGET nada\n", expected: "NO TRANSACTION\nNO TRANSACTION\nNULL\n" },
      {
        name: "rollback restaura borrados",
        input: "SET a 1\nSET b 1\nBEGIN\nDELETE a\nSET c 1\nCOUNT 1\nROLLBACK\nCOUNT 1\nGET c\n",
        expected: "2\n2\nNULL\n",
      },
      {
        name: "anidación profunda",
        input: "BEGIN\nBEGIN\nBEGIN\nSET k v\nROLLBACK\nGET k\nSET k w\nROLLBACK\nGET k\nROLLBACK\nROLLBACK\n",
        expected: "NULL\nNULL\nNO TRANSACTION\n",
      },
      {
        name: "minúsculas, unicode y desconocidos",
        input: "set ñ café\nget ñ\nBEGIN\nset ñ té\nGET ñ\nCOMMIT\nGET ñ\nFOO bar\n",
        expected: "café\nté\nté\nERROR comando desconocido: FOO\n",
      },
      {
        name: "count tras sobrescribir y borrar",
        input: "SET a 1\nSET a 2\nCOUNT 1\nCOUNT 2\nDELETE a\nDELETE a\nGET a\nCOUNT 2\n",
        expected: "0\n1\nNULL\n0\n",
      },
    ],
  },
];

export default exercises;
