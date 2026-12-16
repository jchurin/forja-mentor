import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "express-01",
    skillId: "express",
    difficulty: 1,
    prompt: "En Express 5, ¿qué ocurre si un manejador `async` lanza un error con `throw`?",
    options: [
      "La petición se queda colgada hasta un timeout",
      "Express captura la promesa rechazada y pasa el error al middleware de errores",
      "El proceso termina inmediatamente",
      "Express responde 200 con el mensaje del error",
    ],
    answer: 1,
    explanation:
      "Express 5 llama a `next(err)` automáticamente cuando un manejador devuelve una promesa rechazada, algo que en Express 4 requería envoltorios.",
  },
  {
    id: "express-02",
    skillId: "express",
    difficulty: 1,
    prompt: "¿Cómo reconoce Express que un middleware es de manejo de errores?",
    options: [
      "Porque su nombre empieza por `error`",
      "Porque se registra con `app.error()`",
      "Porque devuelve un objeto `Error`",
      "Porque la función declara exactamente cuatro parámetros: `(err, req, res, next)`",
    ],
    answer: 3,
    explanation:
      "Express cuenta los parámetros de la función; por eso hay que declarar `next` aunque no se use.",
  },
  {
    id: "express-03",
    skillId: "express",
    difficulty: 1,
    prompt: "Con la ruta `/usuarios/:id` y la petición `GET /usuarios/42`, ¿qué vale `req.params.id`?",
    options: ["El string `\"42\"`", "El número `42`", "`undefined`", "El array `[\"42\"]`"],
    answer: 0,
    explanation:
      "Los parámetros de ruta son siempre strings; convertirlos y validarlos es responsabilidad de tu código.",
  },
  {
    id: "express-04",
    skillId: "express",
    difficulty: 1,
    prompt: "Registras `app.use(express.json())` **después** de `app.post(\"/pedidos\", ...)`. ¿Qué verá el manejador de la ruta?",
    options: [
      "El cuerpo parseado normalmente",
      "Un error 415 automático",
      "`req.body` como `undefined`, porque el parser aún no se ha ejecutado",
      "El cuerpo como string sin parsear",
    ],
    answer: 2,
    explanation:
      "El middleware se ejecuta en orden de registro; en Express 5, sin parser previo, `req.body` es `undefined`.",
  },
  {
    id: "express-05",
    skillId: "express",
    difficulty: 1,
    prompt: "¿Qué llamada fija el código 204 y envía la respuesta en un solo paso?",
    options: ["`res.status(204)`", "`res.sendStatus(204)`", "`res.json(204)`", "`res.set(204)`"],
    answer: 1,
    explanation:
      "`res.status` solo fija el código y hay que terminar la respuesta después; `res.sendStatus` hace ambas cosas.",
  },
  {
    id: "express-06",
    skillId: "express",
    difficulty: 1,
    prompt: "¿Qué hace realmente CORS?",
    options: [
      "Impide que cualquier cliente no autorizado llame a tu API",
      "Cifra las respuestas entre dominios",
      "Permite de forma controlada que scripts de otros orígenes lean tus respuestas en el navegador",
      "Sustituye a la autenticación en APIs públicas",
    ],
    answer: 2,
    explanation:
      "CORS relaja la política del mismo origen del navegador; curl o un servidor atacante lo ignoran, así que no es un control de acceso.",
  },
  {
    id: "express-07",
    skillId: "express",
    difficulty: 1,
    prompt: "¿Cuál es la principal ventaja de exportar `crearApp()` y llamar a `listen` en otro archivo?",
    options: [
      "Express arranca más rápido",
      "Permite usar varios puertos a la vez",
      "Es obligatorio en Express 5",
      "Los tests pueden usar la app con supertest e inyectarle dependencias sin abrir un puerto",
    ],
    answer: 3,
    explanation:
      "Separar la construcción de la app de su ciclo de vida facilita los tests y la inyección de dependencias como la BD o el reloj.",
  },
  {
    id: "express-08",
    skillId: "express",
    difficulty: 2,
    prompt: "En Express 5, ¿qué ruta captura `/docs/guia/instalacion` y deja los segmentos en `req.params.ruta`?",
    options: ["`/docs/*ruta`", "`/docs/*`", "`/docs/:ruta*`", "`/docs/(.*)`"],
    answer: 0,
    explanation:
      "En Express 5 los comodines deben tener nombre; `req.params.ruta` es un array, `[\"guia\", \"instalacion\"]`. Las otras sintaxis eran de Express 4.",
  },
  {
    id: "express-09",
    skillId: "express",
    difficulty: 2,
    prompt: "Con el query parser por defecto de Express 5, ¿qué vale `req.query.tag` para `?tag=node&tag=express`?",
    options: [
      "`\"express\"`, porque gana el último",
      "`\"node,express\"`",
      "`[\"node\", \"express\"]`",
      "`{ 0: \"node\", 1: \"express\" }`",
    ],
    answer: 2,
    explanation:
      "Las claves repetidas producen un array; por eso nunca debes asumir que un valor de la query es un string.",
  },
  {
    id: "express-10",
    skillId: "express",
    difficulty: 2,
    prompt: "Con `app.use(\"/api\", mw)`, ¿para qué ruta NO se ejecuta `mw`?",
    options: ["`/api`", "`/apix/pedidos`", "`/api/pedidos/7`", "`/api/`"],
    answer: 1,
    explanation:
      "`app.use` coincide por prefijo de segmentos completos: `/apix` no empieza por el segmento `/api`.",
  },
  {
    id: "express-11",
    skillId: "express",
    difficulty: 2,
    prompt: "Un middleware hace `res.json({ ok: true })` y a continuación `next()`. Una ruta posterior también responde. ¿Qué pasa?",
    options: [
      "Express ignora la segunda respuesta sin avisar",
      "Se envían dos cuerpos JSON concatenados",
      "El cliente recibe solo la segunda respuesta",
      "Se produce el error `ERR_HTTP_HEADERS_SENT` al intentar responder dos veces",
    ],
    answer: 3,
    explanation:
      "Una vez enviadas las cabeceras no se puede volver a responder; usa `return res.json(...)` y no llames a `next()` después.",
  },
  {
    id: "express-12",
    skillId: "express",
    difficulty: 2,
    prompt: "Tu middleware de validación hace `req.query = datosValidados` en Express 5. ¿Qué problema tiene?",
    options: [
      "`req.query` es un getter: la asignación no tiene efecto o falla; guarda lo validado en `res.locals`",
      "Ninguno, es la forma recomendada",
      "Borra también `req.params`",
      "Desactiva el parser de query para el resto de peticiones",
    ],
    answer: 0,
    explanation:
      "En Express 5 `req.query` se calcula en un getter; la práctica es dejar los datos validados en `res.locals` o en una propiedad propia.",
  },
  {
    id: "express-13",
    skillId: "express",
    difficulty: 2,
    prompt: "Despliegas 3 réplicas con `express-rate-limit` y su almacén por defecto, `limit: 100` por minuto. ¿Qué ocurre?",
    options: [
      "El límite global es exactamente 100 por minuto",
      "Las réplicas sincronizan sus contadores automáticamente",
      "Cada réplica cuenta por separado y un cliente puede llegar a unas 300 peticiones por minuto",
      "El rate limiting se desactiva con varias réplicas",
    ],
    answer: 2,
    explanation:
      "El almacén por defecto vive en la memoria de cada proceso; para un límite real compartido necesitas Redis u otro almacén común.",
  },
  {
    id: "express-14",
    skillId: "express",
    difficulty: 2,
    prompt: "¿Por qué se llama a `req.session.regenerate()` justo después de un login correcto?",
    options: [
      "Para renovar la caducidad de la cookie",
      "Para evitar la fijación de sesión, emitiendo un id nuevo que un atacante no pueda conocer",
      "Para borrar el hash de la contraseña de memoria",
      "Porque `express-session` no guarda datos hasta regenerar",
    ],
    answer: 1,
    explanation:
      "Si el id previo al login se mantuviera, un atacante que lo hubiera plantado en la víctima heredaría la sesión autenticada.",
  },
  {
    id: "express-15",
    skillId: "express",
    difficulty: 2,
    prompt: "¿Qué aporta el middleware `helmet`?",
    options: [
      "Valida el cuerpo de las peticiones",
      "Limita el número de peticiones por IP",
      "Cifra las cookies de sesión",
      "Añade cabeceras de seguridad como CSP, HSTS y `nosniff`, y elimina `X-Powered-By`",
    ],
    answer: 3,
    explanation:
      "`helmet` configura cabeceras HTTP defensivas; la validación, el rate limiting y las sesiones necesitan otras herramientas.",
  },
  {
    id: "express-16",
    skillId: "express",
    difficulty: 3,
    prompt:
      "Registro: (1) `app.use((req, res, next) => { log(\"A\"); next(); })`; (2) `app.get(\"/x\", (req, res, next) => { log(\"B\"); next(new Error(\"e\")); })`; (3) `app.use((req, res, next) => { log(\"C\"); next(); })`; (4) `app.use((err, req, res, next) => { log(\"D\"); res.sendStatus(500); })`. ¿Qué se registra con `GET /x`?",
    options: ["A, B, D", "A, B, C, D", "A, D", "A, B, C"],
    answer: 0,
    explanation:
      "Tras `next(err)`, Express salta los middleware normales como el de C y busca el siguiente middleware de errores.",
  },
  {
    id: "express-17",
    skillId: "express",
    difficulty: 3,
    prompt:
      "Tu frontend en `https://app.ejemplo.com` envía cookies a la API con `credentials: \"include\"`, y la API responde `Access-Control-Allow-Origin: *`. ¿Qué ocurre?",
    options: [
      "Funciona, porque `*` incluye todos los orígenes",
      "Funciona solo para peticiones GET",
      "El servidor rechaza la petición con 403",
      "El navegador bloquea la lectura de la respuesta: con credenciales hay que devolver el origen exacto, `Allow-Credentials: true` y `Vary: Origin`",
    ],
    answer: 3,
    explanation:
      "La especificación prohíbe el comodín con credenciales; hay que reflejar un origen de la lista permitida y variar la caché por `Origin`.",
  },
  {
    id: "express-18",
    skillId: "express",
    difficulty: 3,
    prompt: "¿Qué riesgo tiene `app.set(\"trust proxy\", true)` si solo hay un balanceador delante?",
    options: [
      "Ninguno: es la configuración recomendada",
      "Desactiva HTTPS",
      "Express confía en cualquier `X-Forwarded-For` del cliente, que puede falsear su IP y saltarse el rate limiting",
      "Las cookies dejan de enviarse",
    ],
    answer: 2,
    explanation:
      "Con `true` se toma la IP más a la izquierda de la cabecera, que controla el cliente; indica el número exacto de proxies, por ejemplo `1`.",
  },
  {
    id: "express-19",
    skillId: "express",
    difficulty: 3,
    prompt:
      "Detrás de un balanceador con 60 s de idle timeout, ves errores 502 esporádicos bajo carga y Node tiene `keepAliveTimeout` por defecto (5 s). ¿Causa probable?",
    options: [
      "El balanceador no soporta HTTP/1.1",
      "Node cierra conexiones keep-alive que el balanceador aún cree abiertas y reutiliza",
      "Express 5 no admite keep-alive",
      "Falta el middleware `compression`",
    ],
    answer: 1,
    explanation:
      "El `keepAliveTimeout` del servidor Node debe ser mayor que el idle timeout del balanceador, con `headersTimeout` algo por encima.",
  },
  {
    id: "express-20",
    skillId: "express",
    difficulty: 3,
    prompt:
      "La ruta `GET /pedidos/:id` verifica el JWT y luego hace `db.pedidos.findById(req.params.id)`. ¿Cuál es el fallo?",
    options: [
      "Autorización rota a nivel de objeto (IDOR/BOLA): cualquier usuario autenticado puede leer pedidos ajenos; hay que filtrar por el dueño",
      "El JWT debería verificarse después de la consulta",
      "`findById` es más lento que `findFirst`",
      "Los ids en la URL deberían ir en la query string",
    ],
    answer: 0,
    explanation:
      "Autenticar no es autorizar: cada consulta de un recurso debe comprobar que pertenece al usuario o que su rol permite verlo.",
  },
];

export default questions;
