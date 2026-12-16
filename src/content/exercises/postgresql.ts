import type { Exercise } from "../exercise-types";

/** Normaliza SQL escrito como texto: quita comentarios `--` y `/* *\/`, colapsa espacios y pasa a minúsculas. */
const norm = (raw: string) =>
  raw
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/--[^\n]*/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

/** Divide el texto en sentencias por `;` (suficiente para DDL sin funciones con cuerpo). */
const stmts = (raw: string) =>
  norm(raw)
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);

const createIndexes = (raw: string) => stmts(raw).filter((s) => /^create\s+(unique\s+)?index\b/.test(s));
const ginStmt = (raw: string) => createIndexes(raw).find((s) => /\busing\s+gin\b/.test(s) && /\(\s*atributos\b/.test(s));
const partialStmt = (raw: string) => createIndexes(raw).find((s) => /\(\s*creado_en\b/.test(s) && /\bwhere\b/.test(s));

const policyStmt = (raw: string) => stmts(raw).find((s) => /^create\s+policy\b/.test(s));
const tenantCond = /(tenant_id\s*=\s*\(?\s*(cast\s*\(\s*)?current_setting\s*\(\s*'app\.tenant_id'|current_setting\s*\(\s*'app\.tenant_id'[^)]*\)\s*\)?\s*::\s*\w+\s*\)?\s*=\s*tenant_id)/;

const exercises: Exercise[] = [
  // ── 1) Agregación básica ──
  {
    id: "postgresql-ingresos-por-categoria",
    skillId: "postgresql",
    kind: "sql",
    language: "sql",
    title: "Ingresos por categoría",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "Tienes las tablas `productos(id, nombre, categoria)` y `ventas(id, producto_id, cantidad, precio_unitario)`. Escribe una consulta que devuelva, por cada categoría **con al menos una venta**, las columnas `categoria`, `unidades` (suma de `cantidad`) e `ingresos` (suma de `cantidad * precio_unitario`).",
      },
      {
        type: "p",
        text: "Ordena por `ingresos` de mayor a menor y, en caso de empate, por `categoria` alfabéticamente.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `categoria   | unidades | ingresos
pantallas   | 1        | 300
perifericos | 6        | 210
accesorios  | 5        | 50`,
      },
      {
        type: "callout",
        tone: "info",
        text: "La consulta se ejecuta en un motor compatible con SQL estándar; lo que escribas aquí funciona igual en PostgreSQL.",
      },
    ],
    hints: [
      "Une `ventas` con `productos` con un `JOIN` y agrupa por `categoria`.",
      "Un `JOIN` interno descarta automáticamente las categorías sin ventas.",
    ],
    schema: `CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, categoria TEXT NOT NULL);
CREATE TABLE ventas (id INTEGER PRIMARY KEY, producto_id INTEGER NOT NULL REFERENCES productos(id), cantidad INTEGER NOT NULL, precio_unitario INTEGER NOT NULL);
INSERT INTO productos VALUES (1,'Teclado','perifericos'),(2,'Mouse','perifericos'),(3,'Monitor','pantallas'),(4,'Cable HDMI','accesorios');
INSERT INTO ventas VALUES (1,1,2,50),(2,2,3,20),(3,3,1,300),(4,1,1,50),(5,4,5,10);`,
    starterCode: `SELECT categoria
FROM productos;
`,
    solution: `SELECT p.categoria,
       SUM(v.cantidad) AS unidades,
       SUM(v.cantidad * v.precio_unitario) AS ingresos
FROM ventas v
JOIN productos p ON p.id = v.producto_id
GROUP BY p.categoria
ORDER BY ingresos DESC, p.categoria;
`,
    tests: [
      {
        name: "datos base",
        expected: { columns: ["categoria", "unidades", "ingresos"], rows: [["pantallas", 1, 300], ["perifericos", 6, 210], ["accesorios", 5, 50]] },
        ordered: true,
      },
      {
        name: "sin ventas de monitores",
        setup: "DELETE FROM ventas WHERE producto_id = 3;",
        expected: { rows: [["perifericos", 6, 210], ["accesorios", 5, 50]] },
        ordered: true,
      },
    ],
    hiddenTests: [
      {
        name: "empate en ingresos",
        setup: "INSERT INTO ventas VALUES (6,4,16,10);",
        expected: { rows: [["pantallas", 1, 300], ["accesorios", 21, 210], ["perifericos", 6, 210]] },
        ordered: true,
      },
      { name: "sin ventas", setup: "DELETE FROM ventas;", expected: { rows: [] } },
      {
        name: "categoría sin ventas no aparece",
        setup: "INSERT INTO productos VALUES (5,'Webcam','video');",
        expected: { rows: [["pantallas", 1, 300], ["perifericos", 6, 210], ["accesorios", 5, 50]] },
        ordered: true,
      },
      {
        name: "cantidades grandes",
        setup: "INSERT INTO ventas VALUES (6,3,1000,300);",
        expected: { rows: [["pantallas", 1001, 300300], ["perifericos", 6, 210], ["accesorios", 5, 50]] },
        ordered: true,
      },
    ],
  },

  // ── 2) Funciones de ventana ──
  {
    id: "postgresql-top-salarios-por-departamento",
    skillId: "postgresql",
    kind: "sql",
    language: "sql",
    title: "Los dos salarios más altos por departamento",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "En la tabla `empleados(id, nombre, departamento, salario)` encuentra, para cada departamento, a las personas con los **dos niveles de salario más altos**. Si hay empates, todas las personas empatadas comparten posición y las posiciones no dejan huecos (100, 100, 90 son posiciones 1, 1 y 2).",
      },
      {
        type: "p",
        text: "Devuelve `departamento`, `nombre`, `salario` y `posicion`, ordenado por `departamento`, luego `posicion` y luego `nombre`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `departamento | nombre | salario | posicion
rrhh         | Hugo   | 3500    | 1
tec          | Eva    | 7000    | 1
tec          | Fede   | 6500    | 2
ventas       | Ana    | 5000    | 1
ventas       | Beto   | 4000    | 2
ventas       | Caro   | 4000    | 2`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Las funciones de ventana no pueden usarse en `WHERE`: calcula la posición en una CTE o subconsulta y filtra afuera.",
      },
    ],
    hints: [
      "`DENSE_RANK() OVER (PARTITION BY departamento ORDER BY salario DESC)` calcula la posición sin huecos.",
      "`ROW_NUMBER` no sirve aquí porque rompe los empates arbitrariamente.",
    ],
    schema: `CREATE TABLE empleados (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, departamento TEXT NOT NULL, salario INTEGER NOT NULL);
INSERT INTO empleados VALUES
 (1,'Ana','ventas',5000),(2,'Beto','ventas',4000),(3,'Caro','ventas',4000),(4,'Dani','ventas',3000),
 (5,'Eva','tec',7000),(6,'Fede','tec',6500),(7,'Gabi','tec',6000),(8,'Hugo','rrhh',3500);`,
    starterCode: `SELECT departamento, nombre, salario
FROM empleados
ORDER BY departamento, salario DESC;
`,
    solution: `WITH ranking AS (
  SELECT departamento, nombre, salario,
         DENSE_RANK() OVER (PARTITION BY departamento ORDER BY salario DESC) AS posicion
  FROM empleados
)
SELECT departamento, nombre, salario, posicion
FROM ranking
WHERE posicion <= 2
ORDER BY departamento, posicion, nombre;
`,
    tests: [
      {
        name: "datos base",
        expected: {
          columns: ["departamento", "nombre", "salario", "posicion"],
          rows: [
            ["rrhh", "Hugo", 3500, 1],
            ["tec", "Eva", 7000, 1],
            ["tec", "Fede", 6500, 2],
            ["ventas", "Ana", 5000, 1],
            ["ventas", "Beto", 4000, 2],
            ["ventas", "Caro", 4000, 2],
          ],
        },
        ordered: true,
      },
      {
        name: "empate en el primer lugar",
        setup: "UPDATE empleados SET salario = 7000 WHERE id = 6;",
        expected: {
          rows: [
            ["rrhh", "Hugo", 3500, 1],
            ["tec", "Eva", 7000, 1],
            ["tec", "Fede", 7000, 1],
            ["tec", "Gabi", 6000, 2],
            ["ventas", "Ana", 5000, 1],
            ["ventas", "Beto", 4000, 2],
            ["ventas", "Caro", 4000, 2],
          ],
        },
        ordered: true,
      },
    ],
    hiddenTests: [
      { name: "tabla vacía", setup: "DELETE FROM empleados;", expected: { rows: [] } },
      {
        name: "todo el departamento empatado",
        setup: "UPDATE empleados SET salario = 1000 WHERE departamento = 'ventas';",
        expected: {
          rows: [
            ["rrhh", "Hugo", 3500, 1],
            ["tec", "Eva", 7000, 1],
            ["tec", "Fede", 6500, 2],
            ["ventas", "Ana", 1000, 1],
            ["ventas", "Beto", 1000, 1],
            ["ventas", "Caro", 1000, 1],
            ["ventas", "Dani", 1000, 1],
          ],
        },
        ordered: true,
      },
      {
        name: "sale la primera, sube el resto",
        setup: "DELETE FROM empleados WHERE id = 1;",
        expected: {
          rows: [
            ["rrhh", "Hugo", 3500, 1],
            ["tec", "Eva", 7000, 1],
            ["tec", "Fede", 6500, 2],
            ["ventas", "Beto", 4000, 1],
            ["ventas", "Caro", 4000, 1],
            ["ventas", "Dani", 3000, 2],
          ],
        },
        ordered: true,
      },
      {
        name: "nombres con acentos",
        setup: "INSERT INTO empleados VALUES (9,'Íñigo','rrhh',3500),(10,'Zoe','rrhh',100);",
        expected: {
          rows: [
            ["rrhh", "Hugo", 3500, 1],
            ["rrhh", "Íñigo", 3500, 1],
            ["rrhh", "Zoe", 100, 2],
            ["tec", "Eva", 7000, 1],
            ["tec", "Fede", 6500, 2],
            ["ventas", "Ana", 5000, 1],
            ["ventas", "Beto", 4000, 2],
            ["ventas", "Caro", 4000, 2],
          ],
        },
        ordered: true,
      },
    ],
  },

  // ── 3) Índices propios de PostgreSQL (texto) ──
  {
    id: "postgresql-indices-jsonb-y-parcial",
    skillId: "postgresql",
    kind: "config",
    language: "text",
    title: "Índice GIN sobre JSONB e índice parcial",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "La tabla `productos(id bigint, nombre text, atributos jsonb, activo boolean, creado_en timestamptz)` tiene 50 millones de filas y recibe escrituras constantes. Dos consultas son lentas:",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT id, nombre FROM productos WHERE atributos @> '{"marca": "Acme"}';
SELECT id, nombre FROM productos WHERE activo ORDER BY creado_en DESC LIMIT 50;`,
      },
      {
        type: "list",
        items: [
          "Crea un índice llamado `productos_atributos_gin` de tipo **GIN** sobre `atributos`, usando la clase de operadores más compacta para consultas de contención (`@>`).",
          "Crea un índice **parcial** llamado `productos_activos_creado_idx` sobre `creado_en` que incluya solo los productos activos.",
          "Ambos deben crearse **sin bloquear las escrituras** de la tabla.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Recuerda que la opción que evita bloquear escrituras no puede ejecutarse dentro de un bloque de transacción.",
      },
    ],
    hints: [
      "La clase de operadores `jsonb_path_ops` es más pequeña que la predeterminada y soporta `@>`.",
      "Un índice parcial termina con una cláusula `WHERE`; `CREATE INDEX CONCURRENTLY` evita el bloqueo SHARE.",
    ],
    starterCode: `-- Escribe aquí tus sentencias CREATE INDEX
CREATE INDEX productos_atributos_idx ON productos (atributos);
`,
    solution: `CREATE INDEX CONCURRENTLY productos_atributos_gin
  ON productos USING gin (atributos jsonb_path_ops);

CREATE INDEX CONCURRENTLY productos_activos_creado_idx
  ON productos (creado_en DESC)
  WHERE activo;
`,
    checks: [
      {
        name: "índice GIN sobre atributos",
        test: ({ raw }) => (ginStmt(raw) ? true : "Crea un índice con `USING gin (atributos ...)` sobre la tabla productos."),
      },
      {
        name: "índice parcial de productos activos sobre creado_en",
        test: ({ raw }) => {
          const s = partialStmt(raw);
          if (!s) return "Crea un índice sobre `creado_en` con una cláusula `WHERE` que filtre los productos activos.";
          return /\bwhere\s+\(?\s*activo\s*(=\s*true|is\s+true)?\s*\)?\s*$/.test(s)
            ? true
            : "La condición del índice parcial debe ser `WHERE activo` (o `activo = true`).";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "usa la clase de operadores jsonb_path_ops",
        test: ({ raw }) => (/\(\s*atributos\s+jsonb_path_ops\s*\)/.test(ginStmt(raw) ?? "") ? true : "Usa `atributos jsonb_path_ops` dentro del índice GIN: es más compacto para `@>`."),
      },
      {
        name: "ambos índices se crean sin bloquear escrituras",
        test: ({ raw }) => {
          const idx = createIndexes(raw);
          if (idx.length < 2) return "Escribe las dos sentencias CREATE INDEX.";
          return idx.every((s) => /^create\s+index\s+concurrently\b/.test(s)) ? true : "Usa `CREATE INDEX CONCURRENTLY` en ambos índices.";
        },
      },
      {
        name: "nombres de los índices",
        test: ({ raw }) => {
          if (!/\bproductos_atributos_gin\b/.test(ginStmt(raw) ?? "")) return "El índice GIN debe llamarse `productos_atributos_gin`.";
          if (!/\bproductos_activos_creado_idx\b/.test(partialStmt(raw) ?? "")) return "El índice parcial debe llamarse `productos_activos_creado_idx`.";
          return true;
        },
      },
      {
        name: "los índices son sobre la tabla productos",
        test: ({ raw }) => {
          const idx = createIndexes(raw);
          return idx.length >= 2 && idx.every((s) => /\bon\s+(public\.)?productos\b/.test(s)) ? true : "Cada índice debe declararse `ON productos`.";
        },
      },
      {
        name: "no usa un bloque de transacción",
        test: ({ raw }) => (stmts(raw).some((s) => /^(begin|start\s+transaction)\b/.test(s)) ? "`CREATE INDEX CONCURRENTLY` no puede ir dentro de BEGIN ... COMMIT; quita el bloque de transacción." : true),
      },
    ],
  },

  // ── 4) CTE recursiva ──
  {
    id: "postgresql-arbol-de-categorias",
    skillId: "postgresql",
    kind: "sql",
    language: "sql",
    title: "Árbol de categorías con una CTE recursiva",
    difficulty: 3,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "La tabla `categorias(id, nombre, padre_id)` guarda una jerarquía: las categorías raíz tienen `padre_id` nulo. Devuelve todas las categorías **alcanzables desde una raíz** con tres columnas:",
      },
      {
        type: "list",
        items: [
          "`nombre`: el nombre de la categoría.",
          "`nivel`: 0 para las raíces, 1 para sus hijas y así sucesivamente.",
          "`ruta`: los nombres desde la raíz separados por ` > `, por ejemplo `Electrónica > Computación > Laptops`.",
        ],
      },
      { type: "p", text: "Ordena el resultado por `ruta`. Las categorías cuyo padre no existe no deben aparecer." },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `nombre      | nivel | ruta
Electrónica | 0     | Electrónica
Audio       | 1     | Electrónica > Audio
Computación | 1     | Electrónica > Computación
Laptops     | 2     | Electrónica > Computación > Laptops
...`,
      },
      {
        type: "callout",
        tone: "info",
        text: "`WITH RECURSIVE` funciona igual en PostgreSQL; allí además podrías acumular la ruta en un array o usar la cláusula `CYCLE` para detectar ciclos.",
      },
    ],
    hints: [
      "El término inicial selecciona las filas con `padre_id IS NULL`; el recursivo une `categorias` con la CTE por `padre_id = id`.",
      "Concatena cadenas con `||`: `c.ruta || ' > ' || h.nombre`.",
    ],
    schema: `CREATE TABLE categorias (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, padre_id INTEGER);
INSERT INTO categorias VALUES
 (1,'Electrónica',NULL),(2,'Computación',1),(3,'Laptops',2),(4,'Audio',1),
 (5,'Hogar',NULL),(6,'Cocina',5),(7,'Gamer',3);`,
    starterCode: `SELECT nombre, 0 AS nivel, nombre AS ruta
FROM categorias
WHERE padre_id IS NULL
ORDER BY ruta;
`,
    solution: `WITH RECURSIVE arbol AS (
  SELECT id, nombre, 0 AS nivel, nombre AS ruta
  FROM categorias
  WHERE padre_id IS NULL
  UNION ALL
  SELECT h.id, h.nombre, a.nivel + 1, a.ruta || ' > ' || h.nombre
  FROM categorias h
  JOIN arbol a ON h.padre_id = a.id
)
SELECT nombre, nivel, ruta
FROM arbol
ORDER BY ruta;
`,
    tests: [
      {
        name: "datos base",
        expected: {
          columns: ["nombre", "nivel", "ruta"],
          rows: [
            ["Electrónica", 0, "Electrónica"],
            ["Audio", 1, "Electrónica > Audio"],
            ["Computación", 1, "Electrónica > Computación"],
            ["Laptops", 2, "Electrónica > Computación > Laptops"],
            ["Gamer", 3, "Electrónica > Computación > Laptops > Gamer"],
            ["Hogar", 0, "Hogar"],
            ["Cocina", 1, "Hogar > Cocina"],
          ],
        },
        ordered: true,
      },
      {
        name: "un solo árbol",
        setup: "DELETE FROM categorias WHERE id IN (5,6);",
        expected: {
          rows: [
            ["Electrónica", 0, "Electrónica"],
            ["Audio", 1, "Electrónica > Audio"],
            ["Computación", 1, "Electrónica > Computación"],
            ["Laptops", 2, "Electrónica > Computación > Laptops"],
            ["Gamer", 3, "Electrónica > Computación > Laptops > Gamer"],
          ],
        },
        ordered: true,
      },
    ],
    hiddenTests: [
      { name: "tabla vacía", setup: "DELETE FROM categorias;", expected: { rows: [] } },
      {
        name: "huérfana excluida",
        setup: "INSERT INTO categorias VALUES (8,'Huérfana',99),(9,'Nieta huérfana',8);",
        expected: {
          rows: [
            ["Electrónica", 0, "Electrónica"],
            ["Audio", 1, "Electrónica > Audio"],
            ["Computación", 1, "Electrónica > Computación"],
            ["Laptops", 2, "Electrónica > Computación > Laptops"],
            ["Gamer", 3, "Electrónica > Computación > Laptops > Gamer"],
            ["Hogar", 0, "Hogar"],
            ["Cocina", 1, "Hogar > Cocina"],
          ],
        },
        ordered: true,
      },
      {
        name: "nivel profundo",
        setup: "INSERT INTO categorias VALUES (8,'RTX',7),(9,'Accesorios RTX',8);",
        expected: {
          rows: [
            ["Electrónica", 0, "Electrónica"],
            ["Audio", 1, "Electrónica > Audio"],
            ["Computación", 1, "Electrónica > Computación"],
            ["Laptops", 2, "Electrónica > Computación > Laptops"],
            ["Gamer", 3, "Electrónica > Computación > Laptops > Gamer"],
            ["RTX", 4, "Electrónica > Computación > Laptops > Gamer > RTX"],
            ["Accesorios RTX", 5, "Electrónica > Computación > Laptops > Gamer > RTX > Accesorios RTX"],
            ["Hogar", 0, "Hogar"],
            ["Cocina", 1, "Hogar > Cocina"],
          ],
        },
        ordered: true,
      },
      {
        name: "nueva raíz",
        setup: "INSERT INTO categorias VALUES (8,'Libros',NULL),(9,'Ficción',8);",
        expected: {
          rows: [
            ["Electrónica", 0, "Electrónica"],
            ["Audio", 1, "Electrónica > Audio"],
            ["Computación", 1, "Electrónica > Computación"],
            ["Laptops", 2, "Electrónica > Computación > Laptops"],
            ["Gamer", 3, "Electrónica > Computación > Laptops > Gamer"],
            ["Hogar", 0, "Hogar"],
            ["Cocina", 1, "Hogar > Cocina"],
            ["Libros", 0, "Libros"],
            ["Ficción", 1, "Libros > Ficción"],
          ],
        },
        ordered: true,
      },
    ],
  },

  // ── 5) Row-Level Security (texto) ──
  {
    id: "postgresql-rls-multi-tenant",
    skillId: "postgresql",
    kind: "config",
    language: "text",
    title: "Aislar tenants con Row-Level Security",
    difficulty: 3,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Tu SaaS guarda las facturas de todos los clientes en `facturas(id bigint, tenant_id bigint, total numeric)`. La API se conecta con el rol `app_api` y, en cada transacción, ejecuta `SELECT set_config('app.tenant_id', '<id>', true)`. Escribe el SQL para que sea **imposible** leer o escribir facturas de otro tenant, aunque una consulta olvide filtrar:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Habilita Row-Level Security en `facturas` y fuérzala también para el dueño de la tabla.",
          "Crea una política llamada `facturas_por_tenant` para todas las operaciones, aplicada solo al rol `app_api`, que compare `tenant_id` con `current_setting('app.tenant_id')` convertido a `bigint`, tanto para filtrar filas existentes como para validar filas nuevas.",
          "Concede a `app_api` exactamente `SELECT`, `INSERT`, `UPDATE` y `DELETE` sobre `facturas`, nada más.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un rol con `BYPASSRLS` o superusuario ignora todas las políticas: no lo uses para la aplicación.",
      },
    ],
    hints: [
      "Necesitas `ENABLE ROW LEVEL SECURITY` y `FORCE ROW LEVEL SECURITY` en dos `ALTER TABLE`.",
      "`USING (...)` filtra lo existente y `WITH CHECK (...)` valida lo que se escribe; usa la misma condición en ambas.",
    ],
    starterCode: `ALTER TABLE facturas ENABLE ROW LEVEL SECURITY;

-- Crea aquí la política y los permisos
`,
    solution: `ALTER TABLE facturas ENABLE ROW LEVEL SECURITY;
ALTER TABLE facturas FORCE ROW LEVEL SECURITY;

CREATE POLICY facturas_por_tenant ON facturas
  FOR ALL
  TO app_api
  USING (tenant_id = current_setting('app.tenant_id')::bigint)
  WITH CHECK (tenant_id = current_setting('app.tenant_id')::bigint);

GRANT SELECT, INSERT, UPDATE, DELETE ON facturas TO app_api;
`,
    checks: [
      {
        name: "RLS habilitado en facturas",
        test: ({ raw }) => (stmts(raw).some((s) => /^alter\s+table\s+(only\s+)?(public\.)?facturas\s+enable\s+row\s+level\s+security$/.test(s)) ? true : "Agrega `ALTER TABLE facturas ENABLE ROW LEVEL SECURITY;`."),
      },
      {
        name: "política que filtra por tenant_id",
        test: ({ raw }) => {
          const p = policyStmt(raw);
          if (!p) return "Crea la política con `CREATE POLICY facturas_por_tenant ON facturas ...`.";
          if (!/^create\s+policy\s+facturas_por_tenant\s+on\s+(public\.)?facturas\b/.test(p)) return "La política debe llamarse `facturas_por_tenant` y declararse `ON facturas`.";
          const using = p.split(/\bwith\s+check\b/)[0] ?? "";
          return /\busing\s*\(/.test(using) && tenantCond.test(using) ? true : "La cláusula `USING` debe comparar `tenant_id` con `current_setting('app.tenant_id')`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "RLS forzado también para el dueño",
        test: ({ raw }) => (stmts(raw).some((s) => /^alter\s+table\s+(only\s+)?(public\.)?facturas\s+force\s+row\s+level\s+security$/.test(s)) ? true : "Agrega `ALTER TABLE facturas FORCE ROW LEVEL SECURITY;` para que el dueño tampoco la evite."),
      },
      {
        name: "WITH CHECK valida las filas escritas",
        test: ({ raw }) => {
          const p = policyStmt(raw) ?? "";
          const parts = p.split(/\bwith\s+check\b/);
          return parts.length === 2 && tenantCond.test(parts[1] ?? "") ? true : "Agrega `WITH CHECK (tenant_id = current_setting('app.tenant_id')::bigint)` para impedir escribir filas de otro tenant.";
        },
      },
      {
        name: "convierte el ajuste a bigint",
        test: ({ raw }) => {
          const p = policyStmt(raw) ?? "";
          const casts = p.match(/current_setting\s*\(\s*'app\.tenant_id'[^)]*\)\s*(\)\s*)?(::\s*(bigint|int8)|as\s+(bigint|int8)\s*\))/g) ?? [];
          return casts.length >= 2 ? true : "`current_setting` devuelve text: conviértelo con `::bigint` en USING y en WITH CHECK.";
        },
      },
      {
        name: "política para todas las operaciones y solo para app_api",
        test: ({ raw }) => {
          const p = policyStmt(raw) ?? "";
          if (/\bfor\s+(select|insert|update|delete)\b/.test(p)) return "La política debe cubrir todas las operaciones (`FOR ALL` o sin cláusula FOR).";
          return /\bto\s+app_api\b/.test(p) ? true : "Aplica la política solo al rol de la aplicación con `TO app_api`.";
        },
      },
      {
        name: "permisos mínimos para app_api",
        test: ({ raw }) => {
          const grants = stmts(raw).filter((s) => /^grant\b/.test(s));
          const g = grants.find((s) => /\bon\s+(table\s+)?(public\.)?facturas\s+to\s+app_api$/.test(s));
          if (!g) return "Concede los permisos con `GRANT ... ON facturas TO app_api;`.";
          if (/\ball\b|\btruncate\b|\breferences\b|\btrigger\b/.test(g)) return "No concedas ALL, TRUNCATE, REFERENCES ni TRIGGER: solo SELECT, INSERT, UPDATE y DELETE.";
          const ok = ["select", "insert", "update", "delete"].every((x) => new RegExp(`\\b${x}\\b`).test(g));
          if (!ok) return "Incluye SELECT, INSERT, UPDATE y DELETE en el GRANT.";
          return /bypassrls|superuser/.test(norm(raw)) ? "No otorgues BYPASSRLS ni SUPERUSER: anularían la política." : true;
        },
      },
    ],
  },
];

export default exercises;
