import type { Lesson } from "../../types";

/** Elasticsearch, parte B: analizador propio, búsqueda con relevancia y agregaciones (lecciones 9–16). Plan: docs/curriculum/elasticsearch.md */
const lessons: Lesson[] = [
  // ───────────────────────────── 9 ─────────────────────────────
  {
    slug: "elasticsearch-analizador-para-espanol-sinonimos-y-autocompletado",
    title: `Un analizador para español, sinónimos y autocompletado`,
    summary: `Crea un analizador propio para español que ignora tildes, aplica sinónimos solo al buscar y arma autocompletado con edge n-grams.`,
    skillId: "elasticsearch",
    level: "intermedio",
    minutes: 9,
    module: `Modelar los datos`,
    objective: `crear un analizador propio para español, aplicar sinónimos solo al buscar y armar autocompletado con edge n-grams.`,
    blocks: [
      {
        type: "p",
        text: `En tu tienda de tecnología, la mitad de los clientes busca «notebook», otros «laptop» y otros «portátil». Los productos se llaman de una sola forma. Además, marketing quiere sugerencias mientras el usuario escribe: tipea «auri» y aparecen los auriculares. Con el analizador \`spanish\` de fábrica no alcanza.`,
      },
      {
        type: "term",
        term: `Analizador personalizado`,
        definition: `un analizador que armas tú en los \`settings\` del índice, eligiendo el tokenizer y la lista de filtros en el orden que necesitas.`,
      },
      { type: "h2", text: `Un analizador a medida` },
      {
        type: "code",
        lang: "json",
        code: `PUT /articles
{ "settings": { "analysis": {
    "filter": {
      "es_stem": { "type": "stemmer", "language": "light_spanish" },
      "es_synonyms": { "type": "synonym_graph", "synonyms": ["portatil, laptop, notebook"] }
    },
    "analyzer": {
      "es_text":   { "tokenizer": "standard", "filter": ["lowercase", "asciifolding", "es_stem"] },
      "es_search": { "tokenizer": "standard", "filter": ["lowercase", "asciifolding", "es_synonyms", "es_stem"] }
    }
  }},
  "mappings": { "properties": {
    "title": { "type": "text", "analyzer": "es_text", "search_analyzer": "es_search" }
  }}
}`,
        caption: `Dos analizadores: uno para guardar y otro, con sinónimos, para buscar`,
      },
      {
        type: "p",
        text: `Primero se definen los filtros con nombre propio: \`es_stem\` reduce cada palabra a su raíz con un stemmer suave para español, y \`es_synonyms\` declara que tres palabras significan lo mismo. Después, dos analizadores los combinan. Fíjate en el orden: \`asciifolding\` va antes que los sinónimos, por eso «portatil» se escribe sin tilde.`,
      },
      {
        type: "term",
        term: "search_analyzer",
        definition: `el analizador que se aplica a lo que escribe el usuario. Si no lo defines, se usa el mismo que al guardar (\`analyzer\`).`,
      },
      {
        type: "check",
        question: `Con este mapping, un usuario busca «Laptop». ¿Encuentra el artículo titulado «Portátil liviano»?`,
        options: [
          `No, porque «Portátil» se guardó con tilde y los sinónimos solo funcionan con palabras sin tilde.`,
          `Sí: se guardó \`portatil\`, y la búsqueda «Laptop» se expande a \`laptop\`, \`portatil\` y \`notebook\`.`,
          `Solo si el usuario escribe «portátil» con tilde, igual que en el título del artículo.`,
        ],
        answer: 1,
        explanation: `\`es_text\` guarda «Portátil» sin tilde y en minúsculas. Al buscar, \`es_search\` agrega los sinónimos, así que la búsqueda incluye \`portatil\` y coincide.`,
      },
      { type: "h2", text: `Sinónimos solo al buscar` },
      {
        type: "p",
        text: `¿Por qué los sinónimos van solo en \`es_search\`? Si los aplicaras al guardar, cada cambio en la lista te obligaría a reindexar todo. Aplicándolos al buscar, los términos guardados no cambian y puedes actualizar la lista cuando quieras. Elasticsearch incluso permite guardar conjuntos de sinónimos en el clúster con la Synonyms API y actualizarlos sin tocar los datos.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como un vendedor que entiende que «celular» y «móvil» son lo mismo. No hace falta reetiquetar cada caja del depósito: basta con que el vendedor sepa traducir lo que le piden. Si mañana aparece «smartphone», solo le enseñas una palabra nueva.`,
      },
      { type: "h2", text: `Autocompletado con edge n-grams` },
      {
        type: "term",
        term: `Edge n-gram`,
        definition: `los prefijos de una palabra: «auricular» genera \`au\`, \`aur\`, \`auri\`… Si se guardan, una búsqueda por el comienzo de una palabra encuentra la palabra completa.`,
      },
      {
        type: "code",
        lang: "json",
        code: `"analysis": {
  "filter": { "prefixes": { "type": "edge_ngram", "min_gram": 2, "max_gram": 15 } },
  "analyzer": {
    "autocomplete": { "tokenizer": "standard", "filter": ["lowercase", "asciifolding", "prefixes"] }
  }
}
// mapping: "name": { "type": "text", "analyzer": "autocomplete", "search_analyzer": "standard" }`,
        caption: `Se guardan los prefijos, pero lo que escribe el usuario se analiza normal`,
      },
      {
        type: "p",
        text: `El truco está en la última línea: los prefijos se generan **solo al guardar**. Lo que escribe el usuario se analiza con \`standard\`. Si generaras prefijos también al buscar, «auri» se convertiría en \`au\`, \`aur\` y \`auri\`, y \`au\` encontraría «audio», «auto» y cien cosas más.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Hay atajos: el tipo de campo \`search_as_you_type\` arma algo parecido sin configurar analizadores, y el suggester \`completion\` da sugerencias rapidísimas para listas acotadas, como nombres de ciudades. Empieza por el que resuelva tu caso con menos configuración.`,
      },
      {
        type: "try",
        prompt: `Un compañero configuró el autocompletado con el analizador \`autocomplete\` en \`analyzer\` y también en \`search_analyzer\`. Los usuarios se quejan de resultados que no tienen nada que ver. ¿Qué está pasando?`,
        answer: `Al buscar «zap», también se generan prefijos de la búsqueda (\`za\`, \`zap\`), y \`za\` coincide con cualquier palabra que empiece con «za». El \`search_analyzer\` debe ser uno normal, como \`standard\`, para buscar lo que el usuario escribió tal cual.`,
      },
      { type: "h2", text: `keyword sin mayúsculas: normalizers` },
      {
        type: "p",
        text: `Los campos \`keyword\` no se analizan, pero a veces quieres que el filtro de marca «ACME» coincida con «acme». Para eso existe el **normalizer**: aplica filtros como \`lowercase\` y \`asciifolding\` al valor entero, sin cortarlo. El campo sigue sirviendo para filtrar y contar.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Dos errores comunes: un stemmer agresivo que une palabras distintas («general» y «generar» terminan iguales) y quitar stopwords que rompen búsquedas como «El Padrino». Prueba \`light_spanish\` antes que el stemmer completo y verifica con \`_analyze\` frases reales de tus usuarios.`,
      },
      {
        type: "check",
        question: `Ya tienes un millón de documentos y agregas «celular, movil» a los sinónimos. ¿Qué tienes que hacer?`,
        options: [
          `Reindexar todo, porque cada vez que cambian los sinónimos hay que volver a analizar los documentos.`,
          `Si están solo en el \`search_analyzer\`, actualizar la lista y recargar los analizadores de búsqueda, sin reindexar.`,
          `Borrar el índice y volver a crearlo con la lista nueva, y luego cargar todo otra vez.`,
        ],
        answer: 1,
        explanation: `Como los términos guardados no dependen de los sinónimos, basta con actualizar la lista y recargar el analizador de búsqueda. Si los sinónimos estuvieran en el analizador de indexación, sí tendrías que reindexar.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Ya sabes cómo se guardan los textos. Llegó el momento de buscar: en la próxima lección vas a escribir tus primeras búsquedas de texto con \`match\` y a leer la respuesta que devuelve Elasticsearch.`,
      },
    ],
    keyTakeaways: [
      `Un analizador propio se define en \`settings\` con filtros con nombre y su orden.`,
      `Los sinónimos en el \`search_analyzer\` se actualizan sin reindexar.`,
      `Los edge n-grams se generan solo al guardar; al buscar se usa un analizador normal.`,
      `Los normalizers hacen que un \`keyword\` ignore mayúsculas y tildes.`,
    ],
  },

  // ───────────────────────────── 10 ─────────────────────────────
  {
    slug: "elasticsearch-match-busqueda-de-texto",
    title: `Buscar texto con match`,
    summary: `Busca lo que escribe el usuario con match, multi_match y match_phrase, tolera errores de tipeo y aprende a leer la respuesta de una búsqueda.`,
    skillId: "elasticsearch",
    level: "principiante",
    minutes: 8,
    module: `Buscar con relevancia`,
    objective: `buscar el texto de un usuario con \`match\`, \`multi_match\` y \`match_phrase\`, tolerar errores de tipeo y leer la respuesta.`,
    blocks: [
      {
        type: "p",
        text: `Un cliente escribe «zapatillas trail impermeables» en tu buscador. Quieres mostrar primero los productos que tienen las tres palabras, después los que tienen dos, y que un error como «zapatiyas» no deje la página vacía. Todo eso se pide en una sola búsqueda.`,
      },
      {
        type: "term",
        term: `Query DSL`,
        definition: `el lenguaje en JSON con el que le describes a Elasticsearch qué buscar. Cada tipo de consulta es un objeto con su nombre, como \`match\` o \`term\`.`,
      },
      { type: "h2", text: `match: la búsqueda de texto básica` },
      {
        type: "code",
        lang: "json",
        code: `GET /products/_search
{
  "size": 10,
  "query": {
    "match": {
      "name": { "query": "zapatiyas trail", "operator": "and", "fuzziness": "AUTO" }
    }
  }
}`,
        caption: `Exige todas las palabras y tolera errores de tipeo`,
      },
      {
        type: "p",
        text: `\`match\` analiza el texto con el mismo analizador del campo y busca los términos. Por defecto alcanza con que aparezca **uno**: es un «o». Con \`"operator": "and"\` deben estar todos. Un punto intermedio es \`minimum_should_match\`, por ejemplo \`"75%"\` de las palabras.`,
      },
      {
        type: "term",
        term: "Fuzziness",
        definition: `tolerancia a errores de tipeo: acepta términos que difieren en una o dos letras. Con \`AUTO\`, las palabras cortas toleran menos errores que las largas.`,
      },
      {
        type: "check",
        question: `Buscas «mochila roja» con \`match\` sin cambiar el operador. ¿Qué devuelve?`,
        options: [
          `Solo los productos que tienen las dos palabras, porque \`match\` exige todas por defecto.`,
          `Productos con «mochila», con «roja» o con ambas; los que tienen ambas suelen salir primero.`,
          `Solo los productos que se llaman exactamente «mochila roja», en ese orden y sin otras palabras.`,
        ],
        answer: 1,
        explanation: `El operador por defecto es \`or\`. Por eso aparece cualquier producto rojo, aunque no sea una mochila. Los que tienen las dos palabras suman más puntaje y suelen quedar arriba.`,
      },
      { type: "h2", text: `Varios campos y frases` },
      {
        type: "compare",
        caption: `Las tres búsquedas de texto que más vas a usar`,
        columns: [`Para qué`, "Ejemplo"],
        rows: [
          { label: "match", values: [`Buscar palabras en un campo`, `\`{ "match": { "name": "mochila roja" } }\``] },
          { label: "multi_match", values: [`Buscar en varios campos, con pesos`, `\`"fields": ["name^3", "description"]\``] },
          { label: "match_phrase", values: [`Palabras juntas y en orden`, `«tarjeta de crédito» y no «crédito para tu tarjeta»; \`slop\` permite palabras en medio`] },
        ],
      },
      {
        type: "p",
        text: `En \`multi_match\`, el \`^3\` le da al nombre el triple de peso que a la descripción: si «trail» aparece en el nombre, ese producto sube más que si aparece perdido en la descripción. \`match_phrase\` usa las posiciones que viste en la lección de analizadores; \`slop\` le permite cierta distancia entre las palabras.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `\`match\` es como pedirle a un librero «algo sobre volcanes en Chile»: te trae lo que más se parece. \`match_phrase\` es como pedirle el libro cuyo título dice exactamente «Volcanes de Chile».`,
      },
      { type: "h2", text: `Leer la respuesta` },
      {
        type: "code",
        lang: "json",
        code: `{
  "took": 7,
  "timed_out": false,
  "hits": {
    "total": { "value": 10000, "relation": "gte" },
    "max_score": 4.21,
    "hits": [
      { "_id": "sku-981", "_score": 4.21, "_source": { "name": "Zapatillas de Trail X" } }
    ]
  }
}`,
        caption: `Lo que devuelve una búsqueda`,
      },
      {
        type: "list",
        items: [
          `\`took\`: cuántos milisegundos tardó.`,
          `\`hits.hits\`: los resultados, ordenados por \`_score\` (la relevancia), con el documento en \`_source\`.`,
          `\`hits.total\`: cuántos coinciden. Con \`"relation": "gte"\` significa «10 000 o más»: Elasticsearch deja de contar exacto ahí para ir más rápido.`,
        ],
      },
      {
        type: "try",
        prompt: `Tu jefe quiere mostrar «12.345 resultados» exactos en la cabecera, pero la respuesta dice \`"value": 10000, "relation": "gte"\`. ¿Qué harías y qué costo tiene?`,
        answer: `Agregar \`"track_total_hits": true\` a la búsqueda para que cuente todo con exactitud. Cuesta más tiempo, porque tiene que revisar cada coincidencia. Una alternativa barata es mostrar «más de 10.000 resultados», como hacen muchas tiendas.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `No le pases el texto del usuario a la consulta \`query_string\`: interpreta su sintaxis (\`AND\`, comillas, comodines) y falla con un error si alguien escribe un paréntesis de más. Para la caja de búsqueda usa \`match\` o \`simple_query_string\`, que nunca lanza errores por sintaxis.`,
      },
      {
        type: "check",
        question: `En un portal de empleos, quieres que «desarrollador python» encuentre avisos con esas palabras en el título o en la descripción, y que el título pese más. ¿Qué usas?`,
        options: [
          `\`match_phrase\` sobre la descripción.`,
          `\`multi_match\` con \`"fields": ["title^2", "description"]\`.`,
          `Dos búsquedas \`match\` separadas y juntar los resultados en tu código.`,
        ],
        answer: 1,
        explanation: `\`multi_match\` busca en varios campos en una sola consulta y el \`^2\` le da más peso al título. Juntar dos búsquedas a mano rompe el orden por relevancia y la paginación.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `\`match\` responde a «¿qué tanto se parece?». Pero muchas condiciones no son de parecido: «precio menor a 100», «en stock», «categoría running». Para esas existen las consultas de término, y usarlas mal es el error número uno de quien empieza.`,
      },
    ],
    keyTakeaways: [
      `\`match\` analiza el texto del usuario y busca sus términos; por defecto con «o».`,
      `\`operator: and\`, \`minimum_should_match\` y \`fuzziness\` ajustan qué tan estricta es la búsqueda.`,
      `\`multi_match\` busca en varios campos con pesos; \`match_phrase\` exige el orden.`,
      `\`hits.total\` con \`gte\` significa «al menos»; contar exacto cuesta más.`,
    ],
  },

  // ───────────────────────────── 11 ─────────────────────────────
  {
    slug: "elasticsearch-filtros-exactos-term-y-range",
    title: `Filtros exactos: term, range y el contexto de filtro`,
    summary: `Filtra por valores exactos, rangos y fechas relativas con term, terms, range y exists, y evita el clásico term sobre un campo text.`,
    skillId: "elasticsearch",
    level: "principiante",
    minutes: 8,
    module: `Buscar con relevancia`,
    objective: `filtrar por valores exactos, rangos y fechas relativas, y evitar el clásico \`term\` sobre un campo \`text\`.`,
    blocks: [
      {
        type: "p",
        text: `En la tienda, el cliente marcó «solo en stock», «marca Acme» y «entre 20 y 100». Esas condiciones no son de parecido: un producto cumple o no cumple. Tampoco deberían cambiar el orden por relevancia: un producto barato no es «más relevante» que uno caro.`,
      },
      {
        type: "term",
        term: `Consulta de término`,
        definition: `una consulta que busca un valor exacto, sin pasarlo por el analizador. Se usa con campos \`keyword\`, números, fechas y booleanos.`,
      },
      { type: "h2", text: `term, terms, range y exists` },
      {
        type: "code",
        lang: "json",
        code: `GET /products/_search
{
  "query": {
    "bool": {
      "filter": [
        { "term":   { "status": "active" } },
        { "terms":  { "tags": ["running", "trail"] } },
        { "range":  { "price": { "gte": 20, "lte": 100 } } },
        { "range":  { "created_at": { "gte": "now-30d/d" } } },
        { "exists": { "field": "discount" } }
      ]
    }
  }
}`,
        caption: `Cinco condiciones exactas: todas deben cumplirse`,
      },
      {
        type: "list",
        items: [
          `\`term\`: el valor exacto. \`terms\`: cualquiera de una lista, como un \`IN\` de SQL.`,
          `\`range\`: mayor o igual (\`gte\`), mayor (\`gt\`), menor o igual (\`lte\`) y menor (\`lt\`).`,
          `\`exists\`: que el campo tenga algún valor, como «tiene descuento».`,
        ],
      },
      {
        type: "p",
        text: `El envoltorio \`bool\` con \`filter\` agrupa las condiciones: todas deben cumplirse. Lo vas a ver completo en la próxima lección; por ahora léelo como «filtra por todo esto».`,
      },
      {
        type: "term",
        term: `Date math`,
        definition: `una forma de escribir fechas relativas: \`now-30d\` es «hace 30 días» y \`/d\` redondea al inicio del día.`,
      },
      {
        type: "check",
        question: `En una app de turnos médicos quieres «turnos de los próximos 7 días». ¿Qué rango escribes sobre el campo \`starts_at\`?`,
        options: [
          `\`{ "gte": "now", "lte": "now+7d/d" }\``,
          `\`{ "gte": "now-7d", "lte": "now" }\``,
          `\`{ "term": "7 días", "gte": "now" }\``,
        ],
        answer: 0,
        explanation: `Desde ahora (\`now\`) hasta dentro de 7 días, redondeado al final de ese día. \`now-7d\` iría hacia el pasado, y un \`term\` con texto no entiende fechas.`,
      },
      { type: "h2", text: `La trampa: term sobre un campo text` },
      {
        type: "callout",
        tone: "warning",
        text: `\`{ "term": { "name": "Zapatillas Trail" } }\` sobre un campo \`text\` **no encuentra nada**. El índice guardó \`zapatillas\` y \`trail\` por separado y en minúsculas, nunca la frase completa con mayúsculas. Para buscar palabras usa \`match\`; para el valor exacto, el subcampo \`keyword\` (\`name.raw\`).`,
      },
      {
        type: "try",
        prompt: `Un campo \`status\` está mapeado como \`keyword\` y los documentos tienen \`"Active"\` con mayúscula. ¿Qué devuelve \`{ "term": { "status": "active" } }\` y cómo lo arreglarías?`,
        answer: `No devuelve nada: en un \`keyword\` «Active» y «active» son valores distintos. Puedes normalizar los datos al guardarlos (siempre en minúsculas), buscar el valor tal como está guardado o agregar al campo un \`normalizer\` con \`lowercase\`, que viste en la lección anterior.`,
      },
      { type: "h2", text: `Contexto de query y contexto de filtro` },
      {
        type: "term",
        term: `Contexto de filtro`,
        definition: `la forma de evaluar una condición respondiendo solo sí o no, sin calcular relevancia. Lo que está en \`filter\` se evalúa así, y su resultado se puede guardar en caché.`,
      },
      {
        type: "compare",
        caption: `Dos maneras de evaluar una condición`,
        columns: [`Contexto de query`, `Contexto de filtro`],
        rows: [
          { label: "Pregunta", values: [`¿Qué tanto coincide?`, `¿Coincide, sí o no?`] },
          { label: `Calcula score`, values: ["Sí", "No"] },
          { label: "Caché", values: ["No", `Sí: se reutiliza entre búsquedas`] },
          { label: "Para", values: [`El texto que escribió el usuario`, `Estado, precio, fechas, permisos`] },
        ],
      },
      {
        type: "p",
        text: `La regla práctica: solo el texto del usuario debe influir en el orden. Todo lo demás va en \`filter\`. Así la búsqueda es más rápida, porque Elasticsearch guarda en memoria qué documentos cumplen «en stock» y lo reutiliza en la siguiente búsqueda.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Redondea las fechas: \`now-30d/d\` es igual durante todo el día, así que la caché sirve. \`now-30d\` cambia cada milisegundo y obliga a recalcular siempre.`,
      },
      {
        type: "check",
        question: `Un compañero puso «en stock» y «precio menor a 100» dentro de un \`match\` junto al texto del usuario. Los resultados se ordenan raro. ¿Qué le recomiendas?`,
        options: [
          `Subir el peso del texto con \`^5\` para que las condiciones exactas pesen menos en el orden.`,
          `Mover esas condiciones a \`filter\` con \`term\` y \`range\`: no deben afectar la relevancia.`,
          `Ordenar los resultados por precio en el código de la app, después de recibirlos.`,
        ],
        answer: 1,
        explanation: `Las condiciones exactas van en contexto de filtro: no suman puntaje y se cachean. Así el orden depende solo de qué tan bien coincide el texto con lo que buscó el usuario.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Ya tienes las dos piezas: búsqueda de texto y filtros exactos. En la próxima lección las vas a combinar en una consulta \`bool\`, que es la forma de casi cualquier búsqueda real.`,
      },
    ],
    keyTakeaways: [
      `\`term\`, \`terms\`, \`range\` y \`exists\` buscan valores exactos sin analizar.`,
      `Nunca uses \`term\` sobre un campo \`text\`: usa \`match\` o el subcampo \`keyword\`.`,
      `Las condiciones exactas van en \`filter\`: no puntúan y se cachean.`,
      `Usa date math redondeado (\`now-30d/d\`) para fechas relativas cacheables.`,
    ],
  },

  // ───────────────────────────── 12 ─────────────────────────────
  {
    slug: "elasticsearch-bool-query",
    title: `Combinar condiciones con bool`,
    summary: `Reparte las condiciones de una búsqueda real entre must, should, filter y must_not, y anida bool para expresar lógica como (A o B) y C.`,
    skillId: "elasticsearch",
    level: "intermedio",
    minutes: 8,
    module: `Buscar con relevancia`,
    objective: `repartir las condiciones de una búsqueda real entre \`must\`, \`should\`, \`filter\` y \`must_not\`.`,
    blocks: [
      {
        type: "p",
        text: `En una app de delivery, alguien busca «pizza napolitana». Solo quieres restaurantes abiertos, con puntaje de 4 o más, sin los que están suspendidos. Y si hay uno con envío gratis, preferirías mostrarlo más arriba, sin esconder a los demás. Son cuatro tipos de condición distintos.`,
      },
      {
        type: "term",
        term: `Consulta bool`,
        definition: `una consulta que combina otras en cuatro cajones: lo que debe coincidir y puntúa, lo que suma si coincide, lo que filtra sin puntuar y lo que se excluye.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en elegir departamento: «debe tener 2 ambientes» (requisito que además mide qué tan bien encaja), «mejor si tiene balcón» (suma, pero no descarta), «precio menor a X» (filtro sí o no) y «nada en planta baja» (exclusión).`,
      },
      { type: "h2", text: `Los cuatro cajones` },
      {
        type: "compare",
        caption: `Qué hace cada cláusula de bool`,
        columns: ["¿Obligatoria?", `¿Suma al score?`],
        rows: [
          { label: "must", values: ["Sí", "Sí"] },
          { label: "should", values: [`No (si hay must o filter)`, `Sí, si coincide`] },
          { label: "filter", values: ["Sí", `No, y se cachea`] },
          { label: "must_not", values: [`Debe NO coincidir`, `No, y se cachea`] },
        ],
      },
      {
        type: "code",
        lang: "json",
        code: `GET /restaurants/_search
{
  "size": 20,
  "query": {
    "bool": {
      "must":     [{ "match": { "menu": { "query": "pizza napolitana", "operator": "and" } } }],
      "filter":   [{ "term": { "is_open": true } }, { "range": { "rating": { "gte": 4 } } }],
      "must_not": [{ "term": { "status": "suspended" } }],
      "should":   [{ "term": { "free_delivery": true } }]
    }
  }
}`,
        caption: `Texto que puntúa, filtros, exclusión y una preferencia`,
      },
      {
        type: "p",
        text: `Léelo de arriba abajo: el menú **debe** mencionar ambas palabras y eso define la relevancia; **filtra** abiertos con buen puntaje; **excluye** suspendidos; y **prefiere** envío gratis. Un restaurante sin envío gratis sigue apareciendo, solo un poco más abajo.`,
      },
      {
        type: "check",
        question: `Quitas el \`must\` y el \`filter\` y dejas solo dos cláusulas en \`should\`. ¿Qué cambia?`,
        options: [
          `Nada: \`should\` sigue siendo opcional y solo suma puntaje, así que vuelve todo el índice.`,
          `Ahora al menos una \`should\` tiene que coincidir: es lo único que define qué entra.`,
          `Elasticsearch devuelve un error, porque una bool necesita al menos un \`must\`.`,
        ],
        answer: 1,
        explanation: `Si una bool no tiene \`must\` ni \`filter\`, al menos una \`should\` debe coincidir; si no, devolvería todo el índice. Con \`must\` o \`filter\`, las \`should\` solo suben el puntaje, salvo que fijes \`minimum_should_match\`.`,
      },
      { type: "h2", text: `Anidar para expresar lógica` },
      {
        type: "p",
        text: `¿Y si quieres «(pizza **o** empanadas) **y** abierto»? Una bool puede contener otra. La interna pone las dos opciones en \`should\` con \`minimum_should_match: 1\`, y la externa la combina con el filtro.`,
      },
      {
        type: "code",
        lang: "json",
        code: `"bool": {
  "must": [{ "bool": {
    "should": [{ "match": { "menu": "pizza" } }, { "match": { "menu": "empanadas" } }],
    "minimum_should_match": 1
  } }],
  "filter": [{ "term": { "is_open": true } }]
}`,
        caption: `(pizza o empanadas) y abierto`,
      },
      {
        type: "try",
        prompt: `Escribe en palabras dónde iría cada condición para un buscador de vuelos: texto «Lima» en el destino, solo vuelos con asientos libres, sin escalas en Miami y mejor si son directos.`,
        answer: `«Lima» en \`must\` (es el texto que define la relevancia). «Asientos libres» en \`filter\` con un \`range\` sobre \`seats_left\` mayor a 0. «Sin escalas en Miami» en \`must_not\` con un \`term\`. «Directo» en \`should\`: sube a los directos sin esconder los demás.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error común: poner los filtros en \`must\`. Los resultados son los mismos, pero cada filtro suma puntaje y desordena el ranking, y además pierdes la caché. Si una condición es sí o no, va en \`filter\` o \`must_not\`.`,
      },
      {
        type: "check",
        question: `Un marketplace quiere que los productos patrocinados salgan más arriba, pero sin ocultar los demás resultados de la búsqueda. ¿Dónde pones \`{ "term": { "sponsored": true } }\`?`,
        options: [
          `En \`filter\`.`,
          `En \`should\`.`,
          `En \`must\`.`,
        ],
        answer: 1,
        explanation: `\`should\` suma puntaje a los que cumplen y no descarta al resto. En \`filter\` o \`must\` solo quedarían los patrocinados.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Ya decides qué entra. Ahora queda entender el orden: ¿por qué un producto tiene score 4,2 y otro 1,3? En la próxima lección vas a abrir la fórmula que lo calcula, BM25.`,
      },
    ],
    keyTakeaways: [
      `\`must\` exige y puntúa; \`should\` suma si coincide; \`filter\` exige sin puntuar; \`must_not\` excluye.`,
      `Sin \`must\` ni \`filter\`, al menos una \`should\` debe coincidir.`,
      `Anida bool con \`should\` y \`minimum_should_match\` para expresar «o» dentro de un «y».`,
      `Las condiciones de sí o no van en \`filter\` o \`must_not\`, nunca en \`must\`.`,
    ],
    practice: ["elasticsearch-bool-query-de-catalogo"],
  },

  // ───────────────────────────── 13 ─────────────────────────────
  {
    slug: "elasticsearch-relevancia-bm25",
    title: `Por qué un resultado sale primero: BM25`,
    summary: `Cómo BM25 calcula el score con la rareza de cada palabra, cuántas veces aparece y el largo del campo, y cómo usar explain para entender un ranking.`,
    skillId: "elasticsearch",
    level: "intermedio",
    minutes: 9,
    module: `Buscar con relevancia`,
    objective: `explicar cómo BM25 calcula el score con IDF, frecuencia y longitud, y usar \`explain\` para entender un ranking.`,
    blocks: [
      {
        type: "p",
        text: `Buscas «zapatillas trail». Sale primero «Zapatillas de running para trail» y no «Mochila de trail, trail y más trail», que repite la palabra tres veces. ¿Por qué? Elasticsearch no adivina: aplica una fórmula, y entenderla te permite explicar y mejorar cualquier ranking.`,
      },
      {
        type: "term",
        term: "BM25",
        definition: `la fórmula que Elasticsearch usa por defecto para calcular el score de un documento según las palabras buscadas. Combina tres ideas sencillas.`,
      },
      { type: "h2", text: `Las tres ideas de BM25` },
      {
        type: "term",
        term: `IDF (rareza del término)`,
        definition: `cuánto pesa una palabra según en cuántos documentos aparece: las palabras raras pesan más que las que están en todos lados.`,
      },
      {
        type: "term",
        term: `TF (frecuencia del término)`,
        definition: `cuántas veces aparece la palabra en el documento. Más veces suma más, pero cada repetición suma menos que la anterior.`,
      },
      {
        type: "list",
        ordered: true,
        items: [
          `**Rareza:** si «zapatillas» está en 5.000 productos y «impermeables» en 40, coincidir en «impermeables» dice mucho más.`,
          `**Frecuencia con tope:** repetir una palabra ayuda cada vez menos. El parámetro \`k1\` (1,2 por defecto) controla qué tan rápido se satura.`,
          `**Largo del campo:** aparecer en un título de 4 palabras vale más que en un texto de 3.000. El parámetro \`b\` (0,75) controla cuánto influye.`,
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en recomendaciones de restaurantes. Que te lo recomiende un crítico exigente (palabra rara) vale más que un amigo que recomienda todo. Que diez personas lo mencionen ayuda, pero la décima suma poco. Y una mención en una nota corta dedicada al lugar vale más que una línea perdida en una guía de 300 páginas.`,
      },
      {
        type: "code",
        lang: "text",
        code: `idf   = ln(1 + (N - n + 0.5) / (n + 0.5))
score = idf × tf × (k1 + 1) / (tf + k1 × (1 - b + b × dl / avgdl))

N     = documentos en total       n  = documentos con el término
tf    = veces en este documento   dl = largo de este documento
avgdl = largo promedio            k1 = 1.2   b = 0.75`,
        caption: `BM25 para un término; el score final suma todos los términos buscados`,
      },
      {
        type: "p",
        text: `No hace falta memorizarla. Lo importante es leer qué hace cada pieza: \`idf\` crece cuando \`n\` es chico (palabra rara); el cociente con \`tf\` sube pero se aplana; y \`dl / avgdl\` castiga a los documentos más largos que el promedio. El score total suma la contribución de cada palabra buscada.`,
      },
      {
        type: "check",
        question: `Volviendo al ejemplo: ¿por qué gana «Zapatillas de running para trail» a la mochila que repite «trail» tres veces?`,
        options: [
          `Porque Elasticsearch ignora las repeticiones y cuenta cada palabra una sola vez por documento.`,
          `Porque tiene las dos palabras buscadas, y repetir «trail» suma cada vez menos por la saturación.`,
          `Porque las zapatillas se guardaron antes y, ante un empate, gana el documento más antiguo.`,
        ],
        answer: 1,
        explanation: `Cada palabra buscada aporta su parte. Tener «zapatillas» y «trail» suma dos contribuciones; repetir «trail» solo agranda una, y con rendimientos decrecientes.`,
      },
      { type: "h2", text: `Ver el cálculo: explain` },
      {
        type: "code",
        lang: "json",
        code: `GET /products/_explain/sku-981
{
  "query": { "match": { "name": "zapatillas trail" } }
}`,
        caption: `Desglose del score de un documento concreto`,
      },
      {
        type: "p",
        text: `La respuesta muestra, término por término, el \`idf\`, el \`tf\` y la normalización por largo que dieron el score. También puedes agregar \`"explain": true\` a una búsqueda para recibir el desglose de cada resultado. Es la herramienta para responder «¿por qué este producto sale tan abajo?».`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Las estadísticas de BM25 (cuántos documentos hay, en cuántos aparece cada palabra) se calculan **por shard**. Con pocos documentos y varios shards, el mismo documento puede puntuar distinto según dónde cayó. Por eso los tests de relevancia usan un solo shard. Con muchos datos, la diferencia se vuelve despreciable.`,
      },
      {
        type: "try",
        prompt: `En un índice de 1.000 recetas, «pollo» aparece en 600 y «azafrán» en 5. Alguien busca «pollo azafrán». Sin calcular, ¿qué palabra pesa más y qué receta esperas arriba?`,
        answer: `«azafrán» pesa mucho más porque es rara (su \`idf\` es alto). Arriba esperas recetas que tengan las dos palabras, y entre las que tienen una sola, las que tienen «azafrán» antes que las de «pollo». Si dos recetas empatan en palabras, gana la de texto más corto.`,
      },
      {
        type: "check",
        question: `En tu entorno de pruebas, con 20 documentos en 3 shards, el orden de los resultados cambia cuando recreas el índice. ¿Qué es lo más probable?`,
        options: [
          `Un bug de Elasticsearch al recrear índices con varios shards.`,
          `Las estadísticas por shard: con tan pocos datos, cada shard ve rarezas distintas de cada palabra.`,
          `Que BM25 tiene una parte aleatoria para desempatar documentos con el mismo puntaje.`,
        ],
        answer: 1,
        explanation: `BM25 no tiene azar, pero cada shard calcula sus propias estadísticas. Con 20 documentos, eso pesa mucho. Usa \`number_of_shards: 1\` en tests de relevancia.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `BM25 solo mira el texto. Pero tu negocio sabe más: qué productos se venden, cuáles son nuevos, cuáles están cerca. En la próxima lección vas a sumar esas señales al score y a combinar la búsqueda por palabras con la búsqueda por significado.`,
      },
    ],
    keyTakeaways: [
      `BM25 suma, por cada palabra buscada, su rareza, su frecuencia con tope y el largo del campo.`,
      `Las palabras raras pesan más; repetir una palabra suma cada vez menos.`,
      `\`_explain\` y \`explain: true\` muestran el desglose del score.`,
      `Las estadísticas son por shard: en tests de relevancia usa un solo shard.`,
    ],
    practice: ["elasticsearch-ranking-bm25"],
  },

  // ───────────────────────────── 14 ─────────────────────────────
  {
    slug: "elasticsearch-ajustar-relevancia-y-busqueda-hibrida",
    title: `Ajustar la relevancia y búsqueda híbrida`,
    summary: `Suma señales de negocio al score con function_score, mide los cambios con un conjunto de consultas y combina búsqueda por palabras y por significado.`,
    skillId: "elasticsearch",
    level: "avanzado",
    minutes: 9,
    module: `Buscar con relevancia`,
    objective: `sumar señales de negocio al score, medir cambios con un conjunto de consultas y combinar búsqueda léxica y semántica.`,
    blocks: [
      {
        type: "p",
        text: `Tu buscador ya encuentra bien por palabras, pero el equipo de producto se queja: la mochila más vendida sale décima y los productos nuevos no aparecen. Además, quien busca «zapatillas para lluvia» no encuentra el «calzado impermeable». El texto solo no alcanza.`,
      },
      { type: "h2", text: `Señales de negocio: function_score` },
      {
        type: "term",
        term: "function_score",
        definition: `una consulta que toma el score del texto y lo combina con funciones que tú defines, como «más ventas, más puntaje» o «más nuevo, más puntaje».`,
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
        caption: `Relevancia del texto multiplicada por popularidad y novedad`,
      },
      {
        type: "p",
        text: `\`field_value_factor\` usa las ventas de los últimos 30 días; \`log1p\` aplana los números grandes para que un producto con 10.000 ventas no aplaste a todo lo demás. \`gauss\` premia lo reciente: un producto de hace 60 días recibe la mitad del impulso (\`decay: 0.5\`). \`boost_mode: multiply\` multiplica todo por el score del texto, así la relevancia sigue mandando.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como el orden de una vidriera: primero pones lo que coincide con lo que el cliente pidió, y dentro de eso, adelante lo que más se vende y lo que acaba de llegar. Si exageras, terminas mostrando el éxito de ventas aunque no sea lo que pidieron.`,
      },
      {
        type: "check",
        question: `¿Por qué usar \`log1p\` sobre las ventas en lugar del número tal cual?`,
        options: [
          `Porque Elasticsearch no acepta números grandes en un script de puntaje y da error de desborde.`,
          `Para que pasar de 10 a 100 ventas importe, pero 10.000 ventas no aplasten la relevancia del texto.`,
          `Para que los productos sin ventas no aparezcan, ya que su logaritmo da cero y quedan afuera.`,
        ],
        answer: 1,
        explanation: `El logaritmo crece cada vez más lento. Así la popularidad ayuda a desempatar sin convertirse en la única señal. \`log1p\` suma 1 antes, para que 0 ventas no dé error.`,
      },
      { type: "h2", text: `Medir antes de tocar` },
      {
        type: "p",
        text: `Cada ajuste mejora algunas búsquedas y empeora otras. Si solo pruebas la consulta que reportó alguien, rompes las demás sin enterarte. La práctica profesional es armar una lista de búsquedas reales con los resultados que deberían salir arriba, y medir contra ella cada cambio.`,
      },
      {
        type: "term",
        term: `Lista de juicios`,
        definition: `un conjunto de búsquedas reales con los documentos que una persona marcó como buenos para cada una. Sirve para medir con números si un cambio mejoró o empeoró.`,
      },
      {
        type: "p",
        text: `Elasticsearch trae la API \`_rank_eval\`, que recibe esas búsquedas y juicios y devuelve métricas como precisión o nDCG (qué tan arriba quedaron los buenos). Corre la evaluación antes y después de cada cambio de pesos: si la métrica baja, el cambio no entra.`,
      },
      {
        type: "try",
        prompt: `Marketing pide subir \`name^3\` a \`name^10\` porque «una búsqueda de remeras salía mal». ¿Qué harías antes de aceptar el cambio?`,
        answer: `Agregar esa búsqueda a la lista de juicios si no estaba, correr \`_rank_eval\` con el valor actual y con el nuevo, y comparar la métrica en todas las búsquedas, no solo en la de remeras. Si mejora esa pero empeoran muchas otras, conviene buscar otro ajuste.`,
      },
      { type: "h2", text: `Buscar por significado` },
      {
        type: "term",
        term: "Embedding",
        definition: `una lista de números que representa el significado de un texto. Textos con significado parecido tienen embeddings cercanos, aunque no compartan palabras.`,
      },
      {
        type: "p",
        text: `La búsqueda semántica compara embeddings en lugar de palabras: «zapatillas para lluvia» queda cerca de «calzado impermeable». En Elasticsearch puedes guardar embeddings en un campo \`dense_vector\` o usar el tipo \`semantic_text\`, que los genera con un modelo de inferencia configurado. La búsqueda **híbrida** combina ambas listas de resultados.`,
      },
      {
        type: "code",
        lang: "json",
        code: `GET /products/_search
{
  "retriever": { "rrf": { "retrievers": [
    { "standard": { "query": { "match": { "name": "zapatillas para lluvia" } } } },
    { "standard": { "query": { "semantic": { "field": "description_semantic", "query": "zapatillas para lluvia" } } } }
  ] } }
}`,
        caption: `Búsqueda híbrida: palabras y significado fusionados con RRF`,
      },
      {
        type: "p",
        text: `RRF (Reciprocal Rank Fusion) junta las dos listas mirando la **posición** de cada documento en cada una, no su score, porque los scores de BM25 y de la búsqueda semántica no se pueden comparar entre sí. Un producto que sale alto en ambas queda primero.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Generar embeddings cuesta: un modelo procesa cada documento al guardarlo y cada búsqueda al consultar, y algunas funciones avanzadas dependen de tu plan o suscripción. No reemplaces BM25 a ciegas: para códigos, marcas y nombres exactos, las palabras siguen ganando. Mide con tu lista de juicios.`,
      },
      {
        type: "check",
        question: `En una ferretería online, la gente busca códigos como «TX-450» y también frases como «algo para colgar cuadros». ¿Qué enfoque elegirías?`,
        options: [
          `Solo búsqueda semántica, porque los embeddings también entienden bien los códigos como «TX-450».`,
          `Solo BM25, porque los embeddings no sirven para productos y las frases se resuelven con sinónimos.`,
          `Híbrida: BM25 encuentra los códigos exactos y la semántica entiende las frases.`,
        ],
        answer: 2,
        explanation: `Los códigos exactos son el punto fuerte de BM25 y el punto débil de los embeddings; las frases descriptivas son al revés. La búsqueda híbrida aprovecha lo mejor de cada una.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Hasta aquí, buscar documentos. Elasticsearch también resume: cuántos productos hay por marca, ventas por día, clientes únicos. En la próxima lección vas a armar un panel completo con agregaciones.`,
      },
    ],
    keyTakeaways: [
      `\`function_score\` combina la relevancia del texto con señales como ventas o novedad.`,
      `Aplana las señales grandes con \`log1p\` para que no aplasten al texto.`,
      `Mide cada ajuste con una lista de juicios y \`_rank_eval\`, no con una sola búsqueda.`,
      `La búsqueda híbrida fusiona palabras y significado con RRF por posición.`,
    ],
  },

  // ───────────────────────────── 15 ─────────────────────────────
  {
    slug: "elasticsearch-agregaciones-metricas-y-buckets",
    title: `Agregaciones: métricas y buckets`,
    summary: `Arma un panel con terms, date_histogram, sumas, promedios y cardinality en una sola petición, y entiende por qué se agrega sobre keyword.`,
    skillId: "elasticsearch",
    level: "intermedio",
    minutes: 8,
    module: `Analizar y recorrer resultados`,
    objective: `armar un panel con \`terms\`, \`date_histogram\`, sumas, promedios y \`cardinality\` en una sola petición.`,
    blocks: [
      {
        type: "p",
        text: `El equipo de operaciones de tu app de delivery quiere un panel: pedidos por ciudad, ticket promedio en cada una, facturación por semana y cuántos repartidores distintos trabajaron. Podrías traer todos los pedidos y contar en tu código, pero son millones. Elasticsearch puede contarlos por ti en milisegundos.`,
      },
      {
        type: "term",
        term: "Agregación",
        definition: `un cálculo sobre los documentos que cumplen una búsqueda: sumar, promediar, contar o agrupar. Se pide en la misma petición, en la sección \`aggs\`.`,
      },
      {
        type: "term",
        term: "Bucket",
        definition: `un grupo de documentos que comparten algo, como «pedidos de Bogotá» o «pedidos de la semana 12». Cada bucket trae cuántos documentos tiene.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en separar tickets en cajas: una caja por ciudad (los buckets). Después, en cada caja, sacas cuentas: total, promedio, máximo (las métricas). Elasticsearch hace las dos cosas a la vez, y puede abrir cajas dentro de cajas.`,
      },
      { type: "h2", text: `Un panel en una sola petición` },
      {
        type: "code",
        lang: "json",
        code: `GET /orders/_search
{
  "size": 0, "query": { "range": { "created_at": { "gte": "now-90d/d" } } },
  "aggs": {
    "by_city": {
      "terms": { "field": "city", "size": 5 },
      "aggs": { "avg_ticket": { "avg": { "field": "total" } } }
    },
    "per_week": {
      "date_histogram": { "field": "created_at", "calendar_interval": "week", "time_zone": "America/Bogota" },
      "aggs": { "billing": { "sum": { "field": "total" } } }
    },
    "couriers": { "cardinality": { "field": "courier_id" } }
  }
}`,
        caption: `Ciudades con su ticket promedio, facturación semanal y repartidores distintos`,
      },
      {
        type: "list",
        items: [
          `\`"size": 0\`: no quieres documentos, solo los cálculos. Es más rápido y Elasticsearch puede guardar la respuesta en caché.`,
          `\`terms\`: un bucket por cada valor de \`city\`; aquí, las 5 ciudades con más pedidos.`,
          `\`date_histogram\`: un bucket por semana, en la zona horaria de Bogotá.`,
          `\`cardinality\`: cuántos valores distintos de \`courier_id\` hay.`,
        ],
      },
      {
        type: "p",
        text: `Las agregaciones dentro de otra (el \`aggs\` dentro de \`by_city\`) se calculan para cada bucket. Así obtienes el ticket promedio de cada ciudad sin hacer una petición por ciudad. Y todo respeta la \`query\`: solo se cuentan los pedidos de los últimos 90 días.`,
      },
      {
        type: "check",
        question: `¿Qué devuelve \`hits.hits\` en esta petición?`,
        options: [
          `Los pedidos de las 5 ciudades, ordenados por la cantidad de cada semana.`,
          `Una lista vacía: \`size: 0\` pide no traer documentos, y los resultados están en \`aggregations\`.`,
          `Solo el primer pedido de cada semana, como muestra de cada bucket de la agregación.`,
        ],
        answer: 1,
        explanation: `\`size\` controla cuántos documentos vuelven, no cuántos se cuentan. Con 0, la respuesta trae solo \`aggregations\`, y se calcula sobre todos los pedidos que cumplen la \`query\`.`,
      },
      { type: "h2", text: `Sobre qué campos se puede agregar` },
      {
        type: "term",
        term: `Doc values`,
        definition: `una copia de los valores de cada campo guardada en columnas, pensada para recorrerlos rápido al ordenar o agregar. La tienen \`keyword\`, números, fechas y booleanos, pero no \`text\`.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Agregar sobre un campo \`text\` falla. La salida «fácil» que sugieren algunos foros, activar \`fielddata\`, carga el campo entero en memoria y es una receta clásica para tumbar nodos. Agrega sobre el subcampo \`keyword\` (por ejemplo, \`city.raw\`).`,
      },
      {
        type: "p",
        text: `Dos detalles más. \`calendar_interval\` (día, semana, mes) respeta meses de distinto largo y cambios de horario; \`fixed_interval\` (\`30m\`, \`12h\`) usa duraciones fijas. Y \`cardinality\` es **aproximada**: usa un algoritmo que estima con poca memoria y casi no se equivoca con pocos miles de valores, pero no sirve para facturar.`,
      },
      {
        type: "try",
        prompt: `Escribe en palabras la agregación para «facturación por mes de cada categoría de restaurante en 2026», sabiendo que \`category\` es \`keyword\` y \`total\` es número.`,
        answer: `Una \`query\` con \`range\` sobre \`created_at\` entre \`2026-01-01\` y \`2026-12-31\`, \`size: 0\`, una agregación \`terms\` sobre \`category\` y, adentro, un \`date_histogram\` mensual (\`calendar_interval: month\`) con una \`sum\` de \`total\` dentro de cada mes.`,
      },
      {
        type: "callout",
        tone: "info",
        text: `Elasticsearch también tiene **ES|QL**, un lenguaje de consultas en tuberías parecido a SQL, cómodo para análisis en Kibana: \`FROM orders | STATS avg_ticket = AVG(total) BY city\`. Para paneles dentro de tu app, las agregaciones de esta lección siguen siendo lo más común.`,
      },
      {
        type: "check",
        question: `Contabilidad pide «cantidad exacta de clientes únicos que compraron en diciembre» para un informe fiscal. ¿Usas \`cardinality\`?`,
        options: [
          `Sí: \`cardinality\` es exacta siempre, sin importar cuántos clientes haya.`,
          `No: es aproximada. Para un dato fiscal calcula el número exacto en la base principal.`,
          `Sí, pero con \`size: 10000\`, para que cuente a todos los clientes y no solo a los primeros.`,
        ],
        answer: 1,
        explanation: `\`cardinality\` estima, y con millones de valores puede diferir un poco del real. Para un panel es perfecta; para un informe que debe ser exacto, calcúlalo en tu base transaccional.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `Este panel funciona. Pero en una tienda aparecen problemas nuevos: las facetas que desaparecen al elegir un filtro, conteos que no son del todo exactos y exportaciones con millones de grupos. Eso viene en la próxima lección.`,
      },
    ],
    keyTakeaways: [
      `Las agregaciones calculan métricas y buckets sobre los documentos de una búsqueda.`,
      `Se anidan: una métrica dentro de un bucket se calcula para cada grupo.`,
      `Usa \`size: 0\` si solo quieres los cálculos y agrega sobre \`keyword\`, nunca sobre \`text\`.`,
      `\`cardinality\` es aproximada: perfecta para paneles, no para datos exactos.`,
    ],
    practice: ["elasticsearch-agregaciones-de-ventas"],
  },

  // ───────────────────────────── 16 ─────────────────────────────
  {
    slug: "elasticsearch-facetas-y-agregaciones-grandes",
    title: `Facetas, precisión y agregaciones grandes`,
    summary: `Construye facetas que no desaparecen con post_filter, entiende cuándo terms es imprecisa y recorre millones de buckets con composite.`,
    skillId: "elasticsearch",
    level: "avanzado",
    minutes: 8,
    module: `Analizar y recorrer resultados`,
    objective: `construir facetas con \`post_filter\`, entender cuándo \`terms\` es imprecisa y recorrer todos los buckets con \`composite\`.`,
    blocks: [
      {
        type: "p",
        text: `En tu tienda, el costado izquierdo muestra «Marcas: Acme (120), Trailmax (45), Norte (30)». El cliente marca Acme y, de golpe, la lista solo dice «Acme (120)»: las otras marcas desaparecieron y ya no puede comparar. Es un error clásico de facetas.`,
      },
      {
        type: "term",
        term: "Faceta",
        definition: `un filtro con conteos que se muestra al costado de los resultados, como «Marcas» o «Rango de precio». Se arma con agregaciones.`,
      },
      { type: "h2", text: `Facetas que no desaparecen: post_filter` },
      {
        type: "p",
        text: `El problema es el orden. Si el filtro de marca está en la \`query\`, las agregaciones solo ven productos Acme y cuentan solo Acme. Necesitas que la faceta de marcas se calcule **antes** de aplicar ese filtro, y que los resultados se filtren **después**.`,
      },
      {
        type: "term",
        term: "post_filter",
        definition: `un filtro que se aplica a los resultados después de calcular las agregaciones. Las facetas ven la búsqueda sin ese filtro; la lista de productos, con él.`,
      },
      {
        type: "code",
        lang: "json",
        code: `GET /products/_search
{
  "query": { "match": { "name": "zapatillas" } },
  "aggs": { "brands": { "terms": { "field": "brand" } } },
  "post_filter": { "term": { "brand": "acme" } }
}`,
        caption: `La faceta cuenta todas las marcas; la lista muestra solo Acme`,
      },
      {
        type: "diagram",
        caption: `Las agregaciones se calculan antes del post_filter, por eso la faceta conserva todas las opciones.`,
        layout: "flow",
        nodes: [
          { label: "query", sub: "zapatillas" },
          { label: "aggs", sub: `cuenta todas las marcas`, highlight: true },
          { label: "post_filter", sub: `deja solo Acme` },
          { label: "hits", sub: `productos Acme` },
        ],
      },
      {
        type: "check",
        question: `Con este enfoque, el cliente también eligió «precio menor a 50». ¿Dónde pondrías ese filtro para que la faceta de marcas muestre conteos solo de productos baratos?`,
        options: [
          `En \`post_filter\`, junto con la marca, para que se aplique después de las agregaciones.`,
          `En \`filter\` dentro de la \`query\`, porque la faceta de marcas sí debe respetarlo.`,
          `No se puede: un filtro de precio no se puede combinar con facetas de otro campo.`,
        ],
        answer: 1,
        explanation: `La faceta de marcas debe ignorar solo el filtro de marca. Los demás filtros (precio) van en la \`query\` para que las agregaciones los respeten. Con varias facetas a la vez se suele usar una agregación \`filter\` por faceta.`,
      },
      { type: "h2", text: `Por qué terms puede no ser exacta` },
      {
        type: "p",
        text: `La agregación \`terms\` se calcula repartida: cada shard devuelve sus marcas más frecuentes y el nodo coordinador junta las listas. Una marca que en total es muy común, pero que no entra en el top de algún shard, puede quedar con un conteo menor al real o fuera de la lista.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como pedirle a cada sucursal «tus 10 productos más vendidos» y sumar. Un producto que es el número 11 en todas las sucursales nunca aparece, aunque en total sea el más vendido de la cadena.`,
      },
      {
        type: "p",
        text: `La respuesta te avisa con \`doc_count_error_upper_bound\`, el error máximo posible. Si importa, sube \`shard_size\`: cada shard devuelve más candidatos y la precisión mejora a cambio de más trabajo. Con un solo shard, \`terms\` es exacta.`,
      },
      { type: "h2", text: `Millones de buckets: composite` },
      {
        type: "term",
        term: "composite",
        definition: `una agregación que devuelve todos los buckets de a páginas, en orden, con una clave \`after_key\` para pedir la página siguiente.`,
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
        caption: `Ventas por cliente y mes, de a 1.000 grupos por página`,
      },
      {
        type: "p",
        text: `Para exportar ventas por cliente y mes de un millón de clientes, no subas el \`size\` de \`terms\` a un millón: consume mucha memoria y choca con el límite de buckets del clúster. \`composite\` recorre todo de a páginas. La primera petición va sin \`after\`; las siguientes usan el \`after_key\` que devolvió la anterior.`,
      },
      {
        type: "try",
        prompt: `Un script exporta «pedidos por restaurante» con \`terms\` y \`size: 200000\`, y el clúster se pone lento cada noche. ¿Qué cambiarías?`,
        answer: `Reemplazarlo por una agregación \`composite\` con una fuente \`terms\` sobre \`restaurant_id\` y \`size\` de unos pocos miles, recorriendo páginas con \`after_key\` hasta que no vuelvan más buckets. Cada página usa poca memoria y el clúster no sufre.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `También existen las agregaciones **pipeline**, que calculan sobre el resultado de otras: \`cumulative_sum\` para un acumulado mes a mes, \`derivative\` para la variación o \`bucket_sort\` para ordenar y recortar buckets. Úsalas cuando el cálculo dependa de buckets ya armados.`,
      },
      {
        type: "check",
        question: `Un panel muestra «Top 10 ciudades por pedidos» y \`doc_count_error_upper_bound\` dice 0. ¿Qué significa?`,
        options: [
          `Que hubo un error en la agregación de algún shard.`,
          `Que los conteos de ese top son exactos.`,
          `Que hay cero pedidos fuera del top 10.`,
        ],
        answer: 1,
        explanation: `Es el error máximo posible en los conteos. Si es 0, el top que ves es exacto. Si fuera alto, convendría subir \`shard_size\`.`,
      },
      { type: "h2", text: `Lo que viene` },
      {
        type: "p",
        text: `\`composite\` pagina grupos. ¿Y si necesitas recorrer los documentos mismos, por ejemplo exportar un millón de pedidos? Ahí aparece la paginación profunda, tema de la próxima lección.`,
      },
    ],
    keyTakeaways: [
      `\`post_filter\` filtra los resultados después de las agregaciones: las facetas conservan sus opciones.`,
      `\`terms\` se calcula por shard y puede ser imprecisa; \`shard_size\` mejora la precisión.`,
      `\`composite\` recorre millones de buckets de a páginas con \`after_key\`.`,
      `Las agregaciones pipeline calculan sobre otras agregaciones, como acumulados o variaciones.`,
    ],
  },
];

export default lessons;
