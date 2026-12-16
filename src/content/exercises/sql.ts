import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  {
    id: "sql-catalogo-filtrado-y-orden",
    skillId: "sql",
    kind: "sql",
    language: "sql",
    title: "Catálogo filtrado con NULL y orden",
    difficulty: 1,
    minutes: 10,
    prompt: [
      { type: "p", text: "La tabla `productos` tiene `id`, `nombre`, `categoria`, `precio` y `stock` (el `stock` puede ser `NULL` si aún no se ha hecho inventario)." },
      { type: "p", text: "Devuelve `nombre` y `precio` de los productos de la categoría `'libros'` con precio entre 10 y 50 (ambos incluidos) que **no estén agotados**. Un producto está agotado solo si su `stock` es 0; los de stock desconocido (`NULL`) deben aparecer. Ordena por `precio` descendente y, a igual precio, por `nombre` ascendente." },
      { type: "code", lang: "text", code: `nombre          | precio
----------------+-------
SQL avanzado    | 45.0
Bases de datos  | 30.0
...` },
      { type: "callout", tone: "warning", text: "Recuerda que `stock <> 0` es desconocido cuando `stock` es `NULL`." },
    ],
    hints: ["Usa `BETWEEN` para el rango de precio.", "Combina `stock <> 0 OR stock IS NULL`, o usa `COALESCE(stock, 1) <> 0`."],
    schema: `CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, categoria TEXT NOT NULL, precio REAL NOT NULL, stock INTEGER);
INSERT INTO productos VALUES
 (1,'SQL avanzado','libros',45,3),
 (2,'Bases de datos','libros',30,NULL),
 (3,'Aprende SQL','libros',30,0),
 (4,'Algoritmos','libros',60,5),
 (5,'Teclado','hardware',25,10),
 (6,'Modelado','libros',10,2),
 (7,'Cuaderno','libros',9.99,50);`,
    starterCode: `SELECT nombre, precio
FROM productos
WHERE categoria = 'libros';
`,
    solution: `SELECT nombre, precio
FROM productos
WHERE categoria = 'libros'
  AND precio BETWEEN 10 AND 50
  AND (stock <> 0 OR stock IS NULL)
ORDER BY precio DESC, nombre ASC;
`,
    tests: [
      { name: "datos base", expected: { columns: ["nombre", "precio"], rows: [["SQL avanzado", 45], ["Bases de datos", 30], ["Modelado", 10]] }, ordered: true },
      { name: "se repone stock", setup: "UPDATE productos SET stock = 4 WHERE id = 3;", expected: { rows: [["SQL avanzado", 45], ["Aprende SQL", 30], ["Bases de datos", 30], ["Modelado", 10]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "extremo superior incluido", setup: "INSERT INTO productos VALUES (8,'Ventanas','libros',50,NULL);", expected: { rows: [["Ventanas", 50], ["SQL avanzado", 45], ["Bases de datos", 30], ["Modelado", 10]] }, ordered: true },
      { name: "todo agotado", setup: "UPDATE productos SET stock = 0;", expected: { rows: [] }, ordered: true },
      { name: "empates por nombre con acentos", setup: "INSERT INTO productos VALUES (9,'Índices','libros',10,NULL),(10,'Ajustes','libros',10,1);", expected: { rows: [["SQL avanzado", 45], ["Bases de datos", 30], ["Ajustes", 10], ["Modelado", 10], ["Índices", 10]] }, ordered: true },
      { name: "otra categoría no cuenta", setup: "UPDATE productos SET categoria = 'hardware' WHERE id IN (1,2);", expected: { rows: [["Modelado", 10]] }, ordered: true },
    ],
  },
  {
    id: "sql-clientes-sin-pedidos-recientes",
    skillId: "sql",
    kind: "sql",
    language: "sql",
    title: "Clientes sin pedidos recientes (anti join)",
    difficulty: 2,
    minutes: 12,
    prompt: [
      { type: "p", text: "Marketing quiere reactivar a los clientes que **no han hecho ningún pedido desde el `2026-06-01`** (inclusive), incluidos los que nunca compraron." },
      { type: "p", text: "Devuelve `nombre` y `ultimo_pedido` (la fecha `creado_en` de su pedido más reciente, o `NULL` si nunca compró), ordenados por `nombre`." },
      { type: "code", lang: "text", code: `nombre | ultimo_pedido
-------+--------------
Beto   | 2026-03-15
Dani   | NULL` },
      { type: "callout", tone: "tip", text: "Ojo con `NOT IN` si la subconsulta puede devolver `NULL`: hay pedidos sin cliente asignado." },
    ],
    hints: ["`NOT EXISTS` con una subconsulta correlacionada filtra a quienes tienen pedidos recientes.", "Un `LEFT JOIN` a pedidos con `MAX(creado_en)` da la última fecha."],
    schema: `CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id), creado_en TEXT NOT NULL, total REAL NOT NULL);
INSERT INTO clientes VALUES (1,'Ana'),(2,'Beto'),(3,'Caro'),(4,'Dani');
INSERT INTO pedidos VALUES
 (1,1,'2026-07-10',50),(2,1,'2026-02-01',20),
 (3,2,'2026-03-15',35),(4,2,'2026-01-20',10),
 (5,3,'2026-06-01',12),
 (6,NULL,'2026-08-01',99);`,
    starterCode: `SELECT c.nombre
FROM clientes c
WHERE c.id NOT IN (SELECT cliente_id FROM pedidos WHERE creado_en >= '2026-06-01')
ORDER BY c.nombre;
`,
    solution: `SELECT c.nombre,
       MAX(p.creado_en) AS ultimo_pedido
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
WHERE NOT EXISTS (
  SELECT 1 FROM pedidos r
  WHERE r.cliente_id = c.id AND r.creado_en >= '2026-06-01'
)
GROUP BY c.id, c.nombre
ORDER BY c.nombre;
`,
    tests: [
      { name: "datos base", expected: { columns: ["nombre", "ultimo_pedido"], rows: [["Beto", "2026-03-15"], ["Dani", null]] }, ordered: true },
      { name: "Beto vuelve a comprar", setup: "INSERT INTO pedidos VALUES (7,2,'2026-09-09',5);", expected: { rows: [["Dani", null]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "sin pedidos en absoluto", setup: "DELETE FROM pedidos;", expected: { rows: [["Ana", null], ["Beto", null], ["Caro", null], ["Dani", null]] }, ordered: true },
      { name: "todos compraron hace poco", setup: "INSERT INTO pedidos VALUES (8,2,'2026-10-01',1),(9,4,'2026-11-11',1);", expected: { rows: [] }, ordered: true },
      { name: "un día antes del corte no cuenta", setup: "UPDATE pedidos SET creado_en = '2026-05-31' WHERE id = 5;", expected: { rows: [["Beto", "2026-03-15"], ["Caro", "2026-05-31"], ["Dani", null]] }, ordered: true },
      { name: "pedidos huérfanos no afectan", setup: "INSERT INTO pedidos VALUES (10,NULL,'2026-01-01',3);", expected: { rows: [["Beto", "2026-03-15"], ["Dani", null]] }, ordered: true },
    ],
  },
  {
    id: "sql-reporte-mensual-por-canal",
    skillId: "sql",
    kind: "sql",
    language: "sql",
    title: "Reporte mensual con agregación condicional",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "La tabla `pedidos` tiene `creado_en` (texto `YYYY-MM-DD`), `canal` (`'web'` o `'app'`), `estado` y `total`." },
      { type: "p", text: "Para cada mes (`mes` con formato `YYYY-MM`) devuelve: `pagados` (número de pedidos con estado `'pagado'`), `ventas_web` y `ventas_app` (suma de `total` de los pedidos **pagados** de cada canal, 0 si no hay, redondeada a 2 decimales). Incluye solo los meses con **al menos 2 pedidos pagados** y ordena por `mes`." },
      { type: "code", lang: "text", code: `mes     | pagados | ventas_web | ventas_app
--------+---------+------------+-----------
2026-01 | 3       | 30.5       | 20.0` },
    ],
    hints: ["`strftime('%Y-%m', creado_en)` extrae el mes en SQLite.", "`SUM(CASE WHEN ... THEN total ELSE 0 END)` y un `HAVING` sobre el conteo de pagados."],
    schema: `CREATE TABLE pedidos (id INTEGER PRIMARY KEY, creado_en TEXT NOT NULL, canal TEXT NOT NULL, estado TEXT NOT NULL, total REAL NOT NULL);
INSERT INTO pedidos VALUES
 (1,'2026-01-03','web','pagado',10.25),
 (2,'2026-01-10','web','pagado',20.25),
 (3,'2026-01-15','app','pagado',20),
 (4,'2026-01-20','app','cancelado',99),
 (5,'2026-02-02','web','pagado',15),
 (6,'2026-02-09','app','cancelado',5),
 (7,'2026-03-01','app','pagado',7.5),
 (8,'2026-03-30','app','pagado',2.5);`,
    starterCode: `SELECT strftime('%Y-%m', creado_en) AS mes,
       COUNT(*) AS pagados
FROM pedidos
GROUP BY mes
ORDER BY mes;
`,
    solution: `SELECT strftime('%Y-%m', creado_en) AS mes,
       COUNT(*) AS pagados,
       ROUND(SUM(CASE WHEN canal = 'web' THEN total ELSE 0 END), 2) AS ventas_web,
       ROUND(SUM(CASE WHEN canal = 'app' THEN total ELSE 0 END), 2) AS ventas_app
FROM pedidos
WHERE estado = 'pagado'
GROUP BY mes
HAVING COUNT(*) >= 2
ORDER BY mes;
`,
    tests: [
      { name: "datos base", expected: { columns: ["mes", "pagados", "ventas_web", "ventas_app"], rows: [["2026-01", 3, 30.5, 20], ["2026-03", 2, 0, 10]] }, ordered: true },
      { name: "febrero llega a 2", setup: "INSERT INTO pedidos VALUES (9,'2026-02-28','app','pagado',4.333);", expected: { rows: [["2026-01", 3, 30.5, 20], ["2026-02", 2, 15, 4.33], ["2026-03", 2, 0, 10]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "cancelados no cuentan para el umbral", setup: "INSERT INTO pedidos VALUES (10,'2026-02-10','web','cancelado',1),(11,'2026-02-11','web','cancelado',1);", expected: { rows: [["2026-01", 3, 30.5, 20], ["2026-03", 2, 0, 10]] }, ordered: true },
      { name: "sin pedidos pagados", setup: "UPDATE pedidos SET estado = 'cancelado';", expected: { rows: [] }, ordered: true },
      { name: "cambio de año", setup: "INSERT INTO pedidos VALUES (12,'2025-12-31','web','pagado',1),(13,'2025-12-01','web','pagado',2);", expected: { rows: [["2025-12", 2, 3, 0], ["2026-01", 3, 30.5, 20], ["2026-03", 2, 0, 10]] }, ordered: true },
    ],
  },
  {
    id: "sql-upsert-de-inventario",
    skillId: "sql",
    kind: "sql",
    language: "sql",
    title: "Upsert de inventario",
    difficulty: 2,
    minutes: 12,
    prompt: [
      { type: "p", text: "Llega un lote de reposición en la tabla `entrada(sku, cantidad)`. Actualiza `inventario(sku, stock, actualizado)`:" },
      {
        type: "list",
        items: [
          "Si el `sku` ya existe, **suma** la cantidad al `stock` y pon `actualizado = 1`.",
          "Si no existe, **inserta** la fila con `stock = cantidad` y `actualizado = 1`.",
          "Un mismo `sku` puede aparecer varias veces en `entrada`: suma todas sus cantidades.",
          "Los productos que no están en `entrada` no se tocan.",
        ],
      },
      { type: "p", text: "Escribe solo las sentencias de modificación; el test consulta `inventario` ordenado por `sku` después de tu código." },
      { type: "callout", tone: "tip", text: "En SQLite, `INSERT ... SELECT ... ON CONFLICT` necesita un `WHERE true` después del `FROM` para evitar una ambigüedad del parser." },
    ],
    hints: ["Agrupa `entrada` por `sku` antes de insertar.", "`ON CONFLICT (sku) DO UPDATE SET stock = inventario.stock + excluded.stock`."],
    schema: `CREATE TABLE inventario (sku TEXT PRIMARY KEY, stock INTEGER NOT NULL CHECK (stock >= 0), actualizado INTEGER NOT NULL DEFAULT 0);
CREATE TABLE entrada (sku TEXT NOT NULL, cantidad INTEGER NOT NULL);
INSERT INTO inventario (sku, stock) VALUES ('A-1', 5), ('B-2', 0), ('C-3', 7);
INSERT INTO entrada VALUES ('A-1', 3), ('D-4', 10), ('A-1', 2);`,
    starterCode: `UPDATE inventario
SET stock = stock + (SELECT cantidad FROM entrada WHERE entrada.sku = inventario.sku)
WHERE sku IN (SELECT sku FROM entrada);
`,
    solution: `INSERT INTO inventario (sku, stock, actualizado)
SELECT sku, SUM(cantidad), 1
FROM entrada
WHERE true
GROUP BY sku
ON CONFLICT (sku) DO UPDATE
SET stock = inventario.stock + excluded.stock,
    actualizado = 1;
`,
    tests: [
      { name: "datos base", verify: "SELECT sku, stock, actualizado FROM inventario ORDER BY sku;", expected: { columns: ["sku", "stock", "actualizado"], rows: [["A-1", 10, 1], ["B-2", 0, 0], ["C-3", 7, 0], ["D-4", 10, 1]] }, ordered: true },
      { name: "entrada vacía", setup: "DELETE FROM entrada;", verify: "SELECT sku, stock, actualizado FROM inventario ORDER BY sku;", expected: { rows: [["A-1", 5, 0], ["B-2", 0, 0], ["C-3", 7, 0]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "solo productos existentes", setup: "DELETE FROM entrada; INSERT INTO entrada VALUES ('B-2', 4), ('C-3', 1);", verify: "SELECT sku, stock, actualizado FROM inventario ORDER BY sku;", expected: { rows: [["A-1", 5, 0], ["B-2", 4, 1], ["C-3", 8, 1]] }, ordered: true },
      { name: "nuevo repetido tres veces", setup: "DELETE FROM entrada; INSERT INTO entrada VALUES ('Z-9', 1), ('Z-9', 1), ('Z-9', 1);", verify: "SELECT sku, stock, actualizado FROM inventario ORDER BY sku;", expected: { rows: [["A-1", 5, 0], ["B-2", 0, 0], ["C-3", 7, 0], ["Z-9", 3, 1]] }, ordered: true },
      { name: "no duplica filas", verify: "SELECT COUNT(*), SUM(stock) FROM inventario;", expected: { rows: [[4, 27]] } },
    ],
  },
  {
    id: "sql-top-vendedores-por-region",
    skillId: "sql",
    kind: "sql",
    language: "sql",
    title: "Top 2 vendedores por región con empates",
    difficulty: 3,
    minutes: 20,
    prompt: [
      { type: "p", text: "La tabla `ventas(id, vendedor, region, importe)` registra cada venta. Para cada región, devuelve los vendedores cuyo importe total esté entre los **dos mejores totales** de esa región. Si hay empate en el total, todos los empatados comparten puesto y no se deja hueco (si dos empatan en el primer puesto, el siguiente total distinto es el puesto 2)." },
      { type: "p", text: "Columnas: `region`, `vendedor`, `total` (suma de `importe`), `puesto`. Orden: `region`, `puesto`, `vendedor`." },
      { type: "code", lang: "text", code: `region | vendedor | total | puesto
-------+----------+-------+-------
norte  | Lía      | 500   | 1
norte  | Marcos   | 300   | 2
...` },
      { type: "callout", tone: "info", text: "Necesitas agregar primero y rankear después: una función de ventana sobre el resultado de un `GROUP BY`." },
    ],
    hints: ["Calcula los totales por región y vendedor en una CTE.", "`DENSE_RANK() OVER (PARTITION BY region ORDER BY total DESC)` y filtra fuera de la CTE."],
    schema: `CREATE TABLE ventas (id INTEGER PRIMARY KEY, vendedor TEXT NOT NULL, region TEXT NOT NULL, importe INTEGER NOT NULL);
INSERT INTO ventas (vendedor, region, importe) VALUES
 ('Lía','norte',300),('Lía','norte',200),
 ('Marcos','norte',300),
 ('Nora','norte',100),
 ('Óscar','sur',400),
 ('Pía','sur',150),('Pía','sur',250),
 ('Quim','sur',350),
 ('Rut','sur',50);`,
    starterCode: `SELECT region, vendedor, SUM(importe) AS total
FROM ventas
GROUP BY region, vendedor
ORDER BY region, total DESC
LIMIT 2;
`,
    solution: `WITH totales AS (
  SELECT region, vendedor, SUM(importe) AS total
  FROM ventas
  GROUP BY region, vendedor
),
ranking AS (
  SELECT region, vendedor, total,
         DENSE_RANK() OVER (PARTITION BY region ORDER BY total DESC) AS puesto
  FROM totales
)
SELECT region, vendedor, total, puesto
FROM ranking
WHERE puesto <= 2
ORDER BY region, puesto, vendedor;
`,
    tests: [
      { name: "datos base", expected: { columns: ["region", "vendedor", "total", "puesto"], rows: [["norte", "Lía", 500, 1], ["norte", "Marcos", 300, 2], ["sur", "Pía", 400, 1], ["sur", "Óscar", 400, 1], ["sur", "Quim", 350, 2]] }, ordered: true },
      { name: "una sola región", setup: "DELETE FROM ventas WHERE region = 'sur';", expected: { rows: [["norte", "Lía", 500, 1], ["norte", "Marcos", 300, 2]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "empate en segundo puesto", setup: "INSERT INTO ventas (vendedor, region, importe) VALUES ('Nora','norte',200);", expected: { rows: [["norte", "Lía", 500, 1], ["norte", "Marcos", 300, 2], ["norte", "Nora", 300, 2], ["sur", "Pía", 400, 1], ["sur", "Óscar", 400, 1], ["sur", "Quim", 350, 2]] }, ordered: true },
      { name: "región con un solo vendedor", setup: "INSERT INTO ventas (vendedor, region, importe) VALUES ('Sol','este',10),('Sol','este',5);", expected: { rows: [["este", "Sol", 15, 1], ["norte", "Lía", 500, 1], ["norte", "Marcos", 300, 2], ["sur", "Pía", 400, 1], ["sur", "Óscar", 400, 1], ["sur", "Quim", 350, 2]] }, ordered: true },
      { name: "sin ventas", setup: "DELETE FROM ventas;", expected: { rows: [] }, ordered: true },
      { name: "todos empatados", setup: "DELETE FROM ventas; INSERT INTO ventas (vendedor, region, importe) VALUES ('A','x',1),('B','x',1),('C','x',1);", expected: { rows: [["x", "A", 1, 1], ["x", "B", 1, 1], ["x", "C", 1, 1]] }, ordered: true },
    ],
  },
  {
    id: "sql-organigrama-recursivo",
    skillId: "sql",
    kind: "sql",
    language: "sql",
    title: "Equipo completo de un responsable (CTE recursiva)",
    difficulty: 3,
    minutes: 20,
    prompt: [
      { type: "p", text: "La tabla `empleados(id, nombre, jefe_id)` forma un organigrama. La tabla `consulta(jefe)` contiene **un único id**: el responsable cuyo equipo quieres listar." },
      { type: "p", text: "Devuelve todos sus subordinados directos e indirectos (sin incluirlo a él) con `nombre` y `nivel` (1 para los directos, 2 para los de sus directos, etc.). Ordena por `nivel` y luego por `nombre`." },
      { type: "code", lang: "text", code: `nombre | nivel
-------+------
Bea    | 1
Ciro   | 1
Dora   | 2` },
      { type: "callout", tone: "warning", text: "Lee el id desde la tabla `consulta`: los tests cambian el responsable, así que no lo escribas fijo en la consulta." },
    ],
    hints: ["El caso base son los empleados cuyo `jefe_id` es el id de `consulta`, con nivel 1.", "El paso recursivo une `empleados` con la CTE por `e.jefe_id = cte.id` y suma 1 al nivel."],
    schema: `CREATE TABLE empleados (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, jefe_id INTEGER REFERENCES empleados(id));
CREATE TABLE consulta (jefe INTEGER NOT NULL);
INSERT INTO empleados VALUES
 (1,'Alba',NULL),
 (2,'Bea',1),(3,'Ciro',1),
 (4,'Dora',2),(5,'Eloy',2),
 (6,'Fede',4),
 (7,'Gala',3),
 (8,'Hugo',NULL),(9,'Iris',8);
INSERT INTO consulta VALUES (1);`,
    starterCode: `SELECT e.nombre, 1 AS nivel
FROM empleados e
WHERE e.jefe_id = (SELECT jefe FROM consulta)
ORDER BY nivel, nombre;
`,
    solution: `WITH RECURSIVE equipo(id, nombre, nivel) AS (
  SELECT e.id, e.nombre, 1
  FROM empleados e
  WHERE e.jefe_id = (SELECT jefe FROM consulta)
  UNION ALL
  SELECT e.id, e.nombre, eq.nivel + 1
  FROM empleados e
  JOIN equipo eq ON e.jefe_id = eq.id
)
SELECT nombre, nivel
FROM equipo
ORDER BY nivel, nombre;
`,
    tests: [
      { name: "desde la dirección", expected: { columns: ["nombre", "nivel"], rows: [["Bea", 1], ["Ciro", 1], ["Dora", 2], ["Eloy", 2], ["Gala", 2], ["Fede", 3]] }, ordered: true },
      { name: "desde Bea", setup: "UPDATE consulta SET jefe = 2;", expected: { rows: [["Dora", 1], ["Eloy", 1], ["Fede", 2]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "sin subordinados", setup: "UPDATE consulta SET jefe = 6;", expected: { rows: [] }, ordered: true },
      { name: "otra rama", setup: "UPDATE consulta SET jefe = 8;", expected: { rows: [["Iris", 1]] }, ordered: true },
      { name: "cadena profunda", setup: "INSERT INTO empleados VALUES (10,'Juan',6),(11,'Kira',10),(12,'Leo',11);", expected: { rows: [["Bea", 1], ["Ciro", 1], ["Dora", 2], ["Eloy", 2], ["Gala", 2], ["Fede", 3], ["Juan", 4], ["Kira", 5], ["Leo", 6]] }, ordered: true },
      { name: "nivel 2 con varios", setup: "UPDATE consulta SET jefe = 1; INSERT INTO empleados VALUES (13,'Ana',3);", expected: { rows: [["Bea", 1], ["Ciro", 1], ["Ana", 2], ["Dora", 2], ["Eloy", 2], ["Gala", 2], ["Fede", 3]] }, ordered: true },
    ],
  },
];

export default exercises;
