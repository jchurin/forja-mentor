import type { Exercise } from "../exercise-types";

/** Normaliza SQL escrito como texto: quita comentarios, unifica comillas, colapsa espacios y pasa a minúsculas. */
const norm = (raw: string) =>
  raw
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/(--|#)[^\n]*/g, " ")
    .replace(/[`"]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

const stmts = (raw: string) =>
  norm(raw)
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);

// ── Ayudas para el ejercicio de índice compuesto ──
const indexStmts = (raw: string) =>
  stmts(raw).filter((s) => /^alter\s+table\s+'?pedidos'?\s+add\s+(index|key)\b/.test(s) || /^create\s+index\b.*\bon\s+'?pedidos'?\s*\(/.test(s));

const indexInfo = (raw: string): { name: string; cols: string[]; stmt: string } | null => {
  const s = indexStmts(raw)[0];
  if (!s) return null;
  const m = s.match(/(?:add\s+(?:index|key)|create\s+index)\s+'?(\w+)'?\s*(?:on\s+'?pedidos'?\s*)?\(([^)]*)\)/);
  if (!m) return null;
  const cols = (m[2] ?? "")
    .split(",")
    .map((c) => c.replace(/'/g, "").replace(/\s+(asc|desc)$/, "").trim())
    .filter(Boolean);
  return { name: m[1] ?? "", cols, stmt: s };
};

// ── Ayudas para el ejercicio de usuarios ──
const API = "'api_tienda'@'10.0.%'";
const REP = "'reportes'@'10.0.8.%'";
const createUser = (raw: string, account: string) => stmts(raw).find((s) => s.startsWith(`create user ${account}`) || s.startsWith(`create user if not exists ${account}`));

const exercises: Exercise[] = [
  // ── 1) Anti-join ──
  {
    id: "mysql-clientes-sin-pedidos-pagados",
    skillId: "mysql",
    kind: "sql",
    language: "sql",
    title: "Clientes sin pedidos pagados",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "Con las tablas `clientes(id, nombre)` y `pedidos(id, cliente_id, total, estado)`, devuelve `id` y `nombre` de los clientes que **no tienen ningún pedido con estado `pagado`** (pueden no tener pedidos o tener solo pedidos en otros estados). Ordena por `id`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `id | nombre
2  | Beto
4  | Dani`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`pedidos.cliente_id` admite `NULL` (pedidos de invitados). Recuerda cómo se comporta `NOT IN` cuando la subconsulta contiene un `NULL`.",
      },
    ],
    hints: [
      "`NOT EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id AND p.estado = 'pagado')` expresa la idea directamente.",
      "Si usas `LEFT JOIN`, la condición sobre el estado va en el `ON`, no en el `WHERE`.",
    ],
    schema: `CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id), total INTEGER NOT NULL, estado TEXT NOT NULL);
INSERT INTO clientes VALUES (1,'Ana'),(2,'Beto'),(3,'Caro'),(4,'Dani');
INSERT INTO pedidos VALUES (1,1,100,'pagado'),(2,2,50,'cancelado'),(3,3,70,'pagado'),(4,3,20,'pendiente');`,
    starterCode: `SELECT id, nombre
FROM clientes
ORDER BY id;
`,
    solution: `SELECT c.id, c.nombre
FROM clientes c
WHERE NOT EXISTS (
  SELECT 1 FROM pedidos p
  WHERE p.cliente_id = c.id AND p.estado = 'pagado'
)
ORDER BY c.id;
`,
    tests: [
      { name: "datos base", expected: { columns: ["id", "nombre"], rows: [[2, "Beto"], [4, "Dani"]] }, ordered: true },
      { name: "Beto paga su pedido", setup: "UPDATE pedidos SET estado = 'pagado' WHERE id = 2;", expected: { rows: [[4, "Dani"]] }, ordered: true },
    ],
    hiddenTests: [
      { name: "pedido de invitado con cliente NULL", setup: "INSERT INTO pedidos VALUES (5,NULL,10,'pagado');", expected: { rows: [[2, "Beto"], [4, "Dani"]] }, ordered: true },
      { name: "sin pedidos", setup: "DELETE FROM pedidos;", expected: { rows: [[1, "Ana"], [2, "Beto"], [3, "Caro"], [4, "Dani"]] }, ordered: true },
      { name: "todos pagaron", setup: "INSERT INTO pedidos VALUES (5,2,1,'pagado'),(6,4,1,'pagado');", expected: { rows: [] } },
      {
        name: "cliente nuevo con pedido pendiente",
        setup: "INSERT INTO clientes VALUES (5,'Eva'); INSERT INTO pedidos VALUES (5,5,10,'pendiente');",
        expected: { rows: [[2, "Beto"], [4, "Dani"], [5, "Eva"]] },
        ordered: true,
      },
    ],
  },

  // ── 2) Funciones de ventana ──
  {
    id: "mysql-gasto-acumulado-por-cliente",
    skillId: "mysql",
    kind: "sql",
    language: "sql",
    title: "Gasto acumulado por cliente",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "La tabla `pedidos(id, cliente_id, fecha, total)` registra compras (`fecha` en formato `AAAA-MM-DD`). Para cada pedido, calcula `acumulado`: la suma de `total` de ese cliente desde su primer pedido **hasta este pedido inclusive**, ordenando por `fecha` y, si dos pedidos tienen la misma fecha, por `id`.",
      },
      {
        type: "p",
        text: "Devuelve `cliente_id`, `id`, `fecha`, `total` y `acumulado`, ordenado por `cliente_id`, `fecha` e `id`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `cliente_id | id | fecha      | total | acumulado
1          | 1  | 2026-01-05 | 100   | 100
1          | 2  | 2026-01-10 | 50    | 150
1          | 4  | 2026-02-01 | 25    | 175
2          | 3  | 2026-01-03 | 30    | 30
2          | 5  | 2026-01-20 | 70    | 100`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Esta consulta funciona igual en MySQL 8.4. Ten en cuenta el marco por defecto de una ventana con `ORDER BY`: incluye las filas empatadas.",
      },
    ],
    hints: [
      "`SUM(total) OVER (PARTITION BY cliente_id ORDER BY fecha, id)` acumula por cliente.",
      "Para un acumulado estrictamente fila a fila, añade `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`.",
    ],
    schema: `CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL, fecha TEXT NOT NULL, total INTEGER NOT NULL);
INSERT INTO pedidos VALUES (1,1,'2026-01-05',100),(2,1,'2026-01-10',50),(3,2,'2026-01-03',30),(4,1,'2026-02-01',25),(5,2,'2026-01-20',70);`,
    starterCode: `SELECT cliente_id, id, fecha, total, total AS acumulado
FROM pedidos
ORDER BY cliente_id, fecha, id;
`,
    solution: `SELECT cliente_id, id, fecha, total,
       SUM(total) OVER (
         PARTITION BY cliente_id
         ORDER BY fecha, id
         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS acumulado
FROM pedidos
ORDER BY cliente_id, fecha, id;
`,
    tests: [
      {
        name: "datos base",
        expected: {
          columns: ["cliente_id", "id", "fecha", "total", "acumulado"],
          rows: [
            [1, 1, "2026-01-05", 100, 100],
            [1, 2, "2026-01-10", 50, 150],
            [1, 4, "2026-02-01", 25, 175],
            [2, 3, "2026-01-03", 30, 30],
            [2, 5, "2026-01-20", 70, 100],
          ],
        },
        ordered: true,
      },
      {
        name: "cliente con un solo pedido",
        setup: "INSERT INTO pedidos VALUES (6,3,'2026-03-01',10);",
        expected: {
          rows: [
            [1, 1, "2026-01-05", 100, 100],
            [1, 2, "2026-01-10", 50, 150],
            [1, 4, "2026-02-01", 25, 175],
            [2, 3, "2026-01-03", 30, 30],
            [2, 5, "2026-01-20", 70, 100],
            [3, 6, "2026-03-01", 10, 10],
          ],
        },
        ordered: true,
      },
    ],
    hiddenTests: [
      {
        name: "dos pedidos el mismo día",
        setup: "INSERT INTO pedidos VALUES (6,1,'2026-01-10',5);",
        expected: {
          rows: [
            [1, 1, "2026-01-05", 100, 100],
            [1, 2, "2026-01-10", 50, 150],
            [1, 6, "2026-01-10", 5, 155],
            [1, 4, "2026-02-01", 25, 180],
            [2, 3, "2026-01-03", 30, 30],
            [2, 5, "2026-01-20", 70, 100],
          ],
        },
        ordered: true,
      },
      { name: "tabla vacía", setup: "DELETE FROM pedidos;", expected: { rows: [] } },
      {
        name: "pedido antiguo insertado al final",
        setup: "INSERT INTO pedidos VALUES (6,2,'2026-01-01',1);",
        expected: {
          rows: [
            [1, 1, "2026-01-05", 100, 100],
            [1, 2, "2026-01-10", 50, 150],
            [1, 4, "2026-02-01", 25, 175],
            [2, 6, "2026-01-01", 1, 1],
            [2, 3, "2026-01-03", 30, 31],
            [2, 5, "2026-01-20", 70, 101],
          ],
        },
        ordered: true,
      },
      {
        name: "montos grandes",
        setup: "INSERT INTO pedidos VALUES (6,1,'2026-03-01',1000000);",
        expected: {
          rows: [
            [1, 1, "2026-01-05", 100, 100],
            [1, 2, "2026-01-10", 50, 150],
            [1, 4, "2026-02-01", 25, 175],
            [1, 6, "2026-03-01", 1000000, 1000175],
            [2, 3, "2026-01-03", 30, 30],
            [2, 5, "2026-01-20", 70, 100],
          ],
        },
        ordered: true,
      },
    ],
  },

  // ── 3) DELETE de duplicados (verify) ──
  {
    id: "mysql-eliminar-suscriptores-duplicados",
    skillId: "mysql",
    kind: "sql",
    language: "sql",
    title: "Eliminar suscriptores duplicados",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "La tabla `suscriptores(id, email)` tiene duplicados porque nunca tuvo un índice único. Dos emails son duplicados si son iguales **sin distinguir mayúsculas** (como hace la collation `utf8mb4_0900_ai_ci` de MySQL). Escribe un `DELETE` que deje solo el registro con el **menor `id`** de cada email.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Antes: (1,'ana@x.com') (2,'beto@x.com') (3,'ANA@x.com') (4,'caro@x.com') (5,'beto@x.com') (6,'Ana@X.com')
Después: (1,'ana@x.com') (2,'beto@x.com') (4,'caro@x.com')`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Aquí la sentencia se ejecuta en un motor estándar, donde comparas con `LOWER(email)`. En MySQL real no puedes leer de la misma tabla que borras en una subconsulta (error 1093); lo habitual es un DELETE con self-join: `DELETE s1 FROM suscriptores s1 JOIN suscriptores s2 ON s1.email = s2.email AND s1.id > s2.id;` y después un `ALTER TABLE ... ADD UNIQUE KEY (email)` para que no vuelva a pasar.",
      },
    ],
    hints: [
      "Calcula `MIN(id)` agrupando por `LOWER(email)` y borra todo lo que no esté en ese conjunto.",
      "Otra opción: borrar las filas para las que existe otra con el mismo email en minúsculas y un `id` menor.",
    ],
    schema: `CREATE TABLE suscriptores (id INTEGER PRIMARY KEY, email TEXT NOT NULL);
INSERT INTO suscriptores VALUES (1,'ana@x.com'),(2,'beto@x.com'),(3,'ANA@x.com'),(4,'caro@x.com'),(5,'beto@x.com'),(6,'Ana@X.com');`,
    starterCode: `-- Escribe tu DELETE aquí
SELECT * FROM suscriptores;
`,
    solution: `DELETE FROM suscriptores
WHERE id NOT IN (
  SELECT MIN(id) FROM suscriptores GROUP BY LOWER(email)
);
`,
    tests: [
      {
        name: "datos base",
        verify: "SELECT id, email FROM suscriptores ORDER BY id;",
        expected: { columns: ["id", "email"], rows: [[1, "ana@x.com"], [2, "beto@x.com"], [4, "caro@x.com"]] },
        ordered: true,
      },
      {
        name: "el primero ya no existe",
        setup: "DELETE FROM suscriptores WHERE id = 1;",
        verify: "SELECT id, email FROM suscriptores ORDER BY id;",
        expected: { rows: [[2, "beto@x.com"], [3, "ANA@x.com"], [4, "caro@x.com"]] },
        ordered: true,
      },
    ],
    hiddenTests: [
      { name: "tabla vacía", setup: "DELETE FROM suscriptores;", verify: "SELECT id, email FROM suscriptores ORDER BY id;", expected: { rows: [] } },
      {
        name: "todos iguales salvo mayúsculas",
        setup: "DELETE FROM suscriptores; INSERT INTO suscriptores VALUES (10,'a@a.com'),(11,'A@A.COM'),(12,'a@a.com');",
        verify: "SELECT id, email FROM suscriptores ORDER BY id;",
        expected: { rows: [[10, "a@a.com"]] },
        ordered: true,
      },
      {
        name: "sin duplicados no borra nada",
        setup: "DELETE FROM suscriptores WHERE id IN (3,5,6);",
        verify: "SELECT id, email FROM suscriptores ORDER BY id;",
        expected: { rows: [[1, "ana@x.com"], [2, "beto@x.com"], [4, "caro@x.com"]] },
        ordered: true,
      },
      {
        name: "emails con acentos",
        setup: "INSERT INTO suscriptores VALUES (7,'josé@x.com'),(8,'josé@x.com'),(9,'dani@x.com');",
        verify: "SELECT id, email FROM suscriptores ORDER BY id;",
        expected: { rows: [[1, "ana@x.com"], [2, "beto@x.com"], [4, "caro@x.com"], [7, "josé@x.com"], [9, "dani@x.com"]] },
        ordered: true,
      },
    ],
  },

  // ── 4) Índice compuesto cubriente (texto) ──
  {
    id: "mysql-indice-compuesto-cubriente",
    skillId: "mysql",
    kind: "config",
    language: "text",
    title: "Diseña un índice compuesto y cubriente",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "La tabla InnoDB `pedidos(id BIGINT PK, cliente_id BIGINT, estado VARCHAR(20), total DECIMAL(12,2), creado_en DATETIME(3), notas TEXT)` tiene 80 millones de filas. Esta consulta, la más frecuente de la API, hace un escaneo y un `filesort`:",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT id, total
FROM pedidos
WHERE cliente_id = ? AND estado = 'pagado' AND creado_en >= ?
ORDER BY creado_en DESC
LIMIT 20;`,
      },
      {
        type: "list",
        items: [
          "Escribe **una sola** sentencia que agregue un índice llamado `idx_pedidos_cliente_estado_fecha` a `pedidos`.",
          "Elige el orden de columnas correcto: primero las comparadas por igualdad, luego la del rango y el orden.",
          "Haz que el índice sea **cubriente** para esta consulta (recuerda qué columna incluye InnoDB automáticamente en todo índice secundario).",
          "Créalo **en línea**, sin bloquear lecturas ni escrituras: `ALGORITHM=INPLACE` y `LOCK=NONE`.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "No incluyas columnas `TEXT` en el índice: solo se indexan por prefijo y harían crecer el índice sin ayudar a esta consulta.",
      },
    ],
    hints: [
      "`ALTER TABLE pedidos ADD INDEX nombre (col1, col2, ...), ALGORITHM=INPLACE, LOCK=NONE;`",
      "La PK (`id`) ya está en todo índice secundario; solo falta `total` para que sea cubriente.",
    ],
    starterCode: `-- Escribe aquí tu sentencia
ALTER TABLE pedidos ADD INDEX idx_creado (creado_en);
`,
    solution: `ALTER TABLE pedidos
  ADD INDEX idx_pedidos_cliente_estado_fecha (cliente_id, estado, creado_en, total),
  ALGORITHM = INPLACE,
  LOCK = NONE;
`,
    checks: [
      {
        name: "agrega un índice a pedidos",
        test: ({ raw }) => (indexInfo(raw) ? true : "Usa `ALTER TABLE pedidos ADD INDEX nombre (...)` o `CREATE INDEX nombre ON pedidos (...)`."),
      },
      {
        name: "igualdad primero, luego creado_en",
        test: ({ raw }) => {
          const info = indexInfo(raw);
          if (!info) return "No se encontró la definición del índice.";
          const [a, b, c] = info.cols;
          const firstTwo = [a, b].sort().join(",");
          if (firstTwo !== "cliente_id,estado") return "Las dos primeras columnas deben ser las de igualdad: `cliente_id` y `estado`.";
          return c === "creado_en" ? true : "La tercera columna debe ser `creado_en`, usada en el rango y el ORDER BY.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "el índice es cubriente",
        test: ({ raw }) => {
          const info = indexInfo(raw);
          if (!info) return "No se encontró la definición del índice.";
          return info.cols.slice(3).includes("total") ? true : "Agrega `total` después de `creado_en` para que la consulta no tenga que visitar el índice clustered.";
        },
      },
      {
        name: "nombre del índice",
        test: ({ raw }) => (indexInfo(raw)?.name === "idx_pedidos_cliente_estado_fecha" ? true : "El índice debe llamarse `idx_pedidos_cliente_estado_fecha`."),
      },
      {
        name: "creación en línea",
        test: ({ raw }) => {
          const s = indexInfo(raw)?.stmt ?? "";
          if (!/\balgorithm\s*=?\s*inplace\b/.test(s)) return "Indica `ALGORITHM=INPLACE` para construir el índice sin copiar la tabla.";
          return /\block\s*=?\s*none\b/.test(s) ? true : "Indica `LOCK=NONE` para permitir lecturas y escrituras durante la creación.";
        },
      },
      {
        name: "un único índice, sin columnas TEXT",
        test: ({ raw }) => {
          if (indexStmts(raw).length !== 1) return "Escribe una sola sentencia de índice; varios índices de una columna no sustituyen a uno compuesto.";
          const info = indexInfo(raw);
          return info && !info.cols.some((c) => c.startsWith("notas")) && info.cols.length <= 5 ? true : "No incluyas `notas` (TEXT) ni columnas innecesarias en el índice.";
        },
      },
    ],
  },

  // ── 5) Usuarios y privilegios (texto) ──
  {
    id: "mysql-usuarios-minimo-privilegio",
    skillId: "mysql",
    kind: "config",
    language: "text",
    title: "Cuentas con mínimo privilegio y roles",
    difficulty: 3,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Vas a preparar las cuentas de la base `tienda` en MySQL 8.4. Escribe las sentencias SQL que cumplan con todo lo siguiente:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Crea la cuenta `'api_tienda'@'10.0.%'` con una contraseña de al menos 12 caracteres y conexión cifrada obligatoria.",
          "Concede a `api_tienda` exactamente `SELECT`, `INSERT`, `UPDATE` y `DELETE` sobre `tienda.*`.",
          "Crea el rol `'tienda_reportes'` con solo `SELECT` sobre `tienda.*`.",
          "Crea la cuenta `'reportes'@'10.0.8.%'`, también con contraseña de al menos 12 caracteres y cifrado obligatorio, asígnale el rol y conviértelo en su rol por defecto.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nada de `ALL PRIVILEGES`, `*.*`, `WITH GRANT OPTION` ni hosts `'%'`: una inyección SQL con esos privilegios compromete todo el servidor.",
      },
    ],
    hints: [
      "`CREATE USER 'u'@'host' IDENTIFIED BY '...' REQUIRE SSL;`",
      "Después de `GRANT 'rol' TO 'u'@'host';` usa `SET DEFAULT ROLE 'rol' TO 'u'@'host';` para que el rol esté activo al conectarse.",
    ],
    starterCode: `CREATE USER 'api_tienda'@'%' IDENTIFIED BY 'cambiar';
GRANT ALL PRIVILEGES ON *.* TO 'api_tienda'@'%';
`,
    solution: `CREATE USER 'api_tienda'@'10.0.%'
  IDENTIFIED BY 'S3creto-largo-de-gestor'
  REQUIRE SSL;
GRANT SELECT, INSERT, UPDATE, DELETE ON tienda.* TO 'api_tienda'@'10.0.%';

CREATE ROLE 'tienda_reportes';
GRANT SELECT ON tienda.* TO 'tienda_reportes';

CREATE USER 'reportes'@'10.0.8.%'
  IDENTIFIED BY 'Otro-secreto-muy-largo'
  REQUIRE SSL;
GRANT 'tienda_reportes' TO 'reportes'@'10.0.8.%';
SET DEFAULT ROLE 'tienda_reportes' TO 'reportes'@'10.0.8.%';
`,
    checks: [
      {
        name: "crea api_tienda restringida a 10.0.%",
        test: ({ raw }) => (createUser(raw, API) ? true : "Crea la cuenta exactamente como `'api_tienda'@'10.0.%'` (no uses el host `'%'`)."),
      },
      {
        name: "api_tienda tiene permisos DML sobre tienda.*",
        test: ({ raw }) => {
          const g = stmts(raw).find((s) => s.startsWith("grant ") && s.endsWith(`on tienda.* to ${API}`));
          if (!g) return "Concede los permisos con `GRANT ... ON tienda.* TO 'api_tienda'@'10.0.%';`.";
          const privs = g.replace(/^grant\s+/, "").replace(/\s+on\s+tienda\.\*.*$/, "").split(",").map((p) => p.trim()).sort().join(",");
          return privs === "delete,insert,select,update" ? true : "Concede exactamente SELECT, INSERT, UPDATE y DELETE a api_tienda.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "sin privilegios excesivos",
        test: ({ raw }) => {
          const t = norm(raw);
          if (/\ball(\s+privileges)?\s+on\b/.test(t)) return "No uses `ALL PRIVILEGES`.";
          if (/\bon\s+\*\.\*/.test(t)) return "No concedas privilegios globales `*.*`.";
          if (/with\s+grant\s+option/.test(t)) return "No uses `WITH GRANT OPTION`.";
          if (/@'%'/.test(t)) return "No crees cuentas con host `'%'`.";
          return /\b(file|super|process|shutdown)\b/.test(t) ? "No concedas FILE, SUPER, PROCESS ni SHUTDOWN." : true;
        },
      },
      {
        name: "cifrado obligatorio y contraseñas largas",
        test: ({ raw }) => {
          for (const acc of [API, REP]) {
            const s = createUser(raw, acc);
            if (!s) return `Falta crear la cuenta ${acc}.`;
            if (!/\brequire\s+(ssl|x509)\b/.test(s)) return `Agrega \`REQUIRE SSL\` a ${acc}.`;
            const pw = s.match(/identified\s+(with\s+\w+\s+)?by\s+'([^']*)'/);
            if (!pw || (pw[2] ?? "").length < 12) return `La contraseña de ${acc} debe tener al menos 12 caracteres.`;
          }
          return true;
        },
      },
      {
        name: "rol tienda_reportes de solo lectura",
        test: ({ raw }) => {
          const ss = stmts(raw);
          if (!ss.some((s) => /^create\s+role\s+(if\s+not\s+exists\s+)?.*'tienda_reportes'/.test(s))) return "Crea el rol con `CREATE ROLE 'tienda_reportes';`.";
          const g = ss.find((s) => /^grant\s+.+\s+on\s+tienda\.\*\s+to\s+'tienda_reportes'(@'%')?$/.test(s));
          if (!g) return "Concede permisos al rol con `GRANT SELECT ON tienda.* TO 'tienda_reportes';`.";
          return /^grant\s+select\s+on\b/.test(g) ? true : "El rol tienda_reportes debe tener solo SELECT.";
        },
      },
      {
        name: "reportes recibe el rol como predeterminado",
        test: ({ raw }) => {
          const ss = stmts(raw);
          if (!ss.some((s) => s === `grant 'tienda_reportes' to ${REP}`)) return "Asigna el rol con `GRANT 'tienda_reportes' TO 'reportes'@'10.0.8.%';`.";
          const def = ss.some((s) => s === `set default role 'tienda_reportes' to ${REP}` || s === `set default role all to ${REP}` || s === `alter user ${REP} default role 'tienda_reportes'`);
          return def ? true : "Activa el rol al conectar con `SET DEFAULT ROLE 'tienda_reportes' TO 'reportes'@'10.0.8.%';`.";
        },
      },
      {
        name: "reportes no tiene privilegios directos de escritura",
        test: ({ raw }) =>
          stmts(raw).some((s) => s.startsWith("grant ") && s.endsWith(`to ${REP}`) && /\b(insert|update|delete|create|drop|alter)\b/.test(s))
            ? "La cuenta reportes solo debe recibir el rol de lectura."
            : true,
      },
    ],
  },
];

export default exercises;
