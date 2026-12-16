import type { Track } from "../types";

const track: Track = {
  slug: "elasticsearch",
  title: "Elasticsearch: búsqueda y analítica a escala",
  description:
    "Aprende cómo Elasticsearch indexa y busca texto, diseña mappings y consultas relevantes, agrega datos y opera un clúster rápido, sano y seguro en producción.",
  kind: "tecnologia",
  icon: "🔎",
  skillIds: ["elasticsearch"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "elasticsearch-arquitectura-nodos-shards-y-replicas",
      title: "Arquitectura: clúster, nodos, shards y réplicas",
      summary:
        "Entiende cómo se organiza un clúster de Elasticsearch: roles de nodo, shards primarios y réplicas, segmentos de Lucene y búsqueda casi en tiempo real.",
      skillId: "elasticsearch",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Elasticsearch es un motor de búsqueda y analítica distribuido construido sobre **Apache Lucene**. Guarda documentos JSON, los indexa para encontrarlos por texto, números, fechas o vectores, y reparte el trabajo entre varias máquinas. Para usarlo bien necesitas un modelo mental claro de cómo se distribuyen los datos, porque casi todos los problemas de rendimiento y disponibilidad nacen ahí.",
        },
        { type: "h2", text: "Clúster y nodos" },
        {
          type: "p",
          text: "Un **clúster** es un conjunto de nodos que comparten un nombre y un estado. Cada **nodo** es un proceso de Elasticsearch (una JVM) con uno o varios roles:",
        },
        {
          type: "list",
          items: [
            "**master**: nodos elegibles para coordinar el estado del clúster (qué índices existen, dónde está cada shard). En producción usa tres nodos master dedicados para tener quorum.",
            "**data** (o sus variantes por niveles `data_hot`, `data_warm`, `data_cold`, `data_frozen`, `data_content`): guardan los shards y ejecutan búsquedas e indexación.",
            "**ingest**: ejecutan pipelines que transforman documentos antes de indexarlos.",
            "**coordinating**: todo nodo coordina las peticiones que recibe; un nodo sin roles hace solo eso, útil como balanceador en clústeres grandes.",
            "**ml** y **transform**: tareas de machine learning y transformaciones continuas.",
          ],
        },
        { type: "h2", text: "Índices, shards primarios y réplicas" },
        {
          type: "p",
          text: "Un **índice** es una colección lógica de documentos, comparable a una tabla. Físicamente se divide en **shards primarios**, cada uno un índice de Lucene independiente. Cada documento pertenece a un único primario, elegido con `hash(_routing) % número_de_primarios`, donde `_routing` es por defecto el `_id`. Cada primario puede tener **réplicas**: copias completas en otros nodos que aportan tolerancia a fallos y capacidad de lectura.",
        },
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
          caption: "Un índice con 3 primarios y 1 réplica de cada uno: 6 shards en total",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El número de primarios se fija al crear el índice, porque cambiarlo alteraría la fórmula de enrutado. Para cambiarlo debes reindexar o usar `_split` y `_shrink`. El número de réplicas, en cambio, se cambia en caliente con `PUT /orders/_settings`.",
        },
        { type: "h2", text: "Cómo se escribe un documento" },
        {
          type: "list",
          ordered: true,
          items: [
            "El nodo coordinador calcula el primario del documento y le reenvía la petición.",
            "El primario indexa el documento en un buffer en memoria y lo registra en el **translog** (registro de transacciones en disco) para no perderlo.",
            "El primario replica la operación a sus réplicas y responde cuando las copias activas la confirman.",
            "Cada `refresh` (por defecto cada segundo en índices que reciben búsquedas) convierte el buffer en un nuevo **segmento** de Lucene buscable. Por eso Elasticsearch es **casi en tiempo real**: un documento recién indexado puede tardar hasta un segundo en aparecer en las búsquedas.",
            "Periódicamente, un `flush` hace commit de los segmentos a disco y vacía el translog, y los **merges** en segundo plano combinan segmentos pequeños en otros mayores.",
          ],
        },
        { type: "h2", text: "Cómo se ejecuta una búsqueda" },
        {
          type: "p",
          text: "Una búsqueda tiene dos fases. En **query**, el coordinador envía la consulta a una copia (primaria o réplica) de cada shard; cada una devuelve los ids y scores de sus mejores resultados. En **fetch**, el coordinador combina las listas, elige el top global y pide los documentos completos solo de esos resultados. Esto explica dos hechos importantes: más shards significa más trabajo de coordinación por búsqueda, y pedir páginas muy profundas obliga a cada shard a devolver muchos candidatos.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Arranque local para desarrollo (Elasticsearch 9 trae la seguridad activada)
docker run -d --name es -p 9200:9200 -m 2g \\
  -e discovery.type=single-node \\
  -e ELASTIC_PASSWORD=cambia-esto \\
  docker.elastic.co/elasticsearch/elasticsearch:9.2.0

curl -k -u elastic:cambia-esto https://localhost:9200/_cat/nodes?v`,
          caption: "Un nodo único de Elasticsearch para desarrollo",
        },
        {
          type: "p",
          text: "Con un solo nodo, las réplicas no pueden asignarse (una réplica nunca vive en el mismo nodo que su primario), así que el clúster aparecerá en estado **amarillo**. En desarrollo es normal; en producción, significa que no tienes redundancia.",
        },
        { type: "h2", text: "¿Cuándo usar Elasticsearch (y cuándo no)?" },
        {
          type: "p",
          text: "Brilla en búsqueda de texto con relevancia, filtros y facetas sobre millones de documentos, análisis de logs y métricas, y búsqueda vectorial o híbrida. No es una buena base de datos principal: no tiene transacciones entre documentos, las actualizaciones frecuentes de un mismo documento son caras y los datos indexados son, por diseño, una copia. El patrón habitual es mantener la fuente de verdad en PostgreSQL u otra base y sincronizar hacia Elasticsearch con eventos o captura de cambios (CDC). Si te interesa una alternativa con licencia Apache, OpenSearch es un fork de la versión 7.10 con una API muy parecida en lo básico.",
        },
      ],
      keyTakeaways: [
        "Un índice se divide en shards primarios (fijos al crearlo) con réplicas configurables en caliente.",
        "Cada documento va a un primario según `hash(_routing) % primarios`.",
        "La búsqueda es casi en tiempo real: un `refresh` cada segundo hace visibles los documentos nuevos.",
        "Usa tres nodos master dedicados y separa roles a medida que el clúster crece.",
      ],
    },
    {
      slug: "elasticsearch-documentos-indices-y-api-rest",
      title: "Documentos, índices y la API REST",
      summary:
        "Crea, lee, actualiza y borra documentos con la API REST de Elasticsearch, usa la Bulk API y entiende versiones, concurrencia optimista y refresh.",
      skillId: "elasticsearch",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Toda la interacción con Elasticsearch ocurre por HTTP con cuerpos JSON. Los clientes oficiales (Java, JavaScript, Python, Go, .NET…) son capas finas sobre esa API, así que dominar las peticiones REST te sirve en cualquier lenguaje y en la consola de Kibana Dev Tools.",
        },
        { type: "h2", text: "CRUD de documentos" },
        {
          type: "code",
          lang: "json",
          code: `# Crear o reemplazar con id propio
PUT /products/_doc/sku-981
{ "name": "Zapatillas Trail X", "price": 89.9, "tags": ["running", "trail"] }

# Crear con id generado por Elasticsearch
POST /products/_doc
{ "name": "Calcetines técnicos", "price": 12.5 }

# Crear solo si no existe (409 si ya existe)
PUT /products/_create/sku-981
{ "name": "duplicado" }

# Leer por id (tiempo real: no espera al refresh)
GET /products/_doc/sku-981

# Actualización parcial
POST /products/_update/sku-981
{ "doc": { "price": 79.9 } }

# Borrar
DELETE /products/_doc/sku-981`,
          caption: "Operaciones básicas sobre documentos",
        },
        {
          type: "p",
          text: "Los documentos en Lucene son **inmutables**. Una actualización parcial en realidad lee el documento, aplica los cambios, indexa una versión nueva completa y marca la anterior como borrada. Los borrados se limpian físicamente durante los merges. Por eso, actualizar muchísimas veces el mismo documento (por ejemplo, un contador de vistas) es caro en Elasticsearch; ese tipo de dato encaja mejor en otra base de datos.",
        },
        { type: "h2", text: "Metadatos de cada documento" },
        {
          type: "list",
          items: [
            "`_index` y `_id`: dónde está y cómo se identifica.",
            "`_source`: el JSON original tal como lo enviaste. Es lo que devuelven las búsquedas; los índices invertidos se construyen aparte.",
            "`_seq_no` y `_primary_term`: identifican la versión de cada escritura y se usan para concurrencia optimista.",
            "`_version`: contador de versiones del documento, útil también con versionado externo.",
          ],
        },
        {
          type: "code",
          lang: "json",
          code: `# Solo actualiza si nadie lo modificó desde que lo leíste
PUT /products/_doc/sku-981?if_seq_no=12&if_primary_term=1
{ "name": "Zapatillas Trail X", "price": 74.9 }
# → 409 version_conflict_engine_exception si cambió`,
          caption: "Concurrencia optimista con if_seq_no",
        },
        { type: "h2", text: "La Bulk API: indexar en lote" },
        {
          type: "p",
          text: "Indexar documento a documento desperdicia la mayor parte del tiempo en viajes de red y coordinación. La **Bulk API** envía muchas operaciones en una sola petición, en formato NDJSON: una línea de acción y, salvo en `delete`, una línea con el documento.",
        },
        {
          type: "code",
          lang: "json",
          code: `POST /_bulk
{ "index": { "_index": "products", "_id": "sku-1" } }
{ "name": "Mochila 20L", "price": 45 }
{ "create": { "_index": "products", "_id": "sku-2" } }
{ "name": "Botella 750ml", "price": 15 }
{ "update": { "_index": "products", "_id": "sku-1" } }
{ "doc": { "price": 39 } }
{ "delete": { "_index": "products", "_id": "sku-old" } }`,
          caption: "Una petición bulk con cuatro operaciones",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una respuesta bulk con HTTP 200 **puede contener errores**: revisa el campo `errors` y el estado de cada elemento de `items`. Muchos pipelines de ingesta pierden datos en silencio porque solo miran el código HTTP. Reintenta los elementos con estado 429 (cola llena) con backoff exponencial.",
        },
        {
          type: "p",
          text: "Como referencia, empieza con lotes de 5 a 15 MB y ajusta midiendo. Lotes demasiado grandes presionan la memoria del heap; demasiado pequeños no amortizan la sobrecarga.",
        },
        { type: "h2", text: "Refresh y consistencia de lectura" },
        {
          type: "p",
          text: "`GET /_doc/<id>` es de tiempo real, pero `_search` solo ve lo que se ha refrescado. En tests es tentador añadir `?refresh=true` a cada escritura; en producción eso genera segmentos diminutos y destruye el rendimiento de indexación. Si una petición concreta necesita leer su propia escritura, usa `?refresh=wait_for`, que espera al siguiente refresh programado sin forzarlo.",
        },
        { type: "h2", text: "Gestionar índices" },
        {
          type: "code",
          lang: "json",
          code: `GET /_cat/indices?v&s=index
GET /products/_mapping
GET /products/_count
POST /products/_refresh
DELETE /products-2024-*      # requiere action.destructive_requires_name=false`,
          caption: "Comandos frecuentes de administración de índices",
        },
        {
          type: "p",
          text: "Por seguridad, Elasticsearch 8+ exige nombres explícitos para borrar índices (no admite comodines ni `_all` por defecto). Mantén esa protección en producción.",
        },
        { type: "h2", text: "Desde la aplicación" },
        {
          type: "code",
          lang: "javascript",
          code: `import { Client } from "@elastic/elasticsearch";

const es = new Client({ node: process.env.ES_URL, auth: { apiKey: process.env.ES_API_KEY } });

await es.index({ index: "products", id: "sku-981", document: { name: "Trail X", price: 89.9 } });
const res = await es.bulk({ operations: [
  { index: { _index: "products", _id: "sku-1" } }, { name: "Mochila 20L", price: 45 },
] });
if (res.errors) console.error(res.items.filter((i) => i.index?.error));`,
          caption: "Cliente oficial de JavaScript: indexar y revisar errores del bulk",
        },
      ],
      keyTakeaways: [
        "Toda la API es REST con JSON; los clientes oficiales son capas finas sobre ella.",
        "Los documentos son inmutables: actualizar significa reindexar una versión nueva completa.",
        "Usa la Bulk API para ingesta y revisa siempre el campo `errors` de la respuesta.",
        "Evita `refresh=true` en producción; usa `refresh=wait_for` solo cuando lo necesites.",
      ],
    },
    {
      slug: "elasticsearch-mappings-y-tipos-de-campo",
      title: "Mappings y tipos de campo",
      summary:
        "Diseña mappings explícitos: text frente a keyword, multi-fields, fechas, números, object frente a nested y por qué el mapping dinámico es un riesgo.",
      skillId: "elasticsearch",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "El **mapping** define cómo se indexa cada campo: qué tipo tiene, cómo se analiza y qué estructuras se construyen para buscarlo, ordenarlo o agregarlo. Es el equivalente al esquema de una tabla, con una diferencia crucial: **no puedes cambiar el tipo de un campo existente**. Equivocarte en el mapping significa reindexar todo.",
        },
        { type: "h2", text: "text frente a keyword" },
        {
          type: "list",
          items: [
            "`text`: se pasa por un analizador que lo divide en tokens (\"Zapatillas de Running\" → `zapatillas`, `de`, `running`). Sirve para búsqueda de texto completo con relevancia. No se usa para ordenar ni agregar.",
            "`keyword`: se indexa como un único término exacto. Sirve para filtros exactos, ordenaciones, agregaciones y ids: estados, códigos, emails, etiquetas.",
          ],
        },
        {
          type: "p",
          text: "Muchas veces necesitas ambos comportamientos. Los **multi-fields** indexan el mismo valor de varias formas: `name` como `text` para buscar y `name.raw` como `keyword` para ordenar alfabéticamente o agrupar.",
        },
        {
          type: "code",
          lang: "json",
          code: `PUT /products
{
  "mappings": {
    "dynamic": "strict",
    "properties": {
      "sku":        { "type": "keyword" },
      "name": {
        "type": "text",
        "analyzer": "spanish",
        "fields": { "raw": { "type": "keyword", "ignore_above": 256 } }
      },
      "description": { "type": "text", "analyzer": "spanish" },
      "price":      { "type": "scaled_float", "scaling_factor": 100 },
      "stock":      { "type": "integer" },
      "in_stock":   { "type": "boolean" },
      "tags":       { "type": "keyword" },
      "created_at": { "type": "date" },
      "location":   { "type": "geo_point" },
      "attributes": { "type": "flattened" }
    }
  }
}`,
          caption: "Un mapping explícito para un catálogo",
        },
        { type: "h2", text: "Otros tipos que usarás a menudo" },
        {
          type: "list",
          items: [
            "**Numéricos**: `integer`, `long`, `float`, `double`, `scaled_float` (guarda un entero escalado; ideal para precios). Elige el más pequeño que cubra tu rango.",
            "**date**: acepta cadenas ISO 8601 o milisegundos epoch; internamente es un `long`. Define `format` si recibes otro formato.",
            "**boolean**, **ip**, **geo_point**, **geo_shape**.",
            "**flattened**: indexa un objeto arbitrario como un solo campo de keywords; evita la explosión de mappings con atributos libres.",
            "**dense_vector** y **semantic_text**: para búsqueda semántica y vectorial con embeddings.",
            "Los **arrays** no son un tipo: cualquier campo acepta uno o varios valores del mismo tipo.",
          ],
        },
        { type: "h2", text: "object frente a nested" },
        {
          type: "p",
          text: "Por defecto, un array de objetos se **aplana**: Lucene no sabe qué valores pertenecían al mismo objeto. Si un pedido tiene `items: [{sku: \"A\", qty: 1}, {sku: \"B\", qty: 5}]`, una consulta por `sku: A` y `qty: 5` lo encontraría, aunque ningún item cumple ambas cosas. El tipo `nested` indexa cada objeto como un documento oculto independiente y permite consultas con `nested` que respetan esa relación, a cambio de más coste de indexación y memoria.",
        },
        {
          type: "code",
          lang: "json",
          code: `"items": {
  "type": "nested",
  "properties": {
    "sku": { "type": "keyword" },
    "qty": { "type": "integer" }
  }
}`,
          caption: "Items de un pedido como nested",
        },
        { type: "h2", text: "El riesgo del mapping dinámico" },
        {
          type: "p",
          text: "Si indexas un documento con un campo desconocido, Elasticsearch lo añade al mapping adivinando el tipo: un string se convierte en `text` con un subcampo `keyword`, `\"42\"` se queda como texto aunque fuera un número y un primer valor `\"2026-01-01\"` fija el campo como fecha para siempre. Además, si los clientes envían claves arbitrarias, el número de campos crece hasta chocar con `index.mapping.total_fields.limit` (1000 por defecto): la temida **explosión de mappings**.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "En índices de negocio usa `\"dynamic\": \"strict\"`, que rechaza documentos con campos no declarados, o `\"dynamic\": false`, que los guarda en `_source` sin indexarlos. Y define **index templates** para que cada índice nuevo de una familia (`logs-*`) nazca con el mapping correcto.",
        },
        { type: "h2", text: "Optimizaciones de mapping" },
        {
          type: "list",
          items: [
            "`\"index\": false` en campos que solo muestras pero nunca buscas: ahorra disco.",
            "`\"doc_values\": false` en campos que nunca ordenas ni agregas.",
            "`\"enabled\": false` en objetos que solo guardas en `_source`.",
            "Para cambiar un tipo: crea un índice nuevo con el mapping correcto, usa `_reindex` y cambia un alias. Lo verás en la lección de ciclo de vida.",
          ],
        },
        {
          type: "p",
          text: "Lo que sí puedes hacer en caliente es **añadir** campos nuevos con `PUT /products/_mapping`, añadir un multi-field a un campo existente (los documentos ya indexados no lo tendrán hasta que ejecutes `_update_by_query`) o cambiar algunos parámetros como `ignore_above`. Revisa siempre el mapping efectivo con `GET /products/_mapping` después de crear un índice: es la forma más rápida de descubrir que un template no se aplicó.",
        },
      ],
      keyTakeaways: [
        "`text` se analiza para búsqueda de texto completo; `keyword` es exacto para filtros, orden y agregaciones.",
        "Los multi-fields indexan el mismo valor como `text` y `keyword` a la vez.",
        "Los arrays de objetos se aplanan; usa `nested` cuando la relación entre campos importa.",
        "Usa `dynamic: strict` y templates; cambiar el tipo de un campo exige reindexar.",
      ],
    },

    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "elasticsearch-analizadores-y-tokenizers",
      title: "Analizadores: char filters, tokenizers y token filters",
      summary:
        "Descubre cómo Elasticsearch convierte texto en términos, prueba analizadores con _analyze y crea analizadores propios para español y autocompletado.",
      skillId: "elasticsearch",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La búsqueda de texto completo funciona porque, al indexar, Elasticsearch transforma cada campo `text` en una lista de **términos** normalizados y construye un **índice invertido**: para cada término, la lista de documentos (y posiciones) donde aparece. Al buscar, transforma la consulta de la misma manera y busca esos términos. Si ambos lados no se analizan de forma compatible, no hay coincidencias.",
        },
        { type: "h2", text: "Anatomía de un analizador" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Char filters** (cero o más): transforman el texto bruto. Ejemplos: `html_strip` quita etiquetas, `mapping` reemplaza caracteres.",
            "**Tokenizer** (exactamente uno): divide el texto en tokens. `standard` separa por límites de palabra Unicode; `whitespace` solo por espacios; `keyword` no divide; `ngram` y `edge_ngram` generan fragmentos.",
            "**Token filters** (cero o más): modifican los tokens. `lowercase`, `asciifolding` (quita tildes), `stop` (palabras vacías), `stemmer` (raíces), `synonym_graph` (sinónimos).",
          ],
        },
        {
          type: "code",
          lang: "json",
          code: `POST /_analyze
{
  "analyzer": "spanish",
  "text": "Las zapatillas corrían rápidamente"
}
// "las" se elimina (stopword) y el resto se reduce a su raíz,
// p.ej. "rápidamente" → "rapid"

POST /_analyze
{
  "tokenizer": "standard",
  "filter": ["lowercase", "asciifolding"],
  "text": "Canción de Ñandú"
}
// tokens: "cancion", "de", "nandu"`,
          caption: "La API _analyze muestra exactamente qué términos se indexan",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Cuando una búsqueda \"debería encontrar\" un documento y no lo hace, lo primero es ejecutar `_analyze` con el analizador del campo sobre el texto del documento y sobre la consulta, y comparar los términos. Resuelve la mayoría de misterios en un minuto.",
        },
        { type: "h2", text: "Un analizador propio para español" },
        {
          type: "p",
          text: "El analizador `spanish` incorporado aplica stopwords y un stemmer agresivo. A menudo conviene uno propio: quitar tildes para que \"cancion\" encuentre \"canción\", usar un stemmer ligero que no destroce las palabras y añadir sinónimos del dominio.",
        },
        {
          type: "code",
          lang: "json",
          code: `PUT /articles
{
  "settings": {
    "analysis": {
      "filter": {
        "es_stop": { "type": "stop", "stopwords": "_spanish_" },
        "es_stem": { "type": "stemmer", "language": "light_spanish" },
        "es_synonyms": {
          "type": "synonym_graph",
          "synonyms": ["portatil, laptop, notebook", "movil, celular, smartphone"]
        }
      },
      "analyzer": {
        "es_text": {
          "tokenizer": "standard",
          "filter": ["lowercase", "asciifolding", "es_stop", "es_stem"]
        },
        "es_search": {
          "tokenizer": "standard",
          "filter": ["lowercase", "asciifolding", "es_synonyms", "es_stop", "es_stem"]
        }
      }
    }
  },
  "mappings": {
    "properties": {
      "title": { "type": "text", "analyzer": "es_text", "search_analyzer": "es_search" }
    }
  }
}`,
          caption: "Analizador de indexación y de búsqueda separados",
        },
        {
          type: "p",
          text: "Aplicar los sinónimos solo en búsqueda (`search_analyzer`) tiene una ventaja enorme: puedes actualizar la lista de sinónimos sin reindexar, usando conjuntos de sinónimos gestionados con la Synonyms API y recargando los analizadores de búsqueda.",
        },
        { type: "h2", text: "Autocompletado con edge n-grams" },
        {
          type: "p",
          text: "Para \"buscar mientras escribes\", el filtro `edge_ngram` indexa los prefijos de cada palabra: \"zapato\" produce `za`, `zap`, `zapa`… Se aplica **solo al indexar**; en búsqueda usas un analizador normal, o la consulta buscaría los prefijos de lo que el usuario escribió y devolvería ruido. Alternativas: el tipo `search_as_you_type` o el suggester `completion` para sugerencias muy rápidas.",
        },
        {
          type: "code",
          lang: "json",
          code: `"analysis": {
  "filter": {
    "autocomplete_filter": { "type": "edge_ngram", "min_gram": 2, "max_gram": 15 }
  },
  "analyzer": {
    "autocomplete": {
      "tokenizer": "standard",
      "filter": ["lowercase", "asciifolding", "autocomplete_filter"]
    }
  }
}
// mapping: "name": { "type": "text", "analyzer": "autocomplete", "search_analyzer": "standard" }`,
          caption: "Analizador de autocompletado",
        },
        { type: "h2", text: "Normalizers para keyword" },
        {
          type: "p",
          text: "Los campos `keyword` no se analizan, pero sí pueden **normalizarse**: un `normalizer` aplica char filters y token filters de un solo token, como `lowercase` y `asciifolding`. Así un filtro por marca `\"ACME\"` coincide con `\"acme\"` sin perder la capacidad de agregación.",
        },
        {
          type: "p",
          text: "Recuerda que cambiar el analizador de un campo existente exige reindexar, porque los términos ya indexados se construyeron con el anterior. Diseña y prueba los analizadores con `_analyze` antes de cargar datos reales.",
        },
        { type: "h2", text: "Errores frecuentes" },
        {
          type: "list",
          items: [
            "Un stemmer demasiado agresivo une palabras distintas (\"general\" y \"generar\" pueden compartir raíz) y empeora la precisión. Prueba `light_spanish` antes que el stemmer completo.",
            "Quitar stopwords rompe búsquedas de frases como \"el padrino\" o \"to be or not to be\"; BM25 ya penaliza los términos frecuentes, así que a veces es mejor conservarlas.",
            "Usar analizadores distintos al indexar y al buscar sin una razón clara (como el autocompletado) produce búsquedas sin resultados difíciles de depurar.",
          ],
        },
      ],
      keyTakeaways: [
        "Un analizador = char filters + un tokenizer + token filters, aplicado al indexar y al buscar.",
        "Usa `_analyze` para ver los términos exactos y depurar búsquedas sin resultados.",
        "Separa `analyzer` y `search_analyzer` para sinónimos actualizables y autocompletado con edge n-grams.",
        "Los normalizers dan búsquedas insensibles a mayúsculas y tildes en campos `keyword`.",
      ],
    },
    {
      slug: "elasticsearch-consultas-full-text-vs-term",
      title: "Consultas full-text frente a consultas de término",
      summary:
        "Distingue match, multi_match y match_phrase de term, terms, range y exists, y aprende por qué un term sobre un campo text casi nunca encuentra nada.",
      skillId: "elasticsearch",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El **Query DSL** de Elasticsearch tiene dos familias de consultas. Las **full-text** analizan el texto de la consulta con el analizador del campo y buscan los términos resultantes, calculando relevancia. Las **de término** buscan valores exactos sin analizar nada. Mezclarlas mal es el error número uno de quien empieza.",
        },
        { type: "h2", text: "Consultas full-text" },
        {
          type: "code",
          lang: "json",
          code: `GET /products/_search
{
  "query": {
    "match": {
      "name": { "query": "zapatillas trail", "operator": "and" }
    }
  }
}`,
          caption: "match con operador AND: ambos términos deben aparecer",
        },
        {
          type: "list",
          items: [
            "`match`: analiza la consulta y busca los términos. Por defecto usa `OR`; `\"operator\": \"and\"` o `minimum_should_match` lo hacen más estricto. `fuzziness: \"AUTO\"` tolera errores de escritura.",
            "`multi_match`: busca en varios campos, con pesos: `\"fields\": [\"name^3\", \"description\"]`. El tipo `best_fields` (por defecto) toma el mejor campo; `cross_fields` trata los campos como uno solo, ideal para nombre + apellido.",
            "`match_phrase`: exige los términos en orden y contiguos; `slop` permite cierta distancia.",
            "`match_bool_prefix` y `search_as_you_type`: para búsqueda mientras se escribe.",
            "`query_string` y `simple_query_string`: sintaxis tipo buscador (`trail AND -barato`). Expón solo `simple_query_string` a usuarios: no lanza errores con sintaxis inválida.",
          ],
        },
        { type: "h2", text: "Consultas de término" },
        {
          type: "code",
          lang: "json",
          code: `GET /products/_search
{
  "query": {
    "bool": {
      "filter": [
        { "term":  { "status": "active" } },
        { "terms": { "tags": ["running", "trail"] } },
        { "range": { "price": { "gte": 20, "lte": 100 } } },
        { "range": { "created_at": { "gte": "now-30d/d" } } },
        { "exists": { "field": "discount" } }
      ]
    }
  }
}`,
          caption: "Filtros exactos con term, terms, range y exists",
        },
        {
          type: "p",
          text: "`term` busca el valor tal cual en el índice invertido. Sobre un campo `keyword`, `\"active\"` coincide solo con `\"active\"`. Las fechas aceptan **date math**: `now-30d/d` significa \"hace 30 días, redondeado al inicio del día\", y el redondeo hace que la consulta sea cacheable.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`{ \"term\": { \"name\": \"Zapatillas Trail\" } }` sobre un campo `text` **no encontrará nada**: el índice contiene los términos `zapatillas` y `trail` en minúsculas y por separado, nunca la cadena completa. Para exactitud usa el subcampo keyword (`name.raw`); para búsqueda, usa `match`.",
        },
        { type: "h2", text: "Contexto de query frente a contexto de filtro" },
        {
          type: "p",
          text: "Cada cláusula se evalúa en uno de dos contextos. En **contexto de query** responde \"¿cuánto coincide?\" y calcula un `_score`. En **contexto de filtro** responde solo \"¿coincide sí o no?\": no calcula relevancia y Elasticsearch puede **cachear** el resultado como un bitset reutilizable entre búsquedas. Las condiciones exactas (estado, rango de precios, permisos del usuario) deben ir en `filter`; solo el texto que el usuario escribió debe influir en el score.",
        },
        { type: "h2", text: "Otras consultas útiles" },
        {
          type: "list",
          items: [
            "`ids`: documentos por lista de ids.",
            "`prefix` y `wildcard`: patrones sobre keywords. Un comodín inicial (`*phone`) recorre todo el diccionario de términos y es muy lento; el tipo `wildcard` de campo lo mitiga para logs.",
            "`fuzzy`: término con distancia de edición, útil para errores tipográficos.",
            "`nested`: consulta sobre campos `nested` respetando cada objeto.",
            "`knn`: búsqueda vectorial aproximada sobre `dense_vector`, combinable con filtros y con búsqueda léxica (búsqueda híbrida).",
          ],
        },
        { type: "h2", text: "Leer la respuesta" },
        {
          type: "code",
          lang: "json",
          code: `{
  "took": 7,
  "timed_out": false,
  "_shards": { "total": 3, "successful": 3, "failed": 0 },
  "hits": {
    "total": { "value": 10000, "relation": "gte" },
    "max_score": 4.21,
    "hits": [ { "_id": "sku-981", "_score": 4.21, "_source": { "name": "..." } } ]
  }
}`,
          caption: "Estructura de una respuesta de búsqueda",
        },
        {
          type: "p",
          text: "Fíjate en `hits.total.relation`: por defecto Elasticsearch deja de contar con exactitud a partir de 10 000 coincidencias (`gte`), lo que acelera mucho las búsquedas. Si necesitas el número exacto, usa `\"track_total_hits\": true` sabiendo que cuesta más. Y revisa `_shards.failed`: una búsqueda puede devolver resultados parciales si algún shard falló.",
        },
        {
          type: "p",
          text: "Un último consejo: cuando construyas consultas desde la aplicación, no concatenes la entrada del usuario dentro de un string JSON. Construye el cuerpo como un objeto y deja que el cliente lo serialice; así evitas errores de escape y que un usuario inyecte cláusulas inesperadas. Para búsquedas que se repiten con distintos parámetros, las **search templates** guardan la consulta en el clúster con variables tipo Mustache.",
        },
      ],
      keyTakeaways: [
        "Las consultas full-text (`match`, `multi_match`, `match_phrase`) analizan la consulta y puntúan.",
        "Las consultas de término (`term`, `terms`, `range`, `exists`) buscan valores exactos sin analizar.",
        "No uses `term` sobre campos `text`; usa el subcampo `keyword` o `match`.",
        "Pon las condiciones exactas en contexto de filtro: no puntúan y se cachean.",
      ],
    },
    {
      slug: "elasticsearch-bool-queries-y-relevancia-bm25",
      title: "Bool queries y relevancia con BM25",
      summary:
        "Combina cláusulas must, should, filter y must_not, entiende cómo BM25 calcula el score y ajusta la relevancia con boosts, function_score y explain.",
      skillId: "elasticsearch",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Casi cualquier búsqueda real es una consulta `bool`: texto libre del usuario más filtros de facetas, permisos y reglas de negocio. Saber dónde poner cada condición y cómo se calcula el score es lo que separa una búsqueda \"que funciona\" de una que los usuarios perciben como inteligente.",
        },
        { type: "h2", text: "Las cuatro cláusulas" },
        {
          type: "list",
          items: [
            "`must`: debe coincidir y **suma al score**.",
            "`should`: suma al score si coincide. Si la bool no tiene `must` ni `filter`, al menos una `should` debe coincidir; si los tiene, las `should` son opcionales salvo que indiques `minimum_should_match`.",
            "`filter`: debe coincidir, **no puntúa** y es cacheable.",
            "`must_not`: no debe coincidir; también en contexto de filtro.",
          ],
        },
        {
          type: "code",
          lang: "json",
          code: `GET /products/_search
{
  "query": {
    "bool": {
      "must": [
        { "multi_match": { "query": "zapatillas trail impermeables",
                           "fields": ["name^3", "description"],
                           "minimum_should_match": "2<75%" } }
      ],
      "filter": [
        { "term": { "in_stock": true } },
        { "range": { "price": { "lte": 120 } } }
      ],
      "must_not": [
        { "term": { "status": "discontinued" } }
      ],
      "should": [
        { "term": { "brand": { "value": "acme", "boost": 2 } } },
        { "range": { "created_at": { "gte": "now-90d/d" } } }
      ]
    }
  }
}`,
          caption: "Búsqueda de catálogo con texto, filtros, exclusiones y preferencias",
        },
        {
          type: "p",
          text: "Esta consulta exige relevancia textual en `must`, descarta productos agotados, caros o descatalogados sin afectar al score, y **prefiere** (sin exigir) la marca propia y los productos recientes mediante `should`. Las bool se pueden anidar para expresar lógica como `(A OR B) AND C`.",
        },
        { type: "h2", text: "Cómo calcula el score BM25" },
        {
          type: "p",
          text: "Desde la versión 5, Elasticsearch usa **BM25** como similitud por defecto. Para cada término de la consulta presente en un documento, suma una contribución que depende de tres factores:",
        },
        {
          type: "list",
          items: [
            "**IDF (frecuencia inversa de documento)**: los términos raros pesan más. `idf = ln(1 + (N - n + 0.5) / (n + 0.5))`, con N documentos totales y n documentos que contienen el término. \"impermeables\" aporta más que \"zapatillas\" si aparece en menos documentos.",
            "**TF saturada (frecuencia del término)**: más apariciones suman más, pero con rendimientos decrecientes controlados por `k1` (1,2 por defecto). Repetir una palabra 50 veces no gana a todo.",
            "**Normalización por longitud**: un término en un título corto pesa más que en un texto de 3000 palabras. El parámetro `b` (0,75 por defecto) controla cuánto influye la longitud respecto a la media del campo.",
          ],
        },
        {
          type: "code",
          lang: "text",
          code: `score(término, doc) = idf × (tf × (k1 + 1)) / (tf + k1 × (1 − b + b × longitud / longitud_media))`,
          caption: "La fórmula de BM25 por término",
        },
        {
          type: "callout",
          tone: "info",
          text: "Las estadísticas (N, n, longitud media) se calculan **por shard**. Con pocos documentos y varios shards, el mismo documento puede puntuar distinto según dónde caiga, lo que confunde en tests. En producción, con datos abundantes, la diferencia es despreciable; en pruebas puedes usar un solo shard o `search_type=dfs_query_then_fetch`.",
        },
        { type: "h2", text: "Ajustar la relevancia" },
        {
          type: "list",
          items: [
            "**Boost por campo**: `name^3` hace que coincidir en el nombre valga el triple que en la descripción.",
            "**`function_score`**: combina el score textual con señales de negocio, como popularidad (`field_value_factor` con `log1p`), frescura (funciones de decaimiento `gauss` sobre la fecha) o cercanía geográfica.",
            "**`rank_feature`**: campos numéricos optimizados para impulsar el score de forma eficiente.",
            "**Rescoring**: aplica una consulta cara (por ejemplo, `match_phrase` o un modelo de reranking) solo al top N de resultados.",
            "**Híbrida**: combina BM25 con búsqueda vectorial mediante `retriever` y fusión RRF (Reciprocal Rank Fusion).",
          ],
        },
        {
          type: "code",
          lang: "json",
          code: `GET /products/_search
{
  "query": {
    "function_score": {
      "query": { "match": { "name": "mochila" } },
      "functions": [
        { "field_value_factor": { "field": "sales_30d", "modifier": "log1p", "factor": 0.5 } },
        { "gauss": { "created_at": { "origin": "now", "scale": "60d", "decay": 0.5 } } }
      ],
      "score_mode": "sum",
      "boost_mode": "multiply"
    }
  }
}`,
          caption: "Relevancia textual combinada con popularidad y frescura",
        },
        { type: "h2", text: "Medir, no adivinar" },
        {
          type: "p",
          text: "Usa `\"explain\": true` o la API `_explain` para ver el desglose del score de un documento. Para evaluar cambios de relevancia de forma objetiva, la **Ranking Evaluation API** (`_rank_eval`) calcula métricas como precisión, MRR o nDCG sobre un conjunto de consultas con resultados esperados. Cada ajuste de boosts debe validarse contra ese conjunto, no contra la única consulta que alguien reportó.",
        },
      ],
      keyTakeaways: [
        "`must` y `should` puntúan; `filter` y `must_not` solo filtran y se cachean.",
        "BM25 combina IDF, frecuencia de término saturada (`k1`) y normalización por longitud (`b`).",
        "Las estadísticas de BM25 son por shard; con pocos datos los scores varían entre shards.",
        "Ajusta con boosts, `function_score` y rescoring, y mide con `explain` y `_rank_eval`.",
      ],
    },
    {
      slug: "elasticsearch-agregaciones",
      title: "Agregaciones: métricas, buckets y pipelines",
      summary:
        "Calcula métricas y facetas con agregaciones terms, date_histogram, avg y cardinality, anídalas y entiende la precisión de terms y cardinality.",
      skillId: "elasticsearch",
      level: "intermedio",
      minutes: 19,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las **agregaciones** convierten a Elasticsearch en un motor analítico: calculan métricas, agrupan documentos y construyen las facetas de cualquier tienda online, todo sobre el resultado de una consulta y en la misma petición. Se apoyan en los **doc values**, una estructura columnar en disco que permite recorrer los valores de un campo de forma eficiente.",
        },
        { type: "h2", text: "Tres familias" },
        {
          type: "list",
          items: [
            "**Métricas**: calculan un valor sobre los documentos: `avg`, `sum`, `min`, `max`, `stats`, `percentiles`, `cardinality`, `top_hits`.",
            "**Buckets**: agrupan documentos: `terms`, `range`, `date_histogram`, `histogram`, `filters`, `composite`, `nested`.",
            "**Pipeline**: operan sobre el resultado de otras agregaciones: `derivative`, `cumulative_sum`, `moving_fn`, `bucket_sort`, `bucket_selector`.",
          ],
        },
        {
          type: "code",
          lang: "json",
          code: `GET /sales/_search
{
  "size": 0,
  "query": { "range": { "sold_at": { "gte": "now-30d/d" } } },
  "aggs": {
    "by_category": {
      "terms": { "field": "category", "size": 10 },
      "aggs": {
        "revenue": { "sum": { "field": "amount" } },
        "avg_ticket": { "avg": { "field": "amount" } }
      }
    },
    "per_day": {
      "date_histogram": { "field": "sold_at", "calendar_interval": "day", "time_zone": "America/Mexico_City" },
      "aggs": { "revenue": { "sum": { "field": "amount" } } }
    },
    "unique_customers": { "cardinality": { "field": "customer_id" } }
  }
}`,
          caption: "Ventas de los últimos 30 días por categoría y por día",
        },
        {
          type: "p",
          text: "`\"size\": 0` indica que no quieres documentos, solo agregaciones: ahorra la fase de fetch y permite cachear la respuesta en el request cache del shard. Las sub-agregaciones (`aggs` dentro de un bucket) se calculan para cada bucket, así que obtienes ingresos por categoría y por día en una sola petición.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Solo puedes agregar sobre campos con doc values: `keyword`, numéricos, fechas, booleanos. Agregar sobre un campo `text` falla (salvo que actives `fielddata`, que carga el campo en el heap y es una receta clásica para quedarse sin memoria). Agrega sobre el subcampo `keyword`.",
        },
        { type: "h2", text: "La precisión de terms" },
        {
          type: "p",
          text: "La agregación `terms` se calcula de forma distribuida: cada shard devuelve sus `shard_size` términos más frecuentes y el coordinador los combina. Un término muy frecuente en total pero que no está en el top de algún shard puede quedar fuera o con un conteo inferior al real. La respuesta lo indica con `doc_count_error_upper_bound`. Aumentar `shard_size` mejora la precisión a costa de rendimiento.",
        },
        { type: "h2", text: "Cardinality es aproximada" },
        {
          type: "p",
          text: "`cardinality` usa el algoritmo **HyperLogLog++**: estima valores distintos con memoria fija. Es exacta casi siempre por debajo de `precision_threshold` (3000 por defecto, máximo 40 000) y a partir de ahí tiene un error pequeño. Para un panel de \"clientes únicos\" es perfecta; para facturación, calcula el número exacto en otro sistema.",
        },
        { type: "h2", text: "Facetas con post_filter" },
        {
          type: "p",
          text: "En una tienda, cuando el usuario elige la marca \"acme\", quieres filtrar los resultados pero seguir mostrando los conteos de todas las marcas en la faceta. `post_filter` filtra los hits **después** de calcular las agregaciones, de modo que las facetas reflejan la consulta sin ese filtro.",
        },
        {
          type: "code",
          lang: "json",
          code: `{
  "query": { "match": { "name": "zapatillas" } },
  "aggs": { "brands": { "terms": { "field": "brand" } } },
  "post_filter": { "term": { "brand": "acme" } }
}`,
          caption: "Facetas que no se ven afectadas por la selección actual",
        },
        { type: "h2", text: "Paginar todos los buckets con composite" },
        {
          type: "p",
          text: "Si necesitas **todos** los buckets (por ejemplo, exportar ventas por cliente y mes para millones de clientes), no subas `size` de `terms` a 100 000: consume mucha memoria y puede chocar con `search.max_buckets`. Usa `composite`, que devuelve los buckets por páginas ordenadas con un `after_key` para pedir la siguiente.",
        },
        {
          type: "code",
          lang: "json",
          code: `"aggs": {
  "by_customer_month": {
    "composite": {
      "size": 1000,
      "sources": [
        { "customer": { "terms": { "field": "customer_id" } } },
        { "month": { "date_histogram": { "field": "sold_at", "calendar_interval": "month" } } }
      ],
      "after": { "customer": "c-1042", "month": 1764547200000 }
    },
    "aggs": { "revenue": { "sum": { "field": "amount" } } }
  }
}`,
          caption: "Recorrer todos los buckets por páginas",
        },
        {
          type: "p",
          text: "Para series temporales, usa `calendar_interval` (día, semana, mes, que respetan meses de distinta duración y cambios de horario con `time_zone`) frente a `fixed_interval` (`30m`, `12h`). Y fija siempre la zona horaria: \"ventas de hoy\" significa cosas distintas en Madrid y en Bogotá.",
        },
      ],
      keyTakeaways: [
        "Las agregaciones se dividen en métricas, buckets y pipeline, y se anidan para obtener desgloses.",
        "Usa `size: 0` cuando solo necesitas agregaciones; agrega sobre `keyword`, no sobre `text`.",
        "`terms` es distribuida y puede ser imprecisa; `cardinality` es aproximada con HyperLogLog++.",
        "Usa `post_filter` para facetas y `composite` para recorrer todos los buckets.",
      ],
    },

    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "elasticsearch-paginacion-profunda-search-after",
      title: "Paginación profunda con search_after y PIT",
      summary:
        "Pagina resultados sin degradar el clúster: límites de from/size, search_after con point in time, desempates con _shard_doc y por qué evitar scroll.",
      skillId: "elasticsearch",
      level: "avanzado",
      minutes: 16,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Paginar parece trivial: `from` y `size`, como `OFFSET` y `LIMIT`. Pero en un sistema distribuido, pedir la página 500 obliga a **cada shard** a calcular y devolver sus primeros `from + size` resultados para que el coordinador los ordene. Con 10 shards y `from: 10000`, el coordinador ordena más de 100 000 entradas para devolver 20. Elasticsearch te protege con un límite y te ofrece mejores herramientas.",
        },
        { type: "h2", text: "from + size y su límite" },
        {
          type: "code",
          lang: "json",
          code: `GET /products/_search
{
  "from": 40,
  "size": 20,
  "query": { "match": { "name": "mochila" } },
  "sort": [ { "_score": "desc" }, { "sku": "asc" } ]
}`,
          caption: "Página 3 con from/size: correcto para las primeras páginas",
        },
        {
          type: "p",
          text: "`from + size` no puede superar `index.max_result_window`, que por defecto es **10 000**. Subir ese límite es casi siempre un error: mueves el problema a la memoria del heap. Para interfaces de usuario, `from/size` en las primeras páginas está bien; casi nadie pasa de la página 10, y puedes limitar la navegación ahí.",
        },
        { type: "h2", text: "search_after: paginar por cursor" },
        {
          type: "p",
          text: "`search_after` funciona como la paginación por keyset en SQL: en lugar de saltar N resultados, pides \"los siguientes después de este valor de ordenación\". Cada shard solo necesita devolver `size` resultados, por profunda que sea la página. Requisitos: un `sort` determinista con un **desempate único** y los valores `sort` del último hit de la página anterior.",
        },
        {
          type: "p",
          text: "Si el índice cambia entre páginas (documentos nuevos, borrados, refresh), los resultados pueden desplazarse. Para obtener una vista consistente se combina con un **point in time** (PIT): una instantánea ligera del estado del índice que mantiene vivos los segmentos de ese momento.",
        },
        {
          type: "code",
          lang: "json",
          code: `# 1) Abrir un PIT (devuelve un id)
POST /orders/_pit?keep_alive=2m

# 2) Primera página: sin índice en la ruta, el PIT ya lo identifica
GET /_search
{
  "size": 100,
  "query": { "range": { "created_at": { "gte": "now-1y/d" } } },
  "pit": { "id": "46ToAwMDaWR5BXV1aWQy...", "keep_alive": "2m" },
  "sort": [ { "created_at": "desc" }, { "_shard_doc": "asc" } ]
}

# 3) Páginas siguientes: valores "sort" del último hit
GET /_search
{
  "size": 100,
  "query": { "range": { "created_at": { "gte": "now-1y/d" } } },
  "pit": { "id": "46ToAwMDaWR5BXV1aWQy...", "keep_alive": "2m" },
  "sort": [ { "created_at": "desc" }, { "_shard_doc": "asc" } ],
  "search_after": [1765756800000, 4294967298]
}

# 4) Cerrar el PIT al terminar
DELETE /_pit
{ "id": "46ToAwMDaWR5BXV1aWQy..." }`,
          caption: "Recorrer resultados con PIT y search_after",
        },
        {
          type: "callout",
          tone: "tip",
          text: "`_shard_doc` es un campo de ordenación implícito, disponible con PIT, que combina el índice del shard y el id interno de Lucene: es único y muy barato, el desempate perfecto. Sin PIT, usa un campo `keyword` único como `order_id`; nunca ordenes por `_id`, que no tiene doc values y consume mucha memoria.",
        },
        { type: "h2", text: "Detalles importantes" },
        {
          type: "list",
          items: [
            "El PIT puede devolver un id nuevo en cada respuesta: usa siempre el último `pit_id` recibido.",
            "`keep_alive` solo necesita cubrir el tiempo entre una página y la siguiente, no el recorrido completo; cada petición lo renueva.",
            "Un PIT mantiene segmentos antiguos que los merges ya habrían eliminado: consume disco y descriptores de archivo. Ciérralo siempre y no abras uno por usuario de una interfaz web.",
            "Con `search_after` no puedes saltar a la página 37 directamente; está pensado para \"siguiente\" y para recorridos completos. Si tu interfaz necesita saltos arbitrarios, ofrece filtros más precisos.",
            "Usa `\"track_total_hits\": false` en las páginas siguientes a la primera: el total ya lo conoces y contarlo de nuevo cuesta.",
          ],
        },
        { type: "h2", text: "¿Y la Scroll API?" },
        {
          type: "p",
          text: "`scroll` fue durante años la forma de recorrer índices completos. Hoy la documentación recomienda **PIT + search_after** para paginación profunda; scroll mantiene un contexto de búsqueda pesado por cliente y no es adecuado para peticiones de usuario. Para exportaciones masivas o migraciones, también existen `_reindex` (que copia de índice a índice en el servidor) y las herramientas de exportación de tu cliente oficial, que usan estos mecanismos por debajo.",
        },
        {
          type: "p",
          text: "Si tu cliente es Node.js, el helper `client.helpers.scrollSearch` o un bucle propio con PIT encapsulan el patrón. En cualquier caso, procesa cada página antes de pedir la siguiente y controla los errores para cerrar el PIT en un bloque `finally`.",
        },
      ],
      keyTakeaways: [
        "`from + size` obliga a cada shard a devolver `from + size` resultados y está limitado a 10 000.",
        "`search_after` pagina por cursor usando los valores `sort` del último hit.",
        "Combínalo con un PIT y el desempate `_shard_doc` para resultados consistentes y únicos.",
        "Cierra siempre el PIT y prefiere PIT + search_after a la Scroll API.",
      ],
    },
    {
      slug: "elasticsearch-ciclo-de-vida-ilm-y-alias",
      title: "Ciclo de vida de índices: alias, rollover, ILM y data streams",
      summary:
        "Gestiona índices que crecen sin parar: alias para reindexar sin downtime, rollover, políticas ILM hot-warm-cold y data streams para series temporales.",
      skillId: "elasticsearch",
      level: "avanzado",
      minutes: 19,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Un índice no es para siempre. Cambias el mapping y necesitas reindexar; los logs crecen y quieres borrar los de hace 90 días; los datos antiguos se consultan poco y deberían vivir en hardware barato. Elasticsearch resuelve estos problemas con **alias**, **rollover**, **Index Lifecycle Management** (ILM) y **data streams**.",
        },
        { type: "h2", text: "Alias: un nombre estable" },
        {
          type: "p",
          text: "Un alias es un nombre que apunta a uno o varios índices. Si tu aplicación siempre consulta `products` (el alias) y nunca `products-v3` (el índice real), puedes cambiar el índice de debajo sin desplegar código. El cambio de alias es **atómico**.",
        },
        {
          type: "code",
          lang: "json",
          code: `# 1) Crear el índice nuevo con el mapping corregido
PUT /products-v4
{ "mappings": { "properties": { "price": { "type": "scaled_float", "scaling_factor": 100 } } } }

# 2) Copiar los datos en el servidor
POST /_reindex?wait_for_completion=false
{ "source": { "index": "products-v3" }, "dest": { "index": "products-v4" } }

# 3) Cambiar el alias de forma atómica
POST /_aliases
{
  "actions": [
    { "remove": { "index": "products-v3", "alias": "products" } },
    { "add":    { "index": "products-v4", "alias": "products", "is_write_index": true } }
  ]
}`,
          caption: "Reindexación sin tiempo de inactividad mediante un alias",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Mientras `_reindex` corre, las escrituras siguen llegando al índice viejo. Necesitas una estrategia para no perderlas: escribir en ambos índices durante la migración (dual write), reindexar de nuevo los documentos modificados después de un timestamp, o pausar las escrituras durante el cambio. Planifícalo antes de empezar.",
        },
        {
          type: "p",
          text: "Los alias también admiten un `filter` (una vista filtrada, por ejemplo por cliente) y `routing`. Un alias que apunta a varios índices puede consultarse, pero solo uno de ellos puede marcarse como `is_write_index` para recibir escrituras.",
        },
        { type: "h2", text: "Rollover: índices que se renuevan" },
        {
          type: "p",
          text: "Para datos que solo crecen (logs, eventos, métricas), un único índice enorme es un problema: shards gigantes, borrado de datos antiguos documento a documento y merges costosos. La solución es escribir siempre en un índice \"actual\" y crear uno nuevo cuando el actual alcanza cierto tamaño o antigüedad. Borrar datos viejos se convierte en borrar índices completos, una operación prácticamente gratuita.",
        },
        { type: "h2", text: "ILM: políticas de ciclo de vida" },
        {
          type: "code",
          lang: "json",
          code: `PUT /_ilm/policy/logs-policy
{
  "policy": {
    "phases": {
      "hot": {
        "actions": {
          "rollover": { "max_primary_shard_size": "50gb", "max_age": "1d" }
        }
      },
      "warm": {
        "min_age": "7d",
        "actions": {
          "shrink": { "number_of_shards": 1 },
          "forcemerge": { "max_num_segments": 1 }
        }
      },
      "cold": {
        "min_age": "30d",
        "actions": { "searchable_snapshot": { "snapshot_repository": "s3-repo" } }
      },
      "delete": { "min_age": "90d", "actions": { "delete": {} } }
    }
  }
}`,
          caption: "Política ILM hot → warm → cold → delete",
        },
        {
          type: "list",
          items: [
            "**hot**: recibe escrituras y la mayoría de consultas; nodos con SSD rápidos. El rollover crea el siguiente índice.",
            "**warm**: ya no recibe escrituras; se reduce el número de shards y se fusionan segmentos para ahorrar recursos.",
            "**cold** y **frozen**: datos raramente consultados, a menudo como **searchable snapshots** respaldados por almacenamiento de objetos, mucho más barato.",
            "**delete**: borra el índice cuando cumple la edad de retención.",
          ],
        },
        {
          type: "p",
          text: "`min_age` se cuenta desde el rollover del índice, no desde su creación. Cada fase mueve los shards a los nodos con el rol de nivel correspondiente (`data_hot`, `data_warm`…).",
        },
        { type: "h2", text: "Data streams" },
        {
          type: "p",
          text: "Un **data stream** empaqueta todo lo anterior para datos temporales de solo anexado: un nombre (`logs-api-prod`) bajo el que Elasticsearch gestiona automáticamente índices de respaldo ocultos (`.ds-logs-api-prod-2026.12.15-000042`), rollover e ILM. Los documentos deben tener `@timestamp`, y solo se permite `create` (no actualizar por id).",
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
    "settings": { "index.lifecycle.name": "logs-policy", "number_of_replicas": 1 },
    "mappings": { "properties": { "@timestamp": { "type": "date" }, "level": { "type": "keyword" } } }
  }
}

POST /logs-api-prod/_doc
{ "@timestamp": "2026-12-15T10:00:00Z", "level": "error", "message": "timeout" }`,
          caption: "Template de data stream con política ILM",
        },
        {
          type: "p",
          text: "Como alternativa más simple a ILM, los data streams admiten **data stream lifecycle** (`\"lifecycle\": { \"data_retention\": \"90d\" }`), donde solo declaras la retención y Elasticsearch gestiona el rollover. Es la opción por defecto en Elastic Cloud Serverless.",
        },
      ],
      keyTakeaways: [
        "Consulta siempre a través de alias: permiten reindexar y cambiar el índice real de forma atómica.",
        "Planifica las escrituras concurrentes durante un `_reindex` para no perder datos.",
        "Rollover + ILM convierten el borrado de datos viejos en borrar índices completos.",
        "Los data streams gestionan índices de respaldo, rollover y retención para datos temporales.",
      ],
    },
    {
      slug: "elasticsearch-rendimiento-indexacion-y-busqueda",
      title: "Rendimiento de indexación y de búsqueda",
      summary:
        "Dimensiona shards, acelera la ingesta con bulk y refresh_interval, y optimiza consultas con filtros, caché, routing y profiling para bajar la latencia.",
      skillId: "elasticsearch",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El rendimiento en Elasticsearch se decide en buena medida antes de escribir la primera consulta: en el número y tamaño de los shards, en el mapping y en cómo llegan los datos. Esta lección reúne las palancas con más impacto, ordenadas de más a menos importantes en la práctica.",
        },
        { type: "h2", text: "Dimensionar shards" },
        {
          type: "list",
          items: [
            "Apunta a shards de **10 a 50 GB** (o unos 200 millones de documentos como máximo). Shards enormes tardan mucho en recuperarse y moverse; shards diminutos desperdician recursos.",
            "Evita el **oversharding**: cada shard consume memoria del heap, descriptores y trabajo de coordinación. Mil índices diarios de 50 MB con 5 shards cada uno son un clúster enfermo.",
            "Una búsqueda usa un hilo por shard consultado: muchos shards pequeños hacen más lentas las búsquedas, no más rápidas.",
            "Usa rollover por tamaño (`max_primary_shard_size`) en lugar de índices diarios fijos para datos con volumen variable.",
          ],
        },
        { type: "h2", text: "Ingesta más rápida" },
        {
          type: "code",
          lang: "json",
          code: `# Antes de una carga inicial masiva
PUT /products-v4/_settings
{ "index": { "refresh_interval": "-1", "number_of_replicas": 0 } }

# ... bulk en paralelo, varios clientes, lotes de 5–15 MB ...

# Al terminar
PUT /products-v4/_settings
{ "index": { "refresh_interval": "1s", "number_of_replicas": 1 } }
POST /products-v4/_forcemerge?max_num_segments=1   # solo si el índice ya no recibirá escrituras`,
          caption: "Ajustes temporales para una carga inicial",
        },
        {
          type: "list",
          items: [
            "Usa la Bulk API con varios hilos o workers concurrentes y mide el throughput hasta que deje de crecer o aparezcan rechazos 429.",
            "Desactivar el refresh y las réplicas durante la carga inicial ahorra trabajo; restáuralos después. Recrear réplicas copiando segmentos es más barato que indexar cada documento dos veces.",
            "En índices de logs con poco requisito de inmediatez, `refresh_interval: 30s` reduce mucho la carga de segmentos.",
            "Deja que Elasticsearch genere los `_id` cuando no necesites ids propios: evita la comprobación de existencia previa.",
            "Desactiva lo que no necesitas en el mapping: `index: false`, `doc_values: false`, campos sin `norms` si no puntúan.",
          ],
        },
        { type: "h2", text: "Búsquedas más rápidas" },
        {
          type: "list",
          items: [
            "**Filtros en `filter`**: no puntúan y se cachean en el node query cache. Redondea las fechas (`now/m`, `now-1d/d`) para que la caché sea reutilizable.",
            "**Pide solo lo necesario**: `_source` con includes, `size` pequeño y `track_total_hits` desactivado o limitado.",
            "**Evita consultas caras**: comodines iniciales, `regexp` amplias, `script` en consultas y agregaciones de alta cardinalidad sobre muchos shards.",
            "**Modela para la consulta**: precalcula al indexar lo que consultas a menudo (un campo `price_range` keyword en lugar de un script, por ejemplo). Desnormalizar es normal en Elasticsearch.",
            "**Routing personalizado**: si cada consulta pertenece a un tenant, indexar con `routing=tenant_id` hace que la consulta toque un solo shard en lugar de todos.",
            "**Request cache**: las búsquedas con `size: 0` (paneles con agregaciones) se cachean por shard hasta el siguiente refresh.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de optimizar, perfila: `\"profile\": true` en la búsqueda devuelve el tiempo de cada componente de la consulta por shard, y el visor Search Profiler de Kibana lo hace legible. El **slow log** (`index.search.slowlog.threshold.query.warn: 2s`) te dice qué consultas reales son lentas en producción.",
        },
        { type: "h2", text: "Memoria: heap y caché del sistema" },
        {
          type: "p",
          text: "Elasticsearch usa dos memorias: el **heap** de la JVM (estructuras del clúster, cachés, agregaciones) y la **caché de páginas del sistema operativo**, donde Lucene mantiene los segmentos. Las versiones modernas calculan el heap automáticamente (en torno al 50 % de la RAM, con un tope cercano a 31 GB para conservar los punteros comprimidos). Nunca le des toda la RAM al heap: lo que queda libre es lo que hace rápidas las búsquedas.",
        },
        {
          type: "code",
          lang: "json",
          code: `GET /_nodes/stats/jvm,indices,thread_pool?filter_path=nodes.*.jvm.mem.heap_used_percent,nodes.*.thread_pool.search.rejected,nodes.*.thread_pool.write.rejected

GET /_cat/thread_pool/search,write?v&h=node_name,name,active,queue,rejected`,
          caption: "Uso de heap y rechazos en los thread pools",
        },
        {
          type: "p",
          text: "Rechazos en los thread pools `write` o `search` significan que el clúster recibe más trabajo del que procesa. La respuesta correcta no es agrandar las colas (solo esconde el problema y gasta memoria), sino reducir la carga, optimizar consultas o añadir capacidad. En el cliente, responde a los 429 con reintentos con backoff.",
        },
        { type: "h2", text: "Un método de trabajo" },
        {
          type: "p",
          text: "Cambia una variable cada vez y mide con datos y consultas realistas, por ejemplo con **Rally**, la herramienta oficial de benchmarking. Las intuiciones sobre rendimiento en sistemas distribuidos fallan a menudo; las mediciones no.",
        },
      ],
      keyTakeaways: [
        "Shards de 10–50 GB y sin oversharding: el dimensionado es la decisión de rendimiento más importante.",
        "Para cargas masivas, bulk concurrente con refresh desactivado y réplicas a 0, restaurándolos después.",
        "Filtros cacheables, `_source` mínimo y routing por tenant aceleran las búsquedas.",
        "Deja la mitad de la RAM al sistema operativo y perfila con `profile`, slow logs y Rally.",
      ],
    },

    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "elasticsearch-salud-del-cluster-y-operaciones",
      title: "Salud del clúster y operaciones diarias",
      summary:
        "Interpreta los estados verde, amarillo y rojo, diagnostica shards sin asignar, vigila los umbrales de disco y opera snapshots y upgrades sin riesgo.",
      skillId: "elasticsearch",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Operar Elasticsearch consiste sobre todo en vigilar que cada shard tenga un hogar, que los nodos no se queden sin disco ni memoria, y que exista una forma probada de recuperar los datos. Estas son las herramientas y rutinas que usan los equipos de plataforma.",
        },
        { type: "h2", text: "Verde, amarillo y rojo" },
        {
          type: "code",
          lang: "json",
          code: `GET /_cluster/health
{
  "cluster_name": "prod-search",
  "status": "yellow",
  "number_of_nodes": 6,
  "active_primary_shards": 120,
  "active_shards": 230,
  "relocating_shards": 0,
  "initializing_shards": 0,
  "unassigned_shards": 10
}`,
          caption: "La salud del clúster resume el estado de todos los shards",
        },
        {
          type: "list",
          items: [
            "**green**: todos los primarios y réplicas están asignados.",
            "**yellow**: todos los primarios están asignados, pero alguna réplica no. Los datos son accesibles, pero has perdido redundancia: otro fallo podría causar pérdida.",
            "**red**: al menos un primario no está asignado. Las búsquedas sobre ese índice devuelven resultados parciales y las escrituras a ese shard fallan.",
          ],
        },
        { type: "h2", text: "Diagnosticar shards sin asignar" },
        {
          type: "code",
          lang: "json",
          code: `GET /_cat/shards?v&h=index,shard,prirep,state,unassigned.reason,node&s=state

GET /_cluster/allocation/explain
{ "index": "orders-000042", "shard": 0, "primary": false }

GET /_health_report`,
          caption: "Encontrar qué shard falta y por qué",
        },
        {
          type: "p",
          text: "`allocation/explain` responde la pregunta clave: por qué cada nodo rechaza el shard. Las causas más habituales son: no hay suficientes nodos para las réplicas, el disco superó un umbral, reglas de asignación por atributos (zona, nivel de datos) imposibles de cumplir o un nodo que salió del clúster. `_health_report` ofrece además un diagnóstico guiado con acciones recomendadas.",
        },
        { type: "h2", text: "Umbrales de disco" },
        {
          type: "list",
          items: [
            "**Low watermark (85 %)**: no se asignan shards nuevos a ese nodo.",
            "**High watermark (90 %)**: Elasticsearch intenta mover shards fuera del nodo.",
            "**Flood stage (95 %)**: los índices con shards en ese nodo pasan a `index.blocks.read_only_allow_delete`; las escrituras fallan.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Alerta mucho antes del 85 %. Cuando el clúster llega al flood stage en plena noche, la ingesta se detiene y las colas de tus productores empiezan a crecer. Libera espacio (borra índices viejos, reduce réplicas temporalmente) o añade nodos; en versiones recientes el bloqueo se levanta solo cuando el uso baja del high watermark.",
        },
        { type: "h2", text: "Snapshots: tu red de seguridad" },
        {
          type: "p",
          text: "Las réplicas protegen contra la caída de un nodo, no contra un `DELETE` accidental, un bug que corrompe documentos o la pérdida del clúster. Para eso existen los **snapshots**: copias incrementales de índices y del estado del clúster en un repositorio (S3, GCS, Azure Blob, sistema de archivos compartido). **Snapshot Lifecycle Management** (SLM) los programa y aplica la retención.",
        },
        {
          type: "code",
          lang: "json",
          code: `PUT /_snapshot/s3-repo
{ "type": "s3", "settings": { "bucket": "acme-es-snapshots", "base_path": "prod" } }

PUT /_slm/policy/nightly
{
  "schedule": "0 30 2 * * ?",
  "name": "<nightly-{now/d}>",
  "repository": "s3-repo",
  "config": { "indices": ["*"], "include_global_state": true },
  "retention": { "expire_after": "30d", "min_count": 7, "max_count": 60 }
}

POST /_snapshot/s3-repo/nightly-2026.12.14/_restore
{ "indices": "orders-*", "rename_pattern": "(.+)", "rename_replacement": "restored-$1" }`,
          caption: "Repositorio, política SLM nocturna y restauración con renombrado",
        },
        {
          type: "p",
          text: "Copiar los directorios de datos de los nodos **no** es un backup válido: los archivos cambian mientras se copian. Usa siempre la API de snapshots y ensaya la restauración en un clúster aparte.",
        },
        { type: "h2", text: "Cambios sin interrupciones" },
        {
          type: "list",
          ordered: true,
          items: [
            "Para reiniciar un nodo (parche del sistema, actualización), desactiva primero la asignación de réplicas: `cluster.routing.allocation.enable: primaries`. Así el clúster no copia gigas de datos durante un reinicio de dos minutos.",
            "Reinicia el nodo, espera a que vuelva al clúster y reactiva la asignación (`null`). Espera a verde antes del siguiente nodo.",
            "Las actualizaciones de versión se hacen nodo a nodo (**rolling upgrade**) dentro de la misma versión mayor, o desde la última menor de la mayor anterior (por ejemplo, de 8.19 a 9.x). Ejecuta antes el Upgrade Assistant para detectar configuraciones obsoletas.",
            "Toma un snapshot justo antes de cualquier cambio de versión.",
          ],
        },
        { type: "h2", text: "Qué monitorear" },
        {
          type: "p",
          text: "Estado del clúster, shards sin asignar, uso de disco por nodo, uso de heap y pausas de GC, rechazos en thread pools, latencia de búsqueda e indexación (p50/p99), y la edad del último snapshot correcto. Elastic Stack Monitoring o un exportador de Prometheus cubren estas métricas; lo importante es tener alertas accionables, cada una con un runbook.",
        },
      ],
      keyTakeaways: [
        "Amarillo es pérdida de redundancia; rojo es un primario sin asignar y datos inaccesibles.",
        "`_cluster/allocation/explain` te dice por qué un shard no se asigna.",
        "Vigila los watermarks de disco (85/90/95 %) y alerta mucho antes de alcanzarlos.",
        "Las réplicas no son backups: programa snapshots con SLM y ensaya la restauración.",
      ],
    },
    {
      slug: "elasticsearch-seguridad",
      title: "Seguridad en Elasticsearch",
      summary:
        "Asegura tu clúster: TLS en transporte y HTTP, usuarios y API keys, roles con privilegios mínimos, seguridad a nivel de documento y campo, y auditoría.",
      skillId: "elasticsearch",
      level: "avanzado",
      minutes: 17,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Durante años, miles de clústeres de Elasticsearch abiertos a internet filtraron datos personales de millones de personas. Desde la versión 8, la seguridad viene **activada por defecto**: TLS, autenticación y el usuario `elastic` con contraseña generada. Tu trabajo es no desactivarla y configurarla con criterio.",
        },
        { type: "h2", text: "Red y TLS" },
        {
          type: "list",
          items: [
            "No expongas el puerto 9200 (HTTP) ni el 9300 (transporte entre nodos) a internet. Pon los nodos en una red privada y deja que solo tus servicios, o un proxy o gateway, lleguen a ellos.",
            "**TLS en transporte** es obligatorio en clústeres multinodo con seguridad activada: impide que un nodo falso se una al clúster y cifra la replicación.",
            "**TLS en HTTP** cifra el tráfico de clientes y Kibana. Usa certificados de tu CA interna o de un gestor de certificados, y valida el certificado en los clientes.",
          ],
        },
        {
          type: "code",
          lang: "yaml",
          code: `# elasticsearch.yml
xpack.security.enabled: true
xpack.security.transport.ssl:
  enabled: true
  verification_mode: certificate
  keystore.path: certs/transport.p12
  truststore.path: certs/transport.p12
xpack.security.http.ssl:
  enabled: true
  keystore.path: certs/http.p12`,
          caption: "Seguridad y TLS en transporte y HTTP",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si un tutorial te sugiere `xpack.security.enabled: false` para \"que funcione\", no lo hagas fuera de tu portátil. Un clúster sin autenticación accesible por red equivale a una base de datos pública con permisos de borrado. Y nunca desactives la verificación de certificados en los clientes en producción.",
        },
        { type: "h2", text: "Autenticación: usuarios y API keys" },
        {
          type: "p",
          text: "Las personas deben entrar por el proveedor de identidad de tu organización (SAML, OpenID Connect o LDAP/Active Directory) para heredar el alta y la baja de empleados. Las aplicaciones deben usar **API keys**: credenciales con privilegios acotados, expiración y revocables sin afectar a nadie más. Usa el superusuario `elastic` solo para la configuración inicial y emergencias.",
        },
        {
          type: "code",
          lang: "json",
          code: `POST /_security/api_key
{
  "name": "orders-api-prod",
  "expiration": "90d",
  "role_descriptors": {
    "orders_rw": {
      "cluster": ["monitor"],
      "indices": [
        { "names": ["orders", "orders-*"], "privileges": ["read", "write", "view_index_metadata"] }
      ]
    }
  },
  "metadata": { "team": "checkout", "owner": "orders-service" }
}`,
          caption: "API key con privilegios mínimos y expiración",
        },
        { type: "h2", text: "Autorización: roles con mínimo privilegio" },
        {
          type: "p",
          text: "Un **rol** combina privilegios de clúster (`monitor`, `manage_ilm`, `manage`) y privilegios sobre índices (`read`, `write`, `create_index`, `manage`) para patrones de nombres. Asigna a cada aplicación y a cada grupo de personas solo lo que necesita: un servicio que solo busca no debería poder borrar índices, y un analista no necesita `manage`.",
        },
        {
          type: "code",
          lang: "json",
          code: `PUT /_security/role/support_agents
{
  "indices": [
    {
      "names": ["tickets-*"],
      "privileges": ["read"],
      "query": { "term": { "region": "latam" } },
      "field_security": { "grant": ["*"], "except": ["customer.national_id", "customer.phone"] }
    }
  ]
}`,
          caption: "Seguridad a nivel de documento y de campo",
        },
        {
          type: "p",
          text: "La **seguridad a nivel de documento** (`query` en el rol) hace que los agentes de soporte solo vean tickets de su región, como si los demás no existieran; la **seguridad a nivel de campo** oculta datos sensibles. Son la forma correcta de implementar multitenencia en un índice compartido, en lugar de confiar en que la aplicación añada siempre el filtro.",
        },
        { type: "h2", text: "Auditoría y otras prácticas" },
        {
          type: "list",
          items: [
            "Activa el **audit log** (`xpack.security.audit.enabled: true`) para registrar autenticaciones fallidas, accesos denegados y cambios de seguridad, y envíalo a un sistema separado.",
            "Rota las API keys antes de su expiración y revoca las que pertenecen a servicios retirados (`DELETE /_security/api_key`).",
            "Guarda las credenciales en el gestor de secretos, nunca en el repositorio ni en variables de una imagen de contenedor.",
            "Escapa la entrada del usuario: no construyas cuerpos de consulta concatenando strings ni expongas `query_string` con la sintaxis completa, que permite consultas costosas o acceso a campos no previstos.",
            "Actualiza dentro de la versión mayor con regularidad: las versiones de mantenimiento incluyen parches de seguridad de la JVM, de Lucene y del propio Elasticsearch.",
            "Protege también los **snapshots**: el bucket de backups contiene todos tus datos y debe tener acceso restringido y cifrado.",
          ],
        },
        {
          type: "p",
          text: "Con estas capas, aunque un atacante consiga acceso a la red, necesitará credenciales válidas, y aun con ellas solo podrá ver y hacer lo que su rol permita, con cada intento registrado.",
        },
      ],
      keyTakeaways: [
        "La seguridad viene activada desde la versión 8: no la desactives y no expongas 9200 ni 9300.",
        "Usa TLS en transporte y HTTP, SSO para personas y API keys con expiración para aplicaciones.",
        "Diseña roles con mínimo privilegio y usa seguridad a nivel de documento y campo para multitenencia.",
        "Activa la auditoría y protege también el repositorio de snapshots.",
      ],
    },
  ],
};

export default track;
