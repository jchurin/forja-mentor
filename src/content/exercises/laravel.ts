import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "laravel-pipeline-de-colecciones",
    skillId: "laravel",
    kind: "io",
    language: "php",
    title: "Un pipeline de colecciones al estilo Laravel",
    difficulty: 1,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Las colecciones de Laravel (`collect($usuarios)->filter(...)->groupBy('ciudad')->map(...)`) encadenan transformaciones de forma declarativa. Aquí vas a reproducir ese pipeline en PHP puro.",
      },
      {
        type: "p",
        text: "Cada línea de la entrada es un usuario con el formato `nombre,edad,ciudad` (quita espacios alrededor de cada campo e ignora líneas vacías). Quédate con los **mayores de edad** (edad ≥ 18), agrúpalos por ciudad y, para cada ciudad, imprime `ciudad: n=N promedio=P`, donde `P` es la edad media con **un decimal**. Ordena las ciudades con `strcmp` (orden de bytes; distingue mayúsculas). Si no hay ningún adulto, imprime `Sin adultos`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
Ana,30,Lima
Beto,17,Lima
Caro,25,Bogotá
Dani,41,Lima
Salida:
Bogotá: n=1 promedio=25.0
Lima: n=2 promedio=35.5`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Puedes escribir una mini clase `Coleccion` con `filter`, `groupBy`, `sortKeys` y `map` que devuelvan una colección nueva: así funciona `Illuminate\\Support\\Collection`, que es inmutable en la mayoría de sus métodos.",
      },
    ],
    hints: [
      "`uksort($grupos, fn($a, $b) => strcmp((string) $a, (string) $b))` ordena por clave; el cast es necesario porque una ciudad como `100` se convierte en clave entera.",
      "`sprintf('%.1f', $promedio)` da un decimal.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

$usuarios = [];
while (($linea = fgets(STDIN)) !== false) {
    $linea = trim($linea);
    if ($linea === '') {
        continue;
    }
    [$nombre, $edad, $ciudad] = array_map('trim', explode(',', $linea));
    $usuarios[] = ['nombre' => $nombre, 'edad' => (int) $edad, 'ciudad' => $ciudad];
}

// TODO: filter -> groupBy -> sortKeys -> map e imprime el resumen
`,
    solution: String.raw`<?php
declare(strict_types=1);

/** Mini colección inspirada en Illuminate\Support\Collection */
final class Coleccion
{
    public function __construct(private array $items = []) {}

    public function filter(callable $fn): self { return new self(array_filter($this->items, $fn)); }
    public function map(callable $fn): self { return new self(array_map($fn, $this->items)); }

    public function groupBy(string $clave): self
    {
        $grupos = [];
        foreach ($this->items as $item) {
            $grupos[$item[$clave]][] = $item;
        }
        return new self(array_map(fn(array $g) => new self($g), $grupos));
    }

    public function sortKeys(): self
    {
        $items = $this->items;
        uksort($items, fn($a, $b) => strcmp((string) $a, (string) $b));
        return new self($items);
    }

    public function count(): int { return count($this->items); }
    public function avg(string $clave): float { return array_sum(array_column($this->items, $clave)) / count($this->items); }
    public function all(): array { return $this->items; }
}

$filas = [];
while (($linea = fgets(STDIN)) !== false) {
    $linea = trim($linea);
    if ($linea === '') {
        continue;
    }
    [$nombre, $edad, $ciudad] = array_map('trim', explode(',', $linea));
    $filas[] = ['nombre' => $nombre, 'edad' => (int) $edad, 'ciudad' => $ciudad];
}

$resumen = (new Coleccion($filas))
    ->filter(fn(array $u) => $u['edad'] >= 18)
    ->groupBy('ciudad')
    ->sortKeys()
    ->map(fn(Coleccion $g) => sprintf('n=%d promedio=%.1f', $g->count(), $g->avg('edad')));

if ($resumen->count() === 0) {
    echo "Sin adultos\n";
}
foreach ($resumen->all() as $ciudad => $texto) {
    echo $ciudad, ': ', $texto, "\n";
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "Ana,30,Lima\nBeto,17,Lima\nCaro,25,Bogotá\nDani,41,Lima\n",
        expected: "Bogotá: n=1 promedio=25.0\nLima: n=2 promedio=35.5\n",
      },
      { name: "solo menores", input: "Eva,10,Quito\n", expected: "Sin adultos\n" },
    ],
    hiddenTests: [
      { name: "entrada vacía", input: "", expected: "Sin adultos\n" },
      { name: "ciudades numéricas", input: "A,18,2024\nB,20,100\nC,19,100\n", expected: "100: n=2 promedio=19.5\n2024: n=1 promedio=18.0\n" },
      {
        name: "espacios y acentos",
        input: " Zoe , 33 , Ávila \nYago,18,Zamora\nXio,40,Ávila\nWil,17,Zamora\n",
        expected: "Zamora: n=1 promedio=18.0\nÁvila: n=2 promedio=36.5\n",
      },
      { name: "mayúsculas distintas", input: "a,20,Madrid\nb,21,madrid\nc,22,Madrid\n", expected: "Madrid: n=2 promedio=21.0\nmadrid: n=1 promedio=21.0\n" },
    ],
  },
  {
    id: "laravel-reglas-de-validacion",
    skillId: "laravel",
    kind: "io",
    language: "php",
    title: "Un validador con reglas al estilo Laravel",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Implementa un validador que entienda reglas como las de Laravel (`required|min:3|email`). La primera línea trae `R`, el número de campos con reglas. Las `R` líneas siguientes tienen el formato `campo: regla1|regla2|...`. El resto de líneas son los datos enviados, con el formato `campo=valor` (divide en el **primer** `=`).",
      },
      {
        type: "list",
        items: [
          "Como hacen los middleware `TrimStrings` y `ConvertEmptyStringsToNull`, recorta los valores y trata un valor vacío como ausente.",
          "Si un campo está ausente: si tiene `required` imprime `El campo X es obligatorio.`; si no, no se valida nada más de ese campo.",
          "`numeric` (usa `is_numeric`): `El campo X debe ser un número.` · `integer` (`/^-?\\d+$/`): `El campo X debe ser un entero.`",
          "`email` (usa `filter_var` con `FILTER_VALIDATE_EMAIL`): `El campo X debe ser un correo válido.` · `in:a,b,c`: `El campo X no es válido.`",
          "`min:n` y `max:n`: si el campo tiene la regla `numeric` o `integer` **y** el valor es numérico, comparan el valor (`El campo X debe ser al menos n.` / `El campo X no debe ser mayor que n.`); si no, comparan la longitud con `mb_strlen` (`El campo X debe tener al menos n caracteres.` / `El campo X no debe tener más de n caracteres.`).",
          "Recorre los campos en el orden de las reglas y, dentro de cada campo, las reglas en orden, acumulando **todos** los errores (sin `bail`). Imprime un error por línea.",
          "Si no hay errores, imprime `OK` y luego los datos validados como `campo=valor`, en el orden de las reglas, solo para campos presentes. Los campos sin reglas se descartan, igual que hace `$request->validated()`.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
nombre: required|min:3
email: required|email
edad: integer|min:18
nombre=Al
email=no-es-correo
edad=16
Salida:
El campo nombre debe tener al menos 3 caracteres.
El campo email debe ser un correo válido.
El campo edad debe ser al menos 18.`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Este es exactamente el motivo por el que en Laravel `min:18` sin `integer` sobre el valor `16` valida la **longitud** del texto: las reglas de tamaño dependen de las demás reglas del campo.",
      },
    ],
    hints: [
      "`explode(':', $regla, 2)` separa el nombre de la regla de su parámetro; `array_pad` evita avisos cuando no hay parámetro.",
      "Una expresión `match` por nombre de regla que devuelva el mensaje de error o `null` mantiene el código ordenado.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

$r = (int) trim((string) fgets(STDIN));
$reglas = [];
for ($i = 0; $i < $r; $i++) {
    [$campo, $lista] = array_map('trim', explode(':', (string) fgets(STDIN), 2));
    $reglas[$campo] = explode('|', $lista);
}

$datos = [];
while (($linea = fgets(STDIN)) !== false) {
    // TODO: lee campo=valor
}

// TODO: valida cada campo e imprime los errores, o OK y los datos validados
echo "OK\n";
`,
    solution: String.raw`<?php
declare(strict_types=1);

$r = (int) trim((string) fgets(STDIN));
$reglas = [];
for ($i = 0; $i < $r; $i++) {
    [$campo, $lista] = array_map('trim', explode(':', (string) fgets(STDIN), 2));
    $reglas[$campo] = array_values(array_filter(array_map('trim', explode('|', $lista)), fn($x) => $x !== ''));
}

$datos = [];
while (($linea = fgets(STDIN)) !== false) {
    $linea = trim($linea);
    if ($linea === '' || !str_contains($linea, '=')) {
        continue;
    }
    [$campo, $valor] = explode('=', $linea, 2);
    $valor = trim($valor);                       // TrimStrings
    $datos[trim($campo)] = $valor === '' ? null : $valor; // ConvertEmptyStringsToNull
}

function esNumerico(array $reglas, string $valor): bool
{
    return (in_array('numeric', $reglas, true) || in_array('integer', $reglas, true)) && is_numeric($valor);
}

function validar(string $campo, ?string $valor, array $reglas): array
{
    $errores = [];
    if ($valor === null) {
        return in_array('required', $reglas, true) ? ["El campo $campo es obligatorio."] : [];
    }
    foreach ($reglas as $regla) {
        [$nombre, $param] = array_pad(explode(':', $regla, 2), 2, null);
        $error = match ($nombre) {
            'required' => null,
            'numeric'  => is_numeric($valor) ? null : "El campo $campo debe ser un número.",
            'integer'  => preg_match('/^-?\d+$/', $valor) ? null : "El campo $campo debe ser un entero.",
            'email'    => filter_var($valor, FILTER_VALIDATE_EMAIL) !== false ? null : "El campo $campo debe ser un correo válido.",
            'in'       => in_array($valor, explode(',', (string) $param), true) ? null : "El campo $campo no es válido.",
            'min'      => esNumerico($reglas, $valor)
                ? ((float) $valor >= (float) $param ? null : "El campo $campo debe ser al menos $param.")
                : (mb_strlen($valor) >= (int) $param ? null : "El campo $campo debe tener al menos $param caracteres."),
            'max'      => esNumerico($reglas, $valor)
                ? ((float) $valor <= (float) $param ? null : "El campo $campo no debe ser mayor que $param.")
                : (mb_strlen($valor) <= (int) $param ? null : "El campo $campo no debe tener más de $param caracteres."),
            default    => "Regla desconocida: $nombre",
        };
        if ($error !== null) {
            $errores[] = $error;
        }
    }
    return $errores;
}

$errores = [];
foreach ($reglas as $campo => $lista) {
    array_push($errores, ...validar((string) $campo, $datos[$campo] ?? null, $lista));
}

if ($errores !== []) {
    echo implode("\n", $errores), "\n";
    exit;
}

echo "OK\n";
foreach ($reglas as $campo => $_) {
    if (array_key_exists($campo, $datos) && $datos[$campo] !== null) {
        echo $campo, '=', $datos[$campo], "\n";
    }
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "3\nnombre: required|min:3\nemail: required|email\nedad: integer|min:18\nnombre=Al\nemail=no-es-correo\nedad=16\n",
        expected: "El campo nombre debe tener al menos 3 caracteres.\nEl campo email debe ser un correo válido.\nEl campo edad debe ser al menos 18.\n",
      },
      {
        name: "datos válidos",
        input: "2\nnombre: required|min:3|max:10\nrol: in:admin,editor\nnombre=  Lucía  \nrol=editor\nextra=ignorado\n",
        expected: "OK\nnombre=Lucía\nrol=editor\n",
      },
    ],
    hiddenTests: [
      { name: "vacío cuenta como ausente", input: "2\nnombre: required\nbio: max:5\nnombre=\n", expected: "El campo nombre es obligatorio.\n" },
      {
        name: "tamaño numérico frente a longitud",
        input: "2\nprecio: numeric|min:0.5|max:100\ncodigo: min:3\nprecio=0.25\ncodigo=12\n",
        expected: "El campo precio debe ser al menos 0.5.\nEl campo codigo debe tener al menos 3 caracteres.\n",
      },
      { name: "opcional ausente y unicode", input: "2\nnombre: required|min:4\nemail: email\nnombre=Ñañá\nemail=\n", expected: "OK\nnombre=Ñañá\n" },
      { name: "valor con signos igual", input: "1\ncomentario: required|max:5\ncomentario=a=b=cd\n", expected: "El campo comentario no debe tener más de 5 caracteres.\n" },
      {
        name: "varios errores por campo",
        input: "2\ncantidad: required|integer|min:10\nnota: max:3\ncantidad=9.5\nnota=hola\n",
        expected: "El campo cantidad debe ser un entero.\nEl campo cantidad debe ser al menos 10.\nEl campo nota no debe tener más de 3 caracteres.\n",
      },
    ],
  },
  {
    id: "laravel-eager-loading-n-mas-1",
    skillId: "laravel",
    kind: "io",
    language: "php",
    title: "Contar consultas: lazy loading frente a eager loading",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Simula cómo carga Eloquent la relación `autor` (`belongsTo`) de una lista de publicaciones y cuenta las consultas SQL, para ver el problema N+1 con tus propios ojos.",
      },
      {
        type: "p",
        text: "La entrada tiene una sección que empieza con la línea `posts` (líneas `id autor_id titulo`; `autor_id` puede ser `-`, que significa `null`; el título puede tener espacios), otra que empieza con `autores` (líneas `id nombre`; el nombre puede tener espacios) y una línea `modo lazy` o `modo eager`. Las secciones pueden venir en cualquier orden.",
      },
      {
        type: "list",
        items: [
          "Siempre hay 1 consulta para obtener las publicaciones.",
          "**lazy**: cada acceso a `$post->autor` de una publicación con `autor_id` no nulo ejecuta 1 consulta (aunque el autor se repita). Con `autor_id` nulo no se consulta nada, igual que en Eloquent.",
          "**eager** (`with('autor')`): se ejecuta 1 sola consulta `WHERE id IN (...)` con los `autor_id` no nulos **únicos** en orden de primera aparición; si no hay ninguno, no se ejecuta.",
          "Imprime por cada publicación, en orden, `titulo - nombre` (o `titulo - (sin autor)` si es nulo o el autor no existe). Después `Consultas: N` y, solo en modo eager si hubo consulta de autores, `IN: id1,id2,...`.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
posts
1 3 Hola mundo
2 1 Enums en PHP
3 3 Colas con Redis
4 - Borrador
autores
1 Ana Pérez
3 Luis
modo eager
Salida:
Hola mundo - Luis
Enums en PHP - Ana Pérez
Colas con Redis - Luis
Borrador - (sin autor)
Consultas: 2
IN: 3,1`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con 4 publicaciones el modo lazy hace 4 consultas; con 500 haría 500. Por eso Laravel ofrece `Model::preventLazyLoading()` para convertir estos accesos en errores durante el desarrollo.",
      },
    ],
    hints: [
      "`preg_split('/\\s+/', $linea, 3)` separa id, autor y un título con espacios.",
      "Para los ids únicos en orden de aparición, comprueba con `in_array(..., true)` antes de añadir o usa las claves de un array.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

$seccion = null;
$posts = [];
$autores = [];
$modo = 'lazy';

while (($linea = fgets(STDIN)) !== false) {
    $linea = trim($linea);
    // TODO: detecta secciones y lee posts, autores y el modo
}

$consultas = 1;
// TODO: simula la carga de la relación según el modo

echo "Consultas: $consultas\n";
`,
    solution: String.raw`<?php
declare(strict_types=1);

$seccion = null;
$posts = [];
$autores = [];
$modo = 'lazy';

while (($linea = fgets(STDIN)) !== false) {
    $linea = trim($linea);
    if ($linea === '') {
        continue;
    }
    if ($linea === 'posts' || $linea === 'autores') {
        $seccion = $linea;
        continue;
    }
    if (str_starts_with($linea, 'modo ')) {
        $modo = trim(substr($linea, 5));
        continue;
    }
    if ($seccion === 'posts') {
        [$id, $autorId, $titulo] = preg_split('/\s+/', $linea, 3);
        $posts[] = ['id' => (int) $id, 'autor_id' => $autorId === '-' ? null : (int) $autorId, 'titulo' => $titulo];
    } elseif ($seccion === 'autores') {
        [$id, $nombre] = preg_split('/\s+/', $linea, 2);
        $autores[(int) $id] = $nombre;
    }
}

$consultas = 1;                 // SELECT * FROM posts
$cargados = [];                 // relación ya cargada (eager)
$ids = [];

if ($modo === 'eager') {
    foreach ($posts as $p) {
        if ($p['autor_id'] !== null && !in_array($p['autor_id'], $ids, true)) {
            $ids[] = $p['autor_id'];
        }
    }
    if ($ids !== []) {
        $consultas++;           // SELECT * FROM autores WHERE id IN (...)
        foreach ($ids as $id) {
            $cargados[$id] = $autores[$id] ?? null;
        }
    }
}

foreach ($posts as $p) {
    $nombre = null;
    if ($p['autor_id'] !== null) {
        if ($modo === 'eager') {
            $nombre = $cargados[$p['autor_id']];
        } else {
            $consultas++;       // lazy: una consulta por cada acceso a $post->autor
            $nombre = $autores[$p['autor_id']] ?? null;
        }
    }
    echo $p['titulo'], ' - ', $nombre ?? '(sin autor)', "\n";
}

echo "Consultas: $consultas\n";
if ($modo === 'eager' && $ids !== []) {
    echo 'IN: ', implode(',', $ids), "\n";
}
`,
    tests: [
      {
        name: "ejemplo eager",
        input: "posts\n1 3 Hola mundo\n2 1 Enums en PHP\n3 3 Colas con Redis\n4 - Borrador\nautores\n1 Ana Pérez\n3 Luis\nmodo eager\n",
        expected: "Hola mundo - Luis\nEnums en PHP - Ana Pérez\nColas con Redis - Luis\nBorrador - (sin autor)\nConsultas: 2\nIN: 3,1\n",
      },
      {
        name: "mismo caso en lazy",
        input: "posts\n1 3 Hola mundo\n2 1 Enums en PHP\n3 3 Colas con Redis\n4 - Borrador\nautores\n1 Ana Pérez\n3 Luis\nmodo lazy\n",
        expected: "Hola mundo - Luis\nEnums en PHP - Ana Pérez\nColas con Redis - Luis\nBorrador - (sin autor)\nConsultas: 4\n",
      },
    ],
    hiddenTests: [
      { name: "sin publicaciones", input: "posts\nautores\n1 Ana\nmodo eager\n", expected: "Consultas: 1\n" },
      { name: "todas sin autor en eager", input: "posts\n1 - A\n2 - B\nautores\nmodo eager\n", expected: "A - (sin autor)\nB - (sin autor)\nConsultas: 1\n" },
      {
        name: "autor inexistente y unicode",
        input: "posts\n1 9 Huérfano\n2 2 Ok\n3 2 Ok 2\nautores\n2 Zoë\nmodo eager\n",
        expected: "Huérfano - (sin autor)\nOk - Zoë\nOk 2 - Zoë\nConsultas: 2\nIN: 9,2\n",
      },
      {
        name: "autor repetido en lazy y secciones invertidas",
        input: "autores\n5 Eva\nposts\n10 5 Primero\n11 5 Segundo\n12 5 Tercero\nmodo lazy\n",
        expected: "Primero - Eva\nSegundo - Eva\nTercero - Eva\nConsultas: 4\n",
      },
    ],
  },
  {
    id: "laravel-coincidencia-de-rutas",
    skillId: "laravel",
    kind: "io",
    language: "php",
    title: "Un router con parámetros, opcionales y 405",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Implementa el corazón de un router como el de Laravel. La primera línea trae `N`. Las `N` líneas siguientes definen rutas con el formato `METODO /uri nombre`. El resto de líneas son peticiones `METODO /ruta`. Para cada petición imprime una línea con el resultado.",
      },
      {
        type: "list",
        items: [
          "Un segmento `{param}` coincide con un segmento no vacío cualquiera (sin `/`). Un `{param?}` es **opcional** y solo aparece al final de la URI. Los segmentos literales distinguen mayúsculas.",
          "Normaliza la ruta de la petición quitando las barras del principio y del final y anteponiendo una sola `/` (`/usuarios/` equivale a `/usuarios`). La ruta `/` sola es la raíz.",
          "Las rutas se prueban **en orden de definición** y gana la primera cuya URI y método coinciden. Como en Laravel, una ruta `GET` también responde a `HEAD`. Los métodos no distinguen mayúsculas.",
          "Si coincide, imprime el nombre de la ruta seguido de los parámetros presentes como `clave=valor`, separados por espacios, en el orden en que aparecen en la URI.",
          "Si la URI coincide con alguna ruta pero ninguna acepta el método, imprime `405 Method Not Allowed`. Si ninguna coincide, imprime `404 Not Found`.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
4
GET / inicio
GET /usuarios/{id} usuarios.show
POST /usuarios usuarios.store
GET /blog/{categoria}/{slug?} blog.show
GET /usuarios/42
POST /usuarios/
GET /blog/php
GET /blog/php/enums
DELETE /usuarios/42
GET /nada
Salida:
usuarios.show id=42
usuarios.store
blog.show categoria=php
blog.show categoria=php slug=enums
405 Method Not Allowed
404 Not Found`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Laravel (a través de Symfony Routing) compila cada URI a una expresión regular. Puedes hacer lo mismo: `{id}` se convierte en `/(?P<id>[^/]+)` y `{slug?}` en `(?:/(?P<slug>[^/]+))?`. Por eso el orden importa: `/productos/nuevo` debe definirse antes que `/productos/{producto}`.",
      },
    ],
    hints: [
      "Construye la regex segmento a segmento y escapa los literales con `preg_quote`.",
      "Con la bandera `PREG_UNMATCHED_AS_NULL`, un parámetro opcional ausente aparece como `null` y puedes omitirlo.",
      "No cortes la búsqueda al encontrar una URI con otro método: puede haber una ruta posterior con el método correcto.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

$n = (int) trim((string) fgets(STDIN));
$rutas = [];
for ($i = 0; $i < $n; $i++) {
    [$metodo, $uri, $nombre] = preg_split('/\s+/', trim((string) fgets(STDIN)));
    $rutas[] = ['metodo' => strtoupper($metodo), 'uri' => $uri, 'nombre' => $nombre];
}

while (($linea = fgets(STDIN)) !== false) {
    $linea = trim($linea);
    if ($linea === '') {
        continue;
    }
    [$metodo, $ruta] = preg_split('/\s+/', $linea);
    // TODO: solo compara URIs literales; falta soportar {param}, {param?}, HEAD y 405
    $resultado = '404 Not Found';
    foreach ($rutas as $r) {
        if ($r['uri'] === $ruta && $r['metodo'] === strtoupper($metodo)) {
            $resultado = $r['nombre'];
            break;
        }
    }
    echo $resultado, "\n";
}
`,
    solution: String.raw`<?php
declare(strict_types=1);

final class Ruta
{
    /** @var list<string> */
    public array $parametros = [];
    public string $regex;

    public function __construct(public string $metodo, string $uri, public string $nombre)
    {
        $segmentos = array_values(array_filter(explode('/', $uri), fn($s) => $s !== ''));
        $regex = '';
        foreach ($segmentos as $seg) {
            if (preg_match('/^\{(\w+)(\?)?\}$/', $seg, $m)) {
                $this->parametros[] = $m[1];
                $regex .= isset($m[2])
                    ? '(?:/(?P<' . $m[1] . '>[^/]+))?'
                    : '/(?P<' . $m[1] . '>[^/]+)';
            } else {
                $regex .= '/' . preg_quote($seg, '#');
            }
        }
        $this->regex = '#^' . ($regex === '' ? '/' : $regex) . '$#';
    }

    /** @return array<string, string>|null */
    public function coincide(string $ruta): ?array
    {
        if (!preg_match($this->regex, $ruta, $m, PREG_UNMATCHED_AS_NULL)) {
            return null;
        }
        $valores = [];
        foreach ($this->parametros as $p) {
            if (isset($m[$p])) {
                $valores[$p] = $m[$p];
            }
        }
        return $valores;
    }

    public function aceptaMetodo(string $metodo): bool
    {
        return $metodo === $this->metodo || ($metodo === 'HEAD' && $this->metodo === 'GET');
    }
}

$n = (int) trim((string) fgets(STDIN));
$rutas = [];
for ($i = 0; $i < $n; $i++) {
    [$metodo, $uri, $nombre] = preg_split('/\s+/', trim((string) fgets(STDIN)));
    $rutas[] = new Ruta(strtoupper($metodo), $uri, $nombre);
}

while (($linea = fgets(STDIN)) !== false) {
    $linea = trim($linea);
    if ($linea === '') {
        continue;
    }
    [$metodo, $ruta] = preg_split('/\s+/', $linea);
    $metodo = strtoupper($metodo);
    $ruta = '/' . trim($ruta, '/');

    $resultado = '404 Not Found';
    foreach ($rutas as $r) {
        $params = $r->coincide($ruta);
        if ($params === null) {
            continue;
        }
        if ($r->aceptaMetodo($metodo)) {
            $partes = [$r->nombre];
            foreach ($params as $k => $v) {
                $partes[] = "$k=$v";
            }
            $resultado = implode(' ', $partes);
            break;
        }
        $resultado = '405 Method Not Allowed';
    }
    echo $resultado, "\n";
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "4\nGET / inicio\nGET /usuarios/{id} usuarios.show\nPOST /usuarios usuarios.store\nGET /blog/{categoria}/{slug?} blog.show\nGET /usuarios/42\nPOST /usuarios/\nGET /blog/php\nGET /blog/php/enums\nDELETE /usuarios/42\nGET /nada\n",
        expected: "usuarios.show id=42\nusuarios.store\nblog.show categoria=php\nblog.show categoria=php slug=enums\n405 Method Not Allowed\n404 Not Found\n",
      },
      { name: "raíz", input: "1\nGET / inicio\nGET /\nPOST /\n", expected: "inicio\n405 Method Not Allowed\n" },
    ],
    hiddenTests: [
      {
        name: "orden de definición y método posterior",
        input: "3\nGET /productos/nuevo productos.create\nGET /productos/{producto} productos.show\nPUT /productos/{producto} productos.update\nGET /productos/nuevo\nPUT /productos/nuevo\nPATCH /productos/7\n",
        expected: "productos.create\nproductos.update producto=nuevo\n405 Method Not Allowed\n",
      },
      {
        name: "HEAD, minúsculas y segmentos de más",
        input: "2\nGET /productos/{producto} productos.show\npost /productos productos.store\nHEAD /productos/7\nget /productos/8\nPOST /productos\nGET /productos/7/extra\nGET /Productos/1\n",
        expected: "productos.show producto=7\nproductos.show producto=8\nproductos.store\n404 Not Found\n404 Not Found\n",
      },
      {
        name: "parámetros con caracteres especiales",
        input: "1\nGET /archivos/{carpeta}/{nombre?} archivos\nGET /archivos/fotos/año.2024.jpg\nGET /archivos/c++/\nGET /archivos\n",
        expected: "archivos carpeta=fotos nombre=año.2024.jpg\narchivos carpeta=c++\n404 Not Found\n",
      },
      {
        name: "literales con puntos",
        input: "2\nGET /api/v1.0/estado estado\nGET /api/{version}/estado estado.dinamico\nGET /api/v1.0/estado\nGET /api/v1x0/estado\n",
        expected: "estado\nestado.dinamico version=v1x0\n",
      },
    ],
  },
  {
    id: "laravel-contenedor-de-servicios",
    skillId: "laravel",
    kind: "io",
    language: "php",
    title: "Un contenedor de servicios con autowiring y singletons",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "Construye un contenedor de inyección de dependencias que imite al de Laravel. Cada línea de la entrada es una instrucción:",
      },
      {
        type: "list",
        items: [
          "`class Nombre Dep1 Dep2 ...`: define una clase concreta cuyo constructor recibe esas dependencias, en ese orden (pueden ser cero).",
          "`interface Nombre`: define una interfaz (no instanciable por sí misma).",
          "`bind Abstracto Concreto`: cada resolución de `Abstracto` construye `Concreto` (que puede tener a su vez su propio binding). Si se omite `Concreto`, es el mismo nombre.",
          "`singleton Abstracto Concreto`: igual, pero la primera instancia se comparte en todas las resoluciones siguientes de `Abstracto`.",
          "Un nuevo `bind` o `singleton` sobre el mismo abstracto reemplaza al anterior y descarta su instancia compartida.",
          "`make Tipo`: resuelve el tipo e imprime el árbol de instancias.",
        ],
      },
      {
        type: "p",
        text: "Resolución: si el tipo tiene binding se resuelve su concreto; si no, si es una clase se construye con autowiring (resolviendo cada dependencia de forma recursiva). Cada instancia **nueva** recibe un id global creciente (empezando en 1), asignado después de crear sus dependencias, en orden. Una instancia se imprime como `Clase#id` y, si tiene dependencias, seguida de `(dep1,dep2,...)` con el mismo formato. Una instancia compartida se imprime igual cada vez, con su id original.",
      },
      {
        type: "list",
        items: [
          "Interfaz sin binding: `ERROR Target [X] is not instantiable.`",
          "Tipo no definido: `ERROR Class [X] does not exist.`",
          "Ciclo: `ERROR Circular dependency: A -> B -> A`, con la cadena de tipos (incluidos los abstractos) desde la primera aparición del tipo repetido.",
          "Si `make` falla, imprime solo el error y **no se crea nada**: no se consumen ids ni se guardan singletons.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
interface Logger
class FileLogger
class Config
class Mailer Logger Config
make Mailer
bind Logger FileLogger
make Mailer
singleton Config
make Mailer
make Mailer
Salida:
ERROR Target [Logger] is not instantiable.
Mailer#3(FileLogger#1,Config#2)
Mailer#6(FileLogger#4,Config#5)
Mailer#8(FileLogger#7,Config#5)`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para cumplir con que un fallo no cree nada, separa la resolución en dos fases: primero **planifica** el árbol (detectando errores y ciclos con una pila de tipos en curso) y solo después **materializa** las instancias asignando ids.",
      },
    ],
    hints: [
      "Representa cada instancia con un pequeño objeto nodo `{clase, deps, id}`; un singleton es simplemente el mismo nodo reutilizado.",
      "Si un mismo singleton aparece dos veces en el árbol de un solo `make`, debe ser la misma instancia: guarda los singletons pendientes de esa resolución en un mapa.",
      "Detecta ciclos con la lista de tipos que estás resolviendo en la rama actual, no con un conjunto global de visitados.",
    ],
    starterCode: String.raw`<?php
declare(strict_types=1);

$clases = [];      // nombre => lista de dependencias
$bindings = [];    // abstracto => concreto
$siguienteId = 1;

function resolver(string $tipo, array $clases, array $bindings, int &$siguienteId): string
{
    // TODO: interfaces, singletons, errores y ciclos
    $tipo = $bindings[$tipo] ?? $tipo;
    $deps = array_map(fn($d) => resolver($d, $clases, $bindings, $siguienteId), $clases[$tipo] ?? []);
    $id = $siguienteId++;
    return $tipo . '#' . $id . ($deps ? '(' . implode(',', $deps) . ')' : '');
}

while (($linea = fgets(STDIN)) !== false) {
    $p = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if ($p === []) {
        continue;
    }
    match ($p[0]) {
        'class' => $clases[$p[1]] = array_slice($p, 2),
        'bind', 'singleton' => $bindings[$p[1]] = $p[2] ?? $p[1],
        'make' => print(resolver($p[1], $clases, $bindings, $siguienteId) . "\n"),
        default => null,
    };
}
`,
    solution: String.raw`<?php
declare(strict_types=1);

final class ErrorDeResolucion extends RuntimeException {}

/** Nodo del plan: qué se va a construir (o qué instancia compartida se reutiliza). */
final class Nodo
{
    public ?int $id = null;
    /** @param list<Nodo> $deps */
    public function __construct(public string $clase, public array $deps = []) {}

    public function texto(): string
    {
        $hijos = array_map(fn(Nodo $n) => $n->texto(), $this->deps);
        return $this->clase . '#' . $this->id . ($hijos ? '(' . implode(',', $hijos) . ')' : '');
    }
}

final class Contenedor
{
    /** @var array<string, list<string>> */
    private array $clases = [];
    /** @var array<string, true> */
    private array $interfaces = [];
    /** @var array<string, array{0: string, 1: bool}> abstracto => [concreto, compartido] */
    private array $bindings = [];
    /** @var array<string, Nodo> */
    private array $instancias = [];
    private int $siguienteId = 1;

    public function clase(string $nombre, array $deps): void { $this->clases[$nombre] = $deps; }
    public function interfaz(string $nombre): void { $this->interfaces[$nombre] = true; }

    public function bind(string $abstracto, string $concreto, bool $compartido): void
    {
        $this->bindings[$abstracto] = [$concreto, $compartido];
        unset($this->instancias[$abstracto]);
    }

    public function make(string $tipo): string
    {
        $pendientes = [];
        $plan = $this->planificar($tipo, [], $pendientes);   // puede lanzar: nada se crea
        $this->materializar($plan);
        foreach ($pendientes as $abstracto => $nodo) {
            $this->instancias[$abstracto] = $nodo;
        }
        return $plan->texto();
    }

    /** @param list<string> $pila  @param array<string, Nodo> $pendientes */
    private function planificar(string $tipo, array $pila, array &$pendientes): Nodo
    {
        if (isset($this->instancias[$tipo])) {
            return $this->instancias[$tipo];
        }
        if (isset($pendientes[$tipo])) {
            return $pendientes[$tipo];
        }
        if (in_array($tipo, $pila, true)) {
            $ciclo = array_slice($pila, array_search($tipo, $pila, true));
            throw new ErrorDeResolucion('Circular dependency: ' . implode(' -> ', [...$ciclo, $tipo]));
        }
        $pila[] = $tipo;

        [$concreto, $compartido] = $this->bindings[$tipo] ?? [$tipo, false];

        if ($concreto !== $tipo) {
            $nodo = $this->planificar($concreto, $pila, $pendientes);
        } elseif (isset($this->clases[$tipo])) {
            $deps = [];
            foreach ($this->clases[$tipo] as $dep) {
                $deps[] = $this->planificar($dep, $pila, $pendientes);
            }
            $nodo = new Nodo($tipo, $deps);
        } elseif (isset($this->interfaces[$tipo])) {
            throw new ErrorDeResolucion("Target [$tipo] is not instantiable.");
        } else {
            throw new ErrorDeResolucion("Class [$tipo] does not exist.");
        }

        if ($compartido) {
            $pendientes[$tipo] = $nodo;
        }
        return $nodo;
    }

    private function materializar(Nodo $nodo): void
    {
        if ($nodo->id !== null) {
            return;                                  // instancia ya creada o compartida
        }
        foreach ($nodo->deps as $dep) {
            $this->materializar($dep);
        }
        $nodo->id = $this->siguienteId++;
    }
}

$c = new Contenedor();

while (($linea = fgets(STDIN)) !== false) {
    $p = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if ($p === []) {
        continue;
    }
    switch ($p[0]) {
        case 'class':     $c->clase($p[1], array_slice($p, 2)); break;
        case 'interface': $c->interfaz($p[1]); break;
        case 'bind':      $c->bind($p[1], $p[2] ?? $p[1], false); break;
        case 'singleton': $c->bind($p[1], $p[2] ?? $p[1], true); break;
        case 'make':
            try {
                echo $c->make($p[1]), "\n";
            } catch (ErrorDeResolucion $e) {
                echo 'ERROR ', $e->getMessage(), "\n";
            }
            break;
    }
}
`,
    tests: [
      {
        name: "ejemplo",
        input: "interface Logger\nclass FileLogger\nclass Config\nclass Mailer Logger Config\nmake Mailer\nbind Logger FileLogger\nmake Mailer\nsingleton Config\nmake Mailer\nmake Mailer\n",
        expected: "ERROR Target [Logger] is not instantiable.\nMailer#3(FileLogger#1,Config#2)\nMailer#6(FileLogger#4,Config#5)\nMailer#8(FileLogger#7,Config#5)\n",
      },
      {
        name: "ciclos y clases inexistentes",
        input: "class A B\nclass B C\nclass C A\nmake A\nmake Nada\nclass D\nmake D\n",
        expected: "ERROR Circular dependency: A -> B -> C -> A\nERROR Class [Nada] does not exist.\nD#1\n",
      },
    ],
    hiddenTests: [
      {
        name: "singleton compartido dentro de un mismo make",
        input: "interface Cache\nclass RedisCache\nsingleton Cache RedisCache\nclass Repo Cache Cache\nclass Servicio Repo Cache\nmake Servicio\nmake Cache\nmake RedisCache\nbind Cache RedisCache\nmake Cache\n",
        expected: "Servicio#3(Repo#2(RedisCache#1,RedisCache#1),RedisCache#1)\nRedisCache#1\nRedisCache#4\nRedisCache#5\n",
      },
      {
        name: "ciclo a través de un binding",
        input: "interface Logger\nclass FileLogger Mailer\nclass Mailer Logger\nbind Logger FileLogger\nmake Mailer\nmake FileLogger\nclass X\nmake X\n",
        expected: "ERROR Circular dependency: Mailer -> Logger -> FileLogger -> Mailer\nERROR Circular dependency: FileLogger -> Mailer -> Logger -> FileLogger\nX#1\n",
      },
      {
        name: "un error no consume ids",
        input: "class Base\nclass Roto Base Falta\nmake Roto\nmake Base\nsingleton Base\nmake Roto\nmake Base\n",
        expected: "ERROR Class [Falta] does not exist.\nBase#1\nERROR Class [Falta] does not exist.\nBase#2\n",
      },
      {
        name: "cadena de bindings y rebind",
        input: "interface Pago\ninterface Pasarela\nclass Stripe\nclass Paypal\nsingleton Pago Pasarela\nbind Pasarela Stripe\nmake Pago\nmake Pago\nsingleton Pago Paypal\nmake Pago\nmake Pasarela\n",
        expected: "Stripe#1\nStripe#1\nPaypal#2\nStripe#3\n",
      },
    ],
  },
];

export default exercises;
