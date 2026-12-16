import type { ConfigContext, Exercise } from "../exercise-types";

/** Extrae los PRAGMA de un texto: { nombre_en_minúsculas: valor_en_minúsculas } (el último gana). */
function pragmas(ctx: ConfigContext): Record<string, string> {
  const out: Record<string, string> = {};
  const lines = Array.isArray(ctx?.lines) ? ctx.lines : [];
  for (const l of lines) {
    if (typeof l !== "string" || l.startsWith("--")) continue;
    for (const stmt of l.split(";")) {
      const m = /^\s*PRAGMA\s+(?:main\.)?([a-z_]+)\s*(?:=\s*|\(\s*)['"]?([a-z0-9_-]+)/i.exec(stmt);
      if (m) out[m[1]!.toLowerCase()] = m[2]!.toLowerCase();
    }
  }
  return out;
}

const TABLA_INFO = `SELECT name, upper(type) AS tipo, CASE WHEN pk = 1 THEN 1 ELSE "notnull" END AS obligatoria, pk
FROM pragma_table_info('tareas') ORDER BY cid;`;

const exercises: Exercise[] = [
  {
    id: "sqlite-tabla-strict-de-tareas",
    skillId: "sqlite",
    kind: "sql",
    language: "sql",
    title: "Diseña una tabla STRICT con restricciones",
    difficulty: 1,
    minutes: 12,
    prompt: [
      { type: "p", text: "Ya existe la tabla `proyectos(id, nombre)`. Crea la tabla `tareas` como tabla **STRICT** con estas columnas, en este orden:" },
      {
        type: "list",
        items: [
          "`id`: alias del rowid (`INTEGER PRIMARY KEY`).",
          "`titulo`: texto obligatorio y no vacío (`length(titulo) > 0`).",
          "`prioridad`: entero obligatorio entre 1 y 5, con valor por defecto 3.",
          "`hecha`: entero obligatorio que solo puede ser 0 o 1, por defecto 0.",
          "`proyecto_id`: entero obligatorio que referencia a `proyectos(id)`.",
        ],
      },
      { type: "p", text: "Los tests inspeccionan el esquema con `pragma_table_info`, `pragma_table_list` y `pragma_foreign_key_list`, e intentan insertar filas válidas e inválidas." },
      { type: "callout", tone: "tip", text: "SQLite no tiene tipo booleano: un `CHECK (hecha IN (0, 1))` cumple esa función." },
    ],
    hints: ["Las restricciones `CHECK` y `DEFAULT` van en la definición de cada columna.", "`STRICT` se escribe después del paréntesis de cierre del `CREATE TABLE`."],
    schema: `CREATE TABLE proyectos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL) STRICT;
INSERT INTO proyectos VALUES (1, 'Forja'), (2, 'Interno');`,
    starterCode: `CREATE TABLE tareas (
  id INTEGER PRIMARY KEY,
  titulo TEXT
);
`,
    solution: `CREATE TABLE tareas (
  id          INTEGER PRIMARY KEY,
  titulo      TEXT    NOT NULL CHECK (length(titulo) > 0),
  prioridad   INTEGER NOT NULL DEFAULT 3 CHECK (prioridad BETWEEN 1 AND 5),
  hecha       INTEGER NOT NULL DEFAULT 0 CHECK (hecha IN (0, 1)),
  proyecto_id INTEGER NOT NULL REFERENCES proyectos(id)
) STRICT;
`,
    tests: [
      {
        name: "columnas, tipos y obligatoriedad",
        verify: TABLA_INFO,
        expected: { columns: ["name", "tipo", "obligatoria", "pk"], rows: [["id", "INTEGER", 1, 1], ["titulo", "TEXT", 1, 0], ["prioridad", "INTEGER", 1, 0], ["hecha", "INTEGER", 1, 0], ["proyecto_id", "INTEGER", 1, 0]] },
        ordered: true,
      },
      {
        name: "valores por defecto",
        verify: "INSERT INTO tareas (titulo, proyecto_id) VALUES ('Escribir tests', 1); SELECT titulo, prioridad, hecha FROM tareas;",
        expected: { columns: ["titulo", "prioridad", "hecha"], rows: [["Escribir tests", 3, 0]] },
      },
    ],
    hiddenTests: [
      { name: "es STRICT", verify: "SELECT strict FROM pragma_table_list WHERE name = 'tareas';", expected: { rows: [[1]] } },
      {
        name: "prioridad fuera de rango se rechaza",
        verify: "INSERT OR IGNORE INTO tareas (titulo, prioridad, proyecto_id) VALUES ('a', 0, 1), ('b', 6, 1), ('c', 5, 1), ('d', 1, 2); SELECT titulo FROM tareas ORDER BY titulo;",
        expected: { rows: [["c"], ["d"]] },
        ordered: true,
      },
      {
        name: "hecha solo admite 0 o 1 y el título no puede ser vacío",
        verify: "INSERT OR IGNORE INTO tareas (titulo, hecha, proyecto_id) VALUES ('x', 2, 1), ('', 0, 1), ('y', 1, 1), ('z', -1, 1); SELECT titulo, hecha FROM tareas;",
        expected: { rows: [["y", 1]] },
      },
      {
        name: "proyecto_id es obligatorio",
        verify: "INSERT OR IGNORE INTO tareas (titulo) VALUES ('sin proyecto'); SELECT COUNT(*) FROM tareas;",
        expected: { rows: [[0]] },
      },
      {
        name: "clave foránea declarada",
        verify: `SELECT "table", "from", "to" FROM pragma_foreign_key_list('tareas');`,
        expected: { rows: [["proyectos", "proyecto_id", "id"]] },
      },
    ],
  },
  {
    id: "sqlite-ventas-desde-eventos-json",
    skillId: "sqlite",
    kind: "sql",
    language: "sql",
    title: "Ventas por país desde eventos JSON",
    difficulty: 2,
    minutes: 14,
    prompt: [
      { type: "p", text: "La tabla `eventos(id, datos)` guarda cada evento como JSON en texto, por ejemplo:" },
      { type: "code", lang: "json", code: `{"tipo": "compra", "usuario": {"id": 7, "pais": "MX"}, "importe": 120.5}` },
      { type: "p", text: "Para los eventos de tipo `'compra'`, devuelve por país: `pais`, `compras` (número de eventos) y `total` (suma de `importe` redondeada a 2 decimales). Si el evento no tiene `usuario.pais`, agrúpalo como `'desconocido'`. Ordena por `total` descendente y luego por `pais`." },
      { type: "callout", tone: "info", text: "El operador `->>` devuelve un valor SQL (texto o número), listo para comparar, agrupar o sumar." },
    ],
    hints: ["`datos ->> '$.usuario.pais'` extrae el país.", "`COALESCE(..., 'desconocido')` cubre los eventos sin país."],
    schema: `CREATE TABLE eventos (id INTEGER PRIMARY KEY, datos TEXT NOT NULL CHECK (json_valid(datos)));
INSERT INTO eventos (datos) VALUES
 ('{"tipo":"compra","usuario":{"id":7,"pais":"MX"},"importe":120.5}'),
 ('{"tipo":"compra","usuario":{"id":8,"pais":"AR"},"importe":80}'),
 ('{"tipo":"visita","usuario":{"id":7,"pais":"MX"}}'),
 ('{"tipo":"compra","usuario":{"id":9,"pais":"MX"},"importe":19.5}'),
 ('{"tipo":"compra","usuario":{"id":10},"importe":5.25}'),
 ('{"tipo":"reembolso","usuario":{"id":8,"pais":"AR"},"importe":80}');`,
    starterCode: `SELECT json_extract(datos, '$.tipo') AS tipo, COUNT(*) AS eventos
FROM eventos
GROUP BY tipo;
`,
    solution: `SELECT COALESCE(datos ->> '$.usuario.pais', 'desconocido') AS pais,
       COUNT(*)                                          AS compras,
       ROUND(SUM(datos ->> '$.importe'), 2)              AS total
FROM eventos
WHERE datos ->> '$.tipo' = 'compra'
GROUP BY pais
ORDER BY total DESC, pais;
`,
    tests: [
      { name: "datos base", expected: { columns: ["pais", "compras", "total"], rows: [["MX", 2, 140], ["AR", 1, 80], ["desconocido", 1, 5.25]] }, ordered: true },
      { name: "nueva compra en Chile", setup: `INSERT INTO eventos (datos) VALUES ('{"tipo":"compra","usuario":{"id":11,"pais":"CL"},"importe":80}');`, expected: { rows: [["MX", 2, 140], ["AR", 1, 80], ["CL", 1, 80], ["desconocido", 1, 5.25]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "sin compras", setup: `DELETE FROM eventos WHERE datos ->> '$.tipo' = 'compra';`, expected: { rows: [] }, ordered: true },
      { name: "redondeo a 2 decimales", setup: `INSERT INTO eventos (datos) VALUES ('{"tipo":"compra","usuario":{"id":12,"pais":"AR"},"importe":0.333}'),('{"tipo":"compra","usuario":{"id":13,"pais":"AR"},"importe":0.333}');`, expected: { rows: [["MX", 2, 140], ["AR", 3, 80.67], ["desconocido", 1, 5.25]] }, ordered: true },
      { name: "varios sin país", setup: `INSERT INTO eventos (datos) VALUES ('{"tipo":"compra","importe":300}');`, expected: { rows: [["desconocido", 2, 305.25], ["MX", 2, 140], ["AR", 1, 80]] }, ordered: true },
      { name: "otros tipos no cuentan", setup: `INSERT INTO eventos (datos) VALUES ('{"tipo":"carrito","usuario":{"id":1,"pais":"PE"},"importe":999}');`, expected: { rows: [["MX", 2, 140], ["AR", 1, 80], ["desconocido", 1, 5.25]] }, ordered: true },
    ],
  },
  {
    id: "sqlite-etiquetas-con-json-each",
    skillId: "sqlite",
    kind: "sql",
    language: "sql",
    title: "Contar etiquetas guardadas como arrays JSON",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "La tabla `articulos(id, titulo, publicado, etiquetas)` guarda las etiquetas como un array JSON de textos, por ejemplo `'[\"sql\", \"rendimiento\"]'`." },
      { type: "p", text: "Devuelve `etiqueta` y `articulos` (cuántos artículos **publicados** (`publicado = 1`) la usan). Si un artículo repite una etiqueta, cuenta una sola vez. Ordena por `articulos` descendente y luego por `etiqueta`." },
      { type: "callout", tone: "tip", text: "`json_each` convierte cada elemento del array en una fila; úsalo como si fuera otra tabla en el `FROM`." },
    ],
    hints: ["`FROM articulos a, json_each(a.etiquetas) e` y la etiqueta está en `e.value`.", "`COUNT(DISTINCT a.id)` evita contar dos veces una etiqueta repetida."],
    schema: `CREATE TABLE articulos (id INTEGER PRIMARY KEY, titulo TEXT NOT NULL, publicado INTEGER NOT NULL, etiquetas TEXT NOT NULL DEFAULT '[]');
INSERT INTO articulos VALUES
 (1, 'Índices en SQLite', 1, '["sqlite","rendimiento"]'),
 (2, 'WAL a fondo',       1, '["sqlite","concurrencia"]'),
 (3, 'Borrador JSON',     0, '["sqlite","json"]'),
 (4, 'JSON en SQL',       1, '["json","sql"]'),
 (5, 'Sin etiquetas',     1, '[]');`,
    starterCode: `SELECT etiquetas AS etiqueta, COUNT(*) AS articulos
FROM articulos
GROUP BY etiquetas;
`,
    solution: `SELECT e.value AS etiqueta,
       COUNT(DISTINCT a.id) AS articulos
FROM articulos a, json_each(a.etiquetas) AS e
WHERE a.publicado = 1
GROUP BY e.value
ORDER BY articulos DESC, etiqueta;
`,
    tests: [
      { name: "datos base", expected: { columns: ["etiqueta", "articulos"], rows: [["sqlite", 2], ["concurrencia", 1], ["json", 1], ["rendimiento", 1], ["sql", 1]] }, ordered: true },
      { name: "se publica el borrador", setup: "UPDATE articulos SET publicado = 1 WHERE id = 3;", expected: { rows: [["sqlite", 3], ["json", 2], ["concurrencia", 1], ["rendimiento", 1], ["sql", 1]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "etiqueta repetida en un artículo", setup: `UPDATE articulos SET etiquetas = '["sql","sql","json"]' WHERE id = 4;`, expected: { rows: [["sqlite", 2], ["concurrencia", 1], ["json", 1], ["rendimiento", 1], ["sql", 1]] }, ordered: true },
      { name: "nada publicado", setup: "UPDATE articulos SET publicado = 0;", expected: { rows: [] }, ordered: true },
      { name: "etiquetas con acentos", setup: `INSERT INTO articulos VALUES (6, 'Diseño', 1, '["diseño","sql"]'), (7, 'Más diseño', 1, '["diseño"]');`, expected: { rows: [["diseño", 2], ["sql", 2], ["sqlite", 2], ["concurrencia", 1], ["json", 1], ["rendimiento", 1]] }, ordered: true },
      { name: "solo arrays vacíos", setup: "UPDATE articulos SET etiquetas = '[]';", expected: { rows: [] }, ordered: true },
    ],
  },
  {
    id: "sqlite-deduplicar-con-rowid",
    skillId: "sqlite",
    kind: "sql",
    language: "sql",
    title: "Eliminar duplicados conservando el primer rowid",
    difficulty: 2,
    minutes: 12,
    prompt: [
      { type: "p", text: "La tabla `contactos(email, nombre)` se creó sin clave primaria y una importación metió duplicados. Dos filas son duplicadas si su `email` coincide **sin distinguir mayúsculas** (`Ana@x.com` y `ana@x.com`)." },
      { type: "p", text: "Borra los duplicados conservando, de cada grupo, la fila con el **rowid más bajo** (la primera insertada). Las filas únicas no se tocan. El test consulta `SELECT rowid, email FROM contactos ORDER BY rowid` después de tu código." },
      { type: "callout", tone: "info", text: "Aunque no declares una clave primaria, toda tabla normal de SQLite tiene una columna oculta `rowid` que identifica cada fila." },
    ],
    hints: ["Calcula `MIN(rowid)` agrupando por `lower(email)`.", "`DELETE FROM contactos WHERE rowid NOT IN (...)`."],
    schema: `CREATE TABLE contactos (email TEXT NOT NULL, nombre TEXT);
INSERT INTO contactos VALUES
 ('ana@x.com','Ana'),
 ('beto@x.com','Beto'),
 ('Ana@X.com','Ana M.'),
 ('caro@x.com','Caro'),
 ('beto@x.com','Roberto');`,
    starterCode: `DELETE FROM contactos
WHERE email = 'beto@x.com';
`,
    solution: `DELETE FROM contactos
WHERE rowid NOT IN (
  SELECT MIN(rowid)
  FROM contactos
  GROUP BY lower(email)
);
`,
    tests: [
      { name: "datos base", verify: "SELECT rowid, email FROM contactos ORDER BY rowid;", expected: { columns: ["rowid", "email"], rows: [[1, "ana@x.com"], [2, "beto@x.com"], [4, "caro@x.com"]] }, ordered: true },
      { name: "sin duplicados", setup: "DELETE FROM contactos WHERE rowid IN (3, 5);", verify: "SELECT rowid, email FROM contactos ORDER BY rowid;", expected: { rows: [[1, "ana@x.com"], [2, "beto@x.com"], [4, "caro@x.com"]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "el primero en mayúsculas", setup: "DELETE FROM contactos; INSERT INTO contactos (rowid, email) VALUES (10, 'DANI@X.COM'), (11, 'dani@x.com'), (12, 'Dani@x.com');", verify: "SELECT rowid, email FROM contactos ORDER BY rowid;", expected: { rows: [[10, "DANI@X.COM"]] }, ordered: true },
      { name: "rowids no consecutivos", setup: "DELETE FROM contactos WHERE rowid = 1; INSERT INTO contactos (rowid, email) VALUES (50, 'ana@x.com'), (7, 'eva@x.com'), (8, 'EVA@x.com');", verify: "SELECT rowid, email FROM contactos ORDER BY rowid;", expected: { rows: [[2, "beto@x.com"], [3, "Ana@X.com"], [4, "caro@x.com"], [7, "eva@x.com"]] }, ordered: true },
      { name: "tabla vacía", setup: "DELETE FROM contactos;", verify: "SELECT COUNT(*) FROM contactos;", expected: { rows: [[0]] } },
      { name: "conserva el nombre original", verify: "SELECT nombre FROM contactos ORDER BY rowid;", expected: { rows: [["Ana"], ["Beto"], ["Caro"]] }, ordered: true },
    ],
  },
  {
    id: "sqlite-documento-json-por-cliente",
    skillId: "sqlite",
    kind: "sql",
    language: "sql",
    title: "Construir un documento JSON por cliente",
    difficulty: 3,
    minutes: 20,
    prompt: [
      { type: "p", text: "Tu API necesita, para cada cliente, un documento JSON listo para enviar. Con las tablas `clientes(id, nombre)` y `pedidos(id, cliente_id, total, creado_en)`, devuelve una sola columna `doc` con una fila por cliente (**incluidos los que no tienen pedidos**), ordenadas por `clientes.id`." },
      { type: "code", lang: "json", code: `{"cliente":"Ana","num_pedidos":2,"pedidos":[{"id":3,"total":5.5},{"id":1,"total":10.0}]}` },
      {
        type: "list",
        items: [
          "Claves en este orden: `cliente`, `num_pedidos`, `pedidos`.",
          "`pedidos` es un array de objetos `{\"id\", \"total\"}` ordenado por `creado_en` y, a igual fecha, por `id`.",
          "Un cliente sin pedidos tiene `\"num_pedidos\":0` y `\"pedidos\":[]` (un array vacío, no `[{\"id\":null,...}]`).",
          "`pedidos` debe ser un array JSON real, no un texto con comillas escapadas.",
        ],
      },
      { type: "callout", tone: "warning", text: "Cuando un valor JSON sale de una subconsulta, SQLite lo trata como texto normal y `json_object` lo escaparía como cadena. Envuélvelo con `json(...)`." },
    ],
    hints: [
      "Una subconsulta correlacionada con `json_group_array(json_object('id', p.id, 'total', p.total) ORDER BY p.creado_en, p.id)` devuelve `[]` si no hay filas.",
      "Para contar, otra subconsulta `(SELECT COUNT(*) FROM pedidos p WHERE p.cliente_id = c.id)`.",
    ],
    schema: `CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL REFERENCES clientes(id), total REAL NOT NULL, creado_en TEXT NOT NULL);
INSERT INTO clientes VALUES (1,'Ana'),(2,'Beto'),(3,'Caro');
INSERT INTO pedidos VALUES
 (1,1,10,'2026-03-02'),
 (2,2,7.25,'2026-01-15'),
 (3,1,5.5,'2026-02-20');`,
    starterCode: `SELECT json_object('cliente', c.nombre, 'pedidos', json_group_array(p.id)) AS doc
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
GROUP BY c.id
ORDER BY c.id;
`,
    solution: `SELECT json_object(
         'cliente', c.nombre,
         'num_pedidos', (SELECT COUNT(*) FROM pedidos p WHERE p.cliente_id = c.id),
         'pedidos', json((
           SELECT json_group_array(json_object('id', p.id, 'total', p.total)
                                   ORDER BY p.creado_en, p.id)
           FROM pedidos p
           WHERE p.cliente_id = c.id
         ))
       ) AS doc
FROM clientes c
ORDER BY c.id;
`,
    tests: [
      {
        name: "datos base",
        expected: {
          columns: ["doc"],
          rows: [
            ['{"cliente":"Ana","num_pedidos":2,"pedidos":[{"id":3,"total":5.5},{"id":1,"total":10.0}]}'],
            ['{"cliente":"Beto","num_pedidos":1,"pedidos":[{"id":2,"total":7.25}]}'],
            ['{"cliente":"Caro","num_pedidos":0,"pedidos":[]}'],
          ],
        },
        ordered: true,
      },
      {
        name: "sin pedidos",
        setup: "DELETE FROM pedidos;",
        expected: { rows: [['{"cliente":"Ana","num_pedidos":0,"pedidos":[]}'], ['{"cliente":"Beto","num_pedidos":0,"pedidos":[]}'], ['{"cliente":"Caro","num_pedidos":0,"pedidos":[]}']] },
        ordered: true,
      },
    ],
    hiddenTests: [
      {
        name: "empate de fecha se desempata por id",
        setup: "INSERT INTO pedidos VALUES (9,3,1,'2026-05-05'),(4,3,2,'2026-05-05'),(5,3,3,'2026-04-01');",
        expected: { rows: [['{"cliente":"Ana","num_pedidos":2,"pedidos":[{"id":3,"total":5.5},{"id":1,"total":10.0}]}'], ['{"cliente":"Beto","num_pedidos":1,"pedidos":[{"id":2,"total":7.25}]}'], ['{"cliente":"Caro","num_pedidos":3,"pedidos":[{"id":5,"total":3.0},{"id":4,"total":2.0},{"id":9,"total":1.0}]}']] },
        ordered: true,
      },
      {
        name: "nombres con comillas y acentos",
        setup: `INSERT INTO clientes VALUES (4, 'José "Pepe" Núñez');`,
        expected: { rows: [['{"cliente":"Ana","num_pedidos":2,"pedidos":[{"id":3,"total":5.5},{"id":1,"total":10.0}]}'], ['{"cliente":"Beto","num_pedidos":1,"pedidos":[{"id":2,"total":7.25}]}'], ['{"cliente":"Caro","num_pedidos":0,"pedidos":[]}'], ['{"cliente":"José \\"Pepe\\" Núñez","num_pedidos":0,"pedidos":[]}']] },
        ordered: true,
      },
      {
        name: "un solo cliente",
        setup: "DELETE FROM pedidos; DELETE FROM clientes WHERE id > 1; INSERT INTO pedidos VALUES (20,1,1.5,'2026-12-01');",
        expected: { rows: [['{"cliente":"Ana","num_pedidos":1,"pedidos":[{"id":20,"total":1.5}]}']] },
        ordered: true,
      },
    ],
  },
  {
    id: "sqlite-pragmas-de-conexion",
    skillId: "sqlite",
    kind: "config",
    language: "text",
    title: "Pragmas de conexión para producción",
    difficulty: 2,
    minutes: 10,
    prompt: [
      { type: "p", text: "Tu servicio web abre conexiones SQLite y ejecuta un script de inicialización en cada una. El script actual deja la base con claves foráneas sin aplicar, errores `SQLITE_BUSY` inmediatos y riesgo de corrupción ante un corte de luz." },
      { type: "p", text: "Escribe el script de pragmas (uno por línea, terminados en `;`) que configure la conexión para producción:" },
      {
        type: "list",
        items: [
          "Modo de journal **WAL**.",
          "Claves foráneas **activadas**.",
          "Espera de al menos **1000 ms** cuando la base esté ocupada.",
          "`synchronous` en `NORMAL` o `FULL` (nunca `OFF`).",
          "Sin modos de journal inseguros (`OFF` o `MEMORY`).",
        ],
      },
      { type: "callout", tone: "tip", text: "Puedes añadir comentarios con `--`; se ignoran." },
    ],
    hints: ["`PRAGMA busy_timeout = 5000;` espera hasta 5 segundos.", "Recuerda que `foreign_keys` es por conexión: va en el script de inicio."],
    starterCode: `PRAGMA journal_mode = DELETE;
PRAGMA synchronous = OFF;
`,
    solution: `-- Configuración de cada conexión
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
PRAGMA temp_store = MEMORY;
`,
    checks: [
      { name: "modo WAL", test: (ctx) => pragmas(ctx)["journal_mode"] === "wal" || "Añade `PRAGMA journal_mode = WAL;`" },
      { name: "claves foráneas activadas", test: (ctx) => { const v = pragmas(ctx)["foreign_keys"]; return v === "on" || v === "1" || v === "true" || v === "yes" ? true : "Activa las claves foráneas con `PRAGMA foreign_keys = ON;`"; } },
    ],
    hiddenChecks: [
      { name: "busy_timeout de al menos 1000 ms", test: (ctx) => { const v = Number(pragmas(ctx)["busy_timeout"]); return Number.isFinite(v) && v >= 1000 ? true : "Define `PRAGMA busy_timeout = 5000;` (al menos 1000 ms) para esperar en lugar de fallar con SQLITE_BUSY"; } },
      { name: "synchronous seguro", test: (ctx) => { const v = pragmas(ctx)["synchronous"]; return v === "normal" || v === "full" || v === "1" || v === "2" || v === "extra" || v === "3" ? true : "Configura `PRAGMA synchronous = NORMAL;` (o FULL); OFF puede corromper la base ante un corte"; } },
      { name: "sin journal inseguro", test: (ctx) => { const v = pragmas(ctx)["journal_mode"]; return v !== "off" && v !== "memory" ? true : "No uses journal_mode OFF ni MEMORY en producción"; } },
      { name: "sin pragmas peligrosos", test: (ctx) => { const p = pragmas(ctx); return p["writable_schema"] === undefined || p["writable_schema"] === "off" || p["writable_schema"] === "0" ? true : "No actives writable_schema en una conexión de aplicación"; } },
    ],
  },
];

export default exercises;
