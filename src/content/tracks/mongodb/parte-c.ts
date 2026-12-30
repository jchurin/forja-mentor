import type { Lesson } from "../../types";

/** MongoDB (formato guiado): lecciones 17–24. Ver docs/curriculum/mongodb.md */
const lessons: Lesson[] = [
  {
    slug: "mongodb-driver-oficial-de-node",
    title: "El driver oficial desde Node.js",
    summary: "Conecta una app Node.js a MongoDB con un único MongoClient, tipa colecciones con TypeScript y configura timeouts, proyecciones y ObjectId.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 8,
    module: "Desde tu aplicación",
    objective: "conectar una app Node con un único `MongoClient`, tipar colecciones con TypeScript y configurar timeouts y proyecciones.",
    blocks: [
      {
        type: "p",
        text: "Tu API funciona perfecto en tu compu. En producción, con tráfico real, a la media hora empieza a fallar con errores de conexión y la base se queja de tener miles de conexiones abiertas. El código de las consultas está bien. El problema es cómo la app se conecta.",
      },
      {
        type: "term",
        term: "Driver",
        definition: "la librería oficial que tu lenguaje usa para hablar con MongoDB. En Node.js es el paquete `mongodb`; traduce tus llamadas en mensajes que el servidor entiende.",
      },
      {
        type: "term",
        term: "Pool de conexiones",
        definition: "un grupo de conexiones abiertas que se reutilizan entre pedidos, para no pagar el costo de abrir una conexión nueva cada vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un pool es como una flota de taxis de una empresa: los autos ya están en la calle y cada pasajero toma uno libre. Crear un `MongoClient` por pedido es como comprar un auto nuevo para cada viaje y abandonarlo después: caro, lento y, al rato, la calle colapsa.",
      },
      { type: "h2", text: "Un cliente para toda la app" },
      {
        type: "code",
        lang: "typescript",
        code: `// db.ts: se ejecuta una sola vez al arrancar
import { MongoClient, ObjectId } from "mongodb";

interface Producto { _id: ObjectId; sku: string; titulo: string; precio: number; stock: number }

export const client = new MongoClient(process.env.MONGODB_URI!, {
  appName: "api-tienda",
  maxPoolSize: 50,
  serverSelectionTimeoutMS: 5000,
});
await client.connect();
export const productos = client.db("tienda").collection<Producto>("productos");`,
      },
      {
        type: "p",
        text: "El cliente se crea una vez, en un módulo, y todas las rutas importan `productos`. `MongoClient` mantiene el pool, descubre qué servidor recibe las escrituras y reintenta si hay un corte breve. `collection<Producto>` le dice a TypeScript la forma de los documentos, así el editor te avisa si escribes mal un campo.",
      },
      {
        type: "check",
        question: "En una función serverless (por ejemplo AWS Lambda), ¿dónde conviene crear el `MongoClient`?",
        options: [
          "Dentro del handler, para que cada invocación abra una conexión limpia y la cierre al terminar.",
          "Fuera del handler, para que las invocaciones que reutilizan el mismo entorno compartan el cliente.",
          "No se puede: MongoDB necesita conexiones persistentes y una función serverless no las permite.",
        ],
        answer: 1,
        explanation: "El código fuera del handler se ejecuta una vez por entorno y sobrevive entre invocaciones. Dentro del handler crearías un cliente por pedido: el mismo error de la flota de autos abandonados.",
      },
      { type: "h2", text: "Consultas con timeouts y proyección" },
      {
        type: "code",
        lang: "typescript",
        code: `export async function buscarDisponibles(categoria: string) {
  return productos
    .find({ categoria, stock: { $gt: 0 } }, { projection: { _id: 0, sku: 1, titulo: 1, precio: 1 } })
    .sort({ precio: 1 })
    .limit(20)
    .maxTimeMS(2000)          // corta la consulta si tarda más de 2 s
    .toArray();
}`,
      },
      {
        type: "list",
        items: [
          "**`serverSelectionTimeoutMS`:** cuánto espera el driver a encontrar un servidor disponible. El valor por defecto es 30 segundos; en una API conviene fallar antes.",
          "**`maxTimeMS`:** corta en el servidor una consulta que se descontrola. Los drivers recientes también ofrecen `timeoutMS`, un límite único para toda la operación.",
          "**Reintentos:** `retryWrites` y `retryReads` vienen activados y cubren el cambio de servidor principal durante un corte breve.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los ids llegan por HTTP como texto. `new ObjectId(\"abc\")` lanza un error si el texto no es un ObjectId válido. Comprueba antes con `ObjectId.isValid(id)` y responde 400 si no lo es, en lugar de dejar que la API devuelva un error 500.",
      },
      {
        type: "try",
        prompt: "Escribe una función `obtenerProducto(id: string)` que valide el id, busque por `_id` y devuelva `null` si el id no es válido o el producto no existe.",
        answer: "`if (!ObjectId.isValid(id)) return null; return productos.findOne({ _id: new ObjectId(id) });`. `findOne` ya devuelve `null` si no encuentra nada. En la ruta HTTP, un `null` se traduce en 404 (o 400 si el id era inválido).",
      },
      { type: "h2", text: "Cerrar al apagar" },
      {
        type: "p",
        text: "Cuando el servidor recibe la señal de apagado (`SIGTERM`), conviene terminar de atender los pedidos en curso y llamar a `client.close()`. Así no quedan conexiones colgadas en la base. Lo mismo vale en otros lenguajes: PyMongo, el driver de Java o el de C# siguen estas mismas reglas.",
      },
      {
        type: "check",
        question: "Tu API tarda 30 segundos en responder error cuando la base está caída, y los usuarios ven la app colgada. ¿Qué ajustas?",
        options: [
          "Subir `maxPoolSize` para tener más conexiones disponibles cuando la base vuelva a estar en pie.",
          "Bajar `serverSelectionTimeoutMS` a pocos segundos para fallar rápido y mostrar un error claro.",
          "Desactivar `retryReads`, para que el driver no reintente y devuelva el error de inmediato.",
        ],
        answer: 1,
        explanation: "Esos 30 segundos son el valor por defecto de `serverSelectionTimeoutMS`: el driver espera a encontrar un servidor. Más conexiones no ayudan si no hay servidor, y quitar los reintentos empeora la recuperación ante cortes breves.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos proyectos Node no usan el driver directo, sino Mongoose, que agrega esquemas y modelos. En la próxima lección vas a ver qué te da y en qué trampas suele hacer caer.",
      },
    ],
    keyTakeaways: [
      "Crea un único `MongoClient` por proceso y reutilízalo: maneja el pool, la topología y los reintentos.",
      "Tipa las colecciones con TypeScript para detectar errores de campos al escribir.",
      "Configura `serverSelectionTimeoutMS` y `maxTimeMS` para fallar rápido, y usa proyecciones.",
      "Valida los ids con `ObjectId.isValid` antes de convertirlos y cierra el cliente al apagar.",
    ],
  },
  {
    slug: "mongodb-mongoose-y-odms",
    title: "Mongoose y otros ODMs",
    summary: "Define modelos con Mongoose y evita sus trampas: lean en lecturas, populate en listados, runValidators en updates y autoIndex en producción.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 8,
    module: "Desde tu aplicación",
    objective: "definir un modelo de Mongoose y evitar sus trampas más comunes: `lean`, `populate` en listados, `runValidators` y `autoIndex`.",
    blocks: [
      {
        type: "p",
        text: "Te unes a un equipo cuya API usa Mongoose. Todo parece simple: `Pedido.find()` y listo. Pero el listado de pedidos tarda, la memoria del servidor sube y un `updateOne` guardó un estado que el esquema prohibía. Mongoose ayuda mucho, siempre que sepas qué hace por debajo.",
      },
      {
        type: "term",
        term: "ODM",
        definition: "«Object Document Mapper»: una librería que agrega modelos, esquemas y validación encima del driver. Mongoose es el ODM más usado con Node.js.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Mongoose es como un auto automático: no tienes que pensar en los cambios y manejas más cómodo. Pero si no sabes que existe la caja de cambios, no entiendes por qué el auto se frena en una subida. Conviene saber qué consulta genera cada método.",
      },
      { type: "h2", text: "Un modelo" },
      {
        type: "code",
        lang: "typescript",
        code: `import mongoose, { Schema, model } from "mongoose";

mongoose.set("sanitizeFilter", true);   // neutraliza operadores $ que lleguen en filtros

const pedidoSchema = new Schema({
  numero:    { type: String, required: true, unique: true },
  clienteId: { type: Schema.Types.ObjectId, ref: "Cliente", required: true },
  estado:    { type: String, enum: ["pendiente", "pagado", "enviado"], default: "pendiente" },
  total:     { type: Schema.Types.Decimal128, required: true },
}, { timestamps: true });
pedidoSchema.index({ clienteId: 1, createdAt: -1 });

export const Pedido = model("Pedido", pedidoSchema);`,
      },
      {
        type: "p",
        text: "El esquema describe los campos, sus tipos y reglas. `timestamps: true` agrega `createdAt` y `updatedAt` solos. `ref: \"Cliente\"` indica a qué modelo apunta la referencia. Este esquema vive en tu app: complementa a `$jsonSchema`, que vive en la base, pero no lo reemplaza.",
      },
      {
        type: "check",
        question: "Ejecutas `Pedido.updateOne({ numero: \"PED-1\" }, { estado: \"perdido\" })` y se guarda sin error, aunque el `enum` no lo permite. ¿Por qué?",
        options: [
          "Porque Mongoose valida solo cuando defines el modelo, no cada vez que se escribe en la colección.",
          "Porque las actualizaciones no ejecutan los validadores del esquema salvo que pases `runValidators: true`.",
          "Porque `enum` solo se aplica a campos numéricos y el estado es un string.",
        ],
        answer: 1,
        explanation: "Mongoose valida al crear y al guardar documentos con `save()`, pero en `updateOne` y `findOneAndUpdate` hay que pedirlo con `runValidators: true`. Un validador `$jsonSchema` en la colección también lo habría rechazado.",
      },
      { type: "h2", text: "Las cuatro trampas" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Sin `.lean()` en lecturas:** cada resultado es un documento de Mongoose con mucha maquinaria. Para solo mostrar datos, `.lean()` devuelve objetos simples, más rápidos y livianos.",
          "**`populate` en listados:** resuelve referencias con consultas extra. En listados grandes puede multiplicar el trabajo; considera copiar el campo o usar `$lookup`.",
          "**Updates sin `runValidators`:** como viste en la pregunta, no validan por defecto.",
          "**`autoIndex` en producción:** Mongoose crea los índices del esquema al arrancar. En producción conviene desactivarlo y crearlos con migraciones.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Lectura para mostrar: objetos simples y solo los campos necesarios
const recientes = await Pedido.find({ clienteId })
  .sort({ createdAt: -1 }).limit(10)
  .select({ numero: 1, total: 1, estado: 1 })
  .lean();

// Actualización que respeta el esquema
await Pedido.updateOne({ numero }, { $set: { estado } }, { runValidators: true });`,
      },
      {
        type: "term",
        term: "Problema N+1",
        definition: "cuando para mostrar N elementos haces 1 consulta para la lista y después N consultas más, una por elemento. Con listas grandes, la app se vuelve lenta.",
      },
      {
        type: "try",
        prompt: "Un listado muestra 50 pedidos con el nombre del cliente usando `Pedido.find().populate(\"clienteId\")`. Propón dos alternativas para que sea más liviano.",
        answer: "Una: aplicar el patrón de referencia extendida y guardar `clienteNombre` en el pedido, así no hace falta `populate`. Otra: un aggregation con `$lookup` que traiga solo el nombre. En los dos casos, suma `.lean()` o una proyección para no traer campos de más.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Otros ecosistemas tienen equivalentes: en Python, PyMongo trae un cliente asíncrono propio (`AsyncMongoClient`) y Beanie combina MongoDB con modelos Pydantic; en Java se usa Spring Data MongoDB; en .NET, el driver oficial o su proveedor de Entity Framework Core. Las trampas son parecidas.",
      },
      {
        type: "check",
        question: "Tu endpoint de reportes devuelve 5.000 pedidos en JSON y consume mucha memoria. Solo lee, no modifica nada. ¿Qué cambio tiene más impacto?",
        options: [
          "Agregar `.lean()` y una proyección con los campos que el reporte usa.",
          "Activar `timestamps` en el esquema, para que Mongoose cachee los documentos ya leídos.",
          "Agregar `populate` para traer más datos de una vez.",
        ],
        answer: 0,
        explanation: "`.lean()` evita crear 5.000 documentos de Mongoose con toda su maquinaria, y la proyección reduce lo que viaja por la red. `timestamps` no tiene relación y `populate` agregaría consultas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora cada operación tocaba un solo documento y eso era atómico. ¿Qué pasa cuando tienes que mover dinero entre dos cuentas, dos documentos distintos, y no puede quedar a medias? En la próxima lección: transacciones.",
      },
    ],
    keyTakeaways: [
      "Mongoose agrega esquemas, validación y modelos sobre el driver; conviene saber qué consulta genera.",
      "Usa `.lean()` y proyecciones en lecturas que solo muestran datos.",
      "`populate` en listados puede causar el problema N+1; considera copiar campos o `$lookup`.",
      "Las actualizaciones validan solo con `runValidators: true`; en producción, desactiva `autoIndex`.",
    ],
  },
  {
    slug: "mongodb-transacciones-multidocumento",
    title: "Transacciones multidocumento",
    summary: "Cuándo hace falta una transacción en MongoDB, cómo escribirla con withTransaction pasando la sesión, y por qué un buen modelo las hace raras.",
    skillId: "mongodb",
    level: "avanzado",
    minutes: 8,
    module: "Desde tu aplicación",
    objective: "decidir cuándo hace falta una transacción y escribirla con `withTransaction` pasando la sesión a cada operación.",
    blocks: [
      {
        type: "p",
        text: "Una billetera virtual transfiere 100 dólares de Ana a Bruno: hay que restar en la cuenta de Ana, sumar en la de Bruno y registrar el movimiento. Si el servidor se cae después de restar y antes de sumar, 100 dólares desaparecen. Son tres documentos distintos y tienen que cambiar todos o ninguno.",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de operaciones que se confirma entero o se descarta entero. Mientras no se confirma, nadie más ve sus cambios a medias.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una mudanza con un camión: cargas todo, y solo cuando el camión llega y descargas, la mudanza cuenta como hecha. Si el camión se rompe en el camino, todo vuelve a la casa vieja. Nunca quedas con la cama en una casa y el colchón en otra.",
      },
      { type: "h2", text: "Primero: ¿de verdad la necesitas?" },
      {
        type: "p",
        text: "Recuerda que una escritura sobre **un** documento ya es atómica. Si el pedido y sus líneas viven en el mismo documento, crearlo no necesita transacción. Las transacciones son para cuando el cambio toca varios documentos o colecciones, como la transferencia.",
      },
      {
        type: "check",
        question: "¿Cuál de estos casos **sí** necesita una transacción multidocumento?",
        options: [
          "Agregar una línea a un pedido que tiene sus líneas embebidas y recalcular su total en el mismo documento.",
          "Descontar stock de un producto solo si alcanza, para que dos compras simultáneas no lo dejen negativo.",
          "Crear un pedido en `pedidos` y descontar el stock de tres productos en `productos`, todo o nada.",
        ],
        answer: 2,
        explanation: "Los dos primeros tocan un solo documento: ya son atómicos con un `updateOne` bien escrito. El tercero cambia cuatro documentos en dos colecciones y no puede quedar a medias.",
      },
      { type: "h2", text: "Escribir una transacción" },
      {
        type: "code",
        lang: "typescript",
        code: `const session = client.startSession();
try {
  await session.withTransaction(async () => {
    const r = await cuentas.updateOne(
      { _id: origenId, saldo: { $gte: monto } }, { $inc: { saldo: -monto } }, { session });
    if (r.modifiedCount !== 1) throw new Error("Saldo insuficiente");
    await cuentas.updateOne({ _id: destinoId }, { $inc: { saldo: monto } }, { session });
    await movimientos.insertOne({ origenId, destinoId, monto, fecha: new Date() }, { session });
  });
} finally {
  await session.endSession();
}`,
      },
      {
        type: "p",
        text: "Una **sesión** agrupa las operaciones. `withTransaction` abre la transacción, ejecuta tu función y la confirma. Si tu función lanza un error, la descarta: aquí, si no alcanza el saldo, no se mueve nada. Y si el error es pasajero, como un conflicto con otra transferencia, reintenta la función completa.",
      },
      {
        type: "term",
        term: "Sesión",
        definition: "un contexto que el driver usa para agrupar operaciones relacionadas. Cada operación de una transacción debe recibir la misma sesión.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El bug más común: olvidar `{ session }` en una operación. Esa operación se ejecuta **fuera** de la transacción, se confirma aunque todo lo demás se descarte, y no da ningún error.",
      },
      {
        type: "list",
        items: [
          "**Requisito:** necesitan un replica set (varios servidores con copias de los datos; lo verás en la próxima lección). En Docker, arranca con `--replSet rs0` y ejecuta `rs.initiate()`.",
          "**Cortas:** por defecto se cancelan a los 60 segundos, y mientras están abiertas cargan al servidor.",
          "**Sin efectos externos:** como la función puede reintentarse, no mandes emails ni cobres tarjetas adentro. Hazlo después de confirmar.",
        ],
      },
      {
        type: "try",
        prompt: "Dentro de `withTransaction` de un checkout, alguien agregó `await enviarEmailConfirmacion(cliente)`. ¿Qué problema puede aparecer y cómo lo arreglas?",
        answer: "Si la transacción se reintenta por un conflicto, el cliente recibe dos o tres emails; y si al final se descarta, recibe una confirmación de algo que no pasó. Se arregla sacando el email de la función y enviándolo después de que `withTransaction` termine bien, o encolándolo para que otro proceso lo mande.",
      },
      {
        type: "check",
        question: "Un equipo usa transacciones en casi todas sus operaciones porque copiaron el diseño de tablas de su base anterior. ¿Qué les recomiendas revisar?",
        options: [
          "Nada: usar transacciones siempre es lo más seguro y no tiene costo.",
          "El modelo: probablemente embeber algunos datos haría atómicas esas operaciones sin transacción.",
          "Subir el límite de 60 segundos de las transacciones, para que las más largas no se aborten.",
        ],
        answer: 1,
        explanation: "Las transacciones tienen costo y complejidad. Si casi todo las necesita, el modelo está repartiendo en varios documentos datos que se escriben juntos. Embeber suele resolverlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Dijimos que las transacciones necesitan un replica set. Es hora de entender qué es: el mecanismo que hace que tu base siga funcionando cuando se cae un servidor, y que define cuándo una escritura está realmente a salvo.",
      },
    ],
    keyTakeaways: [
      "Una escritura sobre un documento ya es atómica; un buen modelo hace raras las transacciones.",
      "Usa `withTransaction` y pasa la misma `session` a cada operación.",
      "La función puede reintentarse: nada de emails ni cobros adentro.",
      "Las transacciones requieren un replica set y deben ser cortas.",
    ],
  },
  {
    slug: "mongodb-replica-sets-y-write-concern",
    title: "Replica sets, write concern y read concern",
    summary: "Cómo un replica set sobrevive a la caída de un servidor, qué es el oplog y cómo elegir write concern, read concern y read preference.",
    skillId: "mongodb",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "explicar cómo un replica set sobrevive a la caída de un servidor y elegir write concern, read concern y read preference.",
    blocks: [
      {
        type: "p",
        text: "Tu base corre en un solo servidor. Un martes a las 3 de la tarde se rompe el disco. La tienda queda caída hasta que alguien restaura el respaldo de anoche, y los pedidos de la mañana se pierden. En producción, MongoDB nunca debería correr en un solo servidor.",
      },
      {
        type: "term",
        term: "Replica set",
        definition: "un grupo de servidores de MongoDB con los mismos datos. Uno es el **primario** y recibe las escrituras; los demás, **secundarios**, copian todo lo que pasa en el primario.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un equipo con un capitán y dos suplentes que anotan todo lo que hace el capitán. Si el capitán se lesiona, los jugadores votan a uno de los suplentes y el partido sigue. Como anotaban todo, el nuevo capitán sabe exactamente cómo iba el juego.",
      },
      { type: "h2", text: "Cómo funciona" },
      {
        type: "p",
        text: "El primario registra cada cambio en el **oplog**, una colección especial con la lista de operaciones. Los secundarios leen ese oplog y aplican lo mismo. Si el primario deja de responder durante unos segundos (10 por defecto), los miembros votan y eligen un nuevo primario. El driver lo detecta y redirige las operaciones solo.",
      },
      {
        type: "diagram",
        caption: "El primario recibe las escrituras y los secundarios las copian del oplog; si cae el primario, se elige otro.",
        layout: "nested",
        root: {
          label: "Replica set rs0",
          sub: "3 servidores en 3 zonas",
          children: [
            { label: "Primario", sub: "recibe las escrituras", highlight: true },
            { label: "Secundario 1", sub: "copia el oplog" },
            { label: "Secundario 2", sub: "copia el oplog" },
          ],
        },
      },
      {
        type: "list",
        items: [
          "**Número impar de miembros con voto**, normalmente 3 o 5, para que siempre pueda formarse una mayoría.",
          "**Repartidos en zonas distintas:** tres servidores en el mismo edificio caen juntos.",
          "**Conexión con la lista de miembros** o `mongodb+srv://`, nunca con la IP de un servidor: así el driver encuentra al nuevo primario.",
        ],
      },
      {
        type: "check",
        question: "Tienes un replica set de 3 miembros y se cae uno. ¿Qué pasa?",
        options: [
          "La base deja de funcionar hasta que vuelva, porque un replica set necesita a todos sus miembros.",
          "Los otros dos siguen siendo mayoría (2 de 3): si cayó el primario, eligen uno nuevo y la app sigue.",
          "La base sigue, pero solo para lecturas, hasta que un administrador elija a mano un primario.",
        ],
        answer: 1,
        explanation: "Con 2 de 3 hay mayoría, así que pueden elegir primario y seguir aceptando escrituras. Si cayeran 2 de 3, el que queda no tendría mayoría y no aceptaría escrituras hasta que vuelva alguno.",
      },
      { type: "h2", text: "Write concern: ¿cuándo está a salvo una escritura?" },
      {
        type: "term",
        term: "Write concern",
        definition: "cuántos miembros tienen que confirmar una escritura antes de que el servidor le diga a tu app «listo».",
      },
      {
        type: "p",
        text: "Con `w: 1`, el primario responde apenas aplica el cambio. Si se cae antes de que los secundarios lo copien, esa escritura puede deshacerse. Con `w: \"majority\"`, responde cuando la mayoría la tiene: sobrevive a la caída del primario. Es el valor por defecto en las versiones actuales.",
      },
      {
        type: "compare",
        caption: "Las tres perillas de consistencia",
        columns: ["Qué controla", "Valor seguro habitual"],
        rows: [
          { label: "Write concern", values: ["Cuántos confirman una escritura", "`w: \"majority\"`"] },
          { label: "Read concern", values: ["Qué datos puede ver una lectura", "`majority` para datos confirmados"] },
          { label: "Read preference", values: ["A qué servidor se envía la lectura", "`primary` (por defecto)"] },
        ],
      },
      {
        type: "p",
        text: "El **read concern** `local` (por defecto) devuelve lo último que tiene el servidor, aunque todavía podría deshacerse; `majority` devuelve solo lo confirmado por la mayoría. La **read preference** decide si lees del primario o de un secundario, como `secondaryPreferred`.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Reportes que toleran unos segundos de atraso: leer de secundarios
const reportes = client.db("tienda").collection("pedidos", {
  readPreference: "secondaryPreferred",
  readConcern: { level: "majority" },
});`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Leer de secundarios no es escalar gratis: pueden ir unos segundos atrasados, así que un usuario podría no ver el pedido que acaba de crear. Úsalo para reportes y analítica, no para la pantalla «tu pedido fue creado».",
      },
      {
        type: "try",
        prompt: "Para cada caso, elige dónde leer: (a) la pantalla de confirmación justo después de pagar, (b) un reporte de ventas del mes, (c) un panel interno que se refresca cada hora.",
        answer: "(a) Del primario: el usuario tiene que ver su pedido sí o sí. (b) y (c) pueden ir a secundarios con `secondaryPreferred`: unos segundos de atraso no cambian un reporte mensual ni un panel horario, y alivias al primario.",
      },
      {
        type: "check",
        question: "Un banco quiere que una transferencia confirmada no se pierda aunque se caiga el primario un segundo después. ¿Qué write concern usa?",
        options: ["`w: 0`, porque así la app no depende de que el servidor responda.", "`w: 1`, porque el primario confirma la escritura antes de responder.", "`w: \"majority\"`, para que la escritura esté en la mayoría antes del «listo»."],
        answer: 2,
        explanation: "Con `majority`, la escritura ya está en la mayoría de los miembros cuando la app recibe el «listo», así que el nuevo primario también la tiene. Con `w: 1` podría deshacerse; con `w: 0` ni siquiera espera respuesta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un replica set te protege de caídas, pero todos sus miembros guardan **todos** los datos. ¿Qué haces cuando los datos ya no entran en un servidor? Esa es la pregunta del sharding.",
      },
    ],
    keyTakeaways: [
      "Un replica set tiene un primario y secundarios que copian el oplog; si cae el primario, se elige otro.",
      "Usa al menos 3 miembros con voto en zonas distintas y conéctate con la lista o `mongodb+srv://`.",
      "`w: \"majority\"` hace que una escritura confirmada sobreviva a la caída del primario.",
      "Read concern define qué datos ves; read preference, de qué servidor lees.",
    ],
  },
  {
    slug: "mongodb-sharding-y-clave-de-shard",
    title: "Sharding y la clave de shard",
    summary: "Cómo el sharding reparte una colección entre varios servidores, qué hace mongos, cómo elegir una buena clave de shard y cuándo todavía no lo necesitas.",
    skillId: "mongodb",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "explicar cómo el sharding reparte datos, evaluar una clave de shard y decidir si todavía no lo necesitas.",
    blocks: [
      {
        type: "p",
        text: "Una app de mensajería crece hasta tener varios terabytes de mensajes y tantas escrituras por segundo que el primario no da abasto. Ya optimizaste índices y compraste el servidor más grande. Lo siguiente no es un servidor más grande, sino varios servidores que se reparten los datos.",
      },
      {
        type: "term",
        term: "Sharding",
        definition: "dividir una colección en partes y guardar cada parte en un grupo de servidores distinto, llamado **shard**. Cada shard es a su vez un replica set.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el padrón electoral repartido en mesas por apellido: de la A a la F en la mesa 1, de la G a la M en la 2. Cada mesa atiende solo a su parte, y en la entrada hay alguien que te dice a qué mesa ir. Ese alguien es `mongos`.",
      },
      { type: "h2", text: "Las piezas" },
      {
        type: "diagram",
        caption: "La app habla con mongos, que consulta los config servers y envía cada pedido al shard que corresponde.",
        layout: "flow",
        nodes: [
          { label: "Tu app" },
          { label: "mongos", sub: "el router", highlight: true },
          { label: "Config servers", sub: "qué datos tiene cada shard" },
          { label: "Shards", sub: "replica sets con una parte" },
        ],
      },
      {
        type: "p",
        text: "Los datos se reparten según la **clave de shard**, uno o más campos de cada documento. Una consulta que incluye la clave va directo a un shard. Una que no la incluye tiene que preguntarle a **todos** los shards y esperar a todos: se llama scatter-gather y es mucho más cara.",
      },
      {
        type: "term",
        term: "Clave de shard",
        definition: "el campo (o los campos) que decide en qué shard vive cada documento. Es la decisión más importante de un clúster con sharding.",
      },
      {
        type: "check",
        question: "Una colección de mensajes tiene clave de shard `{ chatId: 1 }`. ¿Qué consulta va a un solo shard?",
        options: [
          "Los mensajes de un chat concreto: `{ chatId: X }`.",
          "Todos los mensajes que contienen la palabra «hola».",
          "Los mensajes de un usuario en todos sus chats: `{ autorId: Y }`.",
        ],
        answer: 0,
        explanation: "Solo la primera incluye la clave de shard, así que mongos sabe a qué shard ir. Las otras tienen que preguntar a todos los shards.",
      },
      { type: "h2", text: "Elegir la clave" },
      {
        type: "list",
        items: [
          "**Muchos valores distintos:** con `pais` y 20 países, nunca podrás repartir en más de 20 partes.",
          "**Ningún valor dominante:** si el 60 % de los documentos tiene el mismo valor, esa parte no se puede dividir.",
          "**No creciente:** con una fecha o un ObjectId, todas las inserciones nuevas van al mismo shard. Usa una clave compuesta o sharding por hash.",
          "**Presente en las consultas frecuentes**, para que vayan a un solo shard.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Multi-cliente (SaaS): todo se consulta por inquilino
sh.shardCollection("app.pedidos", { inquilinoId: 1, _id: 1 })

// Eventos con id creciente: hash para repartir inserciones
sh.shardCollection("app.eventos", { _id: "hashed" })

// ¿Elegiste mal? Se puede cambiar en línea (costoso, pero posible)
db.adminCommand({ reshardCollection: "app.pedidos", key: { inquilinoId: 1, creadoEn: 1 } })`,
      },
      {
        type: "p",
        text: "El sharding por **hash** reparte las inserciones de forma pareja, pero convierte las consultas por rango («los eventos de ayer») en scatter-gather. El sharding por **rango** mantiene juntos los valores cercanos, ideal para rangos, si la clave está bien distribuida.",
      },
      {
        type: "try",
        prompt: "Una app de delivery quiere hacer sharding de `pedidos`. Candidatas: `creadoEn`, `ciudad`, `{ restauranteId: 1, creadoEn: 1 }`. Las consultas más frecuentes son «pedidos de un restaurante, los más recientes». ¿Cuál eliges?",
        answer: "`{ restauranteId: 1, creadoEn: 1 }`. Tiene muchos valores distintos, las inserciones se reparten entre restaurantes y la consulta frecuente incluye `restauranteId`, así que va a un solo shard. `creadoEn` sola es creciente (todo al último shard) y `ciudad` tiene pocos valores y algunas ciudades dominarían.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No hagas sharding «por si acaso». Suma complejidad para operar, para consultar y para hacer respaldos. Primero optimiza esquema, índices y tamaño del servidor; piensa en sharding cuando los datos de uso frecuente ya no caben en memoria o las escrituras superan lo que un primario aguanta.",
      },
      {
        type: "check",
        question: "Tu base tiene 40 GB, el servidor tiene RAM de sobra y las consultas lentas hacen COLLSCAN. Alguien propone sharding. ¿Qué respondes?",
        options: [
          "Sí: el sharding siempre acelera las consultas, porque cada servidor lee una parte de los datos.",
          "Todavía no: faltan índices, y con sharding esas consultas serían scatter-gather y seguirían lentas.",
          "Sí, pero con clave `{ _id: 1 }`, para que los documentos se repartan parejos entre los shards.",
        ],
        answer: 1,
        explanation: "Repartir datos no arregla consultas sin índice: solo las reparte entre más servidores. Con un volumen que entra holgado en un servidor, la solución son los índices.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu base ya sobrevive a caídas y sabes cómo escalaría. Falta lo que más daño hace cuando sale mal: la seguridad. En la próxima lección, quién puede conectarse, con qué permisos y cómo un atacante podría colarse por tus filtros.",
      },
    ],
    keyTakeaways: [
      "El sharding reparte una colección entre shards; mongos dirige cada pedido al shard correcto.",
      "Las consultas con la clave de shard van a un shard; sin ella, a todos (scatter-gather).",
      "Una buena clave tiene muchos valores, ninguno dominante, no es creciente y aparece en las consultas.",
      "No hagas sharding antes de agotar esquema, índices y tamaño del servidor.",
    ],
  },
  {
    slug: "mongodb-seguridad-e-inyeccion-nosql",
    title: "Seguridad: acceso, roles e inyección NoSQL",
    summary: "Cierra el acceso de red, activa autenticación y TLS, da a la app un usuario de mínimo privilegio y protege tus filtros de la inyección NoSQL.",
    skillId: "mongodb",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "cerrar el acceso de red, dar a la app un usuario de mínimo privilegio y defender tus filtros de la inyección NoSQL.",
    blocks: [
      {
        type: "p",
        text: "Durante años, bots recorrieron internet buscando servidores de MongoDB abiertos sin contraseña. Borraban los datos y dejaban una nota pidiendo un rescate. Hoy los valores por defecto son mucho más seguros, pero dos errores siguen siendo comunes: una base expuesta y una API que deja pasar operadores del usuario a los filtros.",
      },
      { type: "h2", text: "Tres capas: red, identidad y cifrado" },
      {
        type: "list",
        items: [
          "**Red:** MongoDB escucha solo en `localhost` por defecto (`bindIp`). Abre solo las redes privadas necesarias y nunca el puerto 27017 a todo internet.",
          "**Autenticación:** activa `security.authorization` para que todo cliente tenga usuario y contraseña (o certificado). En Atlas viene activada.",
          "**TLS:** cifra el tráfico entre la app y la base para que nadie lo lea en el camino. En Atlas es obligatorio.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "En la nube, conecta la app con la base por red privada (peering o private endpoints) en lugar de abrir una lista de IP públicas. Y nunca agregues `0.0.0.0/0` («cualquier IP») a la lista de acceso de Atlas para «probar rápido».",
      },
      { type: "h2", text: "Roles: mínimo privilegio" },
      {
        type: "term",
        term: "Rol",
        definition: "un conjunto de permisos con nombre, como `read` o `readWrite` sobre una base. Los usuarios reciben roles y solo pueden hacer lo que esos roles permiten.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como las llaves de un edificio: el repartidor tiene la del portón, no la de todos los departamentos. Si pierde su llave, el daño se limita a lo que esa llave abre. Tu API debería tener solo las llaves que usa.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `use admin
db.createRole({ role: "apiPedidos", roles: [], privileges: [
  { resource: { db: "tienda", collection: "pedidos" },   actions: ["find", "insert", "update"] },
  { resource: { db: "tienda", collection: "productos" }, actions: ["find"] }
] })
db.createUser({ user: "api_tienda", pwd: passwordPrompt(),
  roles: [{ role: "apiPedidos", db: "admin" }] })`,
        caption: "La API lee productos y gestiona pedidos, pero no puede borrar ni tocar otras colecciones.",
      },
      {
        type: "check",
        question: "Alguien encuentra una falla en tu API y logra ejecutar consultas con su usuario de base. ¿Con qué usuario el daño es menor?",
        options: [
          "Con `root`, porque es el usuario oficial y MongoDB registra en el log todo lo que hace.",
          "Con un rol propio que solo permite `find`, `insert` y `update` en las colecciones que la API usa.",
          "Da igual: si entró a la API, ya tiene acceso a toda la base, sin importar el usuario.",
        ],
        answer: 1,
        explanation: "El atacante hereda exactamente los permisos del usuario de la app. Con `root` podría borrar todo y crear usuarios; con un rol mínimo, no puede borrar ni leer otras colecciones.",
      },
      { type: "h2", text: "Inyección NoSQL" },
      {
        type: "term",
        term: "Inyección NoSQL",
        definition: "un ataque en el que el usuario envía operadores de MongoDB, como `{ \"$ne\": null }`, donde tu código esperaba un valor simple, y así cambia el sentido de la consulta.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// ✘ Si el body es { "email": "admin@x.com", "password": { "$ne": null } }
//   la condición sobre password siempre se cumple
await usuarios.findOne({ email: req.body.email, password: req.body.password })

// ✔ Valida forma y tipos antes de consultar (con Zod)
const { email, password } = Login.parse(req.body)   // z.object({ email: z.email(), password: z.string() })
const u = await usuarios.findOne({ email }, { projection: { hash: 1 } })
const ok = u !== null && (await argon2.verify(u.hash, password))`,
      },
      {
        type: "p",
        text: "El primer código tiene dos errores: compara contraseñas en texto plano y pasa al filtro lo que el usuario mande. Si envía un objeto con `$ne`, la condición pasa a ser «password distinta de null». El segundo valida que sean strings, busca solo por email y compara la contraseña con su hash en la app.",
      },
      {
        type: "list",
        items: [
          "Arma los filtros campo por campo; nunca uses el body entero como filtro o como documento de actualización.",
          "En Mongoose, `sanitizeFilter` neutraliza operadores que lleguen desde afuera.",
          "No uses `$where` ni `$function` con datos del usuario: ejecutan JavaScript en el servidor.",
        ],
      },
      {
        type: "try",
        prompt: "Revisa este endpoint: `app.patch(\"/perfil\", (req) => usuarios.updateOne({ _id: req.user.id }, { $set: req.body }))`. ¿Qué podría hacer un usuario malicioso y cómo lo arreglas?",
        answer: "Podría enviar `{ \"rol\": \"admin\" }` o `{ \"saldo\": 99999 }` y modificar campos que no debería. Se arregla validando el body con un esquema que permita solo los campos editables (por ejemplo `nombre` y `telefono`) y armando el `$set` solo con ellos.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Para datos muy sensibles, como documentos de identidad o datos de salud, MongoDB ofrece cifrado en el cliente (CSFLE y Queryable Encryption): el driver cifra los campos antes de enviarlos y ni los administradores de la base ven el contenido. Queryable Encryption permite además consultar sobre esos datos cifrados.",
      },
      {
        type: "check",
        question: "Tu API de login ya usa Zod para exigir que `email` y `password` sean strings. ¿Sigue siendo posible la inyección del ejemplo?",
        options: [
          "Sí: Zod no tiene relación con MongoDB, así que el filtro sigue aceptando cualquier objeto.",
          "No: un objeto con `$ne` ya no llega al filtro, porque la validación lo rechaza antes.",
          "Solo si la colección no tiene índice sobre `email`, porque entonces se revisan todos los documentos.",
        ],
        answer: 1,
        explanation: "La inyección necesita que un objeto llegue donde esperabas un valor simple. Si validas que sea un string, `{ \"$ne\": null }` se rechaza. Los índices no tienen nada que ver con la seguridad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu base ya es segura. Falta comprobar que tu código funciona contra un MongoDB real antes de cada despliegue, y llevar índices y validadores a producción sin pasos a mano. Eso viene en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Cierra la red, activa autenticación y TLS: nunca expongas el puerto 27017 a internet.",
      "La app usa un rol propio de mínimo privilegio, nunca `root`.",
      "La inyección NoSQL aparece al pasar objetos del usuario a filtros: valida tipos y arma filtros explícitos.",
      "Las contraseñas se guardan con hash y se comparan en la app, nunca en el filtro.",
    ],
  },
  {
    slug: "mongodb-testing-migraciones-y-despliegue",
    title: "Tests, migraciones y despliegue",
    summary: "Prueba tu código contra un MongoDB real y desechable, versiona índices y validadores como migraciones y despliega con la conexión correcta.",
    skillId: "mongodb",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "probar tu código contra un MongoDB real y desechable, versionar índices y validadores como migraciones y desplegar con la conexión correcta.",
    blocks: [
      {
        type: "p",
        text: "Los tests de tu equipo usan un objeto falso que imita la colección. Todos pasan. En producción, una consulta con `$elemMatch` mal escrita devuelve pedidos de más y un índice único que existía en tu compu nunca se creó en el servidor. Los tests no podían verlo: no hablaban con un MongoDB de verdad.",
      },
      { type: "h2", text: "Tests contra un MongoDB real" },
      {
        type: "callout",
        tone: "analogy",
        text: "Probar consultas contra un objeto falso es como ensayar una obra de teatro sin el escenario: sabes tu texto, pero no descubres que la puerta del decorado se traba. Un contenedor de MongoDB para los tests es el escenario de verdad, que armas antes del ensayo y desarmas al terminar.",
      },
      {
        type: "term",
        term: "Testcontainers",
        definition: "una librería que arranca contenedores de Docker desde tus tests, por ejemplo un MongoDB limpio, y los borra cuando terminan.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { MongoDBContainer, type StartedMongoDBContainer } from "@testcontainers/mongodb";
import { MongoClient } from "mongodb";

let mongo: StartedMongoDBContainer;
let client: MongoClient;
before(async () => {
  mongo = await new MongoDBContainer("mongo:8.0").start();
  client = new MongoClient(\`\${mongo.getConnectionString()}?directConnection=true\`);
});
after(async () => { await client.close(); await mongo.stop(); });

test("no descuenta stock si no alcanza", async () => { /* … */ });`,
      },
      {
        type: "p",
        text: "El contenedor arranca una vez para todos los tests del archivo. Usa la misma versión que producción. Este contenedor viene como replica set de un nodo, así que también puedes probar transacciones. Entre tests, borra las colecciones o usa una base con nombre distinto para cada uno, así no se contaminan.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si no puedes usar Docker en tu CI, `mongodb-memory-server` descarga y arranca un binario real de `mongod` desde tus tests. Lo importante es lo mismo: probar contra el motor de verdad, no contra una imitación.",
      },
      {
        type: "check",
        question: "¿Qué bug **no** detectarías con un objeto falso que imita `collection.find` pero sí con un MongoDB real?",
        options: [
          "Que olvidaste llamar a la función que busca y el endpoint siempre responde una lista vacía.",
          "Que una consulta sobre un array de objetos sin `$elemMatch` devuelve documentos de más.",
          "Que escribiste mal el nombre de una variable dentro de la función que arma el filtro.",
        ],
        answer: 1,
        explanation: "La semántica de los filtros la implementa el servidor. Un objeto falso devuelve lo que tú programaste que devuelva. Los otros dos errores los detecta cualquier test o el propio TypeScript.",
      },
      { type: "h2", text: "Migraciones: índices y validadores en el repositorio" },
      {
        type: "term",
        term: "Migración",
        definition: "un script versionado en el repositorio que cambia la estructura de la base, como crear un índice o actualizar un validador, y que se aplica igual en todos los entornos.",
      },
      {
        type: "p",
        text: "Si alguien crea un índice a mano en producción, nadie más sabe que existe y no está en pruebas. Guarda índices, validadores y cambios de datos como migraciones en el repositorio, y ejecútalas en el pipeline de despliegue. Hay herramientas como `migrate-mongo`, o un script propio que lleve registro de lo aplicado.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// migraciones/2026-12-10-indice-pedidos.ts
import type { Db } from "mongodb";

export async function up(db: Db) {
  await db.collection("pedidos").createIndex(
    { clienteId: 1, creadoEn: -1 }, { name: "cliente_fecha" });
  await db.command({ collMod: "pedidos", validator: { $jsonSchema: esquemaPedidos } });
}`,
      },
      {
        type: "p",
        text: "`createIndex` es seguro de repetir: si el índice ya existe con la misma definición, no hace nada. Darle un `name` fijo te permite referirlo después, por ejemplo para ocultarlo o borrarlo en otra migración.",
      },
      { type: "h2", text: "Desplegar con la conexión correcta" },
      {
        type: "list",
        items: [
          "**La cadena de conexión** llega por variable de entorno desde un gestor de secretos, nunca escrita en el código ni en la imagen.",
          "**Conexiones totales:** `maxPoolSize` × cantidad de instancias de la app no debe pasar el límite de conexiones de tu plan o servidor.",
          "**`appName`** en la conexión para identificar en los logs y en el monitoreo qué servicio hace cada consulta.",
        ],
      },
      {
        type: "try",
        prompt: "Tu API corre en 20 instancias, cada una con `maxPoolSize: 100`, y tu plan de Atlas permite 1.500 conexiones. ¿Hay un problema? ¿Qué harías?",
        answer: "Sí: en el peor caso son 20 × 100 = 2.000 conexiones, más que el límite. Bajaría `maxPoolSize` (por ejemplo a 50, para un máximo de 1.000 con margen) y mediría si alcanza. Casi nunca hacen falta tantas conexiones por instancia.",
      },
      {
        type: "check",
        question: "Un compañero creó a mano un índice en producción para arreglar una consulta lenta un viernes a la noche. ¿Qué haces el lunes?",
        options: [
          "Nada: ya funciona, y tocar un índice en producción otra vez es más riesgoso que dejarlo.",
          "Lo agregas como migración en el repositorio, con la misma definición, para que exista en todos los entornos.",
          "Lo borras porque no pasó por el proceso, y lo vuelves a crear cuando alguien abra un ticket.",
        ],
        answer: 1,
        explanation: "Borrarlo volvería a romper la consulta. Dejarlo así hace que pruebas y producción diverjan. Como `createIndex` con la misma definición no hace nada si ya existe, la migración es segura de ejecutar en producción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Última lección: qué mirar cuando la base se pone lenta, cómo hacer respaldos que de verdad se puedan restaurar y una lista de los errores más comunes para repasar antes de salir a producción.",
      },
    ],
    keyTakeaways: [
      "Prueba tu código contra un MongoDB real y desechable, con la misma versión que producción.",
      "Índices, validadores y cambios de datos viven como migraciones en el repositorio.",
      "La cadena de conexión llega por secretos; controla `maxPoolSize` × instancias frente al límite.",
      "Un índice creado a mano en producción se convierte en migración, no se borra.",
    ],
  },
  {
    slug: "mongodb-rendimiento-respaldos-y-errores-comunes",
    title: "Rendimiento, respaldos y errores comunes",
    summary: "Encuentra consultas lentas con el profiler, pagina sin skip, cuida el conjunto de trabajo, planifica respaldos restaurables y repasa los errores típicos.",
    skillId: "mongodb",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "encontrar consultas lentas, paginar sin `skip`, planificar respaldos que se pueden restaurar y repasar los errores típicos antes de salir a producción.",
    blocks: [
      {
        type: "p",
        text: "Es lunes y la app está lenta. Alguien propone duplicar la memoria del servidor. Otro, reiniciarlo. Antes de gastar plata o adivinar, hay que saber **qué** consulta es la lenta y **por qué**. MongoDB te da las herramientas para averiguarlo en minutos.",
      },
      { type: "h2", text: "El conjunto de trabajo" },
      {
        type: "term",
        term: "Conjunto de trabajo",
        definition: "los datos e índices que tu app usa con frecuencia. Si caben en la memoria del servidor, las consultas son rápidas; si no, cada una va al disco.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como tu escritorio y el depósito. Lo que usas todos los días está sobre el escritorio, a mano. Si el escritorio es chico, vas y vienes al depósito todo el tiempo y trabajas más lento, aunque cada viaje sea corto.",
      },
      {
        type: "p",
        text: "El motor de MongoDB, WiredTiger, usa por defecto alrededor de la mitad de la RAM como caché. Lo primero que debe caber ahí son los índices de tus colecciones más consultadas. Antes de comprar más memoria, busca índices que sobran y consultas que leen de más.",
      },
      { type: "h2", text: "Encontrar las consultas lentas" },
      {
        type: "code",
        lang: "javascript",
        code: `// Guarda en system.profile las operaciones de más de 100 ms
db.setProfilingLevel(1, { slowms: 100 })
db.system.profile.find().sort({ ts: -1 }).limit(5)
  .projection({ ns: 1, millis: 1, planSummary: 1, docsExamined: 1, nreturned: 1 })

// Operaciones que llevan más de 5 segundos corriendo ahora
db.currentOp({ active: true, secs_running: { $gt: 5 } })`,
      },
      {
        type: "p",
        text: "En cada operación lenta busca lo que ya conoces: `planSummary` con COLLSCAN, `docsExamined` mucho mayor que `nreturned` y ordenamientos en memoria. En Atlas, el Query Profiler y el Performance Advisor muestran lo mismo de forma gráfica y sugieren índices.",
      },
      {
        type: "check",
        question: "El profiler muestra una consulta frecuente con `planSummary: \"COLLSCAN\"`, `docsExamined: 2000000` y `nreturned: 15`. ¿Qué haces primero?",
        options: [
          "Duplicar la RAM del servidor, para que la colección entera entre en memoria y se lea rápido.",
          "Crear un índice que sirva a esa consulta, siguiendo ESR, y comprobar con `explain`.",
          "Hacer sharding de la colección, así cada shard recorre solo una parte de los documentos.",
        ],
        answer: 1,
        explanation: "Leer 2 millones de documentos para devolver 15 es un índice faltante. Más RAM o sharding solo reparten el mismo trabajo inútil. El índice correcto lo reduce a casi nada.",
      },
      { type: "h2", text: "Paginar sin `skip`" },
      {
        type: "code",
        lang: "javascript",
        code: `// ✘ Página 5.000: recorre y descarta 100.000 entradas antes de devolver 20
db.pedidos.find().sort({ _id: 1 }).skip(100000).limit(20)

// ✔ Por rango: sigue desde el último _id de la página anterior
db.pedidos.find({ _id: { $gt: ultimoId } }).sort({ _id: 1 }).limit(20)`,
      },
      {
        type: "p",
        text: "`skip` no salta: recorre y descarta. Cuanto más lejos la página, más lenta. La paginación por rango usa el índice para ir directo al punto donde quedaste. Es lo que usan los «cargar más» y los scroll infinitos.",
      },
      { type: "h2", text: "Respaldos que se pueden restaurar" },
      {
        type: "p",
        text: "`mongodump` y `mongorestore` sirven para bases chicas y para copiar datos entre entornos. En producción se usan snapshots coordinados o los respaldos continuos de Atlas, que permiten volver a un minuto exacto. Y la regla de oro: un respaldo que nunca restauraste no cuenta como respaldo.",
      },
      {
        type: "try",
        prompt: "Tu equipo hace respaldos diarios desde hace un año y nunca restauró ninguno. Propón un plan simple para confiar en ellos.",
        answer: "Programar una restauración de prueba periódica (por ejemplo, mensual) en un entorno aparte, medir cuánto tarda, verificar que los datos y los índices estén completos con algunas consultas conocidas y documentar los pasos. Así sabes cuánto tardarías en volver y que el respaldo sirve.",
      },
      { type: "h2", text: "Los errores más comunes" },
      {
        type: "compare",
        caption: "Repásalos antes de salir a producción",
        columns: ["Síntoma", "Solución"],
        rows: [
          { label: "Un MongoClient por pedido", values: ["Conexiones agotadas", "Un cliente por proceso"] },
          { label: "Array sin límite", values: ["Documentos cada vez más lentos", "Referenciar o subconjunto"] },
          { label: "Tipos mezclados", values: ["Consultas que «pierden» documentos", "`$jsonSchema` y corregir datos"] },
          { label: "Consultas sin índice", values: ["COLLSCAN en el profiler", "Índices con ESR y `explain`"] },
          { label: "Body del usuario en el filtro", values: ["Inyección NoSQL", "Validar tipos y armar filtros"] },
          { label: "Un solo servidor", values: ["Caída total si falla", "Replica set de 3 con `majority`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Al actualizar de versión mayor, lee las notas de compatibilidad, prueba en otro entorno y sube `featureCompatibilityVersion` recién cuando todo funcione. Así puedes volver atrás si algo falla.",
      },
      {
        type: "check",
        question: "Una lista de «cargar más» en una app de noticias se vuelve lenta después de mucho scroll. Usa `skip(paginas * 20)`. ¿Qué cambias?",
        options: [
          "Bajar el tamaño de página a 5, así cada consulta trae menos documentos y responde más rápido.",
          "Paginar por rango: pedir documentos con `_id` (o fecha) menor al último mostrado, con un índice sobre ese campo.",
          "Agregar `maxTimeMS` para cortar las consultas lentas y reintentar la página desde el cliente.",
        ],
        answer: 1,
        explanation: "Con `skip`, cada página recorre todas las anteriores. Con rango, cada página cuesta lo mismo. Bajar el tamaño o cortar por tiempo solo esconde el problema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes modelar, consultar, indexar, reportar, conectar desde una app y operar MongoDB en producción. El siguiente paso es usarlo en un proyecto real. Si tu API es Node, sigue con Express o NestJS; si quieres búsquedas por significado, mira las rutas de IA.",
      },
    ],
    keyTakeaways: [
      "Los índices y datos de uso frecuente deben caber en memoria: revisa índices antes de comprar RAM.",
      "Usa el profiler y `currentOp` para encontrar las consultas lentas y por qué lo son.",
      "Pagina por rango en lugar de `skip`.",
      "Un respaldo vale solo si probaste restaurarlo.",
    ],
  },
];

export default lessons;
