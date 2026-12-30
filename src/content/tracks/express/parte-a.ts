import type { Lesson } from "../../types";

/** Express (formato guiado): lecciones 1–8. Ver docs/curriculum/express.md */
const lessons: Lesson[] = [
  {
    slug: "express-que-es-express",
    title: "Qué es Express y tu primer servidor",
    summary: "Entiende qué problema resuelve Express frente a node:http, instálalo y levanta tu primer servidor con una ruta que responde JSON.",
    skillId: "express",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué resuelve Express frente a `node:http` y levantar tu primer servidor con una ruta.",
    blocks: [
      {
        type: "p",
        text: "Quieres que la app de tu tienda online pida la lista de productos a un servidor. Con el módulo `node:http` de Node se puede, pero tienes que leer la URL a mano, comparar textos para saber qué te pidieron, armar las cabeceras y convertir todo a JSON. Con tres rutas ya es un enredo de `if`.",
      },
      {
        type: "term",
        term: "Framework",
        definition: "un conjunto de herramientas ya armadas que resuelve las partes repetitivas de un tipo de programa, para que tú escribas solo lo propio de tu app.",
      },
      {
        type: "p",
        text: "**Express** es el framework web más usado de Node. Es pequeño a propósito: te da una forma cómoda de decir «cuando pidan esta dirección, ejecuta esta función» y atajos para leer el pedido y responder. No te impone carpetas, base de datos ni nada más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la recepción de un edificio de oficinas. Sin recepcionista, cada visitante recorre los pasillos golpeando puertas. Express es el recepcionista: mira a dónde quiere ir cada visita y la manda a la oficina correcta. Lo que pasa dentro de cada oficina lo decides tú.",
      },
      { type: "h2", text: "Tu primer servidor" },
      {
        type: "p",
        text: "En una carpeta nueva ejecuta `npm init -y` y `npm install express`. Agrega `\"type\": \"module\"` en el `package.json` para usar `import`. Después crea este archivo:",
      },
      {
        type: "code",
        lang: "js",
        code: `// src/server.js
import express from "express";

const app = express(); // crea la aplicación

app.get("/productos", (req, res) => {
  res.json([{ id: 1, nombre: "Yerba 1 kg", precio: 4500 }]);
});

app.listen(3000, (err) => {
  if (err) throw err; // por ejemplo, si el puerto ya está ocupado
  console.log("API en http://localhost:3000");
});`,
        caption: "Una app, una ruta y un servidor escuchando en el puerto 3000.",
      },
      {
        type: "p",
        text: "Línea por línea: `express()` crea tu aplicación. `app.get(\"/productos\", ...)` dice que, cuando alguien pida `GET /productos`, se ejecute esa función. `res.json(...)` responde con JSON. `app.listen(3000)` pone la app a esperar pedidos en el puerto 3000.",
      },
      {
        type: "term",
        term: "Puerto",
        definition: "un número que identifica a qué programa de una computadora va dirigido un pedido de red, como el número de departamento dentro de un edificio.",
      },
      {
        type: "check",
        question: "Ejecutas `node src/server.js` y abres `http://localhost:3000/clientes` en el navegador. ¿Qué pasa?",
        options: [
          "Se muestra la lista de productos, porque es la única ruta que existe.",
          "Express responde 404: nadie registró una ruta para `GET /clientes`.",
          "El servidor se cae porque la ruta no existe.",
        ],
        answer: 1,
        explanation: "Express solo ejecuta la función de una ruta si coinciden el método y la dirección. Si ninguna coincide, responde 404 por su cuenta y sigue funcionando para el resto de los pedidos.",
      },
      { type: "h2", text: "Express 5, la versión actual" },
      {
        type: "p",
        text: "Desde 2025, `npm install express` instala Express 5. Necesita Node 18 o superior y cambió cosas respecto de la versión 4: maneja solos los errores de funciones `async`, tiene una sintaxis de rutas más estricta y quitó métodos viejos. Muchos tutoriales en internet siguen mostrando Express 4; en esta ruta todo es Express 5.",
      },
      {
        type: "compare",
        caption: "Lo mismo con node:http y con Express",
        columns: ["node:http", "Express"],
        rows: [
          { label: "Elegir qué código responde", values: ["`if` comparando `req.url` y `req.method`", "`app.get(\"/productos\", ...)`"] },
          { label: "Responder JSON", values: ["Fijar cabecera y usar `JSON.stringify`", "`res.json(datos)`"] },
          { label: "Ruta inexistente", values: ["Escribes el 404 a mano", "404 automático"] },
          { label: "Leer el cuerpo de un pedido", values: ["Juntar los trozos del stream", "`express.json()` y `req.body`"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para no reiniciar a mano cada vez que guardas, usa `node --watch src/server.js`. Node vuelve a arrancar el servidor solo, sin instalar nada extra.",
      },
      {
        type: "try",
        prompt: "Agrega una ruta `GET /salud` que responda `{ \"estado\": \"ok\" }`. ¿Cómo compruebas que funciona sin abrir el navegador?",
        answer: "Agrega `app.get(\"/salud\", (req, res) => res.json({ estado: \"ok\" }));` antes de `app.listen`. Desde la terminal: `curl http://localhost:3000/salud` debería mostrar `{\"estado\":\"ok\"}`. Esa ruta de salud la vas a volver a usar al desplegar.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Express no sirve para proyectos grandes porque no te dice cómo organizar las carpetas». ¿Qué le respondes?",
        options: [
          "Tiene razón: para proyectos grandes conviene volver a `node:http`, que define una estructura fija de carpetas.",
          "Express es mínimo a propósito: la organización la decide el equipo, y más adelante verás cómo hacerlo bien.",
          "Falso: Express crea las carpetas `controllers` y `models` automáticamente.",
        ],
        answer: 1,
        explanation: "Express no impone estructura; esa libertad es su ventaja y su trampa. Empresas con APIs enormes lo usan, organizando el código con routers y capas, que verás en el módulo de organización.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu ruta recibe dos objetos, `req` y `res`, y por ahora solo usaste `res.json`. En la próxima lección vas a ver qué trae cada uno y cómo responder bien: con el código correcto y una sola vez por pedido.",
      },
    ],
    keyTakeaways: [
      "Express es un framework mínimo sobre Node que dirige cada pedido a la función que corresponde.",
      "`app.get(ruta, función)` registra una ruta; `app.listen(puerto)` pone la app a escuchar.",
      "Si ninguna ruta coincide, Express responde 404 por su cuenta.",
      "Hoy se usa Express 5: muchos tutoriales viejos muestran Express 4.",
    ],
  },
  {
    slug: "express-peticion-y-respuesta",
    title: "La petición y la respuesta: req y res",
    summary: "Qué traen req y res, cómo responder con el código de estado correcto y por qué cada petición debe recibir exactamente una respuesta.",
    skillId: "express",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer datos de `req` y responder con el código y el formato correctos, una sola vez por petición.",
    blocks: [
      {
        type: "p",
        text: "Tu app de delivery crea un pedido y la API responde «ok». ¿Se creó? ¿Hubo un error? ¿Dónde quedó el pedido? El celular que hizo el pedido no puede adivinarlo: necesita una respuesta clara, con un número que diga qué pasó y los datos que correspondan.",
      },
      {
        type: "term",
        term: "Código de estado",
        definition: "un número de tres cifras que acompaña cada respuesta HTTP y resume qué pasó: 200 salió bien, 201 se creó algo, 404 no existe, 500 falló el servidor.",
      },
      { type: "h2", text: "Lo que trae req" },
      {
        type: "p",
        text: "`req` representa el pedido que llegó. Express le agrega atajos para no tener que desarmarlo a mano. Los que más vas a usar:",
      },
      {
        type: "list",
        items: [
          "`req.method` y `req.path`: el método (`GET`, `POST`…) y la dirección pedida.",
          "`req.params` y `req.query`: datos que vienen en la URL (los ves en las próximas lecciones).",
          "`req.body`: los datos que mandó el cliente en el cuerpo, si activaste un parser.",
          "`req.get(\"nombre\")`: lee una cabecera, sin importar mayúsculas.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mostrador de correo. `req` es el sobre que te entregan: tiene la dirección, el remitente y adentro una carta. `res` es el sobre de respuesta que tú preparas: le pones un sello con el resultado (el código de estado) y metes la carta de vuelta.",
      },
      { type: "h2", text: "Cómo responder" },
      {
        type: "code",
        lang: "js",
        code: `app.post("/pedidos", (req, res) => {
  const pedido = { id: 42, estado: "pendiente" };
  res
    .status(201)                 // se creó algo nuevo
    .location("/pedidos/42")     // dónde quedó
    .json(pedido);               // el cuerpo, en JSON
});

app.delete("/pedidos/:id", (req, res) => {
  res.sendStatus(204); // salió bien y no hay nada que devolver
});`,
        caption: "Los métodos de `res` se encadenan; el último envía la respuesta.",
      },
      {
        type: "p",
        text: "`res.status()` fija el código y devuelve `res`, por eso puedes encadenar. `res.json()` convierte el objeto a JSON, pone la cabecera `Content-Type` y envía. `res.sendStatus(204)` fija el código y envía sin cuerpo. En Express 5, `res.status()` lanza un error si le pasas algo que no es un código válido, como el texto `\"201\"`.",
      },
      {
        type: "check",
        question: "Tu ruta crea un usuario nuevo y lo devuelve. ¿Cuál es la respuesta más clara?",
        options: [
          "`res.json({ ok: true })` con el código 200 por defecto, porque el cliente ya sabe qué mandó.",
          "`res.status(201).json(usuario)`: indica que se creó y devuelve el resultado.",
          "`res.status(500).json(usuario)` para que el cliente preste atención.",
        ],
        answer: 1,
        explanation: "201 significa «creado» y el cuerpo trae el usuario con su id. Un `{ ok: true }` obliga al cliente a hacer otra petición para saber qué se creó, y 500 indica un fallo del servidor.",
      },
      { type: "h2", text: "Una y solo una respuesta" },
      {
        type: "p",
        text: "Cada petición tiene que recibir **exactamente una** respuesta. Si no respondes, el cliente espera hasta que se cansa. Si respondes dos veces, Express lanza el error `ERR_HTTP_HEADERS_SENT`, que significa «ya mandé la respuesta, no puedo mandar otra».",
      },
      {
        type: "code",
        lang: "js",
        code: `app.get("/cupones/:codigo", (req, res) => {
  const cupon = cupones.get(req.params.codigo);
  if (!cupon) {
    return res.status(404).json({ error: "Cupón inexistente" }); // return: aquí termina
  }
  res.json(cupon);
});`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: olvidar el `return` en la rama temprana. Sin él, la función sigue, llega a `res.json(cupon)` y responde por segunda vez. El cliente recibe el 404, pero en tus logs aparece `ERR_HTTP_HEADERS_SENT`.",
      },
      {
        type: "try",
        prompt: "Mira esta ruta: `app.get(\"/x\", (req, res) => { if (req.get(\"x-token\") !== \"abc\") res.sendStatus(401); res.json({ secreto: 1 }); })`. ¿Qué pasa si llega sin token? ¿Cómo la arreglas?",
        answer: "Se envía el 401, pero la función sigue y `res.json` intenta responder otra vez: aparece `ERR_HTTP_HEADERS_SENT`. Se arregla con `return res.sendStatus(401);` para que la función termine ahí.",
      },
      {
        type: "check",
        question: "Una ruta nunca llama a `res.json`, `res.send` ni `res.sendStatus` en cierto caso. ¿Qué ve el cliente?",
        options: [
          "Un 200 vacío, que Express envía por defecto cuando la función termina sin responder.",
          "Un 404, porque Express interpreta que la ruta no respondió y pasa a la siguiente.",
          "Nada: la petición queda esperando hasta que vence el tiempo de espera.",
        ],
        answer: 2,
        explanation: "Express no responde por ti si una ruta coincidió y no hizo nada. El cliente queda esperando: es uno de los bugs más difíciles de ver, porque no aparece ningún error.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes responder. Ahora toca decidir qué función responde a qué: en la próxima lección vas a registrar las operaciones de un recurso con cada método HTTP y entender en qué orden las revisa Express.",
      },
    ],
    keyTakeaways: [
      "`req` es el pedido que llegó; `res` es la respuesta que preparas.",
      "Elige el código de estado que describe lo que pasó: 200, 201, 204, 404…",
      "Cada petición recibe exactamente una respuesta: usa `return` en las ramas tempranas.",
      "Responder dos veces causa `ERR_HTTP_HEADERS_SENT`; no responder deja al cliente esperando.",
    ],
  },
  {
    slug: "express-rutas-y-metodos",
    title: "Rutas y métodos HTTP",
    summary: "Registra las operaciones de un recurso con GET, POST, PUT, PATCH y DELETE, agrúpalas con app.route y entiende el orden en que Express las revisa.",
    skillId: "express",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "registrar las operaciones de un recurso con el método HTTP adecuado y predecir qué ruta atiende cada petición.",
    blocks: [
      {
        type: "p",
        text: "Tu API de libros necesita listar, crear, modificar y borrar libros. Podrías inventar direcciones como `/borrarLibro` o `/crearLibro`, pero cada equipo inventaría las suyas. HTTP ya trae una convención: la misma dirección, con un verbo distinto según lo que quieras hacer.",
      },
      {
        type: "term",
        term: "Método HTTP",
        definition: "el verbo de un pedido: indica qué quieres hacer con la dirección pedida. Los más usados son GET (leer), POST (crear), PUT o PATCH (modificar) y DELETE (borrar).",
      },
      {
        type: "term",
        term: "Recurso",
        definition: "una cosa de tu app que se puede leer o modificar por la API, como «los libros» (`/libros`) o «el libro 7» (`/libros/7`).",
      },
      { type: "h2", text: "Un recurso, varios verbos" },
      {
        type: "code",
        lang: "js",
        code: `app.get("/libros", listarLibros);        // leer la lista
app.post("/libros", crearLibro);         // crear uno nuevo

app
  .route("/libros/:id")                  // misma dirección, varios métodos
  .get(obtenerLibro)                     // leer uno
  .put(reemplazarLibro)                  // reemplazarlo entero
  .patch(actualizarLibro)                // cambiar algunos campos
  .delete(borrarLibro);                  // borrarlo`,
        caption: "`app.route` evita repetir la dirección y agrupa las operaciones del recurso.",
      },
      {
        type: "p",
        text: "`app.get`, `app.post` y compañía registran una función para un método y una dirección. `app.route(\"/libros/:id\")` hace lo mismo pero te deja encadenar todos los métodos de esa dirección. El `:id` es un parámetro: lo ves en detalle en la próxima lección.",
      },
      {
        type: "compare",
        caption: "PUT frente a PATCH para el libro 7",
        columns: ["PUT /libros/7", "PATCH /libros/7"],
        rows: [
          { label: "Qué mandas", values: ["El libro completo", "Solo los campos que cambian"] },
          { label: "Campo que no mandas", values: ["Se borra o vuelve al valor por defecto", "Queda como estaba"] },
          { label: "Uso típico", values: ["Formularios que editan todo", "Cambiar el precio o el estado"] },
        ],
      },
      {
        type: "check",
        question: "La app quiere marcar el pedido 15 como «entregado» sin tocar el resto de los datos. ¿Qué petición encaja mejor?",
        options: [
          "`GET /pedidos/15?estado=entregado`, porque así el cambio queda visible en la URL.",
          "`PATCH /pedidos/15` con `{ \"estado\": \"entregado\" }` en el cuerpo.",
          "`POST /marcarEntregado` con el id en el cuerpo, que describe mejor la acción.",
        ],
        answer: 1,
        explanation: "PATCH modifica solo los campos que mandas. GET nunca debería cambiar datos (los navegadores y buscadores repiten GET sin preguntar), y `/marcarEntregado` inventa una dirección que nadie espera.",
      },
      { type: "h2", text: "El orden en que Express busca" },
      {
        type: "p",
        text: "Express revisa las rutas **en el orden en que las registraste** y ejecuta la primera que coincide en método y dirección. No busca «la mejor»: busca la primera. Por eso el orden del archivo importa.",
      },
      {
        type: "diagram",
        caption: "Para `GET /libros/7`, Express prueba cada ruta en orden y se queda con la primera que coincide.",
        layout: "flow",
        nodes: [
          { label: "Llega GET /libros/7" },
          { label: "POST /libros", sub: "otro método: sigue" },
          { label: "GET /libros", sub: "otra dirección: sigue" },
          { label: "GET /libros/:id", sub: "coincide: responde", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Dos regalos de Express: responde solo a `HEAD` usando tu ruta `GET` (sin enviar el cuerpo) y a `OPTIONS` con los métodos disponibles. Y, por defecto, no distingue mayúsculas: `/Libros` llega a la misma ruta que `/libros`.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Si un cliente usa un método que no registraste, como `DELETE /libros`, Express responde 404. Si prefieres el más preciso 405 («método no permitido»), agrega al final de `app.route` un `.all((req, res) => res.set(\"Allow\", \"GET, POST\").sendStatus(405))`.",
      },
      {
        type: "try",
        prompt: "Diseña las rutas para los comentarios de un libro: listar los comentarios del libro 7, agregar uno y borrar el comentario 3 de ese libro. Escribe método y dirección de cada una.",
        answer: "`GET /libros/7/comentarios` para listar, `POST /libros/7/comentarios` para agregar y `DELETE /libros/7/comentarios/3` para borrar. La dirección dice sobre qué recurso trabajas y el método, qué haces con él.",
      },
      {
        type: "check",
        question: "Registraste primero `app.get(\"/libros/:id\", ...)` y después `app.get(\"/libros/populares\", ...)`. ¿Qué pasa con `GET /libros/populares`?",
        options: [
          "Responde la ruta de populares, porque Express siempre elige la ruta más específica sin importar el orden.",
          "Responde la ruta de `:id`, con `id` igual a `\"populares\"`, porque se registró primero.",
          "Express lanza un error al arrancar porque las dos rutas están en conflicto.",
        ],
        answer: 1,
        explanation: "Express no compara cuál es más específica: gana la primera que coincide, y `populares` encaja como `:id`. Registra las rutas fijas antes que las que tienen parámetros.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En `/libros/:id` apareció un parámetro. En la próxima lección vas a leer esos valores, convertirlos sin errores y usar la sintaxis nueva de Express 5 para partes opcionales y comodines.",
      },
    ],
    keyTakeaways: [
      "La dirección nombra el recurso; el método dice qué haces con él.",
      "GET lee, POST crea, PUT reemplaza, PATCH cambia algunos campos y DELETE borra.",
      "`app.route` agrupa los métodos de una misma dirección.",
      "Express ejecuta la primera ruta que coincide: registra las fijas antes que las de parámetros.",
    ],
  },
  {
    slug: "express-parametros-de-ruta",
    title: "Parámetros de ruta y la sintaxis de Express 5",
    summary: "Lee parámetros de la URL con req.params, conviértelos sin errores y usa segmentos opcionales y comodines con la sintaxis de Express 5.",
    skillId: "express",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "leer parámetros de la URL, convertirlos con seguridad y usar segmentos opcionales y comodines de Express 5.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene diez mil productos. No vas a escribir diez mil rutas `/productos/1`, `/productos/2`… Necesitas una sola ruta que diga «aquí va el número del producto, sea cual sea» y que te entregue ese número para buscarlo.",
      },
      {
        type: "term",
        term: "Parámetro de ruta",
        definition: "una parte de la dirección marcada con `:` que acepta cualquier valor y lo guarda con un nombre. En `/productos/:id`, el `:id` captura lo que venga en ese lugar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un formulario impreso con un espacio en blanco: «Producto número ____». La ruta es el formulario; cada petición llena el espacio con un valor distinto, y tú lo lees en `req.params`.",
      },
      { type: "h2", text: "Leer y convertir" },
      {
        type: "code",
        lang: "js",
        code: `app.get("/productos/:id", (req, res) => {
  const id = Number(req.params.id); // llega como texto: "42"
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "El id debe ser un entero positivo" });
  }
  const producto = productos.get(id);
  if (!producto) return res.status(404).json({ error: "No existe" });
  res.json(producto);
});

// Varios parámetros: /tiendas/5/productos/42 → { tiendaId: "5", id: "42" }
app.get("/tiendas/:tiendaId/productos/:id", (req, res) => res.json(req.params));`,
      },
      {
        type: "p",
        text: "Los parámetros **siempre llegan como texto**: en `/productos/42`, `req.params.id` vale `\"42\"`. Por eso se convierte con `Number` y se comprueba el resultado. Si alguien pide `/productos/abc`, `Number(\"abc\")` da `NaN` y, sin la comprobación, terminarías buscando un producto llamado `NaN`.",
      },
      {
        type: "check",
        question: "Tu código hace `if (req.params.id === 42)` para dar un descuento especial al producto 42. Alguien pide `/productos/42`. ¿Se aplica el descuento?",
        options: [
          "Sí, porque Express convierte automáticamente los parámetros numéricos de la URL en números.",
          "No: `req.params.id` es el texto `\"42\"` y `===` no lo considera igual al número 42.",
          "Depende del navegador que use el cliente.",
        ],
        answer: 1,
        explanation: "`===` compara también el tipo, y un texto nunca es igual a un número. Convierte primero con `Number(req.params.id)` y valida el resultado antes de comparar.",
      },
      { type: "h2", text: "Partes opcionales y comodines" },
      {
        type: "p",
        text: "Express 5 usa una sintaxis más estricta que la versión 4. Las **llaves** marcan una parte opcional y el **asterisco con nombre** captura varios segmentos de una vez, como una ruta de carpetas.",
      },
      {
        type: "code",
        lang: "js",
        code: `// Opcional: coincide con /archivos/informe y con /archivos/informe.pdf
app.get("/archivos/:nombre{.:ext}", (req, res) => {
  res.json({ nombre: req.params.nombre, ext: req.params.ext ?? "html" });
});

// Comodín: /docs/guia/instalacion → { ruta: ["guia", "instalacion"] }
app.get("/docs/*ruta", (req, res) => res.json({ ruta: req.params.ruta }));

// Con llaves, el comodín también acepta /ayuda a secas
app.get("/ayuda{/*ruta}", (req, res) => res.json(req.params.ruta ?? []));`,
        caption: "Si la parte opcional no aparece, su parámetro no está en `req.params`.",
      },
      {
        type: "term",
        term: "Comodín",
        definition: "un símbolo que acepta cualquier cosa en su lugar. En Express 5, `*nombre` captura uno o más segmentos de la dirección y te los da como un array.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si copias rutas de un tutorial de Express 4, fallan al arrancar: el `*` solo ya no vale (usa `*nombre`), el `?` para opcionales se reemplazó por llaves y no se aceptan expresiones regulares dentro del texto. Express 5 lo cambió para cerrar una familia de ataques que congelaban el servidor con URLs maliciosas.",
      },
      {
        type: "check",
        question: "Con la ruta `/docs/*ruta`, llega `GET /docs/api/pagos/v2`. ¿Qué vale `req.params.ruta`?",
        options: [
          "`\"api/pagos/v2\"`, un solo texto con todas las barras incluidas.",
          "`[\"api\", \"pagos\", \"v2\"]`, un array con cada segmento.",
          "`\"api\"`, solo el primer segmento; el resto se descarta.",
        ],
        answer: 1,
        explanation: "En Express 5 los comodines con nombre devuelven un array de segmentos. Si necesitas el texto completo, únelo con `req.params.ruta.join(\"/\")`.",
      },
      {
        type: "p",
        text: "Dos detalles más. Express decodifica los valores: `/usuarios/ana%20lopez` llega como `\"ana lopez\"`. Y un parámetro acepta cualquier segmento no vacío, así que validar que sea un número o un código válido es siempre tarea tuya.",
      },
      {
        type: "try",
        prompt: "Escribe la ruta para `/fotos/2026/03/playa.jpg` donde la parte después de `/fotos/` puede tener cualquier cantidad de carpetas. ¿Cómo obtienes el nombre del archivo?",
        answer: "`app.get(\"/fotos/*ruta\", ...)`. `req.params.ruta` vale `[\"2026\", \"03\", \"playa.jpg\"]`, así que el archivo es `req.params.ruta.at(-1)`. Si vas a buscar ese archivo en disco, cuidado: en la lección de archivos verás cómo evitar que alguien pida `../`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La ruta identifica qué recurso quieres. Pero a veces quieres la lista filtrada, ordenada o de a pedazos: eso va en la query string, el `?pagina=2&orden=precio` del final de la URL. Es la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`:nombre` captura un segmento de la dirección y lo deja en `req.params`.",
      "Los parámetros llegan como texto: convierte y valida antes de usarlos.",
      "En Express 5, las llaves marcan partes opcionales y `*nombre` captura varios segmentos como array.",
      "Las rutas de Express 4 con `*` suelto o `?` no funcionan en Express 5.",
    ],
    practice: ["express-coincidir-rutas-con-parametros"],
  },
  {
    slug: "express-query-strings",
    title: "Filtrar, ordenar y paginar con la query string",
    summary: "Lee req.query sin sorpresas de tipos, pon límites a la paginación y decide qué dato va en la ruta y cuál en la query string.",
    skillId: "express",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer `req.query` sin sorpresas de tipos y decidir qué va en la ruta y qué en la query.",
    blocks: [
      {
        type: "p",
        text: "En una tienda online buscas zapatillas, las ordenas por precio y vas a la página 2. La lista es la misma (`/productos`), pero la quieres de una forma particular. Esos «de qué forma» viajan al final de la URL: `/productos?categoria=zapatillas&orden=precio&pagina=2`.",
      },
      {
        type: "term",
        term: "Query string",
        definition: "la parte de la URL después del `?`, con pares `clave=valor` separados por `&`. Sirve para ajustar qué devuelve una dirección: filtros, orden, página.",
      },
      { type: "h2", text: "Leer req.query" },
      {
        type: "p",
        text: "Express deja esos pares en `req.query`. Para la URL de arriba, `req.query` vale `{ categoria: \"zapatillas\", orden: \"precio\", pagina: \"2\" }`. Igual que con los parámetros de ruta, **todo es texto**, y además cualquier clave puede faltar.",
      },
      {
        type: "code",
        lang: "js",
        code: `app.get("/productos", (req, res) => {
  const pagina = Number(req.query.pagina ?? 1);
  const porPagina = Math.min(Number(req.query.porPagina ?? 20), 100); // tope
  if (!Number.isInteger(pagina) || pagina < 1 || !Number.isInteger(porPagina) || porPagina < 1) {
    return res.status(400).json({ error: "Paginación inválida" });
  }
  const ordenes = ["precio", "nombre", "fecha"];
  const orden = ordenes.includes(req.query.orden) ? req.query.orden : "fecha";
  const tags = [req.query.tag ?? []].flat(); // texto o array → siempre array

  res.json(catalogo.buscar({ pagina, porPagina, orden, tags }));
});`,
      },
      {
        type: "p",
        text: "Fíjate en tres decisiones. Cada valor tiene un **valor por defecto** si falta. `porPagina` tiene un **tope** de 100, para que nadie te pida un millón de filas. Y `orden` solo acepta valores de una lista conocida: lo demás se ignora.",
      },
      {
        type: "check",
        question: "Alguien llama a `/productos?porPagina=1000000` y tu código no tiene tope. ¿Cuál es el riesgo real?",
        options: [
          "Ninguno: la base de datos devuelve solo lo que hay, y si son pocos productos la respuesta sigue siendo chica.",
          "Que una sola petición obligue a la base y al servidor a armar una respuesta enorme, y unas pocas frenen la API.",
          "Que el navegador no pueda mostrar tantos productos a la vez y la página del cliente se cuelgue al intentar cargarlos todos.",
        ],
        answer: 1,
        explanation: "Sin tope, cualquiera puede pedir toda la tabla en cada llamada. Consume memoria, CPU y base de datos. Un límite máximo es una defensa barata y siempre conviene ponerlo.",
      },
      { type: "h2", text: "La sorpresa de las claves repetidas" },
      {
        type: "p",
        text: "Si una clave aparece dos veces, como `?tag=oferta&tag=nuevo`, Express te da un **array**: `[\"oferta\", \"nuevo\"]`. Con una sola vez, te da un texto. Por eso el ejemplo usa `[req.query.tag ?? []].flat()`: mete el valor dentro de un array y `flat()` lo aplana si ya era uno. Con `\"oferta\"` queda `[\"oferta\"]`; sin `tag`, queda `[]`. Así siempre trabajas con un array.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca asumas el tipo de un valor de `req.query`. Si haces `req.query.nombre.toLowerCase()` y alguien manda `?nombre=a&nombre=b`, el valor es un array, no tiene `toLowerCase` y tu ruta falla con un error 500. En la lección de validación vas a resolverlo para siempre con un esquema.",
      },
      {
        type: "p",
        text: "En Express 5, `req.query` usa por defecto el analizador **simple**: textos y arrays, pero no objetos anidados como `filtro[precio][min]=10`. Si de verdad lo necesitas, se activa con `app.set(\"query parser\", \"extended\")`, sabiendo que aceptar estructuras complejas abre más puertas a datos raros.",
      },
      { type: "h2", text: "¿Ruta o query?" },
      {
        type: "compare",
        caption: "Qué dato va en cada lugar",
        columns: ["En la ruta", "En la query string"],
        rows: [
          { label: "Para qué", values: ["Identificar el recurso", "Ajustar cómo lo recibes"] },
          { label: "Ejemplo", values: ["`/pedidos/123`", "`/pedidos?estado=enviado&pagina=2`"] },
          { label: "Si falta", values: ["Es otro recurso o no existe", "Se usa un valor por defecto"] },
        ],
      },
      {
        type: "try",
        prompt: "Diseña la URL para «los pedidos del cliente 8, solo los cancelados, ordenados por fecha, página 3». ¿Qué va en la ruta y qué en la query?",
        answer: "`/clientes/8/pedidos?estado=cancelado&orden=fecha&pagina=3`. El cliente 8 y «sus pedidos» identifican el recurso (ruta); estado, orden y página ajustan la lista (query).",
      },
      {
        type: "check",
        question: "Un compañero propone `GET /login?usuario=ana&password=1234`. ¿Qué problema tiene?",
        options: [
          "Ninguno, mientras la conexión sea HTTPS: el cifrado protege toda la URL, también en los logs y el historial.",
          "Las URLs quedan en logs de servidores, historiales y cabeceras, así que la contraseña se filtra aunque uses HTTPS.",
          "Que la query string no admite números.",
        ],
        answer: 1,
        explanation: "HTTPS cifra el viaje, pero la URL completa termina en los logs del servidor y de los proxies y en el historial del navegador. Los datos sensibles van en el cuerpo de un POST, nunca en la URL.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes recibir datos por la URL. Antes de ver el cuerpo de las peticiones, falta la idea central de Express, la que explica cómo funciona todo lo demás: el middleware.",
      },
    ],
    keyTakeaways: [
      "`req.query` trae los pares de la query string, siempre como texto o array de textos.",
      "Da valores por defecto, pon topes a la paginación y acepta solo valores conocidos.",
      "Una clave repetida se convierte en array: no asumas el tipo.",
      "La ruta identifica el recurso; la query filtra, ordena y pagina. Nada sensible en la URL.",
    ],
  },
  {
    slug: "express-que-es-un-middleware",
    title: "Qué es un middleware y cómo funciona next()",
    summary: "Entiende la idea central de Express: una cadena de funciones por la que pasa cada petición, y las tres cosas que puede hacer cada una.",
    skillId: "express",
    level: "principiante",
    minutes: 8,
    module: "Middleware: el corazón de Express",
    objective: "escribir un middleware que responde, continúa o señala un error, y explicar por qué una petición se queda colgada.",
    blocks: [
      {
        type: "p",
        text: "Quieres registrar en la consola cada petición que llega a tu API: método, dirección y cuánto tardó. Podrías copiar esas líneas en cada una de tus treinta rutas, pero un día alguien olvidará una. Lo que necesitas es una función que se ejecute **antes** de todas las rutas, una sola vez.",
      },
      {
        type: "term",
        term: "Middleware",
        definition: "una función por la que pasa la petición en su camino hacia la respuesta. Puede mirar o cambiar `req` y `res`, responder, o dejarla pasar a la siguiente función.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de un aeropuerto. Pasas por la verificación del pasaje, después por el escáner, después por migraciones. Cada puesto puede dejarte seguir, detenerte o mandarte a una oficina especial si algo anda mal. Los middleware son esos puestos y la ruta es la puerta de embarque.",
      },
      { type: "h2", text: "Tu primer middleware" },
      {
        type: "code",
        lang: "js",
        code: `function registrarPeticion(req, res, next) {
  const inicio = performance.now();
  res.on("finish", () => {                 // cuando se terminó de enviar la respuesta
    const ms = Math.round(performance.now() - inicio);
    console.log(\`\${req.method} \${req.originalUrl} → \${res.statusCode} (\${ms} ms)\`);
  });
  next();                                  // deja pasar la petición
}

app.use(registrarPeticion);                // se ejecuta para todas las peticiones
app.get("/productos", (req, res) => res.json([]));`,
        caption: "`app.use` registra un middleware para cualquier método y dirección.",
      },
      {
        type: "p",
        text: "Un middleware recibe tres cosas: `req`, `res` y `next`. Este anota la hora de inicio, se suscribe al evento `finish` de la respuesta para medir al final y llama a `next()` para que la petición siga hacia la ruta. Sin ese `next()`, la ruta nunca se ejecutaría.",
      },
      {
        type: "term",
        term: "next",
        definition: "la función que Express le pasa a cada middleware para decir «terminé lo mío, que siga el próximo de la fila».",
      },
      {
        type: "check",
        question: "Escribes un middleware que solo hace `console.log(req.path)` y nada más. ¿Qué le pasa a cada petición?",
        options: [
          "Se registra y llega a la ruta normalmente, porque los middlewares siguen solos al terminar.",
          "Se registra y queda colgada: nadie respondió ni llamó a `next()`.",
          "Express detecta que falta `next()` y lo llama por ti.",
        ],
        answer: 1,
        explanation: "Express no adivina. Si un middleware no responde ni llama a `next()`, la cadena se detiene ahí y el cliente espera sin respuesta. Es la causa más común de peticiones colgadas.",
      },
      { type: "h2", text: "Las tres salidas de un middleware" },
      {
        type: "diagram",
        caption: "Cada middleware termina de una de estas tres formas: responde, deja pasar o avisa un error.",
        layout: "nested",
        root: {
          label: "Un middleware",
          sub: "recibe req, res y next",
          children: [
            { label: "Responder", sub: "res.json(...): fin del camino" },
            { label: "Continuar", sub: "next(): pasa al siguiente", highlight: true },
            { label: "Señalar un error", sub: "next(err): salta al de errores" },
          ],
        },
      },
      {
        type: "code",
        lang: "js",
        code: `function soloEnHorario(req, res, next) {
  const hora = new Date().getHours();
  if (hora < 8 || hora >= 22) {
    return res.status(503).json({ error: "Volvemos a las 8" }); // 1) responde
  }
  next();                                                       // 2) continúa
}

app.post("/reservas", soloEnHorario, crearReserva); // solo para esta ruta`,
      },
      {
        type: "p",
        text: "Este middleware decide: fuera de horario responde y corta el camino; dentro de horario deja pasar. Fíjate que se lo pasas a una sola ruta, antes de su función final. Y la función final de una ruta también es un middleware: uno que siempre responde.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No llames a `next()` después de responder. Si un middleware hace `res.json(...)` y luego `next()`, la cadena sigue y otra función intenta responder de nuevo: `ERR_HTTP_HEADERS_SENT`. Usa `return res...` para que quede claro que ahí termina.",
      },
      {
        type: "try",
        prompt: "Escribe un middleware `exigirClave` que deje pasar solo si la cabecera `x-clave` vale `\"secreta\"` y, si no, responda 401. ¿Dónde lo pondrías para proteger solo `DELETE /productos/:id`?",
        answer: "`function exigirClave(req, res, next) { if (req.get(\"x-clave\") !== \"secreta\") return res.sendStatus(401); next(); }` y se usa así: `app.delete(\"/productos/:id\", exigirClave, borrarProducto)`. Es solo para practicar: una clave fija no es autenticación real; eso llega en el módulo de seguridad.",
      },
      {
        type: "check",
        question: "¿Cuál de estas tareas encaja mejor como middleware que como código dentro de cada ruta?",
        options: [
          "Calcular el precio con descuento de un producto concreto que se muestra en una sola ruta.",
          "Comprobar en todas las rutas de `/admin` que la persona inició sesión.",
          "Armar el JSON de respuesta de la ruta de pedidos.",
        ],
        answer: 1,
        explanation: "Lo que se repite igual en muchas rutas, como comprobar la sesión, registrar o medir, es ideal para un middleware. La lógica propia de una ruta, como un precio o una respuesta, va en esa ruta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con varios middleware, el orden en que los registras decide lo que pasa. En la próxima lección vas a ver el orden recomendado para una API, cómo montarlos en un prefijo y cómo hacer middleware configurables.",
      },
    ],
    keyTakeaways: [
      "Un middleware es una función `(req, res, next)` por la que pasa la petición.",
      "Termina de una de tres formas: responde, llama a `next()` o llama a `next(err)`.",
      "Si no hace ninguna de las tres, la petición queda colgada.",
      "Lo que se repite en muchas rutas (logs, sesión, medición) va en un middleware.",
    ],
  },
  {
    slug: "express-orden-y-montaje-de-middleware",
    title: "El orden lo es todo: montaje y fábricas",
    summary: "Ordena los middleware de una API, móntalos en un prefijo o en una sola ruta, configúralos con una fábrica y comparte datos con res.locals.",
    skillId: "express",
    level: "principiante",
    minutes: 9,
    module: "Middleware: el corazón de Express",
    objective: "ordenar los middleware de una API, montarlos en un prefijo o una sola ruta y configurarlos con una fábrica.",
    blocks: [
      {
        type: "p",
        text: "Agregaste un middleware que lee los datos JSON que manda el cliente. Lo pusiste al final del archivo, después de las rutas. Todo parece bien, pero `req.body` siempre llega vacío. El código del middleware está perfecto: lo que falla es el lugar donde lo registraste.",
      },
      {
        type: "p",
        text: "Express ejecuta los middleware y las rutas **en el orden en que los registras**. Cuando llega una petición, recorre la lista de arriba abajo. Si la ruta está antes que el middleware que lee el cuerpo, la ruta se ejecuta y responde antes de que ese middleware tenga su turno.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una línea de armado de sándwiches: pan, después relleno, después envoltorio. Si pones el envoltorio antes del relleno, cada puesto hace bien su trabajo, pero el resultado no sirve. El orden de los puestos es parte de la receta.",
      },
      { type: "h2", text: "Un orden que funciona" },
      {
        type: "diagram",
        caption: "Orden típico de una API: lo que protege y prepara va arriba, las rutas en el medio, los errores al final.",
        layout: "flow",
        nodes: [
          { label: "Infraestructura", sub: "logs, id de petición, seguridad" },
          { label: "Límites", sub: "cantidad y tamaño de pedidos" },
          { label: "Parseo", sub: "express.json()" },
          { label: "Autenticación", sub: "quién es" },
          { label: "Rutas", highlight: true },
          { label: "404 y errores", sub: "siempre al final" },
        ],
      },
      {
        type: "p",
        text: "La lógica detrás: registras y mides **todo**, incluso lo que después se rechaza. Los límites van antes de leer el cuerpo, para no gastar trabajo en un pedido gigante que igual vas a rechazar. Las rutas ya encuentran todo preparado. Y lo que atrapa errores va último, para recibir los de todos los demás.",
      },
      {
        type: "check",
        question: "Tu `app.js` registra `app.get(\"/pedidos\", ...)` en la línea 10 y `app.use(registrarPeticion)` en la línea 30. ¿Qué pasa con `GET /pedidos`?",
        options: [
          "Se registra en la consola y responde normalmente, porque `app.use` siempre corre antes que las rutas.",
          "Responde normalmente pero no queda registrada: la ruta respondió antes de llegar al middleware.",
          "Express falla al arrancar por el orden incorrecto.",
        ],
        answer: 1,
        explanation: "La ruta coincide primero, responde y no llama a `next()`, así que la cadena termina ahí. El middleware de la línea 30 solo verá las peticiones que ninguna ruta anterior respondió.",
      },
      { type: "h2", text: "Montar en un prefijo o en una ruta" },
      {
        type: "code",
        lang: "js",
        code: `app.use(registrarPeticion);                       // todas las peticiones
app.use("/api", express.json({ limit: "100kb" })); // solo lo que empieza con /api
app.use("/admin", exigirSesion);                  // todo /admin protegido

app.post("/api/pedidos", exigirCabecera("idempotency-key"), crearPedido); // una sola ruta`,
      },
      {
        type: "p",
        text: "`app.use(\"/api\", mw)` ejecuta el middleware cuando la dirección **empieza** con `/api`, por segmentos completos: coincide con `/api` y `/api/pedidos`, pero no con `/apis`. Para una sola ruta, pásalo antes de la función final, como en la última línea. Puedes pasar varios y se ejecutan en orden.",
      },
      {
        type: "term",
        term: "req.originalUrl",
        definition: "la dirección completa que pidió el cliente. Dentro de un middleware montado en `/api`, `req.path` se acorta (sin `/api`), pero `req.originalUrl` no cambia: es la que quieres en los logs.",
      },
      { type: "h2", text: "Middleware configurables: fábricas" },
      {
        type: "code",
        lang: "js",
        code: `// Una función que recibe opciones y devuelve un middleware
const exigirCabecera = (nombre) => (req, res, next) => {
  if (!req.get(nombre)) {
    return res.status(400).json({ error: \`Falta la cabecera \${nombre}\` });
  }
  next();
};`,
        caption: "`exigirCabecera(\"idempotency-key\")` devuelve el middleware ya configurado.",
      },
      {
        type: "term",
        term: "Fábrica de middleware",
        definition: "una función que recibe opciones y devuelve un middleware listo para usar. Así funcionan `express.json(opciones)`, `cors(opciones)` y casi todas las librerías.",
      },
      {
        type: "p",
        text: "Para pasar datos de un middleware al siguiente, guárdalos en `res.locals` o en una propiedad de `req`, como `req.usuario`. Ambos viven solo durante esa petición. Nunca uses una variable del módulo: dos peticiones simultáneas se pisarían los datos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: guardar `let usuarioActual` arriba del archivo y llenarlo en un middleware. Con una sola persona probando funciona. En producción, Ana y Luis piden a la vez y Luis ve los datos de Ana. Los datos de una petición viajan en `req` o `res.locals`, siempre.",
      },
      {
        type: "try",
        prompt: "Ordena estas líneas para una API: `app.use(manejarErrores)`, `app.get(\"/api/productos\", listar)`, `app.use(express.json())`, `app.use(registrarPeticion)`, `app.use(exigirSesion)`.",
        answer: "1) `registrarPeticion`, 2) `express.json()`, 3) `exigirSesion`, 4) la ruta `/api/productos`, 5) `manejarErrores`. Se registra todo, se lee el cuerpo, se comprueba quién es, se atiende y, al final, se atrapan los errores.",
      },
      {
        type: "check",
        question: "Montaste `app.use(\"/api\", contarPeticiones)`. ¿Para cuál de estas peticiones se ejecuta?",
        options: [
          "`GET /apis/estado`",
          "`POST /api/v1/pedidos`",
          "`GET /tienda/api/pedidos`",
        ],
        answer: 1,
        explanation: "El montaje compara por segmentos completos desde el inicio. `/api/v1/pedidos` empieza con el segmento `/api`; `/apis` es otro segmento y `/tienda/api` no empieza con `/api`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El middleware más usado de todos es el que lee el cuerpo de la petición. En la próxima lección vas a ver cómo funciona `express.json()`, qué cambió en Express 5 y por qué conviene ponerle un límite de tamaño.",
      },
    ],
    keyTakeaways: [
      "Express ejecuta middleware y rutas en el orden en que los registras.",
      "Orden típico: infraestructura, límites, parseo, autenticación, rutas, 404 y errores.",
      "`app.use(\"/prefijo\", mw)` coincide por segmentos completos; para una ruta, pásalo antes de su función.",
      "Comparte datos de una petición con `req` o `res.locals`, nunca con variables del módulo.",
    ],
  },
  {
    slug: "express-leer-el-cuerpo",
    title: "Leer el cuerpo de la petición",
    summary: "Parsea JSON y formularios con express.json y express.urlencoded, ponles límites de tamaño y recibe los bytes originales de un webhook.",
    skillId: "express",
    level: "principiante",
    minutes: 8,
    module: "Middleware: el corazón de Express",
    objective: "parsear JSON y formularios con límites seguros y recibir los bytes originales de un webhook.",
    blocks: [
      {
        type: "p",
        text: "Tu app móvil manda un pedido nuevo: producto, cantidad, dirección. Esos datos no vienen en la URL sino en el **cuerpo** de la petición. Pero llegan como bytes sueltos por la red. Alguien tiene que juntarlos y convertirlos en un objeto de JavaScript antes de que tu ruta pueda usarlos.",
      },
      {
        type: "term",
        term: "Parser",
        definition: "un programa que lee texto o bytes con cierto formato y los convierte en datos que tu código entiende, por ejemplo, el texto JSON en un objeto de JavaScript.",
      },
      { type: "h2", text: "express.json y compañía" },
      {
        type: "code",
        lang: "js",
        code: `app.use(express.json({ limit: "100kb" }));                         // application/json
app.use(express.urlencoded({ extended: false, limit: "100kb" }));  // formularios HTML

app.post("/pedidos", (req, res) => {
  const { productoId, cantidad } = req.body ?? {}; // puede ser undefined
  res.status(201).json({ productoId, cantidad });
});`,
        caption: "Cada parser lee el cuerpo, lo convierte y lo deja en `req.body`.",
      },
      {
        type: "p",
        text: "Express trae parsers para los formatos más comunes. `express.json()` lee JSON, `express.urlencoded()` lee formularios HTML clásicos, y existen `express.text()` y `express.raw()` para texto y bytes. Cada uno actúa **solo** si la cabecera `Content-Type` del pedido coincide con su formato; si no, no toca nada.",
      },
      {
        type: "term",
        term: "Content-Type",
        definition: "una cabecera que dice en qué formato viene el cuerpo, por ejemplo `application/json`. Es como la etiqueta de una caja que dice qué hay adentro.",
      },
      {
        type: "check",
        question: "Un cliente manda JSON válido pero olvida la cabecera `Content-Type: application/json`. Tienes `express.json()` registrado. ¿Qué ve tu ruta en `req.body`?",
        options: [
          "El objeto, porque Express detecta que el texto es JSON aunque no llegue la cabecera.",
          "`undefined`, porque el parser no actúa si el `Content-Type` no coincide.",
          "Un error 400 automático por JSON inválido.",
        ],
        answer: 1,
        explanation: "El parser mira la etiqueta, no el contenido. En Express 5, si ningún parser actuó, `req.body` es `undefined` (en Express 4 era `{}`). Por eso `req.body.productoId` sin protección lanza un `TypeError`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cambio de Express 5 que rompe código viejo: `req.body` ahora es `undefined` cuando no hay cuerpo o no se parseó. Un `req.body.nombre` directo termina en error 500. Protégete con `req.body ?? {}` o, mejor, con la validación que verás en la próxima lección.",
      },
      { type: "h2", text: "Límites de tamaño" },
      {
        type: "p",
        text: "Sin límite, cualquiera podría mandarte un JSON de 500 MB y tu servidor intentaría leerlo entero en memoria. Por eso los parsers tienen un `limit`, que por defecto es 100 KB. Si el cuerpo es más grande, Express corta y genera un error 413 («demasiado grande»).",
      },
      {
        type: "list",
        items: [
          "Deja el límite chico de forma global y súbelo solo en la ruta que lo necesite.",
          "Un JSON mal escrito genera un error 400 que llega a tu manejador de errores.",
          "Para subir archivos (`multipart/form-data`) usa una librería como `multer` o `busboy`, siempre con límites de tamaño y cantidad.",
        ],
      },
      {
        type: "compare",
        caption: "Qué parser usar según lo que llega",
        columns: ["Llega", "Usa"],
        rows: [
          { label: "App o frontend que manda JSON", values: ["`Content-Type: application/json`", "`express.json()`"] },
          { label: "Formulario HTML clásico", values: ["`application/x-www-form-urlencoded`", "`express.urlencoded()`"] },
          { label: "Webhook que verifica una firma", values: ["JSON, pero necesitas los bytes exactos", "`express.raw()` en esa ruta"] },
          { label: "Fotos o archivos", values: ["`multipart/form-data`", "`multer` o `busboy`, con límites"] },
        ],
      },
      { type: "h2", text: "Webhooks: los bytes originales" },
      {
        type: "p",
        text: "Cuando un servicio de pagos te avisa que un cobro se aprobó, firma el mensaje para que sepas que es auténtico. Para verificar la firma necesitas el cuerpo **exactamente** como llegó, byte por byte. Si `express.json()` ya lo convirtió en objeto, esos bytes se perdieron.",
      },
      {
        type: "term",
        term: "Webhook",
        definition: "un aviso automático que otro servicio le manda a tu API cuando pasa algo, como «el pago 123 se aprobó». Es tu API la que recibe la llamada.",
      },
      {
        type: "code",
        lang: "js",
        code: `// Esta ruta va ANTES del express.json() global
app.post("/webhooks/pagos", express.raw({ type: "application/json" }), (req, res) => {
  verificarFirma(req.body, req.get("x-firma")); // req.body es un Buffer con los bytes
  const evento = JSON.parse(req.body.toString("utf8"));
  procesarPago(evento);
  res.sendStatus(204);
});`,
      },
      {
        type: "try",
        prompt: "Tu API permite subir el avatar del usuario en base64 dentro de un JSON, de hasta 2 MB, en `POST /perfil/avatar`. El resto de la API manda JSON chico. ¿Cómo configuras los límites?",
        answer: "Deja `app.use(express.json({ limit: \"100kb\" }))` global y, antes de él, registra esa ruta con su propio parser: `app.post(\"/perfil/avatar\", express.json({ limit: \"3mb\" }), subirAvatar)` (base64 ocupa más que el archivo original). Así solo esa ruta acepta cuerpos grandes.",
      },
      {
        type: "check",
        question: "La verificación de firma de tu webhook de pagos falla siempre, aunque la clave es correcta. Tienes `app.use(express.json())` en la primera línea. ¿Qué es lo más probable?",
        options: [
          "El servicio de pagos manda mal la firma, porque la calcula antes de serializar el JSON.",
          "`express.json()` ya convirtió el cuerpo en objeto y la firma se calcula sobre otros bytes.",
          "Hay que subir el `limit` del parser, porque el cuerpo del webhook llega truncado y la firma no coincide.",
        ],
        answer: 1,
        explanation: "Al pasar a objeto y volver a texto, los espacios y el orden pueden cambiar, y la firma ya no coincide. Esa ruta necesita `express.raw()` y tiene que registrarse antes que el parser JSON global.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tener el cuerpo como objeto no significa que sea correcto: puede traer tipos equivocados, campos de más o valores absurdos. En la próxima lección vas a validar todo lo que entra con un esquema, en un solo middleware.",
      },
    ],
    keyTakeaways: [
      "`express.json()` y `express.urlencoded()` convierten el cuerpo y lo dejan en `req.body`.",
      "Cada parser actúa solo si el `Content-Type` coincide; en Express 5, si no, `req.body` es `undefined`.",
      "Pon límites de tamaño chicos y súbelos solo en la ruta que lo necesite.",
      "Los webhooks con firma necesitan `express.raw()` para recibir los bytes originales.",
    ],
  },
];

export default lessons;
