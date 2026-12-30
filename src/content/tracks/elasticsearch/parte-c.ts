import type { Lesson } from "../../types";

/** Elasticsearch, parte C: paginación, aplicación y producción (lecciones 17–24). Plan: docs/curriculum/elasticsearch.md */
const lessons: Lesson[] = [
  // ───────────────────────────── 17 ─────────────────────────────
  {
    slug: "elasticsearch-paginacion-search-after-y-pit",
    title: `Paginación profunda con search_after y PIT`,
    summary: `Pagina sin castigar al clúster: from y size para las primeras páginas, y PIT con search_after para recorrer millones de resultados.`,
    skillId: "elasticsearch",
    level: "avanzado",
    minutes: 9,
    module: `Analizar y recorrer resultados`,
    objective: `paginar sin castigar al clúster: primeras páginas con \`from\`/\`size\` y recorridos completos con PIT + \`search_after\`.`,
    blocks: [
      {
        type: "p",
        text: `Tu equipo necesita exportar todos los pedidos del año, un millón y medio, para el área de finanzas. La primera idea es pedir páginas de 100 con \`from\` y \`size\`, como \`OFFSET\` y \`LIMIT\` en SQL. En la página 101, Elasticsearch responde con un error. No es capricho: te está protegiendo.`,
      },
      { type: "h2", text: `Por qué from y size no escalan` },
      {
        type: "p",
        text: `Recuerda que una búsqueda pregunta a cada shard por sus mejores resultados. Para darte la página que empieza en el resultado 10.000, **cada** shard tiene que calcular y enviar sus primeros 10.100, y el coordinador ordenarlos todos para quedarse con 100. Cuanto más profunda la página, más memoria y más trabajo.`,
      },
      {
        type: "code",
        lang: "json",
        code: `GET /products/_search
{
  "from": 40,
  "size": 20,
  "query": { "match": { "name": "mochila" } },
  "sort": [{ "_score": "desc" }, { "sku": "asc" }]
}`,
        caption: `Página 3 de 20 resultados: perfecto para las primeras páginas`,
      },
      {
        type: "p",
        text: `Por eso \`from + size\` no puede superar 10.000 por defecto (\`index.max_result_window\`). Subir ese límite casi siempre es un error: solo mueves el problema a la memoria. Para una interfaz, \`from\` y \`size\` están bien: casi nadie pasa de la página 10, y puedes cortar la navegación ahí.`,
      },
      {
        type: "check",
        question: `Un buscador de una tienda permite ir hasta la página 500 de resultados. ¿Qué harías?`,
        options: [
          `Subir \`index.max_result_window\` a un millón, para que cualquier página se pueda pedir con \`from\`.`,
          `Limitar la navegación a unas pocas páginas y ofrecer filtros para acotar la búsqueda.`,
          `Pedir todos los resultados de una vez y paginar en el navegador, sin volver a consultar.`,
        ],
        answer: 1,
        explanation: `Nadie revisa la página 500 de una tienda: si no encontró lo que quería, necesita mejores filtros. Subir el límite expone al clúster a peticiones carísimas.`,
      },
      { type: "h2", text: `search_after: seguir desde el último` },
      {
        type: "term",
        term: `Paginación por cursor`,
        definition: `en lugar de «salta N resultados», pides «los siguientes después de este». Cada página cuesta lo mismo, sin importar qué tan lejos estés.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `\`from\` es como decirle al bibliotecario «tráeme los libros del 10.001 al 10.100»: tiene que contar diez mil antes. \`search_after\` es dejar un señalador: «sigue desde aquí». No importa cuántas páginas hayas leído.`,
      },
      {
        type: "p",
        text: `Para que funcione, el orden (\`sort\`) tiene que ser determinista: dos documentos nunca pueden quedar empatados, o alguno se saltearía o se repetiría. Por eso se agrega un **desempate** único al final del \`sort\`. Cada resultado trae su valor \`sort\`, y la página siguiente se pide con los valores del último.`,
      },
      {
        type: "term",
        term: `Point in time (PIT)`,
        definition: `una foto fija del índice en un momento dado. Mientras recorres páginas, los documentos nuevos o borrados no desordenan el resultado.`,
      },
      {
        type: "code",
        lang: "json",
        code: `# 1) Abrir el PIT: devuelve un id
POST /orders/_pit?keep_alive=2m

# 2) Cada página: sin índice en la ruta, el PIT ya lo indica
GET /_search
{
  "size": 100,
  "pit": { "id": "46ToAwMDaWR5...", "keep_alive": "2m" },
  "sort": [{ "created_at": "desc" }, { "_shard_doc": "asc" }],
  "search_after": [1765756800000, 4294967298],
  "track_total_hits": false
}
# 3) Al terminar, cerrarlo
DELETE /_pit
{ "id": "46ToAwMDaWR5..." }`,
        caption: `Recorrer pedidos con PIT y search_after`,
      },
      {
        type: "list",
        items: [
          `\`_shard_doc\` es un desempate que existe solo con PIT: único y muy barato. Sin PIT, usa un campo \`keyword\` único, como \`order_id\`.`,
          `La primera página va sin \`search_after\`; las siguientes copian el \`sort\` del último hit.`,
          `\`keep_alive\` solo debe cubrir el tiempo entre una página y la siguiente; cada petición lo renueva.`,
          `\`track_total_hits: false\` evita recontar el total en cada página.`,
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Un PIT abierto retiene archivos viejos del índice que, si no, se borrarían: consume disco y memoria. Ciérralo siempre al terminar (en un bloque \`finally\` en tu código) y no abras un PIT por cada usuario de tu web: está pensado para recorridos, no para paginar la interfaz.`,
      },
      {
        type: "try",
        prompt: `Un script de exportación ordena solo por \`created_at\` y, al comparar con la base de datos, faltan algunos pedidos. ¿Qué pasó y cómo lo arreglas?`,
        answer: `Varios pedidos tienen el mismo \`created_at\`. Al cortar una página en medio de un empate, \`search_after\` salta los que quedaron del otro lado. Hay que agregar un desempate único al \`sort\`: \`_shard_doc\` con PIT, o un campo único como \`order_id\`.`,
      },
      {
        type: "callout",
        tone: "info",
        text: `Verás código viejo con la Scroll API. Durante años fue la forma de recorrer índices, pero hoy la recomendación es PIT + \`search_after\`. Para copiar datos de un índice a otro dentro del clúster, existe \`_reindex\`, que verás en unas lecciones.`,
      },
      {
        type: "check",
        question: `Tu script recibió una página con 100 pedidos. ¿Qué pones en \`search_after\` para la siguiente?`,
        options: [
          `El número 100, para que la siguiente página empiece después de los 100 pedidos ya leídos.`,
          `Los valores \`sort\` del último pedido recibido, en el mismo orden que el \`sort\`.`,
          `El \`_id\` del primer pedido de la página, que marca dónde empezó la lectura anterior.`,
        ],
        answer: 1,
        explanation: `\`search_after\` no cuenta posiciones: continúa después de los valores de ordenación del último resultado. Deben ir en el mismo orden que los criterios de \`sort\`.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Hasta ahora escribiste peticiones a mano. En una app real todo esto pasa desde tu código. En la próxima lección vas a usar el cliente oficial, cargar datos en lote sin perder errores y mantener Elasticsearch al día con tu base principal.`,
      },
    ],
    keyTakeaways: [
      `\`from + size\` obliga a cada shard a devolver todo hasta esa página: úsalo solo en las primeras.`,
      `\`search_after\` continúa desde los valores \`sort\` del último resultado.`,
      `El \`sort\` necesita un desempate único; con PIT, \`_shard_doc\`.`,
      `El PIT da una foto fija del índice: ciérralo siempre al terminar.`,
    ],
    practice: ["elasticsearch-paginacion-pit-search-after"],
  },

  // ───────────────────────────── 18 ─────────────────────────────
  {
    slug: "elasticsearch-cliente-oficial-y-bulk",
    title: `El cliente oficial, la Bulk API y la sincronización`,
    summary: `Busca e indexa desde Node.js con el cliente oficial, carga datos en lote sin perder errores y mantén Elasticsearch al día con tu base principal.`,
    skillId: "elasticsearch",
    level: "intermedio",
    minutes: 9,
    module: `Desde tu aplicación`,
    objective: `buscar e indexar desde Node.js, cargar datos en lote sin perder errores y mantener Elasticsearch al día con tu base principal.`,
    blocks: [
      {
        type: "p",
        text: `Tu API de Node.js tiene que responder búsquedas de la tienda y, cada noche, cargar 200.000 productos que cambiaron. Hacer una petición HTTP por producto tardaría horas. Además, cuando un precio cambia en PostgreSQL, el buscador tiene que enterarse.`,
      },
      {
        type: "term",
        term: `Cliente oficial`,
        definition: `la biblioteca que publica Elastic para cada lenguaje (\`@elastic/elasticsearch\` en Node.js). Arma las peticiones, maneja las conexiones y reintenta cuando un nodo falla.`,
      },
      { type: "h2", text: `Buscar desde tu código` },
      {
        type: "code",
        lang: "javascript",
        code: `import { Client } from "@elastic/elasticsearch";

const es = new Client({ node: process.env.ES_URL, auth: { apiKey: process.env.ES_API_KEY } });

export async function searchProducts(text, maxPrice) {
  const res = await es.search({
    index: "products",
    size: 20,
    query: { bool: {
      must: [{ match: { name: text } }],
      filter: [{ range: { price: { lte: maxPrice } } }],
    } },
  });
  return res.hits.hits.map((h) => ({ id: h._id, ...h._source }));
}`,
        caption: `Un único cliente para toda la app y la consulta como objeto`,
      },
      {
        type: "p",
        text: `El cliente se crea **una sola vez** y se reutiliza: mantiene conexiones abiertas. La dirección y la API key vienen de variables de entorno, nunca escritas en el código. Y la consulta es un objeto de JavaScript con el mismo Query DSL que ya conoces: el cliente lo convierte en JSON.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Nunca armes la consulta pegando strings, como \`'{"match":{"name":"' + texto + '"}}'\`. Un usuario que escriba comillas rompe el JSON o, peor, mete cláusulas propias. Pasa el texto como valor dentro de un objeto y deja que el cliente lo serialice.`,
      },
      {
        type: "check",
        question: `Un compañero crea un \`new Client(...)\` dentro de la función que atiende cada búsqueda. ¿Qué problema trae?`,
        options: [
          `Ninguno: es lo recomendado, para que cada búsqueda empiece con un cliente limpio.`,
          `Abre conexiones nuevas en cada petición: más lento y puede agotar conexiones bajo carga.`,
          `Que el cliente no funciona dentro de funciones asíncronas y las búsquedas quedan colgadas.`,
        ],
        answer: 1,
        explanation: `El cliente está pensado para crearse una vez por proceso y reutilizarse. Crear uno por petición desperdicia conexiones y suma latencia en cada búsqueda.`,
      },
      { type: "h2", text: `Cargar en lote: la Bulk API` },
      {
        type: "term",
        term: `Bulk API`,
        definition: `un endpoint que recibe muchas operaciones (indexar, actualizar, borrar) en una sola petición. Ahorra casi todo el costo de ir y volver por la red.`,
      },
      {
        type: "code",
        lang: "json",
        code: `POST /_bulk
{ "index": { "_index": "products", "_id": "sku-1" } }
{ "name": "Mochila 20L", "price": 45 }
{ "update": { "_index": "products", "_id": "sku-2" } }
{ "doc": { "price": 39 } }
{ "delete": { "_index": "products", "_id": "sku-old" } }`,
        caption: `Tres operaciones en una petición: una línea de acción y, salvo en delete, una de datos`,
      },
      {
        type: "term",
        term: "Backoff",
        definition: `esperar cada vez más entre reintentos (1 s, 2 s, 4 s…) para darle aire a un servidor saturado en lugar de insistir de golpe.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Una respuesta bulk con HTTP 200 **puede traer errores** adentro. Hay que revisar el campo \`errors\` y el estado de cada elemento de \`items\`. Muchos procesos de carga pierden datos en silencio por mirar solo el código HTTP. Los elementos con estado 429 (cola llena) se reintentan con backoff.`,
      },
      {
        type: "code",
        lang: "javascript",
        code: `const stats = await es.helpers.bulk({
  datasource: changedProducts,
  onDocument: (p) => ({ index: { _index: "products", _id: p.sku } }),
  onDrop: (fail) => console.error("No se indexó", fail.document.sku, fail.error),
});
console.log(\`ok: \${stats.successful}, fallidos: \${stats.failed}\`);`,
        caption: `El helper de bulk arma los lotes, reintenta los 429 y te avisa de cada fallo`,
      },
      {
        type: "p",
        text: `El helper divide la lista en lotes, los envía en paralelo, reintenta lo que Elasticsearch rechazó por saturación y llama a \`onDrop\` con cada documento que no pudo guardar. Es la forma recomendada de cargar volumen desde Node.js. Usar tu \`sku\` como \`_id\` hace que repetir la carga reemplace documentos en lugar de duplicarlos.`,
      },
      { type: "h2", text: `Mantenerlo al día con tu base` },
      {
        type: "term",
        term: `Consistencia eventual`,
        definition: `los datos de dos sistemas no coinciden en cada instante, pero se igualan poco después. Es lo normal entre tu base principal y Elasticsearch.`,
      },
      {
        type: "p",
        text: `Escribir en PostgreSQL y en Elasticsearch desde la misma petición parece simple, pero si la segunda escritura falla, quedan distintos para siempre. Lo robusto es guardar en la base un registro del cambio y que un proceso aparte lo lleve a Elasticsearch, reintentando hasta lograrlo. Otra opción es leer los cambios del registro interno de la base con herramientas de captura de cambios (CDC).`,
      },
      {
        type: "try",
        prompt: `Dos cambios del mismo producto llegan desordenados al proceso que indexa: primero el precio nuevo y después el viejo. ¿Cómo evitas que el viejo pise al nuevo?`,
        answer: `Indexando con versión externa: \`version_type: "external"\` y \`version\` igual a un número que crece con cada cambio en la base (por ejemplo, la fecha de actualización en milisegundos). Elasticsearch rechaza la escritura si su versión es menor que la guardada. Para lecturas y escrituras propias existen \`if_seq_no\` e \`if_primary_term\`, que fallan si alguien cambió el documento desde que lo leíste.`,
      },
      {
        type: "check",
        question: `Un proceso de carga nocturna muestra «todo OK» porque recibió HTTP 200, pero faltan productos en el buscador. ¿Qué revisas primero?`,
        options: [
          `La conexión de red entre la app y el clúster, por si se cortó a mitad de la carga.`,
          `El campo \`errors\` y los \`items\` de la respuesta bulk: algunos documentos pueden fallar con un 200.`,
          `El tamaño del disco del servidor de la app, por si los archivos de la carga no se escribieron.`,
        ],
        answer: 1,
        explanation: `La Bulk API responde 200 si la petición llegó bien, aunque algunos elementos fallen, por ejemplo por un mapping estricto o una cola llena. Los errores están elemento por elemento.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Tu app ya lee y escribe. Pero un día vas a necesitar cambiar el mapping de un índice que está en producción, y ya sabes que el tipo de un campo no se cambia. La próxima lección muestra cómo hacerlo sin cortar el servicio.`,
      },
    ],
    keyTakeaways: [
      `Crea un único cliente por proceso y pasa la consulta como objeto, nunca concatenando strings.`,
      `La Bulk API carga en lote; revisa siempre \`errors\` y cada elemento de \`items\`.`,
      `\`helpers.bulk\` arma lotes, reintenta los 429 con backoff y reporta cada fallo.`,
      `Sincroniza desde tu base con un proceso que reintenta, y usa versiones para no pisar datos nuevos.`,
    ],
  },

  // ───────────────────────────── 19 ─────────────────────────────
  {
    slug: "elasticsearch-alias-y-reindexar-sin-cortes",
    title: `Alias y reindexar sin cortes`,
    summary: `Cambia el mapping de un índice en producción sin cortar el servicio: un índice nuevo, _reindex y un cambio atómico de alias.`,
    skillId: "elasticsearch",
    level: "avanzado",
    minutes: 8,
    module: `Desde tu aplicación`,
    objective: `cambiar el mapping de un índice en producción con \`_reindex\` y un cambio atómico de alias, sin cortar el servicio.`,
    blocks: [
      {
        type: "p",
        text: `El campo \`price\` de tu índice de productos quedó como texto y tienes que pasarlo a número. Ya sabes que no se puede cambiar en el lugar: hace falta un índice nuevo. Pero tu app busca en \`products\` todo el día y no quieres cambiar código ni cortar el buscador para hacer el cambio.`,
      },
      {
        type: "term",
        term: "Alias",
        definition: `un nombre alternativo que apunta a uno o más índices reales. Tu app usa el alias, y tú decides a qué índice apunta en cada momento.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Un alias es como el número de atención al cliente de una empresa. Los clientes siempre marcan el mismo número; por detrás, la empresa puede cambiar de oficina o de proveedor de telefonía sin que nadie se entere ni tenga que anotar un número nuevo.`,
      },
      { type: "h2", text: `El plan en tres pasos` },
      {
        type: "diagram",
        caption: `La app siempre usa el alias products; por detrás, el alias pasa del índice viejo al nuevo en un solo paso.`,
        layout: "flow",
        nodes: [
          { label: `Crear products-v2`, sub: `con el mapping corregido` },
          { label: "_reindex", sub: `copia v1 → v2 en el clúster` },
          { label: `Mover el alias`, sub: `products: v1 → v2`, highlight: true },
          { label: `Borrar products-v1`, sub: `cuando todo está bien` },
        ],
      },
      {
        type: "code",
        lang: "json",
        code: `# 1) Índice nuevo con el mapping corregido (aquí, solo el campo que cambia)
PUT /products-v2
{ "mappings": { "properties": { "price": { "type": "scaled_float", "scaling_factor": 100 } } } }

# 2) Copiar los datos dentro del clúster, en segundo plano
POST /_reindex?wait_for_completion=false
{ "source": { "index": "products-v1" }, "dest": { "index": "products-v2" } }

# 3) Mover el alias de un índice al otro, en un solo paso
POST /_aliases
{ "actions": [
  { "remove": { "index": "products-v1", "alias": "products" } },
  { "add":    { "index": "products-v2", "alias": "products", "is_write_index": true } }
] }`,
        caption: `Reindexar sin tiempo de inactividad`,
      },
      {
        type: "term",
        term: "_reindex",
        definition: `una operación que copia documentos de un índice a otro dentro del clúster, volviendo a indexarlos con el mapping del índice de destino.`,
      },
      {
        type: "p",
        text: `Con \`wait_for_completion=false\`, \`_reindex\` responde enseguida con el id de una tarea, que sigues con \`GET /_tasks/<id>\`. Cuando termina, compara la cantidad de documentos de los dos índices con \`_count\` y prueba algunas búsquedas en \`products-v2\` directamente.`,
      },
      {
        type: "term",
        term: `Operación atómica`,
        definition: `un cambio que ocurre todo junto o no ocurre. Mover el alias con \`_aliases\` es atómico: no hay un instante en que \`products\` no apunte a nada.`,
      },
      {
        type: "check",
        question: `¿Por qué el paso 3 usa una sola petición con \`remove\` y \`add\`, en lugar de dos peticiones separadas?`,
        options: [
          `Porque es más corto de escribir y se ve todo el cambio en un solo lugar.`,
          `Porque así el cambio es atómico: nunca hay un momento sin índice detrás del alias.`,
          `Porque Elasticsearch no permite borrar un alias con una petición propia, solo dentro de \`_aliases\`.`,
        ],
        answer: 1,
        explanation: `Con dos peticiones, entre la primera y la segunda las búsquedas a \`products\` fallarían. Juntas en \`_aliases\`, se aplican a la vez.`,
      },
      { type: "h2", text: `Lo que se escribe mientras copias` },
      {
        type: "callout",
        tone: "warning",
        text: `Mientras \`_reindex\` corre, tu app sigue escribiendo en \`products-v1\`. Esos cambios no llegan a \`v2\`. Planifícalo antes: escribir en ambos índices durante la migración, volver a copiar los documentos modificados después de cierta fecha, o pausar las escrituras unos minutos durante el cambio de alias.`,
      },
      {
        type: "try",
        prompt: `Tu app de reservas escribe cambios todo el tiempo, y cada documento tiene \`updated_at\`. Empiezas el \`_reindex\` a las 10:00 y termina a las 10:40. ¿Cómo recuperas los cambios de esos 40 minutos?`,
        answer: `Antes de mover el alias, lanzas un segundo \`_reindex\` con una consulta \`range\` sobre \`updated_at\` mayor o igual a las 10:00, para copiar solo lo que cambió. Si las escrituras no paran nunca, conviene además que la app escriba en ambos índices durante la migración. Recién entonces mueves el alias.`,
      },
      {
        type: "term",
        term: `Index template`,
        definition: `una plantilla que define settings y mapping para todo índice nuevo cuyo nombre coincida con un patrón, como \`products-*\`.`,
      },
      {
        type: "p",
        text: `Si cada versión del índice nace de una plantilla con el patrón \`products-*\`, \`products-v2\` recibe el mapping correcto de forma automática y nadie lo arma a mano. Guarda esa plantilla en tu repositorio junto al código: es la definición oficial de tu índice.`,
      },
      {
        type: "check",
        question: `Tu app hoy escribe y busca en el índice \`products\` (un índice real, no un alias). ¿Qué cambio conviene hacer antes de la próxima migración?`,
        options: [
          `Ninguno: el nombre del índice no importa, porque reindexar ya copia los datos al nuevo.`,
          `Cambiar la app para que use \`products-v1\`, y en cada migración pasarla al nombre del índice nuevo.`,
          `Que la app use un alias \`products\` que apunte al índice real, como \`products-v1\`, y moverlo después.`,
        ],
        answer: 2,
        explanation: `Si la app usa el nombre del índice real, cada migración exige cambiar código. Con un alias desde el principio, cambiar de índice es mover el alias.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Los alias resuelven cambios de un índice. Pero los logs y los eventos son otro problema: crecen sin parar y los datos viejos se consultan poco. En la próxima lección vas a dejar que Elasticsearch los rote, los mueva y los borre solo.`,
      },
    ],
    keyTakeaways: [
      `Haz que tu app use siempre un alias, nunca el nombre del índice real.`,
      `Para cambiar un mapping: índice nuevo, \`_reindex\` y mover el alias en una sola petición.`,
      `Planifica las escrituras que llegan mientras corre el \`_reindex\`.`,
      `Las index templates dan a cada índice nuevo el mapping correcto sin armarlo a mano.`,
    ],
  },

  // ───────────────────────────── 20 ─────────────────────────────
  {
    slug: "elasticsearch-rollover-ilm-y-data-streams",
    title: `Datos que crecen: rollover, ILM y data streams`,
    summary: `Guarda logs y eventos en un data stream que rota solo, mueve lo viejo a almacenamiento barato y borra lo que ya no necesitas.`,
    skillId: "elasticsearch",
    level: "avanzado",
    minutes: 9,
    module: `Desde tu aplicación`,
    objective: `guardar logs y eventos en un data stream con retención y fases hot, warm, cold y delete.`,
    blocks: [
      {
        type: "p",
        text: `Tu API genera varios gigas de logs por día. Si van todos a un índice, en un año tienes shards gigantes, y borrar lo de hace más de 90 días significa eliminar millones de documentos uno a uno: lento y pesado. Además, lo de hace un mes casi nadie lo mira, pero ocupa disco caro.`,
      },
      { type: "h2", text: `Rollover: un índice nuevo cada tanto` },
      {
        type: "term",
        term: "Rollover",
        definition: `crear un índice nuevo para las escrituras cuando el actual llega a cierto tamaño o antigüedad. Los anteriores quedan para lectura.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como un cuaderno de registro: cuando se llena, empiezas uno nuevo y guardas el viejo en un estante. Si la regla es conservar tres meses, tiras cuadernos enteros, no arrancas página por página. Borrar un índice completo es casi gratis.`,
      },
      {
        type: "term",
        term: `ILM (Index Lifecycle Management)`,
        definition: `políticas que dicen qué hacer con un índice según su edad: rotarlo, compactarlo, moverlo a almacenamiento más barato y, al final, borrarlo.`,
      },
      {
        type: "diagram",
        caption: `Las fases de una política ILM típica; cada índice pasa por ellas a medida que envejece.`,
        layout: "flow",
        nodes: [
          { label: "hot", sub: `recibe escrituras, discos rápidos`, highlight: true },
          { label: "warm", sub: `solo lectura, compactado` },
          { label: "cold", sub: `consultas raras, más barato` },
          { label: "delete", sub: `se borra entero` },
        ],
      },
      {
        type: "code",
        lang: "json",
        code: `PUT /_ilm/policy/logs-policy
{ "policy": { "phases": {
  "hot":    { "actions": { "rollover": { "max_primary_shard_size": "50gb", "max_age": "1d" } } },
  "warm":   { "min_age": "7d",  "actions": { "forcemerge": { "max_num_segments": 1 } } },
  "cold":   { "min_age": "30d", "actions": { "searchable_snapshot": { "snapshot_repository": "s3-repo" } } },
  "delete": { "min_age": "90d", "actions": { "delete": {} } }
} } }`,
        caption: `Rotar cada día o cada 50 GB, compactar a los 7 días, archivar a los 30 y borrar a los 90`,
      },
      {
        type: "p",
        text: `Las edades (\`min_age\`) se cuentan desde el rollover de cada índice, no desde que se creó. En \`warm\`, \`forcemerge\` junta los archivos internos del índice en uno, porque ya no recibirá escrituras. En \`cold\`, el índice pasa a vivir en un snapshot (una copia de respaldo que verás en la última lección) guardado en almacenamiento de objetos como S3, mucho más barato que un disco rápido, y se sigue pudiendo buscar.`,
      },
      {
        type: "check",
        question: `Con esta política, ¿cuándo se borra un índice que hizo rollover el 1 de marzo?`,
        options: [
          `90 días después de que se creó el primer índice del data stream.`,
          `Unos 90 días después del 1 de marzo, porque \`min_age\` se cuenta desde su rollover.`,
          `Nunca: ILM solo mueve los índices de fase, y hay que borrarlos a mano.`,
        ],
        answer: 1,
        explanation: `Cada índice tiene su propio reloj, que empieza cuando hace rollover. Así, cada día se borra el índice que cumplió 90 días, sin tocar a los demás.`,
      },
      { type: "h2", text: `Data streams: todo empaquetado` },
      {
        type: "term",
        term: `Data stream`,
        definition: `un nombre único para datos con fecha que solo se agregan, como logs o eventos. Por detrás, Elasticsearch crea y rota índices ocultos según su política.`,
      },
      {
        type: "code",
        lang: "json",
        code: `PUT /_index_template/logs-api
{
  "index_patterns": ["logs-api-*"],
  "data_stream": {},
  "priority": 200,
  "template": {
    "settings": { "index.lifecycle.name": "logs-policy" },
    "mappings": { "properties": { "@timestamp": { "type": "date" }, "level": { "type": "keyword" } } }
  }
}

POST /logs-api-prod/_doc
{ "@timestamp": "2026-12-15T10:00:00Z", "level": "error", "message": "timeout" }`,
        caption: `Una plantilla de data stream con la política ILM, y el primer log`,
      },
      {
        type: "p",
        text: `La plantilla dice: todo lo que se llame \`logs-api-*\` es un data stream con esta política y este mapping. La primera escritura a \`logs-api-prod\` crea el data stream solo. Tu app siempre escribe y busca en ese nombre; los índices reales (\`.ds-logs-api-prod-…\`) los maneja Elasticsearch.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Un data stream solo admite agregar: cada documento necesita \`@timestamp\` y no puedes actualizarlo por id como un producto. Es perfecto para logs, métricas y eventos; no sirve para un catálogo que cambia. Para eso sigue usando un índice con alias.`,
      },
      {
        type: "try",
        prompt: `Tu equipo guarda eventos de clics. Solo necesitan 30 días, nadie mira nada de más de una semana y no quieren mantener políticas complejas. ¿Qué configurarías?`,
        answer: `Un data stream con una política simple: rollover en hot y borrado a los 30 días, sin warm ni cold. Aún más simple: el **data stream lifecycle**, donde en la plantilla declaras solo \`"lifecycle": { "data_retention": "30d" }\` y Elasticsearch se encarga del rollover y del borrado.`,
      },
      {
        type: "callout",
        tone: "info",
        text: `Las fases \`cold\` y \`frozen\` con searchable snapshots dependen de tu plan o suscripción y de tener un repositorio de snapshots configurado. Si no los tienes, una política hot → delete ya resuelve lo más importante: rotar y borrar sin esfuerzo.`,
      },
      {
        type: "check",
        question: `¿Cuál de estos datos NO conviene guardar en un data stream?`,
        options: [
          `Los logs de acceso de tu API, con una línea por petición.`,
          `Las métricas de CPU de tus servidores cada 10 segundos.`,
          `El catálogo de productos, cuyos precios se actualizan a diario.`,
        ],
        answer: 2,
        explanation: `Los data streams son para datos con fecha que solo se agregan. Un catálogo se actualiza por id, así que va en un índice normal detrás de un alias.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Ya sabes modelar, buscar y organizar datos en el tiempo. Queda lo que separa un prototipo de un sistema en producción. Empiezas por cómo probar tus búsquedas con tests automáticos y cómo desplegar los cambios.`,
      },
    ],
    keyTakeaways: [
      `El rollover crea índices nuevos por tamaño o edad; borrar índices enteros es casi gratis.`,
      `ILM mueve cada índice por fases hot, warm, cold y delete según su edad desde el rollover.`,
      `Un data stream es un nombre para datos con fecha que solo se agregan, con rotación automática.`,
      `El data stream lifecycle con \`data_retention\` es la opción más simple para retener y borrar.`,
    ],
  },

  // ───────────────────────────── 21 ─────────────────────────────
  {
    slug: "elasticsearch-tests-y-despliegue",
    title: `Tests y despliegue`,
    summary: `Prueba tus búsquedas contra un Elasticsearch real y desechable, versiona mappings y políticas como código y elige dónde desplegar.`,
    skillId: "elasticsearch",
    level: "avanzado",
    minutes: 9,
    module: `En producción`,
    objective: `probar tus búsquedas contra un Elasticsearch real y desechable, versionar mappings y políticas como código y elegir dónde desplegar.`,
    blocks: [
      {
        type: "p",
        text: `Alguien cambió el analizador del nombre «para mejorar los resultados» y, sin que nadie lo notara, «cancion» dejó de encontrar «Canción». Los clientes se quejaron una semana después. Un test de cinco líneas lo habría detectado antes de llegar a producción.`,
      },
      { type: "h2", text: `Testear contra un Elasticsearch real` },
      {
        type: "p",
        text: `Simular Elasticsearch con un objeto falso no sirve para búsquedas: lo que quieres comprobar es justamente cómo analiza y puntúa el motor de verdad. La práctica habitual es levantar un Elasticsearch real en un contenedor durante los tests y tirarlo al terminar.`,
      },
      {
        type: "term",
        term: "Testcontainers",
        definition: `una biblioteca que, desde tus tests, arranca contenedores de Docker (como Elasticsearch o PostgreSQL) y los borra al terminar, para probar contra servicios reales.`,
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { ElasticsearchContainer } from "@testcontainers/elasticsearch";
import { Client } from "@elastic/elasticsearch";
import { test, expect } from "vitest";

test("encuentra el producto sin importar mayúsculas", async () => {
  await using es = await new ElasticsearchContainer("docker.elastic.co/elasticsearch/elasticsearch:9.6.0").start();
  const client = new Client({ node: es.getHttpUrl(), auth: { username: es.getUsername(), password: es.getPassword() } });

  await client.indices.create({ index: "products", settings: { number_of_shards: 1 },
    mappings: { properties: { name: { type: "text" } } } });
  await client.index({ index: "products", document: { name: "Canción de cuna" }, refresh: true });

  const res = await client.search({ index: "products", query: { match: { name: "CANCIÓN" } } });
  expect(res.hits.hits).toHaveLength(1);
});`,
        caption: `Un test con un Elasticsearch de verdad que se borra solo al terminar`,
      },
      {
        type: "p",
        text: `Tres detalles que hacen confiable este test: \`await using\` apaga el contenedor al salir del bloque; \`refresh: true\` en la escritura hace que el documento sea buscable antes de la búsqueda; y \`number_of_shards: 1\` evita las diferencias de score entre shards que viste en la lección de BM25. En tu proyecto real, crea el índice con tu mapping y tu plantilla verdaderos.`,
      },
      {
        type: "check",
        question: `¿Por qué en tests sí está bien usar \`refresh: true\`, si en producción se desaconseja?`,
        options: [
          `Porque en tests Elasticsearch no hace refresh automático y sin forzarlo nada sería buscable.`,
          `Porque en tests hay pocos documentos y la búsqueda debe ver lo recién escrito; ahí el costo no importa.`,
          `Porque \`refresh: true\` solo funciona en contenedores y en producción el clúster lo ignora.`,
        ],
        answer: 1,
        explanation: `Forzar refresh en cada escritura crea muchos archivos pequeños: en producción eso daña el rendimiento. En un test con diez documentos, lo que importa es que el resultado sea determinista.`,
      },
      {
        type: "term",
        term: `Test de regresión de relevancia`,
        definition: `un test que guarda un conjunto de búsquedas importantes con los resultados que deben salir arriba, y falla si un cambio los empuja hacia abajo.`,
      },
      {
        type: "p",
        text: `Además de los tests de «encuentra o no encuentra», arma unos pocos tests con búsquedas reales de tus usuarios y comprueba que el resultado esperado quede entre los primeros. Es la versión automática de la lista de juicios de la lección de relevancia.`,
      },
      { type: "h2", text: `Mappings y políticas como código` },
      {
        type: "p",
        text: `Las plantillas, las políticas ILM y los alias son parte de tu sistema tanto como el código. Guárdalos en el repositorio y aplícalos con un script en cada despliegue. Crear o actualizar una plantilla o una política con \`PUT\` da el mismo resultado si se repite, así que el script puede correr siempre sin miedo.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Si alguien cambia un mapping a mano desde Kibana en producción, el próximo entorno que levantes no lo tendrá y nadie sabrá por qué los resultados difieren. Todo cambio de plantillas o políticas pasa por el repositorio y la revisión de código.`,
      },
      { type: "h2", text: `Dónde desplegarlo` },
      {
        type: "compare",
        caption: `Tres formas comunes de correr Elasticsearch en producción`,
        columns: [`Quién opera los nodos`, `Conviene cuando`],
        rows: [
          { label: `Elastic Cloud (Hosted o Serverless)`, values: ["Elastic", `El equipo es chico y prefiere pagar para no operar el clúster`] },
          { label: `Kubernetes con ECK`, values: [`Tu equipo, con el operador oficial de Elastic`, `Ya operas Kubernetes y quieres automatizar despliegues y actualizaciones`] },
          { label: `Máquinas propias`, values: [`Tu equipo, a mano`, `Tienes requisitos especiales y experiencia operando el stack`] },
        ],
      },
      {
        type: "p",
        text: `Si operas los nodos tú, las actualizaciones se hacen **nodo por nodo** (rolling upgrade), sin apagar el clúster: dentro de una misma versión mayor, o desde la última versión menor de la anterior, como de 8.19 a 9.x. Antes de cambiar de versión mayor, corre el Upgrade Assistant y toma un snapshot.`,
      },
      {
        type: "try",
        prompt: `Tu equipo tiene dos desarrolladores, no tiene a nadie de infraestructura y necesita un buscador para una tienda mediana. ¿Qué opción de despliegue elegirías y qué automatizarías desde el día uno?`,
        answer: `Probablemente Elastic Cloud: el costo de operar nodos, actualizaciones y backups por tu cuenta sería alto para dos personas. Desde el día uno: tests con Testcontainers en el CI y un script versionado que aplique plantillas, políticas y alias en cada despliegue.`,
      },
      {
        type: "check",
        question: `Un compañero quiere probar las búsquedas con un mock que devuelve resultados fijos. ¿Qué le dirías?`,
        options: [
          `Que está perfecto: es más rápido y prueba lo mismo, porque Elasticsearch ya está probado.`,
          `Que sirve para el resto de la app, pero la búsqueda en sí (análisis, score) solo se prueba contra un Elasticsearch real.`,
          `Que los tests de búsqueda no hacen falta si el mapping se revisa a mano antes de cada despliegue.`,
        ],
        answer: 1,
        explanation: `Un mock devuelve lo que tú le dices: no detecta un analizador roto ni un mapping mal hecho. Para la lógica que rodea a la búsqueda está bien; para la búsqueda misma, usa un Elasticsearch real.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Con tests y despliegues ordenados, el siguiente frente es la seguridad: quién puede llegar al clúster, con qué credenciales y qué puede ver cada uno.`,
      },
    ],
    keyTakeaways: [
      `Prueba tus búsquedas contra un Elasticsearch real en un contenedor, no contra un mock.`,
      `En tests usa \`refresh: true\` y un solo shard para resultados deterministas.`,
      `Versiona plantillas, políticas ILM y alias en el repositorio y aplícalos en cada despliegue.`,
      `Elige entre Elastic Cloud, ECK o nodos propios según quién va a operarlos.`,
    ],
  },

  // ───────────────────────────── 22 ─────────────────────────────
  {
    slug: "elasticsearch-seguridad-acceso-y-roles",
    title: `Seguridad: red, API keys y roles`,
    summary: `Cierra el acceso de red, da a cada app una API key de mínimo privilegio y aísla datos con seguridad a nivel de documento y de campo.`,
    skillId: "elasticsearch",
    level: "avanzado",
    minutes: 9,
    module: `En producción`,
    objective: `cerrar el acceso de red, dar a cada app una API key de mínimo privilegio y aislar datos con seguridad a nivel de documento y campo.`,
    blocks: [
      {
        type: "p",
        text: `Durante años, miles de Elasticsearch quedaron abiertos a internet sin contraseña, y con ellos se filtraron datos de millones de personas. Hoy la seguridad viene activada por defecto. Tu trabajo es no desactivarla y configurarla con criterio: quién llega, con qué credencial y qué puede ver.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un edificio de oficinas: primero, la puerta no da a la calle (red privada). Después, cada persona entra con su tarjeta (autenticación). Y la tarjeta abre solo los pisos que le corresponden (roles). Si una de las capas falla, las otras siguen protegiendo.`,
      },
      { type: "h2", text: `Primera capa: la red` },
      {
        type: "p",
        text: `Elasticsearch usa el puerto 9200 para las peticiones de clientes y el 9300 para que los nodos hablen entre sí. Ninguno debe estar abierto a internet. Los nodos viven en una red privada y solo tus servicios, o un proxy, llegan a ellos.`,
      },
      {
        type: "term",
        term: "TLS",
        definition: `el cifrado que usa HTTPS. Impide que alguien en la red lea o modifique el tráfico, y permite verificar que hablas con el servidor correcto.`,
      },
      {
        type: "p",
        text: `Elasticsearch cifra con TLS tanto el tráfico entre nodos (así un nodo falso no puede unirse al clúster) como el de los clientes. En tu app, verifica siempre el certificado del servidor: desactivar esa verificación «para que funcione» abre la puerta a que alguien se haga pasar por tu clúster.`,
      },
      { type: "h2", text: `Segunda capa: credenciales para cada app` },
      {
        type: "term",
        term: `API key`,
        definition: `una credencial para programas, con permisos acotados y fecha de vencimiento, que puedes revocar sin afectar a nadie más.`,
      },
      {
        type: "code",
        lang: "json",
        code: `POST /_security/api_key
{
  "name": "catalog-search-prod",
  "expiration": "90d",
  "role_descriptors": {
    "catalog_read": {
      "indices": [{ "names": ["products"], "privileges": ["read"] }]
    }
  },
  "metadata": { "team": "catalogo" }
}`,
        caption: `Una API key que solo puede leer el índice products y vence en 90 días`,
      },
      {
        type: "p",
        text: `El usuario \`elastic\` es el superusuario: úsalo solo para la configuración inicial y emergencias. Cada servicio recibe su propia API key con lo mínimo que necesita; las personas entran con el login de la empresa (SAML, OpenID Connect o LDAP), así, cuando alguien se va, pierde el acceso automáticamente.`,
      },
      {
        type: "check",
        question: `El servicio de búsqueda de la tienda solo lee productos, pero usa el usuario \`elastic\`. Alguien roba esa credencial. ¿Qué puede hacer?`,
        options: [
          `Solo leer productos, igual que el servicio que la usaba.`,
          `Cualquier cosa: leer todos los índices, borrarlos y cambiar la seguridad.`,
          `Nada, porque las credenciales de \`elastic\` vencen solas a las pocas horas.`,
        ],
        answer: 1,
        explanation: `\`elastic\` es superusuario: quien lo tenga controla todo el clúster. Con una API key de solo lectura sobre \`products\`, el daño posible se reduce a leer un catálogo que probablemente ya es público.`,
      },
      { type: "h2", text: `Tercera capa: qué ve cada uno` },
      {
        type: "term",
        term: `Seguridad a nivel de documento y de campo`,
        definition: `reglas dentro de un rol que hacen que un usuario vea solo ciertos documentos (por ejemplo, de su región) y oculte ciertos campos (por ejemplo, el documento de identidad).`,
      },
      {
        type: "code",
        lang: "json",
        code: `PUT /_security/role/support_latam
{
  "indices": [{
    "names": ["tickets-*"],
    "privileges": ["read"],
    "query": { "term": { "region": "latam" } },
    "field_security": { "grant": ["*"], "except": ["customer.national_id"] }
  }]
}`,
        caption: `Los agentes de soporte de Latinoamérica ven solo sus tickets y sin el documento del cliente`,
      },
      {
        type: "p",
        text: `Para quien tenga este rol, los tickets de otras regiones simplemente no existen, y el campo \`customer.national_id\` no aparece. Es más seguro que confiar en que la app agregue el filtro en cada consulta: si un programador lo olvida, el clúster igual lo aplica. En instalaciones propias, estas funciones dependen de la suscripción.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `No le des al usuario final el poder de escribir consultas: nada de pasar su texto a \`query_string\` ni de aceptar JSON de consulta desde el navegador. Construye la consulta en tu backend con su texto como valor. Si muchas consultas comparten forma, las search templates guardan la consulta en el clúster con variables.`,
      },
      {
        type: "try",
        prompt: `Haz una lista de las credenciales y permisos para: la API de búsqueda de la tienda, el proceso nocturno que indexa productos y una analista que arma tableros en Kibana.`,
        answer: `API de búsqueda: API key con \`read\` sobre \`products\`. Proceso de carga: otra API key con \`write\` (y \`create_index\` si crea versiones nuevas) sobre \`products-*\`. Analista: entra con el login de la empresa y un rol de solo lectura sobre los índices que analiza, sin permisos de administración. Ninguno usa \`elastic\`.`,
      },
      {
        type: "list",
        items: [
          `Activa el registro de auditoría para guardar accesos denegados y cambios de seguridad.`,
          `Guarda las API keys en el gestor de secretos y rótalas antes de que venzan.`,
          `Protege el bucket de snapshots: contiene todos tus datos.`,
          `Actualiza a las versiones de mantenimiento: traen parches de seguridad.`,
        ],
      },
      {
        type: "check",
        question: `Un SaaS guarda los documentos de todos sus clientes en un índice compartido. ¿Cuál es la forma más segura de que cada cliente vea solo lo suyo al usar Kibana?`,
        options: [
          `Pedirles que siempre filtren por su id de cliente en cada búsqueda y en cada panel.`,
          `Un rol por cliente con seguridad a nivel de documento que filtre por \`tenant_id\`.`,
          `Ocultar el campo \`tenant_id\` para que nadie pueda filtrar por el id de otro cliente.`,
        ],
        answer: 1,
        explanation: `Con seguridad a nivel de documento, el filtro lo aplica el clúster en cada consulta, sin depender de que alguien se acuerde. Ocultar el campo no impide ver los documentos de otros.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Tu clúster ya es seguro. Ahora toca que sea rápido: cuántos shards crear, cómo cargar un millón de documentos sin ahogarlo y cómo encontrar la consulta lenta que frena todo.`,
      },
    ],
    keyTakeaways: [
      `Nunca expongas los puertos 9200 ni 9300 a internet y verifica siempre el certificado TLS.`,
      `Cada servicio usa su propia API key de mínimo privilegio; \`elastic\` es solo para emergencias.`,
      `La seguridad a nivel de documento y campo aplica el aislamiento en el clúster, no en la app.`,
      `Construye las consultas en el backend: el usuario aporta valores, no sintaxis.`,
    ],
  },

  // ───────────────────────────── 23 ─────────────────────────────
  {
    slug: "elasticsearch-rendimiento-shards-ingesta-y-consultas",
    title: `Rendimiento: shards, ingesta y consultas`,
    summary: `Dimensiona shards, acelera una carga masiva, escribe consultas que aprovechan la caché y encuentra las lentas con profile y el slow log.`,
    skillId: "elasticsearch",
    level: "avanzado",
    minutes: 9,
    module: `En producción`,
    objective: `dimensionar shards, acelerar una carga masiva y encontrar consultas lentas con \`profile\` y el slow log.`,
    blocks: [
      {
        type: "p",
        text: `El buscador tarda dos segundos en las horas pico y la carga nocturna ya no termina antes del amanecer. La tentación es agregar máquinas. Pero en Elasticsearch, buena parte del rendimiento se decide antes: en cuántos shards creaste, en cómo llegan los datos y en cómo están escritas las consultas.`,
      },
      { type: "h2", text: `El tamaño de los shards` },
      {
        type: "term",
        term: "Oversharding",
        definition: `tener demasiados shards para la cantidad de datos. Cada shard consume memoria y trabajo de coordinación, aunque esté casi vacío.`,
      },
      {
        type: "p",
        text: `La guía de Elastic sugiere shards de entre 10 y 50 GB aproximadamente. Shards enormes tardan mucho en moverse o recuperarse si un nodo cae; shards diminutos desperdician recursos. Un clásico: un índice por día con 5 shards para 50 MB de logs. En un año son casi 2.000 shards casi vacíos.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Los shards son como cajas en una mudanza. Cajas gigantes no las levanta nadie; cien cajas con un solo libro cada una hacen que la mudanza dure el triple. Lo eficiente es un tamaño razonable.`,
      },
      {
        type: "check",
        question: `Un índice de logs crece 2 GB por día con un índice diario de 3 primarios. ¿Qué cambiarías?`,
        options: [
          `Subir a 10 primarios por índice diario, para que la escritura se reparta más.`,
          `Usar rollover por tamaño (por ejemplo, 30–50 GB por shard) en vez de un índice por día.`,
          `Desactivar las réplicas, para que cada índice diario ocupe la mitad de espacio.`,
        ],
        answer: 1,
        explanation: `Con 2 GB por día, cada shard queda en menos de 1 GB: oversharding. El rollover por \`max_primary_shard_size\` crea índices nuevos cuando hace falta, con shards de buen tamaño.`,
      },
      { type: "h2", text: `Cargas masivas más rápidas` },
      {
        type: "code",
        lang: "json",
        code: `# Antes de la carga inicial de un índice nuevo
PUT /products-v2/_settings
{ "index": { "refresh_interval": "-1", "number_of_replicas": 0 } }

# ... bulk en paralelo desde varios workers ...

# Al terminar, volver a la normalidad
PUT /products-v2/_settings
{ "index": { "refresh_interval": "1s", "number_of_replicas": 1 } }`,
        caption: `Ajustes temporales para cargar un índice que todavía nadie consulta`,
      },
      {
        type: "p",
        text: `Sin refresh, Elasticsearch no crea archivos buscables pequeños durante la carga; sin réplicas, indexa cada documento una vez en lugar de dos. Al final se recrean las réplicas copiando archivos ya hechos, que es más barato. Haz esto solo en un índice que todavía no recibe búsquedas, como el \`v2\` de una reindexación.`,
      },
      {
        type: "term",
        term: "Segmento",
        definition: `cada archivo interno donde un shard guarda documentos. Cada refresh crea uno nuevo, y Elasticsearch los va fusionando en segundo plano.`,
      },
      {
        type: "list",
        items: [
          `Envía bulk desde varios workers y sube la concurrencia hasta que el ritmo deje de crecer o aparezcan rechazos 429.`,
          `En índices de logs, \`refresh_interval: 30s\` reduce mucho el trabajo si nadie necesita ver un log al segundo.`,
          `Si no necesitas ids propios, deja que Elasticsearch los genere: se ahorra comprobar si ya existían.`,
        ],
      },
      { type: "h2", text: `Consultas más rápidas` },
      {
        type: "list",
        items: [
          `Pon las condiciones exactas en \`filter\` y redondea fechas (\`now-1d/d\`) para que la caché sirva.`,
          `Pide solo lo necesario: \`size\` chico, \`_source\` con los campos que muestras y sin contar el total exacto si no lo usas.`,
          `Evita comodines al principio (\`*phone\`), expresiones regulares amplias y scripts en consultas frecuentes.`,
          `Calcula al guardar lo que consultas seguido, como un campo \`price_range\`, en lugar de calcularlo en cada búsqueda.`,
        ],
      },
      {
        type: "p",
        text: `Si cada búsqueda pertenece a un solo cliente de tu SaaS, indexar con \`routing\` igual al id del cliente hace que sus documentos vivan en un mismo shard. La búsqueda toca un shard en lugar de todos.`,
      },
      {
        type: "term",
        term: "Heap",
        definition: `la memoria que la JVM (la máquina virtual de Java donde corre Elasticsearch) reserva para su trabajo. El resto de la RAM la usa el sistema operativo para tener los archivos del índice a mano.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `No le des toda la RAM al heap. Las versiones actuales lo calculan solas, alrededor de la mitad de la memoria del nodo. La otra mitad, que usa el sistema operativo como caché de archivos, es la que hace rápidas las búsquedas.`,
      },
      { type: "h2", text: `Medir antes de cambiar` },
      {
        type: "p",
        text: `Agrega \`"profile": true\` a una búsqueda y la respuesta detalla cuánto tardó cada parte de la consulta en cada shard; Kibana tiene un visor que lo hace legible. Para encontrar las consultas lentas reales, activa el slow log, que registra las que superan un umbral, por ejemplo \`index.search.slowlog.threshold.query.warn: 2s\`.`,
      },
      {
        type: "try",
        prompt: `El buscador de una tienda tarda en horas pico. ¿En qué orden investigarías, sin tocar todavía el hardware?`,
        answer: `1) Mirar el slow log para saber qué consultas son las lentas. 2) Correr esas consultas con \`profile\` para ver qué parte pesa. 3) Revisar si usan comodines iniciales, scripts o condiciones en \`must\` que deberían ir en \`filter\`. 4) Revisar la cantidad y el tamaño de los shards. 5) Recién entonces, si sigue faltando, sumar capacidad. Cambia una cosa por vez y mide; para pruebas de carga serias existe Rally, la herramienta de benchmarking de Elastic.`,
      },
      {
        type: "check",
        question: `Ves rechazos en la cola de escrituras de los nodos (errores 429). ¿Cuál es la mejor respuesta?`,
        options: [
          `Agrandar mucho las colas de escritura de cada nodo, para que no rechacen ningún documento.`,
          `Reintentar con backoff desde el cliente y, si siguen, bajar la carga o sumar capacidad.`,
          `Ignorarlos, porque Elasticsearch guarda los documentos rechazados y los escribe más tarde.`,
        ],
        answer: 1,
        explanation: `Los rechazos dicen «llega más trabajo del que puedo hacer». Agrandar colas solo esconde el problema y gasta memoria. Los documentos rechazados no se guardan: hay que reintentarlos.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Rápido y seguro. Falta lo que más importa a las tres de la mañana: saber si el clúster está sano, qué hacer cuando se pone rojo y cómo recuperar los datos si algo sale muy mal.`,
      },
    ],
    keyTakeaways: [
      `Apunta a shards de unos 10–50 GB y evita el oversharding.`,
      `Para una carga inicial, desactiva refresh y réplicas, y restáuralos al terminar.`,
      `Filtros cacheables, \`_source\` mínimo y routing por cliente aceleran las búsquedas.`,
      `Deja la mitad de la RAM al sistema y mide con el slow log y \`profile\` antes de cambiar nada.`,
    ],
  },

  // ───────────────────────────── 24 ─────────────────────────────
  {
    slug: "elasticsearch-salud-snapshots-y-errores-comunes",
    title: `Salud del clúster, snapshots y errores comunes`,
    summary: `Diagnostica un clúster amarillo o rojo, vigila el disco, programa snapshots que se pueden restaurar y repasa los errores típicos de producción.`,
    skillId: "elasticsearch",
    level: "avanzado",
    minutes: 9,
    module: `En producción`,
    objective: `diagnosticar un clúster amarillo o rojo, vigilar el disco, programar snapshots y repasar los errores típicos antes de salir a producción.`,
    blocks: [
      {
        type: "p",
        text: `Son las tres de la mañana y suena una alerta: «clúster en rojo». Los logs dejaron de entrar y la tienda muestra resultados incompletos. Para no adivinar, necesitas saber leer el estado del clúster, encontrar la causa y tener un respaldo que de verdad funcione.`,
      },
      { type: "h2", text: `Verde, amarillo y rojo` },
      {
        type: "compare",
        caption: `Qué significa cada color de GET /_cluster/health`,
        columns: [`Qué pasa`, `Qué tan grave`],
        rows: [
          { label: "green", values: [`Todos los primarios y réplicas están ubicados`, `Todo bien`] },
          { label: "yellow", values: [`Todos los primarios están, falta alguna réplica`, `Funciona, pero sin respaldo: otro fallo puede perder datos`] },
          { label: "red", values: [`Falta al menos un primario`, `Búsquedas incompletas y escrituras que fallan en ese índice`] },
        ],
      },
      {
        type: "code",
        lang: "json",
        code: `GET /_cat/shards?v&h=index,shard,prirep,state,unassigned.reason&s=state

GET /_cluster/allocation/explain
{ "index": "orders-000042", "shard": 0, "primary": true }

GET /_health_report`,
        caption: `Qué shard falta, y por qué no se puede ubicar`,
      },
      {
        type: "p",
        text: `\`_cat/shards\` lista los shards sin ubicar. \`allocation/explain\` responde la pregunta clave: por qué cada nodo rechaza ese shard. Las causas más comunes son pocos nodos para las réplicas, un disco lleno, reglas de ubicación imposibles de cumplir o un nodo que se cayó. \`_health_report\` da un diagnóstico guiado con acciones sugeridas.`,
      },
      {
        type: "check",
        question: `Tu clúster de 3 nodos pasa a amarillo después de que un nodo se reinició por una actualización del sistema. ¿Qué es lo más probable?`,
        options: [
          `Que se perdieron datos del nodo que se reinició.`,
          `Que las réplicas de ese nodo todavía no se volvieron a ubicar; debería volver a verde solo.`,
          `Que hay que restaurar un snapshot para recuperar las réplicas de ese nodo.`,
        ],
        answer: 1,
        explanation: `Amarillo significa que los primarios están todos. Al volver el nodo, sus réplicas se recuperan y el clúster vuelve a verde. Si no vuelve, \`allocation/explain\` te dice por qué.`,
      },
      { type: "h2", text: `El disco: los umbrales` },
      {
        type: "term",
        term: `Watermark (umbral de disco)`,
        definition: `un porcentaje de disco usado a partir del cual Elasticsearch cambia de comportamiento para protegerse de quedarse sin espacio.`,
      },
      {
        type: "list",
        items: [
          `**85 % (low):** deja de ubicar shards nuevos en ese nodo.`,
          `**90 % (high):** intenta mover shards a otros nodos.`,
          `**95 % (flood stage):** bloquea las escrituras en los índices con shards en ese nodo.`,
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Alerta mucho antes del 85 %. Al llegar al 95 %, la carga de datos se detiene de golpe y tus procesos empiezan a acumular datos pendientes. Libera espacio borrando índices viejos o suma nodos; en versiones recientes el bloqueo se levanta solo cuando el uso baja.`,
      },
      { type: "h2", text: `Snapshots: tu red de seguridad` },
      {
        type: "term",
        term: "Snapshot",
        definition: `una copia de respaldo de índices y de la configuración del clúster, guardada fuera del clúster (por ejemplo, en S3). Cada snapshot copia solo lo que cambió desde el anterior.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Las réplicas son como tener dos copias de tus llaves en tu casa: si pierdes una, usas la otra. Pero si se incendia la casa, pierdes las dos. El snapshot es la copia que dejaste en casa de un familiar.`,
      },
      {
        type: "code",
        lang: "json",
        code: `PUT /_snapshot/s3-repo
{ "type": "s3", "settings": { "bucket": "acme-es-snapshots" } }

PUT /_slm/policy/nightly
{
  "schedule": "0 30 2 * * ?",
  "name": "<nightly-{now/d}>",
  "repository": "s3-repo",
  "config": { "indices": ["*"] },
  "retention": { "expire_after": "30d", "min_count": 7, "max_count": 60 }
}`,
        caption: `Un repositorio en S3 y una política que toma un snapshot cada noche a las 2:30`,
      },
      {
        type: "p",
        text: `La política de SLM (Snapshot Lifecycle Management) toma el snapshot cada noche y borra los de más de 30 días, conservando siempre al menos 7. Copiar a mano las carpetas de datos de los nodos **no** es un respaldo válido: los archivos cambian mientras los copias.`,
      },
      {
        type: "try",
        prompt: `Alguien borró por error el índice \`orders-000042\` hace una hora. Tienes snapshots nocturnos. ¿Qué haces, y qué deberías haber hecho antes de que pasara?`,
        answer: `Restaurar ese índice desde el último snapshot con \`POST /_snapshot/s3-repo/<snapshot>/_restore\`, idealmente con un nombre nuevo (\`rename_pattern\`) para revisarlo antes de reemplazar nada, y después volver a sincronizar desde tu base principal lo que cambió desde la hora del snapshot. Antes: haber ensayado una restauración en un clúster aparte, para saber que funciona y cuánto tarda. Un respaldo que nunca probaste restaurar es una esperanza, no un respaldo.`,
      },
      { type: "h2", text: `Errores comunes antes de salir a producción` },
      {
        type: "compare",
        caption: `Lo que más se repite en los equipos, y cómo evitarlo`,
        columns: ["Síntoma", `Cómo se evita`],
        rows: [
          { label: `Mapping dinámico`, values: [`Campos mal tipados que exigen reindexar`, `\`dynamic: strict\` y plantillas versionadas`] },
          { label: `\`term\` sobre \`text\``, values: [`Filtros que no encuentran nada`, `\`keyword\` o subcampo \`.raw\` para valores exactos`] },
          { label: `Bulk sin revisar errores`, values: [`Documentos perdidos en silencio`, `Revisar \`errors\` o usar \`helpers.bulk\``] },
          { label: `App apuntando al índice real`, values: [`Migraciones con corte de servicio`, `Un alias desde el primer día`] },
          { label: `Réplicas como backup`, values: [`Un borrado accidental es irreversible`, `Snapshots con SLM y restauraciones ensayadas`] },
        ],
      },
      {
        type: "check",
        question: `¿Qué te protege si un despliegue con un bug borra la mitad de los documentos de \`products\`?`,
        options: [
          `Las réplicas, porque son copias del índice en otros nodos.`,
          `Un snapshot anterior al despliegue, del que puedes restaurar.`,
          `El estado verde del clúster, que impide borrar en masa.`,
        ],
        answer: 1,
        explanation: `Las réplicas copian todo lo que pasa en el primario, incluidos los borrados. Solo un snapshot tomado antes del error permite volver atrás.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Terminaste la ruta: ya puedes modelar, buscar con relevancia, analizar y operar Elasticsearch en un equipo real. El siguiente paso es practicar: resuelve los ejercicios de la ruta y, si quieres ir más allá, explora la ruta de RAG para usar la búsqueda semántica con modelos de lenguaje.`,
      },
    ],
    keyTakeaways: [
      `Amarillo es pérdida de respaldo; rojo es un primario sin ubicar y datos inaccesibles.`,
      `\`_cluster/allocation/explain\` te dice por qué un shard no se ubica.`,
      `Vigila los umbrales de disco (85, 90 y 95 %) y alerta mucho antes.`,
      `Las réplicas no son backups: programa snapshots con SLM y ensaya la restauración.`,
    ],
  },
];

export default lessons;
