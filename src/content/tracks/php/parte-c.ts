import type { Lesson } from "../../types";

/** PHP: La web y los datos (resto) y En producción (lecciones 17–24). Ver docs/curriculum/php.md */
const lessons: Lesson[] = [
  // ───────────────────────── 17 ─────────────────────────
  {
    slug: "php-pdo-conectar-y-consultar",
    title: "Bases de datos con PDO y consultas preparadas",
    summary: "Conéctate a MySQL, PostgreSQL o SQLite con PDO bien configurado y consulta datos del usuario con consultas preparadas, sin inyección SQL.",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "La web y los datos",
    objective: "conectarte a una base con PDO bien configurado y consultar datos del usuario sin inyección SQL.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene un buscador de clientes por email. El código arma la consulta pegando lo que escribe el usuario: `\"SELECT * FROM clientes WHERE email = '$email'\"`. Funciona con emails normales. Pero alguien escribe `' OR '1'='1` en el buscador y la página le muestra **todos** los clientes, con sus direcciones y teléfonos.",
      },
      {
        type: "term",
        term: "Inyección SQL",
        definition: "un ataque en el que alguien escribe texto que la base de datos termina interpretando como parte de la consulta, y así lee o borra datos que no debería.",
      },
      {
        type: "term",
        term: "PDO",
        definition: "la forma estándar de PHP para hablar con bases de datos (MySQL, PostgreSQL, SQLite y otras) con una misma API. Los ORMs como Eloquent o Doctrine están construidos sobre PDO.",
      },
      { type: "h2", text: "Una conexión bien configurada" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$pdo = new PDO(
    'mysql:host=127.0.0.1;dbname=tienda;charset=utf8mb4',
    getenv('DB_USER'),
    getenv('DB_PASS'),
    [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ],
);`,
        caption: "Para SQLite o PostgreSQL solo cambia la primera cadena (el DSN): sqlite:tienda.db o pgsql:host=…;dbname=…",
      },
      {
        type: "p",
        text: "La primera cadena (el **DSN**) dice qué motor, dónde está y qué base usar; `utf8mb4` es el UTF-8 completo de MySQL, con emojis incluidos. El usuario y la contraseña se leen de variables de entorno con `getenv`, nunca escritos en el código. Las opciones hacen que los errores lancen excepciones, que las filas lleguen como arrays con nombres de columna y que los valores viajen de verdad separados del SQL (sin que PHP lo simule por su cuenta).",
      },
      { type: "h2", text: "Consultas preparadas: el SQL por un lado, los datos por otro" },
      {
        type: "term",
        term: "Consulta preparada",
        definition: "una consulta SQL con marcadores (`:email` o `?`) en lugar de datos. La base recibe primero el SQL y después los valores, que nunca se interpretan como código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario en papel con casilleros. El banco imprime el texto («Transferir a la cuenta ___ el monto ___») y tú solo completas los casilleros. Escribas lo que escribas en un casillero, no puedes cambiar el texto impreso. Una consulta preparada es ese formulario: el SQL es lo impreso y los datos van en los casilleros.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// MAL: el texto del usuario se pega dentro del SQL
// $pdo->query("SELECT * FROM clientes WHERE email = '$email'");

// BIEN: marcador :email y el valor aparte
$stmt = $pdo->prepare('SELECT id, nombre FROM clientes WHERE email = :email');
$stmt->execute(['email' => $email]);
$cliente = $stmt->fetch();          // un array, o false si no hay filas

$stmt = $pdo->prepare('SELECT id, total FROM pedidos WHERE cliente_id = ? AND total > ?');
$stmt->execute([$cliente['id'], 5000]);
foreach ($stmt as $fila) {
    echo "{$fila['id']}: {$fila['total']}\\n";
}`,
      },
      {
        type: "p",
        text: "`prepare` envía la plantilla con marcadores, y `execute` envía los valores aparte. Con `:nombre` pasas un mapa; con `?`, una lista en orden. `fetch` trae una fila y `fetchAll` todas; recorrer `$stmt` con `foreach` trae una por vez, sin cargar todo en memoria. Si el email es `' OR '1'='1`, la base simplemente busca a alguien con ese email raro y no encuentra a nadie.",
      },
      {
        type: "check",
        question: "Un compañero «protege» la consulta escapando las comillas con `addslashes($email)` y sigue concatenando. ¿Qué le dices?",
        options: [
          "Que está bien: escapar las comillas es suficiente, porque sin comillas no se puede cerrar el texto del SQL.",
          "Que use una consulta preparada: escapar a mano falla en casos borde y es fácil olvidarlo en un lugar.",
          "Que es mejor validar el email con una expresión regular estricta y después concatenarlo sin escapar.",
        ],
        answer: 1,
        explanation: "Las consultas preparadas separan SQL y datos por diseño, sin depender de que cada persona escape bien cada valor. Validar el formato ayuda, pero no reemplaza a los marcadores.",
      },
      { type: "h2", text: "Lo que los marcadores no cubren" },
      {
        type: "p",
        text: "Los marcadores sirven para **valores**, no para nombres de columnas, tablas ni el `ASC`/`DESC` de un `ORDER BY`. Si el usuario elige por qué columna ordenar, compara su elección con una lista de opciones permitidas. Y para un `IN (...)` con varios valores, genera un `?` por cada uno.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
$permitidas = ['nombre', 'creado_en'];
$orden = in_array($_GET['orden'] ?? '', $permitidas, true) ? $_GET['orden'] : 'creado_en';
$stmt = $pdo->query("SELECT id, nombre FROM clientes ORDER BY $orden");

$ids = [3, 8, 15];
$marcas = implode(',', array_fill(0, count($ids), '?'));   // "?,?,?"
$stmt = $pdo->prepare("SELECT * FROM productos WHERE id IN ($marcas)");
$stmt->execute($ids);`,
      },
      {
        type: "try",
        prompt: "Tienes un listado con `?categoria=panes&pagina=2`. Escribe en palabras cómo armarías la consulta segura, incluyendo el `LIMIT` y el `OFFSET` de la paginación.",
        answer: "La categoría va con marcador: `WHERE categoria = :categoria`. La página se valida como entero positivo con `filter_var(..., FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]])` y se calcula `$offset = ($pagina - 1) * 20`. Como desactivamos la emulación de preparadas, `LIMIT :limite OFFSET :offset` funciona pasando enteros con `bindValue(':offset', $offset, PDO::PARAM_INT)`.",
      },
      {
        type: "check",
        question: "Un buscador deja elegir la dirección del orden con `?dir=asc`. ¿Cuál es la forma segura?",
        options: [
          "`ORDER BY nombre :dir` con un marcador, así el valor nunca se mezcla con el SQL de la consulta.",
          "Aceptar solo `'ASC'` o `'DESC'` con una lista permitida, y usar `'ASC'` si llega otra cosa.",
          "Concatenar `$_GET['dir']` después de pasarlo a mayúsculas y quitarle los espacios de los bordes.",
        ],
        answer: 1,
        explanation: "Los marcadores solo valen para valores, así que `:dir` no funciona ahí. La salida segura es una lista permitida: lo que no está en la lista nunca llega al SQL.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Leer es la mitad. Cuando creas un pedido tienes que descontar stock, guardar el pedido y sus líneas: varias escrituras que deben salir todas bien o ninguna. Eso es una transacción, y la vas a ver en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Configura PDO con `ERRMODE_EXCEPTION`, `FETCH_ASSOC`, `utf8mb4` y credenciales desde el entorno.",
      "Nunca concatenes datos del usuario en el SQL: usa consultas preparadas con `:nombre` o `?`.",
      "Los marcadores son para valores; columnas y direcciones de orden se eligen de una lista permitida.",
      "Recorre el resultado con `foreach` para no cargar miles de filas en memoria.",
    ],
  },
  // ───────────────────────── 18 ─────────────────────────
  {
    slug: "php-transacciones-con-pdo",
    title: "Transacciones: todo o nada",
    summary: "Agrupa escrituras en transacciones con PDO: beginTransaction, commit y rollBack, bloqueo de filas con FOR UPDATE y updates condicionales.",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "La web y los datos",
    objective: "agrupar escrituras en una transacción, deshacerla ante errores y evitar condiciones de carrera.",
    blocks: [
      {
        type: "p",
        text: "Al confirmar una compra, tu código descuenta el stock de las medialunas y después guarda el pedido. Un día la base se corta justo entre las dos operaciones: el stock bajó, pero el pedido no existe. Las medialunas «desaparecieron» del inventario y nadie sabe por qué.",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de operaciones sobre la base de datos que se aplican todas juntas o no se aplica ninguna. Si algo falla en el medio, se deshace todo lo hecho.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una transferencia bancaria: sacar dinero de una cuenta y ponerla en otra. Si el banco hiciera solo la primera mitad, el dinero se evaporaría. El banco garantiza que pasan las dos cosas o ninguna. Eso mismo te da una transacción con tus tablas.",
      },
      { type: "h2", text: "El patrón seguro" },
      {
        type: "code",
        lang: "php",
        code: `function confirmarCompra(PDO $pdo, int $productoId, int $cantidad, int $clienteId): int
{
    $pdo->beginTransaction();
    try {
        $pdo->prepare('UPDATE productos SET stock = stock - ? WHERE id = ?')->execute([$cantidad, $productoId]);
        $pdo->prepare('INSERT INTO pedidos (cliente_id, producto_id, cantidad) VALUES (?, ?, ?)')
            ->execute([$clienteId, $productoId, $cantidad]);
        $id = (int) $pdo->lastInsertId();
        $pdo->commit();
        return $id;
    } catch (Throwable $e) {
        $pdo->rollBack();
        throw $e;
    }
}`,
      },
      {
        type: "p",
        text: "`beginTransaction` abre la transacción. Las escrituras quedan «en borrador» hasta el `commit`, que las confirma todas juntas. Si cualquier cosa lanza una excepción, el `catch` llama a `rollBack`, que deshace todo, y vuelve a lanzar el error para que no pase en silencio. `lastInsertId` devuelve el id que la base asignó al pedido.",
      },
      {
        type: "diagram",
        caption: "Dentro de la transacción nada es definitivo hasta el commit; ante un error, rollBack deja todo como estaba.",
        layout: "flow",
        nodes: [
          { label: "beginTransaction" },
          { label: "Descontar stock", sub: "en borrador" },
          { label: "Guardar pedido", sub: "en borrador" },
          { label: "commit", sub: "todo queda guardado", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Dentro del `try`, el `INSERT` del pedido falla porque el cliente no existe. ¿Qué pasa con el stock que ya se había descontado?",
        options: [
          "Queda descontado, porque esa línea ya se ejecutó y el `UPDATE` se guardó al instante.",
          "Se restaura: el `rollBack` del `catch` deshace todas las escrituras de la transacción.",
          "Depende de si el motor es MySQL o PostgreSQL, porque solo uno de los dos deshace los `UPDATE`.",
        ],
        answer: 1,
        explanation: "Eso es lo que garantiza la transacción: o se confirman todas las escrituras con `commit`, o `rollBack` las deshace todas. El motor no importa, siempre que use tablas transaccionales (en MySQL, InnoDB, el predeterminado).",
      },
      { type: "h2", text: "Dos compras al mismo tiempo" },
      {
        type: "p",
        text: "Queda un problema sutil. Queda 1 budín y dos clientes compran en el mismo segundo. Si tu código primero **lee** el stock, ve que hay 1 y recién después lo descuenta, las dos peticiones pueden leer 1 a la vez y vender dos budines que no existen. Esto se llama **condición de carrera**.",
      },
      {
        type: "term",
        term: "Condición de carrera",
        definition: "un error que aparece cuando dos procesos usan el mismo dato al mismo tiempo y el resultado depende de quién llega primero.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// Opción 1: descontar solo si alcanza, y comprobar cuántas filas cambiaron
$stmt = $pdo->prepare('UPDATE productos SET stock = stock - ? WHERE id = ? AND stock >= ?');
$stmt->execute([$cantidad, $productoId, $cantidad]);
if ($stmt->rowCount() === 0) {
    throw new RuntimeException('Sin stock suficiente');
}

// Opción 2: bloquear la fila mientras dura la transacción
$stmt = $pdo->prepare('SELECT stock FROM productos WHERE id = ? FOR UPDATE');
$stmt->execute([$productoId]);
$stock = (int) $stmt->fetchColumn();`,
      },
      {
        type: "p",
        text: "La opción 1 deja que la base haga la comprobación y el descuento en una sola operación: `rowCount` dice cuántas filas cambió, y 0 significa que no alcanzaba. La opción 2, `FOR UPDATE`, bloquea la fila: la segunda compra espera hasta que la primera haga `commit` o `rollBack`, y recién entonces lee el stock actualizado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las transacciones deben ser cortas. No llames a una API de pagos ni envíes correos dentro de una transacción abierta: mientras esperas, las filas bloqueadas frenan a todas las demás compras. Primero cobra, después abre la transacción y guarda.",
      },
      {
        type: "try",
        prompt: "Piensa cómo implementarías «deshacer» en un almacén clave-valor en memoria con transacciones que pueden anidarse (`BEGIN` dentro de otro `BEGIN`). ¿Qué guardarías al abrir cada una?",
        answer: "Una idea: una pila de transacciones. Al hacer `BEGIN`, apilas un registro vacío. Antes de cada cambio, si la clave todavía no está en el registro de la transacción actual, guardas su valor anterior (o que no existía). `ROLLBACK` restaura los valores del registro de arriba y lo desapila; `COMMIT` vacía la pila. Es justo el ejercicio de práctica de esta lección.",
      },
      {
        type: "check",
        question: "¿Cuál de estas operaciones conviene sacar **fuera** de la transacción?",
        options: [
          "El `UPDATE` que descuenta stock, porque bloquea filas que otros usuarios quieren.",
          "La llamada HTTP a la pasarela de pagos, que puede tardar varios segundos.",
          "El `INSERT` del pedido, que conviene hacer después del `commit` para que sea más rápido.",
        ],
        answer: 1,
        explanation: "Lo que va dentro son las escrituras que deben ser atómicas entre sí. Una llamada lenta a otro servicio mantiene la transacción abierta y las filas bloqueadas, frenando al resto de los usuarios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya guarda datos de forma segura. Falta saber **quién** está usando la app: que el carrito de Marta no se mezcle con el de Beto y que el usuario siga logueado al pasar de página. Eso lo resuelven las sesiones y las cookies.",
      },
    ],
    keyTakeaways: [
      "Una transacción aplica todas sus escrituras con `commit` o ninguna con `rollBack`.",
      "Patrón seguro: `beginTransaction`, escrituras, `commit`; en el `catch`, `rollBack` y relanzar.",
      "Evita condiciones de carrera con un `UPDATE ... WHERE stock >= ?` y `rowCount`, o con `FOR UPDATE`.",
      "Mantén las transacciones cortas: nada de llamadas lentas a otros servicios dentro.",
    ],
    practice: ["php-almacen-con-transacciones"],
  },
  // ───────────────────────── 19 ─────────────────────────
  {
    slug: "php-sesiones-y-cookies",
    title: "Sesiones y cookies",
    summary: "Recuerda usuarios entre peticiones en PHP: cookies con HttpOnly, Secure y SameSite, sesiones seguras, session_regenerate_id y sesiones con varios servidores.",
    skillId: "php",
    level: "intermedio",
    minutes: 8,
    module: "La web y los datos",
    objective: "recordar a un usuario entre peticiones con sesiones y cookies seguras, y prevenir la fijación de sesión.",
    blocks: [
      {
        type: "p",
        text: "Marta inicia sesión en la tienda y pasa a la página del carrito. Como cada petición empieza de cero, PHP no tiene idea de que es ella: para el servidor es una visita nueva. Hace falta una forma de que el navegador diga «soy la misma persona de hace un rato» en cada petición.",
      },
      {
        type: "term",
        term: "Cookie",
        definition: "un dato chico que el servidor pide guardar al navegador, y que el navegador devuelve solo en cada petición siguiente al mismo sitio.",
      },
      {
        type: "term",
        term: "Sesión",
        definition: "datos de un visitante que se guardan en el servidor (quién es, qué tiene en el carrito). El navegador solo guarda, en una cookie, el identificador que los encuentra.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el guardarropa de un teatro. Dejas tu abrigo y te dan un ticket con un número. El abrigo queda adentro (la sesión, en el servidor) y tú solo llevas el ticket (la cookie). Quien tenga el ticket puede retirar el abrigo, por eso el ticket hay que cuidarlo.",
      },
      { type: "h2", text: "Cómo funcionan las sesiones" },
      {
        type: "code",
        lang: "php",
        code: `<?php
session_start([
    'cookie_secure'   => true,    // solo viaja por HTTPS
    'cookie_httponly' => true,    // JavaScript no puede leerla
    'cookie_samesite' => 'Lax',   // no se envía en la mayoría de pedidos desde otros sitios
    'use_strict_mode' => true,    // rechaza identificadores que el servidor no creó
]);

function iniciarSesion(int $usuarioId): void
{
    session_regenerate_id(true);  // identificador nuevo al loguearse
    $_SESSION['usuario_id'] = $usuarioId;
}

$usuarioId = $_SESSION['usuario_id'] ?? null;`,
      },
      {
        type: "p",
        text: "`session_start` busca la cookie de sesión (por defecto `PHPSESSID`). Si existe, carga los datos guardados en `$_SESSION`; si no, crea un identificador aleatorio nuevo y envía la cookie. Lo que guardes en `$_SESSION` estará disponible en las próximas peticiones de esa persona. Al final de cada petición, PHP guarda los cambios.",
      },
      {
        type: "compare",
        caption: "Para qué sirve cada opción de la cookie",
        columns: ["Opción", "Te protege de"],
        rows: [
          { label: "Secure", values: ["Solo se envía por HTTPS", "Que alguien en un wifi público la lea en el camino"] },
          { label: "HttpOnly", values: ["JavaScript no puede leerla", "Que un script inyectado en tu página (XSS, lo verás pronto) robe la sesión"] },
          { label: "SameSite=Lax", values: ["No viaja en formularios enviados desde otros sitios", "Que otro sitio envíe formularios en nombre del usuario (CSRF)"] },
        ],
      },
      {
        type: "check",
        question: "¿Por qué se llama a `session_regenerate_id(true)` justo al iniciar sesión?",
        options: [
          "Para que la sesión dure más tiempo: el identificador nuevo arranca con el vencimiento en cero.",
          "Para que un identificador que un atacante consiguió o plantó antes del login deje de servir.",
          "Para borrar el carrito de compras y los datos que el visitante guardó antes de identificarse.",
        ],
        answer: 1,
        explanation: "Ese ataque se llama fijación de sesión: el atacante hace que la víctima use un identificador que él conoce y espera a que se loguee. Cambiar el identificador al loguearse (y al cambiar de permisos) lo vuelve inútil.",
      },
      { type: "h2", text: "Cookies propias y lo que nunca guardar en ellas" },
      {
        type: "code",
        lang: "php",
        code: `<?php
setcookie('tema', 'oscuro', [
    'expires'  => time() + 60 * 60 * 24 * 365,   // un año
    'path'     => '/',
    'secure'   => true,
    'httponly' => true,
    'samesite' => 'Lax',
]);
$tema = $_COOKIE['tema'] ?? 'claro';   // lo manda el cliente: no es confiable`,
      },
      {
        type: "p",
        text: "`setcookie` guarda una cookie propia, por ejemplo una preferencia de diseño. Como viaja en las cabeceras, debes llamarla antes de imprimir nada, igual que `header`. El usuario puede editar cualquier cookie desde su navegador: sirve para preferencias, nunca para decisiones de seguridad.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca guardes en una cookie algo como `es_admin=1` o el precio del carrito. Cualquiera puede cambiarlo. Lo que importa va en la sesión, del lado del servidor, o en la base de datos.",
      },
      { type: "h2", text: "Cuando hay varios servidores" },
      {
        type: "p",
        text: "Por defecto, PHP guarda las sesiones en archivos del servidor. Si tienes dos servidores detrás de un balanceador (el programa que reparte las visitas entre ellos), Marta puede iniciar sesión en uno y caer en el otro en la siguiente petición, donde su sesión no existe. La solución habitual es guardar las sesiones en **Redis** (una base de datos en memoria muy rápida) o en tu base de datos, compartidas por todos los servidores.",
      },
      {
        type: "try",
        prompt: "Tu página hace cuatro pedidos en segundo plano desde JavaScript (AJAX) al mismo tiempo y notas que se atienden uno detrás de otro. Pista: PHP bloquea el archivo de la sesión mientras la petición la tiene abierta. ¿Qué harías en los pedidos que solo leen la sesión?",
        answer: "Abrir la sesión en modo lectura con `session_start(['read_and_close' => true])`, o llamar a `session_write_close()` apenas termines de usarla. Así el bloqueo se libera enseguida y las otras peticiones no esperan.",
      },
      {
        type: "check",
        question: "Para cerrar sesión, ¿qué es lo más completo?",
        options: [
          "Borrar la cookie en el navegador con JavaScript y redirigir a la página de inicio.",
          "Vaciar `$_SESSION`, llamar a `session_destroy()` y expirar la cookie de sesión.",
          "Esperar a que la sesión venza sola según el tiempo configurado en `php.ini`.",
        ],
        answer: 1,
        explanation: "Hay que eliminar los datos del servidor y también el identificador del navegador. Además, la cookie de sesión es HttpOnly, así que JavaScript ni siquiera puede borrarla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las opciones de las cookies ya te protegen de parte de los ataques. En el próximo módulo vas a ver los dos ataques web más comunes, XSS y CSRF, y cómo se defiende una app PHP de ellos en cada página y cada formulario.",
      },
    ],
    keyTakeaways: [
      "La sesión guarda los datos en el servidor; el navegador solo lleva el identificador en una cookie.",
      "Configura las cookies con `Secure`, `HttpOnly` y `SameSite`, y activa `use_strict_mode`.",
      "Llama a `session_regenerate_id(true)` al iniciar sesión para prevenir la fijación de sesión.",
      "No confíes en el contenido de las cookies; con varios servidores, guarda sesiones en Redis o en la base.",
    ],
  },
  // ───────────────────────── 20 ─────────────────────────
  {
    slug: "php-seguridad-xss-y-csrf",
    title: "Seguridad web: XSS y CSRF",
    summary: "Defiende tu app PHP de XSS escapando la salida según el contexto, y de CSRF con tokens verificados con hash_equals y cookies SameSite.",
    skillId: "php",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "escapar la salida según el contexto y proteger formularios con tokens CSRF.",
    blocks: [
      {
        type: "p",
        text: "La tienda permite dejar reseñas. Alguien escribe como reseña `<script>` seguido de código que manda las cookies a su servidor. Tu página imprime la reseña tal cual y, desde entonces, cada persona que abre ese producto ejecuta el script del atacante en su propio navegador.",
      },
      {
        type: "term",
        term: "XSS (Cross-Site Scripting)",
        definition: "un ataque en el que un texto del atacante se imprime en tu página como HTML y el navegador de otras personas lo ejecuta como código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cartel de anuncios de un club donde cualquiera puede dejar notas. Si el encargado pega las notas tal cual, alguien puede pegar una que diga «Por orden de la comisión, dejen las llaves en la portería». Escapar es pegar cada nota dentro de un sobre transparente que dice «esto lo escribió un visitante»: se lee, pero no se confunde con una orden.",
      },
      { type: "h2", text: "Escapar al imprimir" },
      {
        type: "code",
        lang: "php",
        code: `<?php
function e(string $texto): string
{
    return htmlspecialchars($texto, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
?>
<p class="resena"><?= e($resena) ?></p>
<input name="nombre" value="<?= e($nombre) ?>">
<script>
  const config = <?= json_encode($config, JSON_HEX_TAG | JSON_HEX_AMP | JSON_THROW_ON_ERROR) ?>;
</script>`,
        caption: "Cada contexto tiene su forma de escapar: HTML y atributos con htmlspecialchars, JavaScript con json_encode.",
      },
      {
        type: "p",
        text: "`htmlspecialchars` convierte `<`, `>`, `&` y las comillas en entidades como `&lt;`, que el navegador muestra como texto pero no ejecuta. `ENT_QUOTES` escapa también las comillas simples, clave dentro de atributos. La regla es escapar **al imprimir**, justo en el lugar donde el dato entra al HTML, y según el contexto: no es lo mismo HTML que JavaScript o una URL.",
      },
      {
        type: "list",
        items: [
          "Los motores de plantillas como Blade y Twig escapan por defecto. No desactives ese escape (`{!! !!}`, `|raw`) con datos de usuarios.",
          "Un enlace con `href=\"javascript:...\"` pasa intacto por `htmlspecialchars`: valida que las URLs empiecen con `https://` o `http://`.",
          "Si debes permitir HTML (un editor de texto enriquecido), límpialo con una librería como HTML Purifier o el HtmlSanitizer de Symfony.",
        ],
      },
      {
        type: "check",
        question: "Un compañero propone limpiar los comentarios **al guardarlos**, quitando la palabra `<script>`, y después imprimirlos sin escapar. ¿Cuál es el problema?",
        options: [
          "Ninguno: quitar `<script>` al guardar es la forma estándar, porque sin esa etiqueta el navegador no ejecuta nada.",
          "Hay muchas otras formas de ejecutar código (`<img onerror=...>`, atributos) y el dato cambia de contexto: hay que escapar al imprimir.",
          "Que guardar comentarios sin `<script>` ocupa más espacio en la base y conviene hacerlo al imprimir.",
        ],
        answer: 1,
        explanation: "Las listas negras siempre se quedan cortas: hay decenas de variantes. Escapar en la salida convierte cualquier texto en texto inofensivo, sin importar qué contenga. Validar la entrada ayuda, pero no reemplaza al escape.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Agrega una cabecera **Content-Security-Policy** que solo permita scripts de tu propio dominio. Si algún escape falla, el navegador igual se niega a ejecutar el script inyectado: es una segunda línea de defensa.",
      },
      { type: "h2", text: "CSRF: pedidos que el usuario no hizo" },
      {
        type: "term",
        term: "CSRF (Cross-Site Request Forgery)",
        definition: "un ataque en el que otra página hace que el navegador de un usuario logueado envíe un formulario a tu sitio, aprovechando que sus cookies viajan solas.",
      },
      {
        type: "p",
        text: "Marta está logueada en tu tienda y abre un sitio malicioso. Ese sitio tiene un formulario oculto que se envía solo a `tutienda.com/cuenta/email`, con el email del atacante. El navegador de Marta adjunta su cookie de sesión y tu servidor cree que fue ella. La defensa: un **token** secreto en cada formulario que el otro sitio no puede conocer.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
$_SESSION['csrf'] ??= bin2hex(random_bytes(32));   // un token por sesión
// El formulario lo incluye en un campo oculto _token, escapado con e()

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['_token'] ?? '';
    if (!is_string($token) || !hash_equals($_SESSION['csrf'], $token)) {
        http_response_code(403);
        exit('Formulario vencido o inválido. Recarga la página.');
    }
}`,
      },
      {
        type: "p",
        text: "El token es aleatorio y vive en la sesión. Tu formulario lo incluye como campo oculto; el sitio atacante no puede leerlo, así que su formulario llega sin token o con uno incorrecto. `hash_equals` compara en tiempo constante, para no dar pistas por cuánto tarda la comparación. Laravel y Symfony traen esta protección lista.",
      },
      {
        type: "try",
        prompt: "Tu panel tiene un enlace `GET /pedidos/borrar?id=15`. ¿Por qué es peligroso frente a CSRF y cómo lo cambiarías?",
        answer: "Cualquier página puede hacer que el navegador visite esa URL, por ejemplo con una imagen `<img src=\"https://tutienda.com/pedidos/borrar?id=15\">`, y la cookie de sesión viaja sola. Las acciones que cambian datos deben usar POST (o DELETE) con token CSRF. GET solo debería leer.",
      },
      {
        type: "check",
        question: "Si ya usas cookies `SameSite=Lax`, ¿sigue valiendo la pena el token CSRF?",
        options: [
          "No, SameSite lo resuelve todo: con `Lax` la cookie nunca viaja en peticiones que vienen de otro sitio.",
          "Sí: SameSite ayuda, pero el token es la defensa principal y cubre casos como subdominios o navegadores viejos.",
          "No, porque el token CSRF solo sirve en peticiones GET, que son las únicas que cambian datos.",
        ],
        answer: 1,
        explanation: "Las defensas se suman. `SameSite` reduce mucho el riesgo, pero hay situaciones en que la cookie igual viaja. El token verificado en el servidor no depende del navegador.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Escapar la salida y verificar tokens protege tus páginas. Pero ¿qué pasa si alguien roba tu base de datos? En la próxima lección vas a ver cómo guardar contraseñas para que, aun así, no se puedan usar, y cómo configurar PHP para no regalar información.",
      },
    ],
    keyTakeaways: [
      "XSS se evita escapando al imprimir, según el contexto: `htmlspecialchars` para HTML y `json_encode` para JavaScript.",
      "No desactives el escape de tus plantillas con datos de usuarios; una CSP es la segunda línea de defensa.",
      "CSRF se evita con un token aleatorio por sesión en cada formulario, verificado con `hash_equals`.",
      "Las acciones que cambian datos van por POST, nunca por GET.",
    ],
  },
  // ───────────────────────── 21 ─────────────────────────
  {
    slug: "php-contrasenas-y-configuracion-segura",
    title: "Contraseñas, secretos y configuración segura",
    summary: "Guarda contraseñas con password_hash y password_verify, genera tokens con random_bytes y endurece la configuración de una app PHP en producción.",
    skillId: "php",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "guardar contraseñas con `password_hash`, generar tokens seguros y endurecer la configuración de una app PHP.",
    blocks: [
      {
        type: "p",
        text: "Una tienda pequeña sufre una filtración: alguien se lleva una copia de la tabla de usuarios. Si las contraseñas estaban guardadas tal cual, el atacante ya puede entrar a todas las cuentas, y como mucha gente repite contraseñas, probablemente también a sus correos y bancos.",
      },
      {
        type: "term",
        term: "Hash de contraseña",
        definition: "el resultado de pasar una contraseña por una función que no se puede revertir. Se guarda el hash, no la contraseña; para verificar, se calcula el hash de lo que escribe el usuario y se comparan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una picadora de carne. Con la carne puedes hacer siempre la misma picada, pero con la carne picada no puedes reconstruir el trozo original. Además, una buena función de contraseñas es una picadora **lenta** a propósito: para ti, verificar un login tarda una fracción de segundo; para un atacante que prueba millones de contraseñas, se vuelve carísimo.",
      },
      { type: "h2", text: "password_hash y password_verify" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// Al registrarse
$hash = password_hash($password, PASSWORD_DEFAULT);
// guarda $hash en una columna VARCHAR(255)

// Al iniciar sesión
if (password_verify($intento, $hashGuardado)) {
    if (password_needs_rehash($hashGuardado, PASSWORD_DEFAULT)) {
        $nuevo = password_hash($intento, PASSWORD_DEFAULT);   // actualizar en la BD
    }
    // login correcto
}`,
      },
      {
        type: "p",
        text: "`password_hash` elige un algoritmo lento y seguro, y agrega una **sal**: un valor aleatorio distinto para cada usuario, así dos personas con la misma contraseña tienen hashes diferentes. Todo queda dentro del mismo string. `password_verify` compara de forma segura, y `password_needs_rehash` te avisa si conviene actualizar el hash a un algoritmo o costo más nuevo.",
      },
      {
        type: "check",
        question: "Un compañero guarda las contraseñas con `hash('sha256', $password)` porque «SHA-256 es seguro». ¿Qué le dices?",
        options: [
          "Que está bien: SHA-256 no se puede revertir, así que nadie puede obtener la contraseña a partir del hash.",
          "Que SHA-256 es rápido a propósito y sin sal: se prueban miles de millones por segundo. Va `password_hash`.",
          "Que use `md5`, que es más corto y ocupa menos en la base, y aplique dos veces el hash para reforzarlo.",
        ],
        answer: 1,
        explanation: "SHA-256 sirve para verificar archivos, no para contraseñas: su velocidad juega a favor del atacante. `md5` y `sha1` son todavía peores. `password_hash` usa algoritmos lentos diseñados para este caso (bcrypt hoy, Argon2 si tu PHP lo soporta).",
      },
      { type: "h2", text: "Tokens y valores aleatorios" },
      {
        type: "p",
        text: "Para enlaces de recuperación de contraseña, tokens CSRF o códigos de invitación necesitas valores imposibles de adivinar. Usa `random_bytes` (y `bin2hex` para convertirlo a texto) o `random_int` para números. `rand`, `mt_rand` y `uniqid` son predecibles: no sirven para nada relacionado con seguridad.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
$token = bin2hex(random_bytes(32));   // 64 caracteres hexadecimales
$codigo = random_int(100000, 999999); // código numérico de 6 dígitos
// Guarda en la BD solo el hash del token, con fecha de vencimiento:
$hashToken = hash('sha256', $token);`,
        caption: "Para tokens largos y aleatorios, un hash rápido como SHA-256 sí alcanza: no hay forma de probar todas las combinaciones.",
      },
      { type: "h2", text: "Configuración que no regala información" },
      {
        type: "list",
        items: [
          "En producción: `display_errors=Off` y `log_errors=On`. Los errores van al log, nunca a la pantalla del visitante.",
          "Solo la carpeta `public/` debe ser accesible por la web; `vendor/`, `.env` y tu código, nunca.",
          "Secretos (claves de API, contraseña de la base) en variables de entorno o un gestor de secretos, jamás en el repositorio.",
          "Subidas de archivos: verifica el tipo real con `finfo`, renómbralas y guárdalas fuera de `public/`.",
          "Nunca uses `unserialize` con datos de usuarios: puede crear objetos peligrosos. Usa JSON.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un clásico de principiante: subir el archivo `.env` al repositorio «solo un momento». Aunque lo borres después, queda en el historial de Git. Si pasa, cambia todas las claves que contenía, no solo el archivo.",
      },
      {
        type: "try",
        prompt: "Revisa mentalmente este login: compara `md5($password)` con la base, muestra «el usuario no existe» o «contraseña incorrecta» según el caso, y no limita los intentos. Anota tres mejoras.",
        answer: "1) Cambiar a `password_hash` y `password_verify` (y migrar los hashes viejos en el próximo login exitoso). 2) Responder siempre el mismo mensaje, como «email o contraseña incorrectos», para no revelar qué emails están registrados. 3) Limitar los intentos por usuario y por IP (por ejemplo, con un contador en Redis) para frenar ataques de fuerza bruta.",
      },
      {
        type: "check",
        question: "En producción, una página falla y muestra al visitante la ruta completa del archivo y parte de la consulta SQL. ¿Qué configuración está mal?",
        options: [
          "`memory_limit` es muy bajo y PHP vuelca el estado completo al quedarse sin memoria.",
          "`display_errors` está activado: en producción va en `Off` y los errores, al log.",
          "Falta `strict_types` en ese archivo, que es lo que oculta los detalles de los errores.",
        ],
        answer: 1,
        explanation: "Mostrar errores ayuda a desarrollar, pero en producción le da al atacante un mapa de tu sistema. Con `display_errors=Off` y `log_errors=On`, el visitante ve una página genérica y tú tienes el detalle en el log.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya se defiende. Para cambiarla sin miedo a romper algo, necesitas una red de seguridad que revise todo en segundos: los tests automáticos. Eso es lo que vas a construir en la próxima lección, con PHPUnit.",
      },
    ],
    keyTakeaways: [
      "Guarda contraseñas con `password_hash` y verifica con `password_verify`; nunca con `md5`, `sha1` ni `sha256`.",
      "Para tokens y códigos usa `random_bytes` o `random_int`, nunca `rand` ni `uniqid`.",
      "En producción, `display_errors=Off`; solo `public/` es accesible y los secretos viven fuera del repositorio.",
      "No uses `unserialize` con datos externos y valida las subidas de archivos por su contenido.",
    ],
  },
  // ───────────────────────── 22 ─────────────────────────
  {
    slug: "php-testing-con-phpunit",
    title: "Tests con PHPUnit y análisis estático",
    summary: "Escribe tests en PHP con PHPUnit: assertSame, data providers, stubs y mocks, tests de integración, y suma PHPStan para atrapar errores sin ejecutar.",
    skillId: "php",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests con PHPUnit (data providers y dobles de prueba) y sumar PHPStan para atrapar errores sin ejecutar el código.",
    blocks: [
      {
        type: "p",
        text: "Cambias el cálculo de descuentos para una promoción de fin de semana. Pruebas a mano el carrito y funciona. El lunes descubres que rompiste el cálculo de envío, que usaba la misma función. Probar a mano todo cada vez es imposible; necesitas que una máquina lo haga por ti en segundos.",
      },
      {
        type: "term",
        term: "Test automático",
        definition: "un pequeño programa que ejecuta una parte de tu código con datos conocidos y comprueba que el resultado sea el esperado. Si algo cambia, te avisa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la lista de control de un piloto antes de despegar: no confía en la memoria, revisa punto por punto cada vez. Los tests son esa lista para tu código, y la recorres en segundos antes de cada despliegue.",
      },
      { type: "h2", text: "Tu primer test" },
      {
        type: "code",
        lang: "php",
        code: `<?php
use PHPUnit\\Framework\\TestCase;
final class ProductoTest extends TestCase
{
    public function test_aplica_el_descuento(): void
    {
        $budin = new Producto('budín', 350000);
        $this->assertSame(280000, $budin->conDescuento(0.20)->precioCentavos);
    }
    public function test_rechaza_precios_negativos(): void
    {
        $this->expectException(InvalidArgumentException::class);
        new Producto('budín', -1);
    }
}`,
      },
      {
        type: "p",
        text: "Instala PHPUnit con `composer require --dev phpunit/phpunit` y ejecuta `vendor/bin/phpunit`. Cada método público cuyo nombre empieza con `test` es un test (también puedes marcarlo con el atributo `#[Test]`). El patrón es: preparar los datos, ejecutar la acción y comprobar. `assertSame` compara con `===`; `expectException` dice que el código siguiente **debe** lanzar esa excepción. El nombre del test describe el comportamiento, no el método.",
      },
      {
        type: "check",
        question: "¿Por qué los equipos prefieren `assertSame` a `assertEquals`?",
        options: [
          "Porque `assertSame` es más rápido y los tests grandes terminan antes en el pipeline.",
          "Porque `assertEquals` compara con `==` y puede aceptar `'280000'` en lugar de `280000`.",
          "Porque `assertEquals` ya no existe en las versiones actuales de PHPUnit y da error.",
        ],
        answer: 1,
        explanation: "Como viste con las comparaciones, `==` convierte tipos. `assertSame` exige el mismo valor y tipo, así que detecta, por ejemplo, que una función devuelve un string donde esperabas un número.",
      },
      { type: "h2", text: "Muchos casos, un solo test" },
      {
        type: "code",
        lang: "php",
        code: `<?php
use PHPUnit\\Framework\\Attributes\\DataProvider;

#[DataProvider('envios')]
public function test_calcula_el_envio(int $total, int $esperado): void
{
    $this->assertSame($esperado, costoEnvio($total));
}

public static function envios(): iterable
{
    yield 'pedido chico'  => [5000, 1800];
    yield 'pedido medio'  => [15000, 900];
    yield 'envío gratis'  => [20000, 0];
}`,
      },
      {
        type: "p",
        text: "Un **data provider** es un método estático que entrega casos: PHPUnit corre el test una vez por cada uno, y si falla te dice cuál («envío gratis»). Incluye siempre los bordes, como exactamente 20.000, que es donde suelen esconderse los errores.",
      },
      { type: "h2", text: "Dobles de prueba y tests de integración" },
      {
        type: "term",
        term: "Doble de prueba",
        definition: "un objeto que reemplaza a una dependencia real en un test, como una pasarela de pagos falsa. Un stub devuelve respuestas fijas; un mock además verifica cómo lo llamaron.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
public function test_marca_rechazado_si_el_pago_falla(): void
{
    $pago = $this->createStub(MedioDePago::class);
    $pago->method('cobrar')->willReturn(false);

    $checkout = new Checkout($pago);

    $this->assertSame('rechazado', $checkout->confirmar(5000, 'P-1'));
}`,
      },
      {
        type: "p",
        text: "Como `Checkout` recibe un `MedioDePago` por constructor, en el test le pasas un stub que siempre rechaza. Así pruebas el caso «pago rechazado» sin tocar la pasarela real. Pero los dobles no detectan un SQL mal escrito: para repositorios y consultas escribe **tests de integración** contra una base real, como SQLite en memoria o el mismo motor de producción en un contenedor.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Abusar de los mocks ata los tests a cómo está escrito el código: cambias un detalle interno y se rompen veinte tests aunque todo funcione. Usa dobles en las fronteras (pagos, correo, reloj, APIs externas), no para cada clase.",
      },
      { type: "h2", text: "PHPStan: errores sin ejecutar nada" },
      {
        type: "p",
        text: "**PHPStan** lee tu código sin ejecutarlo y encuentra métodos que no existen, tipos que no encajan y `null` sin contemplar. Se instala con Composer y se corre con `vendor/bin/phpstan analyse src`. Tiene niveles de exigencia: empieza bajo y súbelo de a poco. En proyectos viejos, un *baseline* guarda los errores existentes para frenar solo los nuevos.",
      },
      {
        type: "try",
        prompt: "Piensa en `costoEnvio(int $total): int` con las reglas de envío de la lección de decisiones (gratis desde 20.000, 900 desde 10.000, 1.800 si no). ¿Qué casos pondrías en el data provider?",
        answer: "Un caso de cada tramo y, sobre todo, los bordes: 0, 9.999 (1.800), 10.000 (900), 19.999 (900), 20.000 (0) y un valor alto como 100.000 (0). Los errores de `>` frente a `>=` aparecen justo en 10.000 y 20.000.",
      },
      {
        type: "check",
        question: "Tu test de `Checkout` usa la pasarela de pagos real. A veces falla porque la red está lenta. ¿Qué cambiarías?",
        options: [
          "Reintentar el test hasta que pase, con un máximo de tres intentos automáticos en el pipeline.",
          "Reemplazar la pasarela por un stub: el test verifica la lógica del checkout, no la red.",
          "Borrar el test, porque falla al azar y un test así no aporta información útil.",
        ],
        answer: 1,
        explanation: "Un test que falla al azar deja de ser confiable y el equipo empieza a ignorarlo. Si lo que se prueba es la lógica de tu clase, la dependencia externa se reemplaza por un doble. La integración real con la pasarela se prueba aparte, con menos tests.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con tests y análisis estático puedes cambiar código con confianza. Ahora toca que ese código sea rápido en producción: en la próxima lección vas a ver OPcache, el JIT y cómo medir antes de optimizar.",
      },
    ],
    keyTakeaways: [
      "Un test prepara datos, ejecuta la acción y comprueba; usa `assertSame` para comparar con tipo.",
      "Los data providers corren el mismo test con muchos casos; incluye siempre los bordes.",
      "Usa stubs y mocks en las fronteras externas, y tests de integración contra una base real para el SQL.",
      "PHPStan encuentra errores sin ejecutar el código; súbele el nivel de a poco.",
    ],
  },
  // ───────────────────────── 23 ─────────────────────────
  {
    slug: "php-rendimiento-opcache-y-perfilado",
    title: "Rendimiento: OPcache, JIT y medir primero",
    summary: "Haz rápida una app PHP en producción: OPcache y validate_timestamps, cuándo ayuda el JIT, perfilar con datos reales, consultas N+1, cachés y colas.",
    skillId: "php",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "configurar OPcache para producción, decidir si el JIT te sirve y encontrar con un perfilador dónde se va el tiempo.",
    blocks: [
      {
        type: "p",
        text: "En el Día de la Madre la tienda recibe diez veces más visitas y el listado de productos tarda 4 segundos. Alguien propone reescribir todo «en algo más rápido que PHP». Antes de tirar nada, hay dos preguntas: ¿PHP está bien configurado? y ¿en qué se va realmente el tiempo?",
      },
      {
        type: "term",
        term: "Opcodes",
        definition: "las instrucciones internas en las que PHP traduce tu código antes de ejecutarlo. Traducir lleva tiempo, y sin caché se repite en cada petición.",
      },
      {
        type: "term",
        term: "OPcache",
        definition: "la caché que guarda los opcodes ya traducidos en memoria, para que las siguientes peticiones se salteen la traducción. En producción debe estar siempre activa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cocinero que, para cada pedido, vuelve a leer la receta del libro y a anotarla en una tarjeta. OPcache es dejar las tarjetas ya escritas pegadas en la pared: la cocina sigue igual, pero se ahorra ese paso en cada plato.",
      },
      { type: "h2", text: "OPcache bien configurado" },
      {
        type: "code",
        lang: "ini",
        code: `; php.ini de producción
opcache.enable=1
opcache.memory_consumption=256        ; MB de memoria para la caché
opcache.max_accelerated_files=20000   ; más que los archivos de tu proyecto
opcache.validate_timestamps=0         ; no revisar si los archivos cambiaron

; JIT: ayuda en código que hace mucho cálculo
opcache.jit=tracing
opcache.jit_buffer_size=64M`,
      },
      {
        type: "p",
        text: "Con `validate_timestamps=0`, PHP no pierde tiempo revisando en cada petición si tus archivos cambiaron. La contracara: después de desplegar código nuevo hay que **recargar PHP-FPM** (o reiniciar el contenedor) para que lo tome. El tamaño de memoria y la cantidad de archivos dependen de tu proyecto; si la caché se llena, PHP vuelve a traducir y pierdes la ventaja.",
      },
      {
        type: "check",
        question: "Despliegas una corrección, pero los usuarios siguen viendo el error viejo. El servidor tiene `opcache.validate_timestamps=0`. ¿Qué falta?",
        options: [
          "Borrar la caché del navegador de cada usuario para que pida los archivos nuevos.",
          "Recargar PHP-FPM (o reiniciar el contenedor) para que OPcache cargue el código nuevo.",
          "Desactivar OPcache para siempre, así cada despliegue se ve sin pasos extra.",
        ],
        answer: 1,
        explanation: "Con esa opción, OPcache sigue usando los opcodes que ya tenía en memoria y no mira los archivos nuevos. Recargar PHP como paso del despliegue es la solución; desactivar OPcache haría todo más lento.",
      },
      { type: "h2", text: "El JIT: cuándo sirve" },
      {
        type: "p",
        text: "El **JIT** traduce las partes más usadas de tu código directamente a instrucciones del procesador. Brilla en trabajo de cálculo puro: procesar imágenes, algoritmos con bucles largos. En una app web típica, la mayor parte del tiempo se va esperando a la base de datos o a otros servicios, así que la mejora suele ser chica. La regla: actívalo, mide con tráfico realista y quédate con lo que digan los números.",
      },
      { type: "h2", text: "Medir antes de optimizar" },
      {
        type: "term",
        term: "Perfilador",
        definition: "una herramienta que mide en qué funciones y consultas se va el tiempo de una petición, para que optimices lo que realmente pesa.",
      },
      {
        type: "p",
        text: "En desarrollo puedes usar Xdebug en modo profiler o SPX; en producción, un servicio de monitoreo (APM) como Blackfire, Tideways, New Relic o Datadog. Casi siempre aparecen los mismos culpables, y ninguno es el lenguaje:",
      },
      {
        type: "compare",
        caption: "Los problemas de rendimiento más comunes y su solución",
        columns: ["Síntoma", "Solución habitual"],
        rows: [
          { label: "Consultas N+1", values: ["Una consulta por cada producto de un listado de 100", "Traer todo en una consulta con `JOIN` o `IN (...)`"] },
          { label: "Consulta sin índice", values: ["Una sola consulta tarda segundos", "Revisar con `EXPLAIN` y agregar el índice"] },
          { label: "Llamadas lentas", values: ["Enviar el correo o generar el PDF mientras el usuario espera", "Mandarlo a una cola y responder enseguida"] },
          { label: "Cálculo repetido", values: ["El mismo menú se arma en cada visita", "Guardarlo en caché (APCu o Redis) con vencimiento"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Actualizar la versión de PHP es de las optimizaciones más baratas: cada versión trae mejoras de rendimiento. Mantén el proyecto en una versión con soporte y corre los tests en la siguiente para estar listo.",
      },
      {
        type: "try",
        prompt: "El listado de 50 productos ejecuta 51 consultas: una para los productos y una por cada producto para traer su categoría. ¿Cómo lo reducirías a una o dos?",
        answer: "Con un `JOIN`: `SELECT p.*, c.nombre AS categoria FROM productos p JOIN categorias c ON c.id = p.categoria_id`, una sola consulta. O dos: traer los productos, juntar los `categoria_id` y pedir todas las categorías con un `IN (...)`. Los ORMs lo llaman «carga anticipada» (eager loading), por ejemplo `with('categoria')` en Laravel.",
      },
      {
        type: "check",
        question: "Una petición tarda 2 segundos: 1,8 esperando a la base de datos y 0,2 ejecutando PHP. ¿Qué atacas primero?",
        options: [
          "Activar el JIT para que PHP sea más rápido y compense la espera de la base.",
          "Las consultas: revisar con `EXPLAIN`, buscar N+1 y agregar índices o caché.",
          "Reescribir los bucles de PHP con micro-optimizaciones, que es donde está el código.",
        ],
        answer: 1,
        explanation: "Aunque PHP fuera infinitamente rápido, la petición seguiría tardando 1,8 segundos. Optimiza donde el perfilador muestra el tiempo; casi siempre es la base de datos o la red.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una app segura, testeada y rápida. Falta el último paso: llevarla a un servidor de forma repetible, con PHP-FPM o en modo worker, y conocer los errores que todo equipo comete al menos una vez en producción.",
      },
    ],
    keyTakeaways: [
      "OPcache guarda el código traducido en memoria: actívalo siempre en producción.",
      "Con `validate_timestamps=0`, recarga PHP-FPM en cada despliegue o seguirás sirviendo código viejo.",
      "El JIT ayuda en cálculo intensivo; en apps web, mide antes de esperar milagros.",
      "Perfila con datos reales: N+1, índices faltantes y llamadas lentas pesan más que el lenguaje.",
    ],
  },
  // ───────────────────────── 24 ─────────────────────────
  {
    slug: "php-despliegue-y-errores-comunes",
    title: "Del código a producción",
    summary: "Despliega una app PHP: pipeline de CI, imagen con Composer sin dependencias de desarrollo, PHP-FPM o modo worker, logs, y los errores más comunes.",
    skillId: "php",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "armar el pipeline y el despliegue de una app PHP y evitar los errores más comunes en producción.",
    blocks: [
      {
        type: "p",
        text: "Hasta hoy, «subir a producción» en la panadería era copiar archivos por FTP un viernes a la noche. Una vez faltó la carpeta `vendor/`, otra se subió un `.env` de prueba, y nadie sabe qué versión del código está corriendo. Un equipo profesional despliega de forma repetible: el mismo proceso, siempre, y automático.",
      },
      {
        type: "term",
        term: "Pipeline de CI",
        definition: "una serie de pasos automáticos (instalar, revisar estilo, analizar, testear) que se ejecutan con cada cambio subido al repositorio. Si alguno falla, el cambio no avanza.",
      },
      { type: "h2", text: "El pipeline típico de un proyecto PHP" },
      {
        type: "diagram",
        caption: "Cada paso frena el cambio si encuentra un problema; solo lo que pasa todo llega a producción.",
        layout: "flow",
        nodes: [
          { label: "composer install", sub: "versiones exactas del lock" },
          { label: "Estilo", sub: "PHP-CS-Fixer en modo revisión" },
          { label: "PHPStan", sub: "errores sin ejecutar" },
          { label: "PHPUnit", sub: "tests" },
          { label: "composer audit", sub: "dependencias vulnerables" },
          { label: "Imagen y despliegue", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Todo esto corre en GitHub Actions, GitLab CI o similar, en la **misma versión de PHP** que producción. Un tip de equipos con experiencia: agrega también la siguiente versión de PHP al pipeline, para enterarte de los avisos de cosas obsoletas antes de actualizar.",
      },
      { type: "h2", text: "Una imagen lista para producción" },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM composer:2 AS deps
WORKDIR /app
COPY composer.json composer.lock ./
RUN composer install --no-dev --optimize-autoloader --no-scripts --ignore-platform-reqs

FROM php:8.5-fpm
RUN docker-php-ext-install pdo_mysql
COPY --from=deps /app/vendor /var/www/app/vendor
COPY . /var/www/app
COPY docker/php-produccion.ini /usr/local/etc/php/conf.d/zz-produccion.ini
WORKDIR /var/www/app`,
        caption: "Usa la misma versión de PHP que en tu pipeline. Desde PHP 8.5 OPcache viene incluido; antes se agregaba con docker-php-ext-install opcache.",
      },
      {
        type: "p",
        text: "La primera etapa instala dependencias **sin** las de desarrollo y con el autoloader optimizado (ignora los requisitos de plataforma porque esa imagen no tiene tus extensiones). La segunda parte de la imagen oficial de PHP-FPM, agrega extensiones, copia `vendor/`, tu código y tu `php.ini` de producción. Un archivo `.dockerignore` evita copiar el `.env` local. Los secretos entran por variables de entorno al arrancar.",
      },
      {
        type: "check",
        question: "¿Por qué la imagen de producción usa `composer install --no-dev`?",
        options: [
          "Porque instala versiones más nuevas de las librerías, ignorando lo que dice el `composer.lock`.",
          "Para no incluir PHPUnit, PHPStan y otras herramientas de desarrollo: menos peso y menos riesgo.",
          "Porque `--no-dev` activa OPcache y el modo de producción de PHP sin tocar el `php.ini`.",
        ],
        answer: 1,
        explanation: "Lo que está en `require-dev` solo hace falta para desarrollar y testear. En producción solo suma tamaño y superficie de ataque. Y `install` respeta el lock: producción corre exactamente lo que se testeó.",
      },
      { type: "h2", text: "PHP-FPM o modo worker" },
      {
        type: "term",
        term: "Modo worker",
        definition: "una forma de correr PHP (con FrankenPHP, RoadRunner o Laravel Octane) en la que la app queda cargada en memoria entre peticiones, en lugar de arrancar de cero en cada una.",
      },
      {
        type: "compare",
        caption: "Las dos formas más comunes de servir PHP hoy",
        columns: ["Nginx + PHP-FPM", "Modo worker (FrankenPHP, Octane)"],
        rows: [
          { label: "Cómo funciona", values: ["Cada petición empieza de cero (share-nothing)", "La app queda en memoria entre peticiones"] },
          { label: "Rendimiento", values: ["Muy bueno con OPcache", "Mayor: no reconstruye la app cada vez"] },
          { label: "Cuidado con", values: ["Dimensionar `pm.max_children` según la memoria", "Estado que sobrevive: estáticos, singletons y datos de usuarios"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "En modo worker, una propiedad estática que guarda «el usuario actual» puede filtrarse a la petición de otra persona. Si migras, revisa todo el estado global y estático, y que cada petición limpie lo suyo.",
      },
      { type: "h2", text: "Errores comunes en producción" },
      {
        type: "list",
        items: [
          "Cambiar `php.ini` y probar con otra configuración: la terminal (CLI) y FPM suelen usar archivos distintos. `php --ini` te dice cuál se carga.",
          "No recargar PHP-FPM tras el despliegue con `opcache.validate_timestamps=0`: se sigue sirviendo código viejo.",
          "Pool de FPM agotado: pocas peticiones lentas ocupan todos los workers y el sitio deja de responder.",
          "Logs dentro de la imagen o en archivos que nadie mira: envíalos a la salida estándar y a un sistema central.",
          "Fechas sin zona horaria: define `date.timezone` y guarda en UTC.",
        ],
      },
      {
        type: "try",
        prompt: "Arma tu lista de verificación para el primer despliegue de la panadería: cinco cosas que comprobarías antes de anunciar «ya está en producción».",
        answer: "Por ejemplo: 1) el pipeline pasó completo con el commit que se despliega; 2) `display_errors=Off` y OPcache activo (`php -i` o una página de salud interna); 3) secretos cargados por variables de entorno, ningún `.env` en la imagen; 4) un endpoint de salud (`/salud`) responde 200 y se monitorea; 5) los errores llegan al sistema de logs y hay alertas por tasa de errores 500.",
      },
      {
        type: "check",
        question: "En producción aparece un bug que tus tests no detectaron. ¿Cuál es el mejor primer paso después de mitigarlo?",
        options: [
          "Corregirlo directamente en el servidor para que el arreglo llegue más rápido a los usuarios.",
          "Escribir un test que reproduzca el bug, verlo fallar, corregir y desplegar por el pipeline.",
          "Desactivar los tests que tardan, para poder desplegar más seguido y con menos espera.",
        ],
        answer: 1,
        explanation: "Editar en el servidor rompe la repetibilidad: el próximo despliegue pisa tu arreglo. Un test que reproduce el bug garantiza que no vuelva, y el pipeline deja registro de qué cambió.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes escribir PHP moderno, guardar datos de forma segura, proteger una app web, testearla y llevarla a producción. El siguiente paso natural es un framework como Laravel, que vas a entender mucho mejor ahora que conoces lo que hace por debajo.",
      },
    ],
    keyTakeaways: [
      "Un pipeline de CI corre `composer install`, estilo, PHPStan, PHPUnit y `composer audit` con cada cambio.",
      "La imagen de producción usa `composer install --no-dev --optimize-autoloader` y recibe la configuración por variables de entorno.",
      "PHP-FPM empieza de cero en cada petición; el modo worker es más rápido pero exige cuidar el estado global.",
      "Revisa qué `php.ini` se carga, recarga FPM al desplegar y envía los logs a un sistema central.",
    ],
  },
];

export default lessons;
