import type { Lesson } from "../../types";

/** MongoDB (formato guiado): lecciones 1–8. Ver docs/curriculum/mongodb.md */
const lessons: Lesson[] = [
  {
    slug: "mongodb-que-es-una-base-de-documentos",
    title: "Qué es MongoDB y por qué documentos",
    summary: "Qué problema resuelve una base de documentos, cómo se organiza MongoDB en bases, colecciones y documentos, y cuándo conviene usarla.",
    skillId: "mongodb",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué es una base de documentos, cómo se organiza MongoDB en bases, colecciones y documentos, y cuándo encaja en un proyecto.",
    blocks: [
      {
        type: "p",
        text: "Imagina que armas una tienda online. Vendes libros, celulares y zapatillas. Un libro tiene autor y páginas; un celular, memoria y color; una zapatilla, talle. Además, cada pedido tiene un cliente, una dirección de envío y varias líneas con productos. ¿Dónde guardas todo eso para que no se pierda cuando apagas el servidor?",
      },
      {
        type: "term",
        term: "Base de datos",
        definition: "un programa especializado en guardar información de forma ordenada y segura, y en encontrarla rápido cuando la pides.",
      },
      {
        type: "p",
        text: "Las bases de datos clásicas, llamadas **relacionales**, guardan todo en tablas con columnas fijas, como una planilla. Un pedido queda repartido en varias tablas (pedidos, líneas, clientes, direcciones) y, para mostrarlo entero, la base tiene que juntar esas piezas cada vez.",
      },
      { type: "h2", text: "La idea de MongoDB: guardar la cosa entera" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una carpeta de archivo por cliente. En lugar de tener una hoja con todos los nombres, otra con todas las direcciones y otra con todas las compras, abres la carpeta de Lucía y ahí está todo lo suyo junto. Esa carpeta es un **documento**. La analogía se rompe en un punto: en MongoDB también puedes buscar entre miles de carpetas a la vez, muy rápido.",
      },
      {
        type: "term",
        term: "Documento",
        definition: "un registro con forma de objeto JSON: pares campo-valor que pueden contener listas y otros objetos adentro. Es la unidad que MongoDB guarda y devuelve.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Un pedido completo en un solo documento
{
  _id: ObjectId("6752f1c2a4b8e3d1f0a1b2c3"),
  numero: "PED-2026-000142",
  cliente: { nombre: "Lucía Pérez", email: "lucia@ejemplo.com" },
  estado: "pagado",
  lineas: [
    { sku: "LIB-001", titulo: "Dune", cantidad: 1 },
    { sku: "JUE-004", titulo: "Catan", cantidad: 2 }
  ]
}`,
        caption: "Leer el pedido completo es una sola operación: no hay que juntar piezas.",
      },
      {
        type: "p",
        text: "Mira el código: `cliente` es un objeto dentro del pedido y `lineas` es una lista de objetos. Todo documento tiene un campo `_id`, su identificador único. Si no lo envías, MongoDB genera uno de tipo `ObjectId`, que conocerás en detalle dentro de dos lecciones.",
      },
      {
        type: "check",
        question: "Tu app muestra la pantalla «Detalle del pedido» con el cliente y todos sus productos. ¿Qué ventaja tiene guardarlo como en el ejemplo?",
        options: [
          "Que el pedido ocupa menos espacio en disco, porque MongoDB comprime solo los documentos anidados.",
          "Que la pantalla se arma leyendo un solo documento, sin juntar datos de varios lugares.",
          "Que ya no hace falta pensar cómo organizar los datos: cualquier forma de guardarlos rinde igual.",
        ],
        answer: 1,
        explanation: "La gracia es que lo que se muestra junto está guardado junto: una lectura trae todo. No ahorra espacio necesariamente y sí hay que pensar el diseño; de hecho, es lo más importante de esta ruta.",
      },
      { type: "h2", text: "Bases, colecciones y documentos" },
      {
        type: "p",
        text: "MongoDB organiza la información en tres niveles. Un servidor puede tener varias **bases de datos**, por ejemplo una por aplicación. Cada base tiene **colecciones**, y cada colección guarda documentos del mismo tipo de cosa: `pedidos`, `productos`, `clientes`.",
      },
      {
        type: "term",
        term: "Colección",
        definition: "un grupo de documentos del mismo tipo, como «todos los pedidos». Se parece a una tabla, pero no obliga a que todos los documentos tengan exactamente los mismos campos.",
      },
      {
        type: "diagram",
        caption: "Un servidor contiene bases; cada base, colecciones; cada colección, documentos.",
        layout: "nested",
        root: {
          label: "Servidor MongoDB",
          children: [
            {
              label: "Base «tienda»",
              children: [
                { label: "Colección pedidos", sub: "un documento por pedido", highlight: true },
                { label: "Colección productos", sub: "libros, celulares, zapatillas" },
              ],
            },
            { label: "Base «blog»", sub: "otra app, otras colecciones" },
          ],
        },
      },
      {
        type: "p",
        text: "Que una colección acepte documentos distintos es útil: el libro puede tener `autor` y el celular `memoria` sin columnas vacías. Pero no significa «sin reglas». Más adelante vas a ver cómo exigir campos y tipos cuando importa.",
      },
      {
        type: "compare",
        caption: "Lo mismo visto desde una base relacional y desde MongoDB",
        columns: ["Base relacional", "MongoDB"],
        rows: [
          { label: "Unidad que guardas", values: ["Fila de una tabla", "Documento"] },
          { label: "Agrupación", values: ["Tabla", "Colección"] },
          { label: "Datos anidados", values: ["En otras tablas, unidas al consultar", "Dentro del mismo documento"] },
          { label: "Estructura", values: ["Fija: columnas definidas antes", "Flexible, con validación opcional"] },
        ],
      },
      { type: "h2", text: "¿Cuándo encaja MongoDB?" },
      {
        type: "p",
        text: "MongoDB brilla cuando tus datos tienen forma de árbol (un pedido con sus líneas, un perfil con sus preferencias), cuando los atributos varían mucho entre elementos, como en un catálogo, o cuando el diseño cambia seguido. Y tiene transacciones, aunque se diga lo contrario.",
      },
      {
        type: "p",
        text: "Si tu sistema está lleno de relaciones de muchos a muchos y consultas imprevisibles que cruzan todo con todo, una base relacional puede ser más simple. La pregunta útil no es cuál es mejor, sino cuál representa mejor la forma en que tu app **lee y escribe** los datos.",
      },
      {
        type: "try",
        prompt: "Piensa en una app de recetas: cada receta tiene título, ingredientes con cantidades y pasos. ¿Cómo sería un documento de receta? Escríbelo en papel con sus campos.",
        answer: "Algo así: `{ titulo: \"Empanadas\", porciones: 12, ingredientes: [{ nombre: \"harina\", cantidad: \"500 g\" }, …], pasos: [\"Preparar la masa\", \"Armar el relleno\", …] }`. Los ingredientes y los pasos van dentro de la receta porque siempre se muestran juntos.",
      },
      {
        type: "check",
        question: "Un equipo dice: «Usemos MongoDB así no tenemos que diseñar nada». ¿Qué le responderías?",
        options: [
          "Tienen razón: al ser flexible, cualquier forma de guardar los datos funciona igual de bien.",
          "No: el diseño sigue existiendo y se decide según cómo la app lee y escribe los datos.",
          "No: MongoDB exige definir todas las columnas antes de insertar.",
        ],
        answer: 1,
        explanation: "La flexibilidad no elimina el diseño, lo mueve a tu código y a tus consultas. Un mal diseño en MongoDB se paga en rendimiento. Y no exige columnas previas: eso es de las bases relacionales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es un documento y cómo se agrupan. En la próxima lección vas a instalar MongoDB en tu compu con Docker y vas a guardar y leer tu primer documento desde la terminal.",
      },
    ],
    keyTakeaways: [
      "MongoDB es una base de datos de documentos: cada registro es un objeto con campos, listas y objetos anidados.",
      "Se organiza en bases de datos, colecciones y documentos; todo documento tiene un `_id` único.",
      "Lo que la app muestra junto conviene guardarlo junto, en el mismo documento.",
      "La flexibilidad no elimina el diseño: se decide según cómo la app lee y escribe.",
    ],
  },
  {
    slug: "mongodb-tu-entorno-docker-y-mongosh",
    title: "Tu entorno: Docker y mongosh",
    summary: "Levanta MongoDB en tu compu con Docker, conéctate con mongosh y guarda y lee tu primer documento. También qué es Atlas y cuándo usarlo.",
    skillId: "mongodb",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "levantar MongoDB en tu compu, conectarte con `mongosh` y guardar y leer tu primer documento.",
    blocks: [
      {
        type: "p",
        text: "Para aprender MongoDB necesitas un servidor de MongoDB corriendo y una forma de hablarle. Instalarlo «a mano» en tu sistema puede ser engorroso y cada compu es distinta. Hay un atajo que usan casi todos los equipos: Docker.",
      },
      {
        type: "term",
        term: "Contenedor (Docker)",
        definition: "un programa empaquetado con todo lo que necesita para funcionar, que arrancas con un comando y borras sin dejar rastros en tu compu.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un contenedor es como una cocina portátil que ya viene armada: la enchufas, cocinas y, cuando terminas, la guardas. No tienes que instalar un horno en tu casa. Tus datos, eso sí, se van con la cocina si la tiras sin guardarlos aparte.",
      },
      { type: "h2", text: "Levantar el servidor" },
      {
        type: "code",
        lang: "bash",
        code: `# Arranca MongoDB en segundo plano, en el puerto 27017
docker run -d --name mongo -p 27017:27017 \\
  -v mongo-datos:/data/db mongo:8.0

# Abre la shell de MongoDB dentro del contenedor
docker exec -it mongo mongosh`,
        caption: "La etiqueta fija la versión mayor; usa la misma que tu equipo tiene en producción.",
      },
      {
        type: "p",
        text: "El primer comando descarga la imagen oficial `mongo` y la arranca. `-p 27017:27017` expone el puerto por defecto de MongoDB en tu compu. `-v mongo-datos:/data/db` guarda los datos en un volumen, así no se pierden si borras el contenedor. El segundo comando abre la shell.",
      },
      {
        type: "term",
        term: "mongosh",
        definition: "la shell oficial de MongoDB: una terminal donde escribes comandos en JavaScript para consultar y modificar datos.",
      },
      {
        type: "check",
        question: "Borraste el contenedor con `docker rm -f mongo` y lo volviste a crear con el mismo comando. ¿Están tus datos?",
        options: [
          "No: al borrar el contenedor con `-f` se borra todo lo que creó, incluidos sus volúmenes.",
          "Sí, porque los datos se guardaron en el volumen `mongo-datos`, que sigue existiendo.",
          "Solo si el contenedor nuevo tiene otro nombre.",
        ],
        answer: 1,
        explanation: "El volumen vive fuera del contenedor. Sin `-v`, los datos estarían dentro del contenedor y desaparecerían con él. El nombre del contenedor no importa.",
      },
      { type: "h2", text: "Tu primer documento" },
      {
        type: "code",
        lang: "javascript",
        code: `use tienda
db.productos.insertOne({ sku: "LIB-001", titulo: "Dune", precio: 18.9, stock: 12 })
db.productos.findOne({ sku: "LIB-001" })
show collections`,
        caption: "Dentro de mongosh.",
      },
      {
        type: "p",
        text: "`use tienda` elige la base con la que vas a trabajar. `db` representa esa base y `db.productos` la colección. `insertOne` guarda un documento y `findOne` busca el primero que coincida con el filtro. `show collections` lista las colecciones.",
      },
      {
        type: "callout",
        tone: "info",
        text: "No tuviste que «crear» la base ni la colección: MongoDB las crea solas con la primera escritura. Es cómodo, pero un error de tipeo como `db.prodcutos` crea otra colección sin avisar.",
      },
      {
        type: "try",
        prompt: "Inserta dos productos más con `insertOne`, uno con un campo `autor` y otro sin él. Luego ejecuta `db.productos.find()`. ¿Qué ves?",
        answer: "Ves los tres documentos, cada uno con su propio `_id` generado. El que tiene `autor` lo muestra; los otros simplemente no tienen ese campo. MongoDB no rellena columnas vacías como haría una tabla.",
      },
      { type: "h2", text: "Atlas: MongoDB en la nube" },
      {
        type: "p",
        text: "En los equipos reales es muy común no instalar nada: se usa **MongoDB Atlas**, el servicio de la propia empresa MongoDB que te da un clúster gestionado en AWS, Azure o Google Cloud. Tiene un plan gratuito para aprender y planes pagos para producción.",
      },
      {
        type: "p",
        text: "Te conectas igual, con `mongosh` y una **cadena de conexión** que empieza con `mongodb+srv://`. Esa cadena incluye usuario y contraseña, así que trátala como un secreto: nunca la subas a un repositorio.",
      },
      {
        type: "term",
        term: "Cadena de conexión",
        definition: "un texto con la dirección del servidor, el usuario y las opciones, por ejemplo `mongodb://localhost:27017/tienda`. La usan mongosh y tu app para conectarse.",
      },
      {
        type: "check",
        question: "Un compañero pegó la cadena de conexión de Atlas con la contraseña en el `README` del proyecto público. ¿Qué es lo correcto?",
        options: [
          "Nada: como la base está en la nube, nadie puede conectarse sin pasar primero por tu app.",
          "Quitarla del README con un nuevo commit, así deja de estar visible para quien entre al repositorio.",
          "Cambiar la contraseña de ese usuario y guardar la cadena en variables de entorno o un gestor de secretos.",
        ],
        answer: 2,
        explanation: "Quitarla no alcanza: queda en el historial y alguien pudo copiarla. Hay que rotar la contraseña. Y la nube no protege por sí sola: con la cadena, cualquiera con acceso de red puede conectarse.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya guardaste documentos, pero hiciste trampa: escribiste el precio como un número cualquiera. En la próxima lección vas a ver qué tipos de datos guarda MongoDB y por qué elegir mal el tipo de una fecha o de un precio genera bugs difíciles de encontrar.",
      },
    ],
    keyTakeaways: [
      "Con Docker levantas MongoDB con un comando; usa un volumen para no perder los datos.",
      "`mongosh` es la shell oficial: `use` elige la base y `db.coleccion` apunta a una colección.",
      "Bases y colecciones se crean solas con la primera escritura, incluso con un error de tipeo.",
      "Atlas es MongoDB gestionado en la nube; su cadena de conexión es un secreto.",
    ],
  },
  {
    slug: "mongodb-bson-y-tipos-de-datos",
    title: "BSON: los tipos que importan",
    summary: "Qué es BSON y qué tipos usar para ids, fechas, dinero y enteros, y por qué mezclar tipos en un mismo campo rompe tus consultas.",
    skillId: "mongodb",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "elegir el tipo correcto para fechas, dinero, enteros e ids, y evitar el bug de mezclar tipos en un mismo campo.",
    blocks: [
      {
        type: "p",
        text: "Una tienda guarda la fecha de cada pedido como texto: `\"03/12/2026\"`. Un día alguien pide «los pedidos de diciembre, ordenados por fecha» y el resultado sale desordenado: el 10 de enero aparece antes que el 3 de diciembre. No hay ningún error en la consulta. El problema es el tipo de dato.",
      },
      {
        type: "term",
        term: "BSON",
        definition: "el formato en que MongoDB guarda los documentos por dentro. Se parece a JSON, pero es binario y tiene más tipos: fechas, decimales exactos, enteros de distintos tamaños e ids.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una caja de herramientas con compartimentos etiquetados. JSON solo tiene «número», «texto», «verdadero/falso», «lista» y «objeto». BSON agrega compartimentos específicos: uno para fechas, uno para dinero, uno para ids. Si guardas un tornillo en el compartimento de clavos, después no lo encuentras.",
      },
      { type: "h2", text: "Los tipos que vas a usar todos los días" },
      {
        type: "compare",
        caption: "Qué tipo usar para cada dato",
        columns: ["Ejemplo", "Tipo BSON", "En mongosh"],
        rows: [
          { label: "Identificador", values: ["`_id` de un documento", "ObjectId", "`ObjectId()`"] },
          { label: "Fechas y horas", values: ["Creado, vencimiento", "Date", "`new Date()`"] },
          { label: "Dinero", values: ["Precio, saldo", "Decimal128", "`Decimal128(\"18.90\")`"] },
          { label: "Enteros", values: ["Stock, edad", "Int32 / Int64", "`NumberInt(12)`"] },
          { label: "Números con coma", values: ["Peso, puntaje", "Double", "`4.5`"] },
        ],
      },
      {
        type: "p",
        text: "Las fechas `Date` se guardan como milisegundos desde 1970 en hora UTC (la hora universal, sin zona horaria), así que se ordenan y comparan bien. El texto `\"03/12/2026\"` se ordena letra por letra, como en un diccionario, y por eso fallaba el reporte.",
      },
      {
        type: "term",
        term: "Decimal128",
        definition: "un número decimal exacto. A diferencia de los números comunes con coma, no acumula errores de redondeo, por eso es el tipo correcto para dinero.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Con Double, la suma no da exacto
0.1 + 0.2                         // 0.30000000000000004

db.productos.insertOne({
  sku: "JUE-004",
  precio: Decimal128("42.00"),    // dinero exacto
  stock: NumberInt(3),            // entero
  creadoEn: new Date()            // fecha real, en UTC
})`,
      },
      {
        type: "check",
        question: "Guardas precios como Double y sumas miles de líneas de pedidos para la factura mensual. ¿Qué riesgo hay?",
        options: [
          "Ninguno: Double es el tipo numérico más preciso de BSON, por eso se usa para montos de dinero.",
          "Pequeños errores de redondeo que se acumulan y hacen que el total no cierre con el contable.",
          "Que MongoDB rechace la suma con un error de tipo, porque `$sum` solo acepta números enteros.",
        ],
        answer: 1,
        explanation: "Double representa en binario números como 0,1 de forma aproximada. En una sola cuenta casi no se nota, pero en miles de sumas aparecen centavos de diferencia. Decimal128 los guarda exactos.",
      },
      { type: "h2", text: "ObjectId: un id que trae su fecha" },
      {
        type: "p",
        text: "El `_id` que MongoDB genera es un `ObjectId` de 12 bytes. Los primeros 4 son la fecha y hora de creación en segundos. Por eso los ObjectId nuevos son aproximadamente crecientes y puedes saber cuándo se creó un documento con `getTimestamp()`.",
      },
      {
        type: "term",
        term: "ObjectId",
        definition: "el tipo de id que MongoDB genera por defecto: único, de 12 bytes, que empieza con la fecha de creación. Se ve como 24 caracteres entre números y letras de la «a» a la «f».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: el id llega desde la web como texto, `\"6752f1c2a4b8e3d1f0a1b2c3\"`, y buscas `{ _id: \"6752f1c2...\" }`. No encuentra nada, porque en la base es un ObjectId, no un string. Hay que convertirlo: `{ _id: new ObjectId(id) }`.",
      },
      { type: "h2", text: "Las consultas distinguen tipos" },
      {
        type: "p",
        text: "MongoDB compara valores según su tipo. `{ edad: 30 }` no encuentra documentos donde `edad` es el texto `\"30\"`. Si una parte de tu código guarda números y otra guarda textos en el mismo campo, las búsquedas y los ordenamientos se comportan de forma rara sin dar ningún error.",
      },
      {
        type: "try",
        prompt: "En mongosh, inserta `{ n: 5 }` y `{ n: \"5\" }` en una colección `pruebas`. Luego ejecuta `db.pruebas.find({ n: 5 })` y `db.pruebas.find({ n: { $type: \"string\" } })`. ¿Qué devuelve cada una?",
        answer: "La primera devuelve solo el documento numérico. La segunda, solo el de texto: `$type` filtra por tipo BSON y es la forma de encontrar documentos con el tipo equivocado para corregirlos.",
      },
      {
        type: "check",
        question: "Un formulario guarda la edad como texto y la app móvil como número. Ahora la consulta «mayores de 18» devuelve menos usuarios de los esperados. ¿Qué está pasando?",
        options: [
          "Los documentos con la edad como texto no cumplen `$gt: 18`: solo se comparan valores del mismo tipo.",
          "MongoDB tiene un límite de resultados por consulta y corta la respuesta al llegar a ese número.",
          "Falta un índice sobre `edad`: sin él, la consulta revisa solo una parte de los documentos.",
        ],
        answer: 0,
        explanation: "Un operador como `$gt` con un número solo compara contra números: los textos quedan afuera. Un índice cambia la velocidad, no los resultados. La solución es corregir los datos y exigir el tipo con validación de esquema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con los tipos claros, ya puedes buscar con criterio. En la próxima lección vas a escribir consultas con `find`: filtros con comparaciones, elegir qué campos vuelven, ordenar y limitar resultados.",
      },
    ],
    keyTakeaways: [
      "BSON es el formato interno de MongoDB y tiene más tipos que JSON.",
      "Usa `Date` para fechas, `Decimal128` para dinero y enteros para cantidades.",
      "Los `_id` generados son ObjectId: si llegan como texto, conviértelos antes de buscar.",
      "Las consultas distinguen tipos: mezclar números y textos en un campo provoca bugs silenciosos.",
    ],
  },
  {
    slug: "mongodb-buscar-documentos",
    title: "Buscar documentos: filtros, proyección y orden",
    summary: "Escribe consultas con find: filtros con operadores de comparación, proyección de campos, orden, límite y cómo funciona el cursor.",
    skillId: "mongodb",
    level: "principiante",
    minutes: 8,
    module: "Consultar y modificar datos",
    objective: "escribir un `find` con operadores de comparación, elegir los campos que vuelven, ordenar y limitar los resultados.",
    blocks: [
      {
        type: "p",
        text: "La portada de tu tienda tiene que mostrar «los libros con stock, de menos de 20 dólares, del más barato al más caro, solo los primeros 10». En una planilla harías filtros y ordenarías a mano. En MongoDB lo describes con una sola consulta.",
      },
      {
        type: "term",
        term: "Filtro",
        definition: "un documento que describe qué documentos quieres: `{ categoria: \"libros\" }` significa «los que tengan categoría libros». Un filtro vacío `{}` significa «todos».",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.productos.find(
  { categoria: "libros", stock: { $gt: 0 }, precio: { $lt: 20 } },  // filtro
  { _id: 0, titulo: 1, precio: 1 }                                 // proyección
).sort({ precio: 1 }).limit(10)`,
      },
      {
        type: "p",
        text: "El primer argumento es el filtro. `categoria: \"libros\"` pide igualdad. `{ $gt: 0 }` es un **operador**: una palabra que empieza con `$` y describe una condición, aquí «mayor que 0». Las tres condiciones del filtro se cumplen a la vez: es un Y implícito.",
      },
      { type: "h2", text: "Los operadores de comparación" },
      {
        type: "compare",
        caption: "Operadores para comparar un campo con un valor",
        columns: ["Operador", "Significa", "Ejemplo"],
        rows: [
          { label: "Igual", values: ["`$eq` (o el valor directo)", "igual a", "`{ estado: \"pagado\" }`"] },
          { label: "Distinto", values: ["`$ne`", "distinto de", "`{ estado: { $ne: \"cancelado\" } }`"] },
          { label: "Mayor", values: ["`$gt` / `$gte`", "mayor / mayor o igual", "`{ stock: { $gte: 1 } }`"] },
          { label: "Menor", values: ["`$lt` / `$lte`", "menor / menor o igual", "`{ precio: { $lte: 50 } }`"] },
        ],
      },
      {
        type: "p",
        text: "Para un rango, pones los dos operadores en el mismo campo: `{ precio: { $gte: 10, $lte: 50 } }` significa «entre 10 y 50, ambos incluidos». La `e` de `gte` y `lte` es de «equal»: incluye el borde.",
      },
      {
        type: "check",
        question: "Quieres los productos con precio desde 10 hasta 50, sin incluir el 50. ¿Qué filtro usas?",
        options: [
          "`{ precio: { $gt: 10, $lt: 50 } }`",
          "`{ precio: { $gte: 10, $lt: 50 } }`",
          "`{ precio: { $gte: 10 }, precio: { $lt: 50 } }`",
        ],
        answer: 1,
        explanation: "Desde 10 incluye el 10 (`$gte`) y sin el 50 es `$lt`. La tercera opción repite la clave `precio` en el mismo objeto: en JavaScript la segunda pisa a la primera y solo queda `$lt: 50`.",
      },
      { type: "h2", text: "Proyección: pedir solo lo que vas a usar" },
      {
        type: "term",
        term: "Proyección",
        definition: "el segundo argumento de `find`: dice qué campos devolver. `1` incluye un campo, `0` lo excluye. El `_id` viene siempre salvo que pongas `_id: 0`.",
      },
      {
        type: "p",
        text: "Si un producto tiene descripción larga, fotos y reseñas, y la portada solo muestra título y precio, traer todo desperdicia red y memoria. La proyección es gratis de escribir y en listados grandes se nota mucho.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No mezcles inclusiones y exclusiones en la misma proyección: `{ titulo: 1, fotos: 0 }` da error. La única excepción es `_id: 0`, que puedes combinar con inclusiones.",
      },
      { type: "h2", text: "Orden, límite y cursor" },
      {
        type: "p",
        text: "`.sort({ precio: 1 })` ordena de menor a mayor; con `-1`, de mayor a menor. `.limit(10)` corta en 10 resultados. `find` no devuelve todos los documentos de golpe: devuelve un **cursor**, que los va trayendo por tandas a medida que los recorres.",
      },
      {
        type: "term",
        term: "Cursor",
        definition: "un puntero a los resultados de una consulta que entrega los documentos de a tandas. En mongosh ves los primeros 20 y escribes `it` para ver más.",
      },
      {
        type: "try",
        prompt: "Escribe la consulta para «los 5 productos más caros de la categoría juegos, mostrando solo título y precio, sin `_id`».",
        answer: "`db.productos.find({ categoria: \"juegos\" }, { _id: 0, titulo: 1, precio: 1 }).sort({ precio: -1 }).limit(5)`. El orden `-1` pone primero los más caros y `limit` se aplica después de ordenar.",
      },
      {
        type: "check",
        question: "Ejecutas `find({ categoria: \"libros\" }).limit(3).sort({ precio: 1 })`. ¿Qué tres libros obtienes?",
        options: [
          "Tres libros cualquiera, ordenados entre sí por precio, porque `limit` se aplica antes que `sort`.",
          "Los tres más baratos: el servidor ordena antes de limitar, sin importar el orden en que encadenas los métodos.",
          "Un error de sintaxis, porque en el cursor `sort` tiene que ir siempre antes que `limit`.",
        ],
        answer: 1,
        explanation: "En un cursor de `find`, el servidor aplica siempre el orden antes que el límite. Igual conviene escribir `sort` antes de `limit` para que se lea como lo que hace.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora todas las condiciones se cumplían a la vez. En la próxima lección vas a combinar condiciones con «o», buscar dentro de objetos anidados y descubrir una trampa con los campos que no existen.",
      },
    ],
    keyTakeaways: [
      "`find(filtro, proyección)` devuelve un cursor con los documentos que cumplen el filtro.",
      "Las condiciones de un filtro se combinan con Y; los operadores como `$gt` empiezan con `$`.",
      "La proyección trae solo los campos necesarios: incluye con 1 o excluye con 0, sin mezclar.",
      "`sort` ordena y `limit` corta; el servidor siempre ordena antes de limitar.",
    ],
  },
  {
    slug: "mongodb-filtros-combinados-y-campos-anidados",
    title: "Filtros combinados y campos anidados",
    summary: "Combina condiciones con $or, $in y $and, consulta subdocumentos con notación de punto y distingue un valor null de un campo que no existe.",
    skillId: "mongodb",
    level: "principiante",
    minutes: 8,
    module: "Consultar y modificar datos",
    objective: "combinar condiciones con `$or` e `$in`, consultar subdocumentos con notación de punto y distinguir `null` de un campo ausente.",
    blocks: [
      {
        type: "p",
        text: "El equipo de soporte te pide «los pedidos pendientes o en preparación, de clientes de Chile». El estado puede tener uno de dos valores y el país está dentro del objeto `cliente`. Con lo que viste hasta ahora no alcanza: necesitas el «o» y una forma de entrar en objetos anidados.",
      },
      { type: "h2", text: "«O»: `$or` e `$in`" },
      {
        type: "code",
        lang: "javascript",
        code: `// Varios valores posibles para el MISMO campo: $in
db.pedidos.find({ estado: { $in: ["pendiente", "preparando"] } })

// Condiciones sobre campos DISTINTOS: $or
db.pedidos.find({ $or: [{ total: { $gte: 500 } }, { "cliente.vip": true }] })

// Lo contrario de $in
db.pedidos.find({ estado: { $nin: ["cancelado", "devuelto"] } })`,
      },
      {
        type: "p",
        text: "`$in` recibe una lista y coincide si el campo vale cualquiera de esos valores. `$or` recibe una lista de filtros completos y coincide si se cumple al menos uno. Si todas tus alternativas son sobre el mismo campo, `$in` es más corto y más claro.",
      },
      {
        type: "term",
        term: "Operador lógico",
        definition: "un operador que combina filtros enteros: `$or` (alguno), `$and` (todos), `$nor` (ninguno) y `$not` (niega una condición).",
      },
      {
        type: "check",
        question: "Quieres los productos de las categorías libros, juegos o música. ¿Cuál es la forma más clara?",
        options: [
          "`{ categoria: \"libros\", categoria: \"juegos\", categoria: \"musica\" }`",
          "`{ categoria: { $in: [\"libros\", \"juegos\", \"musica\"] } }`",
          "`{ $and: [{ categoria: \"libros\" }, { categoria: \"juegos\" }, { categoria: \"musica\" }] }`",
        ],
        answer: 1,
        explanation: "`$in` expresa «cualquiera de estos valores». La primera repite la clave y solo queda la última. La tercera pide que la categoría sea las tres cosas a la vez, imposible: no devuelve nada.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "¿Cuándo hace falta `$and` explícito? Casi nunca: el filtro ya es un Y. Se usa cuando necesitas dos `$or` en el mismo filtro, porque no puedes repetir la clave `$or`: `{ $and: [{ $or: [...] }, { $or: [...] }] }`.",
      },
      { type: "h2", text: "Entrar en objetos: notación de punto" },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una dirección postal: país, ciudad, calle. Para llegar al país del cliente dentro de un pedido escribes el camino con puntos: `\"cliente.direccion.pais\"`. Cada punto es «entrar a la siguiente caja».",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// ✔ Busca dentro del subdocumento (las comillas son obligatorias)
db.pedidos.find({ "cliente.direccion.pais": "CL", estado: "pendiente" })

// ✘ Igualdad con el subdocumento ENTERO: exige exactamente esos campos y en ese orden
db.pedidos.find({ cliente: { direccion: { pais: "CL" } } })`,
      },
      {
        type: "p",
        text: "La notación de punto compara solo el campo que te interesa. En cambio, `{ cliente: { ... } }` compara el objeto completo: si el cliente tiene además nombre y email, o los campos están en otro orden, no coincide. Es un error muy común y no da ningún aviso.",
      },
      {
        type: "term",
        term: "Subdocumento",
        definition: "un objeto guardado dentro de un documento, como `cliente` dentro de un pedido. Se consulta campo por campo con notación de punto.",
      },
      { type: "h2", text: "La trampa de `null` y los campos ausentes" },
      {
        type: "p",
        text: "En MongoDB un campo puede valer `null` o directamente no existir. El filtro `{ telefono: null }` encuentra **las dos cosas**: los que tienen `telefono: null` y los que no tienen el campo. Si necesitas separarlos, usa `$exists` o `$type`.",
      },
      {
        type: "compare",
        caption: "Tres filtros parecidos que devuelven cosas distintas",
        columns: ["Filtro", "Encuentra"],
        rows: [
          { label: "Null o ausente", values: ["`{ telefono: null }`", "valor null y campo ausente"] },
          { label: "Solo ausente", values: ["`{ telefono: { $exists: false } }`", "solo los que no tienen el campo"] },
          { label: "Solo null", values: ["`{ telefono: { $type: \"null\" } }`", "solo los que tienen el valor null"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe el filtro para «clientes de México o Colombia (campo `direccion.pais`) que tengan el campo `email`».",
        answer: "`{ \"direccion.pais\": { $in: [\"MX\", \"CO\"] }, email: { $exists: true } }`. El `$in` resuelve el «o» sobre el mismo campo y la segunda condición se combina con Y.",
      },
      {
        type: "check",
        question: "Una campaña debe escribir a los clientes que **todavía no cargaron** su teléfono. Algunos documentos tienen `telefono: null` porque lo borraron. ¿Qué filtro usas si solo quieres a los que nunca lo cargaron?",
        options: [
          "`{ telefono: null }`",
          "`{ telefono: { $exists: false } }`",
          "`{ telefono: { $ne: null } }`",
        ],
        answer: 1,
        explanation: "`{ telefono: null }` también trae a los que tienen el valor null. `$exists: false` trae solo los que no tienen el campo. `$ne: null` es lo contrario: los que sí tienen un teléfono.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Te falta un tipo de campo con reglas propias: los arrays. En la próxima lección vas a buscar dentro de listas de etiquetas y de líneas de pedido, y vas a ver la trampa que más confunde a quien empieza.",
      },
    ],
    keyTakeaways: [
      "`$in` elige entre varios valores de un mismo campo; `$or` combina filtros sobre campos distintos.",
      "La notación de punto (`\"cliente.pais\"`) consulta un campo dentro de un subdocumento.",
      "Comparar un subdocumento entero exige los mismos campos en el mismo orden: casi nunca es lo que quieres.",
      "`{ campo: null }` trae null y ausentes; usa `$exists` o `$type` para separarlos.",
    ],
  },
  {
    slug: "mongodb-consultas-sobre-arrays",
    title: "Consultas sobre arrays y $elemMatch",
    summary: "Consulta arrays de valores y de subdocumentos con $all, $size y $elemMatch, y evita las condiciones que se cumplen con elementos distintos.",
    skillId: "mongodb",
    level: "principiante",
    minutes: 9,
    module: "Consultar y modificar datos",
    objective: "consultar arrays de valores y de subdocumentos sin caer en la trampa de las condiciones que cumplen elementos distintos.",
    blocks: [
      {
        type: "p",
        text: "Cada producto tiene una lista de etiquetas, `tags: [\"clasico\", \"oferta\"]`, y cada pedido una lista de líneas. Marketing pide «los pedidos donde alguien compró 2 o más Catan». Escribes una consulta que parece correcta y te devuelve pedidos con un solo Catan. ¿Qué pasó?",
      },
      {
        type: "term",
        term: "Array",
        definition: "una lista de valores dentro de un campo, como `[\"clasico\", \"oferta\"]` o una lista de objetos con las líneas de un pedido.",
      },
      { type: "h2", text: "Arrays de valores simples" },
      {
        type: "p",
        text: "Cuando el campo es un array, una igualdad normal busca **dentro** de la lista: `{ tags: \"clasico\" }` encuentra los productos donde algún elemento vale `\"clasico\"`. Lo mismo con `$in`: coincide si algún elemento es alguno de los valores.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.productos.find({ tags: "clasico" })                          // contiene "clasico"
db.productos.find({ tags: { $in: ["clasico", "oferta"] } })    // contiene alguno
db.productos.find({ tags: { $all: ["clasico", "oferta"] } })   // contiene los dos
db.productos.find({ tags: { $size: 2 } })                      // tiene exactamente 2
db.productos.find({ tags: ["clasico", "oferta"] })             // array idéntico, en ese orden`,
      },
      {
        type: "check",
        question: "Quieres los productos etiquetados a la vez como `\"clasico\"` y `\"oferta\"`, en cualquier orden y aunque tengan más etiquetas. ¿Qué usas?",
        options: [
          "`{ tags: [\"clasico\", \"oferta\"] }`",
          "`{ tags: { $all: [\"clasico\", \"oferta\"] } }`",
          "`{ tags: { $in: [\"clasico\", \"oferta\"] } }`",
        ],
        answer: 1,
        explanation: "`$all` exige que estén todos los valores, sin importar el orden ni los demás. La primera exige el array exacto y en ese orden. `$in` se conforma con uno solo.",
      },
      { type: "h2", text: "La trampa: condiciones que cumplen elementos distintos" },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina que preguntas en un curso: «¿hay alguien que sea de Lima?» y «¿hay alguien de 30 años?». Que las dos respuestas sean «sí» no significa que haya **una misma persona** de Lima con 30 años. Con arrays de objetos, MongoDB responde esas dos preguntas por separado, salvo que le pidas lo contrario.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// ⚠ ALGUNA línea es Catan y ALGUNA línea tiene cantidad >= 2 (pueden ser distintas)
db.pedidos.find({ "lineas.sku": "JUE-004", "lineas.cantidad": { $gte: 2 } })

// ✔ La MISMA línea es Catan y tiene cantidad >= 2
db.pedidos.find({
  lineas: { $elemMatch: { sku: "JUE-004", cantidad: { $gte: 2 } } }
})`,
      },
      {
        type: "term",
        term: "$elemMatch",
        definition: "un operador que exige que un mismo elemento del array cumpla todas las condiciones que le pasas, en lugar de repartirlas entre elementos.",
      },
      {
        type: "p",
        text: "Un pedido con una línea de 1 Catan y otra línea de 3 libros cumple la primera consulta: hay una línea de Catan y hay una línea con cantidad 3. Por eso marketing veía pedidos de más. Con `$elemMatch`, las dos condiciones se evalúan sobre cada línea por separado.",
      },
      {
        type: "diagram",
        caption: "Sin $elemMatch, cada condición puede cumplirse en una línea distinta del mismo pedido.",
        layout: "flow",
        nodes: [
          { label: "Pedido", sub: "dos líneas" },
          { label: "Línea 1", sub: "Catan, cantidad 1" },
          { label: "Línea 2", sub: "Dune, cantidad 3" },
          { label: "¿Coincide?", sub: "sin $elemMatch: sí · con: no", highlight: true },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Regla práctica: si pones **una sola** condición sobre un array de objetos, la notación de punto alcanza. Si pones **dos o más** que deben cumplirse en el mismo elemento, usa `$elemMatch`.",
      },
      { type: "h2", text: "Comparar dos campos del mismo documento" },
      {
        type: "p",
        text: "A veces la condición no es contra un valor fijo sino contra otro campo: «productos cuyo stock está por debajo de su stock mínimo». Para eso existe `$expr`, que permite usar expresiones donde `\"$stock\"` significa «el valor del campo stock de este documento».",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.productos.find({ $expr: { $lt: ["$stock", "$stockMinimo"] } })`,
      },
      {
        type: "try",
        prompt: "Escribe la consulta para «pedidos que tengan alguna línea con precio mayor a 100 y cantidad mayor a 1 en esa misma línea».",
        answer: "`db.pedidos.find({ lineas: { $elemMatch: { precio: { $gt: 100 }, cantidad: { $gt: 1 } } } })`. Son dos condiciones que deben cumplirse en la misma línea, así que va `$elemMatch`.",
      },
      {
        type: "check",
        question: "¿Cuál de estas consultas **no** necesita `$elemMatch` para ser correcta?",
        options: [
          "Pedidos con alguna línea del SKU `LIB-001`.",
          "Pedidos con una línea del SKU `LIB-001` con cantidad mayor a 2.",
          "Alumnos con alguna nota de Matemática mayor a 8 (`notas: [{ materia, valor }]`).",
        ],
        answer: 0,
        explanation: "Con una sola condición, `{ \"lineas.sku\": \"LIB-001\" }` basta. Las otras dos combinan dos condiciones que deben cumplirse en el mismo elemento: necesitan `$elemMatch`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer todo tipo de documentos. Practica escribiendo el filtro del catálogo y, si quieres un desafío, programando tu propio motor de filtros. En la próxima lección pasas a modificar datos: actualizar campos y borrar documentos sin accidentes.",
      },
    ],
    keyTakeaways: [
      "Una igualdad sobre un array busca dentro de la lista: coincide si algún elemento vale eso.",
      "`$all` exige todos los valores, `$size` una longitud exacta y `$in` alguno de los valores.",
      "Con varias condiciones sobre un array de objetos, usa `$elemMatch` para que se cumplan en el mismo elemento.",
      "`$expr` compara campos del mismo documento, como el stock con el stock mínimo.",
    ],
    practice: ["mongodb-filtro-de-catalogo", "mongodb-mini-query-matcher"],
  },
  {
    slug: "mongodb-actualizar-y-borrar",
    title: "Actualizar y borrar sin sorpresas",
    summary: "Modifica documentos con $set, $inc y $unset, descuenta stock de forma atómica, revisa el resultado de cada escritura y borra sin arrasar la colección.",
    skillId: "mongodb",
    level: "principiante",
    minutes: 8,
    module: "Consultar y modificar datos",
    objective: "modificar campos con operadores de actualización, descontar stock de forma atómica y borrar documentos sin arrasar la colección.",
    blocks: [
      {
        type: "p",
        text: "Quedan 3 unidades de Catan y dos clientes compran 2 cada uno al mismo tiempo. Si tu app lee el stock, resta en el código y guarda el resultado, los dos leen «3», los dos guardan «1» y vendiste 4 juegos que no tenías. Actualizar bien es más que cambiar un número.",
      },
      {
        type: "term",
        term: "Operador de actualización",
        definition: "una instrucción que empieza con `$` y dice cómo cambiar un documento: `$set` pone un valor, `$inc` suma, `$unset` quita un campo.",
      },
      { type: "h2", text: "Cambiar campos con `updateOne` y `updateMany`" },
      {
        type: "code",
        lang: "javascript",
        code: `db.productos.updateOne(
  { sku: "LIB-001" },                                         // a quién
  { $set: { precio: 15.5, actualizadoEn: new Date() },       // qué cambiar
    $unset: { descuentoViejo: "" } }
)
db.productos.updateMany({ categoria: "libros" }, { $inc: { vistas: 1 } })`,
      },
      {
        type: "p",
        text: "Las dos funciones reciben un filtro y un documento con operadores. `updateOne` modifica el primer documento que coincide; `updateMany`, todos. Los campos que no mencionas quedan como estaban.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`replaceOne(filtro, nuevoDocumento)` reemplaza el documento **entero**: todo lo que no esté en el nuevo se pierde. Si solo quieres cambiar un campo, usa `updateOne` con `$set`.",
      },
      {
        type: "check",
        question: "Ejecutas `db.productos.replaceOne({ sku: \"LIB-001\" }, { precio: 15 })`. ¿Cómo queda el documento?",
        options: [
          "Igual que antes, con el precio cambiado a 15 y el resto de los campos intactos.",
          "Solo con `_id` y `precio: 15`: el título, el stock y lo demás se perdieron.",
          "Da error porque `replaceOne` necesita un operador como `$set` en el segundo argumento.",
        ],
        answer: 1,
        explanation: "`replaceOne` no da error sin operadores: los espera así. Conserva el `_id` y reemplaza todo lo demás. Es un error clásico para quien quería un `$set`.",
      },
      { type: "h2", text: "Atómico: comprobar y cambiar en un solo paso" },
      {
        type: "term",
        term: "Operación atómica",
        definition: "una operación que ocurre entera o no ocurre, sin que nadie vea ni modifique el documento a mitad de camino.",
      },
      {
        type: "p",
        text: "Toda actualización sobre **un** documento es atómica. La solución al problema del Catan es poner la condición en el filtro y la resta en la actualización. El servidor comprueba y descuenta en el mismo paso, así que dos compras simultáneas no pueden pisarse.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `const r = db.productos.updateOne(
  { sku: "JUE-004", stock: { $gte: 2 } },   // solo si alcanza
  { $inc: { stock: -2 } }
)
r.matchedCount    // 1 si había stock suficiente, 0 si no
r.modifiedCount   // documentos realmente cambiados`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la caja de un supermercado con un solo cajero para ese producto: cada cliente pasa de a uno, el cajero mira si quedan unidades y las entrega en el mismo movimiento. Nunca dos clientes se llevan la misma unidad.",
      },
      {
        type: "p",
        text: "Revisa siempre el resultado. Si `matchedCount` es 0, no había stock: tu app debe decirle al cliente «sin unidades», no confirmar la compra. Ignorar ese número es cómo nacen los pedidos fantasma.",
      },
      { type: "h2", text: "Borrar" },
      {
        type: "code",
        lang: "javascript",
        code: `db.sesiones.deleteMany({ expiraEn: { $lt: new Date() } })   // las vencidas
db.productos.deleteOne({ sku: "LIB-002" })                   // una sola`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`deleteMany({})` y `updateMany({}, ...)` con filtro vacío afectan a **toda** la colección. En el código de tu app, un parámetro que llega vacío puede armar ese filtro sin querer: valida que el filtro tenga al menos una condición antes de borrar.",
      },
      {
        type: "try",
        prompt: "Escribe una actualización que marque como `\"vencido\"` el campo `estado` de todos los cupones cuya fecha `venceEn` ya pasó y que todavía estén `\"activo\"`.",
        answer: "`db.cupones.updateMany({ estado: \"activo\", venceEn: { $lt: new Date() } }, { $set: { estado: \"vencido\" } })`. El filtro limita a los activos vencidos, y `modifiedCount` te dice cuántos cambiaste.",
      },
      {
        type: "check",
        question: "En tu API, el endpoint de borrar recibe `sku` por parámetro y ejecuta `deleteMany({ sku: req.query.sku })`. Alguien lo llama sin el parámetro. ¿Qué puede pasar?",
        options: [
          "Nada: si el valor es `undefined`, MongoDB ignora el filtro y no borra ningún documento.",
          "Puede borrar documentos que no querías, incluso toda la colección.",
          "MongoDB pide confirmación antes de borrar muchos documentos.",
        ],
        answer: 1,
        explanation: "Según el driver o el ODM, la clave con `undefined` se descarta (queda `{}`: todos los documentos) o se envía como `null` (borra los que no tienen `sku`). MongoDB no pide confirmación. Valida los parámetros y usa `deleteOne` cuando esperas uno solo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Falta modificar arrays sin reescribirlos, crear un documento si no existe y mandar miles de cambios de una vez. Eso viene en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`updateOne` y `updateMany` cambian solo lo que indican sus operadores; `replaceOne` reemplaza todo.",
      "Una actualización sobre un documento es atómica: pon la condición en el filtro y el cambio en el update.",
      "Revisa `matchedCount` y `modifiedCount`: un 0 es un caso de negocio, no un detalle.",
      "Un filtro vacío afecta a toda la colección; valida los parámetros antes de borrar o actualizar.",
    ],
  },
  {
    slug: "mongodb-arrays-upserts-y-escrituras-en-lote",
    title: "Arrays, upserts y escrituras en lote",
    summary: "Agrega y quita elementos de arrays con $push, $addToSet y $pull, usa upsert y findOneAndUpdate, y carga miles de cambios con bulkWrite.",
    skillId: "mongodb",
    level: "principiante",
    minutes: 8,
    module: "Consultar y modificar datos",
    objective: "agregar y quitar elementos de arrays, usar upsert y `findOneAndUpdate`, y aplicar miles de cambios de una vez con `bulkWrite`.",
    blocks: [
      {
        type: "p",
        text: "Un cliente marca un producto como favorito. Otro lo desmarca. Cada noche llega un archivo del proveedor con 20.000 precios nuevos. Si para cada cosa lees el documento, cambias el array en tu código y lo vuelves a guardar entero, la app se vuelve lenta y aparecen datos pisados.",
      },
      { type: "h2", text: "Modificar arrays en el servidor" },
      {
        type: "code",
        lang: "javascript",
        code: `// Agregar sin duplicar
db.usuarios.updateOne({ _id: uid }, { $addToSet: { favoritos: "LIB-001" } })
// Quitar todos los elementos que coinciden
db.usuarios.updateOne({ _id: uid }, { $pull: { favoritos: "LIB-001" } })
// Agregar al final y quedarse con los últimos 10
db.usuarios.updateOne({ _id: uid },
  { $push: { vistos: { $each: ["JUE-004"], $slice: -10 } } })`,
      },
      {
        type: "p",
        text: "`$push` agrega siempre, aunque el valor ya esté. `$addToSet` agrega solo si no estaba, ideal para favoritos o etiquetas. `$pull` quita los elementos que coinciden. Con `$each` y `$slice` puedes agregar varios y recortar la lista para que no crezca sin fin.",
      },
      {
        type: "check",
        question: "Un usuario toca dos veces seguidas «agregar a favoritos» por un problema de red. ¿Qué operador evita que el producto quede repetido?",
        options: ["`$push`", "`$addToSet`", "`$set` con el array completo"],
        answer: 1,
        explanation: "`$addToSet` no agrega un valor que ya existe, así que repetir la operación no cambia nada. `$push` lo duplicaría. `$set` con el array completo funciona, pero puede pisar cambios hechos desde otro dispositivo.",
      },
      {
        type: "p",
        text: "Para cambiar **un elemento concreto** de un array de objetos, usas `arrayFilters`: le das un nombre al elemento (`l`) y una condición para elegirlo. Así cambias la cantidad de la línea de Catan sin tocar las demás.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.pedidos.updateOne(
  { numero: "PED-2026-000142" },
  { $set: { "lineas.$[l].cantidad": 3 } },
  { arrayFilters: [{ "l.sku": "JUE-004" }] }
)`,
      },
      { type: "h2", text: "Upsert: actualizar o crear" },
      {
        type: "term",
        term: "Upsert",
        definition: "mezcla de «update» e «insert»: si existe un documento que coincide con el filtro lo actualiza; si no, lo crea.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// Contador de visitas por día: crea el documento la primera vez
db.visitas.updateOne(
  { pagina: "/ofertas", dia: "2026-12-19" },
  { $inc: { total: 1 } },
  { upsert: true }
)`,
      },
      {
        type: "p",
        text: "Sin upsert tendrías que preguntar «¿existe?» y después decidir, y entre las dos cosas otro pedido podría crear el mismo documento. Con upsert es un solo paso. Para que no se dupliquen documentos bajo mucha concurrencia, conviene un índice único sobre los campos del filtro, que verás más adelante.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "`findOneAndUpdate` hace lo mismo que `updateOne` pero te devuelve el documento. Con `returnDocument: \"after\"` obtienes la versión ya modificada: útil para tomar la próxima tarea de una cola o el siguiente número de factura.",
      },
      { type: "h2", text: "Muchos cambios de una vez: `bulkWrite`" },
      {
        type: "callout",
        tone: "analogy",
        text: "Mandar 20.000 actualizaciones una por una es como ir al supermercado 20.000 veces a comprar un producto cada vez. `bulkWrite` es ir una vez con el carrito lleno: el trabajo es el mismo, pero te ahorras todos los viajes.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `db.productos.bulkWrite([
  { updateOne: { filter: { sku: "LIB-001" }, update: { $set: { precio: 17 } } } },
  { updateOne: { filter: { sku: "JUE-004" }, update: { $set: { precio: 40 } } } },
  { deleteOne: { filter: { sku: "LIB-099" } } }
], { ordered: false })`,
      },
      {
        type: "p",
        text: "Cada elemento es una operación. Con `ordered: false`, si una falla, el servidor sigue con las demás y te informa al final cuáles fallaron. Con el valor por defecto, `ordered: true`, se detiene en el primer error.",
      },
      {
        type: "try",
        prompt: "Llega un archivo con 5.000 productos: algunos ya existen y otros son nuevos. ¿Cómo combinarías lo que viste para cargarlos en una sola llamada?",
        answer: "Un `bulkWrite` con una operación `updateOne` por producto, filtro por `sku`, `$set` con los datos nuevos y `upsert: true`. Los que existen se actualizan, los nuevos se crean, y todo viaja en pocas idas y vueltas. Con `ordered: false`, un producto con error no frena al resto.",
      },
      {
        type: "check",
        question: "Cargas 10.000 precios con `bulkWrite` y el registro 37 tiene un error. Quieres que se apliquen todos los demás. ¿Qué opción usas?",
        options: [
          "`ordered: true`, el valor por defecto, que salta el registro con error y sigue con los demás.",
          "`ordered: false`, para que siga con el resto y reporte los errores al final.",
          "Ninguna: `bulkWrite` siempre se detiene en el primer error.",
        ],
        answer: 1,
        explanation: "Con `ordered: false` el servidor sigue y además puede paralelizar. Con el valor por defecto se detiene en el 37 y los 9.963 siguientes no se aplican.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya dominas leer y escribir. Ahora viene la decisión que más impacto tiene en MongoDB: cómo repartir tus datos entre documentos y colecciones. ¿Las reseñas van dentro del producto o aparte?",
      },
    ],
    keyTakeaways: [
      "`$addToSet` agrega sin duplicar, `$push` agrega siempre y `$pull` quita lo que coincide.",
      "`arrayFilters` cambia un elemento concreto de un array de objetos sin tocar los demás.",
      "Upsert actualiza o crea en un solo paso; `findOneAndUpdate` además devuelve el documento.",
      "`bulkWrite` agrupa miles de operaciones; con `ordered: false` sigue ante errores.",
    ],
  },
];

export default lessons;
