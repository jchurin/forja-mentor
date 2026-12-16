import type { Track } from "../types";

const track: Track = {
  slug: "mongodb",
  title: "MongoDB 8 de cero a producción",
  description:
    "Aprende a modelar documentos, consultar e indexar con criterio, dominar el aggregation pipeline y operar MongoDB 8 con réplicas, sharding y seguridad de nivel productivo.",
  kind: "tecnologia",
  icon: "🍃",
  skillIds: ["mongodb"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "mongodb-modelo-de-documentos-y-bson",
      title: "El modelo de documentos y BSON",
      summary:
        "Qué es un documento, cómo se organiza MongoDB en bases y colecciones, los tipos BSON que importan y cómo empezar con mongosh y Docker.",
      skillId: "mongodb",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "MongoDB es una base de datos orientada a documentos. En lugar de repartir una entidad en varias tablas y unirlas con joins, guardas cada entidad como un documento con estructura anidada, parecido a un objeto JSON. Ese cambio de modelo mental es lo más importante de esta ruta: en MongoDB diseñas los datos según **cómo los lee y escribe tu aplicación**, no según una forma normal abstracta.",
        },
        { type: "h2", text: "Bases, colecciones y documentos" },
        {
          type: "list",
          items: [
            "**Documento:** un conjunto ordenado de pares campo-valor. Puede contener subdocumentos y arrays. Tamaño máximo: **16 MB**.",
            "**Colección:** un grupo de documentos, el equivalente aproximado a una tabla. No exige que todos los documentos tengan los mismos campos, aunque puedes imponerlo con validación de esquema.",
            "**Base de datos:** un contenedor de colecciones con sus propios permisos.",
            "**`_id`:** todo documento tiene una clave primaria inmutable llamada `_id`. Si no la envías, el driver genera un `ObjectId`.",
          ],
        },
        {
          type: "code",
          lang: "javascript",
          code: `// Un pedido completo en un solo documento
{
  _id: ObjectId("6752f1c2a4b8e3d1f0a1b2c3"),
  numero: "PED-2026-000142",
  cliente: { id: ObjectId("6752f0aa0c1d2e3f4a5b6c7d"), nombre: "Lucía Pérez", email: "lucia@ejemplo.com" },
  estado: "pagado",
  lineas: [
    { sku: "LIB-001", titulo: "Dune", cantidad: 1, precio: Decimal128("18.90") },
    { sku: "JUE-004", titulo: "Catan", cantidad: 2, precio: Decimal128("42.00") }
  ],
  total: Decimal128("102.90"),
  creadoEn: ISODate("2026-12-01T15:04:05Z"),
  etiquetas: ["regalo", "envio-express"]
}`,
          caption: "Leer el pedido completo es una sola operación, sin joins.",
        },
        { type: "h2", text: "BSON: más que JSON" },
        {
          type: "p",
          text: "Internamente MongoDB guarda los documentos en **BSON** (Binary JSON), un formato binario que añade tipos que JSON no tiene y que permite recorrer documentos rápido. Conocer los tipos evita errores muy comunes, como comparar fechas guardadas como texto o sumar dinero con decimales binarios.",
        },
        {
          type: "list",
          items: [
            "`ObjectId`: 12 bytes. Los primeros 4 son una marca de tiempo en segundos, por eso los ObjectId son aproximadamente crecientes y puedes extraer la fecha de creación con `getTimestamp()`.",
            "`Date`: milisegundos desde la época Unix en UTC. Guarda fechas como `Date`, nunca como string.",
            "`Int32`, `Int64` (`Long`) y `Double`: en mongosh un número literal es `Double` por defecto; usa `NumberInt()` o `NumberLong()` cuando importe.",
            "`Decimal128`: decimal exacto de 128 bits, el tipo correcto para dinero.",
            "`Binary`, `UUID`, `Boolean`, `Null`, `Array` y `Object` completan el repertorio habitual.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las consultas comparan por tipo: `{ edad: 30 }` no encuentra documentos donde `edad` es el string `\"30\"`. Los tipos mezclados en un mismo campo son una fuente clásica de bugs silenciosos; la validación de esquema te ayuda a prevenirlos.",
        },
        { type: "h2", text: "Tu entorno de práctica" },
        {
          type: "code",
          lang: "bash",
          code: `# MongoDB 8 en un contenedor, como replica set de un nodo (necesario para transacciones y change streams)
docker run -d --name mongo8 -p 27017:27017 mongo:8.0 --replSet rs0
docker exec -it mongo8 mongosh --eval 'rs.initiate()'

# Conéctate con la shell oficial
mongosh "mongodb://localhost:27017/tienda?directConnection=true"`,
        },
        {
          type: "code",
          lang: "javascript",
          code: `// Dentro de mongosh
use tienda
db.productos.insertOne({ sku: "LIB-001", titulo: "Dune", precio: Decimal128("18.90"), stock: 12 })
db.productos.findOne({ sku: "LIB-001" })
db.productos.countDocuments({ stock: { $gt: 0 } })
show collections`,
          caption: "Las bases y colecciones se crean de forma implícita con la primera escritura.",
        },
        { type: "h2", text: "¿Cuándo encaja MongoDB?" },
        {
          type: "p",
          text: "MongoDB brilla cuando tus entidades tienen estructura jerárquica natural (catálogos con atributos variables, perfiles, eventos, contenido), cuando el esquema evoluciona rápido y cuando necesitas escalar horizontalmente con sharding. Desde la versión 4.0 soporta transacciones ACID multidocumento, así que no es cierto que «no tenga transacciones». Aun así, si tu dominio está dominado por relaciones muchos a muchos con consultas ad hoc impredecibles, una base relacional puede ser más simple. La pregunta correcta no es cuál es mejor, sino cuál modela mejor tus patrones de acceso.",
        },
        {
          type: "p",
          text: "MongoDB 8.0, publicado a finales de 2024, se centró en rendimiento (mejoras notables en lecturas y escrituras masivas), en un sharding más flexible y en el cifrado consultable con búsquedas por rango. Los conceptos de esta ruta aplican igual a las versiones 8.x y a MongoDB Atlas, el servicio gestionado en la nube.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de diseñar colecciones, escribe la lista de consultas y escrituras más frecuentes de tu aplicación con su volumen estimado. Esa lista guiará el modelo, los índices y la clave de shard.",
        },
      ],
      keyTakeaways: [
        "Un documento agrupa una entidad con su estructura anidada; tamaño máximo 16 MB.",
        "Todo documento tiene un _id inmutable; ObjectId incluye una marca de tiempo.",
        "BSON añade tipos clave: Date para fechas, Decimal128 para dinero, Int32/Int64 para enteros.",
        "Las consultas distinguen tipos: no mezcles strings y números en el mismo campo.",
        "En MongoDB el modelo se diseña a partir de los patrones de acceso de la aplicación.",
      ],
    },
    {
      slug: "mongodb-crud-y-operadores-de-consulta",
      title: "CRUD y operadores de consulta en MongoDB",
      summary:
        "Inserta, consulta, actualiza y borra documentos con operadores de comparación, arrays, $elemMatch, proyecciones, upserts y operaciones en bloque.",
      skillId: "mongodb",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Las operaciones CRUD de MongoDB reciben documentos como argumentos: el **filtro** dice qué documentos, la **actualización** dice cómo cambiarlos y la **proyección** qué campos devolver. Dominar los operadores de consulta, especialmente los de arrays, te ahorrará muchos errores sutiles.",
        },
        { type: "h2", text: "Crear y leer" },
        {
          type: "code",
          lang: "javascript",
          code: `db.productos.insertMany([
  { sku: "LIB-001", titulo: "Dune", categoria: "libros", precio: 18.9, stock: 12, tags: ["ciencia-ficcion", "clasico"] },
  { sku: "LIB-002", titulo: "Emma", categoria: "libros", precio: 9.5, stock: 0, tags: ["clasico"] },
  { sku: "JUE-004", titulo: "Catan", categoria: "juegos", precio: 42, stock: 3, tags: ["estrategia"] }
])

// Filtro con operadores, proyección, orden y límite
db.productos.find(
  { categoria: "libros", precio: { $gte: 10, $lte: 50 }, stock: { $gt: 0 } },
  { _id: 0, sku: 1, titulo: 1, precio: 1 }
).sort({ precio: -1 }).limit(20)`,
        },
        {
          type: "list",
          items: [
            "**Comparación:** `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`.",
            "**Lógicos:** `$and`, `$or`, `$nor`, `$not`. Varias condiciones en el mismo filtro ya se combinan con AND implícito.",
            "**Elementos:** `$exists` (el campo existe) y `$type` (es de cierto tipo BSON).",
            "**Evaluación:** `$regex`, `$expr` (compara campos del mismo documento) y `$jsonSchema`.",
            "**Notación de punto:** `\"cliente.email\"` accede a subdocumentos y `\"lineas.sku\"` a campos dentro de arrays.",
          ],
        },
        { type: "h2", text: "Consultas sobre arrays" },
        {
          type: "p",
          text: "Cuando un campo es un array, `{ tags: \"clasico\" }` encuentra documentos donde **algún** elemento vale `\"clasico\"`. Con `$all` exiges que estén todos los valores indicados y con `$size` filtras por longitud exacta. La trampa aparece con arrays de subdocumentos: varias condiciones sobre `\"lineas.campo\"` pueden cumplirse con elementos **distintos**. Para exigir que un mismo elemento cumpla todas, usa `$elemMatch`.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `// ⚠ Encuentra pedidos con ALGUNA línea de Catan y ALGUNA línea con cantidad >= 2 (pueden ser líneas distintas)
db.pedidos.find({ "lineas.sku": "JUE-004", "lineas.cantidad": { $gte: 2 } })

// ✔ La MISMA línea debe ser Catan y tener cantidad >= 2
db.pedidos.find({ lineas: { $elemMatch: { sku: "JUE-004", cantidad: { $gte: 2 } } } })

// Comparar dos campos del mismo documento
db.productos.find({ $expr: { $lt: ["$stock", "$stockMinimo"] } })`,
        },
        {
          type: "callout",
          tone: "info",
          text: "`null` en un filtro coincide tanto con campos cuyo valor es `null` como con documentos donde el campo no existe. Si necesitas distinguirlos, usa `{ campo: { $exists: false } }` o `{ campo: { $type: \"null\" } }`.",
        },
        { type: "h2", text: "Actualizar" },
        {
          type: "p",
          text: "`updateOne` y `updateMany` reciben un filtro y un documento con **operadores de actualización**. Si envías un documento sin operadores con `replaceOne`, reemplazas el documento completo. Cada actualización sobre un solo documento es atómica, aunque toque varios campos y arrays anidados.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `// Descontar stock solo si hay suficiente: verificación y escritura atómicas
db.productos.updateOne(
  { sku: "JUE-004", stock: { $gte: 2 } },
  { $inc: { stock: -2 }, $set: { actualizadoEn: new Date() } }
)

// Arrays: agregar sin duplicar, quitar y actualizar un elemento concreto
db.productos.updateOne({ sku: "LIB-001" }, { $addToSet: { tags: "oferta" } })
db.productos.updateOne({ sku: "LIB-001" }, { $pull: { tags: "oferta" } })
db.pedidos.updateOne(
  { numero: "PED-2026-000142" },
  { $set: { "lineas.$[l].cantidad": 3 } },
  { arrayFilters: [{ "l.sku": "JUE-004" }] }
)

// Upsert: actualiza si existe, inserta si no
db.contadores.updateOne({ _id: "pedidos-2026" }, { $inc: { valor: 1 } }, { upsert: true })`,
        },
        {
          type: "p",
          text: "`findOneAndUpdate` devuelve el documento antes o después del cambio (`returnDocument: \"after\"`), ideal para colas de trabajo o contadores. Para cargas grandes usa `bulkWrite` con muchas operaciones en un solo viaje de red; con `ordered: false` el servidor continúa aunque una falle y puede paralelizar.",
        },
        { type: "h2", text: "Borrar" },
        {
          type: "code",
          lang: "javascript",
          code: `db.sesiones.deleteMany({ expiraEn: { $lt: new Date() } })
db.productos.deleteOne({ sku: "LIB-002" })`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`deleteMany({})` y `updateMany({}, ...)` con filtro vacío afectan a **toda** la colección. En código de aplicación, valida que el filtro nunca llegue vacío por un parámetro ausente.",
        },
        {
          type: "p",
          text: "Revisa siempre el resultado de las escrituras: `matchedCount`, `modifiedCount`, `upsertedId` y `deletedCount` te dicen si la operación hizo lo que esperabas. Un `modifiedCount` de 0 en el descuento de stock significa que no había unidades suficientes, y tu aplicación debe tratarlo como un caso de negocio, no ignorarlo.",
        },
      ],
      keyTakeaways: [
        "Filtros, actualizaciones y proyecciones son documentos con operadores que empiezan con $.",
        "En arrays de subdocumentos usa $elemMatch para que un mismo elemento cumpla todas las condiciones.",
        "Las actualizaciones de un documento son atómicas; combina el filtro con la condición para operaciones seguras.",
        "Usa $addToSet, $pull y arrayFilters para manipular arrays sin reescribir el documento.",
        "bulkWrite agrupa muchas operaciones; un filtro vacío afecta a toda la colección.",
      ],
    },
    {
      slug: "mongodb-diseno-de-esquemas-embeber-o-referenciar",
      title: "Diseño de esquemas: embeber o referenciar y patrones",
      summary:
        "Cuándo embeber y cuándo referenciar en MongoDB, cómo evitar arrays sin límite y los patrones de diseño más útiles: subconjunto, bucket, calculado y más.",
      skillId: "mongodb",
      level: "principiante",
      minutes: 20,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En MongoDB el esquema existe aunque la base no lo imponga: vive en tu código y en tus consultas. Diseñarlo bien es la decisión de mayor impacto en rendimiento. La regla de oro es: **los datos que se leen juntos se guardan juntos**, siempre que eso no provoque documentos que crecen sin límite.",
        },
        { type: "h2", text: "Embeber" },
        {
          type: "p",
          text: "Embeber significa guardar los datos relacionados dentro del documento principal, como subdocumento o array. Ganas lecturas en una sola operación y actualizaciones atómicas del conjunto. Es la opción por defecto para relaciones **uno a uno** y **uno a pocos**: las direcciones de un cliente, las líneas de un pedido o los atributos de un producto.",
        },
        { type: "h2", text: "Referenciar" },
        {
          type: "p",
          text: "Referenciar significa guardar el `_id` de otro documento y resolverlo con una segunda consulta o con `$lookup`. Es la opción para relaciones **uno a muchos** grandes, **muchos a muchos** y entidades que se consultan o actualizan de forma independiente.",
        },
        {
          type: "list",
          items: [
            "**¿Se leen juntos casi siempre?** Embebe.",
            "**¿El lado «muchos» puede crecer sin límite** (comentarios de un post viral, lecturas de un sensor)? Referencia desde el hijo hacia el padre.",
            "**¿El dato embebido cambia a menudo y está duplicado en muchos documentos?** Referencia, o acepta la duplicación solo para campos estables.",
            "**¿Necesitas consultar el hijo por sí solo?** Una colección propia suele ser más sencilla.",
          ],
        },
        {
          type: "code",
          lang: "javascript",
          code: `// Uno a pocos: embebido
{ _id: 1, nombre: "Lucía", direcciones: [{ tipo: "casa", ciudad: "Lima" }, { tipo: "trabajo", ciudad: "Lima" }] }

// Uno a muchos sin límite: el hijo apunta al padre
// coleccion posts
{ _id: ObjectId("..."), titulo: "Diseño de esquemas", autorId: 7 }
// coleccion comentarios (índice en { postId: 1, creadoEn: -1 })
{ _id: ObjectId("..."), postId: ObjectId("..."), texto: "¡Gracias!", creadoEn: ISODate("2026-12-01") }

// Referencia con datos duplicados a propósito (extended reference)
{ _id: ObjectId("..."), numero: "PED-1", cliente: { id: 42, nombre: "Lucía Pérez" }, total: 102.9 }`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "El antipatrón más común en MongoDB es el **array sin límite**: un campo que crece con cada evento. El documento se acerca a los 16 MB, cada actualización reescribe más bytes y los índices multikey crecen sin control. Si un array puede superar unos cientos de elementos, rediseña.",
        },
        { type: "h2", text: "Patrones de diseño que vale la pena conocer" },
        {
          type: "list",
          items: [
            "**Referencia extendida:** copias en el documento los pocos campos del otro lado que siempre muestras (nombre del cliente en el pedido) para evitar el `$lookup`. Elige campos que casi no cambian.",
            "**Subconjunto:** guardas en el documento principal solo los 10 comentarios o productos más recientes, y el resto en otra colección.",
            "**Calculado:** mantienes precalculados valores costosos, como `totalVentas` o `promedioEstrellas`, actualizándolos al escribir en lugar de calcularlos en cada lectura.",
            "**Bucket:** agrupas muchos eventos pequeños en un documento por intervalo, por ejemplo una hora de lecturas de un sensor. Para series temporales, MongoDB ofrece colecciones **time series** que aplican esto automáticamente.",
            "**Atributos:** conviertes campos variables en un array `[{ k: \"color\", v: \"rojo\" }]` para indexarlos con un solo índice compuesto.",
            "**Polimórfico:** documentos de formas distintas en la misma colección, distinguidos por un campo `tipo`.",
            "**Versionado de esquema:** un campo `schemaVersion` permite migrar documentos de forma perezosa a medida que se leen.",
          ],
        },
        {
          type: "code",
          lang: "javascript",
          code: `// Patrón atributos: un solo índice sirve para cualquier especificación
db.productos.insertOne({
  sku: "TEL-900",
  specs: [{ k: "color", v: "negro" }, { k: "memoria_gb", v: 256 }, { k: "5g", v: true }]
})
db.productos.createIndex({ "specs.k": 1, "specs.v": 1 })
db.productos.find({ specs: { $elemMatch: { k: "memoria_gb", v: { $gte: 128 } } } })

// Colección time series: el motor agrupa las mediciones en buckets
db.createCollection("lecturas", {
  timeseries: { timeField: "ts", metaField: "sensor", granularity: "minutes" },
  expireAfterSeconds: 60 * 60 * 24 * 90
})`,
        },
        { type: "h2", text: "Un método práctico" },
        {
          type: "list",
          ordered: true,
          items: [
            "Lista las operaciones de lectura y escritura con su frecuencia y requisitos de latencia.",
            "Modela las entidades y relaciones con su cardinalidad real (uno a pocos, uno a miles, uno a millones).",
            "Decide embeber o referenciar por relación, aplicando patrones donde ayuden.",
            "Define los índices que necesitan las consultas principales.",
            "Prueba con un volumen de datos realista antes de dar el diseño por bueno.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Duplicar datos no es un pecado en MongoDB si es deliberado: documenta qué campos están duplicados, cuál es la fuente de verdad y cómo se propagan los cambios (en la misma transacción, con un job o con change streams).",
        },
      ],
      keyTakeaways: [
        "Lo que se lee junto se guarda junto, siempre que no genere documentos que crecen sin límite.",
        "Embebe relaciones uno a uno y uno a pocos; referencia uno a muchos grandes y muchos a muchos.",
        "Evita arrays sin límite: son el antipatrón más costoso de MongoDB.",
        "Patrones como referencia extendida, subconjunto, calculado, bucket y atributos resuelven problemas recurrentes.",
        "La duplicación deliberada es válida si defines la fuente de verdad y cómo se sincroniza.",
      ],
    },

    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "mongodb-indices-y-explain",
      title: "Índices en MongoDB y cómo leer explain()",
      summary:
        "Índices simples, compuestos con la regla ESR, multikey, de texto, TTL, únicos y parciales, y cómo verificar su uso con explain('executionStats').",
      skillId: "mongodb",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Sin índices, MongoDB tiene que leer todos los documentos de la colección para responder una consulta (un COLLSCAN). Con millones de documentos eso significa segundos de latencia y una caché llena de datos que no necesitabas. Los índices de MongoDB son árboles B que guardan valores de campos ordenados y apuntan a los documentos.",
        },
        { type: "h2", text: "Tipos de índices" },
        {
          type: "list",
          items: [
            "**Simple:** `{ email: 1 }`. La dirección (1 o -1) casi no importa en índices de un campo.",
            "**Compuesto:** `{ estado: 1, creadoEn: -1 }`. El **orden de los campos** es decisivo y sirve a consultas por cualquier prefijo.",
            "**Multikey:** se crea automáticamente cuando un campo indexado es un array; hay una entrada por elemento. En un índice compuesto, como máximo uno de los campos puede ser array en un mismo documento.",
            "**Texto:** `{ titulo: \"text\", descripcion: \"text\" }` para búsqueda por palabras con `$text`. Solo uno por colección; para búsqueda avanzada usa Atlas Search.",
            "**TTL:** índice de un campo `Date` con `expireAfterSeconds`; un proceso en segundo plano borra los documentos vencidos aproximadamente cada 60 segundos.",
            "**Único, parcial y sparse:** `unique` garantiza unicidad; `partialFilterExpression` indexa solo los documentos que cumplen un filtro.",
            "**Hashed, 2dsphere y wildcard:** para claves de shard con hash, consultas geoespaciales y campos dinámicos.",
          ],
        },
        {
          type: "code",
          lang: "javascript",
          code: `db.usuarios.createIndex({ email: 1 }, { unique: true })
db.sesiones.createIndex({ creadaEn: 1 }, { expireAfterSeconds: 3600 })           // TTL de 1 hora
db.pedidos.createIndex(
  { clienteId: 1, creadoEn: -1 },
  { partialFilterExpression: { estado: { $in: ["pendiente", "pagado"] } } }      // índice parcial
)
db.articulos.createIndex({ titulo: "text", cuerpo: "text" }, { default_language: "spanish" })`,
        },
        { type: "h2", text: "La regla ESR para índices compuestos" },
        {
          type: "p",
          text: "Para elegir el orden de los campos de un índice compuesto aplica la regla **ESR**: primero los campos de **Igualdad** (Equality), luego los de **Orden** (Sort) y al final los de **Rango** (Range). Así el motor salta directamente al tramo de igualdad, recorre las entradas ya ordenadas y aplica el rango sin tener que ordenar en memoria.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `// Consulta: pedidos de un cliente, de más de 100, los más recientes primero
db.pedidos.find({ clienteId: 42, total: { $gt: 100 } }).sort({ creadoEn: -1 })

// ✔ ESR: igualdad (clienteId), orden (creadoEn), rango (total)
db.pedidos.createIndex({ clienteId: 1, creadoEn: -1, total: 1 })

// ✘ Rango antes del orden: obliga a un SORT en memoria
db.pedidos.createIndex({ clienteId: 1, total: 1, creadoEn: -1 })`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Un índice `{ a: 1, b: 1, c: 1 }` sirve para consultas por `a`, por `a y b` y por `a, b y c`, pero no por `b` sola. Si ya tienes `{ a: 1, b: 1 }`, un índice `{ a: 1 }` es redundante.",
        },
        { type: "h2", text: "Leer explain()" },
        {
          type: "code",
          lang: "javascript",
          code: `const plan = db.pedidos
  .find({ clienteId: 42, total: { $gt: 100 } })
  .sort({ creadoEn: -1 })
  .explain("executionStats")

plan.queryPlanner.winningPlan        // árbol de etapas: FETCH → IXSCAN
plan.executionStats.nReturned        // documentos devueltos: 37
plan.executionStats.totalKeysExamined // entradas de índice recorridas: 41
plan.executionStats.totalDocsExamined // documentos leídos: 37
plan.executionStats.executionTimeMillis`,
        },
        {
          type: "list",
          items: [
            "**COLLSCAN:** recorrió la colección entera. En una consulta frecuente casi siempre es un problema.",
            "**IXSCAN + FETCH:** usó un índice y luego leyó los documentos. Lo normal.",
            "**SORT:** ordenó en memoria. Revisa el orden de los campos del índice según ESR.",
            "**PROJECTION_COVERED:** consulta cubierta; la respuesta salió del índice sin leer documentos (proyecta solo campos indexados y excluye `_id` si no está en el índice).",
            "**Proporción ideal:** `totalKeysExamined` y `totalDocsExamined` cercanos a `nReturned`. Si examinas 100.000 para devolver 10, el índice no es selectivo.",
          ],
        },
        { type: "h2", text: "El costo de indexar" },
        {
          type: "p",
          text: "Cada índice se actualiza en cada inserción y en cada cambio de un campo indexado, y compite por memoria en la caché de WiredTiger. Revisa el uso real con `db.coleccion.aggregate([{ $indexStats: {} }])` y elimina los que no se usan. Antes de borrar un índice en producción, puedes ocultarlo con `hideIndex` para comprobar que nadie lo necesita sin perder el trabajo de reconstruirlo.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "En producción, crea índices en colecciones grandes en horarios de baja carga. Las construcciones de índices modernas no bloquean la colección durante todo el proceso, pero consumen CPU, disco y replicación.",
        },
      ],
      keyTakeaways: [
        "Sin índice adecuado, MongoDB hace COLLSCAN y lee toda la colección.",
        "Ordena los campos de un índice compuesto con la regla ESR: igualdad, orden y rango.",
        "Los índices multikey indexan cada elemento de un array; TTL borra documentos vencidos.",
        "Con explain('executionStats') compara keys y docs examinados con nReturned y busca etapas SORT.",
        "Cada índice tiene costo de escritura y memoria: mide su uso con $indexStats.",
      ],
    },
    {
      slug: "mongodb-aggregation-pipeline",
      title: "El aggregation pipeline a fondo",
      summary:
        "Transforma y analiza datos con $match, $group, $project, $unwind, $lookup, $facet y $setWindowFields, ordenando las etapas para que usen índices.",
      skillId: "mongodb",
      level: "intermedio",
      minutes: 24,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El **aggregation pipeline** es el motor analítico de MongoDB. Es un array de etapas: cada una recibe documentos, los transforma y pasa el resultado a la siguiente, como una tubería de Unix. Con él calculas reportes, unes colecciones, remodelas documentos y hasta escribes resultados en otra colección.",
        },
        { type: "h2", text: "Las etapas esenciales" },
        {
          type: "list",
          items: [
            "`$match`: filtra con la misma sintaxis que `find`. Si va al principio, puede usar índices.",
            "`$project`, `$set` (alias de `$addFields`) y `$unset`: eligen, calculan o quitan campos.",
            "`$group`: agrupa por una clave `_id` y aplica acumuladores como `$sum`, `$avg`, `$min`, `$max`, `$push`, `$addToSet`, `$first` y `$count`.",
            "`$sort`, `$skip` y `$limit`: ordenar y paginar.",
            "`$unwind`: convierte un documento con un array en un documento por elemento.",
            "`$lookup`: une con otra colección, similar a un LEFT OUTER JOIN.",
            "`$facet`, `$bucket`, `$setWindowFields`, `$merge` y `$out`: múltiples resultados en paralelo, histogramas, funciones de ventana y materialización.",
          ],
        },
        {
          type: "code",
          lang: "javascript",
          code: `// Top 5 clientes por facturación pagada en 2026
db.pedidos.aggregate([
  { $match: { estado: "pagado", creadoEn: { $gte: ISODate("2026-01-01"), $lt: ISODate("2027-01-01") } } },
  { $group: { _id: "$cliente.id", total: { $sum: "$total" }, pedidos: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $limit: 5 },
  { $lookup: { from: "clientes", localField: "_id", foreignField: "_id", as: "cliente" } },
  { $unwind: "$cliente" },
  { $project: { _id: 0, nombre: "$cliente.nombre", total: 1, pedidos: 1 } }
])`,
          caption: "Filtrar primero, agrupar después y unir solo con los 5 resultados finales.",
        },
        {
          type: "p",
          text: "Observa el orden: el `$match` inicial reduce el volumen y puede usar un índice en `{ estado: 1, creadoEn: 1 }`; el `$lookup` va al final, cuando solo quedan 5 documentos, en lugar de unir cientos de miles de pedidos. Las referencias a campos se escriben como strings con `$`: `\"$total\"` significa «el valor del campo total del documento actual».",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Solo las etapas iniciales (`$match`, `$sort` y algunas combinaciones con `$limit`) pueden usar índices. Un `$match` después de `$group` filtra resultados en memoria. El optimizador mueve automáticamente algunos `$match` hacia adelante, pero no confíes en ello: escríbelo en el lugar correcto.",
        },
        { type: "h2", text: "Arrays: $unwind y operadores de array" },
        {
          type: "code",
          lang: "javascript",
          code: `// Unidades vendidas por SKU a partir de las líneas de los pedidos
db.pedidos.aggregate([
  { $match: { estado: "pagado" } },
  { $unwind: "$lineas" },
  { $group: { _id: "$lineas.sku", unidades: { $sum: "$lineas.cantidad" } } },
  { $sort: { unidades: -1 } }
])

// Sin $unwind: calcular dentro de cada documento
db.pedidos.aggregate([
  { $set: {
      unidades: { $sum: "$lineas.cantidad" },
      lineasGrandes: { $filter: { input: "$lineas", as: "l", cond: { $gte: ["$$l.cantidad", 5] } } }
  } }
])`,
        },
        {
          type: "p",
          text: "`$unwind` multiplica documentos: un pedido con 50 líneas se convierte en 50 documentos. Cuando solo necesitas calcular algo por documento, operadores como `$filter`, `$map`, `$reduce` y `$sum` sobre arrays son más eficientes. Dentro de ellos, las variables se referencian con doble signo: `\"$$l\"`.",
        },
        { type: "h2", text: "$lookup con pipeline y funciones de ventana" },
        {
          type: "code",
          lang: "javascript",
          code: `// Cada cliente con sus 3 pedidos más recientes
db.clientes.aggregate([
  { $lookup: {
      from: "pedidos",
      localField: "_id",
      foreignField: "cliente.id",
      pipeline: [{ $sort: { creadoEn: -1 } }, { $limit: 3 }, { $project: { numero: 1, total: 1 } }],
      as: "recientes"
  } }
])

// Total acumulado diario con $setWindowFields
db.ventasDiarias.aggregate([
  { $setWindowFields: {
      sortBy: { dia: 1 },
      output: { acumulado: { $sum: "$total", window: { documents: ["unbounded", "current"] } } }
  } }
])`,
        },
        { type: "h2", text: "Límites y buenas prácticas" },
        {
          type: "list",
          items: [
            "Cada etapa tiene un límite de memoria de 100 MB; si lo supera, puede escribir en disco temporal (`allowDiskUse`, habilitado por defecto desde MongoDB 6.0), con el costo de rendimiento que implica.",
            "El resultado de `aggregate` llega en un cursor; un documento individual no puede superar 16 MB, lo que limita `$push` y `$lookup` sin acotar.",
            "Usa `explain` también en pipelines: `db.pedidos.explain(\"executionStats\").aggregate([...])`.",
            "Para reportes pesados y repetitivos, materializa resultados con `$merge` en una colección de resumen y consúltala.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Construye pipelines de forma incremental en mongosh: agrega una etapa, mira la salida con `$limit: 3` y continúa. Depurar un pipeline de diez etapas de una sola vez es mucho más difícil.",
        },
      ],
      keyTakeaways: [
        "Un pipeline es un array de etapas que transforman documentos en secuencia.",
        "Pon $match (y $sort) al principio para usar índices y reducir volumen; $lookup lo más tarde posible.",
        "$group agrupa por _id con acumuladores como $sum, $avg y $push.",
        "$unwind multiplica documentos; prefiere operadores de array cuando calculas por documento.",
        "Cada etapa tiene 100 MB de memoria; materializa reportes pesados con $merge.",
      ],
    },
    {
      slug: "mongodb-validacion-de-esquemas",
      title: "Validación de esquemas con $jsonSchema",
      summary:
        "Impón estructura en MongoDB con $jsonSchema: campos obligatorios, tipos BSON, enums, rangos, niveles y acciones de validación y migraciones seguras.",
      skillId: "mongodb",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Que MongoDB permita documentos con formas distintas no significa que debas aceptarlos. Un campo `precio` que a veces es número y a veces string, o un `estado` con un error de tipeo, rompen reportes e índices. La **validación de esquema** hace que el servidor rechace los documentos inválidos, sin importar qué servicio o script los escribió.",
        },
        { type: "h2", text: "Un validador con $jsonSchema" },
        {
          type: "p",
          text: "MongoDB implementa un subconjunto del estándar JSON Schema con una extensión importante: `bsonType`, que permite exigir tipos BSON como `objectId`, `date`, `decimal` o `long`. El validador se define al crear la colección o después con `collMod`.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `db.createCollection("pedidos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["numero", "clienteId", "estado", "lineas", "total", "creadoEn"],
      additionalProperties: true,
      properties: {
        numero:    { bsonType: "string", pattern: "^PED-[0-9]{4}-[0-9]{6}$" },
        clienteId: { bsonType: "objectId" },
        estado:    { enum: ["pendiente", "pagado", "enviado", "cancelado"] },
        total:     { bsonType: "decimal", minimum: 0 },
        creadoEn:  { bsonType: "date" },
        lineas: {
          bsonType: "array",
          minItems: 1,
          maxItems: 200,
          items: {
            bsonType: "object",
            required: ["sku", "cantidad", "precio"],
            properties: {
              sku:      { bsonType: "string" },
              cantidad: { bsonType: ["int", "long"], minimum: 1 },
              precio:   { bsonType: "decimal", minimum: 0 }
            }
          }
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
})`,
          caption: "maxItems acota el array y protege contra el antipatrón de arrays sin límite.",
        },
        {
          type: "list",
          items: [
            "`required`: lista de campos obligatorios.",
            "`bsonType`: tipo o lista de tipos permitidos. `\"number\"` es un alias que acepta int, long, double y decimal.",
            "`enum`, `minimum`, `maximum`, `minLength`, `pattern`: restricciones de valor.",
            "`minItems`, `maxItems`, `items`, `uniqueItems`: restricciones de arrays.",
            "`additionalProperties: false`: rechaza campos no declarados; si lo usas, recuerda declarar `_id`.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Cuando una inserción falla, MongoDB devuelve el error 121 (`DocumentValidationFailure`) con un detalle de qué regla no se cumplió, lo que facilita mucho la depuración.",
        },
        { type: "h2", text: "Niveles y acciones" },
        {
          type: "list",
          items: [
            "`validationLevel: \"strict\"` (por defecto): valida todas las inserciones y actualizaciones.",
            "`validationLevel: \"moderate\"`: valida inserciones y actualizaciones de documentos que ya eran válidos; los documentos antiguos inválidos se pueden seguir actualizando. Útil durante migraciones.",
            "`validationAction: \"error\"` (por defecto): rechaza la escritura.",
            "`validationAction: \"warn\"`: permite la escritura y registra una advertencia en el log. Útil para medir cuántos documentos incumplen antes de endurecer.",
          ],
        },
        { type: "h2", text: "Evolucionar el esquema sin romper nada" },
        {
          type: "code",
          lang: "javascript",
          code: `// 1. ¿Cuántos documentos existentes incumplen la nueva regla?
db.pedidos.countDocuments({ $nor: [{ $jsonSchema: nuevoEsquema }] })

// 2. Aplica la regla en modo de advertencia y moderado mientras migras
db.runCommand({
  collMod: "pedidos",
  validator: { $jsonSchema: nuevoEsquema },
  validationLevel: "moderate",
  validationAction: "warn"
})

// 3. Corrige los datos en lotes y finalmente endurece
db.runCommand({ collMod: "pedidos", validationLevel: "strict", validationAction: "error" })`,
        },
        {
          type: "p",
          text: "`$jsonSchema` también funciona como operador de consulta, por eso puedes contar los documentos que no cumplen con `$nor`. Un flujo maduro combina tres capas: validación en la aplicación (por ejemplo con Zod, Pydantic o el esquema de Mongoose) para dar buenos mensajes al usuario, validación en el servidor como última línea de defensa y un campo `schemaVersion` para migraciones perezosas.",
        },
        { type: "h2", text: "Inspeccionar y saltarse la validación (con cuidado)" },
        {
          type: "code",
          lang: "javascript",
          code: `// Ver el validador actual de la colección
db.getCollectionInfos({ name: "pedidos" })[0].options.validator

// Probar un documento inválido: falla con DocumentValidationFailure (121)
try {
  db.pedidos.insertOne({ numero: "PED-1", estado: "perdido" })
} catch (e) {
  printjson(e.errInfo.details)   // indica qué regla y qué campo fallaron
}

// Cargas masivas controladas por un administrador
db.pedidos.insertMany(lote, { bypassDocumentValidation: true })`,
        },
        {
          type: "p",
          text: "`bypassDocumentValidation` requiere un privilegio específico que la aplicación no debería tener. Resérvalo para restauraciones o migraciones supervisadas, y vuelve a contar los documentos inválidos al terminar. Incluye también el validador en el control de versiones junto con tus migraciones, para que todos los entornos (desarrollo, pruebas y producción) apliquen exactamente las mismas reglas.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "La validación no reemplaza a los índices únicos: `$jsonSchema` revisa cada documento por separado y no puede garantizar que un email no esté repetido en la colección. Para eso necesitas `createIndex({ email: 1 }, { unique: true })`.",
        },
      ],
      keyTakeaways: [
        "$jsonSchema permite exigir campos, tipos BSON, enums, rangos y estructura de arrays.",
        "validationLevel moderate y validationAction warn facilitan migraciones graduales.",
        "Cuenta documentos inválidos con $nor y $jsonSchema antes de endurecer las reglas.",
        "La unicidad se garantiza con índices únicos, no con validación de esquema.",
      ],
    },
    {
      slug: "mongodb-drivers-y-odms",
      title: "Drivers y ODMs: MongoDB desde tu aplicación",
      summary:
        "Usa el driver oficial de Node.js y Mongoose correctamente: un MongoClient por proceso, pool de conexiones, tipos, timeouts, reintentos y errores comunes.",
      skillId: "mongodb",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La mayoría de problemas de MongoDB en producción no están en el servidor sino en cómo la aplicación lo usa: conexiones creadas por cada petición, consultas sin proyección, timeouts ausentes o ODMs que ocultan lo que realmente se envía. En esta lección verás los patrones correctos con el driver oficial de Node.js y con Mongoose, y las ideas aplican a los drivers de Python, Java, C# o Go.",
        },
        { type: "h2", text: "Un MongoClient por proceso" },
        {
          type: "p",
          text: "`MongoClient` mantiene un **pool de conexiones**, descubre la topología (qué nodo es primario) y gestiona reintentos. Es costoso de crear y está pensado para compartirse: crea uno al arrancar la aplicación y reutilízalo en todas las peticiones. En entornos serverless, declara el cliente fuera del handler para reutilizarlo entre invocaciones.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { MongoClient, ObjectId, type Collection } from "mongodb";

interface Producto {
  _id: ObjectId;
  sku: string;
  titulo: string;
  precio: number;
  stock: number;
}

const client = new MongoClient(process.env.MONGODB_URI!, {
  maxPoolSize: 50,
  serverSelectionTimeoutMS: 5000,
  appName: "api-tienda",
});
await client.connect();

const productos: Collection<Producto> = client.db("tienda").collection<Producto>("productos");

export async function buscarDisponibles(categoria: string, limite = 20) {
  return productos
    .find({ categoria, stock: { $gt: 0 } }, { projection: { _id: 0, sku: 1, titulo: 1, precio: 1 }, maxTimeMS: 2000 })
    .sort({ precio: 1 })
    .limit(limite)
    .toArray();
}

process.on("SIGTERM", async () => {
  await client.close();
  process.exit(0);
});`,
        },
        {
          type: "list",
          items: [
            "**Timeouts:** `serverSelectionTimeoutMS` evita esperar 30 segundos si el clúster no responde; `maxTimeMS` (o `timeoutMS` en drivers recientes) corta consultas que se descontrolan.",
            "**Reintentos:** las escrituras y lecturas reintentables (`retryWrites` y `retryReads`) están activadas por defecto y cubren un failover breve del primario.",
            "**Proyección:** pide solo los campos que necesitas; reduce red, memoria y deserialización.",
            "**ObjectId:** los ids que llegan por HTTP son strings; conviértelos con `new ObjectId(id)` y valida con `ObjectId.isValid` antes.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Crear un `MongoClient` nuevo en cada petición agota las conexiones del servidor, añade latencia de handshake TLS y autenticación, y es una de las causas más frecuentes de caídas en APIs Node.js.",
        },
        { type: "h2", text: "Mongoose: el ODM más usado en Node.js" },
        {
          type: "p",
          text: "Mongoose agrega esquemas, validación, valores por defecto, middleware (hooks) y `populate` para resolver referencias. Es productivo, pero añade una capa de abstracción: conviene saber qué consulta genera cada método.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import mongoose, { Schema, model } from "mongoose";

mongoose.set("sanitizeFilter", true);   // neutraliza operadores $ inyectados en filtros
mongoose.set("strictQuery", true);       // ignora campos de filtro no declarados en el esquema

const pedidoSchema = new Schema(
  {
    numero: { type: String, required: true, unique: true },
    clienteId: { type: Schema.Types.ObjectId, ref: "Cliente", required: true, index: true },
    estado: { type: String, enum: ["pendiente", "pagado", "enviado"], default: "pendiente" },
    total: { type: Schema.Types.Decimal128, required: true },
  },
  { timestamps: true },
);
pedidoSchema.index({ clienteId: 1, createdAt: -1 });

export const Pedido = model("Pedido", pedidoSchema);

// lean() devuelve objetos planos: mucho más rápido para lecturas que no modifican
const recientes = await Pedido.find({ clienteId }).sort({ createdAt: -1 }).limit(10).lean();`,
        },
        {
          type: "list",
          items: [
            "Usa `.lean()` en lecturas de solo consulta: evita crear documentos de Mongoose con getters, setters y seguimiento de cambios.",
            "`populate` hace consultas adicionales; en listados grandes puede convertirse en el problema N+1. Considera la referencia extendida o un `$lookup`.",
            "Los índices declarados en el esquema se crean con `autoIndex`; en producción desactívalo y gestiona los índices con migraciones.",
            "`updateOne` y `findOneAndUpdate` no ejecutan los validadores del esquema salvo que pases `runValidators: true`.",
          ],
        },
        { type: "h2", text: "Otros ecosistemas" },
        {
          type: "p",
          text: "En Python, PyMongo incluye una API asíncrona nativa (`AsyncMongoClient`) que reemplaza a Motor, y librerías como Beanie combinan MongoDB con modelos Pydantic. En .NET, el driver oficial soporta LINQ y existe un proveedor de Entity Framework Core para MongoDB. En Java, Spring Data MongoDB es lo habitual. En todos los casos aplican las mismas reglas: un cliente compartido, timeouts, proyecciones y entender la consulta real.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Activa el registro de comandos del driver (o el profiler de MongoDB en desarrollo) al menos una vez para ver qué consultas emite tu ODM. Muchas sorpresas de rendimiento se descubren así en cinco minutos.",
        },
      ],
      keyTakeaways: [
        "Crea un único MongoClient por proceso y reutilízalo: gestiona el pool y la topología.",
        "Configura timeouts de selección de servidor y de consulta; los reintentos vienen activados.",
        "Usa proyecciones y valida ObjectId antes de convertir los strings recibidos.",
        "En Mongoose usa lean(), sanitizeFilter y runValidators, y vigila populate en listados.",
      ],
    },

    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "mongodb-transacciones-y-consistencia",
      title: "Transacciones, read concern y write concern",
      summary:
        "Atomicidad por documento, transacciones multidocumento con withTransaction, write concern majority, read concern y read preference en MongoDB.",
      skillId: "mongodb",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "MongoDB te da garantías de consistencia configurables en lugar de un único modelo fijo. Entender qué significa realmente que una escritura «se confirmó» y qué puede ver una lectura te permite elegir, operación por operación, entre latencia y durabilidad sin llevarte sorpresas durante un failover.",
        },
        { type: "h2", text: "Atomicidad de un documento" },
        {
          type: "p",
          text: "Toda escritura sobre **un solo documento** es atómica, incluso si modifica muchos campos, subdocumentos y arrays. Por eso un buen diseño de esquema reduce la necesidad de transacciones: si el pedido y sus líneas viven en el mismo documento, crearlo o modificarlo ya es atómico. Combinar la condición en el filtro y el cambio en la actualización (`{ stock: { $gte: 2 } }` con `$inc: { stock: -2 }`) da operaciones seguras sin bloqueos explícitos.",
        },
        { type: "h2", text: "Transacciones multidocumento" },
        {
          type: "p",
          text: "Cuando necesitas modificar varios documentos o colecciones de forma atómica, como mover saldo entre dos cuentas, usa una transacción. Están disponibles en replica sets y clústeres con sharding, ofrecen aislamiento snapshot y tienen un límite de tiempo por defecto de 60 segundos (`transactionLifetimeLimitSeconds`).",
        },
        {
          type: "code",
          lang: "typescript",
          code: `const session = client.startSession();
try {
  await session.withTransaction(
    async () => {
      const cuentas = client.db("banco").collection("cuentas");
      const r = await cuentas.updateOne(
        { _id: origenId, saldo: { $gte: monto } },
        { $inc: { saldo: -monto } },
        { session },
      );
      if (r.modifiedCount !== 1) throw new Error("Saldo insuficiente");
      await cuentas.updateOne({ _id: destinoId }, { $inc: { saldo: monto } }, { session });
      await client.db("banco").collection("movimientos").insertOne(
        { origenId, destinoId, monto, fecha: new Date() },
        { session },
      );
    },
    { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } },
  );
} finally {
  await session.endSession();
}`,
          caption: "withTransaction reintenta automáticamente ante errores transitorios.",
        },
        {
          type: "list",
          items: [
            "**Pasa la `session` a cada operación.** Una operación sin `session` se ejecuta fuera de la transacción, un bug silencioso muy común.",
            "**`withTransaction`** reintenta la función completa ante `TransientTransactionError` y reintenta el commit ante `UnknownTransactionCommitResult`. Por eso la función debe ser idempotente y no tener efectos externos, como enviar emails.",
            "**Conflictos de escritura:** si otra transacción modificó el mismo documento, una de las dos aborta con un error transitorio y se reintenta.",
            "**Mantenlas cortas:** las transacciones largas retienen datos en la caché de WiredTiger y aumentan la presión sobre el servidor.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si tu diseño necesita transacciones en casi todas las operaciones, probablemente estás modelando en MongoDB como en una base relacional normalizada. Revisa si embeber eliminaría la necesidad.",
        },
        { type: "h2", text: "Write concern: ¿cuándo se considera escrito?" },
        {
          type: "list",
          items: [
            "`w: 1`: confirma cuando el primario aplicó la escritura. Si el primario cae antes de replicar, la escritura puede revertirse (rollback).",
            "`w: \"majority\"`: confirma cuando la mayoría de miembros con voto la tienen. Sobrevive a un failover. Es el valor por defecto desde MongoDB 5.0 en la mayoría de topologías.",
            "`j: true`: espera a que la escritura esté en el journal en disco.",
            "`wtimeout`: tiempo máximo de espera; un timeout no deshace la escritura, solo indica que no se confirmó a tiempo.",
          ],
        },
        { type: "h2", text: "Read concern y read preference" },
        {
          type: "p",
          text: "El **read concern** define qué datos puede ver una lectura: `local` devuelve lo más reciente del nodo aunque podría revertirse; `majority` solo devuelve datos confirmados por la mayoría; `snapshot` da una vista consistente en un punto en el tiempo, y `linearizable` garantiza leer la última escritura confirmada, a un costo alto. La **read preference** define a qué nodo se envía: `primary` (por defecto), `primaryPreferred`, `secondary`, `secondaryPreferred` o `nearest`.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// Reportes que toleran segundos de retraso: descargar en secundarias
const reportes = client.db("tienda").collection("pedidos", {
  readPreference: "secondaryPreferred",
  readConcern: { level: "majority" },
});

// Leer tus propias escrituras de forma consistente aunque leas de secundarias
const s = client.startSession({ causalConsistency: true });
await pedidos.insertOne(nuevo, { session: s, writeConcern: { w: "majority" } });
await reportes.findOne({ _id: nuevo._id }, { session: s });   // verá el documento`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Leer de secundarias no es una estrategia de escalado gratuita: los datos pueden ir atrasados y, si una secundaria cae, su carga pasa a las demás. Úsalo para analítica y reportes, y escala las lecturas de la aplicación con índices, caché o sharding.",
        },
      ],
      keyTakeaways: [
        "Las escrituras sobre un solo documento son atómicas; un buen modelo reduce la necesidad de transacciones.",
        "Usa withTransaction, pasa la session a cada operación y haz la función idempotente.",
        "w: 'majority' garantiza que la escritura sobrevive a un failover; es el valor por defecto moderno.",
        "Read concern define qué datos ves; read preference a qué nodo lees.",
        "Las sesiones causalmente consistentes permiten leer tus propias escrituras desde secundarias.",
      ],
    },
    {
      slug: "mongodb-replica-sets-y-sharding",
      title: "Replica sets y sharding: alta disponibilidad y escala horizontal",
      summary:
        "Cómo funcionan los replica sets, elecciones y oplog, y cómo escalar con sharding eligiendo una buena clave de shard en MongoDB 8.",
      skillId: "mongodb",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "En producción MongoDB nunca debería correr como un único servidor. Los **replica sets** te dan alta disponibilidad y durabilidad; el **sharding** reparte los datos entre varios replica sets cuando un solo servidor ya no alcanza. Son dos problemas distintos y conviene no confundirlos.",
        },
        { type: "h2", text: "Replica sets" },
        {
          type: "p",
          text: "Un replica set es un grupo de procesos `mongod` con los mismos datos. Uno es el **primario** y recibe todas las escrituras; los **secundarios** replican aplicando el **oplog**, una colección limitada que registra cada operación de forma idempotente. Si el primario deja de responder durante el tiempo de elección (unos 10 segundos por defecto), los miembros eligen uno nuevo con un protocolo inspirado en Raft. Los drivers detectan el cambio y redirigen las operaciones.",
        },
        {
          type: "list",
          items: [
            "**Número impar de miembros con voto**, normalmente 3 o 5, para que siempre pueda formarse una mayoría. Un replica set admite hasta 50 miembros, de los cuales como máximo 7 votan.",
            "**Árbitros:** votan pero no guardan datos. Desaconsejados: con un árbitro, `w: \"majority\"` puede quedarse sin poder confirmar si cae un nodo de datos.",
            "**Prioridad:** controla qué miembros prefieres como primario; `priority: 0` impide que uno lo sea.",
            "**Ocultos y retrasados:** miembros invisibles para la aplicación, útiles para respaldos o como red de seguridad ante errores humanos (un retraso de una hora).",
            "**Ventana del oplog:** si un secundario se atrasa más de lo que cubre el oplog, necesita una resincronización completa. Dimensiona el oplog para varias horas de escrituras.",
          ],
        },
        {
          type: "code",
          lang: "javascript",
          code: `rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo-a.interno:27017", priority: 2 },
    { _id: 1, host: "mongo-b.interno:27017", priority: 1 },
    { _id: 2, host: "mongo-c.otra-zona:27017", priority: 1 }
  ]
})

rs.status()                       // estado y retraso de cada miembro
rs.printSecondaryReplicationInfo() // cuánto va atrasado cada secundario`,
          caption: "Tres nodos de datos en al menos dos zonas de disponibilidad: la configuración mínima recomendada.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Las conexiones deben usar la lista de miembros o un registro SRV (`mongodb+srv://`) y el nombre del replica set, nunca la IP de un nodo concreto. Así el driver encuentra al nuevo primario tras un failover.",
        },
        { type: "h2", text: "Sharding" },
        {
          type: "p",
          text: "El sharding divide una colección entre varios **shards**, cada uno un replica set. Los routers **mongos** reciben las consultas de la aplicación y las dirigen al shard correcto consultando los metadatos de los **config servers** (otro replica set). Desde MongoDB 8.0 un config server puede además almacenar datos de aplicación (config shard), lo que reduce el costo de clústeres pequeños.",
        },
        {
          type: "p",
          text: "Los datos se reparten por rangos de la **clave de shard** llamados chunks. El **balancer** mueve rangos entre shards para mantener la distribución equilibrada por tamaño de datos. Una consulta que incluye la clave de shard es **dirigida** (va a un solo shard); una que no la incluye es **scatter-gather** (va a todos y espera a todos).",
        },
        { type: "h2", text: "Elegir la clave de shard" },
        {
          type: "list",
          items: [
            "**Cardinalidad alta:** muchos valores distintos. Una clave como `pais` con 20 valores limita el clúster a 20 chunks indivisibles.",
            "**Frecuencia baja:** ningún valor debe concentrar la mayoría de documentos, o se forman chunks jumbo.",
            "**No monótona:** una clave creciente como un ObjectId o una fecha envía todas las inserciones al último shard (hot shard). Usa sharding por hash o una clave compuesta.",
            "**Alineada con las consultas:** las consultas frecuentes deben incluir la clave para ser dirigidas.",
          ],
        },
        {
          type: "code",
          lang: "javascript",
          code: `sh.enableSharding("tienda")

// Multiinquilino: consultas siempre por inquilino, orden temporal dentro de cada uno
sh.shardCollection("tienda.pedidos", { inquilinoId: 1, _id: 1 })

// Eventos con id creciente: hash para repartir inserciones
sh.shardCollection("tienda.eventos", { _id: "hashed" })

// ¿Te equivocaste de clave? Desde 5.0 se puede cambiar en línea
db.adminCommand({ reshardCollection: "tienda.pedidos", key: { inquilinoId: 1, creadoEn: 1 } })`,
        },
        {
          type: "p",
          text: "El sharding por **hash** reparte de forma uniforme pero convierte las consultas por rango en scatter-gather. El sharding por **rango** mantiene juntos los valores cercanos, ideal para consultas por rango, pero exige una clave bien distribuida. Las **zonas** permiten fijar rangos a shards concretos, por ejemplo para que los datos de clientes europeos vivan en servidores de la UE.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No hagas sharding por anticipado «por si acaso». Agrega complejidad operativa y de consultas. Primero optimiza índices, esquema y hardware; considera sharding cuando el conjunto de trabajo ya no cabe en la memoria de un servidor o el volumen de escrituras supera lo que un primario puede absorber.",
        },
      ],
      keyTakeaways: [
        "Un replica set tiene un primario y secundarios que replican el oplog; las elecciones son automáticas.",
        "Usa al menos tres nodos de datos con voto, en zonas distintas, y evita los árbitros.",
        "El sharding reparte una colección entre shards mediante mongos y config servers.",
        "La clave de shard debe tener cardinalidad alta, frecuencia baja, no ser monótona y estar en las consultas.",
        "Consultas sin la clave de shard se ejecutan en todos los shards (scatter-gather).",
      ],
    },

    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "mongodb-seguridad-autenticacion-roles-e-inyeccion",
      title: "Seguridad en MongoDB: autenticación, roles, cifrado e inyección NoSQL",
      summary:
        "Protege MongoDB con autenticación, roles de mínimo privilegio, TLS, cifrado en reposo y Queryable Encryption, y evita la inyección NoSQL en tu API.",
      skillId: "mongodb",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Durante años se publicaron miles de bases MongoDB expuestas en internet sin contraseña, y muchas fueron borradas y «secuestradas» por bots. Hoy los valores por defecto son mucho más seguros, pero la seguridad sigue dependiendo de tu configuración y, sobre todo, de cómo tu aplicación construye las consultas.",
        },
        { type: "h2", text: "Red y autenticación" },
        {
          type: "list",
          items: [
            "**`bindIp`:** desde la versión 3.6, `mongod` solo escucha en localhost por defecto. Abre únicamente las interfaces privadas necesarias y protege el puerto 27017 con firewall o grupos de seguridad.",
            "**Autenticación:** activa `security.authorization: enabled`. El mecanismo por defecto es SCRAM-SHA-256; también hay certificados x.509 y, en Enterprise y Atlas, LDAP, Kerberos y OIDC.",
            "**TLS:** cifra todo el tráfico con `net.tls.mode: requireTLS`. En Atlas es obligatorio.",
            "**Autenticación interna:** los miembros de un replica set se autentican entre sí con keyfile o x.509.",
          ],
        },
        {
          type: "code",
          lang: "yaml",
          code: `# /etc/mongod.conf (extracto)
net:
  port: 27017
  bindIp: 127.0.0.1,10.0.1.15
  tls:
    mode: requireTLS
    certificateKeyFile: /etc/ssl/mongo/servidor.pem
    CAFile: /etc/ssl/mongo/ca.pem
security:
  authorization: enabled
  keyFile: /etc/mongo/keyfile
replication:
  replSetName: rs0`,
        },
        { type: "h2", text: "Roles y mínimo privilegio" },
        {
          type: "p",
          text: "MongoDB usa control de acceso basado en roles. Los roles integrados más usados son `read` y `readWrite` (por base), `dbAdmin`, `userAdmin`, `clusterMonitor` para herramientas de monitoreo y `root`, que lo puede todo. Puedes crear roles propios con privilegios sobre colecciones concretas y acciones concretas.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `use admin
db.createRole({
  role: "apiPedidos",
  privileges: [
    { resource: { db: "tienda", collection: "pedidos" },   actions: ["find", "insert", "update"] },
    { resource: { db: "tienda", collection: "productos" }, actions: ["find"] }
  ],
  roles: []
})

db.createUser({
  user: "api_tienda",
  pwd: passwordPrompt(),            // nunca escribas la contraseña en el script
  roles: [{ role: "apiPedidos", db: "admin" }]
})`,
          caption: "La API puede leer productos y gestionar pedidos, pero no borrar ni tocar otras colecciones.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca conectes la aplicación con un usuario `root` o `dbOwner`. Si la API es comprometida, el atacante hereda exactamente los permisos de ese usuario.",
        },
        { type: "h2", text: "Inyección NoSQL" },
        {
          type: "p",
          text: "Aunque no haya SQL, la inyección existe. El caso clásico es pasar el cuerpo de una petición directamente al filtro. Si el cliente envía un objeto en lugar de un string, puede inyectar operadores de consulta:",
        },
        {
          type: "code",
          lang: "javascript",
          code: `// ✘ Vulnerable: si el body es { "email": "admin@ejemplo.com", "password": { "$ne": null } }
//   la condición sobre password siempre se cumple
const usuario = await usuarios.findOne({ email: req.body.email, password: req.body.password });

// ✔ Valida tipos y forma antes de consultar (aquí con Zod)
const Login = z.object({ email: z.string().email(), password: z.string().min(8).max(128) });
const { email, password } = Login.parse(req.body);
const u = await usuarios.findOne({ email }, { projection: { hash: 1 } });
const ok = u !== null && (await argon2.verify(u.hash, password));`,
        },
        {
          type: "list",
          items: [
            "Valida el tipo de cada valor que llega al filtro: si esperas un string, rechaza objetos y arrays.",
            "Construye los filtros tú mismo campo por campo; nunca uses el body completo como filtro o como documento de actualización.",
            "En Mongoose activa `sanitizeFilter`; con Express existen middlewares que eliminan claves que empiezan con `$` o contienen puntos.",
            "No uses `$where`, `$function` ni `$accumulator` con datos del usuario: ejecutan JavaScript en el servidor.",
            "Las contraseñas se guardan con hash (Argon2id o bcrypt), nunca en texto plano, y se comparan en la aplicación.",
          ],
        },
        { type: "h2", text: "Cifrado y auditoría" },
        {
          type: "p",
          text: "El **cifrado en reposo** de WiredTiger (Enterprise y Atlas) protege los archivos de datos. Para campos sensibles, el **cifrado a nivel de campo en el cliente** (CSFLE) y **Queryable Encryption** cifran en el driver, de modo que el servidor y sus administradores solo ven texto cifrado. Queryable Encryption permite consultas por igualdad y, desde MongoDB 8.0, por rango sobre datos cifrados. Completa la protección con auditoría de accesos y cambios de permisos, y con respaldos cifrados.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Guarda la cadena de conexión en un gestor de secretos, rota las credenciales periódicamente y, en la nube, restringe el acceso por red privada (peering o private endpoints) en lugar de listas de IP públicas.",
        },
      ],
      keyTakeaways: [
        "Activa autenticación y TLS, y limita bindIp y el firewall a redes privadas.",
        "Crea roles propios de mínimo privilegio; la aplicación nunca debe usar root.",
        "La inyección NoSQL ocurre al pasar objetos del usuario al filtro: valida tipos y construye filtros explícitos.",
        "Evita $where y $function con datos externos; guarda contraseñas con hash.",
        "CSFLE y Queryable Encryption cifran en el cliente; desde 8.0 se admiten consultas por rango cifradas.",
      ],
    },
    {
      slug: "mongodb-rendimiento-y-operacion",
      title: "Rendimiento, monitoreo y operación de MongoDB",
      summary:
        "Conjunto de trabajo y caché de WiredTiger, profiler y consultas lentas, paginación eficiente, respaldos y una lista de verificación para producción.",
      skillId: "mongodb",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "El rendimiento de MongoDB en producción depende de tres cosas, en este orden: un modelo de datos adecuado a las consultas, índices que las sirvan y suficiente memoria para el **conjunto de trabajo**. Esta lección te da el método para diagnosticar y las prácticas operativas que evitan los incidentes más comunes.",
        },
        { type: "h2", text: "WiredTiger y el conjunto de trabajo" },
        {
          type: "p",
          text: "WiredTiger, el motor de almacenamiento, mantiene una caché interna que por defecto ocupa el mayor valor entre el 50 % de (RAM menos 1 GB) y 256 MB; el resto de la memoria lo usa el sistema operativo como caché de archivos comprimidos. El **conjunto de trabajo** son los datos e índices que tu aplicación toca con frecuencia. Si cabe en la caché, las lecturas son rápidas; si no, cada consulta va a disco y la latencia se dispara.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `// Tamaño de datos e índices de una colección
db.pedidos.stats({ scale: 1024 * 1024 })   // size, storageSize, totalIndexSize en MB

// Presión de caché
const c = db.serverStatus().wiredTiger.cache
c["bytes currently in the cache"] / c["maximum bytes configured"]   // ocupación
c["pages read into cache"]                                           // si crece rápido: lecturas de disco`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Los índices deben caber holgadamente en memoria. Si `totalIndexSize` de tus colecciones calientes supera la caché, revisa índices redundantes o sin uso antes de comprar más RAM.",
        },
        { type: "h2", text: "Encontrar consultas lentas" },
        {
          type: "code",
          lang: "javascript",
          code: `// Registra en system.profile las operaciones de más de 100 ms
db.setProfilingLevel(1, { slowms: 100 })

db.system.profile.find({ millis: { $gt: 100 } })
  .sort({ ts: -1 })
  .limit(5)
  .projection({ ns: 1, op: 1, millis: 1, planSummary: 1, keysExamined: 1, docsExamined: 1, nreturned: 1 })

// Operaciones en curso que llevan más de 5 segundos
db.currentOp({ active: true, secs_running: { $gt: 5 } })
// db.killOp(opid) solo cuando entiendas qué hace esa operación`,
        },
        {
          type: "p",
          text: "Busca `planSummary: \"COLLSCAN\"`, `docsExamined` muy superior a `nreturned` y etapas `SORT` en memoria. Las mismas operaciones aparecen en el log de `mongod` como entradas de «Slow query». En Atlas, el **Performance Advisor** analiza ese log y sugiere índices, y el **Query Profiler** muestra las operaciones lentas gráficamente.",
        },
        { type: "h2", text: "Patrones que escalan" },
        {
          type: "list",
          items: [
            "**Paginación por rango en lugar de `skip`:** `skip(100000)` recorre y descarta 100.000 entradas. Usa `find({ _id: { $gt: ultimoId } }).sort({ _id: 1 }).limit(20)`.",
            "**Proyecciones siempre:** traer documentos de 200 KB para mostrar un título desperdicia red y caché.",
            "**Escrituras en lote:** `insertMany` y `bulkWrite` con `ordered: false` en cargas masivas.",
            "**Contadores y agregados precalculados** (patrón calculado) para métricas que se leen mucho.",
            "**Documentos de tamaño estable:** evita arrays que crecen sin límite y campos que cambian de tipo.",
            "**Expiración automática:** índices TTL o colecciones time series para datos temporales como sesiones y logs.",
          ],
        },
        { type: "h2", text: "Respaldos y recuperación" },
        {
          type: "p",
          text: "`mongodump` y `mongorestore` sirven para bases pequeñas y migraciones, pero en clústeres grandes son lentos y no capturan un punto consistente entre shards. Para producción usa snapshots del sistema de archivos coordinados, las copias continuas con restauración a un punto en el tiempo de Atlas o herramientas de Ops Manager. Como en cualquier base de datos, un respaldo que nunca restauraste no cuenta.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Volcado consistente de un replica set incluyendo el oplog del periodo del volcado
mongodump --uri="mongodb+srv://respaldos@cluster0.ejemplo.mongodb.net" --oplog --gzip --out=/respaldos/2026-12-15

# Restauración de prueba en otro entorno, reaplicando el oplog
mongorestore --uri="mongodb://localhost:27017" --oplogReplay --gzip /respaldos/2026-12-15`,
        },
        { type: "h2", text: "Lista de verificación para producción" },
        {
          type: "list",
          ordered: true,
          items: [
            "Replica set de al menos tres nodos de datos en zonas distintas, con `w: \"majority\"`.",
            "Autenticación, TLS, roles de mínimo privilegio y red privada.",
            "Validación de esquema en colecciones críticas e índices únicos donde haya invariantes.",
            "Índices revisados con `explain` y `$indexStats`; sin COLLSCAN en consultas frecuentes.",
            "Monitoreo de latencia, conexiones, retraso de replicación, ventana del oplog, caché y disco, con alertas.",
            "Respaldos automatizados con restauraciones de prueba periódicas.",
            "Actualizaciones de versión planificadas: lee las notas de compatibilidad y ajusta `featureCompatibilityVersion` solo después de validar.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de escalar el hardware, revisa las diez consultas que más tiempo consumen. En la mayoría de los casos un índice compuesto bien ordenado o una proyección resuelven más que duplicar la RAM.",
        },
      ],
      keyTakeaways: [
        "El conjunto de trabajo y los índices calientes deben caber en la caché de WiredTiger.",
        "Usa el profiler, el log de consultas lentas y currentOp para encontrar operaciones problemáticas.",
        "Pagina por rango en lugar de skip y usa siempre proyecciones.",
        "En producción, prefiere snapshots o restauración a un punto en el tiempo sobre mongodump.",
        "Monitorea replicación, caché, conexiones y disco, y prueba tus restauraciones.",
      ],
    },
  ],
};

export default track;
