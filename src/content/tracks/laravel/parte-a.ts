import type { Lesson } from "../../types";

/** Laravel (formato guiado): lecciones 1–8. Plan: docs/curriculum/laravel.md */
const lessons: Lesson[] = [
  {
    slug: "laravel-que-es-y-primer-proyecto",
    title: "Qué es Laravel y tu primer proyecto",
    summary: "Qué problemas te ahorra un framework como Laravel, cómo crear tu primer proyecto y qué camino recorre una visita hasta que ves la página.",
    skillId: "laravel",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué problemas te resuelve un framework, crear un proyecto Laravel y seguir el camino de una petición hasta la respuesta.",
    blocks: [
      {
        type: "p",
        text: "Imagina que haces la web de una pastelería con PHP puro. Cada página empieza igual: leer la URL, conectarse a la base de datos, revisar si el usuario inició sesión, escapar el HTML para que nadie inyecte código. Al tercer formulario ya copiaste y pegaste lo mismo diez veces, y en alguna copia olvidaste una validación.",
      },
      {
        type: "p",
        text: "Ese trabajo repetido no es lo que hace especial a tu app. Lo especial son los pasteles, los pedidos y los clientes. Para todo lo demás, los equipos usan un framework.",
      },
      {
        type: "term",
        term: "Framework",
        definition: "un conjunto de herramientas y reglas ya armadas sobre las que construyes tu app. Resuelve lo que todas las apps necesitan (rutas, base de datos, sesiones) para que tú escribas solo lo propio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como una cocina profesional ya equipada: horno, refrigerador, cuchillos y un lugar fijo para cada cosa. Tú cocinas tus recetas; no fabricas el horno. La analogía se rompe en un punto: en esta cocina también hay reglas de dónde guardar cada ingrediente, y conviene respetarlas.",
      },
      { type: "h2", text: "Qué es Laravel" },
      {
        type: "p",
        text: "**Laravel** es el framework de PHP más usado. Trae rutas, plantillas HTML, acceso a la base de datos, validación, login, colas de tareas y tests, todo con un estilo coherente. Lo usan desde tiendas online pequeñas hasta plataformas con millones de usuarios.",
      },
      {
        type: "p",
        text: "Sale una versión mayor por año. En 2026 la vigente es Laravel 13, que pide PHP 8.3 o superior. Lo que aprendas aquí vale también para Laravel 11 y 12: desde la 11 la estructura casi no cambió.",
      },
      {
        type: "term",
        term: "Artisan",
        definition: "la herramienta de línea de comandos de Laravel. Con ella creas archivos, levantas el servidor de desarrollo, aplicas cambios a la base de datos y mucho más.",
      },
      { type: "h2", text: "Tu primer proyecto" },
      {
        type: "p",
        text: "Necesitas PHP y Composer, el gestor de paquetes de PHP. Con eso instalas el creador de proyectos de Laravel y en un minuto tienes una app funcionando en tu computadora.",
      },
      {
        type: "code",
        lang: "bash",
        code: `composer global require laravel/installer
laravel new pasteleria     # pregunta por starter kit, base de datos y tests

cd pasteleria
php artisan serve          # abre http://127.0.0.1:8000
php artisan route:list     # muestra todas las rutas de la app`,
        caption: "Crear el proyecto, levantar el servidor y listar sus rutas.",
      },
      {
        type: "p",
        text: "La primera línea instala el comando `laravel`. La segunda crea la carpeta `pasteleria` con todo lo necesario. Después, `php artisan serve` levanta un servidor solo para desarrollo: abre la dirección en tu navegador y verás la página de bienvenida. Por defecto usa SQLite, una base de datos en un archivo, así que no necesitas instalar nada más.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Para mostrar la página de bienvenida tuve que instalar y configurar MySQL primero». ¿Qué le respondes?",
        options: [
          "Que tiene razón: Laravel no arranca sin un servidor de base de datos como MySQL ya configurado.",
          "Que no hacía falta: un proyecto nuevo usa SQLite, que guarda la base en un archivo del proyecto.",
          "Que Laravel no usa bases de datos: guarda todo en archivos de texto dentro de `storage/`.",
        ],
        answer: 1,
        explanation: "Un proyecto recién creado viene configurado con SQLite. Puedes cambiar a MySQL o PostgreSQL más adelante, cuando lo necesites, sin tocar tu código.",
      },
      { type: "h2", text: "Qué pasa cuando abres una página" },
      {
        type: "p",
        text: "Cuando escribes la dirección en el navegador, tu computadora envía una petición. Laravel la recibe siempre por el mismo archivo, la busca en su lista de rutas, ejecuta el código asociado y devuelve una respuesta.",
      },
      {
        type: "diagram",
        caption: "Toda visita entra por public/index.php, el router elige qué código corre y lo que ese código devuelve vuelve al navegador.",
        layout: "flow",
        nodes: [
          { label: "Navegador", sub: "GET /pasteles" },
          { label: "public/index.php", sub: "la única puerta de entrada" },
          { label: "Router", sub: "busca la ruta que coincide", highlight: true },
          { label: "Tu código", sub: "controlador o función" },
          { label: "Respuesta", sub: "HTML o JSON" },
        ],
      },
      {
        type: "p",
        text: "Entre la puerta de entrada y tu código hay capas que revisan cosas por ti, como la sesión o la seguridad de los formularios. Las vas a conocer una por una. Por ahora quédate con la idea: una puerta, una lista de rutas, tu código, una respuesta.",
      },
      {
        type: "try",
        prompt: "Con el servidor levantado, ejecuta `php artisan route:list`. ¿Cuántas rutas ves y cuál crees que muestra la página de bienvenida?",
        answer: "Verás pocas rutas. Una es `GET /`, la raíz del sitio: es la que muestra la bienvenida. También suele aparecer `/up`, una ruta que responde «estoy vivo» para que los servidores comprueben que la app funciona.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`php artisan serve` es solo para desarrollar en tu computadora. En producción, la app la sirve un servidor web de verdad. Lo verás en la última lección de la ruta.",
      },
      {
        type: "check",
        question: "Abres `/contacto` y ves un error 404. ¿Dónde mirarías primero?",
        options: [
          "En `public/index.php`, porque si ese archivo está roto todas las rutas dan 404.",
          "En la lista de rutas, porque probablemente no existe una ruta para `/contacto`.",
          "En la configuración del navegador, que quizás guardó una versión vieja de la página.",
        ],
        answer: 1,
        explanation: "Si las demás páginas cargan, la puerta de entrada funciona. Un 404 significa que el router no encontró ninguna ruta para esa dirección: `php artisan route:list` te lo confirma en segundos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un proyecto andando. Antes de escribir tu primera ruta, vas a recorrer sus carpetas para saber dónde va cada cosa y cómo se guardan las contraseñas y claves sin subirlas al repositorio.",
      },
    ],
    keyTakeaways: [
      "Un framework resuelve lo que todas las apps necesitan para que escribas solo lo propio.",
      "Laravel 13 (2026) pide PHP 8.3 o más; lo de esta ruta vale también para 11 y 12.",
      "Artisan es la consola de Laravel: `php artisan serve` levanta el servidor de desarrollo.",
      "Toda petición entra por `public/index.php`, el router elige tu código y se devuelve una respuesta.",
    ],
  },
  {
    slug: "laravel-estructura-y-configuracion",
    title: "Las carpetas del proyecto y el archivo .env",
    summary: "Dónde va cada pieza en un proyecto Laravel y cómo separar la configuración y los secretos del código con .env y config().",
    skillId: "laravel",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "ubicar cada pieza de un proyecto en su carpeta y leer la configuración con `config()` sin filtrar secretos.",
    blocks: [
      {
        type: "p",
        text: "Abres el proyecto recién creado y ves más de diez carpetas. Te piden agregar un modelo de pedidos, una página nueva y la clave de la pasarela de pagos. ¿Dónde va cada cosa? Y lo más delicado: ¿dónde pones esa clave para que no termine publicada en GitHub?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un proyecto Laravel es como una casa donde cada ambiente tiene su función: la cocina, los dormitorios, el depósito. Si guardas la ropa en el horno, la casa funciona, pero nadie más encuentra nada. Las carpetas de Laravel son esos ambientes, y todo el equipo sabe qué hay en cada uno.",
      },
      { type: "h2", text: "Las carpetas que vas a usar" },
      {
        type: "list",
        items: [
          "`app/`: tu código. Controladores en `app/Http/Controllers` y modelos en `app/Models`.",
          "`routes/`: qué dirección ejecuta qué código. Empiezas por `routes/web.php`.",
          "`resources/views/`: las plantillas HTML (Blade).",
          "`database/`: los cambios del esquema (migraciones) y los datos de prueba.",
          "`public/`: lo único visible desde internet: `index.php`, imágenes, CSS y JavaScript compilados.",
        ],
      },
      {
        type: "p",
        text: "Hay más: `config/` guarda la configuración, `storage/` los logs y archivos subidos, `tests/` las pruebas y `vendor/` los paquetes que instaló Composer. Esta última no se toca ni se sube al repositorio: se regenera con `composer install`.",
      },
      {
        type: "check",
        question: "Tienes una imagen `logo.png` que debe verse en el navegador en `/img/logo.png`. ¿Dónde la guardas?",
        options: [
          "En `app/img/logo.png`.",
          "En `public/img/logo.png`.",
          "En `resources/views/img/logo.png`.",
        ],
        answer: 1,
        explanation: "Solo `public/` es accesible desde internet. Lo que está en `app/` o `resources/` lo usa tu código, pero el navegador no puede pedirlo directamente.",
      },
      { type: "h2", text: "El archivo .env: lo que cambia según dónde corre la app" },
      {
        type: "p",
        text: "Tu app corre en tu computadora, en un servidor de pruebas y en producción. Cada lugar usa otra base de datos, otra URL y otras claves. Esos valores no van en el código: van en un archivo de texto en la raíz del proyecto.",
      },
      {
        type: "term",
        term: "Archivo .env",
        definition: "un archivo con pares `NOMBRE=valor` que guarda la configuración propia de cada entorno, incluidos los secretos. Cada entorno tiene el suyo y nunca se sube al repositorio.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor con nombre que el sistema le da a un programa al arrancar, como `APP_ENV=production`. El archivo `.env` es una forma cómoda de definirlas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `APP_NAME=Pasteleria
APP_ENV=local          # local, staging o production
APP_DEBUG=true         # muestra errores detallados: solo en local
APP_KEY=base64:...     # clave para cifrar; la genera Laravel
DB_CONNECTION=sqlite
PAGOS_API_KEY=sk_test_123`,
        caption: "Un .env de desarrollo. En producción cambian casi todos los valores.",
      },
      {
        type: "p",
        text: "El repositorio sí incluye un `.env.example` con los mismos nombres y valores de mentira. Así, quien clona el proyecto sabe qué variables necesita sin ver tus claves reales.",
      },
      { type: "h2", text: "Leer la configuración: env() solo en config/" },
      {
        type: "p",
        text: "Los archivos de `config/` leen el `.env` con `env()` y le dan un nombre ordenado a cada valor. El resto de tu código lee esos valores con `config()`, usando puntos para entrar en cada archivo.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// config/services.php: el único lugar donde se llama a env()
return [
    'pagos' => [
        'key' => env('PAGOS_API_KEY'),
        'timeout' => env('PAGOS_TIMEOUT', 5),   // 5 si no está definida
    ],
];

// En cualquier otra parte del código:
$clave = config('services.pagos.key');`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: llamar a `env()` dentro de un controlador. Funciona en tu computadora, pero en producción se suele ejecutar `php artisan config:cache`, que junta toda la configuración en un archivo y deja de leer el `.env`. Desde ese momento, `env()` fuera de `config/` devuelve `null`.",
      },
      {
        type: "try",
        prompt: "Tu app debe mandar emails desde una dirección distinta en pruebas y en producción. ¿Qué tres cosas tocarías para hacerlo bien?",
        answer: "1) Agregar una variable, por ejemplo `MAIL_FROM_ADDRESS`, al `.env` de cada entorno. 2) Agregarla con un valor de mentira a `.env.example`. 3) Leerla en un archivo de `config/` con `env()` y, desde el código, con `config()`. Laravel ya trae `config/mail.php` con esa variable lista.",
      },
      {
        type: "check",
        question: "Un compañero sube el `.env` al repositorio «para que todos tengan la configuración». ¿Cuál es el problema principal?",
        options: [
          "Ninguno, mientras el repositorio sea privado: solo el equipo puede verlo y Git no comparte los archivos con nadie más.",
          "Que las claves reales quedan en el historial de Git, al alcance de cualquiera con acceso, aunque después borre el archivo.",
          "Que Laravel deja de funcionar si encuentra un `.env` en Git, porque lo detecta al arrancar y se niega a leerlo.",
        ],
        answer: 1,
        explanation: "Git guarda todo el historial: borrar el archivo después no borra la clave de los commits anteriores. Si pasa, hay que cambiar (rotar) esas claves. Para compartir nombres de variables existe `.env.example`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde vive cada cosa. En la próxima lección abres `routes/web.php` y escribes tus primeras rutas: la conexión entre una dirección y el código que la responde.",
      },
    ],
    keyTakeaways: [
      "Tu código va en `app/`, las rutas en `routes/`, las vistas en `resources/views/` y lo público en `public/`.",
      "El `.env` guarda la configuración y los secretos de cada entorno y nunca se sube al repositorio.",
      "Llama a `env()` solo dentro de `config/`; en el resto del código usa `config('archivo.clave')`.",
      "`.env.example` documenta qué variables necesita el proyecto, con valores de mentira.",
    ],
  },
  {
    slug: "laravel-rutas-y-parametros",
    title: "Rutas: de una URL a tu código",
    summary: "Define rutas con métodos HTTP, parámetros obligatorios y opcionales y nombres, y entiende cuándo Laravel responde 404 o 405.",
    skillId: "laravel",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "definir rutas con parámetros, opcionales y nombres, y predecir cuándo Laravel responde 404 o 405.",
    blocks: [
      {
        type: "p",
        text: "La pastelería necesita tres páginas: el catálogo en `/pasteles`, la ficha de cada pastel en `/pasteles/7` y un formulario de contacto que se envía. ¿Cómo sabe Laravel qué código ejecutar para cada dirección? Con una lista de rutas.",
      },
      {
        type: "term",
        term: "Ruta",
        definition: "una regla que une un método HTTP (como GET o POST) y una dirección (como `/pasteles`) con el código que debe responder.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como el tablero de un edificio: «Departamento 3B, tocar el timbre 12». Cada visita mira el tablero y va al timbre correcto. Si la dirección no está en el tablero, nadie atiende.",
      },
      { type: "h2", text: "Tus primeras rutas" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// routes/web.php
use Illuminate\\Support\\Facades\\Route;

Route::get('/', fn () => view('inicio'));

Route::get('/pasteles', fn () => 'Catálogo de pasteles');

Route::get('/pasteles/{id}', fn (string $id) => "Pastel número $id")
    ->whereNumber('id')
    ->name('pasteles.show');

Route::post('/contacto', fn () => 'Mensaje recibido');`,
      },
      {
        type: "p",
        text: "`Route::get` responde cuando el navegador pide una página; `Route::post`, cuando envía un formulario. El segundo argumento es lo que se ejecuta: aquí, funciones cortas. Lo que devuelven es la respuesta: un texto o una vista.",
      },
      {
        type: "p",
        text: "`{id}` es un hueco: coincide con cualquier valor en ese lugar de la URL y Laravel te lo pasa como argumento. `whereNumber('id')` exige que sea un número, así `/pasteles/torta` no entra en esa ruta.",
      },
      {
        type: "term",
        term: "Parámetro de ruta",
        definition: "una parte variable de la dirección, escrita entre llaves como `{id}`, que Laravel extrae y te entrega para que la uses.",
      },
      {
        type: "check",
        question: "Con las rutas de arriba, alguien abre `/pasteles/42`. ¿Qué ve?",
        options: [
          "«Catálogo de pasteles», porque empieza con `/pasteles`.",
          "«Pastel número 42».",
          "Un error 404, porque no hay una ruta escrita para el 42.",
        ],
        answer: 1,
        explanation: "La ruta `/pasteles` coincide solo con esa dirección exacta. `/pasteles/{id}` coincide con `/pasteles/42` y le entrega `42` como `$id`.",
      },
      { type: "h2", text: "Opcionales, nombres y orden" },
      {
        type: "list",
        items: [
          "**Opcional:** `{categoria?}` puede faltar; dale un valor por defecto al argumento: `fn (?string $categoria = null)`.",
          "**Nombre:** con `->name('pasteles.show')` generas la URL con `route('pasteles.show', 7)`. Si mañana cambias la dirección, los enlaces siguen funcionando.",
          "**Orden:** gana la primera ruta que coincide. Escribe `/pasteles/nuevo` antes que `/pasteles/{id}`.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Usa siempre `route('nombre')` para armar enlaces en lugar de escribir la dirección a mano. Es lo que permite cambiar una URL sin buscar en todo el proyecto.",
      },
      { type: "h2", text: "404 o 405: dos errores distintos" },
      {
        type: "p",
        text: "Cuando llega una petición, Laravel revisa las rutas en orden. Si ninguna dirección coincide, responde **404 Not Found**: esa página no existe. Pero si la dirección existe y el método no, responde **405 Method Not Allowed**: la página existe, solo que no acepta esa forma de pedirla.",
      },
      {
        type: "compare",
        caption: "Qué responde Laravel con las rutas de esta lección",
        columns: ["Petición", "Respuesta"],
        rows: [
          { label: "GET /pasteles/7", values: ["Ruta pasteles.show con id=7", "200: «Pastel número 7»"] },
          { label: "GET /galletas", values: ["Ninguna dirección coincide", "404 Not Found"] },
          { label: "GET /contacto", values: ["La dirección existe, pero solo con POST", "405 Method Not Allowed"] },
          { label: "HEAD /pasteles", values: ["Toda ruta GET acepta también HEAD", "200 sin cuerpo"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe una ruta para un blog: `/blog` muestra todas las entradas y `/blog/recetas` solo las de esa categoría. Usa una sola ruta.",
        answer: "`Route::get('/blog/{categoria?}', fn (?string $categoria = null) => $categoria ?? 'todas');` El `?` hace opcional el parámetro y el valor por defecto `null` cubre el caso `/blog`. Un parámetro opcional solo tiene sentido al final de la dirección.",
      },
      {
        type: "check",
        question: "Defines primero `Route::get('/pasteles/{slug}', ...)` y después `Route::get('/pasteles/nuevo', ...)`. Abres `/pasteles/nuevo`. ¿Qué pasa?",
        options: [
          "Se ejecuta la ruta `/pasteles/nuevo`, porque Laravel elige siempre la ruta más específica.",
          "Se ejecuta la ruta `{slug}` con `slug = nuevo`, porque es la primera que coincide.",
          "Laravel responde 405, porque dos rutas coinciden con la misma dirección.",
        ],
        answer: 1,
        explanation: "Laravel no busca la ruta más específica: toma la primera que coincide. Por eso las rutas fijas van antes que las que tienen parámetros genéricos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las funciones dentro de las rutas sirven para empezar, pero con diez páginas el archivo se vuelve inmanejable. En la próxima lección mueves ese código a controladores.",
      },
    ],
    keyTakeaways: [
      "Una ruta une un método HTTP y una dirección con el código que responde.",
      "`{id}` captura parte de la URL; `{id?}` es opcional y necesita valor por defecto.",
      "Gana la primera ruta que coincide: las fijas van antes que las genéricas.",
      "404 es «no existe esa dirección»; 405 es «existe, pero no con ese método».",
    ],
    practice: ["laravel-coincidencia-de-rutas"],
  },
  {
    slug: "laravel-controladores",
    title: "Controladores: ordenar lo que responde cada ruta",
    summary: "Mueve el código de las rutas a controladores, registra las acciones de un recurso con Route::resource y deja que Laravel busque el modelo por ti.",
    skillId: "laravel",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "mover la lógica de las rutas a controladores, usar rutas de recurso y el route model binding.",
    blocks: [
      {
        type: "p",
        text: "Tu `routes/web.php` ya tiene quince rutas con funciones de veinte líneas cada una: buscan pasteles, validan formularios, arman respuestas. Para encontrar algo tienes que leer el archivo entero, y no puedes reutilizar nada. Es hora de ordenar.",
      },
      {
        type: "term",
        term: "Controlador",
        definition: "una clase que agrupa las acciones relacionadas con una cosa de tu app, por ejemplo todo lo que se hace con pasteles. Cada método atiende una ruta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las rutas son la recepción de un hotel: reciben al huésped y lo mandan al lugar correcto. El controlador es el encargado de cada área: atiende el pedido, delega en quien corresponde y responde. La recepción no cocina ni limpia habitaciones.",
      },
      { type: "h2", text: "Tu primer controlador" },
      {
        type: "p",
        text: "Lo creas con Artisan: `php artisan make:controller PastelController`. Aparece en `app/Http/Controllers` y ahí escribes un método por acción.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
namespace App\\Http\\Controllers;
use App\\Models\\Pastel;

class PastelController extends Controller
{
    public function index()
    {
        return view('pasteles.index', ['pasteles' => Pastel::all()]);
    }
    public function show(Pastel $pastel)
    {
        return view('pasteles.show', ['pastel' => $pastel]);
    }
}`,
      },
      {
        type: "p",
        text: "`index` muestra la lista y `show`, un pastel. En la ruta ahora apuntas al método en lugar de escribir una función: `Route::get('/pasteles', [PastelController::class, 'index'])`. El modelo `Pastel` representa la tabla de pasteles; lo vas a crear en el módulo de datos.",
      },
      { type: "h2", text: "Laravel busca el pastel por ti" },
      {
        type: "p",
        text: "Mira el método `show`: no recibe un id, recibe un `Pastel`. Si la ruta es `/pasteles/{pastel}` y el nombre del parámetro coincide con el del argumento, Laravel busca en la base el pastel con ese id y te lo entrega. Si no existe, responde 404 solo.",
      },
      {
        type: "term",
        term: "Route model binding",
        definition: "la función de Laravel que convierte un parámetro de la URL en el modelo correspondiente de la base de datos, o responde 404 si no lo encuentra.",
      },
      {
        type: "check",
        question: "La ruta es `/pasteles/{pastel}` y el método es `show(Pastel $pastel)`. Alguien abre `/pasteles/999` y ese id no existe. ¿Qué pasa?",
        options: [
          "`$pastel` llega como `null` y tienes que revisarlo tú.",
          "Laravel responde 404 sin ejecutar tu método.",
          "Laravel crea un pastel nuevo con id 999.",
        ],
        answer: 1,
        explanation: "El route model binding busca el registro antes de llamar a tu método. Si no está, corta con un 404: tu código nunca recibe un pastel inexistente.",
      },
      {
        type: "p",
        text: "También puedes buscar por otra columna: `/pasteles/{pastel:slug}` encuentra `/pasteles/torta-de-chocolate` por su slug, una versión legible del nombre que sirve en direcciones.",
      },
      { type: "h2", text: "Un recurso, siete acciones" },
      {
        type: "p",
        text: "Casi todo en una app se lista, se muestra, se crea, se edita y se borra. Laravel tiene un atajo que registra todas esas rutas de una vez, con nombres ya puestos.",
      },
      {
        type: "compare",
        caption: "Lo que registra Route::resource('pasteles', PastelController::class)",
        columns: ["Método y dirección", "Acción del controlador"],
        rows: [
          { label: "Listar", values: ["GET /pasteles", "index"] },
          { label: "Formulario nuevo", values: ["GET /pasteles/create", "create"] },
          { label: "Guardar", values: ["POST /pasteles", "store"] },
          { label: "Ver uno", values: ["GET /pasteles/{pastel}", "show"] },
          { label: "Editar y actualizar", values: ["GET /pasteles/{pastel}/edit y PUT /pasteles/{pastel}", "edit y update"] },
          { label: "Borrar", values: ["DELETE /pasteles/{pastel}", "destroy"] },
        ],
      },
      {
        type: "p",
        text: "Ojo con los nombres en español: Laravel arma el parámetro pasando `pasteles` al singular con reglas del inglés, y no da `pastel`. Agrega `->parameters(['pasteles' => 'pastel'])` para que el binding funcione. Para una API, que no necesita pantallas de formulario, existe `Route::apiResource`, que omite `create` y `edit`. Y si un controlador tiene una sola acción, como el pago, escribe el método `__invoke` y registra la ruta con la clase sola: `Route::post('/pagar', PagoController::class)`.",
      },
      {
        type: "check",
        question: "Estás armando una API para una app móvil y registras `Route::resource('pedidos', ...)`. Un compañero te sugiere `Route::apiResource`. ¿Qué cambia?",
        options: [
          "Nada: son sinónimos, y `apiResource` existe solo para que el código se lea mejor.",
          "Se omiten `create` y `edit`, que solo muestran formularios HTML que una API no necesita.",
          "Se omiten `store` y `destroy`, porque en una API crear y borrar se hace con otras rutas.",
        ],
        answer: 1,
        explanation: "Una app móvil arma sus propias pantallas: solo necesita listar, ver, guardar, actualizar y borrar. `apiResource` registra esas cinco y deja afuera las rutas que devuelven formularios.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: el controlador que hace todo. Si `store` descuenta stock, cobra, manda emails y genera una factura, nadie lo podrá probar ni reutilizar. El controlador coordina: recibe, delega en una clase con esa lógica (por ejemplo `CrearPedido`) y responde.",
      },
      {
        type: "try",
        prompt: "Tu app tiene clientes. Escribe la línea de rutas que registra listar, ver, crear, editar y borrar clientes, y di qué método atiende `DELETE /clientes/5`.",
        answer: "`Route::resource('clientes', ClienteController::class);` La petición `DELETE /clientes/5` la atiende el método `destroy`, que recibe el cliente 5 gracias al route model binding.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus controladores devuelven `view('pasteles.index')`, pero todavía no escribiste esas vistas. En la próxima lección conoces Blade, la forma de armar páginas HTML con datos sin abrir agujeros de seguridad.",
      },
    ],
    keyTakeaways: [
      "Un controlador agrupa las acciones de una cosa de tu app; cada método atiende una ruta.",
      "El route model binding entrega el modelo ya buscado o responde 404 si no existe.",
      "`Route::resource` registra las siete acciones típicas; `apiResource` omite los formularios.",
      "El controlador coordina y delega: la lógica de negocio va en sus propias clases.",
    ],
  },
  {
    slug: "laravel-blade-plantillas",
    title: "Blade: páginas con datos (y sin XSS)",
    summary: "Arma vistas con Blade: mostrar datos escapados, condiciones y bucles, layouts y componentes, y por qué {{ }} te protege del XSS.",
    skillId: "laravel",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "armar vistas con layouts y componentes, y explicar por qué `{{ }}` te protege y `{!! !!}` no.",
    blocks: [
      {
        type: "p",
        text: "Tu controlador ya tiene la lista de pasteles. Ahora tienes que mostrarla en una página con el mismo encabezado y pie que el resto del sitio. Y hay un detalle peligroso: los clientes escriben reseñas, y alguien podría escribir código en lugar de texto.",
      },
      {
        type: "term",
        term: "Blade",
        definition: "el sistema de plantillas de Laravel: archivos HTML con marcas especiales para mostrar datos, repetir bloques y reutilizar partes. Viven en `resources/views` y terminan en `.blade.php`.",
      },
      { type: "h2", text: "Mostrar datos, repetir y decidir" },
      {
        type: "code",
        lang: "blade",
        code: `{{-- resources/views/pasteles/index.blade.php --}}
<x-layout titulo="Catálogo">
    <h1>Nuestros pasteles</h1>
    @forelse ($pasteles as $pastel)
        <article>
            <h2>{{ $pastel->nombre }}</h2>
            <p>Precio: {{ $pastel->precio / 100 }}</p>
            @if ($pastel->stock === 0)
                <span>Agotado</span>
            @endif
        </article>
    @empty
        <p>Todavía no hay pasteles.</p>
    @endforelse
</x-layout>`,
      },
      {
        type: "p",
        text: "`{{ $pastel->nombre }}` imprime un valor. `@forelse` recorre la lista y, si está vacía, muestra lo que hay en `@empty`. `@if` muestra algo solo si se cumple la condición. Las marcas que empiezan con `@` se llaman directivas.",
      },
      {
        type: "check",
        question: "La lista `$pasteles` llega vacía. ¿Qué muestra la página de arriba?",
        options: [
          "Un error, porque no hay nada que recorrer.",
          "El título y «Todavía no hay pasteles.»",
          "Solo el título, sin ningún mensaje.",
        ],
        answer: 1,
        explanation: "Para eso está `@forelse`: es un `@foreach` con una rama `@empty` que se muestra cuando la lista no tiene elementos.",
      },
      { type: "h2", text: "Por qué {{ }} te protege" },
      {
        type: "p",
        text: "Supón que alguien escribe esta reseña: `<script>robarSesion()</script>`. Si la imprimes tal cual, el navegador de cada visitante ejecuta ese código. Ese ataque se llama XSS.",
      },
      {
        type: "term",
        term: "XSS (cross-site scripting)",
        definition: "un ataque en el que alguien logra que tu página muestre código suyo, que luego se ejecuta en el navegador de otros usuarios, por ejemplo para robar su sesión.",
      },
      {
        type: "p",
        text: "`{{ }}` escapa lo que imprime: convierte `<` en `&lt;` y similares, así el navegador muestra el texto en lugar de ejecutarlo. `{!! !!}` imprime sin escapar. Úsalo solo con HTML que generaste tú o que limpiaste con una librería, nunca con texto que escribió un usuario.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `{!! $resena->texto !!}` «porque los saltos de línea no se ven». Es abrir la puerta al XSS. Escapa con `{{ }}` y, si necesitas saltos de línea, usa CSS (`white-space: pre-line`).",
      },
      { type: "h2", text: "Layouts y componentes" },
      {
        type: "callout",
        tone: "analogy",
        text: "Un componente es como un molde de galletas: lo diseñas una vez y lo usas cuantas veces quieras, cambiando el relleno. El layout es el molde más grande: el marco de la página, con un hueco donde va el contenido de cada pantalla.",
      },
      {
        type: "code",
        lang: "blade",
        code: `{{-- resources/views/components/layout.blade.php --}}
@props(['titulo' => 'Pastelería'])
<html>
<head><title>{{ $titulo }}</title></head>
<body>
    <nav><a href="{{ route('pasteles.index') }}">Catálogo</a></nav>
    {{ $slot }}
</body>
</html>`,
        caption: "Un layout como componente: recibe un título y pone el contenido en $slot.",
      },
      {
        type: "p",
        text: "Todo archivo en `resources/views/components` se usa como etiqueta con el prefijo `x-`: `<x-layout>`. Lo que pones adentro llega como `$slot`, y los atributos, como `titulo`, llegan como props. Con el mismo mecanismo armas botones, tarjetas o alertas reutilizables.",
      },
      {
        type: "try",
        prompt: "Quieres una alerta reutilizable que se use así: `<x-alerta tipo=\"error\">No se pudo guardar</x-alerta>`. ¿Qué escribirías en `components/alerta.blade.php`?",
        answer: "`@props(['tipo' => 'info'])` y debajo `<div class=\"alerta alerta-{{ $tipo }}\">{{ $slot }}</div>`. El prop `tipo` tiene un valor por defecto y el texto de adentro llega en `$slot`.",
      },
      {
        type: "p",
        text: "Si necesitas más interactividad, Laravel ofrece dos caminos: **Livewire**, componentes que reaccionan sin escribir JavaScript, e **Inertia**, para usar React o Vue con rutas y controladores de Laravel. Elige según lo que sabe tu equipo; Blade puro alcanza para muchísimos sitios.",
      },
      {
        type: "check",
        question: "Un cliente pone como nombre `<b>Ana</b>`. En la vista escribes `{{ $cliente->nombre }}`. ¿Qué ve el resto?",
        options: [
          "«Ana» en negrita, porque Blade imprime el HTML tal cual.",
          "El texto literal `<b>Ana</b>`, sin negrita.",
          "Un error de Blade, que no acepta etiquetas dentro de `{{ }}`.",
        ],
        answer: 1,
        explanation: "`{{ }}` escapa los caracteres especiales: el navegador muestra las etiquetas como texto en lugar de interpretarlas. Eso mismo frena un `<script>` malicioso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes rutas, controladores y vistas. Falta lo más importante: datos de verdad. El próximo módulo empieza por crear las tablas de la base de datos con migraciones.",
      },
    ],
    keyTakeaways: [
      "Blade mezcla HTML con directivas como `@if` y `@forelse` para mostrar datos.",
      "`{{ }}` escapa la salida y te protege del XSS; `{!! !!}` solo con HTML de confianza.",
      "Los componentes en `resources/views/components` se usan como `<x-nombre>` con props y `$slot`.",
      "Livewire e Inertia suman interactividad cuando Blade puro no alcanza.",
    ],
  },
  {
    slug: "laravel-migraciones",
    title: "Migraciones: la base de datos versionada",
    summary: "Crea y cambia tablas con migraciones en código, aplícalas con Artisan y aprende por qué una migración ya aplicada en producción no se edita.",
    skillId: "laravel",
    level: "principiante",
    minutes: 8,
    module: "Datos con Eloquent",
    objective: "crear y cambiar tablas con migraciones y explicar por qué no se edita una migración ya aplicada.",
    blocks: [
      {
        type: "p",
        text: "Agregas una columna `stock` a la tabla de pasteles desde un programa visual de base de datos. En tu computadora todo anda. Tu compañera baja el código y la app explota: su base no tiene esa columna. Y nadie recuerda qué cambios hay que hacer en producción.",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un archivo PHP que describe un cambio en la estructura de la base de datos (crear una tabla, agregar una columna) y cómo deshacerlo. Se guarda con el código, en Git.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las migraciones son como el historial de reformas de una casa: «2025: se agregó un baño; 2026: se amplió la cocina». Con esa lista, cualquiera puede construir una casa idéntica desde cero, o poner al día una que quedó en 2025.",
      },
      { type: "h2", text: "Crear una tabla" },
      {
        type: "code",
        lang: "php",
        caption: "Se crea con php artisan make:migration create_pasteles_table.",
        code: `<?php
return new class extends Migration {
    public function up(): void
    {
        Schema::create('pasteles', function (Blueprint $table) {
            $table->id();
            $table->string('nombre');
            $table->string('slug')->unique();
            $table->unsignedInteger('precio');           // en centavos
            $table->unsignedInteger('stock')->default(0);
            $table->timestamps();                        // created_at y updated_at
        });
    }
    public function down(): void { Schema::dropIfExists('pasteles'); }
};`,
      },
      {
        type: "p",
        text: "`up()` hace el cambio y `down()` lo deshace. `id()` crea la columna clave que se numera sola; `string` es un texto corto; `unsignedInteger`, un entero sin negativos; `unique()` impide dos pasteles con el mismo slug. Guardar el precio en centavos, como número entero, evita errores de redondeo con decimales.",
      },
      {
        type: "list",
        items: [
          "`php artisan migrate` aplica las migraciones que faltan, en orden.",
          "`php artisan migrate:rollback` deshace el último grupo aplicado.",
          "`php artisan migrate:fresh` borra todo y recrea desde cero: solo en tu computadora.",
        ],
      },
      {
        type: "check",
        question: "Tu compañera baja tu código con la migración nueva. ¿Qué hace para tener la columna `stock`?",
        options: [
          "Agrega la columna a mano en su base, copiando el tipo y el nombre que tú usaste.",
          "Ejecuta `php artisan migrate`, que aplica solo las migraciones que su base todavía no tiene.",
          "Borra su base de datos y te pide una copia de la tuya, para tener exactamente la misma estructura.",
        ],
        answer: 1,
        explanation: "Laravel guarda en la tabla `migrations` cuáles ya se aplicaron. `migrate` ejecuta solo las nuevas: todos quedan con la misma estructura, sin pasos manuales.",
      },
      { type: "h2", text: "Cambiar una tabla que ya existe" },
      {
        type: "p",
        text: "Para cambiar algo, no editas la migración vieja: creas una nueva. `Schema::table` modifica una tabla existente, y una clave foránea une dos tablas, por ejemplo cada pastel con su categoría.",
      },
      {
        type: "term",
        term: "Clave foránea",
        definition: "una columna que guarda el id de una fila de otra tabla, como `categoria_id` en pasteles. La base de datos impide que apunte a una categoría que no existe.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// php artisan make:migration add_categoria_id_to_pasteles_table
public function up(): void
{
    Schema::table('pasteles', function (Blueprint $table) {
        $table->foreignId('categoria_id')->nullable()->constrained();
    });
}`,
        caption: "foreignId()->constrained() crea la columna y la clave foránea hacia categorias.id.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una migración que ya corrió en producción no se edita nunca. Laravel la marcó como aplicada y no la volverá a ejecutar: tu cambio solo existiría en las bases nuevas. Corrige con otra migración.",
      },
      {
        type: "try",
        prompt: "Producción ya tiene la tabla `pasteles`. Ahora quieres guardar si cada pastel es apto para celíacos (sin gluten). ¿Qué pasos sigues?",
        answer: "1) `php artisan make:migration add_sin_gluten_to_pasteles_table`. 2) En `up()`, `Schema::table('pasteles', fn (Blueprint $t) => $t->boolean('sin_gluten')->default(false));` y en `down()`, `dropColumn('sin_gluten')`. 3) `php artisan migrate` en local, commit, y en el despliegue se aplica en producción. El valor por defecto evita problemas con las filas que ya existen.",
      },
      {
        type: "check",
        question: "Agregas una columna obligatoria (sin `nullable` ni `default`) a una tabla con 10.000 filas. ¿Qué es lo más probable?",
        options: [
          "La migración funciona y las filas existentes quedan con la columna vacía hasta que las edites.",
          "La migración falla o te obliga a decidir qué valor tienen las filas existentes.",
          "Laravel borra las filas que no tienen el dato para cumplir la regla.",
        ],
        answer: 1,
        explanation: "Las filas viejas no tienen ese dato. Hay que darle un valor por defecto o hacerla `nullable`. En tablas grandes, además, conviene cambiarlas en horas tranquilas: algunos cambios bloquean la tabla un rato.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las tablas ya existen. En la próxima lección conoces Eloquent, la forma de Laravel de leer y escribir esas filas como si fueran objetos de PHP.",
      },
    ],
    keyTakeaways: [
      "Una migración describe un cambio de esquema en código y se guarda en Git.",
      "`php artisan migrate` aplica solo las pendientes: todos los entornos quedan iguales.",
      "Para cambiar algo, crea una migración nueva; nunca edites una ya aplicada en producción.",
      "Al agregar columnas a tablas con datos, define `default` o `nullable`.",
    ],
  },
  {
    slug: "laravel-modelos-eloquent",
    title: "Modelos Eloquent: filas como objetos",
    summary: "Crea, lee, actualiza y borra filas con modelos Eloquent, convierte columnas con casts y evita la asignación masiva con $fillable y validated().",
    skillId: "laravel",
    level: "principiante",
    minutes: 8,
    module: "Datos con Eloquent",
    objective: "crear, leer, actualizar y borrar filas con un modelo, sin abrir la puerta a la asignación masiva.",
    blocks: [
      {
        type: "p",
        text: "Con PDO, guardar un pastel era escribir el SQL, preparar la consulta, pasar los valores y convertir el resultado en un array. Para cada tabla, lo mismo. Laravel te deja trabajar con las filas como objetos: `$pastel->nombre = 'Lemon pie'` y `$pastel->save()`.",
      },
      {
        type: "term",
        term: "Modelo",
        definition: "una clase que representa una tabla. Cada objeto del modelo es una fila y cada propiedad, una columna.",
      },
      {
        type: "term",
        term: "Eloquent",
        definition: "el ORM de Laravel: la capa que traduce entre objetos de PHP y filas de la base de datos, y escribe el SQL por ti.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Eloquent es como un traductor en una reunión: tú hablas PHP, la base de datos habla SQL, y él traduce en los dos sentidos. Como todo traductor, conviene saber qué dice en tu nombre: más adelante verás cómo mirar el SQL que genera.",
      },
      { type: "h2", text: "Tu primer modelo" },
      {
        type: "code",
        lang: "php",
        code: `<?php
// php artisan make:model Pastel
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class Pastel extends Model
{
    protected $table = 'pasteles';   // en inglés, Laravel adivina; en español, mejor decirlo
    protected $fillable = ['nombre', 'slug', 'precio', 'stock'];
    protected function casts(): array
    {
        return ['sin_gluten' => 'boolean', 'publicado_en' => 'datetime'];
    }
}`,
      },
      {
        type: "p",
        text: "Laravel deduce el nombre de la tabla con reglas del inglés: `Pastel` daría `pastels`. Por eso, con nombres en español, indica la tabla con `$table`. Los `casts` convierten columnas al leerlas: `sin_gluten` llega como `true` o `false`, y `publicado_en` como una fecha con la que puedes operar.",
      },
      { type: "h2", text: "Crear, leer, actualizar, borrar" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$pastel = Pastel::create(['nombre' => 'Lemon pie', 'slug' => 'lemon-pie', 'precio' => 1500000]);

$pastel = Pastel::find(1);          // null si no existe
$pastel = Pastel::findOrFail(1);    // 404 si no existe

$pastel->stock = 8;
$pastel->save();                    // UPDATE pasteles SET stock = 8 ...

$pastel->update(['precio' => 1600000]);
$pastel->delete();`,
      },
      {
        type: "check",
        question: "En un controlador buscas un pastel con un id que llega de la URL. ¿Qué método conviene si el pastel puede no existir?",
        options: [
          "`Pastel::find($id)` y seguir sin revisar, porque nunca falla.",
          "`Pastel::findOrFail($id)`, que responde 404 si no existe.",
          "`Pastel::all()` y buscarlo en PHP.",
        ],
        answer: 1,
        explanation: "`find` devuelve `null` y tu siguiente línea fallaría con un error 500. `findOrFail` corta con un 404 claro. Traer todos con `all()` es lento y no resuelve el problema.",
      },
      { type: "h2", text: "La trampa de la asignación masiva" },
      {
        type: "p",
        text: "`create` y `update` reciben un array y asignan varios campos de una vez. Es cómodo, pero peligroso si ese array viene directo del formulario: un usuario puede agregar campos que tú no pusiste.",
      },
      {
        type: "term",
        term: "Asignación masiva",
        definition: "llenar varios campos de un modelo de una sola vez con un array. Es un riesgo cuando el array trae campos que el usuario no debería poder cambiar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`User::create($request->all())` es un error clásico: si alguien agrega `es_admin=1` al formulario con las herramientas del navegador, se crea un administrador. Define `$fillable` con los campos permitidos y guarda solo `$request->validated()`, que verás en la lección de validación.",
      },
      {
        type: "p",
        text: "`$fillable` es una lista blanca: los campos que no están ahí se ignoran en `create` y `update`. Es tu segunda línea de defensa; la primera es validar y pasar solo lo validado.",
      },
      {
        type: "try",
        prompt: "Tu modelo `Pedido` tiene las columnas `cliente_id`, `total`, `estado` y `notas`. El cliente solo puede escribir las notas al crear el pedido. ¿Cómo armas el `create` para que no pueda tocar el total ni el estado?",
        answer: "El `total` y el `estado` los calcula tu código, no el formulario: `Pedido::create(['cliente_id' => $request->user()->id, 'total' => $carrito->total(), 'estado' => 'pendiente', 'notas' => $request->validated('notas')]);`. Del formulario solo tomas las notas, ya validadas.",
      },
      {
        type: "check",
        question: "`$fillable` incluye `nombre` y `precio`. Ejecutas `Pastel::create(['nombre' => 'Flan', 'precio' => 900, 'destacado' => true])`. ¿Qué pasa con `destacado`?",
        options: [
          "Se guarda como `true`, porque la columna existe en la tabla.",
          "Se ignora en silencio, porque no está en `$fillable`.",
          "Laravel lanza un error y no crea el pastel.",
        ],
        answer: 1,
        explanation: "Lo que no está en `$fillable` no se asigna. Como se ignora sin avisar, en desarrollo conviene activar el modo estricto de Eloquent, que lanza un error y te ayuda a darte cuenta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya creas y lees filas una por una. En la próxima lección pides muchas a la vez: filtrar, ordenar, paginar y recorrer tablas enormes sin agotar la memoria.",
      },
    ],
    keyTakeaways: [
      "Un modelo Eloquent representa una tabla; cada objeto es una fila.",
      "Con nombres en español, indica la tabla con `$table`; los `casts` convierten tipos al leer.",
      "`findOrFail` responde 404 si la fila no existe; `find` devuelve `null`.",
      "Define `$fillable` y guarda solo datos validados para evitar la asignación masiva.",
    ],
  },
  {
    slug: "laravel-consultas-y-paginacion",
    title: "Consultas, scopes y paginación",
    summary: "Filtra, ordena y pagina con el query builder de Eloquent, reutiliza condiciones con scopes y recorre tablas grandes sin agotar la memoria.",
    skillId: "laravel",
    level: "intermedio",
    minutes: 8,
    module: "Datos con Eloquent",
    objective: "filtrar, ordenar y paginar con el query builder, reutilizar condiciones con scopes y recorrer tablas grandes sin agotar memoria.",
    blocks: [
      {
        type: "p",
        text: "El catálogo creció a 3.000 pasteles. La página que hacía `Pastel::all()` tarda varios segundos y el servidor se queda sin memoria. Además, el cliente quiere ver solo los publicados, ordenados por precio y de a 20.",
      },
      {
        type: "term",
        term: "Query builder",
        definition: "la herramienta de Laravel para armar una consulta SQL encadenando métodos, como `where` y `orderBy`. La consulta se envía a la base recién cuando pides los resultados.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Armar una consulta es como completar un formulario de pedido en una panadería: «tortas, de chocolate, las más baratas primero, 20 por caja». Vas marcando opciones y el pedido se entrega recién cuando lo envías. Hasta entonces, no se horneó nada.",
      },
      { type: "h2", text: "Filtrar, ordenar y pedir" },
      {
        type: "code",
        lang: "php",
        code: `<?php
$pasteles = Pastel::query()
    ->where('stock', '>', 0)
    ->where('precio', '<=', 2000000)
    ->whereIn('categoria_id', [1, 4])
    ->orderBy('precio')
    ->paginate(20);           // aquí se ejecuta: 20 por página

$hayAgotados = Pastel::where('stock', 0)->exists();
$total = Pastel::where('stock', '>', 0)->count();`,
      },
      {
        type: "p",
        text: "Cada `where` suma una condición. Nada viaja a la base hasta un método final: `get()` trae todos los que coinciden, `first()` el primero, `count()` cuenta y `paginate()` trae una página. `exists()` solo pregunta si hay alguno, sin traer filas: es más rápido que contar.",
      },
      {
        type: "check",
        question: "¿En qué momento se ejecuta esta consulta en la base de datos? `$q = Pastel::where('stock', '>', 0)->orderBy('precio');`",
        options: [
          "Al escribir `where`, porque cada condición se manda a la base apenas se agrega.",
          "Al escribir `orderBy`, que es el último método de la cadena y la cierra.",
          "Todavía no: se ejecuta al llamar a `get()`, `first()` o `paginate()`.",
        ],
        answer: 2,
        explanation: "El query builder solo arma la consulta. Eso te permite agregar condiciones según el caso (por ejemplo, un filtro opcional de búsqueda) antes de ejecutarla.",
      },
      { type: "h2", text: "Paginar: de a pedazos" },
      {
        type: "p",
        text: "`paginate(20)` lee el número de página de la URL (`?page=3`), trae solo esas 20 filas y cuenta el total. En Blade, `{{ $pasteles->links() }}` dibuja los enlaces de página, y en una API el JSON ya incluye los datos de paginación.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`Pastel::all()` trae todas las filas y todas las columnas a la memoria. Con 50 filas no se nota; con dos millones, el servidor se cae. En listados, pagina siempre.",
      },
      {
        type: "p",
        text: "Si tienes que procesar todas las filas, por ejemplo para un informe nocturno, usa `lazyById(500)`: trae de a 500 y libera memoria entre tandas. Así recorres millones de filas con poca memoria.",
      },
      { type: "h2", text: "Scopes: condiciones con nombre" },
      {
        type: "p",
        text: "«Publicados y con stock» aparece en el catálogo, en el buscador y en el feed para redes. Si la regla cambia, tendrías que cambiarla en tres lugares. Un scope le pone nombre a esa condición dentro del modelo.",
      },
      {
        type: "term",
        term: "Scope",
        definition: "un método del modelo que agrega condiciones con nombre a una consulta, para reutilizarlas: `Pastel::disponibles()`.",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
// En el modelo Pastel
public function scopeDisponibles(Builder $query): void
{
    $query->whereNotNull('publicado_en')->where('stock', '>', 0);
}

// Uso: el prefijo scope desaparece
$pasteles = Pastel::disponibles()->orderBy('precio')->paginate(20);`,
        caption: "Un scope local: la regla vive en un solo lugar.",
      },
      {
        type: "try",
        prompt: "El buscador recibe un texto opcional `q`. Si viene, filtra por nombre; si no, muestra todo. ¿Cómo lo escribirías sin duplicar la consulta?",
        answer: "Con `when`, que agrega condiciones solo si el valor existe: `Pastel::disponibles()->when($request->input('q'), fn ($query, $q) => $query->where('nombre', 'like', \"%{$q}%\"))->paginate(20);` El valor va como parámetro de la consulta, así que no hay riesgo de inyección SQL.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para ver el SQL que arma Eloquent, cambia el final por `->toRawSql()` y muéstralo con `dd()`, que imprime un valor y corta la ejecución. Es la mejor forma de entender qué hace cada método.",
      },
      {
        type: "check",
        question: "Un proceso nocturno debe revisar los 2 millones de pedidos históricos. ¿Qué opción es la correcta?",
        options: [
          "`Pedido::all()->each(...)`.",
          "`Pedido::lazyById(500)->each(...)`.",
          "`Pedido::paginate(2000000)`.",
        ],
        answer: 1,
        explanation: "`all()` y una página gigante cargan todo en memoria a la vez. `lazyById` trae tandas pequeñas ordenadas por id y avanza sin repetir ni saltear filas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Lo que devuelve `get()` no es un array común: es una colección de Laravel, con decenas de métodos para transformar datos. La próxima lección te muestra cómo usarla y cuándo conviene más pedirle el trabajo a la base.",
      },
    ],
    keyTakeaways: [
      "El query builder arma la consulta y la ejecuta recién con `get`, `first`, `count` o `paginate`.",
      "Pagina los listados; nunca uses `all()` en tablas que crecen.",
      "Los scopes le ponen nombre a condiciones repetidas y las dejan en un solo lugar.",
      "Para procesar tablas enormes, `lazyById` recorre en tandas con poca memoria.",
    ],
  },
];

export default lessons;
