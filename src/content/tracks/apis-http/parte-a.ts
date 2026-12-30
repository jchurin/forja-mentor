import type { Lesson } from "../../types";

/** HTTP y diseño de APIs — lecciones 1 a 8. Plan: docs/curriculum/http-y-diseno-de-apis.md */
const lessons: Lesson[] = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "apis-que-es-una-api",
    title: "Qué es una API (y por qué todo se conecta así)",
    summary: "Qué es una API, quién es el cliente y quién el servidor, y cómo las apps que usas todos los días se piden datos entre sí.",
    skillId: "apis",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos: cómo se habla la web",
    objective: "explicar qué es una API, quién es el cliente y quién el servidor, y reconocer APIs en las apps que usas.",
    blocks: [
      {
        type: "p",
        text: "Abres una app de delivery. En segundos ves restaurantes cerca de ti, sus menús y cuánto tarda cada pedido. Esos datos no viven en tu teléfono: están en computadoras de la empresa, a cientos de kilómetros. ¿Cómo llega la lista de restaurantes hasta tu pantalla?",
      },
      {
        type: "p",
        text: "La app le **pide** los datos a otra computadora, y esa computadora le **responde**. Para que ese diálogo funcione, las dos tienen que ponerse de acuerdo en cómo se piden las cosas y cómo se contestan. Ese acuerdo tiene nombre.",
      },
      {
        type: "term",
        term: "API",
        definition: "un conjunto de reglas que dice qué le puedes pedir a un programa y cómo te va a responder. Es la puerta de entrada que un sistema ofrece a otros programas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el mostrador de una farmacia. No entras al depósito a buscar el remedio: lo pides en el mostrador, de una forma que el farmacéutico entiende, y te lo entregan. La API es ese mostrador. Tú no sabes cómo está ordenado el depósito y no necesitas saberlo.",
      },
      { type: "h2", text: "Cliente y servidor" },
      {
        type: "p",
        text: "En cada conversación hay dos papeles. El que pide es el **cliente**: tu navegador, la app del teléfono o incluso otro programa. El que responde es el **servidor**: una computadora que está siempre prendida esperando pedidos.",
      },
      {
        type: "term",
        term: "Cliente",
        definition: "el programa que hace un pedido a otro, por ejemplo el navegador, una app móvil o un script.",
      },
      {
        type: "term",
        term: "Servidor",
        definition: "el programa que recibe pedidos, los procesa y devuelve una respuesta. Suele correr en una computadora siempre encendida.",
      },
      {
        type: "diagram",
        caption: "La app es el cliente: pide datos a la API, que es la puerta del servidor, y recibe una respuesta.",
        layout: "flow",
        nodes: [
          { label: "App de delivery", sub: "cliente" },
          { label: "Pedido", sub: "«dame restaurantes cerca»" },
          { label: "API", sub: "la puerta del servidor", highlight: true },
          { label: "Respuesta", sub: "lista de restaurantes" },
        ],
      },
      {
        type: "check",
        question: "Un programa de facturación de tu empresa consulta cada noche el tipo de cambio del dólar en el sistema de un banco. En esa conversación, ¿quién es el cliente?",
        options: [
          "El banco, porque tiene los datos.",
          "El programa de facturación, porque es el que pide.",
          "Ninguno: entre dos programas no hay cliente ni servidor.",
        ],
        answer: 1,
        explanation: "El cliente es quien pide, no quien tiene más datos ni quien es más grande. Un programa puede ser cliente aunque no tenga pantalla ni usuario delante.",
      },
      { type: "h2", text: "Por qué casi todo usa APIs" },
      {
        type: "p",
        text: "Una misma empresa tiene una web, una app para Android, otra para iPhone y quizás un panel interno. Si cada una tuviera su propia copia de los datos, sería un caos. Con una API, todas piden a la misma puerta y ven lo mismo.",
      },
      {
        type: "list",
        items: [
          "**Separar el trabajo:** un equipo hace la app y otro el servidor; solo tienen que respetar la API.",
          "**Reutilizar:** una tienda online usa la API de un proveedor de pagos en vez de programar los cobros.",
          "**Cambiar por dentro sin romper por fuera:** el servidor puede cambiar de base de datos y la app ni se entera.",
        ],
      },
      {
        type: "p",
        text: "En esta ruta vas a trabajar con **APIs web**: las que se usan a través de internet con un protocolo llamado HTTP, que verás en la próxima lección. Son, por lejos, las más comunes en el trabajo diario.",
      },
      {
        type: "try",
        prompt: "Piensa en una app que usas mucho, como la del banco o una de mapas. Nombra dos datos que la app seguramente le pide a una API cada vez que la abres.",
        answer: "En una app de banco: tu saldo y tus últimos movimientos. En una de mapas: tu ubicación en el mapa y el tráfico de las calles cercanas. Ninguno de esos datos vive en tu teléfono: llegan como respuesta de una API, y por eso la app no muestra nada cuando no tienes conexión.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Confusión típica: creer que la API es la base de datos. La API es la puerta; detrás puede haber una base de datos, otros servicios o cálculos. Justamente sirve para que el cliente no toque la base de datos directamente.",
      },
      {
        type: "check",
        question: "Una startup hace una app móvil y deja que la app se conecte directo a la base de datos, con usuario y contraseña guardados en la app. ¿Cuál es el problema principal?",
        options: [
          "Ninguno: es más rápido que pasar por una API y la contraseña queda protegida dentro de la app.",
          "Cualquiera que abra la app puede sacar esa contraseña y leer o borrar todos los datos.",
          "Que las bases de datos no aceptan conexiones desde teléfonos.",
        ],
        answer: 1,
        explanation: "Todo lo que va dentro de una app puede extraerse. Con una API en el medio, el servidor decide qué puede pedir cada usuario y la base de datos nunca queda expuesta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es una API y quién habla con quién. En la próxima lección vas a ver el idioma concreto de esa conversación: cómo es, letra por letra, un pedido HTTP y su respuesta, y vas a hacer el tuyo desde la terminal.",
      },
    ],
    keyTakeaways: [
      "Una API es el conjunto de reglas para pedirle cosas a un programa y recibir respuestas.",
      "El cliente es quien pide y el servidor quien responde, sin importar su tamaño.",
      "Las APIs permiten que muchas apps compartan los mismos datos sin tocar la base de datos directamente.",
    ],
  },
  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "apis-peticion-y-respuesta",
    title: "Pedido y respuesta: el idioma de HTTP",
    summary: "Las partes de una petición y una respuesta HTTP, cómo se lee una URL y tu primera petición con curl desde la terminal.",
    skillId: "apis",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos: cómo se habla la web",
    objective: "leer las partes de una petición y de una respuesta HTTP, incluida la URL, y hacer tu primera petición con `curl`.",
    blocks: [
      {
        type: "p",
        text: "Tu navegador y el servidor de una tienda online nunca se vieron, fueron programados por personas distintas y quizás en lenguajes distintos. Aun así se entienden a la primera. Lo logran porque los dos hablan el mismo idioma, con reglas escritas y públicas.",
      },
      {
        type: "term",
        term: "HTTP",
        definition: "el protocolo, es decir, el conjunto de reglas de conversación, que usan navegadores, apps y servidores para pedir y enviar datos por internet.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una carta con sobre. El sobre dice a quién va y qué tipo de envío es; adentro va el contenido. Una petición HTTP es igual: primero una línea que dice qué quieres y dónde, después etiquetas con datos extra y, a veces, un contenido.",
      },
      { type: "h2", text: "Las partes de una petición" },
      {
        type: "code",
        lang: "http",
        code: `POST /api/pedidos HTTP/1.1
Host: tienda.ejemplo.com
Content-Type: application/json

{"productoId": 17, "cantidad": 2}`,
        caption: "Una petición para crear un pedido, tal como viaja por la red.",
      },
      {
        type: "p",
        text: "La primera línea dice **qué** quieres hacer (`POST`, crear algo), **sobre qué** (`/api/pedidos`) y la versión del protocolo. Después vienen las **cabeceras**, una por línea, como `Host`, que dice a qué sitio va. Una línea en blanco separa el **cuerpo**: los datos que envías.",
      },
      {
        type: "term",
        term: "Cabecera (header)",
        definition: "una etiqueta del tipo `Nombre: valor` que acompaña al mensaje con información extra, como el formato de los datos o quién eres.",
      },
      { type: "h2", text: "Las partes de una respuesta" },
      {
        type: "code",
        lang: "http",
        code: `HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/pedidos/981

{"id": 981, "estado": "pendiente"}`,
        caption: "La respuesta del servidor: código de estado, cabeceras y cuerpo.",
      },
      {
        type: "p",
        text: "La respuesta tiene la misma forma. La primera línea trae un **código de estado**: `201 Created` dice «listo, lo creé». Las cabeceras agregan datos, como `Location`, la dirección del pedido nuevo. El cuerpo trae el pedido creado.",
      },
      {
        type: "check",
        question: "Recibes esta respuesta: `HTTP/1.1 404 Not Found`, sin cuerpo. ¿En qué parte del mensaje está la información más importante?",
        options: [
          "En el cuerpo, que debería traer el detalle pero llegó vacío por un error.",
          "En la primera línea: el código `404` ya te dice que eso no existe.",
          "En las cabeceras, que siempre explican el error.",
        ],
        answer: 1,
        explanation: "El código de estado de la primera línea resume el resultado. Muchas respuestas no tienen cuerpo y aun así dicen todo lo necesario.",
      },
      { type: "h2", text: "Cómo se lee una URL" },
      {
        type: "p",
        text: "La URL es la dirección de lo que pides. Tiene partes con funciones distintas, y conocerlas te ahorra muchos errores al llamar una API.",
      },
      {
        type: "diagram",
        caption: "La URL `https://tienda.ejemplo.com/api/productos?categoria=libros&pagina=2` partida en piezas.",
        layout: "flow",
        nodes: [
          { label: "https://", sub: "esquema: cómo conectarse" },
          { label: "tienda.ejemplo.com", sub: "dominio: a qué servidor" },
          { label: "/api/productos", sub: "ruta: qué cosa", highlight: true },
          { label: "?categoria=libros&pagina=2", sub: "query: opciones extra" },
        ],
      },
      {
        type: "p",
        text: "Lo que va después del `?` es la **query string**: pares `clave=valor` separados por `&`. Sirven para filtrar u ordenar. Si un valor tiene espacios o tildes, se **codifica**: «café con leche» viaja como `caf%C3%A9%20con%20leche`.",
      },
      { type: "h2", text: "Tu primera petición" },
      {
        type: "p",
        text: "`curl` es un programa de terminal que hace peticiones HTTP. Viene instalado en macOS, Linux y Windows 10 o posterior. Con `-i` te muestra también la línea de estado y las cabeceras de la respuesta.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Pide un recurso de una API pública de prueba
curl -i "https://httpbin.org/get?ciudad=Lima"

# -v muestra además lo que envía curl (líneas con >)
curl -v "https://httpbin.org/get"`,
      },
      {
        type: "try",
        prompt: "Ejecuta `curl -i \"https://httpbin.org/get?ciudad=Lima\"`. Busca en la salida el código de estado, una cabecera y el valor de `ciudad` dentro del cuerpo.",
        answer: "La primera línea dice algo como `HTTP/2 200` (la versión puede variar). Verás cabeceras como `content-type: application/json`. Después de la línea en blanco aparece un JSON con `\"args\": {\"ciudad\": \"Lima\"}`: el servidor te devuelve lo que recibió en la query string.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: pegar una URL con espacios o con `&` en la terminal sin comillas. La terminal interpreta el `&` como «ejecuta en segundo plano» y corta la URL. Pon siempre la URL entre comillas.",
      },
      {
        type: "check",
        question: "Una app llama a `https://api.ejemplo.com/productos?orden=precio`. ¿Qué parte le dice al servidor cómo ordenar los resultados?",
        options: [
          "El dominio `api.ejemplo.com` de la URL.",
          "La ruta `/productos`.",
          "La query string `orden=precio`.",
          "El esquema `https`.",
        ],
        answer: 2,
        explanation: "La ruta dice qué cosa pides (productos) y la query string agrega opciones sobre esa cosa, como el orden o un filtro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La primera palabra de cada petición, el método, decide qué le pasa a los datos. En la próxima lección vas a ver los cinco métodos que usarás casi siempre y por qué algunos se pueden repetir sin miedo.",
      },
    ],
    keyTakeaways: [
      "Una petición tiene línea inicial (método y ruta), cabeceras y un cuerpo opcional.",
      "Una respuesta tiene línea de estado, cabeceras y un cuerpo opcional.",
      "La URL se divide en esquema, dominio, ruta y query string; los valores especiales se codifican.",
      "`curl -i` y `curl -v` te muestran la conversación HTTP real.",
    ],
  },
  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "apis-metodos-http",
    title: "Métodos: GET, POST, PUT, PATCH y DELETE",
    summary: "Qué hace cada método HTTP, cuál elegir para cada operación y qué significa que un método sea seguro o idempotente.",
    skillId: "apis",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos: cómo se habla la web",
    objective: "elegir el método correcto para cada operación y explicar qué significa que un método sea seguro o idempotente.",
    blocks: [
      {
        type: "p",
        text: "En una app de tareas puedes ver la lista, crear una tarea, cambiarle el título y borrarla. Todas apuntan a «tareas», pero hacen cosas muy distintas. El servidor necesita saber cuál quieres antes de mirar nada más.",
      },
      {
        type: "term",
        term: "Método HTTP",
        definition: "la palabra al inicio de la petición que dice qué acción quieres hacer sobre la dirección indicada: leer, crear, reemplazar, modificar o borrar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una biblioteca. Con el mismo libro puedes consultarlo, donar uno nuevo, cambiar una edición por otra, corregir una página o retirarlo del catálogo. El libro es la ruta; lo que haces con él es el método.",
      },
      { type: "h2", text: "Los cinco que usarás casi siempre" },
      {
        type: "compare",
        caption: "Los métodos más comunes, con una API de tareas",
        columns: ["Para qué sirve", "Ejemplo"],
        rows: [
          { label: "GET", values: ["Leer, sin cambiar nada", "`GET /tareas/7`"] },
          { label: "POST", values: ["Crear algo nuevo o disparar una acción", "`POST /tareas` con la tarea en el cuerpo"] },
          { label: "PUT", values: ["Reemplazar el recurso completo", "`PUT /tareas/7` con la tarea entera"] },
          { label: "PATCH", values: ["Cambiar solo algunos campos", "`PATCH /tareas/7` con `{\"hecha\": true}`"] },
          { label: "DELETE", values: ["Borrar", "`DELETE /tareas/7`"] },
        ],
      },
      {
        type: "p",
        text: "La diferencia entre `PUT` y `PATCH` confunde al principio. Con `PUT` mandas la tarea completa y el servidor la reemplaza tal cual: si olvidas un campo, ese campo se pierde. Con `PATCH` mandas solo lo que cambia.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Marcar la tarea 7 como hecha, sin tocar el resto
const respuesta = await fetch("https://api.ejemplo.com/tareas/7", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ hecha: true }),
});
console.log(respuesta.status); // 200 si salió bien`,
        caption: "`fetch` hace peticiones desde JavaScript; `method` elige el método.",
      },
      {
        type: "check",
        question: "Un usuario cambia solo su foto de perfil en una app. ¿Qué petición encaja mejor?",
        options: [
          "`GET /usuarios/42?foto=nueva.jpg`, pasando la foto en la URL.",
          "`PATCH /usuarios/42` con la foto nueva en el cuerpo.",
          "`PUT /usuarios/42` con solo la foto en el cuerpo.",
        ],
        answer: 1,
        explanation: "`PATCH` cambia solo los campos enviados. Un `PUT` con solo la foto reemplazaría al usuario entero y borraría su nombre y su correo. Y `GET` nunca debe modificar datos.",
      },
      { type: "h2", text: "Seguro e idempotente: dos propiedades clave" },
      {
        type: "p",
        text: "Las redes fallan. A veces la app envía una petición, se corta la señal y no sabe si llegó. ¿Puede volver a enviarla? Depende del método, y para eso existen dos palabras.",
      },
      {
        type: "term",
        term: "Método seguro",
        definition: "un método que solo lee y no cambia nada en el servidor. `GET` es seguro.",
      },
      {
        type: "term",
        term: "Idempotente",
        definition: "que repetir la misma petición deja el servidor igual que hacerla una sola vez. `GET`, `PUT` y `DELETE` lo son; `POST` no.",
      },
      {
        type: "list",
        items: [
          "Repetir `DELETE /tareas/7` dos veces: la tarea sigue borrada. Mismo resultado final.",
          "Repetir `PUT /tareas/7` con los mismos datos: la tarea queda igual. Mismo resultado final.",
          "Repetir `POST /tareas`: se crean **dos** tareas. Resultado distinto.",
        ],
      },
      {
        type: "try",
        prompt: "Un `PATCH /cuentas/5` con `{\"saldo\": 100}` y otro con `{\"sumar\": 100}`. ¿Cuál de los dos es idempotente?",
        answer: "El primero: fijar el saldo en 100 da 100 aunque lo repitas diez veces. El segundo suma 100 cada vez, así que repetirlo cambia el resultado. Por eso se dice que la idempotencia de `PATCH` depende de cómo lo diseñes.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: usar `GET` para acciones, como `GET /tareas/7/borrar`. Los navegadores, los buscadores y las cachés asumen que `GET` no cambia nada y pueden repetirlo o precargarlo por su cuenta. Un buscador que recorre tu sitio podría borrar datos.",
      },
      {
        type: "check",
        question: "Tu app envía `POST /pagos` y la conexión se corta antes de recibir respuesta. ¿Por qué es arriesgado reintentar automáticamente?",
        options: [
          "Porque `POST` no es idempotente: si el primero llegó, el reintento puede cobrar dos veces.",
          "Porque los servidores rechazan siempre el segundo `POST` que llega con el mismo cuerpo.",
          "No hay riesgo: HTTP detecta y descarta los duplicados automáticamente si el cuerpo es idéntico.",
        ],
        answer: 0,
        explanation: "HTTP no detecta duplicados por sí solo. Como `POST` no es idempotente, reintentar puede repetir el cobro. En el módulo de diseño verás cómo hacerlo seguro con una clave de idempotencia.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo pedir. Ahora toca entender cómo te contesta el servidor: en la próxima lección verás los códigos de estado, tres dígitos que te dicen si salió bien, si te equivocaste tú o si falló el servidor.",
      },
    ],
    keyTakeaways: [
      "El método dice qué hacer: GET lee, POST crea, PUT reemplaza, PATCH modifica y DELETE borra.",
      "GET es seguro: nunca debe cambiar datos.",
      "GET, PUT y DELETE son idempotentes; POST no, y por eso reintentarlo es arriesgado.",
    ],
  },
  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "apis-codigos-de-estado",
    title: "Códigos de estado: el resultado en tres dígitos",
    summary: "Las cinco familias de códigos de estado, los que más vas a usar y cómo leerlos para saber si el problema está en el cliente o en el servidor.",
    skillId: "apis",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos: cómo se habla la web",
    objective: "elegir el código de estado correcto para una respuesta y diagnosticar un problema a partir del código que recibes.",
    blocks: [
      {
        type: "p",
        text: "Tu app intenta guardar un formulario y no funciona. ¿Mandaste mal un dato? ¿No tienes permiso? ¿Se cayó el servidor? Cada caso se arregla distinto, y adivinar cuesta horas. La respuesta HTTP te lo dice en tres dígitos, antes de leer nada más.",
      },
      {
        type: "term",
        term: "Código de estado",
        definition: "un número de tres dígitos en la primera línea de la respuesta que resume qué pasó con tu petición.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el semáforo de un trámite: verde, «listo»; amarillo, «ve a otra ventanilla»; rojo, «faltan papeles» o «el sistema está caído». El primer dígito es el color; los otros dos dan el detalle.",
      },
      { type: "h2", text: "Las cinco familias" },
      {
        type: "compare",
        caption: "El primer dígito dice de qué tipo es el resultado",
        columns: ["Significado", "Ejemplos comunes"],
        rows: [
          { label: "1xx", values: ["Información intermedia (casi nunca la verás)", "`101 Switching Protocols`"] },
          { label: "2xx", values: ["Salió bien", "`200 OK`, `201 Created`, `204 No Content`"] },
          { label: "3xx", values: ["Está en otro lado o no cambió", "`301`, `302`, `304 Not Modified`"] },
          { label: "4xx", values: ["Error de quien pidió", "`400`, `401`, `403`, `404`, `409`, `422`, `429`"] },
          { label: "5xx", values: ["Error del servidor", "`500`, `502`, `503`, `504`"] },
        ],
      },
      {
        type: "p",
        text: "La regla más útil: un **4xx** significa que el cliente debe cambiar algo antes de reintentar. Un **5xx** significa que el problema está del otro lado, y quizás reintentar más tarde funcione.",
      },
      {
        type: "check",
        question: "Tu app recibe `503 Service Unavailable` al pedir el catálogo. ¿Qué conviene hacer?",
        options: [
          "Revisar los datos que envió la app, porque seguro están mal.",
          "Esperar un poco y reintentar: el servidor está saturado o en mantenimiento.",
          "Pedirle al usuario que inicie sesión de nuevo, porque su sesión probablemente venció.",
        ],
        answer: 1,
        explanation: "Un 5xx indica un problema del servidor, no de tu petición. `503` en particular suele ser temporal, así que reintentar con espera es razonable.",
      },
      { type: "h2", text: "Los que vas a usar todos los días" },
      {
        type: "list",
        items: [
          "`200 OK`: todo bien, y la respuesta trae datos. `201 Created`: creaste algo; suele venir con `Location`.",
          "`204 No Content`: salió bien y no hay nada que devolver, típico tras un `DELETE`.",
          "`400 Bad Request`: la petición está mal formada, por ejemplo un JSON roto.",
          "`401 Unauthorized`: no sabemos quién eres. `403 Forbidden`: sabemos quién eres y no tienes permiso.",
          "`404 Not Found`: eso no existe. `409 Conflict`: choca con el estado actual, como un correo ya registrado.",
        ],
      },
      {
        type: "p",
        text: "Dos más aparecen seguido: `422 Unprocessable Content`, cuando el JSON está bien escrito pero un dato no es válido (una cantidad negativa), y `429 Too Many Requests`, cuando pediste demasiado en poco tiempo.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `const res = await fetch("https://api.ejemplo.com/tareas/7");

if (res.ok) {                 // true para cualquier 2xx
  const tarea = await res.json();
  console.log(tarea.titulo);
} else if (res.status === 404) {
  console.log("Esa tarea no existe");
} else if (res.status >= 500) {
  console.log("Falla del servidor, reintenta más tarde");
}`,
        caption: "`fetch` no lanza error por un 404 o un 500: tienes que mirar `res.ok` o `res.status`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos errores típicos. Del lado del servidor: responder `200 OK` con `{\"error\": true}` en el cuerpo; rompe métricas, reintentos y cachés. Del lado del cliente: asumir que `fetch` falla ante un 404; solo falla si no hubo respuesta, como un corte de red.",
      },
      {
        type: "try",
        prompt: "Elige el código para cada caso: (a) alguien pide el pedido 99 y no existe; (b) un usuario sin sesión intenta ver su perfil; (c) un usuario logueado intenta borrar el pedido de otra persona; (d) el servidor intenta conectarse a la base de datos y falla.",
        answer: "(a) `404 Not Found`. (b) `401 Unauthorized`: falta identificarse. (c) `403 Forbidden`: sabemos quién es, pero no tiene permiso (algunas APIs responden `404` para no revelar que el pedido existe). (d) `500 Internal Server Error` o `503` si es temporal.",
      },
      {
        type: "check",
        question: "Un formulario de registro envía un correo que ya está en uso. ¿Qué código comunica mejor el problema?",
        options: [
          "`500 Internal Server Error`",
          "`409 Conflict`",
          "`200 OK` con un mensaje de error",
          "`404 Not Found`",
        ],
        answer: 1,
        explanation: "La petición es válida, pero choca con algo que ya existe: eso es un conflicto. No es culpa del servidor (500) ni falta nada (404), y un 200 haría creer al cliente que el registro funcionó.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer la primera línea de cada mensaje. En la próxima lección vas a mirar las cabeceras y el formato JSON: cómo le dices al servidor qué le mandas y qué quieres recibir.",
      },
    ],
    keyTakeaways: [
      "El primer dígito del código resume el resultado: 2xx bien, 3xx en otro lado, 4xx error del cliente, 5xx error del servidor.",
      "Ante un 4xx hay que cambiar la petición; ante un 5xx puede tener sentido reintentar más tarde.",
      "401 significa «no sé quién eres» y 403 «sé quién eres y no puedes».",
      "`fetch` no falla por un código de error: revisa `res.ok` o `res.status`.",
    ],
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "apis-cabeceras-y-json",
    title: "Cabeceras y JSON: los datos y sus etiquetas",
    summary: "Qué es JSON, cómo enviarlo y recibirlo con fetch, y para qué sirven las cabeceras Content-Type y Accept.",
    skillId: "apis",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos: cómo se habla la web",
    objective: "enviar y recibir JSON con `fetch` usando las cabeceras `Content-Type` y `Accept` correctas.",
    blocks: [
      {
        type: "p",
        text: "Envías un pedido a una API y responde `400 Bad Request`. Revisas los datos: están perfectos. El problema es otro: el servidor recibió un texto y no supo que era JSON, porque nadie se lo dijo. Las cabeceras existen justamente para eso.",
      },
      {
        type: "term",
        term: "JSON",
        definition: "un formato de texto para escribir datos con llaves, corchetes y pares `\"clave\": valor`. Es el formato más usado por las APIs web.",
      },
      { type: "h2", text: "Qué es JSON" },
      {
        type: "code",
        lang: "json",
        code: `{
  "id": 981,
  "cliente": "Ana Torres",
  "pagado": false,
  "total": 25400.5,
  "productos": [
    { "nombre": "Yerba", "cantidad": 2 },
    { "nombre": "Mate", "cantidad": 1 }
  ],
  "cupon": null
}`,
        caption: "Un pedido en JSON: textos, números, verdadero/falso, listas, objetos y `null`.",
      },
      {
        type: "p",
        text: "JSON tiene pocas reglas: las claves van entre comillas dobles, los textos también, y los números van sin comillas. No admite comentarios ni comas al final de una lista. Casi todos los lenguajes lo leen y escriben con una línea de código.",
      },
      {
        type: "check",
        question: "¿Cuál de estos textos es JSON válido?",
        options: [
          "`{nombre: \"Ana\", edad: 30}`",
          "`{\"nombre\": 'Ana', \"edad\": 30}`",
          "`{\"nombre\": \"Ana\", \"edad\": 30}`",
          "`{\"nombre\": \"Ana\", \"edad\": 30,}`",
        ],
        answer: 2,
        explanation: "JSON exige comillas dobles en claves y textos y no acepta comas finales. La primera opción no tiene comillas en la clave, la segunda usa comillas simples y la cuarta tiene una coma de más.",
      },
      { type: "h2", text: "Cabeceras: las etiquetas del mensaje" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una caja de mudanza. El contenido es lo importante, pero la etiqueta «Frágil: vasos» le dice a quien la recibe cómo tratarla. `Content-Type` es esa etiqueta: dice qué hay en el cuerpo.",
      },
      {
        type: "term",
        term: "Content-Type",
        definition: "la cabecera que dice en qué formato está el cuerpo del mensaje, por ejemplo `application/json` o `text/html`.",
      },
      {
        type: "term",
        term: "Accept",
        definition: "la cabecera con la que el cliente dice qué formatos prefiere recibir en la respuesta.",
      },
      {
        type: "p",
        text: "`Content-Type` va en cualquier mensaje con cuerpo: en tu petición, para el servidor, y en la respuesta, para ti. `Accept` va solo en la petición. Si el servidor no puede responder en ningún formato que aceptas, puede contestar `406 Not Acceptable`.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `const res = await fetch("https://api.ejemplo.com/pedidos", {
  method: "POST",
  headers: {
    "Content-Type": "application/json", // lo que envío
    "Accept": "application/json",       // lo que quiero recibir
  },
  body: JSON.stringify({ productoId: 17, cantidad: 2 }),
});
const pedido = await res.json(); // texto JSON → objeto
console.log(pedido.id);`,
        caption: "`JSON.stringify` convierte el objeto en texto JSON; `res.json()` hace lo contrario.",
      },
      {
        type: "p",
        text: "Fíjate en las dos conversiones. El cuerpo viaja siempre como **texto**, así que antes de enviarlo lo pasas a JSON con `JSON.stringify`, y al recibirlo lo vuelves objeto con `res.json()`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: mandar `body: { cantidad: 2 }` sin `JSON.stringify`. JavaScript lo convierte en el texto `[object Object]` y el servidor recibe basura. Otro clásico: olvidar `Content-Type` y que el servidor ignore el cuerpo.",
      },
      { type: "h2", text: "Otras cabeceras que vas a ver" },
      {
        type: "list",
        items: [
          "`Authorization`: tus credenciales, por ejemplo `Bearer <token>`. La verás en el módulo de acceso.",
          "`User-Agent`: qué programa hace la petición (navegador, `curl`, tu app).",
          "`Cache-Control`: cuánto tiempo puede guardarse la respuesta. Tiene lección propia.",
          "Los nombres de cabecera no distinguen mayúsculas: `content-type` y `Content-Type` son la misma.",
        ],
      },
      {
        type: "try",
        prompt: "Ejecuta `curl -i -X POST \"https://httpbin.org/post\" -H \"Content-Type: application/json\" -d '{\"cantidad\": 2}'`. Busca en la respuesta el campo `json`. ¿Qué pasa si quitas la cabecera `-H`?",
        answer: "Con la cabecera, httpbin muestra `\"json\": {\"cantidad\": 2}`: entendió que era JSON. Sin ella, `curl -d` envía `Content-Type: application/x-www-form-urlencoded`, el campo `json` queda en `null` y el texto aparece en `form`. Mismo cuerpo, etiqueta distinta, interpretación distinta.",
      },
      {
        type: "check",
        question: "Tu servidor responde un JSON correcto, pero el navegador lo muestra como texto plano y la app falla al hacer `res.json()`. ¿Qué es lo primero que revisarías?",
        options: [
          "El `Content-Type` de la respuesta: quizás el servidor lo envía como `text/html`.",
          "El método de la petición: quizás la app usa `POST` donde el servidor espera `GET`.",
          "La query string de la URL: quizás falta `?formato=json` para que llegue como JSON.",
        ],
        answer: 0,
        explanation: "Si la etiqueta dice que es HTML, muchos clientes y herramientas lo tratan como HTML. El servidor debe responder con `Content-Type: application/json`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya dominas la forma de los mensajes. En el próximo módulo bajas un nivel: qué pasa entre que escribes una URL y llega el primer byte, y por qué eso define la velocidad de tu app.",
      },
    ],
    keyTakeaways: [
      "JSON es texto con reglas estrictas: comillas dobles y sin comas finales.",
      "`Content-Type` dice qué hay en el cuerpo; `Accept` dice qué quieres recibir.",
      "El cuerpo viaja como texto: `JSON.stringify` para enviar y `res.json()` para leer.",
    ],
  },
  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "apis-del-dominio-a-la-conexion",
    title: "Qué pasa antes del primer byte: DNS, TCP, TLS y HTTP/2",
    summary: "Los pasos entre escribir una URL y recibir la respuesta: DNS, conexión, cifrado TLS, y cómo HTTP/2 y HTTP/3 ahorran tiempo.",
    skillId: "apis",
    level: "principiante",
    minutes: 8,
    module: "Bajo el capó",
    objective: "explicar los pasos que separan escribir una URL de recibir la respuesta y por qué reutilizar conexiones acelera una app.",
    blocks: [
      {
        type: "p",
        text: "Tu API responde en 20 milisegundos según sus logs, pero los usuarios de Bogotá sienten que tarda casi medio segundo. El servidor no miente: el tiempo se va **antes** de que tu petición llegue. Para encontrarlo hay que ver qué pasa por debajo de HTTP.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en llamar a un negocio. Primero buscas su número en la guía (DNS). Después marcas y esperas que atiendan (conexión). Luego confirman que eres tú y hablan en un código que nadie más entiende (cifrado). Recién ahí haces tu pedido (HTTP).",
      },
      { type: "h2", text: "Los cuatro pasos" },
      {
        type: "diagram",
        caption: "Antes de enviar la petición HTTP, el cliente encuentra el servidor, se conecta y cifra la conexión. Cada paso suma espera.",
        layout: "flow",
        nodes: [
          { label: "DNS", sub: "nombre → dirección IP" },
          { label: "TCP", sub: "abrir la conexión" },
          { label: "TLS", sub: "verificar y cifrar" },
          { label: "HTTP", sub: "petición y respuesta", highlight: true },
        ],
      },
      {
        type: "term",
        term: "DNS",
        definition: "el sistema que traduce un nombre como `api.ejemplo.com` a la dirección numérica (IP) de la computadora que lo atiende, como una guía telefónica.",
      },
      {
        type: "term",
        term: "TCP",
        definition: "el protocolo que abre una conexión confiable entre dos computadoras y se asegura de que los datos lleguen completos y en orden.",
      },
      {
        type: "term",
        term: "TLS",
        definition: "el protocolo que verifica la identidad del servidor con un certificado y cifra la conexión. Es la «S» de HTTPS.",
      },
      {
        type: "p",
        text: "Cada paso necesita al menos un viaje de ida y vuelta entre cliente y servidor. Si el servidor está lejos, cada viaje tarda más. Por eso la misma API se siente rápida desde la ciudad del servidor y lenta desde otro continente.",
      },
      {
        type: "check",
        question: "Una app hace 30 peticiones seguidas a la misma API y abre una conexión nueva para cada una. ¿Qué está desperdiciando?",
        options: [
          "Nada: abrir conexiones es gratis porque HTTP no mantiene estado.",
          "El tiempo de conectar y cifrar, que paga 30 veces en lugar de una.",
          "Solo memoria del servidor, que guarda cada conexión; el usuario no lo nota.",
        ],
        answer: 1,
        explanation: "Los pasos TCP y TLS se pagan por conexión, no por petición. Reutilizar una conexión abierta los evita en las peticiones siguientes, y el usuario lo nota sobre todo en redes lentas.",
      },
      { type: "h2", text: "HTTPS siempre" },
      {
        type: "p",
        text: "Sin TLS, cualquiera en la misma red wifi puede leer o cambiar lo que viaja: contraseñas, tokens, datos de tarjeta. Con HTTPS, el contenido va cifrado y el certificado garantiza que hablas con el servidor real y no con un impostor.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: desactivar la verificación de certificados porque «da error en desarrollo» (por ejemplo, `curl -k`) y dejarlo así en producción. Eso vuelve inútil el cifrado: aceptas cualquier certificado, incluido el de un atacante. Arregla el certificado, no la verificación.",
      },
      { type: "h2", text: "HTTP/1.1, HTTP/2 y HTTP/3" },
      {
        type: "p",
        text: "Las versiones de HTTP no cambian lo que ya aprendiste: métodos, rutas, cabeceras y códigos significan lo mismo. Cambia cómo viajan los mensajes por la conexión, y eso afecta mucho la velocidad.",
      },
      {
        type: "compare",
        caption: "Lo que cambia entre versiones, sin cambiar el significado de los mensajes",
        columns: ["Cómo viajan los mensajes", "Qué ganas"],
        rows: [
          { label: "HTTP/1.1", values: ["Texto; una petición a la vez por conexión", "Simple y universal"] },
          { label: "HTTP/2", values: ["Binario; muchas peticiones a la vez por una sola conexión", "Menos conexiones y menos espera"] },
          { label: "HTTP/3", values: ["Igual que HTTP/2, pero sobre QUIC, un protocolo más nuevo que reemplaza a TCP", "Conecta más rápido y tolera mejor redes móviles inestables"] },
        ],
      },
      {
        type: "p",
        text: "No tienes que elegir la versión a mano: navegador y servidor negocian la mejor que ambos soporten. Tu trabajo es que el servidor, o el balanceador (el servidor que reparte el tráfico entre varias copias de tu app) delante de él, tenga HTTP/2 activado y que tus clientes reutilicen conexiones.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Desglosa el tiempo de cada paso (en segundos)
curl -s -o /dev/null "https://httpbin.org/get" -w "dns: %{time_namelookup}
tcp: %{time_connect}
tls: %{time_appconnect}
primer byte: %{time_starttransfer}
total: %{time_total}
"`,
        caption: "Cada valor es acumulado desde el inicio: la diferencia entre dos líneas es lo que tardó ese paso.",
      },
      {
        type: "try",
        prompt: "Ejecuta el comando de arriba dos o tres veces. ¿Qué paso cambia más entre la primera ejecución y las siguientes, y por qué?",
        answer: "Suele bajar el tiempo de DNS, porque tu sistema guarda la respuesta por un rato en caché. TCP y TLS se repiten en cada ejecución porque cada `curl` abre una conexión nueva; dentro de una app que reutiliza conexiones, las peticiones siguientes se los ahorran.",
      },
      {
        type: "check",
        question: "Tus logs dicen que el servidor procesa cada petición en 15 ms, pero un usuario de Ciudad de México mide 400 ms hasta el primer byte. ¿Qué explicación es más probable?",
        options: [
          "Los logs están mal: el servidor es lento y el tiempo real de procesar cada petición es mucho mayor.",
          "El tiempo se va en DNS, conexión y cifrado hacia un servidor lejano, antes de que tu código empiece.",
          "El JSON de la respuesta es demasiado grande, y descargar todo ese cuerpo es lo que suma los 400 ms.",
        ],
        answer: 1,
        explanation: "Tu servidor solo mide su propio trabajo. La distancia y los viajes de conexión pasan antes. Acercar el servidor a los usuarios y reutilizar conexiones ataca justo ese tiempo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay un actor que se mete en medio de cada petición del navegador y a veces bloquea respuestas que llegaron bien: la política de mismo origen. En la próxima lección vas a entender CORS y a dejar de sufrirlo.",
      },
    ],
    keyTakeaways: [
      "Antes de HTTP hay tres pasos: DNS encuentra el servidor, TCP conecta y TLS verifica y cifra.",
      "Cada paso es un viaje de ida y vuelta: la distancia al servidor pesa mucho.",
      "HTTPS siempre, y nunca desactives la verificación de certificados en producción.",
      "HTTP/2 y HTTP/3 mandan muchas peticiones por una conexión; reutilizar conexiones acelera la app.",
    ],
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "apis-cors-y-el-navegador",
    title: "CORS: por qué el navegador bloquea tu petición",
    summary: "Qué es un origen, por qué el navegador bloquea respuestas de otra web, qué es el preflight y cómo configurar CORS sin abrirlo de más.",
    skillId: "apis",
    level: "intermedio",
    minutes: 8,
    module: "Bajo el capó",
    objective: "explicar qué es un origen, por qué el navegador bloquea una respuesta y configurar CORS en el servidor sin abrirlo de más.",
    blocks: [
      {
        type: "p",
        text: "Tu web en `https://app.mitienda.com` llama a `https://api.mitienda.com`. Con `curl` funciona perfecto. En el navegador, la consola muestra en rojo: «blocked by CORS policy». La API respondió, pero el navegador no deja que tu código lea la respuesta. ¿Por qué?",
      },
      {
        type: "term",
        term: "Origen",
        definition: "la combinación de esquema, dominio y puerto de una página, por ejemplo `https://app.mitienda.com`. Si cambia cualquiera de los tres, es otro origen.",
      },
      { type: "h2", text: "La regla de mismo origen" },
      {
        type: "p",
        text: "Cuando entras a tu banco, el navegador guarda tu sesión. Si cualquier página que visitas pudiera llamar a la API del banco y **leer** la respuesta con tu sesión, una web maliciosa vería tu saldo. Por eso el navegador, por defecto, no deja que un script lea respuestas de otro origen.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio con recepción. Un visitante de la oficina A no puede retirar la correspondencia de la oficina B, salvo que B haya dejado dicho en recepción que A está autorizado. CORS es esa lista que el servidor le da al navegador, que hace de recepcionista.",
      },
      {
        type: "term",
        term: "CORS",
        definition: "un mecanismo con el que un servidor le dice al navegador, mediante cabeceras, qué otros orígenes pueden leer sus respuestas.",
      },
      {
        type: "check",
        question: "¿Cuál de estas páginas tiene el mismo origen que `https://app.mitienda.com`?",
        options: [
          "`http://app.mitienda.com` (sin la s)",
          "`https://api.mitienda.com`",
          "`https://app.mitienda.com/carrito`",
          "`https://app.mitienda.com:8443`",
        ],
        answer: 2,
        explanation: "La ruta no forma parte del origen. Cambiar el esquema (`http`), el subdominio (`api`) o el puerto (`8443`) crea un origen distinto.",
      },
      { type: "h2", text: "Cómo responde el servidor" },
      {
        type: "p",
        text: "La protección la aplica el **navegador**, pero la decide el **servidor**. Para permitir a tu web, la API agrega la cabecera `Access-Control-Allow-Origin` con el origen autorizado. Si la cabecera falta o no coincide, el navegador esconde la respuesta.",
      },
      {
        type: "term",
        term: "Preflight",
        definition: "una petición `OPTIONS` automática que el navegador envía antes de ciertas peticiones para preguntar si el servidor las permite.",
      },
      {
        type: "p",
        text: "Para peticiones «no simples», como un `POST` con `Content-Type: application/json` o con una cabecera `Authorization`, el navegador primero pregunta con un preflight. Solo si el servidor contesta que sí, envía la petición real.",
      },
      {
        type: "code",
        lang: "http",
        code: `OPTIONS /pedidos HTTP/1.1
Origin: https://app.mitienda.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type, authorization

HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.mitienda.com
Access-Control-Allow-Methods: GET, POST, PATCH
Access-Control-Allow-Headers: content-type, authorization
Access-Control-Max-Age: 600`,
        caption: "El preflight pregunta; la respuesta autoriza origen, métodos y cabeceras, y permite recordarlo 600 segundos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: «arreglar» CORS con `Access-Control-Allow-Origin: *` en una API con sesiones. El navegador no acepta `*` junto con cookies o credenciales, y quienes copian el origen recibido en la cabecera sin compararlo con una lista abren la API a cualquier web. Usa una lista explícita de orígenes.",
      },
      { type: "h2", text: "Lo que CORS no es" },
      {
        type: "list",
        items: [
          "No protege tu API de `curl`, de otros servidores ni de apps móviles: solo los navegadores lo aplican.",
          "No reemplaza la autenticación: cualquiera puede llamar a tu API desde fuera de un navegador.",
          "No se arregla desde el código del frontend: la cabecera la tiene que poner el servidor.",
        ],
      },
      {
        type: "try",
        prompt: "Tu web en `http://localhost:5173` llama a tu API en `http://localhost:3000` y ves un error de CORS. Son la misma computadora. ¿Por qué cuenta como otro origen y cuál sería el arreglo correcto?",
        answer: "El puerto es distinto (5173 frente a 3000), y el puerto forma parte del origen. El arreglo es que la API en desarrollo responda `Access-Control-Allow-Origin: http://localhost:5173`. Otra opción es usar el proxy del servidor de desarrollo para que el navegador vea un solo origen.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Pusimos CORS solo para nuestro dominio, así que nadie más puede usar la API». ¿Qué le responderías?",
        options: [
          "Tiene razón: CORS bloquea en el servidor cualquier petición que no venga de su web, sea de un navegador, de una app o de un script.",
          "No: CORS solo limita qué webs leen respuestas en un navegador; con `curl` la API se usa igual, así que falta autenticación.",
          "Tiene razón, pero solo si además usan HTTPS, porque sin cifrado otro sitio puede falsificar la cabecera `Origin`.",
        ],
        answer: 1,
        explanation: "CORS es una regla que aplica el navegador para proteger a sus usuarios, no un firewall de tu API. Fuera del navegador nadie lo mira.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las mismas cabeceras que controlan quién lee también controlan cuánto tiempo se puede reutilizar una respuesta. En la próxima lección vas a usar la caché HTTP para no pedir dos veces lo mismo.",
      },
    ],
    keyTakeaways: [
      "Un origen es esquema + dominio + puerto; si cambia uno, es otro origen.",
      "El navegador no deja leer respuestas de otro origen salvo que el servidor lo autorice con CORS.",
      "Las peticiones no simples disparan un preflight `OPTIONS` antes de la real.",
      "CORS protege a usuarios del navegador; no reemplaza la autenticación de tu API.",
    ],
  },
  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "apis-cache-http",
    title: "Caché HTTP: no pedir dos veces lo mismo",
    summary: "Cómo funcionan Cache-Control, ETag y la respuesta 304 para ahorrar tiempo y tráfico sin mostrar datos viejos o privados.",
    skillId: "apis",
    level: "intermedio",
    minutes: 8,
    module: "Bajo el capó",
    objective: "elegir la política de `Cache-Control` para cada tipo de respuesta y usar `ETag` para responder `304` sin reenviar datos.",
    blocks: [
      {
        type: "p",
        text: "El catálogo de tu tienda cambia una vez al día, pero cada usuario lo descarga entero cada vez que abre la app: miles de veces lo mismo. El servidor trabaja de más y la app se siente lenta. HTTP trae una forma estándar de evitarlo.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "una copia guardada de una respuesta para reutilizarla sin volver a pedirla. Puede estar en el navegador, en la app o en servidores intermedios.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la lista de precios pegada en la puerta del refrigerador. En vez de llamar al almacén cada vez, miras la lista. Pero tiene fecha: pasado cierto tiempo, conviene llamar y preguntar «¿cambió algo?». Si no cambió, sigues con la misma lista.",
      },
      { type: "h2", text: "Cache-Control: las instrucciones" },
      {
        type: "p",
        text: "El servidor decide qué se puede guardar y por cuánto tiempo con la cabecera `Cache-Control` en la respuesta. Unas pocas instrucciones cubren casi todos los casos.",
      },
      {
        type: "compare",
        caption: "Instrucciones de `Cache-Control` más usadas",
        columns: ["Qué significa", "Úsala para"],
        rows: [
          { label: "`max-age=3600`", values: ["Puedes reutilizarla 3600 segundos sin preguntar", "Catálogos, configuraciones públicas"] },
          { label: "`no-cache`", values: ["Puedes guardarla, pero pregunta antes de cada uso", "Datos que cambian sin aviso"] },
          { label: "`no-store`", values: ["No la guardes en ningún lado", "Datos bancarios, médicos, tokens"] },
          { label: "`private`", values: ["Solo el navegador del usuario puede guardarla", "El perfil o el carrito de alguien"] },
          { label: "`public`", values: ["Cualquier caché intermedia puede guardarla", "Contenido igual para todos"] },
        ],
      },
      {
        type: "check",
        question: "Una respuesta con el saldo de la cuenta de un usuario, ¿qué `Cache-Control` debería llevar?",
        options: [
          "`public, max-age=86400`",
          "`no-store`",
          "Ninguna cabecera: es más simple.",
        ],
        answer: 1,
        explanation: "Datos sensibles y personales no deben guardarse. `public` permitiría que una caché compartida muestre el saldo de uno a otro. Sin cabecera, algunas cachés aplican sus propias reglas, y eso es justo lo que quieres evitar.",
      },
      { type: "h2", text: "ETag: preguntar «¿cambió?»" },
      {
        type: "term",
        term: "ETag",
        definition: "un identificador de la versión de una respuesta, como una huella. Si los datos cambian, el ETag cambia.",
      },
      {
        type: "p",
        text: "Cuando la copia guardada venció, el cliente no tiene que descargar todo de nuevo. Manda el ETag que tenía en la cabecera `If-None-Match`. Si los datos siguen iguales, el servidor responde `304 Not Modified`, sin cuerpo, y el cliente usa su copia.",
      },
      {
        type: "code",
        lang: "http",
        code: `GET /catalogo HTTP/1.1
If-None-Match: "v42"

HTTP/1.1 304 Not Modified
ETag: "v42"
Cache-Control: max-age=300`,
        caption: "El catálogo no cambió: el servidor responde en unos pocos bytes en lugar de reenviarlo entero.",
      },
      {
        type: "diagram",
        caption: "Con ETag, una revalidación cuesta un viaje corto y no la descarga completa.",
        layout: "flow",
        nodes: [
          { label: "Copia vencida", sub: "el cliente tiene ETag \"v42\"" },
          { label: "If-None-Match", sub: "«¿sigue siendo v42?»" },
          { label: "304 Not Modified", sub: "sin cuerpo", highlight: true },
          { label: "Usa su copia", sub: "otros 300 segundos" },
        ],
      },
      {
        type: "try",
        prompt: "Ejecuta `curl -i \"https://httpbin.org/etag/abc\"` y luego `curl -i \"https://httpbin.org/etag/abc\" -H 'If-None-Match: \"abc\"'`. Compara el código y el tamaño de las dos respuestas.",
        answer: "La primera responde `200` con un cuerpo JSON y la cabecera `ETag: \"abc\"`. La segunda responde `304 Not Modified` sin cuerpo, porque le dijiste que ya tienes esa versión. En una API real, esa diferencia es mucho tráfico ahorrado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner `max-age` largo a algo que cambia, como precios, y no poder corregirlo, porque las copias ya están en miles de teléfonos. Empieza con tiempos cortos más ETag, y reserva los tiempos largos para archivos con versión en el nombre, como `app.3f9a.js`.",
      },
      {
        type: "check",
        question: "Tu API de catálogo responde `Cache-Control: no-cache` y un ETag. Un compañero dice que eso significa que no se guarda nada. ¿Es así?",
        options: [
          "Sí: `no-cache` prohíbe guardar la respuesta, y el ETag solo sirve para que el servidor registre las visitas.",
          "No: se guarda, pero el cliente pregunta antes de cada uso, y si no cambió recibe un `304` sin cuerpo.",
          "No: significa que se guarda para siempre y el cliente nunca vuelve a preguntar, aunque cambie el ETag.",
        ],
        answer: 1,
        explanation: "El nombre engaña: `no-cache` es «revalida siempre», y combinado con ETag es muy eficiente. La que prohíbe guardar es `no-store`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces HTTP por dentro. En el próximo módulo pasas del otro lado del mostrador: vas a diseñar una API REST, empezando por la decisión más importante, cómo nombrar sus recursos y rutas.",
      },
    ],
    keyTakeaways: [
      "`Cache-Control` dice quién puede guardar una respuesta y por cuánto tiempo.",
      "`no-store` es para datos sensibles; `private` para datos de un usuario; `public` para lo que es igual para todos.",
      "Con `ETag` e `If-None-Match`, el servidor responde `304` sin cuerpo si nada cambió.",
      "`no-cache` no prohíbe guardar: obliga a revalidar antes de usar.",
    ],
  },
];

export default lessons;
