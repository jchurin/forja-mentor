import type { Lesson } from "../../types";

/** Elasticsearch, parte A: primeros pasos y modelado de datos (lecciones 1–8). Plan: docs/curriculum/elasticsearch.md */
const lessons: Lesson[] = [
  // ───────────────────────────── 1 ─────────────────────────────
  {
    slug: "elasticsearch-que-es-y-cuando-usarlo",
    title: `Qué es Elasticsearch y qué problema resuelve`,
    summary: `Por qué un buscador hecho con LIKE se queda corto, qué es un motor de búsqueda y cuándo conviene usar Elasticsearch (y cuándo no).`,
    skillId: "elasticsearch",
    level: "principiante",
    minutes: 7,
    module: `Primeros pasos`,
    objective: `explicar por qué un buscador con \`LIKE\` se queda corto, qué es un motor de búsqueda y cuándo conviene (y cuándo no) usar Elasticsearch.`,
    blocks: [
      {
        type: "p",
        text: `Imagina que trabajas en una tienda online de ropa deportiva. Un cliente escribe «zapatiyas trail» en el buscador. El producto existe y se llama «Zapatillas de Trail X», pero la búsqueda devuelve cero resultados y el cliente se va a otra tienda.`,
      },
      {
        type: "p",
        text: `El buscador estaba hecho con una consulta SQL del tipo \`WHERE name LIKE '%zapatiyas trail%'\`. Esa consulta busca exactamente esos caracteres, en ese orden. No entiende errores de tipeo, no sabe que «Trail» y «trail» son la misma palabra y no tiene idea de qué resultado es mejor que otro.`,
      },
      {
        type: "check",
        question: `Con la consulta \`LIKE '%zapatillas trail%'\`, ¿cuál de estos productos NO aparecería, aunque es justo lo que el cliente busca?`,
        options: [
          `«zapatillas trail pro»`,
          `«Zapatillas de Trail X»`,
          `«oferta: zapatillas trail»`,
        ],
        answer: 1,
        explanation: `\`LIKE\` busca la secuencia exacta «zapatillas trail». En «Zapatillas de Trail X» hay una palabra en medio y otras mayúsculas, así que no coincide. Un motor de búsqueda trata cada palabra por separado y sin importar mayúsculas.`,
      },
      { type: "h2", text: `Qué hace distinto a un motor de búsqueda` },
      {
        type: "term",
        term: `Motor de búsqueda`,
        definition: `un programa especializado en encontrar textos parecidos a lo que alguien escribió y ordenarlos del más útil al menos útil, en milisegundos, aunque haya millones.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Buscar con \`LIKE\` es como buscar una palabra en una biblioteca leyendo todos los libros página por página. Un motor de búsqueda es como el índice alfabético que aparece al final de un libro: alguien ya anotó, palabra por palabra, en qué páginas aparece cada una. Buscar se vuelve mirar una lista. La diferencia: ese índice lo arma Elasticsearch solo, cada vez que guardas algo.`,
      },
      {
        type: "p",
        text: `**Elasticsearch** es uno de los motores de búsqueda más usados del mundo. Es de código abierto, se usa a través de peticiones HTTP con JSON y puede repartir los datos entre varias máquinas para manejar volúmenes enormes.`,
      },
      {
        type: "term",
        term: "Documento",
        definition: `cada cosa que guardas en Elasticsearch, escrita como un objeto JSON: un producto, un pedido o una línea de log.`,
      },
      {
        type: "term",
        term: "Índice",
        definition: `un conjunto de documentos del mismo tipo, como «todos los productos». Se parece a una tabla de una base de datos.`,
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "sku": "sku-981",
  "name": "Zapatillas de Trail X",
  "price": 89.9,
  "tags": ["running", "trail"],
  "in_stock": true
}`,
        caption: `Un documento del índice products: un objeto JSON normal`,
      },
      {
        type: "p",
        text: `Cuando guardas este documento, Elasticsearch separa el nombre en palabras, las pasa a minúsculas y anota en qué documentos aparece cada una. Por eso, al buscar «trail zapatillas», encuentra el producto aunque el orden y las mayúsculas sean otros. Además le pone un puntaje a cada resultado para mostrar primero el más relevante.`,
      },
      {
        type: "term",
        term: "Relevancia",
        definition: `qué tan bien responde un documento a lo que se buscó. Elasticsearch la calcula como un número llamado score y ordena los resultados por él.`,
      },
      { type: "h2", text: `Para qué se usa en la vida real` },
      {
        type: "list",
        items: [
          `**Buscadores de productos y contenidos:** tiendas, apps de delivery, portales de empleo o de noticias, con filtros por precio, marca o fecha.`,
          `**Autocompletado:** sugerencias mientras escribes, como en la barra de búsqueda de una app de viajes.`,
          `**Logs y métricas:** guardar millones de líneas de log por día y buscar un error concreto en segundos.`,
          `**Búsqueda por significado:** encontrar «zapatillas para lluvia» aunque el producto diga «calzado impermeable».`,
        ],
      },
      {
        type: "try",
        prompt: `Piensa en dos apps que usas seguido y que tienen un buscador. ¿Qué hacen que un \`LIKE\` no podría hacer?`,
        answer: `Por ejemplo, una app de música encuentra la canción aunque escribas mal el nombre del artista; una tienda muestra primero los productos más relevantes y te deja filtrar por precio mientras te dice cuántos hay de cada marca. Tolerar errores, ordenar por relevancia y contar por categorías es justo lo que hace un motor de búsqueda.`,
      },
      { type: "h2", text: `Lo que no es: tu base de datos principal` },
      {
        type: "p",
        text: `Elasticsearch es excelente para buscar, pero no reemplaza a PostgreSQL o MySQL. No tiene transacciones que abarquen varios documentos y modificar muchas veces el mismo documento le cuesta caro. Lo habitual es guardar los datos «de verdad» en tu base principal y mandar una copia a Elasticsearch para buscar.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico de principiante: usar Elasticsearch como única base de datos de pedidos o pagos. Si algo sale mal, no tienes de dónde reconstruir los datos. Mantén la fuente de verdad en otra base y trata a Elasticsearch como una copia optimizada para buscar.`,
      },
      {
        type: "callout",
        tone: "info",
        text: `Vas a escuchar también hablar de **OpenSearch**: es un proyecto que nació como copia de una versión antigua de Elasticsearch. Lo básico de esta ruta funciona parecido en ambos, pero las funciones avanzadas difieren.`,
      },
      {
        type: "check",
        question: `Un equipo quiere usar Elasticsearch para guardar el saldo de las cuentas de un banco digital, que cambia con cada pago. ¿Qué les dirías?`,
        options: [
          `Que es buena idea, porque Elasticsearch es muy rápido y actualiza cada documento al instante.`,
          `Que el saldo debe vivir en una base transaccional; Elasticsearch puede tener una copia para buscar.`,
          `Que Elasticsearch solo sirve para logs y métricas, no para guardar datos de negocio de ningún tipo.`,
        ],
        answer: 1,
        explanation: `Un saldo necesita transacciones y se modifica constantemente: eso es terreno de una base como PostgreSQL. Elasticsearch sí sirve para datos de negocio, pero como copia para buscar, por ejemplo, «movimientos con la palabra supermercado del último mes».`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Basta de teoría por ahora. En la próxima lección vas a levantar Elasticsearch en tu computadora con Docker y a enviarle tus primeras peticiones.`,
      },
    ],
    keyTakeaways: [
      `Un \`LIKE\` busca caracteres exactos: no tolera errores ni ordena por relevancia.`,
      `Elasticsearch es un motor de búsqueda: guarda documentos JSON en índices y los encuentra por palabras en milisegundos.`,
      `Cada resultado lleva un score de relevancia, y los mejores salen primero.`,
      `No es tu base principal: guarda allí una copia de los datos para buscarlos.`,
    ],
  },

  // ───────────────────────────── 2 ─────────────────────────────
  {
    slug: "elasticsearch-tu-entorno-docker-y-kibana",
    title: `Tu entorno: Elasticsearch en Docker y Kibana`,
    summary: `Levanta Elasticsearch en tu computadora con Docker, conéctate con usuario y certificado y envía tus primeras peticiones desde curl o Kibana.`,
    skillId: "elasticsearch",
    level: "principiante",
    minutes: 7,
    module: `Primeros pasos`,
    objective: `levantar Elasticsearch en tu computadora, conectarte con usuario y certificado y enviar tus primeras peticiones.`,
    blocks: [
      {
        type: "p",
        text: `Para aprender Elasticsearch necesitas uno funcionando donde puedas probar sin miedo: crear índices, borrarlos, equivocarte. Instalarlo a mano en tu sistema es posible, pero deja restos y cuesta repetirlo igual en otra computadora.`,
      },
      {
        type: "term",
        term: `Contenedor (Docker)`,
        definition: `un paquete que trae un programa con todo lo que necesita para correr. Lo arrancas con un comando y lo borras sin dejar rastros en tu sistema.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Usar Docker es como alquilar una cocina equipada por horas en lugar de remodelar la tuya: llegas, cocinas, y al irte la dejas como estaba. Tu computadora queda limpia aunque pruebes diez versiones distintas.`,
      },
      { type: "h2", text: `Levantar un nodo con Docker` },
      {
        type: "code",
        lang: "bash",
        code: `# Un Elasticsearch de un solo nodo para desarrollo
docker run -d --name es01 -p 9200:9200 -m 2GB \\
  -e discovery.type=single-node \\
  -e ELASTIC_PASSWORD=cambia-esto \\
  docker.elastic.co/elasticsearch/elasticsearch:9.6.0

# Copia el certificado que Elasticsearch generó al arrancar
docker cp es01:/usr/share/elasticsearch/config/certs/http_ca.crt .

# Primera petición: ¿quién eres?
curl --cacert http_ca.crt -u elastic:cambia-esto https://localhost:9200`,
        caption: `Arrancar Elasticsearch 9 y hacerle la primera petición`,
      },
      {
        type: "p",
        text: `Línea por línea: \`-p 9200:9200\` abre el puerto por donde se habla con Elasticsearch; \`-m 2GB\` le pone un límite de memoria; \`discovery.type=single-node\` le dice que no busque compañeros; y \`ELASTIC_PASSWORD\` fija la contraseña del usuario administrador, llamado \`elastic\`.`,
      },
      {
        type: "term",
        term: "Nodo",
        definition: `un Elasticsearch en marcha, es decir, un proceso corriendo en una máquina. Varios nodos que trabajan juntos forman un clúster.`,
      },
      {
        type: "p",
        text: `Desde la versión 8, Elasticsearch arranca con la seguridad activada: pide usuario y contraseña y habla por HTTPS con un certificado propio. Por eso la petición usa \`https\`, \`-u\` para el usuario y \`--cacert\` para confiar en ese certificado. La respuesta es un JSON con el nombre del nodo y la versión.`,
      },
      {
        type: "check",
        question: `Lanzas \`curl http://localhost:9200\` y la conexión falla. ¿Qué es lo más probable?`,
        options: [
          `Que Elasticsearch no acepta peticiones de curl y solo responde a Kibana.`,
          `Que Elasticsearch espera HTTPS y credenciales, porque trae la seguridad activada.`,
          `Que el puerto correcto es el 80, porque 9200 solo se usa entre nodos del clúster.`,
        ],
        answer: 1,
        explanation: `Elasticsearch 8 y 9 activan TLS y autenticación por defecto. Hay que usar \`https://\`, pasar el usuario con \`-u\` y confiar en su certificado con \`--cacert\`.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `La etiqueta \`9.6.0\` es un ejemplo: usa la última versión 9.x que publique Elastic. Si prefieres un atajo, Elastic ofrece un script llamado start-local que levanta Elasticsearch y Kibana juntos para desarrollo; búscalo en su documentación.`,
      },
      { type: "h2", text: `Kibana: la consola para practicar` },
      {
        type: "term",
        term: "Kibana",
        definition: `la aplicación web oficial para usar Elasticsearch. Su herramienta Dev Tools es una consola donde escribes peticiones y ves las respuestas con colores y autocompletado.`,
      },
      {
        type: "p",
        text: `En esta ruta las peticiones se escriben como en la consola de Kibana: el método HTTP, la ruta y el cuerpo JSON debajo. Por ejemplo, \`GET /_cluster/health\`. Con curl es lo mismo: el método va en \`-X\`, la ruta en la URL y el cuerpo en \`-d\`.`,
      },
      {
        type: "code",
        lang: "json",
        code: `GET /_cluster/health

# Respuesta (resumida)
{
  "cluster_name": "docker-cluster",
  "status": "green",
  "number_of_nodes": 1
}`,
        caption: `La salud del clúster: el primer comando que conviene conocer`,
      },
      {
        type: "try",
        prompt: `Con tu nodo andando, pide \`GET /\` y busca en la respuesta el número de versión. Después crea un índice vacío con \`PUT /prueba\` y vuelve a pedir \`GET /_cluster/health\`. ¿Cambió el color?`,
        answer: `Probablemente pase a \`yellow\` (amarillo). Por defecto un índice pide una copia de respaldo de sus datos, y esa copia no puede vivir en el mismo nodo que el original. Con un solo nodo, la copia queda sin lugar. En tu computadora es normal; en producción significaría que no tienes respaldo. Lo verás a fondo en la próxima lección sobre nodos.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Verás tutoriales que desactivan la seguridad para «simplificar». Si lo haces en tu computadora para un experimento, que sea solo ahí. Un Elasticsearch sin contraseña accesible desde internet es una de las causas más comunes de filtraciones de datos.`,
      },
      {
        type: "check",
        question: `Una compañera dice: «En mi Elasticsearch local el clúster está amarillo, algo está roto». ¿Qué le respondes?`,
        options: [
          `Que borre el contenedor y empiece de cero, porque el índice quedó a medio crear.`,
          `Que con un solo nodo es normal: las copias de respaldo no tienen dónde ubicarse.`,
          `Que amarillo significa que se perdieron datos originales y hay que restaurar un respaldo.`,
        ],
        answer: 1,
        explanation: `Amarillo significa que los datos originales están todos disponibles, pero faltan copias de respaldo. Con un nodo no hay otro lugar donde ponerlas. Rojo sí sería grave: faltarían datos originales.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Ya tienes dónde practicar. En la próxima lección vas a guardar, leer, actualizar y borrar documentos, y vas a descubrir por qué una búsqueda tarda hasta un segundo en ver lo que acabas de guardar.`,
      },
    ],
    keyTakeaways: [
      `Con Docker levantas un Elasticsearch de prueba en un comando y lo borras sin dejar rastros.`,
      `La seguridad viene activada: HTTPS, usuario \`elastic\` y un certificado propio.`,
      `Kibana Dev Tools es la consola cómoda para escribir peticiones; curl sirve igual.`,
      `Con un solo nodo el clúster queda amarillo: faltan copias de respaldo, no datos.`,
    ],
  },

  // ───────────────────────────── 3 ─────────────────────────────
  {
    slug: "elasticsearch-documentos-e-indices-con-la-api-rest",
    title: `Documentos e índices con la API REST`,
    summary: `Crea, lee, actualiza y borra documentos con la API REST, y entiende por qué una búsqueda tarda hasta un segundo en ver los cambios.`,
    skillId: "elasticsearch",
    level: "principiante",
    minutes: 8,
    module: `Primeros pasos`,
    objective: `crear, leer, actualizar y borrar documentos y explicar por qué una búsqueda tarda hasta un segundo en ver lo nuevo.`,
    blocks: [
      {
        type: "p",
        text: `Tu tienda tiene un catálogo de productos y quieres que Elasticsearch lo conozca. Necesitas cuatro operaciones básicas: guardar un producto nuevo, leerlo, cambiarle el precio y borrarlo cuando se descontinúa. En Elasticsearch, todo eso se hace con peticiones HTTP.`,
      },
      {
        type: "term",
        term: `API REST`,
        definition: `una forma de hablar con un programa enviando peticiones HTTP (GET para leer, PUT o POST para guardar, DELETE para borrar) a direcciones que nombran cada cosa.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un archivero con carpetas. La dirección \`/products/_doc/sku-981\` dice «en el cajón products, la ficha sku-981». El método HTTP dice qué haces con esa ficha: mirarla (GET), guardarla (PUT) o tirarla (DELETE).`,
      },
      { type: "h2", text: `Las cuatro operaciones` },
      {
        type: "code",
        lang: "json",
        code: `# Guardar (o reemplazar) con un id propio
PUT /products/_doc/sku-981
{ "name": "Zapatillas de Trail X", "price": 89.9 }

# Leer por id
GET /products/_doc/sku-981

# Cambiar solo el precio
POST /products/_update/sku-981
{ "doc": { "price": 79.9 } }

# Borrar
DELETE /products/_doc/sku-981`,
        caption: `Crear, leer, actualizar y borrar un documento`,
      },
      {
        type: "p",
        text: `Si no tienes un id propio, usa \`POST /products/_doc\` y Elasticsearch inventa uno. Si el índice \`products\` no existe, la primera escritura lo crea sola. Es cómodo para probar, pero en un proyecto real conviene crearlo antes y decir qué tipo tiene cada campo; lo harás en unas lecciones.`,
      },
      {
        type: "p",
        text: `Al leer, la respuesta trae metadatos: \`_index\` (dónde está), \`_id\` (cómo se llama) y \`_source\`, que es el JSON original tal como lo enviaste. Las búsquedas también devuelven \`_source\`, así que lo que guardas es lo que muestras.`,
      },
      {
        type: "check",
        question: `Haces \`PUT /products/_doc/sku-981\` dos veces con cuerpos distintos. ¿Qué queda guardado?`,
        options: [
          `Dos documentos con el mismo id, uno por cada petición.`,
          `Un error 409 en la segunda petición, porque ese id ya existe.`,
          `Un solo documento con el cuerpo de la segunda petición.`,
        ],
        answer: 2,
        explanation: `\`PUT\` con id crea o reemplaza: el segundo cuerpo pisa al primero. Si quieres que falle cuando ya existe, usa \`PUT /products/_create/sku-981\`, que responde 409 si el id está tomado.`,
      },
      { type: "h2", text: `Actualizar es, en realidad, reescribir` },
      {
        type: "term",
        term: "Inmutable",
        definition: `que no se modifica una vez escrito. Los documentos en Elasticsearch son así: para cambiar uno, se escribe una versión nueva completa y la vieja se marca como borrada.`,
      },
      {
        type: "p",
        text: `Cuando cambias solo el precio con \`_update\`, Elasticsearch lee el documento, aplica el cambio, guarda una copia nueva entera y marca la anterior como borrada. Más tarde, en segundo plano, limpia las versiones viejas. Para cambios ocasionales no importa; para un contador que sube mil veces por minuto, es carísimo.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `No uses Elasticsearch para datos que cambian sin parar, como las visitas de un producto en tiempo real. Guarda el contador en otra base (por ejemplo, Redis) y copia el total a Elasticsearch cada cierto tiempo.`,
      },
      { type: "h2", text: `Casi en tiempo real: el refresh` },
      {
        type: "p",
        text: `Haz esta prueba: guarda un producto y búscalo con \`_search\` en el mismo instante. A veces no aparece. Si en cambio lo pides por id con \`GET /products/_doc/...\`, siempre está. ¿Qué pasa?`,
      },
      {
        type: "term",
        term: "Refresh",
        definition: `el paso en que Elasticsearch vuelve buscables los documentos recién guardados. Por defecto ocurre cada segundo, por eso se dice que es «casi en tiempo real».`,
      },
      {
        type: "diagram",
        caption: `Un documento se guarda al instante, pero solo aparece en las búsquedas después del siguiente refresh.`,
        layout: "flow",
        nodes: [
          { label: `PUT del documento`, sub: `queda guardado y seguro` },
          { label: `Espera el refresh`, sub: `hasta ~1 segundo`, highlight: true },
          { label: `_search lo encuentra`, sub: `ya es buscable` },
        ],
      },
      {
        type: "p",
        text: `Puedes forzar un refresh agregando \`?refresh=true\` a la escritura, pero cada refresh crea archivos pequeños que después hay que fusionar. Si una petición concreta necesita ver lo que escribió, usa \`?refresh=wait_for\`: espera al siguiente refresh programado sin forzar uno extra.`,
      },
      {
        type: "try",
        prompt: `Escribe la petición para crear el producto \`sku-100\` (una mochila de 45) de forma que, cuando responda, ya aparezca en las búsquedas, sin forzar un refresh extra.`,
        answer: `\`PUT /products/_doc/sku-100?refresh=wait_for\` con el cuerpo \`{ "name": "Mochila 20L", "price": 45 }\`. La respuesta llega recién cuando el documento ya es buscable.`,
      },
      {
        type: "check",
        question: `Un test automatizado guarda un producto y enseguida lo busca con \`_search\`. A veces pasa y a veces falla. ¿Cuál es la causa más probable?`,
        options: [
          `Elasticsearch descarta algunos documentos al azar cuando recibe muchas escrituras.`,
          `La búsqueda corre antes del refresh, así que el documento todavía no es buscable.`,
          `El id del documento se genera distinto en cada ejecución del test y la búsqueda no lo encuentra.`,
        ],
        answer: 1,
        explanation: `Es el clásico test intermitente: la escritura terminó, pero la búsqueda llegó antes del refresh. En tests sí se usa \`refresh: true\` o \`wait_for\` en la escritura; en producción, evita forzarlo en cada petición.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Ya guardas y lees documentos en un nodo. Pero ¿qué pasa cuando el catálogo no entra en una sola máquina, o esa máquina se rompe? En la próxima lección vas a ver cómo Elasticsearch reparte un índice en pedazos y copias.`,
      },
    ],
    keyTakeaways: [
      `Todo se hace con HTTP: PUT/POST para guardar, GET para leer, \`_update\` para cambiar y DELETE para borrar.`,
      `\`_source\` es el JSON original que guardaste y lo que devuelven las búsquedas.`,
      `Actualizar reescribe el documento entero: evita datos que cambian sin parar.`,
      `Las búsquedas ven lo nuevo tras el refresh (~1 s); usa \`refresh=wait_for\` solo cuando lo necesites.`,
    ],
  },

  // ───────────────────────────── 4 ─────────────────────────────
  {
    slug: "elasticsearch-shards-replicas-y-nodos",
    title: `Cómo crece: nodos, shards y réplicas`,
    summary: `Cómo Elasticsearch reparte un índice en shards y réplicas entre varios nodos, y cómo elegir cuántos primarios y réplicas crear.`,
    skillId: "elasticsearch",
    level: "principiante",
    minutes: 8,
    module: `Primeros pasos`,
    objective: `explicar cómo un índice se reparte en shards y réplicas entre nodos y elegir cuántos primarios y réplicas crear.`,
    blocks: [
      {
        type: "p",
        text: `Tu tienda creció: el índice de productos ocupa más de lo que cabe cómodo en una máquina, y en las ofertas llegan miles de búsquedas por segundo. Además, si esa única máquina se apaga, el buscador desaparece. Necesitas repartir el trabajo y tener copias.`,
      },
      {
        type: "term",
        term: "Clúster",
        definition: `un grupo de nodos de Elasticsearch que trabajan juntos y se reparten los datos. Para tu app es un único Elasticsearch.`,
      },
      {
        type: "term",
        term: "Shard",
        definition: `un pedazo de un índice. Cada índice se divide en uno o más shards, y cada shard puede vivir en un nodo distinto.`,
      },
      {
        type: "term",
        term: "Réplica",
        definition: `una copia completa de un shard, guardada en otro nodo. Sirve de respaldo si un nodo cae y también ayuda a responder búsquedas.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una enciclopedia demasiado grande para un estante: la divides en tomos (los shards primarios) y los repartes en varios estantes (los nodos). Además fotocopias cada tomo y guardas la copia en otro estante (las réplicas). Si un estante se cae, todos los tomos siguen disponibles.`,
      },
      { type: "h2", text: `Primarios y réplicas` },
      {
        type: "code",
        lang: "json",
        code: `PUT /orders
{
  "settings": {
    "number_of_shards": 3,
    "number_of_replicas": 1
  }
}`,
        caption: `Un índice con 3 shards primarios y 1 réplica de cada uno: 6 shards en total`,
      },
      {
        type: "diagram",
        caption: `Tres nodos con 3 primarios (P) y sus réplicas (R). Una réplica nunca está en el mismo nodo que su primario.`,
        layout: "nested",
        root: {
          label: `Clúster prod-search`,
          children: [
            { label: `Nodo 1`, children: [{ label: "P0", highlight: true }, { label: "R1" }] },
            { label: `Nodo 2`, children: [{ label: "P1", highlight: true }, { label: "R2" }] },
            { label: `Nodo 3`, children: [{ label: "P2", highlight: true }, { label: "R0" }] },
          ],
        },
      },
      {
        type: "p",
        text: `Si el nodo 1 se apaga, se pierden P0 y R1, pero R0 está en el nodo 3: Elasticsearch la convierte en primaria y sigue funcionando. Por eso una réplica jamás se ubica en el mismo nodo que su primario. Y por eso tu nodo local quedó amarillo: no había otro nodo para la réplica.`,
      },
      {
        type: "check",
        question: `Un índice tiene 2 primarios y 2 réplicas de cada uno. ¿Cuántos shards hay en total y cuántos nodos necesitas como mínimo para ubicarlos todos?`,
        options: [
          `4 shards y 2 nodos.`,
          `6 shards y 3 nodos.`,
          `6 shards y 2 nodos.`,
        ],
        answer: 1,
        explanation: `Cada primario tiene 2 réplicas: 2 primarios + 4 réplicas = 6 shards. Las tres copias de un mismo shard deben estar en nodos distintos, así que hacen falta al menos 3 nodos.`,
      },
      { type: "h2", text: `A qué shard va cada documento` },
      {
        type: "p",
        text: `Cuando guardas un documento, Elasticsearch decide su shard con una cuenta: toma el id, lo convierte en un número (un «hash») y calcula el resto de dividirlo por la cantidad de primarios. Así siempre sabe dónde buscarlo sin preguntarle a nadie.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Como la cuenta depende de la cantidad de primarios, **esa cantidad no se puede cambiar** en un índice existente: los documentos quedarían en el shard equivocado. Para cambiarla hay que crear otro índice y copiar los datos. Las réplicas, en cambio, se suben o bajan en cualquier momento.`,
      },
      {
        type: "p",
        text: `Al buscar, el nodo que recibe la petición pregunta a una copia de cada shard por sus mejores resultados, junta las listas y devuelve las mejores del total. Más shards no siempre es más rápido: cada uno es una pregunta más que coordinar.`,
      },
      { type: "h2", text: `Los papeles de cada nodo` },
      {
        type: "list",
        items: [
          `**Master:** lleva la cuenta de qué índices existen y dónde vive cada shard. En producción se usan tres nodos elegibles como master, para que puedan votar sin empates.`,
          `**Data:** guardan los shards y hacen el trabajo pesado de indexar y buscar.`,
          `**Coordinador:** todo nodo reparte las peticiones que recibe y junta las respuestas.`,
        ],
      },
      {
        type: "try",
        prompt: `Tu índice de pedidos tiene 3 primarios y 1 réplica, en 3 nodos. Llega el Black Friday y las búsquedas se triplican, pero la cantidad de datos es la misma. ¿Qué cambiarías, y qué NO podrías cambiar sin crear otro índice?`,
        answer: `Podrías subir \`number_of_replicas\` a 2 (y sumar nodos si hace falta): más copias significan más shards que pueden responder búsquedas. Lo que no podrías cambiar en caliente es \`number_of_shards\`: para eso hay que crear un índice nuevo y copiar los datos.`,
      },
      {
        type: "check",
        question: `Un compañero creó un índice de 5 GB con 50 primarios «para que vaya más rápido». ¿Qué le dirías?`,
        options: [
          `Que está perfecto: más shards siempre es más velocidad, porque cada uno busca en paralelo.`,
          `Que probablemente sobran: cada shard tiene un costo fijo y cada búsqueda debe coordinarlos a todos.`,
          `Que debería poner 50 réplicas también, una por primario, para que las búsquedas no esperen.`,
        ],
        answer: 1,
        explanation: `Cada shard consume memoria y suma trabajo de coordinación en cada búsqueda. Un índice de 5 GB entra holgado en un solo primario. Cómo dimensionar shards lo verás en la lección de rendimiento.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Ya sabes dónde viven los datos. Ahora toca la pregunta central: ¿cómo encuentra Elasticsearch una palabra entre millones de documentos en milisegundos? La respuesta es el índice invertido.`,
      },
    ],
    keyTakeaways: [
      `Un índice se divide en shards primarios repartidos entre los nodos del clúster.`,
      `Las réplicas son copias en otros nodos: dan respaldo y capacidad de búsqueda.`,
      `La cantidad de primarios es fija al crear el índice; las réplicas se cambian en caliente.`,
      `Más shards no es más rápido: cada uno tiene un costo y hay que coordinarlo.`,
    ],
  },

  // ───────────────────────────── 5 ─────────────────────────────
  {
    slug: "elasticsearch-indice-invertido-text-y-keyword",
    title: `El índice invertido: text y keyword`,
    summary: `Cómo el índice invertido encuentra palabras en milisegundos y cuándo un campo debe ser text, keyword o ambos a la vez.`,
    skillId: "elasticsearch",
    level: "principiante",
    minutes: 8,
    module: `Modelar los datos`,
    objective: `explicar cómo el índice invertido encuentra texto y decidir si un campo es \`text\`, \`keyword\` o ambos.`,
    blocks: [
      {
        type: "p",
        text: `Tienes dos campos en tus productos: \`name\` («Zapatillas de Trail X») y \`status\` («active»). En el nombre quieres encontrar el producto aunque busquen «trail» o «ZAPATILLAS». En el estado, en cambio, «active» debe coincidir solo con «active», nunca con «inactive». Son dos necesidades distintas.`,
      },
      { type: "h2", text: `Cómo se encuentra una palabra` },
      {
        type: "term",
        term: `Índice invertido`,
        definition: `una lista de todas las palabras que aparecen en un campo, y para cada palabra, en qué documentos está. Es lo que permite buscar sin leer cada documento.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es el índice alfabético al final de un libro: «trail → páginas 4, 17, 90». Para saber dónde aparece «trail» no lees el libro; miras una línea. Se llama «invertido» porque da vuelta la relación: en lugar de «documento → palabras», guarda «palabra → documentos».`,
      },
      {
        type: "term",
        term: "Término",
        definition: `cada palabra ya normalizada que se guarda en el índice invertido. «Zapatillas» se guarda como el término \`zapatillas\`, en minúsculas.`,
      },
      {
        type: "diagram",
        caption: `El nombre se separa en términos y cada término apunta a los documentos donde aparece.`,
        layout: "flow",
        nodes: [
          { label: `«Zapatillas de Trail X»`, sub: `texto original` },
          { label: "Analizador", sub: `separa y pasa a minúsculas`, highlight: true },
          { label: `zapatillas · de · trail · x`, sub: "términos" },
          { label: `Índice invertido`, sub: `trail → doc 1, doc 7…` },
        ],
      },
      {
        type: "term",
        term: "Analizador",
        definition: `el paso que convierte un texto en términos: lo corta en palabras, lo pasa a minúsculas y puede quitar tildes o palabras vacías. Tiene su propia lección más adelante.`,
      },
      {
        type: "p",
        text: `Al buscar, Elasticsearch aplica el mismo analizador a lo que escribió el usuario. «TRAIL zapatillas» se convierte en \`trail\` y \`zapatillas\`, se buscan esos dos términos en el índice y aparecen los documentos que los tienen. Por eso no importa el orden ni las mayúsculas.`,
      },
      {
        type: "check",
        question: `El nombre «Mochila Urbana Negra» se guardó con el analizador estándar. ¿Cuál de estas búsquedas lo encuentra con el método de esta lección?`,
        options: [
          `Solo «Mochila Urbana Negra», escrito exactamente así, con mayúsculas y en ese orden.`,
          `«negra mochila», porque cada palabra se busca por separado y en minúsculas.`,
          `Ninguna: los nombres con mayúsculas no se pueden buscar con el analizador estándar.`,
        ],
        answer: 1,
        explanation: `El nombre se guardó como los términos \`mochila\`, \`urbana\` y \`negra\`. La búsqueda «negra mochila» se analiza igual y encuentra esos términos, sin importar el orden.`,
      },
      { type: "h2", text: `text y keyword: dos formas de guardar un string` },
      {
        type: "compare",
        caption: `Los dos tipos de campo para textos`,
        columns: ["text", "keyword"],
        rows: [
          { label: `Cómo se guarda`, values: [`Cortado en términos por un analizador`, `El valor entero, tal cual`] },
          { label: `Sirve para`, values: [`Buscar palabras y ordenar por relevancia`, `Filtrar exacto, ordenar y contar`] },
          { label: "Ejemplos", values: [`Nombre, descripción, comentario`, `Estado, código, email, etiqueta, id`] },
          { label: `«Active» frente a «active»`, values: [`Coinciden (se pasan a minúsculas)`, `No coinciden (son distintos)`] },
        ],
      },
      {
        type: "p",
        text: `Muchas veces un campo necesita las dos cosas. El nombre de un producto se busca por palabras, pero también quieres ordenar la lista alfabéticamente, y para ordenar hace falta el valor completo. La solución son los **multi-fields**: el mismo valor guardado de dos formas.`,
      },
      {
        type: "code",
        lang: "json",
        code: `PUT /products
{
  "mappings": {
    "properties": {
      "name": {
        "type": "text",
        "fields": { "raw": { "type": "keyword" } }
      },
      "status": { "type": "keyword" }
    }
  }
}`,
        caption: `name se busca por palabras; name.raw sirve para ordenar; status es exacto`,
      },
      {
        type: "p",
        text: `Con esto, buscas en \`name\` y ordenas o agrupas por \`name.raw\`. No tienes que enviar el dato dos veces: Elasticsearch lo guarda de las dos formas a partir del mismo campo del documento.`,
      },
      {
        type: "try",
        prompt: `Para una app de empleos, decide el tipo de cada campo: \`title\` (título del aviso), \`company_email\`, \`city\` (quieres filtrar por ciudad y también mostrar cuántos avisos hay en cada una) y \`description\`.`,
        answer: `\`title\`: \`text\` (y quizás un \`keyword\` para ordenar). \`company_email\`: \`keyword\`, porque se filtra exacto. \`city\`: \`keyword\`, porque filtras y cuentas por ciudad; si también quieres buscar por palabras, usa un multi-field. \`description\`: \`text\`, solo se busca por palabras.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error clásico: guardar un email o un código como \`text\`. El analizador lo corta en pedazos (\`ana\`, \`gmail.com\`…) y el filtro exacto deja de funcionar. Todo lo que es un identificador va como \`keyword\`.`,
      },
      {
        type: "check",
        question: `Quieres mostrar «Marcas: Acme (120), Trailmax (45)…» al costado de los resultados. ¿Cómo debe guardarse el campo \`brand\`?`,
        options: [
          `Como \`text\`, para que sea buscable y se pueda contar por cada palabra.`,
          `Como \`keyword\`, porque contar por valor necesita el valor completo.`,
          `Da igual el tipo: Elasticsearch agrupa bien por marca con cualquiera de los dos.`,
        ],
        answer: 1,
        explanation: `Contar «cuántos hay de cada marca» agrupa por el valor entero, y eso solo se puede con \`keyword\`. Si fuera \`text\`, «Trail Max» quedaría partido en dos términos sueltos.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `El tipo de cada campo se declara en el mapping. En la próxima lección vas a escribir uno completo, con números, fechas y booleanos, y vas a ver por qué dejar que Elasticsearch adivine los tipos sale caro.`,
      },
    ],
    keyTakeaways: [
      `El índice invertido guarda, para cada término, en qué documentos aparece.`,
      `Los campos \`text\` se cortan en términos para buscar por palabras y por relevancia.`,
      `Los campos \`keyword\` guardan el valor entero: filtros exactos, orden y conteos.`,
      `Los multi-fields guardan el mismo valor como \`text\` y como \`keyword\` a la vez.`,
    ],
  },

  // ───────────────────────────── 6 ─────────────────────────────
  {
    slug: "elasticsearch-mapping-explicito-y-tipos",
    title: `Un mapping explícito y los tipos de campo`,
    summary: `Escribe un mapping estricto con los tipos correctos (números, fechas, booleanos, ubicaciones) y evita las trampas del mapping dinámico.`,
    skillId: "elasticsearch",
    level: "principiante",
    minutes: 8,
    module: `Modelar los datos`,
    objective: `escribir un mapping estricto con los tipos correctos y evitar las trampas del mapping dinámico.`,
    blocks: [
      {
        type: "p",
        text: `Un desarrollador guardó el primer producto con el precio como texto: \`"price": "19.90"\`. Elasticsearch decidió que \`price\` era un texto para siempre. Semanas después, el filtro «precio menor a 50» devuelve resultados absurdos, y arreglarlo exige rehacer el índice entero.`,
      },
      {
        type: "term",
        term: "Mapping",
        definition: `la definición de los campos de un índice: cómo se llama cada uno y de qué tipo es. Es como el esquema de una tabla en una base de datos.`,
      },
      {
        type: "term",
        term: `Mapping dinámico`,
        definition: `lo que hace Elasticsearch cuando llega un campo que no conoce: adivina su tipo mirando el primer valor y lo agrega al mapping.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `El mapping dinámico es como un empleado nuevo que archiva cada papel según el primero que vio de su tipo. Si el primer recibo llegó escrito a mano, todos los recibos van al cajón «cartas». Cómodo al principio, un desastre a los tres meses.`,
      },
      { type: "h2", text: `Las trampas de dejar que adivine` },
      {
        type: "list",
        items: [
          `Un número enviado entre comillas (\`"42"\`) queda como texto y deja de servir para rangos.`,
          `El primer valor con forma de fecha convierte el campo en fecha para siempre.`,
          `Si los clientes mandan claves inventadas, el mapping crece sin control hasta chocar con el límite de campos.`,
          `**El tipo de un campo existente no se puede cambiar:** corregirlo exige crear otro índice y copiar los datos.`,
        ],
      },
      {
        type: "check",
        question: `¿Por qué Elasticsearch no te deja cambiar \`price\` de texto a número en un índice que ya tiene datos?`,
        options: [
          `Porque es una limitación de la licencia gratuita: con la de pago sí se puede cambiar el tipo.`,
          `Porque los datos ya están en estructuras armadas para texto y habría que reconstruirlas desde cero.`,
          `Porque los números no se pueden indexar y el campo quedaría fuera de las búsquedas.`,
        ],
        answer: 1,
        explanation: `Cada tipo construye estructuras distintas en disco. Cambiar el tipo significa reprocesar cada documento, y eso es justamente crear un índice nuevo y copiar los datos (lo verás en la lección de alias y reindexación).`,
      },
      { type: "h2", text: `Un mapping escrito a propósito` },
      {
        type: "code",
        lang: "json",
        code: `PUT /restaurants
{
  "mappings": {
    "dynamic": "strict",
    "properties": {
      "name":      { "type": "text", "fields": { "raw": { "type": "keyword" } } },
      "cuisine":   { "type": "keyword" },
      "avg_price": { "type": "scaled_float", "scaling_factor": 100 },
      "is_open":   { "type": "boolean" },
      "opened_on": { "type": "date" },
      "location":  { "type": "geo_point" }
    }
  }
}`,
        caption: `Restaurantes de una app de delivery con tipos explícitos`,
      },
      {
        type: "p",
        text: `\`"dynamic": "strict"\` hace que Elasticsearch **rechace** cualquier documento con un campo no declarado. El error aparece en el momento, cuando el bug es fácil de encontrar, en lugar de esconderse durante semanas. Si prefieres aceptar campos extra sin indexarlos, existe \`"dynamic": false\`: se guardan en \`_source\`, pero no se pueden buscar.`,
      },
      {
        type: "list",
        items: [
          `**Números:** \`integer\`, \`long\`, \`float\`, \`double\` y \`scaled_float\`, que guarda un decimal como entero escalado; ideal para precios.`,
          `**Fechas:** \`date\` acepta textos ISO 8601 como \`2026-12-15\` o milisegundos.`,
          `**Otros:** \`boolean\`, \`ip\`, \`geo_point\` (latitud y longitud) y \`dense_vector\` para búsqueda por significado.`,
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: `Los arrays no son un tipo aparte: cualquier campo acepta uno o varios valores. Si \`cuisine\` es \`keyword\`, puedes guardar \`"cuisine": ["pizza", "pasta"]\` sin cambiar el mapping.`,
      },
      {
        type: "try",
        prompt: `En el mapping de arriba, ¿qué pasaría si la app envía un restaurante con un campo nuevo \`"delivery_fee": 3.5\`? ¿Y cómo lo agregarías bien?`,
        answer: `Con \`dynamic: strict\`, Elasticsearch rechaza el documento con un error que nombra el campo desconocido. Para agregarlo, declaras el campo con \`PUT /restaurants/_mapping\` y \`{ "properties": { "delivery_fee": { "type": "scaled_float", "scaling_factor": 100 } } }\`. Agregar campos nuevos sí se puede en caliente; lo que no se puede es cambiar el tipo de uno existente.`,
      },
      { type: "h2", text: `Ahorrar lo que no usas` },
      {
        type: "p",
        text: `Cada campo indexado ocupa disco y tiempo. Si un campo solo se muestra y nunca se busca, como la URL de una foto, márcalo con \`"index": false\`. Si nunca ordenas ni agrupas por él, \`"doc_values": false\` ahorra otra estructura. Y para una familia de índices que nacen solos, como \`logs-2026-12\`, existen las plantillas, que verás más adelante.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Después de crear un índice, revisa el mapping real con \`GET /restaurants/_mapping\`. Es la forma más rápida de descubrir un campo mal tipado antes de cargar un millón de documentos.`,
      },
      {
        type: "check",
        question: `Tu equipo recibe pedidos de una API externa que a veces agrega campos nuevos sin avisar. Quieres guardar todo, pero que tu mapping no crezca sin control. ¿Qué configuración eliges?`,
        options: [
          `\`"dynamic": true\`, para que se indexe todo y el mapping se mantenga igual de chico.`,
          `\`"dynamic": false\`: los campos extra se guardan en \`_source\` sin indexarse.`,
          `No declarar mapping y confiar en el dinámico, que ignora los campos que no conoce.`,
        ],
        answer: 1,
        explanation: `Con \`dynamic: false\` no pierdes el dato (queda en \`_source\`) y el mapping solo contiene lo que declaraste. \`strict\` rechazaría esos pedidos, y \`true\` dejaría crecer el mapping con campos que no controlas.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Hay un tipo que merece su propia lección: los arrays de objetos. Un pedido con varios productos parece fácil de guardar, pero esconde una trampa que devuelve resultados falsos.`,
      },
    ],
    keyTakeaways: [
      `El mapping declara el tipo de cada campo; el dinámico adivina mirando el primer valor.`,
      `El tipo de un campo existente no se cambia: hay que crear otro índice y copiar los datos.`,
      `\`dynamic: strict\` rechaza campos no declarados; \`dynamic: false\` los guarda sin indexarlos.`,
      `Usa \`scaled_float\` para precios y desactiva \`index\` o \`doc_values\` en lo que no usas.`,
    ],
    practice: ["elasticsearch-mapping-de-productos"],
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    slug: "elasticsearch-object-y-nested",
    title: `Objetos, arrays y nested`,
    summary: `Por qué un array de objetos puede devolver resultados falsos en Elasticsearch y cómo resolverlo con nested, o con flattened para atributos libres.`,
    skillId: "elasticsearch",
    level: "intermedio",
    minutes: 7,
    module: `Modelar los datos`,
    objective: `detectar cuándo un array de objetos da resultados falsos y resolverlo con \`nested\` o \`flattened\`.`,
    blocks: [
      {
        type: "p",
        text: `Un pedido tiene dos productos: 1 unidad del \`sku-A\` y 5 del \`sku-B\`. Soporte necesita encontrar «pedidos con 5 unidades del sku-A». Este pedido no cumple, pero Elasticsearch lo devuelve igual. No es un bug: es cómo se guardan los arrays de objetos.`,
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "order_id": "o-1042",
  "items": [
    { "sku": "sku-A", "qty": 1 },
    { "sku": "sku-B", "qty": 5 }
  ]
}`,
        caption: `Un pedido con un array de objetos`,
      },
      {
        type: "term",
        term: `Objeto (object)`,
        definition: `un campo que contiene otros campos adentro, como \`items.sku\` e \`items.qty\`. Es el tipo que Elasticsearch usa por defecto para un JSON anidado.`,
      },
      { type: "h2", text: `Por qué aparece el resultado falso` },
      {
        type: "p",
        text: `Con el tipo \`object\`, Elasticsearch aplana el array: guarda una lista con todos los \`items.sku\` y otra con todos los \`items.qty\`. Para el índice, el pedido es \`sku: [A, B]\` y \`qty: [1, 5]\`. Ya no sabe qué cantidad iba con qué producto.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como anotar los pasajeros de un vuelo en dos listas separadas, una de nombres y otra de edades. Sabes que viaja una Ana y que hay alguien de 30 años, pero no si Ana tiene 30. La pregunta «¿viaja una Ana de 30?» responde que sí, aunque sea falso.`,
      },
      {
        type: "check",
        question: `Con \`items\` como \`object\`, buscas pedidos donde \`items.sku\` sea \`sku-B\` y \`items.qty\` sea 1. ¿Aparece el pedido o-1042?`,
        options: [
          `No, porque sku-B tiene 5 unidades y Elasticsearch compara cada ítem por separado.`,
          `Sí: el índice tiene sku-B en una lista y 1 en otra, sin saber que son de ítems distintos.`,
          `Depende del orden de los ítems en el array: solo aparece si sku-B está en el primer ítem.`,
        ],
        answer: 1,
        explanation: `Al aplanarse, cada condición se cumple por separado en alguna parte del array. Elasticsearch no puede comprobar que ambas se cumplan en el mismo ítem, así que devuelve el pedido.`,
      },
      { type: "h2", text: `nested: cada objeto por separado` },
      {
        type: "term",
        term: "nested",
        definition: `un tipo de campo que guarda cada objeto del array como un pequeño documento oculto, para que las condiciones se comprueben dentro de un mismo objeto.`,
      },
      {
        type: "code",
        lang: "json",
        code: `// En el mapping
"items": {
  "type": "nested",
  "properties": { "sku": { "type": "keyword" }, "qty": { "type": "integer" } }
}

// En la búsqueda: las dos condiciones dentro del mismo ítem
"query": { "nested": { "path": "items", "query": { "bool": { "filter": [
  { "term": { "items.sku": "sku-A" } },
  { "range": { "items.qty": { "gte": 5 } } }
] } } } }`,
        caption: `Declarar items como nested y consultarlo con la consulta nested`,
      },
      {
        type: "p",
        text: `La consulta \`nested\` dice «busca dentro de cada ítem por separado». Ahora el pedido o-1042 ya no aparece, porque ningún ítem tiene a la vez \`sku-A\` y 5 unidades. La parte \`bool\` y \`filter\` la vas a entender a fondo en unas lecciones; aquí solo importa que ambas condiciones van juntas.`,
      },
      {
        type: "compare",
        caption: `Cuándo usar cada uno`,
        columns: ["object", "nested"],
        rows: [
          { label: `Relación entre campos de un ítem`, values: [`Se pierde`, `Se respeta`] },
          { label: "Costo", values: ["Bajo", `Más alto: cada ítem es un documento oculto`] },
          { label: "Consulta", values: ["Normal", `Necesita la consulta \`nested\``] },
          { label: `Úsalo para`, values: [`Un solo objeto (dirección) o arrays donde no cruzas campos`, `Arrays donde filtras por dos campos del mismo ítem`] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `No conviertas todo en \`nested\` por las dudas. Un pedido con 500 ítems genera 500 documentos ocultos, y cualquier cambio en el pedido los reescribe todos. Úsalo solo donde de verdad cruzas campos del mismo objeto.`,
      },
      { type: "h2", text: `Atributos libres: flattened` },
      {
        type: "p",
        text: `Otro caso común: cada vendedor de un marketplace agrega atributos propios, como \`talle\`, \`color\` o \`voltaje\`. Si cada clave se vuelve un campo, el mapping crece sin fin. El tipo \`flattened\` guarda todo el objeto como un solo campo y permite filtrar exacto por \`attributes.color\`, a cambio de tratar cada valor como texto exacto.`,
      },
      {
        type: "try",
        prompt: `Un portal de cursos guarda \`teachers: [{ name, country }]\`. Quieres «cursos con una docente llamada Laura que sea de Chile». ¿\`object\` o \`nested\`? ¿Y para guardar solo la dirección de la sede (\`address.city\`, \`address.street\`)?`,
        answer: `Para \`teachers\`, \`nested\`: cruzas nombre y país del mismo docente, y con \`object\` aparecería un curso con una Laura de México y otro docente de Chile. Para \`address\`, \`object\` alcanza: es un único objeto, no un array, así que no hay mezcla posible.`,
      },
      {
        type: "check",
        question: `¿En cuál de estos casos \`object\` alcanza y \`nested\` sería un gasto innecesario?`,
        options: [
          `Filtrar reseñas por «puntaje 1 y verificada» dentro del array \`reviews\` de cada producto.`,
          `Mostrar y filtrar por \`seller.name\`, donde cada producto tiene un solo vendedor.`,
          `Buscar vuelos con un tramo «origen Lima y aerolínea X» en el array \`legs\`.`,
        ],
        answer: 1,
        explanation: `Con un único objeto no hay mezcla posible, así que \`object\` funciona bien y es más barato. Los otros dos casos cruzan campos dentro de elementos de un array: ahí hace falta \`nested\`.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Ya decides el tipo de cada campo. Ahora vas a abrir la caja negra de los campos \`text\`: el analizador, que decide qué palabras se guardan y, por lo tanto, qué búsquedas encuentran cada documento.`,
      },
    ],
    keyTakeaways: [
      `Un array de objetos se aplana por defecto: se pierde qué valor iba con cuál.`,
      `\`nested\` guarda cada objeto como documento oculto y se consulta con la consulta \`nested\`.`,
      `\`nested\` cuesta más: úsalo solo cuando cruzas campos del mismo objeto.`,
      `\`flattened\` guarda atributos libres en un solo campo y evita que el mapping explote.`,
    ],
  },

  // ───────────────────────────── 8 ─────────────────────────────
  {
    slug: "elasticsearch-analizadores-por-dentro",
    title: `Analizadores por dentro`,
    summary: `Qué hace un analizador paso a paso (char filters, tokenizer y token filters), cómo probarlo con _analyze y cómo depurar una búsqueda sin resultados.`,
    skillId: "elasticsearch",
    level: "intermedio",
    minutes: 8,
    module: `Modelar los datos`,
    objective: `leer un analizador (char filters, tokenizer, token filters), probarlo con \`_analyze\` y depurar una búsqueda sin resultados.`,
    blocks: [
      {
        type: "p",
        text: `Un usuario busca «cancion de cuna», sin tilde. El documento dice «Canción de cuna» y no aparece. Otro busca «zapatilla» y no encuentra «zapatillas». Las dos cosas se deciden en el mismo lugar: el analizador del campo.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Un analizador es como la línea de preparación de una cocina: primero se lavan los ingredientes (char filters), después se cortan (tokenizer) y al final se condimentan (token filters). Si el que guarda y el que busca no preparan igual, nunca se encuentran en el plato.`,
      },
      { type: "h2", text: `Tres etapas, siempre en este orden` },
      {
        type: "term",
        term: `Char filter`,
        definition: `limpia el texto completo antes de cortarlo, por ejemplo quitando etiquetas HTML o reemplazando caracteres. Puede haber cero o varios.`,
      },
      {
        type: "term",
        term: "Tokenizer",
        definition: `corta el texto en pedazos llamados tokens, normalmente palabras. Hay exactamente uno por analizador; el \`standard\` separa por espacios y signos de puntuación.`,
      },
      {
        type: "term",
        term: `Token filter`,
        definition: `modifica cada token: lo pasa a minúsculas (\`lowercase\`), le quita tildes (\`asciifolding\`), lo elimina o lo reduce a su raíz.`,
      },
      {
        type: "diagram",
        caption: `El texto pasa por las tres etapas y lo que sale son los términos que se guardan en el índice invertido.`,
        layout: "flow",
        nodes: [
          { label: `«<b>Canción</b> de Ñandú»`, sub: `texto original` },
          { label: `Char filter`, sub: `html_strip quita <b>` },
          { label: "Tokenizer", sub: `Canción · de · Ñandú` },
          { label: `Token filters`, sub: `lowercase + asciifolding`, highlight: true },
          { label: `cancion · de · nandu`, sub: `términos guardados` },
        ],
      },
      {
        type: "check",
        question: `Un campo usa tokenizer \`standard\` y solo el filtro \`lowercase\`. ¿Por qué «cancion» no encuentra «Canción»?`,
        options: [
          `Porque el tokenizer \`standard\` no separa bien las palabras que llevan tilde.`,
          `Porque se guardó \`canción\` con tilde, y nadie quitó la tilde: falta \`asciifolding\`.`,
          `Porque las búsquedas no pasan por el analizador y se comparan tal cual se escribieron.`,
        ],
        answer: 1,
        explanation: `\`lowercase\` pasa a minúsculas pero conserva la tilde. Con \`asciifolding\`, tanto el documento como la búsqueda quedarían como \`cancion\` y coincidirían.`,
      },
      { type: "h2", text: `Probarlo con _analyze` },
      {
        type: "code",
        lang: "json",
        code: `POST /_analyze
{
  "tokenizer": "standard",
  "filter": ["lowercase", "asciifolding"],
  "text": "Canción de Ñandú, 2026"
}
// tokens: "cancion", "de", "nandu", "2026"

POST /products/_analyze
{ "field": "name", "text": "Zapatillas de Trail" }`,
        caption: `Ver exactamente qué términos produce un analizador`,
      },
      {
        type: "p",
        text: `La primera petición arma un analizador al vuelo para probar. La segunda usa el analizador real del campo \`name\` del índice \`products\`, que es lo que necesitas para depurar. La respuesta lista cada token con su **posición**: su número de orden dentro del texto.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Cuando una búsqueda «debería encontrar» algo y no lo hace, corre \`_analyze\` con el campo sobre el texto del documento y sobre lo que buscó el usuario. Compara los términos: casi siempre la diferencia salta a la vista en un minuto.`,
      },
      { type: "h2", text: `Palabras vacías y raíces` },
      {
        type: "term",
        term: `Stopword (palabra vacía)`,
        definition: `palabra tan común que casi no ayuda a distinguir documentos, como «el», «de» o «y». Un filtro \`stop\` puede quitarlas.`,
      },
      {
        type: "p",
        text: `Al quitar una stopword, Elasticsearch deja un hueco en las posiciones. En «el gato y el perro» sin stopwords, \`gato\` queda en la posición 1 y \`perro\` en la 4. Así, una búsqueda de frase exacta no confunde «gato perro» con lo que estaba escrito. El analizador \`spanish\` incluido trae stopwords del español y un filtro que reduce palabras a su raíz («zapatillas» y «zapatilla» terminan iguales).`,
      },
      {
        type: "try",
        prompt: `Sin correr nada: ¿qué términos y posiciones produciría tokenizer \`standard\` + \`lowercase\` + \`asciifolding\` + stopwords [\`el\`, \`y\`] para «El Gato y el PERRO»?`,
        answer: `Tokens con posición antes de filtrar: el(0), gato(1), y(2), el(3), perro(4). Tras quitar stopwords quedan \`gato\` en la posición 1 y \`perro\` en la 4. Las posiciones no se renumeran: el hueco queda.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Cambiar el analizador de un campo con datos exige reindexar: los términos viejos se armaron con el analizador anterior. Prueba con \`_analyze\` antes de cargar datos reales, no después.`,
      },
      {
        type: "check",
        question: `Cambias el analizador de búsqueda para que quite tildes, pero el de indexación sigue guardando «canción» con tilde. ¿Qué pasa con la búsqueda «Canción»?`,
        options: [
          `La encuentra, porque Elasticsearch compara ignorando tildes siempre.`,
          `No la encuentra: la búsqueda produce \`cancion\` y el índice tiene \`canción\`.`,
          `Da un error de mapping, porque los dos analizadores no coinciden.`,
        ],
        answer: 1,
        explanation: `Los términos tienen que coincidir carácter por carácter. Si un lado quita tildes y el otro no, nunca se encuentran. Por eso indexación y búsqueda deben analizar de forma compatible.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `El analizador \`spanish\` es un buen comienzo, pero en un producto real vas a querer más: quitar tildes, entender que «laptop» y «notebook» son lo mismo y sugerir resultados mientras el usuario escribe. Eso es lo que armarás en la próxima lección.`,
      },
    ],
    keyTakeaways: [
      `Un analizador aplica char filters, un tokenizer y token filters, en ese orden.`,
      `Los términos de la búsqueda y del documento deben coincidir exactamente para encontrarse.`,
      `\`_analyze\` muestra los términos y posiciones reales: es la primera herramienta para depurar.`,
      `Quitar stopwords deja huecos en las posiciones; cambiar el analizador exige reindexar.`,
    ],
    practice: ["elasticsearch-analizador-e-indice-invertido"],
  },
];

export default lessons;
