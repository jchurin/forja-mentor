import type { Track } from "../types";

const track: Track = {
  slug: "sql-y-bases-de-datos-relacionales",
  title: "SQL y bases de datos relacionales: de la primera consulta a producción",
  description:
    "Aprende a modelar datos, escribir consultas que respondan preguntas reales y entender qué hace la base de datos por debajo para que tus aplicaciones sean rápidas, consistentes y seguras.",
  kind: "tecnologia",
  icon: "🗄️",
  skillIds: ["sql"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "sql-modelo-relacional-y-normalizacion",
      title: "Modelo relacional y normalización",
      summary:
        "Tablas, claves primarias y foráneas, cardinalidad y formas normales: cómo diseñar un esquema que no se contradiga a sí mismo.",
      skillId: "sql",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Antes de escribir una sola consulta, conviene entender cómo piensa una base de datos relacional. Casi todos los problemas de rendimiento y de datos corruptos que verás en tu carrera nacen de un esquema mal diseñado, no de un `SELECT` mal escrito. En esta lección vas a construir el modelo mental que te permitirá diseñar tablas que crecen bien y que protegen tus datos incluso cuando el código de la aplicación tiene errores.",
        },
        { type: "h2", text: "Tablas, filas y claves" },
        {
          type: "p",
          text: "Una **relación** es, en la práctica, una tabla: un conjunto de filas que comparten las mismas columnas. Cada columna tiene un tipo (`INTEGER`, `TEXT`, `TIMESTAMP`...) y cada fila representa un hecho sobre el mundo, por ejemplo un cliente o un pedido. Formalmente una relación es un **conjunto**: no tiene orden y no debería tener filas duplicadas. Por eso, si no pides un `ORDER BY`, la base de datos puede devolverte las filas en cualquier orden.",
        },
        {
          type: "list",
          items: [
            "**Clave primaria (PK):** identifica de forma única cada fila. Puede ser natural (un código ISO de país) o sustituta (un `id` autoincremental o un UUID). Las sustitutas son la opción por defecto porque las claves naturales cambian más de lo que crees.",
            "**Clave foránea (FK):** una columna que apunta a la clave primaria de otra tabla. Es la forma en que expresas relaciones y la base de datos te ayuda a mantenerlas coherentes.",
            "**Restricciones:** `NOT NULL`, `UNIQUE` y `CHECK` convierten reglas de negocio en garantías que no dependen de que el código de la aplicación sea perfecto.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE clientes (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      TEXT NOT NULL UNIQUE,
  nombre     TEXT NOT NULL,
  creado_en  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE pedidos (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cliente_id  BIGINT NOT NULL REFERENCES clientes(id),
  total       NUMERIC(10, 2) NOT NULL CHECK (total >= 0),
  estado      TEXT NOT NULL DEFAULT 'pendiente'
              CHECK (estado IN ('pendiente', 'pagado', 'enviado', 'cancelado'))
);`,
          caption: "Dos tablas relacionadas mediante una clave foránea (sintaxis estándar, compatible con PostgreSQL).",
        },
        { type: "h2", text: "Cardinalidad: uno a uno, uno a muchos, muchos a muchos" },
        {
          type: "p",
          text: "Las relaciones entre entidades se clasifican por cardinalidad. En una relación **uno a muchos**, como cliente y pedidos, la FK vive en el lado de los muchos (`pedidos.cliente_id`). En una relación **muchos a muchos**, como pedidos y productos, necesitas una tabla intermedia que guarde los pares, por ejemplo `lineas_pedido(pedido_id, producto_id, cantidad, precio_unitario)`, cuya clave primaria suele ser compuesta. Las relaciones **uno a uno** son menos comunes y suelen usarse para separar datos opcionales o sensibles, con una FK que además es `UNIQUE`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE lineas_pedido (
  pedido_id        BIGINT NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
  producto_id      BIGINT NOT NULL REFERENCES productos(id),
  cantidad         INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario  NUMERIC(10, 2) NOT NULL,
  PRIMARY KEY (pedido_id, producto_id)
);`,
          caption: "Tabla intermedia de una relación muchos a muchos con clave compuesta.",
        },
        { type: "h2", text: "Normalización: un hecho, un lugar" },
        {
          type: "p",
          text: "La normalización es un proceso para eliminar redundancia. La idea central es sencilla: cada hecho debería guardarse en un único sitio. Si el email de un cliente aparece copiado en cada pedido, tarde o temprano alguien actualizará una copia y no las demás, y tendrás datos que se contradicen. A eso se le llama **anomalía de actualización**; también existen anomalías de inserción (no puedes registrar algo sin inventar otro dato) y de borrado (al borrar una fila pierdes información que no querías perder).",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Primera forma normal (1FN):** cada celda contiene un valor atómico. Nada de columnas tipo `telefonos = '555-1, 555-2'`; si hay varios, van en otra tabla.",
            "**Segunda forma normal (2FN):** además de 1FN, cada columna no clave depende de la clave primaria completa, no solo de una parte. Afecta a tablas con claves compuestas: en `lineas_pedido`, el `nombre_producto` dependería solo de `producto_id` y debe vivir en `productos`.",
            "**Tercera forma normal (3FN):** además de 2FN, ninguna columna no clave depende de otra columna no clave. Si guardas `codigo_postal` y `ciudad` en la misma tabla de clientes, la ciudad depende del código postal, no del cliente.",
          ],
        },
        {
          type: "p",
          text: "En la práctica, llegar a 3FN es un buen objetivo por defecto para datos transaccionales. Las formas superiores (BCNF, 4FN) existen, pero rara vez las necesitarás de forma explícita si piensas con claridad en las dependencias.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Una prueba rápida: pregúntate qué pasa si un dato cambia. Si tienes que actualizar varias filas para reflejar un único cambio del mundo real, probablemente hay redundancia que normalizar.",
        },
        { type: "h2", text: "Cuándo desnormalizar" },
        {
          type: "p",
          text: "Normalizar no es una religión. A veces copias datos a propósito: guardar `precio_unitario` en la línea de pedido no es redundancia, es un **hecho histórico**, porque el precio del producto puede cambiar mañana y el pedido debe reflejar lo que se cobró. Otras veces desnormalizas por rendimiento, como mantener un contador de comentarios en la tabla de publicaciones para no tener que contarlos en cada lectura, o construir tablas anchas para analítica.",
        },
        {
          type: "p",
          text: "La regla es: primero modela bien, mide, y desnormaliza solo cuando tengas un motivo concreto y un plan para mantener la copia sincronizada (un trigger, una transacción o un proceso que la recalcula).",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita guardar listas como texto separado por comas o JSON solo para ahorrarte una tabla. Pierdes integridad referencial, índices útiles y la capacidad de hacer joins sencillos.",
        },
      ],
      keyTakeaways: [
        "Una tabla es un conjunto sin orden: las claves primarias identifican filas y las foráneas expresan relaciones protegidas.",
        "Las relaciones muchos a muchos se modelan con una tabla intermedia, normalmente con clave compuesta.",
        "Normalizar hasta 3FN evita anomalías de actualización, inserción y borrado: cada hecho vive en un solo lugar.",
        "Desnormaliza solo con un motivo medible y un mecanismo para mantener la coherencia.",
      ],
    },
    {
      slug: "sql-select-filtrado-y-ordenamiento",
      title: "SELECT, filtrado, NULL y ordenamiento",
      summary:
        "Escribe consultas SELECT con WHERE, ORDER BY y LIMIT, entiende la lógica de tres valores de NULL y el orden lógico de evaluación.",
      skillId: "sql",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "SQL es un lenguaje **declarativo**: describes qué resultado quieres y el motor decide cómo obtenerlo. No escribes bucles; describes conjuntos de filas. En esta lección vas a dominar la consulta más importante, `SELECT`, junto con los filtros, el ordenamiento y el tratamiento de `NULL`, que es la fuente número uno de errores sutiles.",
        },
        { type: "h2", text: "Anatomía de un SELECT" },
        {
          type: "code",
          lang: "sql",
          code: `SELECT id,
       nombre,
       precio * 1.21 AS precio_con_iva
FROM productos
WHERE categoria = 'libros'
  AND precio BETWEEN 10 AND 50
  AND nombre LIKE '%SQL%'
ORDER BY precio DESC, nombre
LIMIT 20 OFFSET 0;`,
          caption: "Proyección, filtrado, ordenamiento y paginación en una sola consulta.",
        },
        {
          type: "list",
          items: [
            "**Proyección:** enumera las columnas que necesitas. `SELECT *` es cómodo en la consola, pero en código de aplicación trae columnas que no usas, rompe cuando alguien añade una columna y evita ciertas optimizaciones.",
            "**Alias:** `AS precio_con_iva` nombra una expresión calculada. Puedes usarlo en `ORDER BY`, pero no en `WHERE`.",
            "**Operadores de filtro:** `=`, `<>`, `<`, `>=`, `BETWEEN` (incluye ambos extremos), `IN (...)`, `LIKE` con `%` (cualquier cadena) y `_` (un carácter).",
            "**DISTINCT:** elimina filas duplicadas del resultado. Si lo necesitas para arreglar duplicados de un join, probablemente el join está mal.",
          ],
        },
        { type: "h2", text: "El orden lógico de evaluación" },
        {
          type: "p",
          text: "Escribes `SELECT` primero, pero el motor lo evalúa casi al final. Entender este orden explica por qué no puedes usar un alias del `SELECT` dentro del `WHERE`, o por qué los filtros sobre agregados van en `HAVING`.",
        },
        {
          type: "code",
          lang: "text",
          code: `1. FROM / JOIN    -> construye el conjunto de filas de partida
2. WHERE          -> filtra filas individuales
3. GROUP BY       -> agrupa filas
4. HAVING         -> filtra grupos
5. SELECT         -> calcula columnas, alias y DISTINCT
6. ORDER BY       -> ordena (aquí ya puedes usar alias)
7. LIMIT / OFFSET -> recorta el resultado`,
          caption: "Orden lógico de una consulta. El optimizador puede reordenar físicamente, pero el resultado debe ser equivalente.",
        },
        { type: "h2", text: "NULL y la lógica de tres valores" },
        {
          type: "p",
          text: "`NULL` no es cero ni cadena vacía: significa **desconocido** o **no aplica**. Cualquier comparación con `NULL` da `NULL` (ni verdadero ni falso), y `WHERE` solo conserva filas cuya condición es verdadera. Por eso `WHERE telefono = NULL` nunca devuelve nada: debes usar `IS NULL` o `IS NOT NULL`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Clientes sin teléfono registrado
SELECT nombre FROM clientes WHERE telefono IS NULL;

-- Ojo: NOT IN con un NULL en la lista no devuelve nada
SELECT nombre FROM clientes WHERE pais NOT IN ('AR', NULL);  -- 0 filas

-- Valor por defecto para mostrar
SELECT nombre, COALESCE(telefono, 'sin teléfono') AS contacto
FROM clientes;`,
        },
        {
          type: "p",
          text: "El caso de `NOT IN` es traicionero: `pais NOT IN ('AR', NULL)` equivale a `pais <> 'AR' AND pais <> NULL`, y la segunda parte siempre es desconocida. Lo mismo pasa con una subconsulta `NOT IN (SELECT ...)` que devuelve algún `NULL`. Usa `NOT EXISTS` cuando la columna pueda ser nula. `COALESCE` devuelve el primer argumento no nulo y es la forma portable de poner valores por defecto.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`WHERE descuento <> 10` excluye las filas con `descuento` nulo. Si también las quieres, escríbelo explícitamente: `WHERE descuento <> 10 OR descuento IS NULL`, o usa `IS DISTINCT FROM` en los motores que lo soportan.",
        },
        { type: "h2", text: "Ordenar y paginar" },
        {
          type: "p",
          text: "`ORDER BY` acepta varias columnas, cada una con `ASC` (por defecto) o `DESC`. Dónde quedan los `NULL` depende del motor: PostgreSQL los pone al final en orden ascendente, mientras que SQLite y MySQL los ponen al principio; usa `NULLS FIRST` o `NULLS LAST` cuando el motor lo soporte para no depender de ello. Y recuerda: sin `ORDER BY` no hay orden garantizado, aunque hoy veas siempre el mismo.",
        },
        {
          type: "p",
          text: "Para paginar, `LIMIT ... OFFSET ...` es simple pero el motor debe leer y descartar todas las filas saltadas, así que la página 5000 es lenta. En listados grandes usa **paginación por cursor** (keyset): recuerdas el último valor visto y pides los siguientes.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Página siguiente: estable y eficiente con un índice en (creado_en, id)
SELECT id, titulo, creado_en
FROM articulos
WHERE (creado_en, id) < ('2026-11-03 10:00:00', 981)
ORDER BY creado_en DESC, id DESC
LIMIT 20;`,
          caption: "Paginación por cursor; el id desempata filas con la misma fecha.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Incluye siempre una columna única (como `id`) al final del `ORDER BY` de una paginación. Si solo ordenas por fecha y hay empates, las filas pueden repetirse o saltarse entre páginas.",
        },
      ],
      keyTakeaways: [
        "SELECT se evalúa después de FROM, WHERE, GROUP BY y HAVING; por eso los alias no existen en el WHERE.",
        "Con NULL las comparaciones dan desconocido: usa IS NULL, COALESCE y NOT EXISTS en vez de NOT IN con nulos.",
        "Sin ORDER BY no existe un orden garantizado; agrega una columna única para desempatar.",
        "OFFSET grande es lento: prefiere paginación por cursor en listados extensos.",
      ],
    },
    {
      slug: "sql-joins-todos-los-tipos",
      title: "JOINs: inner, outer, cross, self, semi y anti joins",
      summary:
        "Combina tablas con INNER, LEFT, RIGHT, FULL y CROSS JOIN, autojoins, EXISTS y anti joins, y evita duplicados y filtros mal ubicados.",
      skillId: "sql",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En un esquema normalizado la información está repartida en varias tablas, así que casi cualquier pregunta interesante requiere un **join**. Un join combina filas de dos tablas según una condición. La diferencia entre los tipos de join está en qué haces con las filas que no tienen pareja, y ahí se esconden la mayoría de los errores.",
        },
        { type: "h2", text: "Los tipos de JOIN" },
        {
          type: "list",
          items: [
            "**INNER JOIN:** solo devuelve filas que tienen coincidencia en ambos lados. Es el más común y el que obtienes si escribes solo `JOIN`.",
            "**LEFT JOIN:** devuelve todas las filas de la tabla izquierda; si no hay coincidencia, las columnas de la derecha vienen como `NULL`.",
            "**RIGHT JOIN:** el espejo del anterior. En la práctica casi siempre se reescribe como LEFT JOIN cambiando el orden de las tablas, que se lee mejor.",
            "**FULL OUTER JOIN:** todas las filas de ambos lados, con `NULL` donde falte pareja. Útil para reconciliar dos fuentes de datos (SQLite lo soporta desde la versión 3.39; MySQL no).",
            "**CROSS JOIN:** el producto cartesiano. Cada fila con cada fila; útil para generar combinaciones, como todas las tallas por todos los colores.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Clientes con el número de pedidos pagados y el gasto total,
-- incluyendo a quienes todavía no han comprado nada.
SELECT c.id,
       c.nombre,
       COUNT(p.id)               AS num_pedidos,
       COALESCE(SUM(p.total), 0) AS gasto_total
FROM clientes c
LEFT JOIN pedidos p
       ON p.cliente_id = c.id
      AND p.estado = 'pagado'
GROUP BY c.id, c.nombre
ORDER BY gasto_total DESC;`,
        },
        {
          type: "p",
          text: "Fíjate en dos detalles. Primero, usamos `COUNT(p.id)` y no `COUNT(*)`: el segundo contaría la fila con `NULL` de los clientes sin pedidos como 1. Segundo, el filtro `p.estado = 'pagado'` está en el `ON` y no en el `WHERE`. Si lo movieras al `WHERE`, eliminarías las filas con `NULL` y tu LEFT JOIN se comportaría como un INNER JOIN.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un filtro en el `WHERE` sobre una columna de la tabla derecha de un LEFT JOIN anula el efecto del LEFT JOIN. Es uno de los errores más frecuentes en revisiones de código.",
        },
        { type: "h2", text: "Autojoins: una tabla consigo misma" },
        {
          type: "p",
          text: "Un **self join** une una tabla consigo misma usando dos alias. Es el patrón para jerarquías simples (empleado y jefe) o para comparar filas de la misma tabla.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT e.nombre AS empleado,
       j.nombre AS jefe
FROM empleados e
LEFT JOIN empleados j ON j.id = e.jefe_id
ORDER BY e.nombre;`,
          caption: "LEFT JOIN para no perder a quien no tiene jefe (la dirección general).",
        },
        { type: "h2", text: "Semi joins y anti joins con EXISTS" },
        {
          type: "p",
          text: "A veces no quieres columnas de la otra tabla, solo saber si existe (o no) una fila relacionada. Un join normal duplicaría al cliente por cada pedido; `EXISTS` responde sí o no y se detiene en la primera coincidencia. Su negación, `NOT EXISTS`, es el **anti join**: filas sin pareja.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Semi join: clientes con al menos un pedido enviado
SELECT c.nombre
FROM clientes c
WHERE EXISTS (
  SELECT 1 FROM pedidos p
  WHERE p.cliente_id = c.id AND p.estado = 'enviado'
);

-- Anti join: clientes que nunca compraron (dos formas equivalentes)
SELECT c.nombre
FROM clientes c
WHERE NOT EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id);

SELECT c.nombre
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
WHERE p.id IS NULL;`,
        },
        {
          type: "p",
          text: "El patrón `LEFT JOIN ... WHERE derecha.id IS NULL` es el único caso donde filtrar la tabla derecha en el `WHERE` es correcto: precisamente buscas las filas sin pareja. Filtra por la clave primaria de la derecha, que nunca es nula en filas reales.",
        },
        { type: "h2", text: "La explosión de filas" },
        {
          type: "p",
          text: "Si unes clientes con pedidos y además con tickets de soporte, cada pedido se combina con cada ticket del mismo cliente: un cliente con 10 pedidos y 5 tickets produce 50 filas, y cualquier `SUM(p.total)` sale multiplicado por cinco. Esto se llama **fan-out**. La solución es agregar cada relación por separado (en subconsultas o CTEs) y unir los resultados ya resumidos, uno por cliente.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Cuando dudes de un join, ejecuta primero la consulta sin agregaciones y cuenta las filas. Si hay más de las que esperas, falta una condición de join o hay una relación uno a muchos que multiplica.",
        },
        {
          type: "p",
          text: "Por último, usa siempre la sintaxis explícita `JOIN ... ON`. La antigua forma con comas (`FROM a, b WHERE a.id = b.a_id`) funciona, pero si olvidas la condición obtienes un producto cartesiano silencioso, y mezclar ambas sintaxis complica la lectura.",
        },
      ],
      keyTakeaways: [
        "INNER conserva solo pares; LEFT conserva toda la izquierda con NULL donde no hay pareja.",
        "Los filtros sobre la tabla derecha de un LEFT JOIN van en el ON, salvo el patrón anti join con IS NULL.",
        "EXISTS y NOT EXISTS responden si hay filas relacionadas sin duplicar y son seguros con NULL.",
        "Unir varias relaciones uno a muchos multiplica filas: agrega cada una por separado antes de unir.",
      ],
    },

    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "sql-consultas-joins-y-agregaciones",
      title: "Agregaciones con GROUP BY, HAVING y CASE",
      summary:
        "Resume datos con COUNT, SUM y AVG, agrupa con GROUP BY, filtra grupos con HAVING y construye reportes con agregación condicional.",
      skillId: "sql",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La mayoría de las preguntas de negocio son resúmenes: ventas por mes, usuarios activos por país, el ticket promedio por canal. Las **funciones de agregación** colapsan muchas filas en una, y `GROUP BY` decide qué filas forman cada grupo. Dominar esto te permite responder en una consulta lo que de otro modo requeriría traer miles de filas a tu aplicación.",
        },
        { type: "h2", text: "Funciones de agregación y NULL" },
        {
          type: "list",
          items: [
            "`COUNT(*)` cuenta filas; `COUNT(columna)` cuenta valores **no nulos**; `COUNT(DISTINCT columna)` cuenta valores distintos no nulos.",
            "`SUM`, `AVG`, `MIN` y `MAX` **ignoran los NULL**. `AVG(nota)` es el promedio de quienes tienen nota, no de todos.",
            "Sobre un conjunto vacío, `COUNT` devuelve 0 pero `SUM` devuelve `NULL`. Usa `COALESCE(SUM(x), 0)` si necesitas un número.",
            "La división entera es una trampa: en SQLite y PostgreSQL `7 / 2` es 3. Multiplica por `1.0` o castea a decimal antes de dividir.",
          ],
        },
        { type: "h2", text: "GROUP BY: una fila por grupo" },
        {
          type: "p",
          text: "Con `GROUP BY` agrupas por una o varias columnas y obtienes una fila por combinación distinta. La regla de oro: toda columna del `SELECT` que no esté dentro de un agregado debe aparecer en el `GROUP BY` (o depender funcionalmente de él, como el nombre cuando agrupas por la clave primaria). SQLite y MySQL en modo permisivo aceptan columnas sueltas y devuelven el valor de una fila cualquiera del grupo; no te apoyes en eso.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT strftime('%Y-%m', creado_en) AS mes,
       COUNT(*)                        AS pedidos,
       ROUND(SUM(total), 2)            AS ventas,
       ROUND(AVG(total), 2)            AS ticket_promedio
FROM pedidos
WHERE estado = 'pagado'
  AND creado_en >= '2026-01-01'
GROUP BY mes
ORDER BY mes;`,
          caption: "Ventas mensuales (funciones de fecha de SQLite; en PostgreSQL usarías date_trunc).",
        },
        { type: "h2", text: "WHERE frente a HAVING" },
        {
          type: "p",
          text: "`WHERE` filtra filas **antes** de agrupar y no puede usar agregados. `HAVING` filtra grupos **después** de agrupar. Si una condición no depende de un agregado, ponla en el `WHERE`: el motor descarta filas antes y trabaja menos.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT cliente_id, COUNT(*) AS pedidos, SUM(total) AS gastado
FROM pedidos
WHERE creado_en >= '2026-01-01'      -- filtra filas
GROUP BY cliente_id
HAVING COUNT(*) >= 5                 -- filtra grupos
   AND SUM(total) > 1000;`,
          caption: "Clientes con al menos cinco pedidos y más de 1000 gastados este año.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Agrupar después de un join uno a muchos puede inflar los totales. Si unes pedidos con sus líneas y sumas `pedidos.total`, cada pedido cuenta una vez por línea. Suma al nivel correcto de detalle.",
        },
        { type: "h2", text: "Agregación condicional con CASE" },
        {
          type: "p",
          text: "Una de las técnicas más útiles para reportes es meter un `CASE` dentro del agregado. Así obtienes varias métricas, o una tabla pivote, en una sola pasada sobre los datos, en lugar de lanzar una consulta por cada estado.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT canal,
       COUNT(*)                                            AS total,
       SUM(CASE WHEN estado = 'pagado'    THEN 1 ELSE 0 END) AS pagados,
       SUM(CASE WHEN estado = 'cancelado' THEN 1 ELSE 0 END) AS cancelados,
       ROUND(100.0 * SUM(CASE WHEN estado = 'cancelado' THEN 1 ELSE 0 END)
             / COUNT(*), 1)                                AS pct_cancelados
FROM pedidos
GROUP BY canal
ORDER BY pct_cancelados DESC;`,
        },
        {
          type: "p",
          text: "PostgreSQL y SQLite (desde 3.30) ofrecen además la cláusula estándar `FILTER`: `COUNT(*) FILTER (WHERE estado = 'pagado')`, más legible que el `CASE`. Para reportes con subtotales, el estándar define `GROUPING SETS`, `ROLLUP` y `CUBE`, disponibles en PostgreSQL, SQL Server y MySQL (`WITH ROLLUP`).",
        },
        { type: "h2", text: "NULL como grupo y conteos distintos" },
        {
          type: "p",
          text: "Al agrupar, todas las filas con `NULL` en la columna de agrupación forman **un único grupo**, aunque `NULL = NULL` no sea verdadero en un `WHERE`. Es habitual ver en un reporte una fila con categoría vacía que suma los productos sin clasificar: decide si la quieres, etiquétala con `COALESCE(categoria, 'sin categoría')` o exclúyela en el `WHERE`. Para métricas de usuarios únicos, `COUNT(DISTINCT usuario_id)` evita contar dos veces a quien compró varias veces, aunque en tablas enormes es costoso y muchos sistemas analíticos ofrecen aproximaciones como HyperLogLog.",
        },
        { type: "h2", text: "Concatenar dentro de un grupo" },
        {
          type: "p",
          text: "Para obtener una lista por grupo usas `STRING_AGG` (PostgreSQL, SQL Server), `GROUP_CONCAT` (MySQL, SQLite) o `string_agg` en SQLite 3.44+. Úsalo para presentar datos, no para guardar listas en tablas.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de confiar en un reporte, compruébalo con un caso conocido: elige un cliente, cuenta sus pedidos a mano con un `SELECT` simple y compara con la fila del reporte.",
        },
      ],
      keyTakeaways: [
        "COUNT(*) cuenta filas y COUNT(col) valores no nulos; SUM de un conjunto vacío es NULL.",
        "Las columnas no agregadas del SELECT deben estar en el GROUP BY.",
        "WHERE filtra filas antes de agrupar; HAVING filtra grupos usando agregados.",
        "SUM(CASE WHEN ...) o FILTER calculan varias métricas en una sola pasada.",
      ],
    },
    {
      slug: "sql-subconsultas-y-cte-recursivas",
      title: "Subconsultas, CTEs y consultas recursivas",
      summary:
        "Divide consultas complejas con subconsultas escalares, correlacionadas y CTEs, y recorre jerarquías y grafos con WITH RECURSIVE.",
      skillId: "sql",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Cuando una pregunta tiene varios pasos (primero calcula el promedio, luego compara cada fila con él), necesitas componer consultas. SQL te da tres herramientas: subconsultas, **CTEs** (expresiones de tabla comunes) y CTEs recursivas. Bien usadas, convierten una consulta ilegible de cien líneas en pasos con nombre que cualquiera puede revisar.",
        },
        { type: "h2", text: "Tipos de subconsulta" },
        {
          type: "list",
          items: [
            "**Escalar:** devuelve un único valor y puede ir donde iría una constante: `WHERE precio > (SELECT AVG(precio) FROM productos)`.",
            "**De tabla (derivada):** va en el `FROM` y actúa como una tabla temporal con alias.",
            "**Con IN / EXISTS:** comprueba pertenencia o existencia, como vimos en los semi joins.",
            "**Correlacionada:** referencia columnas de la consulta externa, así que conceptualmente se evalúa una vez por fila exterior.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Productos más caros que el promedio de SU categoría (correlacionada)
SELECT p.nombre, p.categoria, p.precio
FROM productos p
WHERE p.precio > (
  SELECT AVG(p2.precio)
  FROM productos p2
  WHERE p2.categoria = p.categoria
);`,
        },
        {
          type: "p",
          text: "Los optimizadores modernos suelen transformar las subconsultas correlacionadas en joins, pero no siempre. Si una correlacionada es lenta, reescríbela calculando el agregado una vez por grupo y uniéndolo, que es justo lo que hacen las CTEs.",
        },
        { type: "h2", text: "CTEs: pasos con nombre" },
        {
          type: "p",
          text: "Una CTE se declara con `WITH nombre AS (...)` y se usa como si fuera una tabla en la consulta principal. Puedes encadenar varias separadas por comas, y cada una puede usar las anteriores.",
        },
        {
          type: "code",
          lang: "sql",
          code: `WITH promedio_categoria AS (
  SELECT categoria, AVG(precio) AS precio_medio
  FROM productos
  GROUP BY categoria
),
caros AS (
  SELECT p.nombre, p.categoria, p.precio, pc.precio_medio
  FROM productos p
  JOIN promedio_categoria pc ON pc.categoria = p.categoria
  WHERE p.precio > pc.precio_medio
)
SELECT categoria, COUNT(*) AS productos_caros
FROM caros
GROUP BY categoria;`,
          caption: "La misma lógica que la subconsulta correlacionada, en pasos legibles.",
        },
        {
          type: "callout",
          tone: "info",
          text: "En PostgreSQL 12+ las CTEs se integran en la consulta (inlining) salvo que uses `MATERIALIZED`. En versiones antiguas actuaban como barrera de optimización. Si una CTE se usa varias veces, el motor puede decidir materializarla una sola vez.",
        },
        { type: "h2", text: "WITH RECURSIVE: jerarquías y grafos" },
        {
          type: "p",
          text: "Una CTE recursiva tiene dos partes unidas por `UNION ALL`: un **caso base** (las filas de partida) y un **paso recursivo** que referencia a la propia CTE para producir más filas. El motor repite el paso con las filas nuevas hasta que no aparece ninguna. Es la forma estándar de recorrer organigramas, categorías anidadas, hilos de comentarios o rutas en un grafo.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Todos los subordinados (directos e indirectos) de la persona 1
WITH RECURSIVE equipo(id, nombre, nivel) AS (
  SELECT id, nombre, 0
  FROM empleados
  WHERE id = 1                          -- caso base
  UNION ALL
  SELECT e.id, e.nombre, eq.nivel + 1
  FROM empleados e
  JOIN equipo eq ON e.jefe_id = eq.id   -- paso recursivo
)
SELECT nombre, nivel
FROM equipo
WHERE nivel > 0
ORDER BY nivel, nombre;`,
        },
        {
          type: "p",
          text: "Las CTEs recursivas también sirven para generar series cuando el motor no tiene `generate_series`, por ejemplo todos los días de un mes para rellenar huecos en un reporte con un `LEFT JOIN`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `WITH RECURSIVE dias(d) AS (
  SELECT DATE('2026-11-01')
  UNION ALL
  SELECT DATE(d, '+1 day') FROM dias WHERE d < '2026-11-30'
)
SELECT dias.d, COUNT(p.id) AS pedidos
FROM dias
LEFT JOIN pedidos p ON DATE(p.creado_en) = dias.d
GROUP BY dias.d
ORDER BY dias.d;`,
          caption: "Calendario generado con recursión (funciones de fecha de SQLite).",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si los datos tienen ciclos (A es jefe de B y B de A), una recursión con `UNION ALL` no termina nunca. Añade una condición de parada como `WHERE nivel < 20`, usa `UNION` para descartar filas repetidas o lleva la ruta recorrida y comprueba que el nodo no esté en ella.",
        },
        {
          type: "p",
          text: "Como criterio general: usa subconsultas para condiciones cortas, CTEs para consultas de varios pasos y recursión solo para datos realmente jerárquicos. Y si una jerarquía se consulta muchísimo, considera modelos alternativos como el **closure table** o rutas materializadas, que veremos en la lección de patrones de modelado.",
        },
      ],
      keyTakeaways: [
        "Las subconsultas pueden ser escalares, de tabla, de existencia o correlacionadas.",
        "Las CTEs dividen una consulta en pasos con nombre que se pueden encadenar.",
        "WITH RECURSIVE combina un caso base y un paso recursivo con UNION ALL hasta que no hay filas nuevas.",
        "Protege las recursiones contra ciclos con un límite de profundidad o el registro de la ruta.",
      ],
    },
    {
      slug: "sql-funciones-de-ventana",
      title: "Funciones de ventana: rankings, acumulados y comparaciones",
      summary:
        "Usa OVER, PARTITION BY y marcos de ventana para rankings, totales acumulados, medias móviles y comparaciones con LAG y LEAD.",
      skillId: "sql",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "`GROUP BY` colapsa filas: si agrupas por cliente, pierdes el detalle de cada pedido. Las **funciones de ventana** calculan sobre un conjunto de filas relacionadas pero **conservan cada fila**. Con ellas resuelves en una consulta problemas que antes requerían autojoins lentos: el top N por grupo, totales acumulados, diferencias con el periodo anterior o porcentajes sobre el total.",
        },
        { type: "h2", text: "La cláusula OVER" },
        {
          type: "p",
          text: "Una función de ventana se reconoce por `OVER (...)`. Dentro defines tres cosas, todas opcionales: `PARTITION BY` divide las filas en grupos independientes, `ORDER BY` ordena dentro de cada partición y el **marco** (frame) dice qué filas alrededor de la actual entran en el cálculo.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT cliente_id,
       id AS pedido_id,
       total,
       SUM(total) OVER (PARTITION BY cliente_id)          AS total_cliente,
       ROUND(100.0 * total
             / SUM(total) OVER (PARTITION BY cliente_id), 1) AS pct_del_cliente
FROM pedidos;`,
          caption: "Cada pedido conserva su fila y además conoce el total de su cliente.",
        },
        { type: "h2", text: "Rankings: ROW_NUMBER, RANK y DENSE_RANK" },
        {
          type: "list",
          items: [
            "`ROW_NUMBER()` numera 1, 2, 3... sin empates: dos filas iguales reciben números distintos de forma arbitraria si el `ORDER BY` no desempata.",
            "`RANK()` da el mismo número a los empates y deja huecos: 1, 1, 3.",
            "`DENSE_RANK()` da el mismo número a los empates sin huecos: 1, 1, 2.",
            "`NTILE(n)` reparte las filas en n cubetas de tamaño similar (cuartiles, deciles).",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Los 3 productos más vendidos de cada categoría
WITH ventas AS (
  SELECT p.categoria, p.nombre, SUM(l.cantidad) AS unidades
  FROM lineas_pedido l
  JOIN productos p ON p.id = l.producto_id
  GROUP BY p.categoria, p.nombre
),
ranking AS (
  SELECT categoria, nombre, unidades,
         DENSE_RANK() OVER (PARTITION BY categoria ORDER BY unidades DESC) AS pos
  FROM ventas
)
SELECT categoria, nombre, unidades, pos
FROM ranking
WHERE pos <= 3
ORDER BY categoria, pos, nombre;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "No puedes filtrar por una función de ventana en el `WHERE` de la misma consulta, porque las ventanas se calculan después del `WHERE`, junto al `SELECT`. Envuélvela en una CTE o subconsulta y filtra fuera, como en el ejemplo.",
        },
        { type: "h2", text: "LAG, LEAD y comparaciones entre filas" },
        {
          type: "p",
          text: "`LAG(expr, n, defecto)` lee el valor de n filas atrás dentro de la partición y `LEAD` el de n filas adelante. Son ideales para variaciones mes a mes, tiempo entre eventos de un usuario o detectar cambios de estado. `FIRST_VALUE` y `LAST_VALUE` devuelven el primero y el último del marco.",
        },
        {
          type: "code",
          lang: "sql",
          code: `WITH mensual AS (
  SELECT strftime('%Y-%m', creado_en) AS mes, SUM(total) AS ventas
  FROM pedidos
  GROUP BY mes
)
SELECT mes,
       ventas,
       LAG(ventas) OVER (ORDER BY mes)          AS mes_anterior,
       ventas - LAG(ventas) OVER (ORDER BY mes) AS variacion
FROM mensual
ORDER BY mes;`,
        },
        { type: "h2", text: "Marcos de ventana: acumulados y medias móviles" },
        {
          type: "p",
          text: "Cuando hay `ORDER BY` dentro de `OVER`, el marco por defecto es `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`: desde el inicio de la partición hasta la fila actual **y sus empates**. Por eso un `SUM` con `ORDER BY` produce un total acumulado. Con `ROWS` defines un marco físico de filas, ideal para medias móviles.",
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
          type: "callout",
          tone: "tip",
          text: "Si el `ORDER BY` de la ventana tiene empates, `RANGE` (el valor por defecto) suma todas las filas empatadas a la vez y el acumulado da saltos. Escribe `ROWS` explícitamente y desempata con una columna única cuando quieras un acumulado fila a fila.",
        },
        {
          type: "p",
          text: "Un detalle frecuente: `LAST_VALUE(x) OVER (ORDER BY fecha)` parece no funcionar porque el marco por defecto termina en la fila actual. Usa `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` o, más simple, `FIRST_VALUE` con el orden invertido. Si repites la misma ventana varias veces, la cláusula `WINDOW w AS (PARTITION BY ... ORDER BY ...)` permite nombrarla una vez.",
        },
      ],
      keyTakeaways: [
        "Las funciones de ventana calculan sobre filas relacionadas sin colapsarlas, a diferencia de GROUP BY.",
        "ROW_NUMBER no empata, RANK deja huecos y DENSE_RANK no los deja.",
        "Para filtrar por una ventana, calcúlala en una CTE y filtra en la consulta exterior.",
        "LAG y LEAD comparan con filas vecinas; ROWS BETWEEN define acumulados y medias móviles precisas.",
      ],
    },
    {
      slug: "sql-dml-y-restricciones",
      title: "INSERT, UPDATE, DELETE, upserts y restricciones",
      summary:
        "Modifica datos con seguridad: INSERT, UPDATE y DELETE con condiciones, upserts, RETURNING y restricciones que protegen la integridad.",
      skillId: "sql",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Leer datos rara vez rompe nada; modificarlos sí. El **DML** (Data Manipulation Language) son las sentencias `INSERT`, `UPDATE` y `DELETE`, y el **DDL** (`CREATE`, `ALTER`, `DROP`) define la estructura. En esta lección verás cómo escribir modificaciones precisas y cómo apoyarte en las restricciones para que la base de datos rechace datos inválidos aunque tu código falle.",
        },
        { type: "h2", text: "INSERT: una fila, muchas filas o desde una consulta" },
        {
          type: "code",
          lang: "sql",
          code: `INSERT INTO productos (sku, nombre, precio, stock)
VALUES ('LIB-001', 'Aprende SQL', 29.90, 10),
       ('LIB-002', 'SQL avanzado', 39.90, 5);

-- Copiar el resultado de una consulta
INSERT INTO clientes_archivados (id, email, nombre)
SELECT id, email, nombre
FROM clientes
WHERE ultimo_acceso < '2024-01-01';`,
        },
        {
          type: "p",
          text: "Enumera siempre las columnas en el `INSERT`. Sin ellas dependes del orden físico de la tabla, y el día que alguien añada una columna tu sentencia fallará o, peor, meterá valores en la columna equivocada. Insertar muchas filas en una sola sentencia (o dentro de una transacción) es mucho más rápido que hacerlo fila a fila con confirmaciones independientes.",
        },
        { type: "h2", text: "UPDATE y DELETE: el WHERE es sagrado" },
        {
          type: "code",
          lang: "sql",
          code: `-- Subir 5% los libros
UPDATE productos
SET precio = ROUND(precio * 1.05, 2),
    actualizado_en = CURRENT_TIMESTAMP
WHERE categoria = 'libros';

-- UPDATE con datos de otra tabla (UPDATE ... FROM: PostgreSQL y SQLite 3.33+)
UPDATE productos
SET stock = productos.stock - v.vendidas
FROM (SELECT producto_id, SUM(cantidad) AS vendidas
      FROM lineas_pedido WHERE pedido_id = 42
      GROUP BY producto_id) AS v
WHERE v.producto_id = productos.id;

DELETE FROM sesiones WHERE expira_en < CURRENT_TIMESTAMP;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un `UPDATE` o `DELETE` sin `WHERE` afecta a **todas** las filas. Antes de ejecutar una modificación manual en producción, lanza un `SELECT COUNT(*)` con el mismo `WHERE`, hazlo dentro de `BEGIN` para poder hacer `ROLLBACK`, y comprueba que el número de filas afectadas sea el esperado.",
        },
        { type: "h2", text: "Upserts: insertar o actualizar" },
        {
          type: "p",
          text: "Un patrón muy común es insertar si no existe y actualizar si ya existe. Hacerlo con un `SELECT` previo y un `if` en la aplicación tiene una condición de carrera: dos peticiones pueden ver que no existe y ambas insertar. El **upsert** lo resuelve de forma atómica apoyándose en una restricción `UNIQUE`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- PostgreSQL y SQLite
INSERT INTO inventario (sku, stock)
VALUES ('LIB-001', 3)
ON CONFLICT (sku) DO UPDATE
SET stock = inventario.stock + excluded.stock;

-- MySQL 8: INSERT INTO inventario (sku, stock) VALUES ('LIB-001', 3) AS nueva
--          ON DUPLICATE KEY UPDATE stock = inventario.stock + nueva.stock
-- Estándar (PostgreSQL 15+, SQL Server, Oracle): MERGE INTO ... USING ...`,
          caption: "excluded representa la fila que intentaste insertar.",
        },
        { type: "h2", text: "RETURNING: lo que acabas de cambiar" },
        {
          type: "p",
          text: "PostgreSQL, SQLite (3.35+) y MariaDB permiten `RETURNING` para obtener las filas afectadas sin una segunda consulta: el `id` generado por un `INSERT`, el nuevo saldo tras un `UPDATE` o las filas borradas. SQL Server usa `OUTPUT`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `INSERT INTO pedidos (cliente_id, total)
VALUES (7, 120.50)
RETURNING id, creado_en;`,
        },
        { type: "h2", text: "Restricciones: reglas que no se saltan" },
        {
          type: "list",
          items: [
            "`NOT NULL`: la columna siempre tiene valor. Debería ser la opción por defecto; deja nulas solo las columnas realmente opcionales.",
            "`UNIQUE`: no se repiten valores (o combinaciones). Es la base de los upserts y evita duplicados por condiciones de carrera.",
            "`CHECK`: una condición sobre la fila, como `precio >= 0` o `fecha_fin > fecha_inicio`.",
            "`FOREIGN KEY`: el valor debe existir en la tabla referenciada. Con `ON DELETE CASCADE` borras los hijos junto al padre; con `RESTRICT` (o el comportamiento por defecto) impides borrar un padre con hijos; con `SET NULL` desvinculas.",
            "`DEFAULT`: valor cuando no se indica uno, como `CURRENT_TIMESTAMP`.",
          ],
        },
        {
          type: "p",
          text: "Las validaciones en la aplicación dan buenos mensajes de error, pero solo las restricciones de la base garantizan la integridad frente a scripts, migraciones, otros servicios y condiciones de carrera. Usa las dos: la aplicación para la experiencia y la base para la verdad.",
        },
        {
          type: "callout",
          tone: "info",
          text: "En SQLite las claves foráneas están desactivadas por defecto por compatibilidad histórica. Debes ejecutar `PRAGMA foreign_keys = ON` en cada conexión; si no, las cláusulas `REFERENCES` se aceptan pero no se aplican.",
        },
        {
          type: "p",
          text: "Por último, piensa en `ON DELETE CASCADE` con cuidado: es cómodo para datos que pertenecen claramente al padre (líneas de un pedido), pero peligroso en relaciones donde un borrado accidental arrastraría historial valioso. En muchos sistemas se prefiere el **borrado lógico** (una columna `eliminado_en`), que veremos más adelante.",
        },
      ],
      keyTakeaways: [
        "Enumera las columnas en cada INSERT y agrupa inserciones masivas en una sentencia o transacción.",
        "Verifica el WHERE de UPDATE y DELETE con un SELECT y una transacción antes de tocar producción.",
        "Los upserts con ON CONFLICT o MERGE evitan condiciones de carrera de insertar-o-actualizar.",
        "NOT NULL, UNIQUE, CHECK y FOREIGN KEY garantizan la integridad aunque falle la aplicación.",
      ],
    },

    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "sql-indices-y-planes-de-ejecucion",
      title: "Índices y planes de ejecución",
      summary:
        "Cómo funcionan los índices B-tree, compuestos, de cobertura y parciales, y cómo leer EXPLAIN para encontrar consultas lentas.",
      skillId: "sql",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Una consulta correcta puede tardar diez milisegundos o diez segundos según cómo esté organizada la información en disco. Sin índice, para encontrar los pedidos de un cliente el motor recorre la tabla entera (un **full scan**). Un índice es una estructura auxiliar que permite saltar directamente a las filas relevantes, a cambio de espacio y de escrituras más caras.",
        },
        { type: "h2", text: "Cómo funciona un índice B-tree" },
        {
          type: "p",
          text: "El tipo de índice por defecto en casi todos los motores es el **B-tree** (en realidad un B+tree): un árbol balanceado, muy ancho y poco profundo, que mantiene los valores ordenados junto con un puntero a la fila. Buscar cuesta O(log n): con millones de filas basta con tres o cuatro lecturas de página. Como los valores están ordenados, sirve para igualdad, rangos (`>`, `BETWEEN`), prefijos (`LIKE 'abc%'`) y para evitar ordenar en `ORDER BY`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE INDEX idx_pedidos_cliente_fecha
  ON pedidos (cliente_id, creado_en DESC);

-- PostgreSQL: plan real con tiempos
EXPLAIN ANALYZE
SELECT id, total
FROM pedidos
WHERE cliente_id = 42
ORDER BY creado_en DESC
LIMIT 10;`,
          caption: "Un índice compuesto que sirve tanto para el filtro como para el orden.",
        },
        { type: "h2", text: "Índices compuestos y la regla del prefijo" },
        {
          type: "p",
          text: "Un índice sobre `(cliente_id, creado_en)` está ordenado primero por cliente y, dentro de cada cliente, por fecha, como una guía telefónica ordenada por apellido y luego nombre. Sirve para filtrar por `cliente_id`, por `cliente_id` y un rango de `creado_en`, o para filtrar por cliente y ordenar por fecha. No sirve bien para filtrar solo por `creado_en`. Regla práctica: columnas de **igualdad** primero, después la de **rango** u orden.",
        },
        {
          type: "list",
          items: [
            "**Selectividad:** un índice sobre una columna con dos valores posibles (un booleano) rara vez ayuda; el motor preferirá leer la tabla. Los índices brillan cuando el filtro deja una fracción pequeña de las filas.",
            "**Funciones sobre la columna:** `WHERE lower(email) = ...` no usa un índice sobre `email`; necesitas un índice de expresión sobre `lower(email)`. Lo mismo con `WHERE DATE(creado_en) = ...`: reescríbelo como un rango.",
            "**Comodín inicial:** `LIKE '%texto'` no puede usar un B-tree; para búsqueda de texto usa índices de texto completo.",
            "**Coste de escritura:** cada índice se actualiza en cada `INSERT`, `UPDATE` y `DELETE`. Elimina los que no se usan.",
          ],
        },
        { type: "h2", text: "Índices de cobertura y parciales" },
        {
          type: "p",
          text: "Si el índice contiene todas las columnas que la consulta necesita, el motor responde sin visitar la tabla: es un **índice de cobertura** (index-only scan). PostgreSQL y SQL Server permiten añadir columnas no clave con `INCLUDE`. Un **índice parcial** indexa solo las filas que cumplen una condición, lo que lo hace pequeño y rápido, ideal para colas de trabajo o para unicidad condicional.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Cobertura: la consulta solo lee el índice
CREATE INDEX idx_pedidos_cliente_cubre
  ON pedidos (cliente_id, creado_en) INCLUDE (total);   -- PostgreSQL 11+

-- Parcial: solo los trabajos pendientes
CREATE INDEX idx_trabajos_pendientes
  ON trabajos (programado_para)
  WHERE estado = 'pendiente';                            -- PostgreSQL y SQLite

-- Unicidad condicional: un email activo por usuario
CREATE UNIQUE INDEX uq_email_activo
  ON usuarios (email) WHERE eliminado_en IS NULL;`,
        },
        { type: "h2", text: "Leer un plan de ejecución" },
        {
          type: "p",
          text: "`EXPLAIN` muestra el plan que el optimizador eligió; `EXPLAIN ANALYZE` (PostgreSQL, MySQL 8) además lo ejecuta y muestra filas y tiempos reales. En SQLite usas `EXPLAIN QUERY PLAN`. Busca estas señales:",
        },
        {
          type: "list",
          items: [
            "`Seq Scan` o `SCAN tabla` sobre una tabla grande con un filtro selectivo: probablemente falta un índice.",
            "Una gran diferencia entre filas estimadas y reales: las estadísticas están desactualizadas (`ANALYZE`) o la condición es difícil de estimar.",
            "`Sort` o `USE TEMP B-TREE FOR ORDER BY` costosos: un índice con el orden adecuado podría evitarlos.",
            "`Nested Loop` con millones de iteraciones en el lado interno: falta un índice en la columna del join.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "No adivines: mide con el plan real y con datos de tamaño realista. Un índice que ayuda con 100 filas puede ser ignorado con diez millones, y viceversa. Indexa siempre las claves foráneas que usas en joins y en borrados en cascada.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Crear un índice en una tabla grande puede bloquear las escrituras durante minutos. En PostgreSQL usa `CREATE INDEX CONCURRENTLY`, y en MySQL verifica que la operación sea online (`ALGORITHM=INPLACE, LOCK=NONE`).",
        },
      ],
      keyTakeaways: [
        "Un B-tree mantiene valores ordenados y convierte búsquedas lineales en logarítmicas.",
        "En índices compuestos, el orden importa: igualdad primero, rango u orden después.",
        "Los índices de cobertura evitan visitar la tabla y los parciales indexan solo lo que importa.",
        "Lee el plan real con EXPLAIN ANALYZE o EXPLAIN QUERY PLAN antes de optimizar.",
      ],
    },
    {
      slug: "sql-indices-transacciones-y-aislamiento",
      title: "Transacciones, bloqueos y niveles de aislamiento",
      summary:
        "Qué garantiza ACID, qué anomalías evita cada nivel de aislamiento y cómo resolver condiciones de carrera con bloqueos o reintentos.",
      skillId: "sql",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Dos consultas correctas pueden producir datos incorrectos si se ejecutan a la vez sin las garantías adecuadas. Las **transacciones** agrupan operaciones en unidades indivisibles y los **niveles de aislamiento** definen cuánto ve cada transacción del trabajo de las demás. Entenderlos es lo que separa un sistema que funciona en la demo de uno que aguanta tráfico real.",
        },
        { type: "h2", text: "Transacciones y ACID" },
        {
          type: "code",
          lang: "sql",
          code: `BEGIN;
UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1 AND saldo >= 100;
-- la aplicación comprueba que se actualizó exactamente 1 fila
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;
INSERT INTO movimientos (origen, destino, importe) VALUES (1, 2, 100);
COMMIT;  -- o ROLLBACK si algo falla`,
          caption: "Una transferencia: todo ocurre o no ocurre nada.",
        },
        {
          type: "list",
          items: [
            "**Atomicidad:** todo o nada. Si el proceso muere a mitad, el motor deshace lo hecho.",
            "**Consistencia:** la transacción lleva la base de datos de un estado válido a otro, respetando restricciones.",
            "**Aislamiento:** las transacciones concurrentes no se pisan entre sí, en la medida que define el nivel de aislamiento.",
            "**Durabilidad:** una vez confirmada, la transacción sobrevive a una caída, gracias al registro de escritura anticipada (WAL o redo log).",
          ],
        },
        {
          type: "p",
          text: "Los `SAVEPOINT` permiten deshacer parte de una transacción sin abandonarla entera, útil en procesos por lotes donde un error en un elemento no debe tirar todo el trabajo.",
        },
        { type: "h2", text: "Anomalías de concurrencia" },
        {
          type: "list",
          items: [
            "**Lectura sucia:** lees datos que otra transacción aún no ha confirmado (y que quizá deshaga).",
            "**Lectura no repetible:** lees la misma fila dos veces y obtienes valores distintos porque otra transacción la modificó y confirmó entre medias.",
            "**Lectura fantasma:** repites una consulta con filtro y aparecen o desaparecen filas.",
            "**Actualización perdida:** dos transacciones leen un valor, ambas calculan uno nuevo y la segunda escritura pisa la primera.",
            "**Escritura sesgada (write skew):** dos transacciones leen el mismo estado, toman decisiones compatibles por separado y juntas rompen una regla, como dos médicos que se dan de baja de la guardia a la vez dejando el turno vacío.",
          ],
        },
        { type: "h2", text: "Niveles de aislamiento" },
        {
          type: "code",
          lang: "text",
          code: `Nivel             | Sucia | No repetible | Fantasma
------------------+-------+--------------+---------
READ UNCOMMITTED  |  sí   |     sí       |   sí
READ COMMITTED    |  no   |     sí       |   sí
REPEATABLE READ   |  no   |     no       |   sí*
SERIALIZABLE      |  no   |     no       |   no

* PostgreSQL no permite fantasmas en REPEATABLE READ.`,
          caption: "Anomalías permitidas por el estándar en cada nivel.",
        },
        {
          type: "p",
          text: "PostgreSQL usa `READ COMMITTED` por defecto, MySQL con InnoDB usa `REPEATABLE READ` y SQL Server `READ COMMITTED`. Muchos motores implementan el aislamiento con **MVCC** (control de concurrencia multiversión): cada transacción ve una instantánea consistente y los lectores no bloquean a los escritores. SQLite, en cambio, serializa las escrituras: solo una transacción de escritura a la vez.",
        },
        { type: "h2", text: "Patrones para condiciones de carrera" },
        {
          type: "p",
          text: "El caso típico es **leer y luego escribir**: reservar la última plaza, descontar stock o aplicar un cupón de un solo uso. Tienes varias herramientas, de la más simple a la más general:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Actualización atómica condicional:** `UPDATE plazas SET libres = libres - 1 WHERE evento_id = 9 AND libres > 0` y comprobar que afectó a una fila. No necesita bloqueos explícitos.",
            "**Restricciones:** un `UNIQUE (evento_id, asiento)` hace imposible la doble reserva; la segunda transacción falla y la manejas.",
            "**Bloqueo pesimista:** `SELECT ... FOR UPDATE` bloquea las filas leídas hasta el fin de la transacción; los competidores esperan.",
            "**Bloqueo optimista:** una columna `version`; `UPDATE ... SET version = version + 1 WHERE id = 5 AND version = 3`. Si afecta a 0 filas, alguien se adelantó: recarga y reintenta.",
            "**SERIALIZABLE con reintentos:** el motor detecta conflictos (incluido write skew) y aborta una transacción con un error de serialización que tu código debe reintentar.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `BEGIN;
SELECT libres FROM plazas WHERE evento_id = 9 FOR UPDATE;  -- bloquea la fila
-- la aplicación verifica libres > 0
UPDATE plazas SET libres = libres - 1 WHERE evento_id = 9;
INSERT INTO reservas (evento_id, usuario_id) VALUES (9, 314);
COMMIT;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Mantén las transacciones cortas. Una transacción abierta mientras esperas una llamada HTTP externa retiene bloqueos y puede frenar a todo el sistema. Haz las llamadas externas antes o después, nunca dentro.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Los **deadlocks** ocurren cuando dos transacciones esperan cada una un bloqueo de la otra. El motor los detecta y aborta a una. Redúcelos accediendo a las filas siempre en el mismo orden (por ejemplo, por id ascendente) y reintenta la transacción abortada.",
        },
      ],
      keyTakeaways: [
        "ACID garantiza que una transacción sea atómica, consistente, aislada y durable.",
        "Cada nivel de aislamiento permite distintas anomalías; los motores difieren en su nivel por defecto.",
        "Para leer-y-escribir usa updates condicionales, UNIQUE, FOR UPDATE, versiones o SERIALIZABLE con reintentos.",
        "Transacciones cortas, sin llamadas externas y con orden de acceso consistente evitan bloqueos y deadlocks.",
      ],
    },
    {
      slug: "sql-vistas-procedimientos-y-triggers",
      title: "Vistas, vistas materializadas, procedimientos y triggers",
      summary:
        "Cuándo encapsular lógica en la base de datos con vistas, vistas materializadas, funciones, procedimientos almacenados y triggers.",
      skillId: "sql",
      level: "avanzado",
      minutes: 15,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Las bases de datos relacionales no solo guardan datos: también pueden guardar **lógica**. Vistas, funciones, procedimientos y triggers permiten encapsular consultas, reglas y automatismos junto a los datos. Bien usados simplifican y protegen; mal usados esconden comportamiento que nadie encuentra al depurar. Esta lección te da un panorama para decidir con criterio.",
        },
        { type: "h2", text: "Vistas: consultas con nombre" },
        {
          type: "p",
          text: "Una **vista** es una consulta guardada que se usa como una tabla. No almacena datos: cada vez que la consultas, el motor ejecuta su definición (y normalmente la combina con tu consulta para optimizar). Sirven para dar una interfaz estable sobre un esquema que cambia, para reutilizar lógica compleja y para limitar qué columnas o filas ve un usuario.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE VIEW v_clientes_activos AS
SELECT c.id, c.nombre, c.email,
       COUNT(p.id)      AS pedidos,
       MAX(p.creado_en) AS ultimo_pedido
FROM clientes c
JOIN pedidos p ON p.cliente_id = c.id
WHERE c.eliminado_en IS NULL
GROUP BY c.id, c.nombre, c.email;

SELECT nombre, pedidos
FROM v_clientes_activos
WHERE ultimo_pedido >= '2026-06-01';`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Las vistas son una buena herramienta de seguridad: da permisos sobre la vista y no sobre la tabla base, y el equipo de analítica verá solo las columnas no sensibles.",
        },
        {
          type: "p",
          text: "Las vistas simples (una sola tabla, sin agregados ni `DISTINCT`) suelen ser **actualizables**: puedes hacer `UPDATE` sobre ellas y el cambio llega a la tabla base. Con `WITH CHECK OPTION` el motor rechaza escrituras que dejarían la fila fuera de la vista, por ejemplo marcar como eliminado un cliente a través de `v_clientes_activos`. Las vistas con joins o agregados no son actualizables directamente; en PostgreSQL y SQLite puedes usar triggers `INSTEAD OF` para definir qué significa escribir en ellas, aunque suele ser más claro escribir en las tablas.",
        },
        { type: "h2", text: "Vistas materializadas" },
        {
          type: "p",
          text: "Una **vista materializada** sí guarda el resultado en disco. Consultarla es tan rápido como leer una tabla, pero los datos están congelados hasta que la refrescas. Son ideales para dashboards y agregados costosos que pueden tener unos minutos de retraso.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- PostgreSQL
CREATE MATERIALIZED VIEW mv_ventas_diarias AS
SELECT date_trunc('day', creado_en) AS dia, SUM(total) AS ventas
FROM pedidos
GROUP BY 1;

CREATE UNIQUE INDEX ON mv_ventas_diarias (dia);

-- Refresca sin bloquear las lecturas (requiere el índice único)
REFRESH MATERIALIZED VIEW CONCURRENTLY mv_ventas_diarias;`,
        },
        {
          type: "p",
          text: "No todos los motores las tienen: MySQL y SQLite no ofrecen vistas materializadas nativas, y se emulan con una tabla que un proceso programado recalcula. SQL Server ofrece vistas indexadas, que se mantienen al día automáticamente con ciertas restricciones.",
        },
        { type: "h2", text: "Funciones y procedimientos almacenados" },
        {
          type: "p",
          text: "Las **funciones** devuelven un valor o una tabla y pueden usarse dentro de consultas. Los **procedimientos** se invocan con `CALL` y pueden gestionar transacciones. Cada motor tiene su lenguaje: PL/pgSQL en PostgreSQL, T-SQL en SQL Server, PL/SQL en Oracle. SQLite no tiene procedimientos: la lógica vive en la aplicación, que puede registrar funciones propias en el driver.",
        },
        {
          type: "list",
          items: [
            "**A favor:** menos viajes de red para operaciones con muchos pasos, lógica cerca de los datos, un punto único para reglas críticas.",
            "**En contra:** más difíciles de versionar, probar y depurar; acoplan la lógica al motor; escalar la base de datos es más caro que escalar servidores de aplicación.",
            "**Criterio habitual en 2026:** lógica de negocio en la aplicación; en la base, lo que protege la integridad o necesita estar junto a los datos por rendimiento.",
          ],
        },
        { type: "h2", text: "Triggers" },
        {
          type: "p",
          text: "Un **trigger** ejecuta código automáticamente antes o después de un `INSERT`, `UPDATE` o `DELETE`. Son útiles para auditoría, mantener columnas derivadas o imponer reglas que una restricción no puede expresar. El siguiente ejemplo, en sintaxis de SQLite, registra cada cambio de precio.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE historial_precios (
  producto_id   INTEGER NOT NULL,
  precio_antes  REAL,
  precio_despues REAL,
  cambiado_en   TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER trg_auditar_precio
AFTER UPDATE OF precio ON productos
WHEN OLD.precio IS NOT NEW.precio
BEGIN
  INSERT INTO historial_precios (producto_id, precio_antes, precio_despues)
  VALUES (NEW.id, OLD.precio, NEW.precio);
END;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los triggers son lógica invisible: quien lee el código de la aplicación no sabe que un `UPDATE` dispara otras escrituras. Documéntalos, mantenlos simples, evita cadenas de triggers que disparan otros triggers y nunca hagas llamadas externas desde ellos.",
        },
      ],
      keyTakeaways: [
        "Una vista es una consulta con nombre sin datos propios; útil para reutilizar lógica y restringir acceso.",
        "Una vista materializada guarda el resultado y debe refrescarse; ideal para agregados costosos.",
        "Procedimientos y funciones acercan la lógica a los datos a cambio de portabilidad y facilidad de prueba.",
        "Los triggers automatizan auditoría y reglas, pero son lógica oculta: úsalos con moderación.",
      ],
    },

    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "sql-patrones-de-modelado-y-migraciones",
      title: "Patrones de modelado y migraciones en producción",
      summary:
        "Borrado lógico, auditoría, multi-tenant, jerarquías, dinero y fechas, y cómo cambiar un esquema en producción sin tiempo de inactividad.",
      skillId: "sql",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Las formas normales te dan una base, pero los sistemas reales enfrentan problemas recurrentes: borrar sin perder historial, separar los datos de cada cliente, guardar dinero sin errores de redondeo o cambiar una columna en una tabla de cien millones de filas mientras recibe tráfico. Esta lección reúne los patrones que la industria usa a diario.",
        },
        { type: "h2", text: "Tipos de datos que evitan bugs" },
        {
          type: "list",
          items: [
            "**Dinero:** nunca `FLOAT` ni `REAL`; `0.1 + 0.2` no es `0.3` en coma flotante. Usa `NUMERIC(12, 2)` o guarda enteros en la unidad mínima (céntimos) junto con la moneda.",
            "**Fechas:** guarda instantes en UTC con un tipo con zona (`TIMESTAMPTZ` en PostgreSQL) y convierte a la hora local al mostrar. En SQLite, texto ISO-8601 o segundos Unix.",
            "**Identificadores:** enteros autoincrementales son compactos y rápidos; los UUID permiten generar ids en el cliente y no revelan volumen. Prefiere UUIDv7, que es ordenable por tiempo y no fragmenta los índices como UUIDv4.",
            "**Enumeraciones:** un `CHECK (estado IN (...))` o una tabla de referencia; las tablas son más fáciles de ampliar.",
          ],
        },
        { type: "h2", text: "Borrado lógico y auditoría" },
        {
          type: "p",
          text: "El **borrado lógico** (soft delete) marca la fila con `eliminado_en` en lugar de borrarla. Permite deshacer y conserva historial, pero cada consulta debe filtrar `eliminado_en IS NULL`, las restricciones `UNIQUE` deben ser parciales y los datos personales siguen ahí, lo que choca con el derecho al olvido. Para auditoría completa, una tabla de historial alimentada por triggers o por la aplicación guarda quién cambió qué y cuándo.",
        },
        {
          type: "code",
          lang: "sql",
          code: `ALTER TABLE clientes ADD COLUMN eliminado_en TIMESTAMPTZ;

-- El email solo debe ser único entre los clientes no eliminados
CREATE UNIQUE INDEX uq_clientes_email_vivos
  ON clientes (email) WHERE eliminado_en IS NULL;

CREATE VIEW clientes_vivos AS
SELECT * FROM clientes WHERE eliminado_en IS NULL;`,
        },
        { type: "h2", text: "Multi-tenant: datos de varios clientes" },
        {
          type: "p",
          text: "En un SaaS cada empresa cliente (tenant) solo debe ver sus datos. Las opciones van de una base por tenant (máximo aislamiento, operación costosa), a un esquema por tenant, a tablas compartidas con una columna `tenant_id` (lo más común). Con tablas compartidas, `tenant_id` debe ser parte de las claves e índices, y conviene que la base lo haga cumplir: PostgreSQL ofrece **Row Level Security** para filtrar automáticamente por el tenant de la sesión.",
        },
        {
          type: "code",
          lang: "sql",
          code: `ALTER TABLE facturas ENABLE ROW LEVEL SECURITY;

CREATE POLICY aislamiento_tenant ON facturas
  USING (tenant_id = current_setting('app.tenant_id')::bigint);

-- La aplicación, al inicio de cada transacción:
SET LOCAL app.tenant_id = '42';`,
          caption: "Row Level Security en PostgreSQL como segunda barrera contra fugas entre tenants.",
        },
        { type: "h2", text: "Jerarquías y datos flexibles" },
        {
          type: "p",
          text: "Para árboles (categorías, comentarios anidados) la **lista de adyacencia** (`padre_id`) es simple y se recorre con `WITH RECURSIVE`. Si las lecturas de subárboles son muy frecuentes, una **closure table** guarda todos los pares ancestro-descendiente y las convierte en un join simple, a cambio de escrituras más complejas. Para atributos variables, una columna `JSON`/`JSONB` es razonable cuando no necesitas integridad referencial sobre esos campos; evita el antipatrón EAV (entidad-atributo-valor) genérico, que hace casi imposible consultar y validar.",
        },
        { type: "h2", text: "Migraciones sin tiempo de inactividad" },
        {
          type: "p",
          text: "Los cambios de esquema se versionan como código con herramientas como Flyway, Liquibase, Alembic, Prisma Migrate o las de tu framework. En producción, la regla es **expandir y contraer**: nunca hagas un cambio que rompa la versión de la aplicación que sigue corriendo durante el despliegue.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Expandir:** añade la columna nueva como nula o con un valor por defecto barato. No renombres ni borres todavía.",
            "**Escribir en ambas:** despliega código que escribe en la columna vieja y en la nueva.",
            "**Rellenar:** copia los datos históricos por lotes pequeños para no bloquear la tabla ni saturar la replicación.",
            "**Leer de la nueva:** despliega código que lee de la columna nueva.",
            "**Contraer:** cuando nada usa la columna vieja, elimínala en una migración posterior.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un `ALTER TABLE` que reescribe la tabla o un `UPDATE` masivo en una sola transacción puede bloquear escrituras durante minutos. Prueba cada migración contra una copia con datos de tamaño real y define un `lock_timeout` para que falle rápido en lugar de encolar a todo el tráfico detrás.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Cada migración debe ser pequeña, idempotente cuando sea posible y revisada como cualquier otro código. Una migración que no puedes revertir merece un plan de respaldo escrito antes de ejecutarla.",
        },
      ],
      keyTakeaways: [
        "Dinero en NUMERIC o enteros, fechas en UTC y UUIDv7 o enteros como identificadores.",
        "El borrado lógico exige filtros e índices únicos parciales y no sustituye al borrado real de datos personales.",
        "En multi-tenant, tenant_id va en claves e índices y Row Level Security añade una segunda barrera.",
        "Cambia esquemas en producción con expandir y contraer, rellenos por lotes y migraciones probadas.",
      ],
    },
    {
      slug: "sql-inyeccion-sql-y-seguridad",
      title: "Inyección SQL y seguridad de bases de datos",
      summary:
        "Cómo funciona la inyección SQL, por qué las consultas parametrizadas la evitan y cómo aplicar mínimo privilegio, cifrado y auditoría.",
      skillId: "sql",
      level: "avanzado",
      minutes: 17,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La inyección SQL lleva más de veinticinco años en las listas de vulnerabilidades más graves y sigue apareciendo cada semana en aplicaciones nuevas. La causa siempre es la misma: construir una consulta **concatenando** texto que viene del usuario. La buena noticia es que la defensa principal es sencilla, y el resto son capas que limitan el daño si algo falla.",
        },
        { type: "h2", text: "Cómo funciona un ataque" },
        {
          type: "code",
          lang: "python",
          code: `# VULNERABLE: nunca hagas esto
email = request.form["email"]
sql = f"SELECT id, nombre FROM usuarios WHERE email = '{email}'"
cursor.execute(sql)

# Si el atacante envía:   ' OR '1'='1
# la consulta resultante es:
# SELECT id, nombre FROM usuarios WHERE email = '' OR '1'='1'
# y devuelve TODOS los usuarios.`,
        },
        {
          type: "p",
          text: "El problema es que los datos del usuario se interpretan como **código SQL**. Con la misma técnica un atacante puede saltarse un login, leer otras tablas con `UNION SELECT`, extraer datos bit a bit con consultas que tardan más o menos (inyección ciega por tiempo) o, si el driver permite varias sentencias, modificar o borrar datos.",
        },
        { type: "h2", text: "La defensa: consultas parametrizadas" },
        {
          type: "p",
          text: "Con una **consulta parametrizada** (prepared statement), el texto SQL y los valores viajan por separado. El motor analiza la consulta con marcadores de posición y después recibe los valores como datos, que nunca pueden alterar la estructura de la consulta. No importa qué comillas o palabras clave contengan.",
        },
        {
          type: "code",
          lang: "python",
          code: `# Python (sqlite3 / psycopg): el driver envía el valor aparte
cursor.execute(
    "SELECT id, nombre FROM usuarios WHERE email = ?",   # psycopg usa %s
    (email,),
)`,
        },
        {
          type: "code",
          lang: "typescript",
          code: `// Node.js con node-postgres
const { rows } = await pool.query(
  "SELECT id, nombre FROM usuarios WHERE email = $1 AND tenant_id = $2",
  [email, tenantId],
);`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Escapar comillas a mano no es una defensa fiable: depende de la codificación, del motor y de no olvidarte nunca. Los ORM protegen sus métodos normales, pero los métodos de SQL crudo (`raw`, `query`, `literal`) vuelven a ser vulnerables si concatenas.",
        },
        { type: "h2", text: "Lo que no se puede parametrizar" },
        {
          type: "p",
          text: "Los parámetros sustituyen **valores**, no identificadores. Nombres de tabla o columna, la dirección de un `ORDER BY` o una lista de columnas no pueden ir como parámetros. Si dependen del usuario, valídalos contra una **lista blanca** fija definida en tu código.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `const COLUMNAS_ORDEN = { fecha: "creado_en", total: "total", cliente: "cliente_id" } as const;

function ordenar(clave: string, desc: boolean): string {
  const columna = COLUMNAS_ORDEN[clave as keyof typeof COLUMNAS_ORDEN] ?? "creado_en";
  return \`ORDER BY \${columna} \${desc ? "DESC" : "ASC"}, id\`;
}`,
          caption: "El usuario elige una clave; el SQL solo contiene valores que tú escribiste.",
        },
        {
          type: "p",
          text: "Para listas de longitud variable en `IN`, genera un marcador por elemento (`IN (?, ?, ?)`) o usa los mecanismos del driver, como `= ANY($1)` con un array en PostgreSQL. El patrón `LIKE` también es un valor: parametrízalo y, si no quieres que el usuario use comodines, escapa `%` y `_` con una cláusula `ESCAPE`.",
        },
        { type: "h2", text: "Defensa en profundidad" },
        {
          type: "list",
          items: [
            "**Mínimo privilegio:** la aplicación se conecta con un usuario que solo puede hacer DML en sus tablas; nada de superusuario ni de permisos para `DROP`. Las migraciones usan otro usuario.",
            "**Secretos fuera del código:** credenciales en un gestor de secretos o variables de entorno, rotadas periódicamente; nunca en el repositorio.",
            "**Cifrado:** TLS en la conexión entre aplicación y base, cifrado en reposo de discos y copias de seguridad, y hashing con Argon2id o bcrypt para contraseñas (nunca cifrado reversible ni MD5).",
            "**Errores discretos:** no muestres al usuario mensajes de error de la base; revelan estructura y facilitan la inyección.",
            "**Red:** la base no debe ser accesible desde internet; solo desde la red privada de la aplicación.",
            "**Auditoría y copias:** registra accesos administrativos y prueba la restauración de backups, no solo su creación.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Añade a tu CI un analizador estático (Semgrep, CodeQL o el linter de tu lenguaje) con reglas que detecten SQL construido con concatenación o interpolación. Es barato y atrapa el error antes de la revisión humana.",
        },
      ],
      keyTakeaways: [
        "La inyección SQL ocurre al concatenar datos del usuario en el texto de la consulta.",
        "Las consultas parametrizadas separan código y datos y son la defensa principal.",
        "Identificadores y direcciones de orden no se parametrizan: valídalos con listas blancas.",
        "Mínimo privilegio, TLS, secretos gestionados y errores discretos limitan el daño si algo falla.",
      ],
    },
  ],
};

export default track;
