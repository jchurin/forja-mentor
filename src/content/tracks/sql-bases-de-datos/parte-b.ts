import type { Lesson } from "../../types";

/**
 * SQL: final de "Combinar y resumir", "Preguntas más difíciles" y comienzo de "Cambiar datos sin romper nada"
 * (lecciones 9–16). Plan: docs/curriculum/sql-y-bases-de-datos-relacionales.md
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Combinar y resumir ─────────────────────────────
  {
    slug: "sql-group-by-y-agregaciones",
    title: "Resumir datos: GROUP BY y agregaciones",
    summary: "Cuenta, suma y promedia por grupo con GROUP BY, entiende cómo tratan los NULL las funciones de agregación y evita totales inflados.",
    skillId: "sql",
    level: "principiante",
    minutes: 8,
    module: "Combinar y resumir",
    objective: "contar, sumar y promediar por grupo con `GROUP BY`, sabiendo cómo se comportan los `NULL`.",
    blocks: [
      {
        type: "p",
        text: "La dueña de la tienda pregunta: «¿cuánto vendimos cada mes de este año y cuál fue el ticket promedio?». No quiere ver 20.000 pedidos: quiere doce filas, una por mes. Traer todos los pedidos a tu app y sumarlos ahí sería lento. La base puede resumirlos y devolverte solo el resumen.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una caja de tickets de compra. Primero los separas en pilas, una por mes. Después, de cada pila anotas cuántos tickets hay y cuánto suman. `GROUP BY` arma las pilas y las funciones de agregación hacen las cuentas de cada pila.",
      },
      {
        type: "term",
        term: "Función de agregación",
        definition: "una función que toma muchas filas y devuelve un solo valor: `COUNT` (cuántas), `SUM` (suma), `AVG` (promedio), `MIN` y `MAX`.",
      },
      { type: "h2", text: "Una fila por grupo" },
      {
        type: "code",
        lang: "sql",
        code: `-- Ventas por mes (funciones de fecha de SQLite)
SELECT strftime('%Y-%m', creado_en) AS mes,
       COUNT(*)             AS pedidos,
       ROUND(SUM(total), 2) AS ventas,
       ROUND(AVG(total), 2) AS ticket_promedio
FROM pedidos
WHERE estado = 'pagado'
  AND creado_en >= '2026-01-01'
GROUP BY mes
ORDER BY mes;`,
        caption: "En PostgreSQL agruparías por date_trunc('month', creado_en).",
      },
      {
        type: "p",
        text: "El `WHERE` filtra primero: solo pedidos pagados de este año. Después `GROUP BY mes` arma una pila por cada mes distinto, y cada función de agregación calcula su valor dentro de cada pila. El resultado tiene una fila por mes.",
      },
      {
        type: "term",
        term: "GROUP BY",
        definition: "la cláusula que reparte las filas en grupos según el valor de una o más columnas, para calcular agregaciones por grupo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Regla de oro: toda columna del `SELECT` que no esté dentro de una agregación tiene que estar en el `GROUP BY`. SQLite y algunas configuraciones de MySQL te dejan romperla y devuelven el valor de una fila cualquiera del grupo. PostgreSQL da error, que es lo más honesto.",
      },
      {
        type: "check",
        question: "Escribes `SELECT categoria, nombre, COUNT(*) FROM productos GROUP BY categoria;`. ¿Qué problema tiene?",
        options: [
          "Ninguno: muestra cada categoría con sus productos, uno por fila, y cuántos hay en total.",
          "`nombre` no está agrupado ni agregado: en cada categoría hay muchos nombres y no está definido cuál mostrar.",
          "`COUNT(*)` no se puede usar junto con `GROUP BY`; hay que contar con `COUNT(nombre)`.",
        ],
        answer: 1,
        explanation: "Cada grupo produce una sola fila, pero en la categoría hay muchos nombres. O agrupas también por `nombre` (y cambias la pregunta) o lo quitas, o usas una agregación como `MIN(nombre)`.",
      },
      { type: "h2", text: "Cómo cuentan con NULL" },
      {
        type: "list",
        items: [
          "`COUNT(*)` cuenta filas. `COUNT(columna)` cuenta solo los valores que no son `NULL`.",
          "`COUNT(DISTINCT cliente_id)` cuenta valores distintos: clientes únicos, no compras.",
          "`SUM`, `AVG`, `MIN` y `MAX` ignoran los `NULL`: `AVG(nota)` promedia solo a quienes tienen nota.",
          "Si no hay filas, `COUNT` da 0 pero `SUM` da `NULL`. Usa `COALESCE(SUM(total), 0)`.",
        ],
      },
      {
        type: "compare",
        caption: "Cinco filas de reseñas, con puntaje 5, 4, NULL, 3 y NULL",
        columns: ["Expresión", "Resultado"],
        rows: [
          { label: "Filas", values: ["`COUNT(*)`", "5"] },
          { label: "Con puntaje", values: ["`COUNT(puntaje)`", "3"] },
          { label: "Promedio", values: ["`AVG(puntaje)`", "4, no 2.4: ignora los NULL"] },
        ],
      },
      {
        type: "p",
        text: "Al agrupar, todas las filas con `NULL` en la columna de agrupación forman **un solo grupo**. Por eso a veces aparece en un reporte una fila con la categoría vacía: son los productos sin clasificar. Puedes etiquetarla con `COALESCE(categoria, 'sin categoría')` o excluirla en el `WHERE`.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Ojo con la división entre enteros: en SQLite y PostgreSQL, `7 / 2` da 3. Para obtener 3.5, multiplica por un decimal antes de dividir: `100.0 * cancelados / total`.",
      },
      { type: "h2", text: "Sumar al nivel correcto" },
      {
        type: "p",
        text: "Si unes `pedidos` con `lineas_pedido` y sumas `pedidos.total`, cada pedido se suma una vez **por cada línea**. Un pedido de 3 productos cuenta triple. Suma al nivel de detalle de la tabla: el total de pedidos, sin unir las líneas; o el subtotal de líneas, sumando `cantidad * precio_unitario`.",
      },
      {
        type: "try",
        prompt: "Escribe una consulta que muestre, por `pais` de cliente, cuántos clientes únicos compraron y cuánto gastaron en total. Tablas: `clientes (id, pais)` y `pedidos (cliente_id, total)`.",
        answer: "`SELECT c.pais, COUNT(DISTINCT c.id) AS clientes, SUM(p.total) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id GROUP BY c.pais;` El `DISTINCT` evita contar dos veces al cliente que compró varias veces.",
      },
      {
        type: "check",
        question: "Un reporte dice que el cliente 7 gastó 900, pero sus dos pedidos suman 300. La consulta une `pedidos` con `lineas_pedido` y hace `SUM(p.total)`. ¿Qué pasó?",
        options: [
          "Los pedidos tienen el total mal guardado y hay que recalcularlo desde las líneas.",
          "Cada pedido se repitió una vez por línea y su total se sumó varias veces.",
          "`SUM` cuenta los `NULL` como valores.",
        ],
        answer: 1,
        explanation: "El join repite cada pedido por cada una de sus líneas. Si en total hay 3 líneas, la suma se infla. La solución es no unir las líneas para sumar totales de pedidos, o sumar subtotales de las líneas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya resumes por grupos. Pero a veces quieres filtrar **los grupos**, como los meses con más de 100 pedidos, o calcular varias métricas a la vez. Eso es `HAVING` y la agregación condicional.",
      },
    ],
    keyTakeaways: [
      "GROUP BY reparte las filas en grupos y las agregaciones calculan un valor por grupo.",
      "Toda columna del SELECT que no esté agregada tiene que estar en el GROUP BY.",
      "COUNT(columna), SUM y AVG ignoran los NULL; SUM sin filas da NULL, no cero.",
      "Sumar después de un join uno a muchos infla los totales: suma al nivel de detalle correcto.",
    ],
  },
  {
    slug: "sql-having-y-agregacion-condicional",
    title: "HAVING y agregación condicional",
    summary: "Filtra grupos con HAVING, usa CASE para calcular varias métricas en una sola pasada y arma reportes tipo tabla dinámica.",
    skillId: "sql",
    level: "intermedio",
    minutes: 8,
    module: "Combinar y resumir",
    objective: "filtrar grupos con `HAVING` y armar un reporte con varias métricas en una sola consulta usando `CASE`.",
    blocks: [
      {
        type: "p",
        text: "El gerente quiere, por cada canal de venta (web y app), cuántos pedidos hubo, cuántos se pagaron, cuántos se cancelaron y el porcentaje de cancelación. Y solo de los canales con al menos 50 pedidos. Podrías escribir cuatro consultas y juntar los números a mano. O puedes escribir una sola.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Vuelve a las pilas de tickets. `WHERE` decide qué tickets entran a la caja antes de separarlos. `HAVING` mira las pilas ya armadas y descarta las que no te interesan, como «solo las pilas con más de 50 tickets».",
      },
      { type: "h2", text: "WHERE filtra filas, HAVING filtra grupos" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT cliente_id,
       COUNT(*)   AS pedidos,
       SUM(total) AS gastado
FROM pedidos
WHERE creado_en >= '2026-01-01'   -- filtra filas, antes de agrupar
GROUP BY cliente_id
HAVING COUNT(*) >= 5              -- filtra grupos, después
   AND SUM(total) > 1000;`,
      },
      {
        type: "p",
        text: "El `WHERE` no puede usar `COUNT` ni `SUM`, porque cuando se evalúa todavía no hay grupos. El `HAVING` llega después del `GROUP BY` y sí puede. Si una condición no depende de una agregación, como la fecha, ponla en el `WHERE`: la base descarta filas antes y trabaja menos.",
      },
      {
        type: "diagram",
        caption: "WHERE actúa antes de armar los grupos; HAVING, después de calcular las agregaciones.",
        layout: "flow",
        nodes: [
          { label: "FROM", sub: "todas las filas" },
          { label: "WHERE", sub: "filtra filas" },
          { label: "GROUP BY", sub: "arma los grupos" },
          { label: "HAVING", sub: "filtra grupos", highlight: true },
          { label: "SELECT", sub: "muestra una fila por grupo" },
        ],
      },
      {
        type: "check",
        question: "Quieres los productos que se vendieron más de 100 unidades **en 2026**. ¿Dónde va cada condición?",
        options: [
          "Las dos en el `WHERE`, porque ahí van todos los filtros de la consulta.",
          "La fecha en el `WHERE` y `SUM(cantidad) > 100` en el `HAVING`.",
          "Las dos en el `HAVING`, porque se aplican después de agrupar.",
        ],
        answer: 1,
        explanation: "La fecha es una condición sobre filas: va en el `WHERE`. La suma de unidades solo existe por grupo: va en el `HAVING`. Poner la fecha en el `HAVING` funciona en algunos motores, pero obliga a agrupar filas que después se descartan.",
      },
      { type: "h2", text: "CASE: un «si» dentro de la consulta" },
      {
        type: "term",
        term: "CASE",
        definition: "una expresión que elige un valor según condiciones, como un «si pasa esto, vale tal cosa; si no, tal otra». Se escribe `CASE WHEN condición THEN valor ELSE otro END`.",
      },
      {
        type: "p",
        text: "El truco más útil para reportes es meter un `CASE` dentro de un `SUM`. Para cada fila, el `CASE` vale 1 si cumple la condición y 0 si no; la suma cuenta cuántas la cumplen. Así calculas muchas métricas en una sola pasada sobre los datos.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT canal,
       COUNT(*) AS pedidos,
       SUM(CASE WHEN estado = 'pagado'    THEN 1 ELSE 0 END) AS pagados,
       SUM(CASE WHEN estado = 'cancelado' THEN 1 ELSE 0 END) AS cancelados,
       ROUND(100.0 * SUM(CASE WHEN estado = 'cancelado' THEN 1 ELSE 0 END)
             / COUNT(*), 1) AS pct_cancelados
FROM pedidos
GROUP BY canal
HAVING COUNT(*) >= 50;`,
      },
      {
        type: "term",
        term: "Agregación condicional",
        definition: "usar una condición dentro de una función de agregación para contar o sumar solo algunas filas de cada grupo.",
      },
      {
        type: "p",
        text: "Con la misma idea armas una **tabla dinámica**: una columna por canal o por estado. `SUM(CASE WHEN canal = 'web' THEN total ELSE 0 END) AS ventas_web` suma el total solo de los pedidos web. El `ELSE 0` importa: sin él, el `CASE` daría `NULL` y una columna sin ventas mostraría vacío en lugar de 0.",
      },
      {
        type: "try",
        prompt: "Escribe una consulta que muestre, por mes, las ventas pagadas de la web y de la app en dos columnas distintas. Tabla: `pedidos (creado_en, canal, estado, total)`.",
        answer: "`SELECT strftime('%Y-%m', creado_en) AS mes, SUM(CASE WHEN canal = 'web' THEN total ELSE 0 END) AS ventas_web, SUM(CASE WHEN canal = 'app' THEN total ELSE 0 END) AS ventas_app FROM pedidos WHERE estado = 'pagado' GROUP BY mes ORDER BY mes;` El filtro de estado va en el `WHERE` porque aplica a todas las columnas.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "PostgreSQL y SQLite aceptan una forma más legible: `COUNT(*) FILTER (WHERE estado = 'pagado')`. Hace lo mismo que el `CASE`. Para reportes con subtotales y total general existen `GROUPING SETS` y `ROLLUP` en PostgreSQL, SQL Server y MySQL.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Antes de entregar un reporte, compruébalo con un caso conocido: elige un mes, cuenta sus pedidos a mano con un `SELECT` simple y compara con la fila del reporte. Un `CASE` con una condición mal escrita no da error, da números falsos.",
      },
      {
        type: "check",
        question: "En el reporte, el canal `app` muestra `ventas_web` vacío en lugar de 0. La columna es `SUM(CASE WHEN canal = 'web' THEN total END)`. ¿Qué falta?",
        options: [
          "Un `GROUP BY` por `total`, para que cada monto quede en su propia fila del reporte.",
          "Un `ELSE 0`, para que las filas que no cumplen sumen cero en lugar de `NULL`.",
          "Cambiar `SUM` por `COUNT`, que nunca devuelve vacío.",
        ],
        answer: 1,
        explanation: "Sin `ELSE`, un `CASE` que no se cumple vale `NULL`. Si ninguna fila del grupo es web, `SUM` de puros `NULL` da `NULL`. Con `ELSE 0` la suma da 0.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya respondes preguntas de una sola pasada. Hay otras que necesitan varios pasos, como «productos más caros que el promedio de su categoría». Para eso vas a usar subconsultas y CTEs.",
      },
    ],
    keyTakeaways: [
      "WHERE filtra filas antes de agrupar; HAVING filtra grupos usando agregaciones.",
      "Si una condición no usa agregaciones, ponla en el WHERE: la base trabaja menos.",
      "SUM(CASE WHEN ... THEN 1 ELSE 0 END) cuenta filas que cumplen una condición dentro de cada grupo.",
      "Con agregación condicional armas varias métricas o una tabla dinámica en una sola consulta.",
    ],
    practice: ["sql-reporte-mensual-por-canal"],
  },

  // ───────────────────────────── Preguntas más difíciles ─────────────────────────────
  {
    slug: "sql-subconsultas-y-ctes",
    title: "Subconsultas y CTEs: consultas por pasos",
    summary: "Resuelve preguntas de varios pasos con subconsultas escalares, de tabla y correlacionadas, y ordénalas en pasos con nombre usando WITH.",
    skillId: "sql",
    level: "intermedio",
    minutes: 8,
    module: "Preguntas más difíciles",
    objective: "resolver una pregunta de varios pasos con subconsultas y CTEs con nombre.",
    blocks: [
      {
        type: "p",
        text: "Compras pregunta: «¿qué productos cuestan más que el promedio de su categoría?». Son dos pasos: primero calcular el promedio de cada categoría y después comparar cada producto con el suyo. Una consulta simple no alcanza. Necesitas usar el resultado de una consulta dentro de otra.",
      },
      {
        type: "term",
        term: "Subconsulta",
        definition: "una consulta escrita entre paréntesis dentro de otra. Su resultado se usa como un valor, una lista o una tabla temporal.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta que dice «agrega la salsa (ver página 12)». Para seguir el paso, primero tienes que preparar la salsa con otra receta. Una subconsulta es esa receta dentro de la receta. Una CTE es preparar la salsa antes, en un bol con etiqueta, y usarla por su nombre.",
      },
      { type: "h2", text: "Tres formas de subconsulta" },
      {
        type: "code",
        lang: "sql",
        code: `-- 1. Un solo valor: productos más caros que el promedio general
SELECT nombre, precio
FROM productos
WHERE precio > (SELECT AVG(precio) FROM productos);

-- 2. Una tabla en el FROM: promedio de pedidos por cliente
SELECT AVG(cantidad) AS promedio_por_cliente
FROM (SELECT cliente_id, COUNT(*) AS cantidad
      FROM pedidos GROUP BY cliente_id) AS t;`,
      },
      {
        type: "p",
        text: "La primera es una subconsulta **escalar**: devuelve un único valor y va donde iría un número. La segunda va en el `FROM` y funciona como una tabla temporal: necesita un alias, aquí `t`. La tercera forma, con `IN` o `EXISTS`, comprueba si algo está en una lista; la vas a ver en la próxima lección.",
      },
      {
        type: "check",
        question: "Ejecutas `WHERE precio > (SELECT precio FROM productos WHERE categoria = 'libros')` y da error. ¿Por qué?",
        options: [
          "Porque no se pueden comparar precios con una subconsulta: hay que usar un `JOIN`.",
          "Porque la subconsulta devuelve muchos precios, y `>` necesita un solo valor.",
          "Porque falta un alias para la subconsulta.",
        ],
        answer: 1,
        explanation: "Una subconsulta escalar tiene que devolver una sola fila y una sola columna. Si hay muchos libros, devuelve muchos precios. Necesitas reducirlos a uno, por ejemplo con `MAX(precio)` o `AVG(precio)`.",
      },
      { type: "h2", text: "Subconsultas que miran afuera" },
      {
        type: "term",
        term: "Subconsulta correlacionada",
        definition: "una subconsulta que usa columnas de la consulta de afuera. Conceptualmente se calcula una vez por cada fila exterior.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Productos más caros que el promedio de SU categoría
SELECT p.nombre, p.categoria, p.precio
FROM productos AS p
WHERE p.precio > (
  SELECT AVG(p2.precio)
  FROM productos AS p2
  WHERE p2.categoria = p.categoria
);`,
      },
      {
        type: "p",
        text: "Fíjate en `p2.categoria = p.categoria`: la subconsulta usa la categoría del producto que se está evaluando afuera. Para cada producto, calcula el promedio de su propia categoría. Los motores modernos suelen optimizar esto bien, pero si una correlacionada resulta lenta, la reescritura con una CTE suele ayudar.",
      },
      { type: "h2", text: "CTEs: pasos con nombre" },
      {
        type: "term",
        term: "CTE",
        definition: "una consulta con nombre que defines al principio con `WITH nombre AS (...)` y después usas como si fuera una tabla. Viene del inglés «common table expression».",
      },
      {
        type: "code",
        lang: "sql",
        code: `WITH promedio_categoria AS (
  SELECT categoria, AVG(precio) AS precio_medio
  FROM productos
  GROUP BY categoria
)
SELECT p.nombre, p.categoria, p.precio, pc.precio_medio
FROM productos AS p
JOIN promedio_categoria AS pc ON pc.categoria = p.categoria
WHERE p.precio > pc.precio_medio;`,
      },
      {
        type: "p",
        text: "La misma pregunta, en dos pasos que se leen de arriba abajo: primero el promedio por categoría, con nombre propio; después la consulta principal que lo usa. Puedes encadenar varias CTEs separadas por comas, y cada una puede usar las anteriores. Una consulta de cien líneas se vuelve una lista de pasos que cualquiera puede revisar.",
      },
      {
        type: "try",
        prompt: "Escribe con una CTE: «clientes que gastaron más que el gasto promedio por cliente». Primero calcula el gasto de cada cliente; después compáralo con el promedio de esos gastos.",
        answer: "`WITH gasto AS (SELECT cliente_id, SUM(total) AS total FROM pedidos GROUP BY cliente_id) SELECT cliente_id, total FROM gasto WHERE total > (SELECT AVG(total) FROM gasto);` La CTE se usa dos veces: como tabla principal y dentro de la subconsulta escalar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una CTE no es una tabla guardada: existe solo durante esa consulta. Si la necesitas en otra consulta, tienes que volver a escribirla o guardarla como vista, que verás en la parte de producción.",
      },
      {
        type: "check",
        question: "Tu compañero escribió una consulta de 80 líneas con cuatro subconsultas anidadas y nadie la entiende. ¿Qué cambio ayuda más a revisarla?",
        options: [
          "Pasar cada subconsulta a una CTE con un nombre que diga qué calcula.",
          "Escribirla toda en una sola línea para que ocupe menos y se vea completa en la pantalla.",
          "Reemplazar las subconsultas por `SELECT *`.",
        ],
        answer: 0,
        explanation: "Las CTEs convierten la consulta en pasos con nombre que se leen en orden. Cada paso se puede probar por separado ejecutando solo esa parte. El resultado es el mismo, pero la lógica queda a la vista.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay un tipo de subconsulta especial que no devuelve datos, solo responde sí o no: «¿este cliente tiene algún pedido?». Con `EXISTS` vas a encontrar filas con o sin datos relacionados, sin duplicados y sin la trampa de `NULL`.",
      },
    ],
    keyTakeaways: [
      "Una subconsulta escalar devuelve un solo valor; una en el FROM funciona como tabla temporal con alias.",
      "Una subconsulta correlacionada usa columnas de la consulta de afuera y se calcula por cada fila.",
      "Las CTEs (WITH) dividen una consulta en pasos con nombre que se leen y prueban por separado.",
      "Una CTE vive solo durante su consulta; para reutilizarla en otras, guárdala como vista.",
    ],
  },
  {
    slug: "sql-exists-y-anti-joins",
    title: "EXISTS y NOT EXISTS: ¿hay o no hay?",
    summary: "Encuentra filas con o sin datos relacionados usando EXISTS y NOT EXISTS, evita la trampa de NOT IN con NULL y la multiplicación de filas.",
    skillId: "sql",
    level: "intermedio",
    minutes: 8,
    module: "Preguntas más difíciles",
    objective: "encontrar filas con o sin datos relacionados usando `EXISTS`, evitar la trampa de `NOT IN` y la multiplicación de filas.",
    blocks: [
      {
        type: "p",
        text: "Marketing quiere reactivar a los clientes que **no compraron nada desde junio**. Escribes `WHERE id NOT IN (SELECT cliente_id FROM pedidos WHERE ...)` y el resultado sale vacío. Revisas: hay clientes que claramente no compraron. El culpable es un pedido viejo cargado sin cliente, con `cliente_id` en `NULL`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de entrada de una fiesta. El guardia no necesita la lista completa de lo que hiciste: solo pregunta «¿estás en la lista?» y en cuanto te encuentra, deja de buscar. `EXISTS` es ese guardia: responde sí o no y se detiene en la primera coincidencia.",
      },
      {
        type: "term",
        term: "EXISTS",
        definition: "una condición que es verdadera si la subconsulta devuelve al menos una fila. No le importa qué columnas devuelve, solo si hay algo.",
      },
      { type: "h2", text: "¿Tiene al menos uno?" },
      {
        type: "code",
        lang: "sql",
        code: `-- Clientes con al menos un pedido enviado
SELECT c.nombre
FROM clientes AS c
WHERE EXISTS (
  SELECT 1
  FROM pedidos AS p
  WHERE p.cliente_id = c.id
    AND p.estado = 'enviado'
);`,
      },
      {
        type: "p",
        text: "La subconsulta está correlacionada: para cada cliente busca sus pedidos enviados. El `SELECT 1` es una convención: como `EXISTS` solo mira si hay filas, da igual qué columna pidas. A esto se le llama **semi join**: filtras una tabla según otra sin traer sus columnas.",
      },
      {
        type: "check",
        question: "¿Por qué no usar simplemente `clientes JOIN pedidos` con el filtro de enviado para esa lista?",
        options: [
          "Porque `JOIN` no puede filtrar por estado; ese filtro solo funciona dentro de `EXISTS`.",
          "Porque un cliente con 5 pedidos enviados aparecería 5 veces; `EXISTS` lo muestra una sola vez.",
          "Porque `JOIN` es siempre más lento que `EXISTS`, sin importar el tamaño de las tablas.",
        ],
        answer: 1,
        explanation: "El `JOIN` arma una fila por cada pareja, así que repite al cliente por cada pedido. Podrías arreglarlo con `DISTINCT`, pero eso suele esconder el problema. `EXISTS` responde exactamente la pregunta: ¿hay alguno?",
      },
      { type: "h2", text: "¿No tiene ninguno? NOT EXISTS" },
      {
        type: "term",
        term: "Anti join",
        definition: "una consulta que se queda con las filas de una tabla que no tienen ninguna fila relacionada en otra. Se escribe con `NOT EXISTS` o con `LEFT JOIN ... IS NULL`.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Clientes sin pedidos desde el 1 de junio (incluye a quienes nunca compraron)
SELECT c.nombre
FROM clientes AS c
WHERE NOT EXISTS (
  SELECT 1
  FROM pedidos AS p
  WHERE p.cliente_id = c.id
    AND p.creado_en >= '2026-06-01'
);`,
      },
      {
        type: "p",
        text: "¿Por qué fallaba el `NOT IN`? Viste en la lección de `NULL` que `x NOT IN (1, 2, NULL)` nunca es verdadero: comparar con ese `NULL` da desconocido. Si la subconsulta devuelve un solo `cliente_id` nulo, el `NOT IN` descarta a todos. `NOT EXISTS` no tiene ese problema: solo pregunta si hay filas.",
      },
      {
        type: "compare",
        caption: "Dos formas de preguntar «clientes sin pedidos recientes»",
        columns: ["NOT IN (subconsulta)", "NOT EXISTS (subconsulta)"],
        rows: [
          { label: "Si la subconsulta trae un NULL", values: ["Devuelve cero filas sin avisar", "Funciona igual"] },
          { label: "Qué compara", values: ["Un valor contra una lista", "Si hay o no filas relacionadas"] },
          { label: "Cuándo usarlo", values: ["Listas fijas sin NULL, como ('AR', 'CL')", "Siempre que la lista salga de otra tabla"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe una consulta que liste los productos que no se vendieron en noviembre de 2026. Tablas: `productos (id, nombre)`, `lineas_pedido (pedido_id, producto_id)` y `pedidos (id, creado_en)`.",
        answer: "`SELECT pr.nombre FROM productos pr WHERE NOT EXISTS (SELECT 1 FROM lineas_pedido l JOIN pedidos p ON p.id = l.pedido_id WHERE l.producto_id = pr.id AND p.creado_en >= '2026-11-01' AND p.creado_en < '2026-12-01');` El rango con `<` del mes siguiente incluye todo noviembre, también con horas.",
      },
      { type: "h2", text: "Cuando las filas se multiplican" },
      {
        type: "p",
        text: "Otro error clásico aparece al unir dos relaciones uno a muchos a la vez. Si unes clientes con pedidos **y** con tickets de soporte, cada pedido se combina con cada ticket del mismo cliente. Un cliente con 10 pedidos y 5 tickets produce 50 filas, y la suma de sus pedidos sale multiplicada por cinco.",
      },
      {
        type: "code",
        lang: "sql",
        code: `WITH ped AS (SELECT cliente_id, SUM(total) AS gastado
             FROM pedidos GROUP BY cliente_id),
     tic AS (SELECT cliente_id, COUNT(*) AS tickets
             FROM tickets GROUP BY cliente_id)
SELECT c.nombre,
       COALESCE(ped.gastado, 0) AS gastado,
       COALESCE(tic.tickets, 0) AS tickets
FROM clientes AS c
LEFT JOIN ped ON ped.cliente_id = c.id
LEFT JOIN tic ON tic.cliente_id = c.id;`,
        caption: "Resumir cada relación por separado y unir resultados de una fila por cliente.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuando dudes de un join, ejecútalo primero sin agregaciones y cuenta las filas. Si hay más de las que esperas, una relación uno a muchos está multiplicando. Arreglarlo con `DISTINCT` casi siempre esconde el error en lugar de corregirlo.",
      },
      {
        type: "check",
        question: "Quieres los clientes que **no** usaron nunca el cupón `'BIENVENIDA'`. La columna `pedidos.cupon` tiene muchos `NULL`. ¿Qué consulta es segura?",
        options: [
          "`WHERE c.id NOT IN (SELECT cliente_id FROM pedidos WHERE cupon = 'BIENVENIDA')`, porque el filtro ya excluye los cupones nulos.",
          "`WHERE NOT EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id AND p.cupon = 'BIENVENIDA')`",
          "Las dos son igual de seguras en cualquier caso.",
        ],
        answer: 1,
        explanation: "El filtro del cupón no impide que `cliente_id` sea `NULL` en algún pedido cargado sin cliente. Si eso pasa, el `NOT IN` devuelve cero filas. `NOT EXISTS` funciona aunque haya nulos en cualquier columna.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las CTEs tienen un superpoder: pueden llamarse a sí mismas. Con eso vas a recorrer estructuras en forma de árbol, como un organigrama o categorías dentro de categorías.",
      },
    ],
    keyTakeaways: [
      "EXISTS responde si hay al menos una fila relacionada, sin duplicar filas como un JOIN.",
      "NOT EXISTS encuentra filas sin datos relacionados y funciona aunque haya NULL.",
      "NOT IN con una subconsulta que devuelve un NULL no devuelve nada: evítalo con listas que salen de tablas.",
      "Unir dos relaciones uno a muchos multiplica filas: resume cada una por separado antes de unir.",
    ],
    practice: ["sql-clientes-sin-pedidos-recientes"],
  },
  {
    slug: "sql-cte-recursivas-y-jerarquias",
    title: "CTEs recursivas: recorrer jerarquías",
    summary: "Recorre organigramas, categorías anidadas y otras jerarquías con WITH RECURSIVE, calcula niveles y protege la consulta contra bucles.",
    skillId: "sql",
    level: "intermedio",
    minutes: 9,
    module: "Preguntas más difíciles",
    objective: "recorrer un organigrama o un árbol de categorías con `WITH RECURSIVE` sin caer en bucles infinitos.",
    blocks: [
      {
        type: "p",
        text: "Recursos humanos necesita el equipo completo de una gerente: sus empleados directos, los empleados de ellos, y así hasta el final. La tabla `empleados` guarda en cada fila el `jefe_id`. Con un self join llegas a un nivel; con dos, a dos niveles. Pero no sabes cuántos niveles hay, y no puedes escribir joins infinitos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cadena de mensajes: avisas a tus contactos directos, cada uno avisa a los suyos, y así. Empiezas con un grupo inicial y repites el mismo paso con los recién avisados, hasta que nadie nuevo recibe el mensaje. Una CTE recursiva funciona exactamente así.",
      },
      {
        type: "term",
        term: "CTE recursiva",
        definition: "una CTE que se usa a sí misma para producir más filas. Se declara con `WITH RECURSIVE` y repite un paso hasta que no aparecen filas nuevas.",
      },
      { type: "h2", text: "Caso base y paso recursivo" },
      {
        type: "code",
        lang: "sql",
        code: `WITH RECURSIVE equipo (id, nombre, nivel) AS (
  SELECT id, nombre, 1                 -- caso base: directos de la persona 1
  FROM empleados
  WHERE jefe_id = 1
  UNION ALL
  SELECT e.id, e.nombre, eq.nivel + 1  -- paso: los empleados de los ya encontrados
  FROM empleados AS e
  JOIN equipo AS eq ON e.jefe_id = eq.id
)
SELECT nombre, nivel
FROM equipo
ORDER BY nivel, nombre;`,
      },
      {
        type: "p",
        text: "La CTE tiene dos partes unidas por `UNION ALL`. El **caso base** son las filas de partida: los empleados cuyo jefe es la persona 1, con nivel 1. El **paso recursivo** une `empleados` con la propia CTE `equipo`: busca a quienes tienen como jefe a alguien ya encontrado y le suma 1 al nivel.",
      },
      {
        type: "term",
        term: "UNION ALL",
        definition: "une las filas de dos consultas una debajo de la otra, sin quitar repetidas. `UNION` a secas sí quita las repetidas, y por eso es más lento.",
      },
      {
        type: "diagram",
        caption: "Cada vuelta usa solo las filas encontradas en la vuelta anterior. Cuando una vuelta no encuentra a nadie, la recursión termina.",
        layout: "flow",
        nodes: [
          { label: "Caso base", sub: "directos: Bea, Ciro (nivel 1)" },
          { label: "Vuelta 1", sub: "de Bea y Ciro: Dora, Eloy, Gala (2)" },
          { label: "Vuelta 2", sub: "de Dora, Eloy y Gala: Fede (3)" },
          { label: "Vuelta 3", sub: "nadie nuevo: termina", highlight: true },
        ],
      },
      {
        type: "check",
        question: "En la consulta de arriba, quieres incluir también a la persona 1 en el resultado, con nivel 0. ¿Qué cambias?",
        options: [
          "El caso base: `SELECT id, nombre, 0 FROM empleados WHERE id = 1`.",
          "El paso recursivo: cambiar `eq.nivel + 1` por `eq.nivel + 0`.",
          "El `UNION ALL` por `UNION`, para que la persona 1 no se descarte.",
        ],
        answer: 0,
        explanation: "El caso base decide desde dónde empieza el recorrido. Si empiezas por la persona 1 con nivel 0, el paso recursivo encuentra a sus directos con nivel 1, y así sigue. El paso recursivo no cambia.",
      },
      { type: "h2", text: "El peligro: los ciclos" },
      {
        type: "p",
        text: "Si por un error de datos A es jefe de B y B es jefe de A, el paso recursivo encuentra siempre a alguien «nuevo» y la consulta no termina nunca. En producción eso puede dejar una conexión ocupada hasta que alguien la corte.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Protege toda recursión sobre datos que no controlas. La forma más simple es un límite de profundidad en el paso recursivo: `WHERE eq.nivel < 20`. También puedes usar `UNION` en lugar de `UNION ALL` para descartar filas repetidas, o guardar la ruta recorrida y no volver a pasar por el mismo nodo.",
      },
      {
        type: "try",
        prompt: "La tabla `categorias (id, nombre, padre_id)` guarda categorías anidadas: Electrónica → Celulares → Accesorios. Escribe una CTE recursiva que liste la categoría 5 y todas sus subcategorías, con un límite de 10 niveles.",
        answer: "`WITH RECURSIVE arbol (id, nombre, nivel) AS (SELECT id, nombre, 0 FROM categorias WHERE id = 5 UNION ALL SELECT c.id, c.nombre, a.nivel + 1 FROM categorias c JOIN arbol a ON c.padre_id = a.id WHERE a.nivel < 10) SELECT * FROM arbol;` El `WHERE a.nivel < 10` corta la recursión aunque haya un ciclo.",
      },
      { type: "h2", text: "Otro uso: generar series" },
      {
        type: "p",
        text: "Las CTEs recursivas también fabrican filas que no existen en ninguna tabla, como todos los días de un mes. Sirve para que un reporte diario muestre 0 los días sin ventas, en lugar de saltearlos.",
      },
      {
        type: "code",
        lang: "sql",
        code: `WITH RECURSIVE dias (d) AS (
  SELECT DATE('2026-11-01')
  UNION ALL
  SELECT DATE(d, '+1 day') FROM dias WHERE d < '2026-11-30'
)
SELECT dias.d, COUNT(p.id) AS pedidos
FROM dias
LEFT JOIN pedidos AS p ON DATE(p.creado_en) = dias.d
GROUP BY dias.d;`,
        caption: "Funciones de fecha de SQLite. PostgreSQL tiene generate_series para esto.",
      },
      {
        type: "check",
        question: "Un árbol de categorías se consulta miles de veces por minuto para armar el menú de la tienda, y la recursión empieza a pesar. ¿Qué opción tiene sentido evaluar?",
        options: [
          "Quitar el límite de profundidad de la recursión para que termine antes y lea menos filas en cada consulta.",
          "Guardar los pares ancestro-descendiente en una tabla aparte (closure table) o cachear el resultado.",
          "Cambiar `UNION ALL` por `CROSS JOIN`, que combina todo de una vez sin recursión.",
        ],
        answer: 1,
        explanation: "La lista con `padre_id` es simple y alcanza en la mayoría de los casos. Cuando las lecturas de subárboles son muy frecuentes, una closure table convierte la consulta en un join simple, a cambio de escrituras más complejas. Cachear también es válido si el árbol cambia poco.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con `GROUP BY` resumes, pero pierdes el detalle de cada fila. ¿Y si quieres los dos a la vez, como cada venta junto al total de su vendedor, o el top 3 por región? Para eso existen las funciones de ventana.",
      },
    ],
    keyTakeaways: [
      "WITH RECURSIVE une un caso base y un paso recursivo con UNION ALL, y repite hasta que no hay filas nuevas.",
      "El paso recursivo une la tabla con la propia CTE y suele llevar un contador de nivel.",
      "Protege la recursión contra ciclos con un límite de profundidad o descartando nodos repetidos.",
      "También sirve para generar series, como los días de un mes para rellenar huecos en un reporte.",
    ],
    practice: ["sql-organigrama-recursivo"],
  },
  {
    slug: "sql-funciones-de-ventana-rankings",
    title: "Funciones de ventana: rankings por grupo",
    summary: "Calcula totales y rankings por grupo sin perder el detalle de cada fila con OVER y PARTITION BY, y elige entre ROW_NUMBER, RANK y DENSE_RANK.",
    skillId: "sql",
    level: "intermedio",
    minutes: 9,
    module: "Preguntas más difíciles",
    objective: "calcular rankings y totales por grupo sin perder el detalle de cada fila, y elegir entre `ROW_NUMBER`, `RANK` y `DENSE_RANK`.",
    blocks: [
      {
        type: "p",
        text: "Ventas quiere los **3 productos más vendidos de cada categoría**. Con `GROUP BY` calculas las unidades por producto, pero `LIMIT 3` te da los tres primeros de toda la tabla, no de cada categoría. Necesitas numerar los productos dentro de su categoría y quedarte con los números 1, 2 y 3.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la tabla de posiciones de un campeonato con varios grupos. Cada equipo sigue teniendo su fila, con sus partidos y goles, pero además tiene su posición **dentro de su grupo**. Una función de ventana agrega esa columna sin juntar a los equipos en una sola fila.",
      },
      {
        type: "term",
        term: "Función de ventana",
        definition: "un cálculo que mira un conjunto de filas relacionadas con la fila actual (su «ventana») y devuelve un valor para cada fila, sin juntarlas como hace `GROUP BY`.",
      },
      { type: "h2", text: "OVER y PARTITION BY" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT cliente_id,
       id AS pedido_id,
       total,
       SUM(total) OVER (PARTITION BY cliente_id) AS total_cliente,
       ROUND(100.0 * total
             / SUM(total) OVER (PARTITION BY cliente_id), 1) AS pct
FROM pedidos;`,
      },
      {
        type: "p",
        text: "Lo que convierte a `SUM` en función de ventana es `OVER (...)`. Dentro, `PARTITION BY cliente_id` arma una ventana por cliente. Cada pedido conserva su fila y además recibe el total de su cliente, con lo que puedes calcular qué porcentaje representa.",
      },
      {
        type: "term",
        term: "PARTITION BY",
        definition: "la parte de `OVER` que divide las filas en grupos independientes. Es parecido a `GROUP BY`, pero sin colapsar las filas.",
      },
      {
        type: "check",
        question: "La tabla `pedidos` tiene 1.000 filas de 50 clientes. ¿Cuántas filas devuelve la consulta de arriba?",
        options: ["50, una por cliente", "1.000, una por pedido", "1.050, pedidos más totales"],
        answer: 1,
        explanation: "Las funciones de ventana no colapsan filas: cada uno de los 1.000 pedidos aparece con su total de cliente al lado. Con `GROUP BY cliente_id` sí obtendrías 50 filas, pero sin el detalle de cada pedido.",
      },
      { type: "h2", text: "Numerar dentro de cada grupo" },
      {
        type: "p",
        text: "Para rankings, agregas `ORDER BY` dentro del `OVER`: dice en qué orden numerar dentro de cada partición. Hay tres funciones, y la diferencia está en cómo tratan los empates.",
      },
      {
        type: "compare",
        caption: "Tres vendedores con 500, 400 y 400 de ventas, y uno con 300",
        columns: ["ROW_NUMBER", "RANK", "DENSE_RANK"],
        rows: [
          { label: "Ventas 500", values: ["1", "1", "1"] },
          { label: "Ventas 400", values: ["2", "2", "2"] },
          { label: "Ventas 400", values: ["3 (al azar entre los dos)", "2", "2"] },
          { label: "Ventas 300", values: ["4", "4 (salta el 3)", "3 (sin huecos)"] },
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `WITH ventas AS (
  SELECT p.categoria, p.nombre, SUM(l.cantidad) AS unidades
  FROM lineas_pedido AS l
  JOIN productos AS p ON p.id = l.producto_id
  GROUP BY p.categoria, p.nombre
), ranking AS (
  SELECT categoria, nombre, unidades,
         DENSE_RANK() OVER (PARTITION BY categoria ORDER BY unidades DESC) AS pos
  FROM ventas
)
SELECT * FROM ranking WHERE pos <= 3 ORDER BY categoria, pos;`,
      },
      {
        type: "p",
        text: "Primero se agrega en la CTE `ventas` (unidades por producto) y después se rankea en `ranking`. Por último, la consulta de afuera filtra los tres primeros puestos. Con `DENSE_RANK`, si dos productos empatan en el segundo puesto, aparecen los dos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No puedes filtrar por una función de ventana en el `WHERE` de la misma consulta: las ventanas se calculan junto al `SELECT`, después del `WHERE`. Calcúlala en una CTE o subconsulta y filtra afuera, como en el ejemplo.",
      },
      {
        type: "try",
        prompt: "Escribe una consulta que devuelva el pedido más reciente de cada cliente, uno solo por cliente aunque haya dos con la misma fecha. Tabla: `pedidos (id, cliente_id, creado_en, total)`.",
        answer: "`WITH r AS (SELECT id, cliente_id, creado_en, total, ROW_NUMBER() OVER (PARTITION BY cliente_id ORDER BY creado_en DESC, id DESC) AS n FROM pedidos) SELECT * FROM r WHERE n = 1;` `ROW_NUMBER` garantiza uno por cliente, y el `id DESC` desempata de forma estable.",
      },
      {
        type: "check",
        question: "Un concurso premia a los 2 mejores puntajes de cada escuela. Si hay empate, todos los empatados reciben premio, y después del empate sigue el siguiente puntaje distinto. ¿Qué función usas?",
        options: ["`ROW_NUMBER()`", "`RANK()`", "`DENSE_RANK()`"],
        answer: 2,
        explanation: "`DENSE_RANK` da el mismo puesto a los empatados y no deja huecos: con dos primeros empatados, el siguiente puntaje es el puesto 2. `RANK` saltaría al 3 y `ROW_NUMBER` cortaría a uno de los empatados al azar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las ventanas también sirven para mirar a la fila vecina: comparar las ventas de este mes con el anterior, o llevar un total acumulado día a día. Eso viene en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Una función de ventana calcula sobre filas relacionadas sin colapsarlas: cada fila conserva su detalle.",
      "OVER define la ventana; PARTITION BY la divide en grupos y ORDER BY ordena dentro de cada uno.",
      "ROW_NUMBER no repite números, RANK repite y deja huecos, DENSE_RANK repite sin huecos.",
      "Para filtrar por un ranking, calcúlalo en una CTE y filtra en la consulta de afuera.",
    ],
    practice: ["sql-top-vendedores-por-region"],
  },
  {
    slug: "sql-lag-lead-y-acumulados",
    title: "Comparar filas: LAG, LEAD y acumulados",
    summary: "Compara cada fila con la anterior o la siguiente con LAG y LEAD, y calcula totales acumulados y medias móviles con marcos de ventana.",
    skillId: "sql",
    level: "intermedio",
    minutes: 8,
    module: "Preguntas más difíciles",
    objective: "comparar cada fila con la anterior y calcular acumulados y medias móviles con marcos de ventana.",
    blocks: [
      {
        type: "p",
        text: "El reporte mensual de ventas está listo, pero la dueña pregunta: «¿crecimos o caímos respecto del mes anterior?» y «¿cuánto llevamos vendido en el año, mes a mes?». Cada fila tiene que mirar a sus vecinas: la del mes anterior, o todas las anteriores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la libreta donde anotas tus gastos día por día. Para saber si hoy gastaste más que ayer, miras el renglón de arriba. Para saber cuánto llevas en el mes, sumas desde el primer renglón hasta el de hoy. `LAG` es mirar el renglón de arriba y el acumulado es esa suma que crece.",
      },
      { type: "h2", text: "Mirar a la fila de al lado" },
      {
        type: "term",
        term: "LAG y LEAD",
        definition: "funciones de ventana que leen un valor de una fila anterior (`LAG`) o siguiente (`LEAD`), según el orden que indiques en el `OVER`.",
      },
      {
        type: "code",
        lang: "sql",
        code: `WITH mensual AS (
  SELECT strftime('%Y-%m', creado_en) AS mes, SUM(total) AS ventas
  FROM pedidos
  WHERE estado = 'pagado'
  GROUP BY mes
)
SELECT mes,
       ventas,
       LAG(ventas) OVER (ORDER BY mes)          AS mes_anterior,
       ventas - LAG(ventas) OVER (ORDER BY mes) AS variacion
FROM mensual
ORDER BY mes;`,
      },
      {
        type: "p",
        text: "`LAG(ventas) OVER (ORDER BY mes)` toma las ventas de la fila anterior según el orden por mes. El primer mes no tiene anterior, así que recibe `NULL`. Puedes pedir un valor por defecto, como `LAG(ventas, 1, 0)`, o mirar más atrás: si no faltan meses, `LAG(ventas, 12)` compara con el mismo mes del año pasado.",
      },
      {
        type: "check",
        question: "Quieres calcular, para cada sesión de un usuario, cuántos minutos pasaron hasta su **siguiente** sesión. ¿Qué usas?",
        options: [
          "`LAG(inicio) OVER (PARTITION BY usuario_id ORDER BY inicio)`",
          "`LEAD(inicio) OVER (PARTITION BY usuario_id ORDER BY inicio)`",
          "`MAX(inicio) OVER ()`",
        ],
        answer: 1,
        explanation: "`LEAD` lee la fila siguiente; con `PARTITION BY usuario_id`, la siguiente del mismo usuario. `LAG` miraría la anterior, y `MAX` sin partición devuelve la última sesión de toda la tabla.",
      },
      { type: "h2", text: "Acumulados y medias móviles" },
      {
        type: "term",
        term: "Marco de ventana",
        definition: "qué filas alrededor de la actual entran en el cálculo, por ejemplo «desde la primera hasta la actual» o «las 6 anteriores y la actual».",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT dia,
       ventas,
       SUM(ventas) OVER (ORDER BY dia
         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado,
       ROUND(AVG(ventas) OVER (ORDER BY dia
         ROWS BETWEEN 6 PRECEDING AND CURRENT ROW), 2) AS media_7_dias
FROM ventas_diarias;`,
      },
      {
        type: "p",
        text: "`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` significa «desde la primera fila hasta esta»: un total acumulado. `6 PRECEDING AND CURRENT ROW` toma la fila actual y las seis anteriores: una media móvil de 7 días, que suaviza los picos y deja ver la tendencia.",
      },
      {
        type: "diagram",
        caption: "Para el día 10, la media móvil de 7 días usa los días 4 al 10. Al pasar al día 11, la ventana se corre un lugar.",
        layout: "flow",
        nodes: [
          { label: "Días 1–3", sub: "fuera de la ventana" },
          { label: "Días 4–9", sub: "6 PRECEDING", highlight: true },
          { label: "Día 10", sub: "CURRENT ROW", highlight: true },
          { label: "Días 11+", sub: "todavía no" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si no escribes el marco y hay `ORDER BY` en el `OVER`, el motor usa `RANGE` hasta la fila actual, que incluye **todas las filas empatadas** con ella. Con dos ventas el mismo día, el acumulado salta de golpe. Escribe `ROWS` explícito y desempata con una columna única cuando quieras ir fila por fila.",
      },
      {
        type: "try",
        prompt: "Escribe una consulta que muestre, para cada cliente, sus pedidos en orden de fecha con el gasto acumulado del cliente hasta ese pedido. Tabla: `pedidos (id, cliente_id, creado_en, total)`.",
        answer: "`SELECT cliente_id, id, creado_en, total, SUM(total) OVER (PARTITION BY cliente_id ORDER BY creado_en, id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado FROM pedidos;` El `PARTITION BY` reinicia el acumulado en cada cliente y el `id` desempata pedidos de la misma fecha.",
      },
      {
        type: "p",
        text: "Dos detalles más que te vas a cruzar. `LAST_VALUE` parece no funcionar con el marco por defecto, porque termina en la fila actual: usa `FIRST_VALUE` con el orden invertido. Y si repites la misma ventana muchas veces, puedes nombrarla una vez con `WINDOW w AS (ORDER BY mes)` y escribir `OVER w`.",
      },
      {
        type: "check",
        question: "Calculas `SUM(total) OVER (ORDER BY fecha)` y el 3 de marzo, que tuvo dos pedidos, el acumulado aparece igual en las dos filas. ¿Por qué?",
        options: [
          "Porque `SUM` ignora el segundo pedido del día y repite el total del primero.",
          "Porque el marco por defecto es `RANGE`, que suma juntas todas las filas con la misma fecha.",
          "Porque falta agregar un `GROUP BY fecha`, que es obligatorio cuando se usa `SUM` junto con `OVER`.",
        ],
        answer: 1,
        explanation: "Con `RANGE`, las filas empatadas en el `ORDER BY` son «la misma posición» y entran juntas. Con `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` y `ORDER BY fecha, id`, el acumulado avanza pedido por pedido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora solo leíste datos. Es hora de cambiarlos: insertar, actualizar y borrar filas, con los cuidados que evitan el clásico «borré toda la tabla sin querer».",
      },
    ],
    keyTakeaways: [
      "LAG lee la fila anterior y LEAD la siguiente, según el ORDER BY del OVER.",
      "Con PARTITION BY, las comparaciones y acumulados se reinician en cada grupo.",
      "ROWS BETWEEN define el marco: desde el inicio para acumulados, N filas atrás para medias móviles.",
      "El marco por defecto con ORDER BY es RANGE y suma juntos los empates: usa ROWS explícito.",
    ],
  },

  // ───────────────────────────── Cambiar datos sin romper nada ─────────────────────────────
  {
    slug: "sql-insert-update-delete",
    title: "INSERT, UPDATE y DELETE con cuidado",
    summary: "Inserta, actualiza y borra filas de forma segura: enumera columnas, comprueba el WHERE antes de ejecutar y usa RETURNING.",
    skillId: "sql",
    level: "intermedio",
    minutes: 8,
    module: "Cambiar datos sin romper nada",
    objective: "insertar, actualizar y borrar filas de forma segura, comprobando antes qué vas a tocar.",
    blocks: [
      {
        type: "p",
        text: "Un viernes a la tarde, alguien ejecuta en producción `UPDATE productos SET precio = 0;`. Quería poner en cero un solo producto, pero se olvidó el `WHERE`. En un segundo, todo el catálogo de la tienda pasa a costar cero. Leer datos rara vez rompe algo; modificarlos, sí.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la diferencia entre mirar las fotos de tu celular y borrarlas. Mirar no tiene riesgo. Antes de «borrar todas las seleccionadas», el celular te muestra cuántas son y te pide confirmar. En SQL nadie te pregunta: esa confirmación la tienes que hacer tú.",
      },
      {
        type: "term",
        term: "DML",
        definition: "las sentencias que cambian datos: `INSERT` (agregar filas), `UPDATE` (modificar) y `DELETE` (borrar). Las que cambian la estructura, como `CREATE TABLE`, se llaman DDL.",
      },
      { type: "h2", text: "Agregar filas" },
      {
        type: "code",
        lang: "sql",
        code: `INSERT INTO productos (sku, nombre, precio, stock)
VALUES ('LIB-001', 'Aprende SQL', 29.90, 10),
       ('LIB-002', 'SQL avanzado', 39.90, 5);

-- Copiar el resultado de una consulta a otra tabla
INSERT INTO clientes_archivados (id, email, nombre)
SELECT id, email, nombre
FROM clientes
WHERE ultimo_acceso < '2024-01-01';`,
      },
      {
        type: "p",
        text: "Nombra siempre las columnas en el `INSERT`. Sin ellas dependes del orden en que están definidas en la tabla, y el día que alguien agregue una columna tu sentencia fallará o, peor, guardará valores en la columna equivocada. Insertar varias filas en una sola sentencia es mucho más rápido que una por una.",
      },
      {
        type: "check",
        question: "La tabla `productos` tiene `id` generado, `sku`, `nombre`, `precio` y `stock` con `DEFAULT 0`. ¿Qué pasa con `INSERT INTO productos (sku, nombre, precio) VALUES ('X-1', 'Mouse', 15);`?",
        options: [
          "Falla, porque falta el `stock` y todas las columnas deben aparecer en el `INSERT`.",
          "Funciona: el `id` se genera solo y el `stock` toma su valor por defecto, 0.",
          "Funciona, pero `stock` queda en `NULL`.",
        ],
        answer: 1,
        explanation: "Las columnas que no nombras reciben su `DEFAULT`, o `NULL` si no tienen uno. Como `stock` tiene `DEFAULT 0`, queda en 0. Si fuera `NOT NULL` sin `DEFAULT`, ahí sí fallaría.",
      },
      { type: "h2", text: "Modificar y borrar: el WHERE es sagrado" },
      {
        type: "code",
        lang: "sql",
        code: `-- Subir 5% los libros
UPDATE productos
SET precio = ROUND(precio * 1.05, 2)
WHERE categoria = 'libros';

-- Borrar sesiones vencidas
DELETE FROM sesiones WHERE expira_en < CURRENT_TIMESTAMP;`,
      },
      {
        type: "p",
        text: "`UPDATE` cambia las columnas que indicas en `SET`, solo en las filas que cumplen el `WHERE`. `DELETE` borra las filas que cumplen el `WHERE`. Sin `WHERE`, los dos afectan a **todas** las filas de la tabla. La base no pregunta si estás seguro.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Escribe primero un `SELECT COUNT(*)` con el mismo `WHERE` y mira cuántas filas son.",
          "Abre una transacción con `BEGIN;` antes de modificar.",
          "Ejecuta el `UPDATE` o `DELETE` y revisa cuántas filas dice que afectó.",
          "Si el número es el esperado, `COMMIT;`. Si no, `ROLLBACK;` y nada cambió.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Esa rutina es obligatoria para cualquier cambio manual en producción. Las transacciones, que vas a ver a fondo en dos lecciones, son tu botón de deshacer: todo lo que hagas después de `BEGIN` se puede anular con `ROLLBACK` hasta que confirmes.",
      },
      {
        type: "try",
        prompt: "Tienes que borrar los pedidos de prueba, que tienen `email` terminado en `@test.local`. Escribe los pasos seguros, en orden.",
        answer: "1) `SELECT COUNT(*) FROM pedidos WHERE email LIKE '%@test.local';` y anotar el número. 2) `BEGIN;` 3) `DELETE FROM pedidos WHERE email LIKE '%@test.local';` y comparar las filas borradas con el número anotado. 4) `COMMIT;` si coinciden, `ROLLBACK;` si no.",
      },
      { type: "h2", text: "RETURNING: lo que acabas de cambiar" },
      {
        type: "p",
        text: "Después de insertar un pedido, tu app necesita saber qué `id` le asignó la base. En lugar de hacer otra consulta, PostgreSQL y SQLite permiten agregar `RETURNING` al final de un `INSERT`, `UPDATE` o `DELETE` para recibir las filas afectadas. SQL Server tiene algo equivalente llamado `OUTPUT`.",
      },
      {
        type: "code",
        lang: "sql",
        code: `INSERT INTO pedidos (cliente_id, total)
VALUES (7, 120.50)
RETURNING id, creado_en;

UPDATE cuentas SET saldo = saldo - 100
WHERE id = 1
RETURNING saldo;`,
      },
      {
        type: "check",
        question: "Un compañero propone corregir precios con `UPDATE productos SET precio = 10 WHERE precio = NULL;`. ¿Qué pasa?",
        options: [
          "Actualiza los productos sin precio, que son justamente los que tienen `NULL`.",
          "No actualiza ninguna fila, porque `= NULL` nunca es verdadero.",
          "Actualiza todos los productos.",
        ],
        answer: 1,
        explanation: "El `WHERE` de un `UPDATE` funciona igual que el de un `SELECT`: `precio = NULL` da desconocido y ninguna fila pasa. Es `WHERE precio IS NULL`. Por eso conviene probar el `WHERE` con un `SELECT` antes de modificar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un caso muy común es «si el producto existe, súmale stock; si no, créalo». Hacerlo con un `SELECT` y después un `INSERT` tiene una trampa cuando llegan dos pedidos a la vez. En la próxima lección vas a resolverlo en un solo paso.",
      },
    ],
    keyTakeaways: [
      "INSERT, UPDATE y DELETE son DML; nombra siempre las columnas en cada INSERT.",
      "Sin WHERE, un UPDATE o un DELETE afecta a todas las filas, sin preguntar.",
      "Antes de un cambio manual: SELECT COUNT(*) con el mismo WHERE, BEGIN, revisar filas afectadas y COMMIT o ROLLBACK.",
      "RETURNING devuelve las filas que acabas de insertar o modificar, sin otra consulta.",
    ],
  },
];

export default lessons;
