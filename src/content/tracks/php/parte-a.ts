import type { Lesson } from "../../types";

/** PHP: Primeros pasos y Funciones y datos (lecciones 1–8). Ver docs/curriculum/php.md */
const lessons: Lesson[] = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "php-que-es-y-como-se-ejecuta",
    title: "Qué es PHP y cómo responde a una visita",
    summary: "Qué problema resuelve PHP, qué pasa cuando alguien abre tu página, por qué cada petición empieza de cero y cómo levantar tu primera página.",
    skillId: "php",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué hace PHP cuando alguien abre una página, por qué cada petición empieza de cero y levantar tu primera página con el servidor integrado.",
    blocks: [
      {
        type: "p",
        text: "Imagina que armaste la página de una panadería con HTML. Muestra los productos, pero los precios cambian cada semana y tienes que editar el archivo a mano. Además quieres que los clientes hagan pedidos y que la página diga «Hola, Marta» a quien ya se registró. Un archivo HTML fijo no puede hacer nada de eso.",
      },
      {
        type: "p",
        text: "Hace falta un programa que, cada vez que alguien abre la página, la arme en ese momento: busque los precios actuales, mire quién es el visitante y devuelva el HTML listo. **PHP** es un lenguaje creado justamente para eso. Hoy mueve una parte enorme de la web: WordPress, muchas tiendas online y aplicaciones hechas con Laravel o Symfony.",
      },
      {
        type: "term",
        term: "Petición (request)",
        definition: "el mensaje que manda el navegador cuando abres una dirección o envías un formulario: «quiero la página /productos». El servidor contesta con una respuesta, casi siempre HTML o datos.",
      },
      {
        type: "term",
        term: "Servidor web",
        definition: "el programa que recibe las peticiones de los navegadores, como Nginx o Apache. Los archivos fijos (imágenes, CSS) los entrega él solo; lo que necesita lógica se lo pasa a PHP.",
      },
      { type: "h2", text: "El viaje de una visita" },
      {
        type: "p",
        text: "Cuando alguien abre `tupanaderia.com/productos`, la petición llega al servidor web. Si pide una imagen, la entrega directamente. Si pide una página dinámica, se la pasa a PHP. PHP ejecuta tu código, que puede consultar una base de datos, y lo que tu código imprime vuelve al navegador como respuesta.",
      },
      {
        type: "diagram",
        caption: "PHP solo trabaja en el medio: recibe la petición del servidor web, ejecuta tu código y devuelve el resultado.",
        layout: "flow",
        nodes: [
          { label: "Navegador", sub: "pide /productos" },
          { label: "Servidor web", sub: "Nginx, Apache o Caddy" },
          { label: "PHP", sub: "ejecuta tu código", highlight: true },
          { label: "Base de datos", sub: "precios actuales" },
          { label: "Respuesta", sub: "HTML listo para mostrar" },
        ],
      },
      {
        type: "check",
        question: "Un visitante abre la foto `logo.png` y luego la página `/carrito`. ¿En cuál de las dos peticiones trabaja PHP?",
        options: [
          "En las dos: PHP entrega todos los archivos del sitio, sean imágenes o páginas.",
          "Solo en `/carrito`, porque hay que armar la página; la imagen la da el servidor web.",
          "Solo en `logo.png`, porque las imágenes son más pesadas y hay que comprimirlas antes.",
        ],
        answer: 1,
        explanation: "Los archivos fijos no necesitan lógica, así que el servidor web los entrega sin molestar a PHP. PHP entra cuando la respuesta depende de datos o del visitante, como un carrito.",
      },
      { type: "h2", text: "Cada petición empieza de cero" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la cocina de un restaurante. Llega una comanda, el cocinero prepara ese plato, lo entrega y limpia la mesada. No recuerda nada del cliente anterior: lo que haya que recordar está anotado en el cuaderno de reservas. En PHP, la mesada limpia es la memoria del programa y el cuaderno es la base de datos o la sesión.",
      },
      {
        type: "term",
        term: "Share-nothing",
        definition: "el modelo clásico de PHP: cada petición arranca con la memoria vacía, ejecuta tu código y al terminar lo borra todo. Ninguna petición comparte variables con otra.",
      },
      {
        type: "p",
        text: "Este modelo tiene ventajas grandes: si una petición falla, no ensucia a las demás, y puedes poner varios servidores a atender visitas porque cualquiera sirve. El costo es que una variable no sobrevive a la siguiente visita. Todo lo que deba durar, como un carrito o un usuario logueado, se guarda afuera: en una base de datos, en Redis o en la sesión.",
      },
      {
        type: "check",
        question: "Programas un contador de visitas con una variable `$visitas = $visitas + 1`. Cada vez que recargas, muestra 1. ¿Por qué?",
        options: [
          "Porque PHP no sabe sumar variables que todavía no tienen un valor numérico asignado.",
          "Porque cada petición empieza con la memoria vacía: la variable se crea de nuevo.",
          "Porque el navegador guarda la página en caché y muestra siempre la primera versión.",
        ],
        answer: 1,
        explanation: "En el modelo share-nothing nada queda en memoria entre peticiones. Para contar visitas de verdad, el número tiene que guardarse fuera del programa, por ejemplo en una base de datos.",
      },
      { type: "h2", text: "Tu primera página" },
      {
        type: "p",
        text: "Instala una versión con soporte: a fines de 2026, PHP 8.4, 8.5 o 8.6. En Linux usa los paquetes de tu sistema, en macOS Homebrew, y en cualquier sistema puedes usar Docker. Comprueba la instalación con `php -v` en una terminal. Después crea una carpeta `public` y dentro un archivo `index.php`:",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// public/index.php
$hora = date('H:i');
?>
<h1>Panadería La Espiga</h1>
<p>Son las <?= $hora ?>. ¡El pan de hoy ya salió del horno!</p>`,
        caption: "Levántalo con: php -S localhost:8000 -t public y abre http://localhost:8000",
      },
      {
        type: "p",
        text: "Todo lo que está entre `<?php` y `?>` es código PHP; lo de afuera es HTML que se envía tal cual. `date('H:i')` devuelve la hora actual y la guardamos en `$hora`. La etiqueta corta `<?= ... ?>` imprime un valor dentro del HTML. Recarga la página dentro de un minuto: la hora cambia, porque PHP arma la página en cada visita.",
      },
      {
        type: "try",
        prompt: "Copia el ejemplo, levántalo con `php -S localhost:8000 -t public` y luego mira el código fuente de la página en el navegador (clic derecho, «Ver código fuente»). ¿Aparece `<?php` o `$hora`?",
        answer: "No. El navegador solo recibe el resultado: el HTML con la hora ya escrita. El código PHP se ejecuta en el servidor y nunca llega al visitante. Por eso puedes tener contraseñas de la base de datos en tu código sin que el visitante las vea (aunque, como verás, conviene guardarlas aparte).",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El servidor integrado (`php -S`) es solo para desarrollar en tu computadora: atiende pocas peticiones a la vez y no tiene las protecciones de un servidor real. En producción se usa Nginx o Caddy con PHP-FPM, o FrankenPHP, como verás en la última lección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "PHP no solo arma páginas: también ejecuta scripts en la terminal, que es la forma más cómoda de aprender lo básico. En la próxima lección vas a escribir tu primer script con variables y texto, y a leer datos que escribe el usuario.",
      },
    ],
    keyTakeaways: [
      "PHP arma la respuesta en el servidor en cada petición; el navegador solo recibe el resultado.",
      "El servidor web entrega los archivos fijos y le pasa a PHP lo que necesita lógica.",
      "En el modelo share-nothing cada petición empieza con la memoria vacía: lo que deba durar se guarda afuera.",
      "`php -S` sirve para desarrollar, nunca para producción.",
    ],
  },
  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "php-variables-strings-y-terminal",
    title: "Variables, texto y tu primer script",
    summary: "Escribe un script de terminal en PHP: variables, comillas simples y dobles, concatenación, leer lo que escribe el usuario y convertir texto en número.",
    skillId: "php",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "escribir un script de terminal que lea un dato, lo convierta en número y muestre un resultado con formato.",
    blocks: [
      {
        type: "p",
        text: "Sales a cenar con amigos y nadie se pone de acuerdo con la propina. Quieres un programita: escribes el total de la cuenta y te dice cuánto dejar con el 10 %. No hace falta una página web para eso; PHP también funciona en la terminal, y es la forma más rápida de practicar.",
      },
      {
        type: "term",
        term: "CLI (línea de comandos)",
        definition: "la forma de usar PHP desde la terminal: escribes `php archivo.php` y el programa corre ahí mismo, sin navegador ni servidor web.",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un nombre que guarda un valor para usarlo después. En PHP siempre empieza con `$`, como `$total` o `$nombre`.",
      },
      { type: "h2", text: "Guardar valores y mostrarlos" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$nombre = 'Lucía';           // un texto (string)
$total = 4800;               // un número entero
$porcentaje = 0.10;          // un número con decimales

$propina = $total * $porcentaje;
echo "Hola, $nombre\\n";
echo 'La propina es: ' . $propina . "\\n";`,
        caption: "Guárdalo como propina.php y ejecútalo con: php propina.php",
      },
      {
        type: "p",
        text: "Cada línea termina en punto y coma. `=` guarda un valor en una variable. `echo` muestra texto en pantalla. El punto `.` **une** textos: es el operador de concatenación. `\\n` es un salto de línea. Lo que va después de `//` es un comentario: una nota para personas que PHP ignora.",
      },
      {
        type: "term",
        term: "String",
        definition: "un texto: una secuencia de caracteres entre comillas, como `'Lucía'` o `\"Hola\"`.",
      },
      { type: "h2", text: "Comillas simples y dobles no son lo mismo" },
      {
        type: "p",
        text: "Con comillas dobles, PHP reemplaza las variables por su valor y entiende `\\n` como salto de línea. Con comillas simples, el texto sale **tal cual**, letra por letra. Muchos equipos usan simples por defecto y dobles solo cuando necesitan meter variables o saltos de línea.",
      },
      {
        type: "compare",
        caption: "Qué imprime cada forma, si $nombre vale 'Lucía'",
        columns: ["Código", "Resultado"],
        rows: [
          { label: "Dobles", values: ["`echo \"Hola, $nombre\";`", "Hola, Lucía"] },
          { label: "Simples", values: ["`echo 'Hola, $nombre';`", "Hola, $nombre"] },
          { label: "Concatenando", values: ["`echo 'Hola, ' . $nombre;`", "Hola, Lucía"] },
        ],
      },
      {
        type: "check",
        question: "Escribes `echo '3' . '4';` y después `echo '3' + '4';`. ¿Qué muestra cada línea?",
        options: [
          "Las dos muestran 7, porque los dos textos parecen números.",
          "La primera muestra 34 (une textos) y la segunda 7 (suma).",
          "La primera muestra 7 (suma) y la segunda 34 (une los textos).",
          "Las dos dan error, porque no se puede operar con dos textos.",
        ],
        answer: 1,
        explanation: "En PHP el punto une textos y el `+` suma. Si los textos parecen números, `+` los convierte y suma. Confundir los dos operadores es un error típico de quien viene de JavaScript, donde `+` hace ambas cosas.",
      },
      { type: "h2", text: "Leer lo que escribe el usuario" },
      {
        type: "p",
        text: "Para que el script pregunte el total, lees una línea de la entrada estándar con `fgets(STDIN)`. Ojo: lo que llega es **texto** e incluye el salto de línea del Enter. Por eso se limpia con `trim` y se convierte a número con `(float)`. Este patrón es el que usan los ejercicios de práctica de Forja.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
echo 'Total de la cuenta: ';
$linea = trim((string) fgets(STDIN));   // "4800\\n" -> "4800"
$total = (float) $linea;                // "4800" -> 4800.0

$propina = $total * 0.10;
printf("Propina sugerida: %.2f\\n", $propina);   // 480.00`,
      },
      {
        type: "p",
        text: "`(float)` y `(int)` son **conversiones**: transforman un valor en otro tipo. `printf` imprime con formato: `%.2f` significa «número con dos decimales». Si el usuario escribe algo que no es un número, `(float)` devuelve 0 sin quejarse; más adelante verás cómo validar en serio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: olvidar el `$` al usar una variable (`echo total;`). PHP lanza un error porque busca algo llamado `total` que no existe. Si ves `Undefined constant`, revisa primero los `$`.",
      },
      {
        type: "try",
        prompt: "Modifica el script para que también pregunte cuántas personas van a pagar y muestre cuánto pone cada una, propina incluida, con dos decimales.",
        answer: "Lee una segunda línea con `$personas = (int) trim((string) fgets(STDIN));`, calcula `$porPersona = ($total + $propina) / $personas;` y muéstralo con `printf(\"Cada uno: %.2f\\n\", $porPersona);`. Si alguien escribe 0 personas, la división falla: es un buen motivo para validar la entrada antes de calcular.",
      },
      {
        type: "check",
        question: "Tu script hace `$edad = fgets(STDIN);` y luego `echo \"Tienes $edad años\";`. El texto sale cortado en dos líneas. ¿Qué falta?",
        options: [
          "Usar comillas simples en el `echo` para que no se corte.",
          "Quitar el salto de línea del Enter con `trim`.",
          "Declarar la variable `$edad` antes de usarla en `fgets`.",
        ],
        answer: 1,
        explanation: "`fgets` devuelve la línea con el `\\n` final incluido. Al imprimirla, ese salto de línea corta el texto. `trim` lo quita, junto con espacios sobrantes al principio y al final.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Una variable guarda un solo valor. Pero una panadería tiene muchos productos y un pedido tiene muchas líneas. En la próxima lección vas a conocer el **array**, la estructura que PHP usa para guardar colecciones de datos.",
      },
    ],
    keyTakeaways: [
      "Las variables empiezan con `$`; `echo` muestra texto y el punto `.` une strings.",
      "Las comillas dobles reemplazan variables y entienden `\\n`; las simples dejan el texto tal cual.",
      "Lo que llega de `fgets(STDIN)` es texto con salto de línea: límpialo con `trim` y conviértelo con `(int)` o `(float)`.",
      "`printf` con `%.2f` muestra números con dos decimales.",
    ],
  },
  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "php-arrays-listas-y-mapas",
    title: "Arrays: listas y mapas",
    summary: "Guarda colecciones con el array de PHP: listas numeradas, mapas con nombres, el operador ?? para claves que faltan y las trampas de las claves.",
    skillId: "php",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "guardar datos en listas y mapas, leer claves que pueden faltar con `??` y evitar las trampas de las claves.",
    blocks: [
      {
        type: "p",
        text: "Tu panadería vende medialunas, pan de campo y budín. Podrías crear `$producto1`, `$producto2`, `$producto3`… pero ¿qué pasa cuando sean 80? Y cada producto tiene nombre, precio y stock. Necesitas una forma de guardar muchos valores juntos y encontrarlos rápido.",
      },
      {
        type: "term",
        term: "Array",
        definition: "la estructura de PHP para guardar varios valores en una sola variable. Cada valor tiene una clave: un número (0, 1, 2…) o un nombre (`'precio'`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mueble de casilleros. Cada casillero tiene una etiqueta y guarda algo. Si las etiquetas son 0, 1, 2…, usas el mueble como **lista**. Si son palabras como «precio» o «stock», lo usas como **mapa**. En PHP es el mismo mueble: el array sirve para las dos cosas y recuerda el orden en que guardaste todo.",
      },
      { type: "h2", text: "Listas: valores en orden" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$productos = ['medialuna', 'pan de campo', 'budín'];
$productos[] = 'chipá';            // agrega al final

echo $productos[0];                // medialuna (se cuenta desde 0)
echo count($productos);            // 4

$producto = [
    'nombre' => 'budín',
    'precio' => 3500,
    'stock'  => 12,
];
echo $producto['precio'];          // 3500`,
      },
      {
        type: "p",
        text: "En la lista, PHP pone las claves solo, empezando por 0: por eso el primer producto es `$productos[0]`. Los corchetes vacíos `[]` agregan al final. En el mapa, tú eliges las claves con `=>`. `count` dice cuántos elementos hay. Una lista puede guardar mapas adentro: así se representa un pedido con varias líneas.",
      },
      {
        type: "term",
        term: "Clave",
        definition: "la etiqueta de cada casillero del array: un entero o un string. Con ella lees o cambias el valor: `$producto['precio']`.",
      },
      {
        type: "check",
        question: "Tienes `$dias = ['lunes', 'martes', 'miércoles'];`. ¿Qué muestra `echo $dias[1];`?",
        options: ["lunes", "martes", "miércoles", "Un error, porque no hay día 1."],
        answer: 1,
        explanation: "Las listas empiezan en la clave 0, así que 0 es lunes y 1 es martes. Contar desde 1 es el error más común al empezar con arrays.",
      },
      { type: "h2", text: "Cuando una clave puede faltar" },
      {
        type: "p",
        text: "Si lees una clave que no existe, PHP muestra el aviso `Undefined array key` y te da `null`. Para valores opcionales, como el teléfono de un cliente, usa el operador `??`: devuelve lo de la izquierda si existe y no es `null`, y si no, lo de la derecha.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
$cliente = ['nombre' => 'Marta', 'email' => 'marta@example.com'];

echo $cliente['telefono'] ?? 'sin teléfono';     // sin teléfono
var_dump(array_key_exists('email', $cliente));   // bool(true)

// Desarmar un array en variables
['nombre' => $nombre, 'email' => $email] = $cliente;
[$primero, $segundo] = ['medialuna', 'budín'];`,
        caption: "var_dump muestra el tipo y el valor: es tu lupa para depurar.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Usa `??` para lo que de verdad es opcional. Si un dato **debería** estar (como el id de un pedido), no lo tapes con un valor por defecto: es mejor que el error aparezca pronto que arrastrar un dato falso.",
      },
      { type: "h2", text: "Las trampas de las claves" },
      {
        type: "list",
        items: [
          "Un string que parece entero se vuelve entero: `['1' => 'a']` tiene la clave `1` (int). En cambio `'01'` queda como string.",
          "Si borras un elemento con `unset($lista[1])`, quedan huecos: las claves pasan a ser 0, 2, 3. `array_values($lista)` las renumera.",
          "Una lista con huecos convertida a JSON con `json_encode` sale como objeto `{...}` y no como lista `[...]`. Renumera antes.",
        ],
      },
      {
        type: "check",
        question: "Tienes `$a = ['x', 'y', 'z'];`, haces `unset($a[0]);` y envías `json_encode($a)` a una app móvil, que espera una lista. ¿Qué recibe?",
        options: [
          "`[\"y\",\"z\"]`, una lista normal, porque `json_encode` renumera solo.",
          "`{\"1\":\"y\",\"2\":\"z\"}`, un objeto, porque las claves ya no empiezan en 0.",
          "Un error, porque `json_encode` no puede convertir un array con huecos.",
        ],
        answer: 1,
        explanation: "Para JSON, solo es lista un array con claves 0, 1, 2… sin huecos. Tras el `unset` las claves son 1 y 2, así que sale un objeto. `json_encode(array_values($a))` devuelve la lista que la app espera.",
      },
      {
        type: "try",
        prompt: "Representa un pedido con un array: cliente «Marta», y dos líneas: 6 medialunas a 450 cada una y 1 budín a 3500. ¿Cómo leerías la cantidad de la segunda línea?",
        answer: "Una forma: `$pedido = ['cliente' => 'Marta', 'lineas' => [['producto' => 'medialuna', 'cantidad' => 6, 'precio' => 450], ['producto' => 'budín', 'cantidad' => 1, 'precio' => 3500]]];`. La cantidad de la segunda línea es `$pedido['lineas'][1]['cantidad']`, que vale 1.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes guardar muchos datos. Ahora falta trabajar con ellos: decidir qué hacer según su valor y recorrerlos uno por uno. Eso es lo que vas a ver en la próxima lección, junto con una regla que te ahorrará muchos bugs: comparar con `===`.",
      },
    ],
    keyTakeaways: [
      "Un array de PHP sirve como lista (claves 0, 1, 2…) y como mapa (claves con nombre), y recuerda el orden.",
      "Las listas empiezan en 0; `[]` agrega al final y `count` dice cuántos elementos hay.",
      "`??` da un valor por defecto cuando una clave falta o vale `null`.",
      "Tras borrar elementos, `array_values` renumera la lista antes de convertirla a JSON.",
    ],
  },
  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "php-decisiones-y-bucles",
    title: "Decisiones y bucles",
    summary: "Toma decisiones con if y match, compara sin sorpresas con ===, y recorre listas y entradas con foreach y while.",
    skillId: "php",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "tomar decisiones con `if` y `match`, comparar con `===` y recorrer datos con `foreach` y `while`.",
    blocks: [
      {
        type: "p",
        text: "La panadería quiere cobrar envío gratis a los pedidos de más de 20.000 y mostrar un aviso cuando un producto se queda sin stock. Para eso tu programa tiene que **decidir** según los datos y **repetir** el mismo trabajo para cada producto, sin escribir una línea por cada uno.",
      },
      { type: "h2", text: "Decidir con if" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$total = 23500;

if ($total >= 20000) {
    $envio = 0;
} elseif ($total >= 10000) {
    $envio = 900;
} else {
    $envio = 1800;
}
echo "Envío: $envio\\n";   // Envío: 0`,
      },
      {
        type: "p",
        text: "`if` ejecuta su bloque solo si la condición es verdadera. `elseif` prueba otra condición si la anterior falló, y `else` atrapa todo lo demás. Las condiciones usan comparaciones como `>=` (mayor o igual), `<` y `===`, y se combinan con `&&` (y) y `||` (o).",
      },
      {
        type: "term",
        term: "Comparación estricta (===)",
        definition: "compara el valor y también el tipo: `5 === 5` es verdadero, pero `5 === '5'` es falso porque uno es número y el otro texto.",
      },
      {
        type: "p",
        text: "PHP también tiene `==`, que convierte tipos antes de comparar. Esas conversiones tienen reglas difíciles de recordar: `'1e3' == '1000'` es verdadero porque ambos parecen números, y `null == false` también. La regla del equipo profesional es simple: usa `===` y `!==` siempre, salvo que tengas un motivo explícito.",
      },
      {
        type: "check",
        question: "Un formulario envía la cantidad como texto: `$cantidad = '0';`. Tu código hace `if ($cantidad === 0)` para detectar pedidos vacíos y no entra nunca. ¿Por qué?",
        options: [
          "Porque `===` no funciona con el número 0 y siempre devuelve `false`.",
          "Porque `'0'` es un string y `0` un entero: `===` compara también el tipo.",
          "Porque las condiciones con `if` necesitan `==` para comparar números entre sí.",
        ],
        answer: 1,
        explanation: "`===` exige el mismo tipo, y lo que llega de un formulario es siempre texto. La solución correcta no es pasar a `==`, sino convertir el dato a entero al recibirlo (`(int) $cantidad`) y comparar luego con `===`.",
      },
      { type: "h2", text: "Elegir entre varios casos con match" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$estado = 'enviado';

$mensaje = match ($estado) {
    'pendiente'          => 'Estamos preparando tu pedido',
    'enviado'            => 'Tu pedido va en camino',
    'entregado', 'listo' => '¡Que lo disfrutes!',
    default              => 'Estado desconocido',
};
echo $mensaje;`,
      },
      {
        type: "p",
        text: "`match` compara el valor con cada caso usando `===` y **devuelve** el resultado del caso que coincide. Un caso puede aceptar varios valores separados por coma. Si nada coincide y no hay `default`, lanza un error `UnhandledMatchError`. Eso es bueno: un estado olvidado se nota enseguida en lugar de pasar en silencio.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Verás `switch` en código antiguo. Hace algo parecido, pero compara con `==`, necesita `break` en cada caso y no devuelve un valor. En código nuevo, `match` es más seguro y más corto.",
      },
      { type: "h2", text: "Repetir con foreach y while" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$stock = ['medialuna' => 40, 'budín' => 0, 'chipá' => 15];

foreach ($stock as $producto => $cantidad) {
    if ($cantidad === 0) {
        echo "Sin stock: $producto\\n";
        continue;              // salta al siguiente producto
    }
    echo "$producto: $cantidad\\n";
}

// Leer líneas hasta que se termine la entrada
while (($linea = fgets(STDIN)) !== false) {
    echo 'Leí: ' . trim($linea) . "\\n";
}`,
      },
      {
        type: "p",
        text: "`foreach` recorre un array elemento por elemento; con `$clave => $valor` recibes ambos. `continue` salta al siguiente y `break` corta el bucle. `while` repite mientras la condición sea verdadera: aquí, mientras `fgets` siga devolviendo líneas. Cuando la entrada se termina, devuelve `false` y el bucle para. Existe también `for`, útil cuando cuentas de 1 a N.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un `while` nunca hace falsa su condición, el programa queda colgado para siempre. En la terminal se corta con Ctrl+C. Revisa siempre que algo dentro del bucle acerque el final.",
      },
      {
        type: "try",
        prompt: "Con `$precios = [450, 3500, 1200, 800];`, escribe un `foreach` que sume solo los precios mayores a 1000 y muestre el total.",
        answer: "`$total = 0; foreach ($precios as $precio) { if ($precio > 1000) { $total += $precio; } } echo $total;` muestra 4700. `$total += $precio` es una forma corta de escribir `$total = $total + $precio`.",
      },
      {
        type: "check",
        question: "Ejecutas `match ($dia) { 'sábado', 'domingo' => 'fin de semana' }` con `$dia = 'lunes'`. ¿Qué pasa?",
        options: [
          "Devuelve `null`, porque ningún caso coincide con `'lunes'`.",
          "Devuelve `'fin de semana'`, porque es el único resultado posible.",
          "Lanza `UnhandledMatchError`: ningún caso coincide y no hay `default`.",
        ],
        answer: 2,
        explanation: "`match` exige que algún caso coincida. Sin `default`, un valor no previsto produce un error visible, a diferencia de `switch`, que simplemente no hace nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribes programas que deciden y repiten. Pronto vas a copiar el mismo cálculo en varios lugares, y ahí aparecen los problemas. En la próxima lección vas a empaquetar código en **funciones** para escribirlo una vez y usarlo muchas.",
      },
    ],
    keyTakeaways: [
      "`if`, `elseif` y `else` ejecutan código según condiciones.",
      "Compara con `===` y `!==`: miran el valor y el tipo, sin conversiones sorpresa.",
      "`match` devuelve un valor, compara estrictamente y falla si ningún caso coincide.",
      "`foreach` recorre arrays; `while` repite mientras la condición sea verdadera.",
    ],
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "php-funciones-parametros-y-retorno",
    title: "Funciones: parámetros y retorno",
    summary: "Escribe funciones en PHP con valores por defecto, argumentos nombrados y variádicos, y entiende qué cambios se ven fuera de la función.",
    skillId: "php",
    level: "principiante",
    minutes: 8,
    module: "Funciones y datos",
    objective: "escribir funciones con valores por defecto, argumentos nombrados y variádicos, y predecir qué cambios se ven fuera de ellas.",
    blocks: [
      {
        type: "p",
        text: "En tu tienda, el precio final con IVA y descuento se calcula en el carrito, en la factura y en el correo de confirmación. Copiaste la fórmula en los tres lugares. Un día cambia el IVA, la corriges en dos y te olvidas de la tercera: los clientes ven un precio en el carrito y otro en la factura.",
      },
      {
        type: "term",
        term: "Función",
        definition: "un bloque de código con nombre que recibe datos, hace un trabajo y devuelve un resultado. Se escribe una vez y se usa (se «llama») las veces que quieras.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una función es como una licuadora: pones ingredientes (los **parámetros**), aprietas el botón (la llamas) y sale un licuado (el valor de **retorno**). No necesitas saber cómo gira el motor por dentro para usarla, y si mejoras el motor, todos los licuados mejoran.",
      },
      { type: "h2", text: "Definir y llamar una función" },
      {
        type: "code",
        lang: "php",
        code: `<?php
function precioFinal(float $precio, float $descuento = 0.0, bool $conIva = true): float
{
    $conDescuento = $precio * (1 - $descuento);
    return $conIva ? round($conDescuento * 1.21, 2) : $conDescuento;
}

echo precioFinal(1000);                    // 1210
echo precioFinal(1000, 0.10);              // 1089
echo precioFinal(1000, conIva: false);     // 1000 (argumento nombrado)`,
      },
      {
        type: "p",
        text: "`function` define la función; entre paréntesis van los parámetros, cada uno con su tipo. `= 0.0` es un **valor por defecto**: si no lo pasas, se usa ese. `: float` indica qué tipo devuelve y `return` entrega el resultado. El `? :` es un `if` corto: si `$conIva` es verdadero devuelve lo primero, si no, lo segundo.",
      },
      {
        type: "term",
        term: "Argumento nombrado",
        definition: "pasar un valor indicando el nombre del parámetro, como `conIva: false`. Permite saltarte los opcionales del medio y hace legible una llamada llena de `true` y `false`.",
      },
      {
        type: "check",
        question: "Con la función de arriba, ¿qué hace `precioFinal(1000, false)`?",
        options: [
          "Calcula el precio sin IVA, porque `false` desactiva el impuesto.",
          "Pasa `false` como **descuento**: los argumentos sin nombre van en orden.",
          "Da error porque falta el tercer argumento y ese parámetro no tiene valor por defecto.",
        ],
        answer: 1,
        explanation: "Sin nombre, el segundo argumento va al segundo parámetro, que es `$descuento` (y con `strict_types`, que verás en la próxima lección, ni siquiera se acepta: es un `TypeError`). Por eso los argumentos nombrados son tan útiles: `precioFinal(1000, conIva: false)` dice exactamente lo que quieres.",
      },
      { type: "h2", text: "Cantidades variables de argumentos" },
      {
        type: "code",
        lang: "php",
        code: `<?php
function sumar(int ...$numeros): int    // variádico: recibe todos en un array
{
    return array_sum($numeros);
}

echo sumar(1, 2, 3);       // 6
$precios = [450, 3500];
echo sumar(...$precios);   // 3950: "desarma" el array en argumentos`,
      },
      {
        type: "p",
        text: "Los tres puntos `...` delante de un parámetro lo vuelven **variádico**: junta todos los argumentos que lleguen en un array. Los mismos tres puntos al llamar hacen lo contrario: desarman un array en argumentos sueltos. `array_sum` es una función que ya trae PHP y suma todos los valores de un array.",
      },
      { type: "h2", text: "¿Qué cambios se ven afuera?" },
      {
        type: "p",
        text: "Los arrays y los números se pasan **por valor**: la función trabaja con su propia copia, y si la modifica, el original no cambia. PHP es listo y no copia nada hasta que de verdad modificas el array, así que pasar arrays grandes no es caro. Los objetos, que verás más adelante, se comportan distinto: se comparten.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con `&` delante del parámetro (`function vaciar(array &$lista)`) pasas **por referencia** y la función sí cambia el original. Úsalo muy poco: cuesta seguir quién modifica qué. Devolver un valor nuevo con `return` casi siempre es más claro.",
      },
      {
        type: "try",
        prompt: "Escribe una función `aplicarDescuento(array $precios, float $porcentaje): array` que devuelva los precios con descuento. Después de llamarla, ¿cambió el array original?",
        answer: "Una versión: recorrer con `foreach ($precios as $p) { $resultado[] = $p * (1 - $porcentaje); }` y `return $resultado;` (inicializando `$resultado = [];`). El array original no cambia, porque la función recibió una copia. Si quieres los precios nuevos, guarda lo que devuelve: `$rebajados = aplicarDescuento($precios, 0.2);`.",
      },
      {
        type: "check",
        question: "Publicas una librería con `function enviar(string $destino, bool $urgente = false)`. Un compañero propone renombrar `$urgente` a `$prioritario`. ¿Qué riesgo hay?",
        options: [
          "Ninguno: el nombre del parámetro es interno y solo lo ve el código de la función.",
          "Que se rompa todo código que llame con `urgente: true`: los nombres son parte de la API.",
          "Que PHP no permita renombrar parámetros que tienen valor por defecto en una versión ya publicada.",
        ],
        answer: 1,
        explanation: "Desde que existen los argumentos nombrados, el nombre de cada parámetro es parte de la API pública. Renombrarlo rompe a quien lo usa por nombre, aunque las llamadas por posición sigan funcionando.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Viste que cada parámetro lleva un tipo, como `float` o `int`. ¿Qué pasa si alguien te pasa el texto `'100'` donde esperabas un número? La respuesta depende de una línea que deberías poner en todos tus archivos: `declare(strict_types=1)`.",
      },
    ],
    keyTakeaways: [
      "Una función se define una vez con `function` y se llama las veces que haga falta; `return` entrega el resultado.",
      "Los valores por defecto hacen opcionales a los parámetros; los argumentos nombrados permiten saltarlos con claridad.",
      "`...` junta argumentos en un array al definir y desarma un array al llamar.",
      "Arrays y números se pasan por valor: la función no cambia el original salvo que uses `&`.",
    ],
  },
  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "php-tipos-y-strict-types",
    title: "Tipos y strict_types",
    summary: "Declara tipos en PHP: escalares, nullables, uniones, void y never; qué hace realmente strict_types y cómo manejar valores que pueden ser null.",
    skillId: "php",
    level: "principiante",
    minutes: 8,
    module: "Funciones y datos",
    objective: "declarar tipos en funciones, decidir dónde va `declare(strict_types=1)` y manejar valores que pueden ser `null`.",
    blocks: [
      {
        type: "p",
        text: "Un formulario de tu tienda envía el precio como texto, `'100'`, y tu función espera un `float`. PHP, por defecto, lo convierte en silencio y todo parece andar. Hasta que llega `'100,50'` con coma, o un campo vacío, y el error aparece lejos de donde empezó, en un total mal calculado.",
      },
      {
        type: "term",
        term: "Coerción",
        definition: "cuando PHP convierte un valor de un tipo a otro por su cuenta, por ejemplo el texto `'100'` en el número 100, para que encaje en lo que pide la función.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de equipaje de un aeropuerto. Sin `strict_types`, el control es amable: si tu valija es un poco más grande, la acomoda como puede. Con `strict_types`, el control es estricto: si no cumple la medida, no pasa y te avisan en ese mismo momento. Es más incómodo, pero sabes exactamente dónde está el problema.",
      },
      { type: "h2", text: "Qué hace strict_types" },
      {
        type: "code",
        lang: "php",
        code: `<?php
declare(strict_types=1);   // siempre la primera instrucción del archivo

function precioConIva(float $base): float
{
    return round($base * 1.21, 2);
}

echo precioConIva(100);     // 121: de int a float sí se permite
echo precioConIva('100');   // TypeError: se esperaba float, llegó string`,
      },
      {
        type: "p",
        text: "Con `declare(strict_types=1)`, PHP deja de convertir y lanza un `TypeError` cuando el tipo no coincide. La única excepción es pasar un `int` donde se espera `float`, porque no se pierde nada. Así, el error aparece en la llamada equivocada y no tres funciones más allá.",
      },
      {
        type: "term",
        term: "TypeError",
        definition: "el error que lanza PHP cuando una función recibe o devuelve un valor de un tipo distinto al declarado.",
      },
      {
        type: "list",
        items: [
          "Se declara **por archivo**, y cuenta el archivo donde se hace la **llamada**, no donde está definida la función.",
          "Afecta a parámetros, valores de retorno y propiedades con tipo.",
          "No cambia los operadores: `'5' + 3` sigue dando 8.",
        ],
      },
      {
        type: "check",
        question: "`precios.php` define `precioConIva(float $base)` y tiene `strict_types`. `checkout.php` **no** lo tiene y llama a `precioConIva('100')`. ¿Qué pasa?",
        options: [
          "TypeError, porque la función está en un archivo estricto y eso manda en todas sus llamadas.",
          "Funciona y convierte `'100'` en 100.0: manda el archivo de la llamada, que no es estricto.",
          "PHP se niega a cargar los dos archivos juntos, porque uno es estricto y el otro no.",
        ],
        answer: 1,
        explanation: "El modo estricto se aplica a las llamadas que salen del archivo que lo declara. Por eso la regla práctica es ponerlo en **todos** los archivos del proyecto; las herramientas de estilo pueden agregarlo automáticamente.",
      },
      { type: "h2", text: "Los tipos que vas a usar" },
      {
        type: "compare",
        caption: "Tipos frecuentes en firmas de funciones",
        columns: ["Tipo", "Significa"],
        rows: [
          { label: "Básicos", values: ["`int`, `float`, `string`, `bool`, `array`", "Número entero, decimal, texto, verdadero/falso, array"] },
          { label: "Nullable", values: ["`?string`", "Un string o `null`"] },
          { label: "Unión", values: ["`int|string`", "Cualquiera de los dos"] },
          { label: "void", values: ["`: void`", "La función no devuelve nada"] },
          { label: "never", values: ["`: never`", "Nunca termina normalmente: siempre lanza un error o sale"] },
        ],
      },
      {
        type: "term",
        term: "Nullable",
        definition: "un tipo que también acepta `null`, el valor que significa «no hay nada». Se escribe con `?` delante: `?array`.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
declare(strict_types=1);

function buscarCliente(int $id): ?array
{
    $clientes = [7 => ['nombre' => 'Marta']];
    return $clientes[$id] ?? null;      // null si no existe
}

$cliente = buscarCliente(8);
echo $cliente['nombre'] ?? 'Cliente no encontrado';`,
      },
      {
        type: "p",
        text: "Que la función devuelva `?array` es una advertencia honesta para quien la usa: «a veces no hay resultado». Quien la llama debe contemplar el `null`, aquí con `??`. Cuando trabajes con objetos verás el operador `?->`, que hace algo parecido: si el objeto es `null`, devuelve `null` en lugar de fallar.",
      },
      {
        type: "check",
        question: "Tu compañera usa `$cliente = buscarCliente($id);` y enseguida `echo $cliente['nombre'];`. En producción, con un id que no existe, aparece un aviso y un nombre vacío. ¿Qué faltó?",
        options: [
          "Declarar `strict_types` en el archivo para que PHP rechace el `null` antes de imprimirlo.",
          "Contemplar el `null` que anunciaba la firma `?array`, por ejemplo con `??` o un `if`.",
          "Cambiar el tipo de retorno a `array` para que la función nunca pueda devolver `null`.",
        ],
        answer: 1,
        explanation: "La firma avisa que puede no haber cliente. Quitar el `?` no lo arregla: la función igual no tendría qué devolver. Lo correcto es decidir qué hacer en ese caso: mostrar un mensaje, responder 404 o lanzar un error.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los tipos de PHP no pueden decir «array de enteros». Para eso los equipos escriben comentarios como `/** @param list<int> $ids */` y usan **PHPStan**, una herramienta que revisa el código sin ejecutarlo. Lo verás en la lección de testing.",
      },
      {
        type: "try",
        prompt: "Escribe la firma (solo la primera línea) de una función que reciba el email de un usuario y devuelva su id, o `null` si no existe. Después, la de una función que registra un mensaje en un archivo y no devuelve nada.",
        answer: "`function idPorEmail(string $email): ?int` y `function registrar(string $mensaje): void`. El `?int` avisa que puede no haber resultado; `void` deja claro que no tiene sentido usar lo que devuelve.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora las funciones tienen nombre y las llamas directamente. En PHP también puedes guardar una función en una variable y pasarla a otra función, por ejemplo para decir «filtra estos pedidos con este criterio». Eso son las closures, y las vas a ver en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Sin `strict_types`, PHP convierte tipos en silencio; con él, lanza `TypeError` en la llamada equivocada.",
      "`strict_types` se declara por archivo y vale para las llamadas hechas desde ese archivo: ponlo en todos.",
      "`?tipo` acepta `null`; quien llama debe contemplar el caso «no hay resultado».",
      "`void` indica que no se devuelve nada y `never`, que la función nunca termina normalmente.",
    ],
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "php-closures-y-arrow-functions",
    title: "Funciones como valores: closures y arrow functions",
    summary: "Guarda funciones en variables y pásalas como argumento: closures con use, arrow functions con fn y callables de primera clase como strlen(...).",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "Funciones y datos",
    objective: "pasar funciones como argumento, capturar variables con `use` o `fn` y crear callables con `strlen(...)`.",
    blocks: [
      {
        type: "p",
        text: "En el panel de la tienda, el encargado quiere ver los pedidos de más de 20.000, otro día los de un barrio, otro los que no se pagaron. Podrías escribir una función de filtrado para cada caso. O podrías escribir **un** filtro genérico y pasarle el criterio como si fuera un dato más.",
      },
      {
        type: "term",
        term: "Closure (función anónima)",
        definition: "una función sin nombre que puedes guardar en una variable o pasar a otra función. Puede «llevarse» variables del lugar donde se creó.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una nota que le das a un mensajero: «entrega solo los paquetes de más de 2 kilos». El mensajero (la función genérica) sabe repartir; la nota (la closure) le dice el criterio. Y si la nota dice «de más de **mi** límite», tienes que escribir el número en la nota antes de dársela: eso es capturar una variable.",
      },
      { type: "h2", text: "Pasar el criterio como argumento" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$pedidos = [
    ['id' => 1, 'total' => 25000, 'pagado' => true],
    ['id' => 2, 'total' => 8000,  'pagado' => false],
];

$minimo = 20000;
$grandes = array_filter($pedidos, function (array $p) use ($minimo): bool {
    return $p['total'] > $minimo;
});

$impagos = array_filter($pedidos, fn(array $p): bool => !$p['pagado']);`,
      },
      {
        type: "p",
        text: "`array_filter` recorre el array y se queda con los elementos para los que tu función devuelve `true`. La primera closure usa `use ($minimo)` para llevarse la variable de afuera: sin eso, adentro `$minimo` no existiría. La segunda es una **arrow function**: más corta, con una sola expresión y sin `return`.",
      },
      {
        type: "term",
        term: "Arrow function",
        definition: "una closure corta escrita con `fn(parámetros) => expresión`. Captura sola las variables de afuera que usa, y devuelve el resultado de la expresión.",
      },
      {
        type: "compare",
        caption: "Las dos formas de escribir una closure",
        columns: ["function () use (...)", "fn() =>"],
        rows: [
          { label: "Variables de afuera", values: ["Las eliges tú con `use`", "Captura sola las que usa"] },
          { label: "Cuerpo", values: ["Varias líneas, con `return`", "Una sola expresión"] },
          { label: "Cuándo", values: ["Lógica de varios pasos", "Criterios cortos: filtrar, transformar"] },
        ],
      },
      {
        type: "check",
        question: "Creas `$conIva = fn(float $p) => $p * (1 + $tasa);` con `$tasa = 0.21`. Después haces `$tasa = 0.10;` y llamas `$conIva(100)`. ¿Qué devuelve?",
        options: [
          "110, porque la arrow function usa el valor actual de `$tasa` al llamarla.",
          "121, porque la arrow function copió el valor de `$tasa` cuando se creó.",
          "Error, porque `$tasa` no está definida dentro de la función.",
        ],
        answer: 1,
        explanation: "Tanto `fn` como `use` capturan **por valor**, en el momento de crear la closure. Cambiar la variable después no afecta a la copia. (Con `use (&$tasa)` se capturaría por referencia, pero rara vez conviene).",
      },
      { type: "h2", text: "Funciones que fabrican funciones" },
      {
        type: "code",
        lang: "php",
        code: `<?php
function descuentoDe(float $porcentaje): Closure
{
    return fn(float $precio): float => $precio * (1 - $porcentaje);
}

$black = descuentoDe(0.30);
echo $black(1000);                                     // 700

$largo = strlen(...);                                  // callable de primera clase
$mayus = array_map(strtoupper(...), ['pan', 'budín']); // ['PAN', 'BUDíN']`,
        caption: "Ojo: strtoupper no entiende tildes; para texto con acentos, mb_strtoupper (lo verás en la lección de strings).",
      },
      {
        type: "p",
        text: "`descuentoDe` devuelve una función ya configurada: cada llamada fabrica un descuento distinto. La sintaxis `strlen(...)`, con tres puntos literales, convierte cualquier función o método existente en una closure. Es mejor que la forma antigua de pasar el nombre como texto (`'strtoupper'`), porque el editor y las herramientas de análisis pueden seguirla.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si una closure crece más de unas pocas líneas o la usas en varios lugares, dale nombre: conviértela en una función o un método. Los errores muestran mejor dónde ocurrieron y es más fácil escribirle tests.",
      },
      {
        type: "try",
        prompt: "Escribe una arrow function que reciba un pedido (array con `'total'`) y devuelva `true` si el total supera un `$limite` definido afuera. ¿Necesitas `use`?",
        answer: "`$limite = 15000; $esGrande = fn(array $p): bool => $p['total'] > $limite;`. No hace falta `use`: las arrow functions capturan solas las variables de afuera que usan. Con `function` sí tendrías que escribir `use ($limite)`.",
      },
      {
        type: "check",
        question: "Escribes `array_filter($pedidos, function ($p) { return $p['total'] > $minimo; })` sin `use`. ¿Qué pasa?",
        options: [
          "Funciona igual que con `use`, porque la closure ve todas las variables del archivo.",
          "Dentro de la función `$minimo` no existe: PHP avisa y el filtro no hace lo esperado.",
          "PHP agrega el `use` automáticamente al detectar que la closure usa `$minimo`.",
        ],
        answer: 1,
        explanation: "Las closures con `function` no ven las variables de afuera salvo que las pidas con `use`. Las arrow functions con `fn` sí las capturan solas: es una de las razones por las que se prefieren para criterios cortos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste `array_filter`. Es solo una de las funciones que PHP trae para transformar arrays sin escribir bucles. En la próxima lección vas a combinar filtrar, transformar, sumar y ordenar para resolver problemas reales en pocas líneas.",
      },
    ],
    keyTakeaways: [
      "Una closure es una función guardada en una variable o pasada como argumento.",
      "`function () use ($x)` captura las variables que eliges; `fn() =>` captura sola las que usa. Ambas copian el valor al crearse.",
      "Una función puede devolver otra función ya configurada.",
      "`strlen(...)` convierte una función existente en closure de forma segura.",
    ],
  },
  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "php-funciones-de-arrays",
    title: "Transformar arrays: filter, map, reduce y ordenar",
    summary: "Filtra, transforma, agrupa y ordena arrays en PHP con array_filter, array_map, array_reduce, array_column y usort, sin caer en las trampas de sort.",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "Funciones y datos",
    objective: "filtrar, transformar, agrupar y ordenar arrays sin bucles manuales y sin las trampas de `sort`.",
    blocks: [
      {
        type: "p",
        text: "Es fin de mes y la dueña de la panadería pregunta: «¿cuánto vendimos en pedidos pagados?, ¿cuánto compró cada cliente?, ¿quiénes son los tres mejores?». Tienes la lista de pedidos. Con bucles y variables auxiliares se puede, pero PHP trae funciones que hacen cada paso en una línea clara.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una línea de producción: una estación descarta lo que no sirve (filtrar), otra le pone etiqueta a cada pieza (transformar), y al final alguien cuenta todo en una planilla (reducir). Cada estación hace una sola cosa, y puedes cambiar una sin tocar las otras.",
      },
      { type: "h2", text: "Filtrar, transformar y sumar" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$pedidos = [
    ['cliente' => 'ana',  'total' => 12000, 'pagado' => true],
    ['cliente' => 'beto', 'total' => 3500,  'pagado' => false],
    ['cliente' => 'ana',  'total' => 6000,  'pagado' => true],
];

$pagados = array_filter($pedidos, fn(array $p) => $p['pagado']);
$totales = array_map(fn(array $p) => $p['total'], $pagados);
echo array_sum($totales);                    // 18000

$clientes = array_column($pedidos, 'cliente');      // ['ana', 'beto', 'ana']
$unicos   = array_values(array_unique($clientes));  // ['ana', 'beto']`,
      },
      {
        type: "p",
        text: "`array_filter` se queda con los que cumplen el criterio. `array_map` aplica una función a cada elemento y devuelve un array nuevo con los resultados. `array_column` saca una sola columna de una lista de mapas. Ninguna modifica el array original: todas devuelven uno nuevo.",
      },
      {
        type: "diagram",
        caption: "Cada paso recibe el resultado del anterior: así se lee el código de arriba.",
        layout: "flow",
        nodes: [
          { label: "3 pedidos" },
          { label: "array_filter", sub: "solo los pagados", highlight: true },
          { label: "array_map", sub: "de pedido a total", highlight: true },
          { label: "array_sum", sub: "suma todo" },
          { label: "18000" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos trampas clásicas. Primera: `array_map` recibe primero la función y después el array; `array_filter`, al revés. Segunda: `array_filter` conserva las claves originales y deja huecos; si vas a devolver el resultado como JSON, pásalo por `array_values`.",
      },
      {
        type: "check",
        question: "Filtras una lista con `array_filter` y te quedan los elementos con claves 0 y 2. Los devuelves con `json_encode` a una app que espera una lista. ¿Qué conviene hacer?",
        options: [
          "Nada, `json_encode` siempre genera listas cuando las claves son números.",
          "Aplicar `array_values` antes, para renumerar las claves desde 0.",
          "Usar `array_map` en lugar de `array_filter`, que conserva las claves.",
        ],
        answer: 1,
        explanation: "Con claves 0 y 2, `json_encode` genera un objeto. `array_values` renumera a 0 y 1 y el JSON sale como lista.",
      },
      { type: "h2", text: "Agrupar con array_reduce" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$porCliente = array_reduce($pedidos, function (array $acc, array $p): array {
    $acc[$p['cliente']] = ($acc[$p['cliente']] ?? 0) + $p['total'];
    return $acc;
}, []);
// ['ana' => 18000, 'beto' => 3500]`,
      },
      {
        type: "term",
        term: "Acumulador",
        definition: "el valor que `array_reduce` va pasando de un elemento al siguiente, como una planilla que se completa de a poco. Empieza con el valor inicial (aquí, `[]`).",
      },
      {
        type: "p",
        text: "`array_reduce` recorre los pedidos y en cada uno actualiza el acumulador: suma el total en la clave del cliente. El `?? 0` resuelve la primera vez que aparece un cliente. Para agrupaciones así, un `foreach` común también es perfectamente válido; elige lo que tu equipo lea mejor.",
      },
      { type: "h2", text: "Ordenar sin sorpresas" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$ranking = $porCliente;
arsort($ranking);              // por valor, de mayor a menor, conserva claves
$top3 = array_slice($ranking, 0, 3, true);

usort($pedidos, fn(array $a, array $b) => $b['total'] <=> $a['total']);
// Empate en total: ordenar por cliente
usort($pedidos, fn($a, $b) => [$b['total'], $a['cliente']] <=> [$a['total'], $b['cliente']]);`,
      },
      {
        type: "p",
        text: "Las funciones de orden **modifican el array que les pasas** y devuelven `true`, no el array ordenado. `sort` ordena valores y renumera; `asort` y `arsort` conservan las claves; `ksort` ordena por clave. Para criterios propios, `usort` recibe una función que compara dos elementos con `<=>`, el operador «nave espacial», que devuelve -1, 0 o 1.",
      },
      {
        type: "check",
        question: "Escribes `$ordenados = sort($precios);` y luego `foreach ($ordenados as $p)`. PHP se queja. ¿Por qué?",
        options: [
          "Porque `sort` no funciona con números decimales y deja el array vacío.",
          "Porque `sort` ordena `$precios` en el lugar y devuelve `true`, no un array.",
          "Porque hace falta `usort` para ordenar listas: `sort` solo ordena por las claves.",
        ],
        answer: 1,
        explanation: "Las funciones de ordenamiento trabajan sobre el array original. Después de `sort($precios)`, el array ordenado es `$precios`. Si necesitas conservar el original, cópialo antes: `$ordenados = $precios; sort($ordenados);`.",
      },
      {
        type: "try",
        prompt: "Con una lista de enteros, calcula la suma, el promedio con dos decimales y el máximo, usando funciones de arrays. ¿Qué harías si la lista viene vacía?",
        answer: "`array_sum($n)`, `array_sum($n) / count($n)` y `max($n)`, mostrando el promedio con `printf('%.2f', ...)`. Con la lista vacía, `count` es 0 (división por cero) y `max([])` lanza un `ValueError`, así que hay que comprobar `$n === []` antes y mostrar un mensaje. Es justo el ejercicio de práctica de esta lección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos datos llegan como texto: líneas de un archivo, nombres con tildes, comentarios de clientes. En la próxima lección vas a ver por qué `strlen('ñ')` devuelve 2 y cómo buscar patrones en texto con expresiones regulares.",
      },
    ],
    keyTakeaways: [
      "`array_filter`, `array_map`, `array_column` y `array_reduce` devuelven arrays nuevos sin tocar el original.",
      "`array_filter` deja huecos en las claves: usa `array_values` antes de convertir a JSON.",
      "`sort`, `arsort` y `usort` ordenan en el lugar y devuelven `true`, no el array.",
      "El operador `<=>` compara dos valores (o dos arrays, para varios criterios) dentro de `usort`.",
    ],
    practice: ["php-suma-promedio-maximo"],
  },
];

export default lessons;
