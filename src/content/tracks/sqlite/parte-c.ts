import type { Lesson } from "../../types";

/** SQLite: Consultas rápidas y datos flexibles (lecciones 15–19). Ver docs/curriculum/sqlite.md */
const lessons: Lesson[] = [
  {
    slug: "sqlite-indices-y-explain-query-plan",
    title: "Índices y EXPLAIN QUERY PLAN",
    summary: "Lee el plan de una consulta en SQLite, detecta cuándo recorre toda la tabla y crea el índice compuesto que lo evita.",
    skillId: "sqlite",
    level: "intermedio",
    minutes: 8,
    module: "Consultas rápidas y datos flexibles",
    objective: "leer un plan de consulta, detectar un recorrido completo y crear el índice compuesto que lo evita.",
    blocks: [
      {
        type: "p",
        text: "La pantalla «Mis pedidos» de tu tienda tardaba nada cuando había mil pedidos. Hoy hay dos millones y tarda segundos. La consulta es la misma: los pedidos de un cliente, del más nuevo al más viejo. SQLite no se volvió lenta: está leyendo los dos millones de filas para encontrar las veinte de ese cliente.",
      },
      {
        type: "term",
        term: "Índice",
        definition: "una estructura aparte que guarda los valores de una o más columnas ordenados, junto con la ubicación de cada fila, para encontrarlas sin leer toda la tabla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un índice es como el índice alfabético al final de un libro de cocina. Sin él, para encontrar «empanadas» hojeas las 400 páginas. Con él, vas a la letra E y saltas a la página. El costo: cada receta nueva obliga a actualizar también el índice.",
      },
      { type: "h2", text: "Preguntarle a SQLite qué va a hacer" },
      {
        type: "term",
        term: "Plan de consulta",
        definition: "la estrategia que elige la base para ejecutar una consulta: qué tabla recorre, qué índice usa y si tiene que ordenar resultados. `EXPLAIN QUERY PLAN` te lo muestra sin ejecutarla.",
      },
      {
        type: "code",
        lang: "sql",
        code: `EXPLAIN QUERY PLAN
SELECT id, total_cts FROM pedidos WHERE cliente_id = 42 ORDER BY creado_en DESC;
-- SCAN pedidos
-- USE TEMP B-TREE FOR ORDER BY

CREATE INDEX idx_pedidos_cliente_fecha ON pedidos (cliente_id, creado_en);

EXPLAIN QUERY PLAN
SELECT id, total_cts FROM pedidos WHERE cliente_id = 42 ORDER BY creado_en DESC;
-- SEARCH pedidos USING INDEX idx_pedidos_cliente_fecha (cliente_id=?)`,
        caption: "Antes: recorre toda la tabla y ordena aparte. Después: va directo a las filas del cliente, ya ordenadas.",
      },
      {
        type: "p",
        text: "Antes del índice, el plan dice `SCAN pedidos`: leer todas las filas. Y `USE TEMP B-TREE FOR ORDER BY`: ordenar los resultados en una estructura temporal. Después, dice `SEARCH ... USING INDEX`: busca en el índice solo las filas con `cliente_id = 42`. Como el índice ya está ordenado por `creado_en` dentro de cada cliente, no hace falta ordenar.",
      },
      {
        type: "compare",
        caption: "Lo que vas a ver en un plan",
        columns: ["Qué significa", "¿Preocupa?"],
        rows: [
          { label: "`SCAN tabla`", values: ["Lee toda la tabla", "Sí, si la tabla es grande y buscas pocas filas"] },
          { label: "`SEARCH tabla USING INDEX`", values: ["Usa un índice para saltar a las filas", "No: es lo que buscas"] },
          { label: "`USE TEMP B-TREE FOR ORDER BY`", values: ["Ordena aparte los resultados", "A veces: un índice con el orden correcto lo evita"] },
          { label: "`AUTOMATIC COVERING INDEX`", values: ["Crea un índice temporal solo para esta consulta", "Sí: te falta un índice permanente"] },
        ],
      },
      {
        type: "check",
        question: "El plan de la consulta del buscador de productos dice `SCAN productos`. La tabla tiene 30 filas. ¿Qué haces?",
        options: [
          "Crear un índice urgente: `SCAN` siempre es un error, sin importar cuántas filas tenga la tabla.",
          "Probablemente nada: leer 30 filas es instantáneo; `SCAN` preocupa en tablas grandes donde buscas pocas filas.",
          "Borrar la tabla y recrearla, porque un `SCAN` en una tabla chica indica que sus páginas están dañadas.",
        ],
        answer: 1,
        explanation: "Un índice tiene costo: espacio y escrituras más lentas. En tablas chicas, leerlas enteras es tan rápido que el índice no aporta. El plan importa cuando la tabla crece.",
      },
      { type: "h2", text: "Índices compuestos y la regla del prefijo" },
      {
        type: "p",
        text: "Un índice sobre `(cliente_id, creado_en)` está ordenado primero por cliente y, dentro de cada cliente, por fecha. Como una guía telefónica ordenada por apellido y después por nombre: sirve para buscar «todos los Pérez» o «Pérez, Ana», pero no para «todas las Anas».",
      },
      {
        type: "list",
        items: [
          "Sirve para `WHERE cliente_id = ?` y para `WHERE cliente_id = ? ORDER BY creado_en`.",
          "No sirve para `WHERE creado_en > ?` solo: la fecha no es la primera columna.",
          "Regla práctica: primero las columnas que comparas con igualdad, después las de rango u orden.",
        ],
      },
      {
        type: "try",
        prompt: "La consulta más frecuente del panel de soporte es `SELECT * FROM tickets WHERE estado = 'abierto' AND creado_en >= ? ORDER BY creado_en`. ¿Qué índice crearías y en qué orden van las columnas?",
        answer: "`CREATE INDEX idx_tickets_estado_fecha ON tickets (estado, creado_en);`. Primero `estado`, que se compara con igualdad; después `creado_en`, que se usa como rango y para ordenar. Confírmalo con `EXPLAIN QUERY PLAN`: debería decir `SEARCH ... USING INDEX` y no ordenar aparte.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cada índice hace más lentas las escrituras y agranda el archivo, porque se actualiza en cada `INSERT`, `UPDATE` y `DELETE`. No crees índices «por si acaso»: créalos para consultas reales y verifícalos con el plan.",
      },
      {
        type: "check",
        question: "Ya existe un índice en `(cliente_id, creado_en)`. Alguien propone agregar otro en `(cliente_id)` solo. ¿Qué le dices?",
        options: [
          "Que es buena idea: dos índices son más rápidos que uno, porque SQLite puede usarlos a la vez.",
          "Que sobra: el índice compuesto ya sirve para buscar por `cliente_id`, porque es su primera columna.",
          "Que hay que borrar el compuesto y dejar solo el simple, que ocupa menos y sirve para lo mismo.",
        ],
        answer: 1,
        explanation: "Por la regla del prefijo, `(cliente_id, creado_en)` ya resuelve las búsquedas por `cliente_id`. El índice simple solo agregaría costo de escritura y espacio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los índices normales cubren la mayoría de los casos. SQLite tiene además índices especiales: solo para algunas filas, sobre una expresión o que responden sin tocar la tabla. Los ves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un índice guarda valores ordenados para encontrar filas sin leer toda la tabla.",
      "`EXPLAIN QUERY PLAN` muestra si SQLite recorre la tabla (`SCAN`) o usa un índice (`SEARCH`).",
      "En un índice compuesto, primero las columnas de igualdad y después las de rango u orden.",
      "Cada índice cuesta espacio y escrituras: créalos para consultas reales y verifícalos.",
    ],
  },
  {
    slug: "sqlite-indices-parciales-expresion-y-cobertura",
    title: "Índices parciales, de expresión y de cobertura",
    summary: "Indexa solo las filas que consultas, busca sin distinguir mayúsculas, responde sin tocar la tabla y mantén al día las estadísticas.",
    skillId: "sqlite",
    level: "avanzado",
    minutes: 8,
    module: "Consultas rápidas y datos flexibles",
    objective: "elegir un índice parcial, de expresión o de cobertura para un caso concreto y mantener las estadísticas al día.",
    blocks: [
      {
        type: "p",
        text: "Tu app de delivery tiene diez millones de pedidos, pero el panel de la cocina solo mira los pendientes, que son unos cien. Además, el login busca el email sin importar mayúsculas, y `Ana@Mail.com` no encuentra a `ana@mail.com`. Un índice normal resuelve mal los dos casos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Si el índice normal es el índice completo de un libro, un índice parcial es una lista de «recetas sin gluten»: más corta y justo lo que buscas. Un índice de expresión es un índice escrito todo en minúsculas, para que no importe cómo te dictaron la palabra.",
      },
      { type: "h2", text: "Tres índices especiales" },
      {
        type: "term",
        term: "Índice parcial",
        definition: "un índice que solo incluye las filas que cumplen una condición, escrita con `WHERE` al crearlo.",
      },
      {
        type: "term",
        term: "Índice de expresión",
        definition: "un índice sobre el resultado de una expresión, como `lower(email)`, en lugar de sobre la columna tal cual.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Parcial: solo los pedidos pendientes
CREATE INDEX idx_pedidos_pendientes ON pedidos (creado_en)
  WHERE estado = 'pendiente';

-- De expresión: buscar emails sin distinguir mayúsculas
CREATE INDEX idx_usuarios_email_lower ON usuarios (lower(email));
SELECT id FROM usuarios WHERE lower(email) = lower(?);

-- Único parcial: un solo carrito abierto por cliente
CREATE UNIQUE INDEX uq_carrito_abierto ON carritos (cliente_id)
  WHERE cerrado_en IS NULL;`,
        caption: "Cada índice resuelve un problema distinto con poco espacio.",
      },
      {
        type: "p",
        text: "El índice parcial tiene cien entradas en lugar de diez millones: ocupa casi nada y se actualiza solo cuando cambia un pedido pendiente. El de expresión guarda `lower(email)`, así que la búsqueda en minúsculas es instantánea. El único parcial es una regla de negocio: un cliente puede tener muchos carritos cerrados, pero solo uno abierto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "SQLite solo usa un índice parcial si el `WHERE` de tu consulta implica claramente su condición: lo más seguro es repetirla igual, `WHERE estado = 'pendiente'`. Y solo usa un índice de expresión si la consulta usa exactamente la misma expresión: `lower(email)` sí, `upper(email)` no.",
      },
      {
        type: "check",
        question: "Creaste `idx_pedidos_pendientes ... WHERE estado = 'pendiente'`. ¿Cuál de estas consultas puede usarlo?",
        options: [
          "`SELECT * FROM pedidos WHERE creado_en > ?`",
          "`SELECT * FROM pedidos WHERE estado = 'pendiente' ORDER BY creado_en`",
          "`SELECT * FROM pedidos WHERE estado = 'entregado' ORDER BY creado_en`",
        ],
        answer: 1,
        explanation: "Solo la segunda pide justo las filas que el índice contiene. La primera necesita todos los pedidos y la tercera, los entregados, que no están en el índice.",
      },
      { type: "h2", text: "Responder sin tocar la tabla" },
      {
        type: "term",
        term: "Índice de cobertura",
        definition: "un índice que contiene todas las columnas que la consulta necesita, así SQLite responde leyendo solo el índice. El plan lo muestra como `USING COVERING INDEX`.",
      },
      {
        type: "p",
        text: "Normalmente, SQLite busca en el índice y después salta a la tabla para leer las demás columnas. Si la consulta del panel solo pide `creado_en` y `total_cts`, un índice en `(estado, creado_en, total_cts)` tiene todo: no hace falta el segundo salto. Úsalo para las pocas consultas que se ejecutan muchísimo.",
      },
      {
        type: "try",
        prompt: "La consulta `SELECT nombre FROM productos WHERE categoria = ? ORDER BY precio_cts` se ejecuta miles de veces por minuto. Propón un índice de cobertura.",
        answer: "`CREATE INDEX idx_productos_cat_precio ON productos (categoria, precio_cts, nombre);`. `categoria` para la igualdad, `precio_cts` para el orden y `nombre` al final para que la consulta se responda solo con el índice. El plan debería decir `USING COVERING INDEX`.",
      },
      { type: "h2", text: "Estadísticas: ANALYZE y PRAGMA optimize" },
      {
        type: "p",
        text: "Cuando hay varios índices posibles, SQLite elige según estadísticas sobre tus datos. `ANALYZE` las calcula y las guarda en la tabla interna `sqlite_stat1`. La recomendación actual es más simple: ejecutar `PRAGMA optimize` cada tanto o al cerrar conexiones que duran mucho. Solo analiza lo que hace falta, y es barato.",
      },
      {
        type: "code",
        lang: "sql",
        code: `PRAGMA optimize;   -- periódicamente o al cerrar la conexión
ANALYZE;           -- análisis completo, después de una carga masiva

-- En la CLI:
-- .eqp on     muestra el plan de cada consulta que ejecutas
-- .expert     sugiere índices para la próxima consulta`,
        caption: "Mantén las estadísticas al día y deja que la CLI te ayude a diseñar índices.",
      },
      {
        type: "check",
        question: "Tu buscador usa `WHERE nombre LIKE '%taza%'` y es lento. ¿Ayuda un índice normal en `nombre`?",
        options: [
          "Sí, siempre que se use `LIKE`: el índice de texto busca las letras en cualquier parte del nombre.",
          "No: con `%` al principio no hay prefijo fijo para buscar en el índice. Para buscar palabras dentro de textos, conviene FTS5.",
          "Sí, pero solo si la tabla es `STRICT`, porque así SQLite sabe que `nombre` es texto y puede recorrer el índice.",
        ],
        answer: 1,
        explanation: "Un índice ordenado ayuda a encontrar lo que empieza con algo, no lo que contiene algo en el medio. Incluso con prefijo fijo, `LIKE` solo usa índices en casos concretos. La búsqueda de texto de verdad es FTS5, que verás pronto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes hacer rápidas las consultas sobre columnas. Pero muchas apps guardan datos con forma variable, como eventos o configuraciones, en JSON. SQLite sabe leer JSON por dentro, y eso ves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un índice parcial incluye solo las filas que cumplen una condición: pequeño y barato.",
      "Un índice de expresión sirve si la consulta usa exactamente la misma expresión, como `lower(email)`.",
      "Un índice de cobertura responde sin tocar la tabla: resérvalo para consultas muy frecuentes.",
      "`PRAGMA optimize` mantiene las estadísticas del planificador al día con poco costo.",
    ],
  },
  {
    slug: "sqlite-json-extraer-e-indexar",
    title: "JSON: extraer, filtrar e indexar",
    summary: "Guarda JSON en SQLite, extrae campos con -> y ->>, filtra y agrupa por ellos e indexa con una columna generada.",
    skillId: "sqlite",
    level: "intermedio",
    minutes: 8,
    module: "Consultas rápidas y datos flexibles",
    objective: "extraer campos de un JSON con `->>`, filtrar y agrupar por ellos e indexarlos con una columna generada.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda registra cada acción del usuario como un evento: una visita, una compra, un reembolso. Cada tipo trae datos distintos, y crear una columna para cada posible dato sería un caos. Así que guardas cada evento como un texto JSON. Ahora marketing pregunta: ¿cuánto se vendió por país?",
      },
      {
        type: "term",
        term: "JSON",
        definition: "un formato de texto para datos con estructura, como `{\"tipo\": \"compra\", \"importe\": 120}`. Es el formato habitual de las APIs web.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una columna JSON es como un sobre con papeles adentro, dentro de una carpeta ordenada. Las columnas normales son las etiquetas del sobre: se leen de un vistazo. Para leer lo de adentro hay que abrir el sobre. Las funciones JSON de SQLite abren el sobre por ti, dentro de la consulta.",
      },
      { type: "h2", text: "Guardar y extraer" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE eventos (
  id    INTEGER PRIMARY KEY,
  datos TEXT NOT NULL CHECK (json_valid(datos))
) STRICT;

INSERT INTO eventos (datos) VALUES
  ('{"tipo":"compra","usuario":{"id":7,"pais":"MX"},"importe":120.5}');

SELECT datos ->> '$.tipo'         AS tipo,     -- 'compra' (valor SQL)
       datos ->> '$.usuario.pais' AS pais,     -- 'MX'
       datos ->  '$.usuario'      AS usuario   -- '{"id":7,"pais":"MX"}' (JSON)
FROM eventos;`,
        caption: "El CHECK con json_valid impide guardar JSON mal formado.",
      },
      {
        type: "p",
        text: "La ruta empieza con `$`, que es el documento entero. `.usuario.pais` entra en el objeto `usuario` y toma `pais`. Para arrays se usa `[0]`, `[1]` y `[#-1]` para el último. Hay dos operadores: `->>` devuelve un valor SQL normal (texto o número), listo para comparar o sumar; `->` devuelve un pedazo de JSON. La función `json_extract(datos, '$.tipo')` hace lo mismo que `->>` para valores simples.",
      },
      {
        type: "check",
        question: "Quieres filtrar las compras: `WHERE datos ??? '$.tipo' = 'compra'`. ¿Qué operador va en lugar de `???`?",
        options: [
          "`->`, porque devuelve JSON y el texto `'compra'` también quedó guardado como JSON dentro de `datos`.",
          "`->>`, porque devuelve el valor SQL `compra`, que se compara bien con el texto `'compra'`.",
          "Cualquiera: dan exactamente el mismo resultado cuando el valor es un texto simple.",
        ],
        answer: 1,
        explanation: "`->` devuelve el JSON `\"compra\"`, con comillas incluidas, que no es igual al texto `compra`. Para comparar, agrupar o sumar, usa `->>`.",
      },
      { type: "h2", text: "Filtrar y agrupar por campos JSON" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT COALESCE(datos ->> '$.usuario.pais', 'desconocido') AS pais,
       COUNT(*)                                          AS compras,
       ROUND(SUM(datos ->> '$.importe'), 2)              AS total
FROM eventos
WHERE datos ->> '$.tipo' = 'compra'
GROUP BY pais
ORDER BY total DESC;`,
        caption: "Ventas por país a partir de eventos JSON.",
      },
      {
        type: "p",
        text: "Si un evento no tiene `usuario.pais`, `->>` devuelve `NULL`; `COALESCE` lo reemplaza por `'desconocido'`. Lo demás es SQL de siempre: `WHERE`, `GROUP BY` y `SUM`. El JSON se comporta como si cada campo fuera una columna más.",
      },
      { type: "h2", text: "Indexar un campo JSON" },
      {
        type: "term",
        term: "Columna generada",
        definition: "una columna cuyo valor SQLite calcula solo a partir de otras columnas. Con `VIRTUAL` se calcula al leer y no ocupa espacio en la tabla.",
      },
      {
        type: "code",
        lang: "sql",
        code: `ALTER TABLE eventos
  ADD COLUMN tipo TEXT GENERATED ALWAYS AS (datos ->> '$.tipo') VIRTUAL;

CREATE INDEX idx_eventos_tipo ON eventos (tipo);

SELECT COUNT(*) FROM eventos WHERE tipo = 'compra';   -- usa el índice`,
        caption: "La columna generada le da nombre al campo y el índice lo hace rápido.",
      },
      {
        type: "try",
        prompt: "Con millones de eventos, el filtro `WHERE datos ->> '$.usuario.pais' = 'AR'` es lento. Escribe las dos sentencias para que sea rápido usando una columna generada.",
        answer: "`ALTER TABLE eventos ADD COLUMN pais TEXT GENERATED ALWAYS AS (datos ->> '$.usuario.pais') VIRTUAL;` y `CREATE INDEX idx_eventos_pais ON eventos (pais);`. Después consulta con `WHERE pais = 'AR'`. Otra opción es un índice de expresión sobre `(datos ->> '$.usuario.pais')`, pero la consulta debe repetir exactamente esa expresión.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Desde SQLite 3.45 existe JSONB: el mismo JSON guardado en un formato binario interno, en un `BLOB`, que evita volver a analizar el texto en cada lectura. Las funciones `jsonb()`, `jsonb_set()` y compañía lo producen. No es compatible con el JSONB de PostgreSQL: es un formato propio de SQLite.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "JSON no es un atajo para no diseñar el esquema. Si un campo se usa en casi todas las consultas, participa en joins o necesita una clave foránea, merece ser una columna normal. Usa JSON para datos que de verdad cambian de forma.",
      },
      {
        type: "check",
        question: "Cada pedido de tu tienda tiene un `cliente_id` y se une con `clientes` en casi todas las consultas. Alguien propone guardarlo dentro de un JSON `datos`. ¿Qué opinas?",
        options: [
          "Bien: JSON es más flexible, y SQLite puede unir tablas por un campo de JSON igual de rápido.",
          "Mejor una columna normal con `REFERENCES clientes(id)`: se usa en joins y necesita integridad.",
          "Da igual dónde esté, mientras el valor se guarde siempre como número entero.",
        ],
        answer: 1,
        explanation: "Un dato que se une con otra tabla y debe apuntar a una fila real es el ejemplo perfecto de columna normal. Dentro del JSON pierdes la clave foránea y complicas cada join.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer campos sueltos. Pero muchos JSON traen listas, como los productos de una compra o las etiquetas de un artículo. En la próxima lección conviertes esas listas en filas, y también haces el camino inverso: armar un JSON a partir de filas.",
      },
    ],
    keyTakeaways: [
      "Guarda JSON en `TEXT` con `CHECK (json_valid(...))` para rechazar documentos mal formados.",
      "`->>` devuelve valores SQL para comparar y sumar; `->` devuelve un pedazo de JSON.",
      "Indexa un campo JSON con una columna generada `VIRTUAL` y un índice sobre ella.",
      "Si un campo se usa en joins o en casi todas las consultas, mejor una columna normal.",
    ],
    practice: ["sqlite-ventas-desde-eventos-json"],
  },
  {
    slug: "sqlite-json-each-y-construir-documentos",
    title: "JSON: de arrays a filas y de filas a documentos",
    summary: "Convierte arrays JSON en filas con json_each y arma documentos JSON desde tus tablas con json_object y json_group_array.",
    skillId: "sqlite",
    level: "avanzado",
    minutes: 8,
    module: "Consultas rápidas y datos flexibles",
    objective: "convertir arrays JSON en filas con `json_each` y construir un documento JSON por fila con `json_group_array`.",
    blocks: [
      {
        type: "p",
        text: "Cada artículo de tu blog guarda sus etiquetas como un array JSON: `[\"sqlite\", \"bases\", \"tutorial\"]`. El editor quiere saber cuántos artículos tiene cada etiqueta. Y tu API necesita devolver, para cada cliente, un JSON con la lista de sus pedidos. Son dos caminos opuestos: de JSON a filas y de filas a JSON.",
      },
      {
        type: "term",
        term: "Función de tabla",
        definition: "una función que devuelve filas en lugar de un solo valor, así que se usa en el `FROM` como si fuera una tabla. `json_each` es una de ellas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`json_each` es como vaciar una bolsa de compras sobre la mesa: cada producto queda suelto y puedes contarlos o agruparlos. `json_group_array` es lo contrario: tomar productos sueltos y meterlos en una bolsa para entregarla.",
      },
      { type: "h2", text: "De un array a filas: json_each" },
      {
        type: "code",
        lang: "sql",
        code: `-- Cuántos artículos tiene cada etiqueta
SELECT e.value AS etiqueta, COUNT(*) AS articulos
FROM articulos a, json_each(a.etiquetas) AS e
GROUP BY e.value
ORDER BY articulos DESC, etiqueta;

-- Artículos que tienen la etiqueta 'sqlite'
SELECT a.titulo
FROM articulos a
WHERE EXISTS (SELECT 1 FROM json_each(a.etiquetas) WHERE value = 'sqlite');`,
        caption: "json_each devuelve una fila por elemento, con columnas como key, value y type.",
      },
      {
        type: "p",
        text: "En el primer ejemplo, la coma en el `FROM` une cada artículo con las filas de su propio array: un artículo con tres etiquetas produce tres filas. Cada fila tiene `value` (el elemento), `key` (su posición) y `type` (su tipo JSON). Después agrupas como con cualquier tabla. Para entrar a un array anidado, pasa la ruta: `json_each(datos, '$.items')`.",
      },
      {
        type: "check",
        question: "La tabla `articulos` tiene 2 filas: una con etiquetas `[\"a\", \"b\"]` y otra con `[\"b\", \"c\", \"d\"]`. ¿Cuántas filas produce `FROM articulos a, json_each(a.etiquetas)` antes de agrupar?",
        options: ["2, una por artículo, con sus etiquetas juntas.", "5, una por cada etiqueta de cada artículo.", "4, una por cada etiqueta distinta que aparece."],
        answer: 1,
        explanation: "Cada artículo se combina con cada elemento de su propio array: 2 + 3 = 5 filas. Agrupar por `value` después daría 4 etiquetas distintas, con `b` contada dos veces.",
      },
      { type: "h2", text: "De filas a un documento" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT json_object(
         'cliente', c.nombre,
         'pedidos', (SELECT json_group_array(json_object('id', p.id, 'total', p.total)
                                             ORDER BY p.creado_en)
                     FROM pedidos p WHERE p.cliente_id = c.id)
       ) AS doc
FROM clientes c
ORDER BY c.id;
-- {"cliente":"Ana","pedidos":[{"id":3,"total":5.5},{"id":1,"total":10.0}]}
-- {"cliente":"Caro","pedidos":[]}`,
        caption: "Un documento por cliente, incluidos los que no tienen pedidos.",
      },
      {
        type: "term",
        term: "Subconsulta correlacionada",
        definition: "un `SELECT` entre paréntesis que usa datos de la fila de afuera, como `c.id`, y por eso se ejecuta una vez por cada fila. Aquí, una vez por cada cliente.",
      },
      {
        type: "p",
        text: "`json_object` arma un objeto con pares clave-valor, en el orden en que los escribes. `json_group_array` es una función de agregación, como `COUNT`: junta los valores de varias filas en un array. Desde SQLite 3.44 acepta `ORDER BY` adentro para elegir el orden. Si la subconsulta no encuentra filas, devuelve `[]`, un array vacío.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`json_object` reconoce como JSON lo que sale directamente de otra función JSON. Pero si el JSON viene de una columna de texto, lo trata como una cadena y lo escapa: obtienes `\"[{\\\"id\\\":1}]\"` en lugar de un array. Envuelve ese valor en `json(...)` para que se trate como JSON.",
      },
      {
        type: "try",
        prompt: "¿Por qué el ejemplo usa una subconsulta para los pedidos en lugar de `JOIN pedidos` con `GROUP BY c.id`? Piensa en Caro, que no tiene pedidos.",
        answer: "Con un `JOIN` normal, Caro desaparece del resultado porque no hay filas que unir. Con un `LEFT JOIN`, aparecería, pero `json_group_array` recibiría una fila con `NULL` y generaría `[{\"id\":null,\"total\":null}]`. La subconsulta correlacionada da `[]` limpio cuando no hay pedidos.",
      },
      {
        type: "p",
        text: "Para modificar un JSON guardado sin reescribirlo entero tienes `json_set` (crea o reemplaza un campo), `json_insert` (solo crea), `json_replace` (solo reemplaza) y `json_remove`. Por ejemplo: `UPDATE eventos SET datos = json_set(datos, '$.procesado', 1) WHERE id = 1`.",
      },
      {
        type: "check",
        question: "Quieres que `UPDATE` agregue el campo `revisado` a un JSON solo si todavía no existe, sin pisar un valor anterior. ¿Qué función usas?",
        options: ["`json_set`, que crea el campo o lo reemplaza.", "`json_insert`, que solo crea si no existe.", "`json_replace`, que solo reemplaza si ya existe."],
        answer: 1,
        explanation: "`json_insert` no toca un campo que ya existe. `json_set` lo pisaría y `json_replace` no haría nada si el campo no existe.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "JSON resuelve los datos con forma variable. Queda un tipo de búsqueda que ni los índices ni el JSON hacen bien: encontrar palabras dentro de textos largos, sin importar tildes y ordenadas por relevancia. Para eso existe FTS5.",
      },
    ],
    keyTakeaways: [
      "`json_each` convierte un array JSON en filas que puedes filtrar, unir y agrupar.",
      "`json_object` arma objetos y `json_group_array` junta filas en un array, con `ORDER BY` adentro.",
      "Una subconsulta correlacionada con `json_group_array` devuelve `[]` cuando no hay filas.",
      "Envuelve en `json(...)` el JSON que viene de una columna de texto para que no se escape.",
    ],
    practice: ["sqlite-etiquetas-con-json-each", "sqlite-documento-json-por-cliente"],
  },
  {
    slug: "sqlite-busqueda-de-texto-con-fts5",
    title: "Búsqueda de texto completo con FTS5",
    summary: "Crea un buscador con FTS5 que encuentre palabras sin importar tildes, ordene por relevancia y muestre fragmentos resaltados.",
    skillId: "sqlite",
    level: "avanzado",
    minutes: 8,
    module: "Consultas rápidas y datos flexibles",
    objective: "crear un buscador con FTS5 que ignore tildes, ordene por relevancia y muestre fragmentos resaltados.",
    blocks: [
      {
        type: "p",
        text: "El centro de ayuda de tu app tiene 5.000 artículos y el buscador usa `LIKE '%indice%'`. Es lento, no encuentra «índice» con tilde, devuelve los resultados en cualquier orden y encuentra «indicio» cuando buscas «indice». Los usuarios dejaron de usarlo. SQLite trae un buscador de verdad incluido.",
      },
      {
        type: "term",
        term: "Índice invertido",
        definition: "una estructura que guarda, para cada palabra, la lista de documentos donde aparece. Es lo que usan los buscadores para responder rápido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un índice invertido es como el índice temático al final de un libro de historia: «Bolívar: páginas 12, 45, 210». No lees el libro buscando la palabra; vas a la palabra y te dice dónde está. FTS5 arma ese índice para todos tus textos.",
      },
      { type: "h2", text: "Crear una tabla de búsqueda" },
      {
        type: "term",
        term: "Tabla virtual",
        definition: "algo que se consulta como una tabla, pero que por dentro funciona con su propio mecanismo. Una tabla FTS5 por dentro mantiene el índice invertido.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE VIRTUAL TABLE ayuda USING fts5(
  titulo,
  cuerpo,
  tokenize = 'unicode61 remove_diacritics 2'
);

INSERT INTO ayuda (titulo, cuerpo) VALUES
  ('Cambiar tu contraseña', 'Ve a Perfil y elige Seguridad.'),
  ('Índice de pedidos', 'El índice muestra tus pedidos por fecha.');

SELECT titulo FROM ayuda WHERE ayuda MATCH 'indice';
-- Índice de pedidos   (sin importar tildes ni mayúsculas)`,
        caption: "remove_diacritics 2 hace que «indice» encuentre «índice».",
      },
      {
        type: "term",
        term: "Tokenizador",
        definition: "la regla que corta un texto en palabras (tokens) para indexarlo, y decide si pasa a minúsculas o quita tildes.",
      },
      {
        type: "p",
        text: "Las columnas de una tabla FTS5 no llevan tipo: todas son texto que se indexa. El tokenizador `unicode61` corta por espacios y signos y pasa todo a minúsculas. Con `remove_diacritics 2` además ignora las tildes, algo imprescindible en español. Para buscar, en lugar de `LIKE` se usa `MATCH`.",
      },
      {
        type: "list",
        items: [
          "`'contraseña perfil'`: las dos palabras, en cualquier parte.",
          "`'pedidos OR envios'`: cualquiera de las dos; `NOT` excluye una palabra.",
          "`'\"cambiar tu contraseña\"'`: la frase exacta, entre comillas dobles.",
          "`'contra*'`: palabras que empiezan con «contra»; `'titulo: pedidos'` busca solo en una columna.",
        ],
      },
      {
        type: "check",
        question: "Creaste la tabla con `tokenize = 'unicode61'`, sin `remove_diacritics`. Un usuario busca «informacion», sin tilde. ¿Encuentra el artículo «Información de tu cuenta»?",
        options: [
          "Sí: FTS5 siempre ignora las tildes al buscar, sin importar qué tokenizador uses en la tabla.",
          "No: sin `remove_diacritics`, «informacion» e «información» son palabras distintas.",
          "Solo si escribe la búsqueda en mayúsculas, porque así FTS5 normaliza las letras.",
        ],
        answer: 1,
        explanation: "Por defecto, las mayúsculas se ignoran pero las tildes no. En español conviene `remove_diacritics 2`, porque mucha gente escribe sin tildes.",
      },
      { type: "h2", text: "Relevancia y fragmentos" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT highlight(ayuda, 0, '[', ']')       AS titulo,
       snippet(ayuda, 1, '[', ']', '…', 10) AS fragmento
FROM ayuda
WHERE ayuda MATCH ?
ORDER BY bm25(ayuda, 10.0, 1.0)   -- el título pesa 10 veces más
LIMIT 20;`,
        caption: "Resultados ordenados por relevancia, con las coincidencias marcadas.",
      },
      {
        type: "p",
        text: "`bm25` es el algoritmo clásico de relevancia de los buscadores: premia que la palabra aparezca, y más si es rara en el resto de los textos. Devuelve números más bajos para lo más relevante, por eso se ordena de menor a mayor. Los pesos le dan más importancia al título. `highlight` marca las coincidencias y `snippet` recorta un fragmento de unas diez palabras alrededor.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El texto de `MATCH` tiene su propia sintaxis. Si un usuario escribe una comilla suelta, un guion o la palabra `NOT`, la consulta puede fallar con un error. Pásalo siempre como parámetro y, para búsquedas simples, conviértelo antes en frases entre comillas dobles (duplicando las comillas internas).",
      },
      {
        type: "try",
        prompt: "Tus artículos ya viven en la tabla `articulos(id, titulo, cuerpo)`. Copiar todo el texto a la tabla FTS5 duplicaría el espacio. ¿Qué opción de FTS5 lo evita y qué tienes que agregar para que el índice no quede desactualizado?",
        answer: "Una tabla de contenido externo: `USING fts5(titulo, cuerpo, content='articulos', content_rowid='id', ...)`. FTS5 lee el texto de tu tabla y solo guarda el índice. A cambio, debes mantenerlo sincronizado con triggers `AFTER INSERT`, `AFTER UPDATE` y `AFTER DELETE` en `articulos`. Si se desincroniza, `INSERT INTO articulos_fts(articulos_fts) VALUES ('rebuild')` lo reconstruye.",
      },
      {
        type: "check",
        question: "Necesitas encontrar códigos de producto por cualquier parte, como «X-45» dentro de «ABX-4521». ¿Qué tokenizador conviene?",
        options: [
          "`porter`, que reconoce variantes de palabras y encuentra «X-45» como una forma de «ABX-4521».",
          "`trigram`, que indexa grupos de tres caracteres y permite buscar subcadenas, con un índice más grande.",
          "`unicode61`, el tokenizador por defecto, que corta por palabras y encuentra cualquier parte de ellas.",
        ],
        answer: 1,
        explanation: "`unicode61` busca palabras completas o prefijos, no pedazos del medio. `porter` sirve para variantes de palabras en inglés, no en español. `trigram` está pensado para subcadenas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes todas las piezas para construir una app completa con SQLite. El último módulo es llevarla a producción con confianza: tests, seguridad, rendimiento, backups y despliegue.",
      },
    ],
    keyTakeaways: [
      "FTS5 crea un índice invertido como tabla virtual y se consulta con `MATCH`.",
      "En español usa `unicode61 remove_diacritics 2` para ignorar tildes.",
      "Ordena por `bm25()` para ver primero lo más relevante; `highlight` y `snippet` preparan lo que muestras.",
      "Pasa la búsqueda del usuario como parámetro y sanéala: `MATCH` tiene su propia sintaxis.",
    ],
  },
];

export default lessons;
