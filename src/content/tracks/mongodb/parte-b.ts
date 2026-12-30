import type { Lesson } from "../../types";

/** MongoDB (formato guiado): lecciones 9–16. Ver docs/curriculum/mongodb.md */
const lessons: Lesson[] = [
  {
    slug: "mongodb-embeber-o-referenciar",
    title: "Embeber o referenciar",
    summary: "Cuándo guardar datos relacionados dentro del documento y cuándo en otra colección, según cardinalidad y uso, y por qué evitar arrays sin límite.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 9,
    module: "Diseñar el modelo",
    objective: "decidir, relación por relación, si embeber o referenciar, y detectar el antipatrón del array que crece sin límite.",
    blocks: [
      {
        type: "p",
        text: "Estás armando un blog. Cada post tiene autor, etiquetas y comentarios. Primera idea: meter los comentarios dentro del post, total se muestran juntos. Funciona perfecto hasta que un post se vuelve viral, recibe 80.000 comentarios y cada lectura del post tarda segundos. ¿Dónde estuvo el error?",
      },
      {
        type: "p",
        text: "En MongoDB la decisión de diseño más importante es esta: para cada relación entre datos, ¿la guardas **dentro** del documento o en **otra colección** con una referencia? La respuesta depende de cuántos elementos hay y de cómo los usa tu app.",
      },
      {
        type: "term",
        term: "Embeber",
        definition: "guardar los datos relacionados dentro del documento principal, como subdocumento o array. Por ejemplo, las direcciones dentro del cliente.",
      },
      {
        type: "term",
        term: "Referenciar",
        definition: "guardar en un documento el `_id` de otro documento de otra colección, como `postId` en cada comentario, y buscarlo aparte cuando lo necesitas.",
      },
      { type: "h2", text: "La regla de oro y su límite" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una mochila. Lo que usas siempre juntos (cuaderno, cartuchera) va adentro: lo sacas todo de una vez. Pero no metes en la mochila toda la biblioteca del colegio: pesaría tanto que no podrías cargarla. Para eso anotas «el libro está en el estante 4» y vas a buscarlo cuando lo necesitas.",
      },
      {
        type: "p",
        text: "La regla de oro es: **lo que se lee junto se guarda junto**. Embeber te da lecturas de una sola operación y cambios atómicos del conjunto. El límite: el documento no puede crecer sin fin. Hay un tope de 16 MB por documento, y mucho antes de llegar ahí cada lectura y cada escritura se vuelven más pesadas.",
      },
      {
        type: "compare",
        caption: "Cómo decidir según la relación",
        columns: ["Situación", "Decisión habitual"],
        rows: [
          { label: "Uno a uno", values: ["El perfil de un usuario", "Embeber"] },
          { label: "Uno a pocos", values: ["Direcciones de un cliente, líneas de un pedido", "Embeber"] },
          { label: "Uno a muchos sin límite", values: ["Comentarios de un post, lecturas de un sensor", "Referenciar: el hijo apunta al padre"] },
          { label: "Muchos a muchos", values: ["Alumnos y cursos", "Referenciar (arrays de ids acotados o colección intermedia)"] },
        ],
      },
      {
        type: "check",
        question: "Un cliente tiene como mucho 3 o 4 direcciones de envío, que siempre se muestran en su perfil. ¿Qué haces?",
        options: [
          "Una colección `direcciones` con un `clienteId` en cada una.",
          "Embeber un array `direcciones` dentro del cliente.",
          "Guardar cada dirección como un campo de texto con todos los datos juntos.",
        ],
        answer: 1,
        explanation: "Son pocas, se leen siempre con el cliente y no crecen sin límite: es el caso típico para embeber. Una colección aparte agrega una consulta extra sin ganar nada.",
      },
      { type: "h2", text: "El antipatrón: el array sin límite" },
      {
        type: "code",
        lang: "javascript",
        code: `// ✘ Crece con cada comentario: el post se vuelve enorme
{ _id: 1, titulo: "Mi post", comentarios: [/* 80.000 elementos */] }

// ✔ El hijo apunta al padre
// colección posts
{ _id: ObjectId("..."), titulo: "Mi post", autorId: 7 }
// colección comentarios (con índice en { postId: 1, creadoEn: -1 })
{ _id: ObjectId("..."), postId: ObjectId("..."), texto: "¡Gracias!", creadoEn: new Date() }`,
      },
      {
        type: "p",
        text: "Con los comentarios en su propia colección, leer el post sigue siendo liviano y traes los comentarios por páginas: «los 20 más recientes de este post». Cada comentario se crea con un `insertOne` pequeño, sin reescribir un documento gigante.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Pregunta de control para cada array: «¿cuál es el máximo de elementos que puede tener?». Si la respuesta es «depende» o «no sé», es una señal para referenciar. Si un array puede pasar de unos cientos de elementos, rediséñalo.",
      },
      { type: "h2", text: "Otras preguntas que deciden" },
      {
        type: "list",
        items: [
          "**¿Se consulta el hijo por sí solo?** Si buscas comentarios por autor en toda la base, una colección propia es más simple.",
          "**¿El dato cambia seguido y estaría copiado en muchos lados?** Referencia, o copia solo los campos estables.",
          "**¿Hace falta cambiar padre e hijos juntos, sin estados intermedios?** Embeber da esa atomicidad gratis.",
        ],
      },
      {
        type: "p",
        text: "Cuando referencias, unes los datos con una segunda consulta o con la etapa `$lookup` del aggregation pipeline, que verás más adelante. Si te encuentras uniendo en casi todas las pantallas, quizás conviene embeber o copiar algunos campos.",
      },
      {
        type: "try",
        prompt: "Una app de cursos tiene cursos, lecciones (entre 5 y 40 por curso) e inscripciones de alumnos (pueden ser cientos de miles por curso). Decide qué embeberías y qué referenciarías.",
        answer: "Las lecciones pueden ir embebidas en el curso (o como array de resúmenes) porque son pocas y se muestran juntas. Las inscripciones van en su propia colección, con `cursoId` y `alumnoId`, porque crecen sin límite y se consultan por alumno o por curso.",
      },
      {
        type: "check",
        question: "Una app de IoT recibe una lectura de temperatura por minuto de cada sensor. ¿Qué diseño evita problemas?",
        options: [
          "Un documento por sensor con un array `lecturas` donde se agrega cada medición.",
          "Lecturas en otra colección (o agrupadas por hora), cada una con el id del sensor.",
          "Un único documento con todas las lecturas de todos los sensores, para consultarlas de una sola vez.",
        ],
        answer: 1,
        explanation: "Una lectura por minuto son más de 500.000 al año por sensor: un array así crece sin límite. Guardarlas aparte, o en grupos por hora como verás en la próxima lección, mantiene los documentos de tamaño estable.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Embeber o referenciar no son las únicas opciones. Hay soluciones intermedias que se repiten en muchos sistemas: copiar algunos campos a propósito, guardar solo los últimos elementos o agrupar mediciones. Son los patrones de modelado de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Lo que se lee junto se guarda junto, siempre que no crezca sin límite.",
      "Embebe relaciones uno a uno y uno a pocos; referencia uno a muchos grandes y muchos a muchos.",
      "El array sin límite es el antipatrón más caro: si no sabes su máximo, referencia.",
      "Al referenciar, el hijo suele apuntar al padre y se lee por páginas con un índice.",
    ],
  },
  {
    slug: "mongodb-patrones-de-modelado",
    title: "Patrones de modelado que se repiten",
    summary: "Referencia extendida, subconjunto, valor calculado, bucket y colecciones time series, atributos y versión de esquema: problemas reales y su solución.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 9,
    module: "Diseñar el modelo",
    objective: "aplicar los patrones de referencia extendida, subconjunto, valor calculado, bucket, atributos y versión de esquema a problemas concretos.",
    blocks: [
      {
        type: "p",
        text: "La lista de pedidos muestra el nombre del cliente, pero el nombre está en otra colección: cada página hace 50 búsquedas extra. La ficha del producto muestra el promedio de estrellas, y para calcularlo lee 10.000 reseñas en cada visita. Son problemas que casi todo sistema tiene, y ya tienen soluciones con nombre.",
      },
      {
        type: "term",
        term: "Patrón de modelado",
        definition: "una forma probada de organizar documentos para resolver un problema que se repite, como evitar uniones o cálculos costosos en cada lectura.",
      },
      { type: "h2", text: "Copiar a propósito: referencia extendida y subconjunto" },
      {
        type: "p",
        text: "**Referencia extendida:** además del id del cliente, copias en el pedido los pocos campos que siempre muestras, como el nombre. **Subconjunto:** guardas en el producto solo las 5 reseñas más recientes, y todas las demás en su colección.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Referencia extendida: el pedido trae lo que la lista necesita
{ numero: "PED-1", cliente: { id: 42, nombre: "Lucía Pérez" }, total: 102.9 }

// Subconjunto: las 5 reseñas recientes viven en el producto
db.productos.updateOne({ sku: "LIB-001" }, {
  $push: { ultimasResenas: { $each: [resena], $position: 0, $slice: 5 } }
})`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Duplicar datos es válido si lo haces a propósito. Copia campos que casi no cambian, define cuál es la fuente de verdad y cómo se actualizan las copias: en la misma operación, con un proceso periódico o escuchando cambios con change streams.",
      },
      {
        type: "check",
        question: "¿Qué campo del cliente es mejor candidato para copiar en cada pedido?",
        options: [
          "El saldo de puntos del cliente, que cambia con cada compra.",
          "El nombre del cliente, que se muestra en la lista y casi nunca cambia.",
          "El historial completo de pedidos del cliente, para mostrarlo en cada pedido sin otra consulta.",
        ],
        answer: 1,
        explanation: "Conviene copiar lo que se muestra siempre y cambia poco. El saldo cambia todo el tiempo: tendrías que actualizarlo en miles de pedidos. El historial completo crearía documentos enormes.",
      },
      { type: "h2", text: "Calcular una vez: valor calculado" },
      {
        type: "p",
        text: "En lugar de calcular el promedio de estrellas en cada visita, guardas en el producto `cantidadResenas` y `sumaEstrellas`, y los actualizas con `$inc` cada vez que llega una reseña. Leer el promedio pasa a ser gratis. Se escribe un poco más para leer mucho menos.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.productos.updateOne(
  { sku: "LIB-001" },
  { $inc: { cantidadResenas: 1, sumaEstrellas: 4 } }
)
// promedio = sumaEstrellas / cantidadResenas`,
      },
      { type: "h2", text: "Agrupar mediciones: bucket y time series" },
      {
        type: "callout",
        tone: "analogy",
        text: "Un bucket es como un cuaderno por día en lugar de una hoja suelta por cada anotación: es más fácil guardar, buscar y archivar cuadernos que millones de papelitos.",
      },
      {
        type: "p",
        text: "El **patrón bucket** agrupa muchos eventos pequeños en un documento por intervalo, por ejemplo una hora de lecturas de un sensor. Para series de tiempo, MongoDB ya lo hace por ti con las **colecciones time series**: insertas una lectura por documento y el motor las agrupa y comprime solo.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.createCollection("lecturas", {
  timeseries: { timeField: "ts", metaField: "sensor", granularity: "minutes" },
  expireAfterSeconds: 60 * 60 * 24 * 90      // borra lo de más de 90 días
})
db.lecturas.insertOne({ ts: new Date(), sensor: { id: "s-17" }, temp: 21.4 })`,
      },
      { type: "h2", text: "Formas variables y cambios de diseño" },
      {
        type: "list",
        items: [
          "**Atributos:** los campos que varían por producto van en un array `specs: [{ k: \"color\", v: \"negro\" }]`, y un solo índice sobre `specs.k` y `specs.v` sirve para buscar por cualquiera.",
          "**Polimórfico:** documentos de formas distintas en la misma colección, con un campo `tipo` que los distingue.",
          "**Versión de esquema:** un campo `schemaVersion` dice con qué diseño se guardó cada documento, para migrar de a poco.",
        ],
      },
      {
        type: "try",
        prompt: "Una app de streaming muestra en la portada de cada serie «total de reproducciones» y los 3 episodios más vistos. Hoy calcula todo en cada visita. ¿Qué patrones aplicarías?",
        answer: "Valor calculado para el total (un `$inc` por reproducción, o un proceso que lo actualice cada pocos minutos) y subconjunto para los 3 episodios más vistos, guardados como resumen dentro de la serie. Los episodios completos siguen en su colección.",
      },
      {
        type: "check",
        question: "Un catálogo vende celulares, ropa y muebles, cada uno con especificaciones distintas, y quieres filtrar por cualquiera de ellas sin crear un índice por campo. ¿Qué patrón usas?",
        options: ["Bucket", "Atributos", "Valor calculado"],
        answer: 1,
        explanation: "El patrón atributos convierte los campos variables en pares `k`/`v` dentro de un array, y un índice compuesto sobre `specs.k` y `specs.v` sirve para todas las búsquedas, combinado con `$elemMatch`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un buen diseño, pero nada impide que un script mal escrito guarde un precio como texto o un estado mal tipeado. En la próxima lección vas a hacer que MongoDB rechace esos documentos por sí solo.",
      },
    ],
    keyTakeaways: [
      "La referencia extendida copia pocos campos estables para evitar uniones en listados.",
      "El subconjunto guarda solo los últimos elementos dentro del documento principal.",
      "El valor calculado escribe un poco más para que leer sea casi gratis.",
      "Para series de tiempo, las colecciones time series agrupan y comprimen las mediciones solas.",
      "Atributos, polimórfico y versión de esquema resuelven formas variables y cambios de diseño.",
    ],
  },
  {
    slug: "mongodb-validar-documentos-con-jsonschema",
    title: "Validar documentos con $jsonSchema",
    summary: "Haz que MongoDB rechace documentos inválidos con $jsonSchema: campos obligatorios, tipos BSON, enums, niveles, acciones y migraciones seguras.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 9,
    module: "Diseñar el modelo",
    objective: "escribir un validador `$jsonSchema`, elegir nivel y acción de validación y endurecer reglas sobre datos existentes sin romper nada.",
    blocks: [
      {
        type: "p",
        text: "Tu API valida bien los pedidos. Pero un día alguien corre un script de importación que guarda `estado: \"pagdo\"` y `total` como texto. El reporte de ventas del mes sale mal y nadie sabe por qué. Validar solo en la app no alcanza cuando varios programas escriben en la misma base.",
      },
      {
        type: "term",
        term: "Validación de esquema",
        definition: "reglas que guardas en la propia colección para que el servidor rechace los documentos que no las cumplen, sin importar qué programa intente escribirlos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el control de equipaje del aeropuerto: no importa en qué taxi llegaste ni quién te armó la valija, todo pasa por el mismo escáner. Tu app puede revisar antes, pero el escáner es la última línea de defensa.",
      },
      { type: "h2", text: "Un validador paso a paso" },
      {
        type: "code",
        lang: "javascript",
        code: `db.createCollection("pedidos", { validator: { $jsonSchema: {
  bsonType: "object",
  required: ["numero", "estado", "total", "creadoEn", "lineas"],
  properties: {
    numero:   { bsonType: "string", pattern: "^PED-[0-9]{4}-[0-9]{6}$" },
    estado:   { enum: ["pendiente", "pagado", "enviado", "cancelado"] },
    total:    { bsonType: "decimal", minimum: 0 },
    creadoEn: { bsonType: "date" },
    lineas:   { bsonType: "array", minItems: 1, maxItems: 200 }
  }
} } })`,
      },
      {
        type: "p",
        text: "`required` lista los campos obligatorios. En `properties` describes cada campo. `bsonType` exige un tipo BSON, como `date` o `decimal`: por eso se usa en lugar de `type`, que solo conoce los tipos de JSON. `enum` limita los valores posibles y `pattern` exige un formato de texto.",
      },
      {
        type: "list",
        items: [
          "`minimum`, `maximum`, `minLength` y `maxLength` acotan números y textos.",
          "`minItems`, `maxItems` e `items` describen arrays: `maxItems` te protege del array sin límite.",
          "`additionalProperties: false` rechaza campos no declarados; si lo usas, declara también `_id`.",
        ],
      },
      {
        type: "check",
        question: "Quieres exigir que `creadoEn` sea una fecha real y no un texto. ¿Qué escribes?",
        options: [
          "`creadoEn: { type: \"string\", format: \"date\" }`",
          "`creadoEn: { bsonType: \"date\" }`",
          "`creadoEn: { required: true }`",
        ],
        answer: 1,
        explanation: "`bsonType: \"date\"` exige el tipo Date de BSON. Un string con formato de fecha seguiría siendo texto, con los problemas de orden que ya viste. Los obligatorios van en la lista `required`, no dentro de cada campo.",
      },
      {
        type: "p",
        text: "Si un documento no cumple, la escritura falla con el error 121, `DocumentValidationFailure`, y el detalle dice qué regla y qué campo fallaron. Eso hace que los errores aparezcan el día que ocurren, no un mes después en un reporte.",
      },
      { type: "h2", text: "Niveles y acciones: endurecer sin romper" },
      {
        type: "compare",
        caption: "Las dos perillas de la validación",
        columns: ["Qué hace"],
        rows: [
          { label: "validationLevel: \"strict\"", values: ["Valida todas las inserciones y actualizaciones (por defecto)"] },
          { label: "validationLevel: \"moderate\"", values: ["No exige la regla al actualizar documentos viejos que ya la incumplían"] },
          { label: "validationAction: \"error\"", values: ["Rechaza la escritura (por defecto)"] },
          { label: "validationAction: \"warn\"", values: ["Deja escribir y anota una advertencia en el log"] },
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `// 1. ¿Cuántos documentos existentes incumplen la regla nueva?
db.pedidos.countDocuments({ $nor: [{ $jsonSchema: esquemaNuevo }] })
// 2. Aplícala sin romper nada mientras corriges datos
db.runCommand({ collMod: "pedidos", validator: { $jsonSchema: esquemaNuevo },
  validationLevel: "moderate", validationAction: "warn" })
// 3. Con los datos corregidos, endurece
db.runCommand({ collMod: "pedidos", validationLevel: "strict", validationAction: "error" })`,
      },
      {
        type: "try",
        prompt: "Tu colección de usuarios tiene 2 millones de documentos y quieres exigir un campo `rol`. ¿En qué orden harías los pasos para no tumbar la app?",
        answer: "Primero cuento cuántos no tienen `rol` con `$nor` y `$jsonSchema`. Luego aplico la regla con `moderate` y `warn`, corrijo los datos en lotes (por ejemplo `updateMany` con `rol: \"lector\"` por defecto) y vuelvo a contar. Cuando da cero, paso a `strict` y `error`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La validación revisa cada documento por separado: no puede garantizar que un email no esté repetido en la colección. Para eso necesitas un índice único, que verás en el módulo de índices.",
      },
      {
        type: "check",
        question: "Tu app ya valida con Zod antes de guardar. ¿Para qué agregar también `$jsonSchema`?",
        options: [
          "No hace falta: si la app ya valida con Zod, ningún documento inválido puede llegar a la base.",
          "Porque scripts, otros servicios o alguien en mongosh también escriben en la base, y el servidor los frena a todos.",
          "Porque `$jsonSchema` le dice al planificador qué tipos esperar y así las consultas son más rápidas.",
        ],
        answer: 1,
        explanation: "La validación de la app da buenos mensajes al usuario; la del servidor protege los datos de cualquier escritor. No acelera las consultas. Lo ideal son las dos capas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus datos ya tienen buena forma y reglas. Practica escribiendo un validador para una colección de usuarios. Después vas a resolver el siguiente problema que aparece al crecer: consultas que con 100 documentos eran instantáneas y con 10 millones tardan segundos.",
      },
    ],
    keyTakeaways: [
      "`$jsonSchema` hace que el servidor rechace documentos inválidos, venga de donde venga la escritura.",
      "Usa `bsonType` para exigir tipos BSON como `date`, `decimal` o `int`.",
      "Para endurecer reglas, cuenta los inválidos y pasa por `moderate` y `warn` antes de `strict` y `error`.",
      "La unicidad no se valida con `$jsonSchema`: se garantiza con un índice único.",
    ],
    practice: ["mongodb-validador-jsonschema"],
  },
  {
    slug: "mongodb-indices-por-que-y-como",
    title: "Índices: por qué y cómo, con explain",
    summary: "Qué es un índice, por qué sin él MongoDB lee toda la colección, cómo crearlo y cómo comprobar con explain si tu consulta lo usa.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 8,
    module: "Consultas rápidas: índices",
    objective: "crear un índice, comprobar con `explain` si una consulta lo usa y leer COLLSCAN, IXSCAN y los documentos examinados.",
    blocks: [
      {
        type: "p",
        text: "El inicio de sesión busca al usuario por email. Con 500 usuarios era instantáneo. Con 3 millones tarda dos segundos y en horas pico la base se satura. La consulta no cambió. Lo que cambió es cuánto tiene que leer MongoDB para encontrar un solo documento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el índice alfabético al final de un libro de cocina. Sin él, para encontrar «empanadas» hojeas página por página. Con él, vas a la E, lees «empanadas: página 214» y abres directo. Un índice de MongoDB es lo mismo: una lista ordenada de valores que apunta a los documentos.",
      },
      {
        type: "term",
        term: "Índice",
        definition: "una estructura ordenada que guarda los valores de uno o más campos y dónde está cada documento, para encontrarlos sin leer toda la colección.",
      },
      {
        type: "term",
        term: "COLLSCAN",
        definition: "«collection scan»: cuando MongoDB lee todos los documentos de la colección, uno por uno, porque no tiene un índice que le sirva.",
      },
      { type: "h2", text: "Crear un índice" },
      {
        type: "code",
        lang: "javascript",
        code: `db.usuarios.createIndex({ email: 1 }, { unique: true })
db.usuarios.getIndexes()   // lista los índices de la colección`,
      },
      {
        type: "p",
        text: "`{ email: 1 }` crea un índice ordenado por email de forma ascendente (con `-1` sería descendente; en un índice de un solo campo da igual). `unique: true` además impide guardar dos usuarios con el mismo email. Toda colección trae de fábrica un índice único sobre `_id`.",
      },
      {
        type: "check",
        question: "Tienes 3 millones de usuarios y ningún índice sobre `email`. ¿Qué hace MongoDB para responder `findOne({ email: \"ana@ejemplo.com\" })`?",
        options: [
          "Usa el índice de `_id`, que también ordena los demás campos y sirve para cualquier búsqueda.",
          "Lee los documentos uno por uno hasta encontrarlo (COLLSCAN), y si no existe, los lee todos.",
          "Crea un índice sobre `email` automáticamente la primera vez y lo reutiliza en las siguientes.",
        ],
        answer: 1,
        explanation: "El índice de `_id` solo sirve para buscar por `_id`. MongoDB no crea índices solo: si no hay uno sobre `email`, recorre la colección. Por eso, con muchos documentos, la consulta se vuelve lenta.",
      },
      { type: "h2", text: "Comprobar con explain" },
      {
        type: "code",
        lang: "javascript",
        code: `const plan = db.usuarios.find({ email: "ana@ejemplo.com" }).explain("executionStats")
plan.queryPlanner.winningPlan            // etapas: FETCH ← IXSCAN
plan.executionStats.nReturned            // documentos devueltos: 1
plan.executionStats.totalKeysExamined    // entradas de índice leídas: 1
plan.executionStats.totalDocsExamined    // documentos leídos: 1`,
      },
      {
        type: "term",
        term: "explain",
        definition: "un método que muestra cómo MongoDB ejecutó (o ejecutaría) una consulta: qué índice usó, cuántas entradas y documentos leyó y cuánto tardó.",
      },
      {
        type: "compare",
        caption: "Qué buscar al leer un explain",
        columns: ["Qué significa"],
        rows: [
          { label: "COLLSCAN", values: ["Leyó toda la colección: en una consulta frecuente, falta un índice"] },
          { label: "IXSCAN + FETCH", values: ["Usó un índice y después leyó los documentos: lo normal"] },
          { label: "SORT", values: ["Ordenó en memoria: el índice no sirve para el orden pedido"] },
          { label: "Docs examinados ≫ devueltos", values: ["Leyó 100.000 para devolver 10: el índice no filtra bien"] },
        ],
      },
      {
        type: "p",
        text: "La medida más útil es comparar `totalDocsExamined` con `nReturned`. En una consulta bien indexada son números parecidos. Si examina miles de documentos para devolver pocos, el índice existe pero no es el adecuado para esa consulta.",
      },
      {
        type: "try",
        prompt: "En mongosh, inserta 100.000 documentos de prueba con `db.prueba.insertMany(Array.from({ length: 100000 }, (_, i) => ({ n: i })))`. Ejecuta `explain(\"executionStats\")` sobre `find({ n: 99999 })` antes y después de `createIndex({ n: 1 })`. Compara `totalDocsExamined`.",
        answer: "Antes ves COLLSCAN y unos 100.000 documentos examinados. Después ves IXSCAN y 1 documento examinado. La consulta es la misma; cambia cuánto trabajo hace el servidor.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los índices no son gratis: cada uno ocupa memoria y se actualiza en cada escritura que toca sus campos. No indexes «por las dudas»: crea los que sirven a consultas frecuentes y comprueba con `explain`.",
      },
      {
        type: "check",
        question: "Un explain muestra IXSCAN, `nReturned: 12` y `totalDocsExamined: 85000`. ¿Qué concluyes?",
        options: [
          "Todo bien: si dice IXSCAN, la consulta ya está optimizada y examinar documentos de más es normal.",
          "Usa un índice, pero filtra poco: probablemente le falta un campo o el orden de sus campos no es el adecuado.",
          "Hay que borrar el índice, porque recorrerlo cuesta más que leer la colección entera sin índice.",
        ],
        answer: 1,
        explanation: "IXSCAN solo dice que usó un índice. Leer 85.000 documentos para devolver 12 significa que el índice filtra poco. En la próxima lección vas a ver cómo armar índices de varios campos para que coincidan mejor con la consulta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La mayoría de las consultas reales filtran por varios campos y además ordenan. Para eso existen los índices compuestos, y el orden de sus campos lo decide una regla con nombre propio: ESR.",
      },
    ],
    keyTakeaways: [
      "Sin un índice adecuado, MongoDB hace COLLSCAN y lee toda la colección.",
      "Un índice es una lista ordenada de valores que apunta a los documentos, como el índice de un libro.",
      "`explain(\"executionStats\")` muestra el plan: busca COLLSCAN, SORT y docs examinados frente a devueltos.",
      "Cada índice cuesta memoria y escrituras: crea los que sirven a consultas frecuentes.",
    ],
  },
  {
    slug: "mongodb-indices-compuestos-y-regla-esr",
    title: "Índices compuestos y la regla ESR",
    summary: "Cómo funcionan los índices de varios campos, qué consultas sirven por prefijo y cómo ordenarlos con la regla ESR: igualdad, orden y rango.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 8,
    module: "Consultas rápidas: índices",
    objective: "ordenar los campos de un índice compuesto con la regla ESR y saber qué consultas sirve por prefijo.",
    blocks: [
      {
        type: "p",
        text: "La pantalla «Mis pedidos» busca los pedidos de un cliente, de más de 100 dólares, del más nuevo al más viejo. Creaste un índice con esos tres campos y el explain igual muestra una etapa SORT en memoria. Los campos son los correctos; el orden no.",
      },
      {
        type: "term",
        term: "Índice compuesto",
        definition: "un índice sobre varios campos a la vez, como `{ clienteId: 1, creadoEn: -1 }`. Ordena primero por el primer campo y, dentro de cada valor, por el siguiente.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una guía telefónica ordenada por apellido y, dentro de cada apellido, por nombre. Encontrar «todos los García» o «García, Ana» es rápido. Encontrar «todas las Ana» de cualquier apellido no: tendrías que leer la guía entera.",
      },
      { type: "h2", text: "Los prefijos" },
      {
        type: "p",
        text: "Por eso un índice `{ a: 1, b: 1, c: 1 }` sirve para consultas por `a`, por `a` y `b`, y por `a`, `b` y `c`: son sus **prefijos**, las partes que empiezan desde el primer campo. No sirve para buscar solo por `b` o solo por `c`.",
      },
      {
        type: "check",
        question: "Tienes el índice `{ pais: 1, ciudad: 1, edad: 1 }`. ¿Cuál de estas consultas **no** puede aprovecharlo bien?",
        options: [
          "`{ pais: \"PE\" }`",
          "`{ pais: \"PE\", ciudad: \"Lima\" }`",
          "`{ ciudad: \"Lima\", edad: 30 }`",
        ],
        answer: 2,
        explanation: "Las dos primeras usan prefijos del índice. La tercera no incluye `pais`, el primer campo: es como buscar por nombre en una guía ordenada por apellido.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si ya tienes `{ clienteId: 1, creadoEn: -1 }`, un índice solo sobre `{ clienteId: 1 }` es redundante: el compuesto ya lo cubre como prefijo. Bórralo y ahorras memoria y escrituras.",
      },
      { type: "h2", text: "La regla ESR" },
      {
        type: "term",
        term: "Regla ESR",
        definition: "una guía para ordenar los campos de un índice compuesto: primero los de Igualdad (Equality), luego los de Orden (Sort) y al final los de Rango (Range).",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Igualdad:** campos comparados con un valor exacto, como `clienteId: 42`. Llevan directo al tramo correcto del índice.",
          "**Orden:** campos del `sort`. Dentro de ese tramo, las entradas ya están en el orden pedido.",
          "**Rango:** campos con `$gt`, `$lt` y similares, como `total > 100`. Se filtran al recorrer, sin desordenar el resultado.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Consulta: pedidos de un cliente, de más de 100, los más nuevos primero
db.pedidos.find({ clienteId: 42, total: { $gt: 100 } }).sort({ creadoEn: -1 })

// ✔ E (clienteId) → S (creadoEn) → R (total): sin SORT en memoria
db.pedidos.createIndex({ clienteId: 1, creadoEn: -1, total: 1 })

// ✘ Rango antes del orden: obliga a ordenar en memoria
db.pedidos.createIndex({ clienteId: 1, total: 1, creadoEn: -1 })`,
      },
      {
        type: "p",
        text: "¿Por qué falla el segundo? Dentro de `clienteId: 42`, las entradas están ordenadas por `total`. Al tomar todos los totales mayores a 100, las fechas quedan mezcladas y MongoDB tiene que juntar y ordenar en memoria. Con ESR, las fechas ya vienen ordenadas y el total se filtra al pasar.",
      },
      {
        type: "diagram",
        caption: "ESR: la igualdad acota el tramo, el orden ya viene dado y el rango filtra al recorrer.",
        layout: "flow",
        nodes: [
          { label: "Igualdad", sub: "clienteId: 42", highlight: true },
          { label: "Orden", sub: "creadoEn: -1" },
          { label: "Rango", sub: "total > 100" },
          { label: "Resultado", sub: "sin SORT en memoria" },
        ],
      },
      {
        type: "try",
        prompt: "La consulta más frecuente de tu app de delivery es `find({ ciudad: \"Bogotá\", estado: \"abierto\", calificacion: { $gte: 4 } }).sort({ distancia: 1 })`. Propón el índice.",
        answer: "`{ ciudad: 1, estado: 1, distancia: 1, calificacion: 1 }`. Primero las dos igualdades (`ciudad` y `estado`, en cualquier orden entre ellas), después el campo del orden (`distancia`) y al final el rango (`calificacion`).",
      },
      {
        type: "check",
        question: "Un explain muestra `IXSCAN` seguido de `SORT`. ¿Qué revisas primero?",
        options: [
          "Que el campo del `sort` esté en el índice antes de los campos de rango.",
          "Que la colección tenga menos de 16 MB, el máximo que el servidor puede ordenar en memoria.",
          "Que el índice sea `unique`, porque solo los índices únicos devuelven los datos ya ordenados.",
        ],
        answer: 0,
        explanation: "Una etapa SORT después de IXSCAN casi siempre significa que el campo de orden está después de un rango, o no está en el índice. Reordenar con ESR la elimina.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Practica ordenando un índice real con la regla ESR. Después vas a conocer índices con superpoderes: los que borran documentos solos, los que indexan solo una parte de la colección y los que buscan palabras.",
      },
    ],
    keyTakeaways: [
      "Un índice compuesto ordena por el primer campo y, dentro de él, por los siguientes.",
      "Sirve para consultas por sus prefijos, no por campos sueltos del medio o del final.",
      "Ordena los campos con ESR: igualdad, orden y rango.",
      "Una etapa SORT tras un IXSCAN suele indicar que el orden del índice no sigue ESR.",
    ],
    practice: ["mongodb-indice-compuesto-esr"],
  },
  {
    slug: "mongodb-indices-especiales-y-su-costo",
    title: "Índices especiales y lo que cuestan",
    summary: "Índices únicos, TTL, parciales, multikey y de texto: qué problema resuelve cada uno, y cómo medir con $indexStats cuáles sobran.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 9,
    module: "Consultas rápidas: índices",
    objective: "usar índices únicos, TTL, parciales, multikey y de texto, y medir con `$indexStats` cuáles sobran.",
    blocks: [
      {
        type: "p",
        text: "Las sesiones vencidas se acumulan y nadie las borra. Dos usuarios lograron registrarse con el mismo email. El buscador del blog usa una expresión regular y es lentísimo. Tres problemas distintos con una misma familia de soluciones: índices con opciones especiales.",
      },
      { type: "h2", text: "Único: garantías que la validación no da" },
      {
        type: "code",
        lang: "javascript",
        code: `db.usuarios.createIndex({ email: 1 }, { unique: true })
db.inscripciones.createIndex({ cursoId: 1, alumnoId: 1 }, { unique: true })`,
      },
      {
        type: "p",
        text: "Un índice único hace que el servidor rechace una segunda inserción con el mismo valor (error `E11000 duplicate key`). Funciona también con varios campos: un alumno no puede inscribirse dos veces al mismo curso. Es lo que hace seguros los upserts bajo concurrencia.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si la colección ya tiene duplicados, `createIndex` con `unique` falla. Primero encuentra y resuelve los repetidos, después crea el índice.",
      },
      { type: "h2", text: "TTL: documentos que se borran solos" },
      {
        type: "term",
        term: "Índice TTL",
        definition: "«time to live»: un índice sobre un campo de fecha que hace que MongoDB borre solo los documentos cuando pasa cierto tiempo desde esa fecha.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Borra cada sesión una hora después de creadaEn
db.sesiones.createIndex({ creadaEn: 1 }, { expireAfterSeconds: 3600 })
// O con fecha de vencimiento exacta por documento
db.codigos.createIndex({ venceEn: 1 }, { expireAfterSeconds: 0 })`,
      },
      {
        type: "p",
        text: "Un proceso interno revisa los índices TTL más o menos cada 60 segundos, así que el borrado no es instantáneo: un documento puede vivir un poco más de lo indicado. Para sesiones, códigos de verificación y logs temporales es perfecto. Si necesitas exactitud al segundo, filtra también por fecha en tu consulta.",
      },
      {
        type: "check",
        question: "Un código de verificación debe dejar de valer exactamente a los 10 minutos. Usas un índice TTL. ¿Qué más haces?",
        options: [
          "Nada: el TTL borra el documento exactamente a los 10 minutos, así que el código ya no se encuentra.",
          "Al validar el código, compruebas también que `venceEn` sea mayor que la hora actual.",
          "Bajas `expireAfterSeconds` a 1 para que se borre más rápido.",
        ],
        answer: 1,
        explanation: "El TTL borra con cierta demora. Para una regla de seguridad exacta, la consulta también debe exigir que no haya vencido. El TTL queda como limpieza automática.",
      },
      { type: "h2", text: "Parciales, multikey y de texto" },
      {
        type: "list",
        items: [
          "**Parcial:** indexa solo los documentos que cumplen un filtro, por ejemplo solo los pedidos `pendientes`. Más chico y más barato de mantener.",
          "**Multikey:** se crea solo cuando indexas un campo que es array; hay una entrada por elemento. En un índice compuesto, solo un campo puede ser array en cada documento.",
          "**Texto:** busca palabras en campos de texto, con raíces del idioma. Solo puede haber uno por colección.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.pedidos.createIndex({ clienteId: 1, creadoEn: -1 },
  { partialFilterExpression: { estado: "pendiente" } })
db.productos.createIndex({ tags: 1 })                        // multikey
db.articulos.createIndex({ titulo: "text", cuerpo: "text" },
  { default_language: "spanish" })
db.articulos.find({ $text: { $search: "empanadas salteñas" } })`,
      },
      {
        type: "callout",
        tone: "info",
        text: "El índice de texto sirve para búsquedas simples. Para un buscador de verdad, con tolerancia a errores de tipeo, sinónimos o búsqueda por significado para apps de IA, se usa Atlas Search o Vector Search, que van más allá de esta ruta.",
      },
      {
        type: "try",
        prompt: "Tienes 50 millones de pedidos, pero el 99 % están `entregado` y tu panel solo consulta los `pendiente` por fecha. ¿Qué índice propones y por qué?",
        answer: "Un índice parcial: `createIndex({ creadoEn: -1 }, { partialFilterExpression: { estado: \"pendiente\" } })`. Indexa solo el 1 % de los documentos, ocupa mucha menos memoria y no se actualiza en las escrituras de pedidos entregados. La consulta debe incluir `estado: \"pendiente\"` para poder usarlo.",
      },
      { type: "h2", text: "Lo que cuestan y cómo limpiar" },
      {
        type: "p",
        text: "Cada índice ocupa memoria y se actualiza en cada inserción o cambio de sus campos. Con el tiempo se acumulan índices que nadie usa. `$indexStats` muestra cuántas veces se usó cada uno desde que arrancó el servidor.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.pedidos.aggregate([{ $indexStats: {} }])   // accesses.ops por índice
db.pedidos.hideIndex("estado_1")              // lo oculta del planificador
db.pedidos.unhideIndex("estado_1")            // vuelve atrás al instante`,
      },
      {
        type: "p",
        text: "Antes de borrar un índice en producción, ocúltalo con `hideIndex`: deja de usarse pero se sigue manteniendo. Si algo se pone lento, lo muestras otra vez sin tener que reconstruirlo. Si después de unos días nada empeoró, lo borras con `dropIndex`.",
      },
      {
        type: "check",
        question: "`$indexStats` muestra que el índice `{ estado: 1 }` tiene 0 usos en un mes, y existe `{ estado: 1, creadoEn: -1 }`. ¿Qué haces?",
        options: [
          "Nada: tener índices de más no tiene costo, porque solo se leen cuando una consulta los necesita.",
          "Lo ocultas con `hideIndex`, observas unos días y, si nada empeora, lo borras.",
          "Borras el compuesto, que es el más grande, y dejas el simple, que cubre las mismas consultas.",
        ],
        answer: 1,
        explanation: "Es redundante (es prefijo del compuesto) y no se usa, pero cuesta en cada escritura. Ocultarlo primero es la forma segura: si te equivocaste, lo recuperas al instante.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya encuentras documentos rápido. Pero el negocio pide otra cosa: totales por mes, los clientes que más compran, unidades vendidas por producto. Para eso existe el aggregation pipeline, la herramienta de reportes de MongoDB.",
      },
    ],
    keyTakeaways: [
      "Un índice único garantiza que no haya valores repetidos, también en combinaciones de campos.",
      "Un índice TTL borra documentos vencidos con cierta demora: no lo uses como regla exacta.",
      "Los índices parciales indexan solo lo que consultas; los multikey indexan cada elemento de un array.",
      "Mide con `$indexStats` y oculta con `hideIndex` antes de borrar un índice.",
    ],
  },
  {
    slug: "mongodb-pipeline-primeros-pasos",
    title: "El aggregation pipeline: filtrar, agrupar, ordenar",
    summary: "Arma reportes con el aggregation pipeline: $match, $group con acumuladores, $sort, $limit y $project, y cómo se refieren los campos con $.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 8,
    module: "Informes con el aggregation pipeline",
    objective: "armar un pipeline con `$match`, `$group`, `$sort`, `$limit` y `$project` para responder una pregunta de negocio.",
    blocks: [
      {
        type: "p",
        text: "La dueña de la tienda pregunta: «¿cuánto vendimos por categoría este mes, de mayor a menor?». Con `find` puedes traer los pedidos, pero sumar y agrupar tendrías que hacerlo en tu código, trayendo miles de documentos por la red. MongoDB puede hacer ese trabajo por ti.",
      },
      {
        type: "term",
        term: "Aggregation pipeline",
        definition: "una lista de etapas que procesan documentos en secuencia: cada etapa recibe los documentos de la anterior, los transforma y pasa el resultado a la siguiente.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una línea de producción en una fábrica: la primera estación descarta lo que no sirve, la segunda agrupa piezas en cajas, la tercera ordena las cajas y la última les pone la etiqueta. Cada estación hace una sola cosa y le pasa el resultado a la siguiente.",
      },
      { type: "h2", text: "Tu primer pipeline" },
      {
        type: "code",
        lang: "javascript",
        code: `db.ventas.aggregate([
  { $match: { fecha: { $gte: ISODate("2026-12-01"), $lt: ISODate("2027-01-01") } } },
  { $group: { _id: "$categoria", total: { $sum: "$monto" }, ventas: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $project: { _id: 0, categoria: "$_id", total: 1, ventas: 1 } }
])`,
      },
      {
        type: "p",
        text: "`$match` filtra igual que `find`: solo pasan las ventas de diciembre. `$group` junta los documentos que tienen el mismo `_id`, aquí la categoría. `$sort` ordena los grupos. `$project` da forma a la salida: renombra `_id` a `categoria` y elige los campos.",
      },
      {
        type: "diagram",
        caption: "Cada etapa recibe la salida de la anterior: miles de ventas se convierten en pocas filas de reporte.",
        layout: "flow",
        nodes: [
          { label: "$match", sub: "ventas de diciembre" },
          { label: "$group", sub: "una por categoría", highlight: true },
          { label: "$sort", sub: "mayor total primero" },
          { label: "$project", sub: "forma final" },
        ],
      },
      {
        type: "check",
        question: "En el pipeline anterior, ¿qué significa `\"$monto\"` (con el signo `$` dentro del texto)?",
        options: [
          "El texto literal «$monto», que se copia tal cual en el resultado de la etapa.",
          "El valor del campo `monto` de cada documento que llega a la etapa.",
          "Un operador llamado monto, que la etapa ejecuta sobre cada documento.",
        ],
        answer: 1,
        explanation: "Dentro de una expresión del pipeline, un texto que empieza con `$` es una referencia a un campo del documento actual. Por eso `$sum: \"$monto\"` suma los montos y `_id: \"$categoria\"` agrupa por categoría.",
      },
      { type: "h2", text: "`$group` y sus acumuladores" },
      {
        type: "term",
        term: "Acumulador",
        definition: "una operación que calcula un valor a partir de todos los documentos de un grupo: sumar, promediar, quedarse con el mínimo o juntar valores en una lista.",
      },
      {
        type: "compare",
        caption: "Los acumuladores más usados en `$group`",
        columns: ["Calcula"],
        rows: [
          { label: "`$sum`", values: ["Suma de un campo; con `1`, cuenta documentos"] },
          { label: "`$avg`", values: ["Promedio"] },
          { label: "`$min` / `$max`", values: ["El menor / el mayor valor"] },
          { label: "`$push` / `$addToSet`", values: ["Lista de valores / lista sin repetidos"] },
          { label: "`$first` / `$last`", values: ["El primero / el último según el orden de llegada"] },
        ],
      },
      {
        type: "p",
        text: "Con `_id: null` todos los documentos forman un único grupo: útil para totales generales, como «ventas de todo el mes». Y un detalle importante: `$group` no garantiza el orden de los grupos que devuelve. Si el orden importa, agrega siempre un `$sort` después.",
      },
      {
        type: "try",
        prompt: "Escribe un pipeline que devuelva, por cada vendedor (campo `vendedorId`), el monto promedio de sus ventas y la venta más grande, solo para ventas con `estado: \"cerrada\"`.",
        answer: "`[{ $match: { estado: \"cerrada\" } }, { $group: { _id: \"$vendedorId\", promedio: { $avg: \"$monto\" }, mayor: { $max: \"$monto\" } } }]`. Primero filtras, después agrupas por vendedor con dos acumuladores.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Arma los pipelines de a una etapa. Agrega la primera, mira el resultado con un `{ $limit: 3 }` al final, y recién entonces suma la siguiente. Depurar diez etapas de golpe es mucho más difícil.",
      },
      {
        type: "check",
        question: "Quieres el top 3 de categorías por ventas. ¿En qué orden van las etapas después de `$group`?",
        options: [
          "`$limit: 3` y después `$sort: { total: -1 }`.",
          "`$sort: { total: -1 }` y después `$limit: 3`.",
          "Da igual el orden, como en `find`.",
        ],
        answer: 1,
        explanation: "En un pipeline, las etapas se aplican en el orden en que las escribes. Si limitas primero, te quedas con 3 grupos cualquiera y después los ordenas. A diferencia de `find`, aquí el orden de escritura es el orden real.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Practica implementando tú mismo la etapa `$group`: es la mejor forma de entender qué hace por dentro. En la próxima lección vas a trabajar con arrays dentro del pipeline, unir colecciones con `$lookup` y ordenar las etapas para que el reporte sea rápido.",
      },
    ],
    keyTakeaways: [
      "El aggregation pipeline es una lista de etapas que transforman documentos en secuencia.",
      "`$match` filtra, `$group` agrupa con acumuladores, `$sort` ordena y `$project` da forma.",
      "`\"$campo\"` dentro de una expresión es el valor de ese campo en el documento actual.",
      "En un pipeline el orden de las etapas es el orden real; `$group` no garantiza orden de salida.",
    ],
    practice: ["mongodb-etapa-group"],
  },
  {
    slug: "mongodb-pipeline-arrays-y-lookup",
    title: "Pipeline con arrays, $lookup y materialización",
    summary: "Desarma arrays con $unwind, calcula con operadores de array, une colecciones con $lookup, ordena las etapas para usar índices y guarda reportes con $merge.",
    skillId: "mongodb",
    level: "intermedio",
    minutes: 9,
    module: "Informes con el aggregation pipeline",
    objective: "desarmar arrays con `$unwind`, unir colecciones con `$lookup`, ordenar las etapas para que sean rápidas y guardar reportes con `$merge`.",
    blocks: [
      {
        type: "p",
        text: "Ahora la pregunta es «¿cuántas unidades vendimos de cada producto?». El problema: las unidades están dentro del array `lineas` de cada pedido. Y después piden «los 5 clientes que más compraron, con su nombre», pero el nombre está en la colección `clientes`.",
      },
      { type: "h2", text: "`$unwind`: un documento por elemento" },
      {
        type: "term",
        term: "$unwind",
        definition: "una etapa que convierte un documento con un array en varios documentos, uno por cada elemento del array, con el resto de los campos repetidos.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.pedidos.aggregate([
  { $match: { estado: "pagado" } },
  { $unwind: "$lineas" },            // un documento por línea
  { $group: { _id: "$lineas.sku", unidades: { $sum: "$lineas.cantidad" } } },
  { $sort: { unidades: -1 } }
])`,
      },
      {
        type: "p",
        text: "Un pedido con 3 líneas sale de `$unwind` como 3 documentos, cada uno con una línea en el campo `lineas`. Después `$group` suma las cantidades por SKU. Ojo: un pedido con 500 líneas se convierte en 500 documentos, así que filtra antes con `$match`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si solo necesitas calcular algo **dentro** de cada documento, no hace falta desarmarlo. Operadores como `$sum`, `$filter` y `$map` trabajan sobre el array directamente: `{ $set: { unidades: { $sum: \"$lineas.cantidad\" } } }` suma las cantidades de cada pedido sin multiplicar documentos.",
      },
      {
        type: "check",
        question: "Quieres agregar a cada pedido un campo con la cantidad total de unidades, sin cambiar la cantidad de documentos. ¿Qué usas?",
        options: [
          "`$unwind` y después `$group` por `_id` del pedido.",
          "`$set` con `$sum: \"$lineas.cantidad\"`.",
          "`$lookup` con la colección de productos.",
        ],
        answer: 1,
        explanation: "Las dos primeras dan el mismo número, pero `$unwind` + `$group` desarma y vuelve a armar cada pedido: mucho más trabajo. `$sum` sobre el array calcula dentro de cada documento. `$lookup` no tiene nada que ver.",
      },
      { type: "h2", text: "`$lookup`: traer datos de otra colección" },
      {
        type: "term",
        term: "$lookup",
        definition: "una etapa que, por cada documento, busca los documentos relacionados en otra colección y los agrega como un array. Si no hay ninguno, el array queda vacío.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.pedidos.aggregate([
  { $match: { estado: "pagado" } },
  { $group: { _id: "$clienteId", total: { $sum: "$total" } } },
  { $sort: { total: -1 } },
  { $limit: 5 },
  { $lookup: { from: "clientes", localField: "_id", foreignField: "_id", as: "cliente" } },
  { $unwind: "$cliente" },
  { $project: { _id: 0, nombre: "$cliente.nombre", total: 1 } }
])`,
      },
      {
        type: "p",
        text: "`from` es la otra colección, `localField` el campo de este lado, `foreignField` el del otro y `as` el nombre del array resultante. Como cada pedido tiene un solo cliente, el `$unwind` posterior convierte ese array de un elemento en un subdocumento.",
      },
      { type: "h2", text: "El orden de las etapas importa" },
      {
        type: "callout",
        tone: "analogy",
        text: "Si tienes que llamar por teléfono a los 5 mejores clientes, primero armas la lista de los 5 y después buscas sus números. No buscas el número de los 100.000 clientes para después quedarte con 5.",
      },
      {
        type: "list",
        items: [
          "**`$match` al principio:** reduce el volumen y es la única forma de usar índices, junto con un `$sort` inicial.",
          "**`$lookup` lo más tarde posible:** en el ejemplo se une con 5 documentos, no con todos los pedidos.",
          "**Límites:** cada etapa tiene un tope de memoria (100 MB) y, al pasarlo, usa disco temporal y se vuelve más lenta. Ningún documento del resultado puede pasar de 16 MB.",
        ],
      },
      {
        type: "try",
        prompt: "Mira este pipeline: `[{ $lookup: { from: \"clientes\", ... } }, { $unwind: \"$cliente\" }, { $match: { estado: \"pagado\" } }, { $group: ... }]`. ¿Qué cambiarías?",
        answer: "Movería el `$match` al principio, para que use un índice sobre `estado` y descarte los pedidos no pagados antes de unir. Y, si el reporte solo necesita los primeros resultados, haría el `$lookup` después del `$group`, `$sort` y `$limit`.",
      },
      { type: "h2", text: "Guardar el reporte: `$merge`" },
      {
        type: "p",
        text: "Si un reporte pesado se pide cien veces al día, no tiene sentido calcularlo cien veces. Con `$merge` al final del pipeline guardas el resultado en otra colección y la app la lee como cualquier colección. Lo recalculas cada cierto tiempo con un proceso programado.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.ventas.aggregate([
  { $group: { _id: { $dateTrunc: { date: "$fecha", unit: "day" } }, total: { $sum: "$monto" } } },
  { $merge: { into: "ventasDiarias", whenMatched: "replace", whenNotMatched: "insert" } }
])`,
      },
      {
        type: "check",
        question: "El panel de la tienda muestra «ventas por día del último año» y cada visita tarda 8 segundos. ¿Cuál es la mejor solución?",
        options: [
          "Subir el límite de memoria de las etapas, para que el servidor calcule el pipeline sin usar disco.",
          "Calcular el reporte cada tanto con `$merge` en una colección `ventasDiarias` y que el panel lea esa colección.",
          "Agregar un `$unwind` al principio, para que el servidor reparta el trabajo entre varios hilos.",
        ],
        answer: 1,
        explanation: "El reporte es el mismo para todos los visitantes: calcularlo una vez y guardarlo convierte 8 segundos en una lectura simple. `$unwind` no reparte trabajo, lo multiplica.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Practica con el pipeline de los 5 clientes que más facturan. Con esto termina la parte de consultas: el próximo módulo lleva todo lo aprendido a tu aplicación, empezando por cómo conectarse desde Node.js sin los errores que tumban APIs en producción.",
      },
    ],
    keyTakeaways: [
      "`$unwind` crea un documento por elemento del array; filtra antes porque multiplica documentos.",
      "Para calcular dentro de cada documento, usa operadores de array como `$sum`, `$filter` o `$map`.",
      "`$lookup` une con otra colección: hazlo lo más tarde posible, con pocos documentos.",
      "`$match` al principio para usar índices; `$merge` guarda reportes pesados para leerlos rápido.",
    ],
    practice: ["mongodb-pipeline-top-clientes"],
  },
];

export default lessons;
