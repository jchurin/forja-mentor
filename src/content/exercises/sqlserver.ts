import type { Exercise } from "../exercise-types";

/** Quita comentarios T-SQL y normaliza espacios para que los chequeos sean robustos. */
function limpiar(raw: string): string {
  return raw
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/--[^\n]*/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Convierte una lista de columnas `[A] ASC, B DESC` en nombres en minúscula sin corchetes. */
function columnas(lista: string | undefined): string[] {
  if (!lista) return [];
  return lista
    .split(",")
    .map((c) => c.trim().replace(/\s+(ASC|DESC)$/i, "").replace(/[[\]]/g, "").toLowerCase())
    .filter(Boolean);
}

function indiceInfo(raw: string) {
  const sql = limpiar(raw);
  const m = sql.match(
    /CREATE\s+NONCLUSTERED\s+INDEX\s+\[?(\w+)\]?\s+ON\s+((?:\[?\w+\]?\.)?\[?\w+\]?)\s*\(([^)]*)\)(?:\s*INCLUDE\s*\(([^)]*)\))?/i,
  );
  if (!m) return null;
  return {
    nombre: m[1] ?? "",
    tabla: (m[2] ?? "").replace(/[[\]]/g, "").toLowerCase(),
    claves: columnas(m[3]),
    clavesRaw: m[3] ?? "",
    incluidas: columnas(m[4]),
    resto: sql.slice((m.index ?? 0) + m[0].length),
  };
}

/** Posición de un patrón en el texto limpio, o -1. */
function pos(sql: string, re: RegExp): number {
  const m = re.exec(sql);
  return m ? m.index : -1;
}

const exercises: Exercise[] = [
  // ── 1) SQL portable: LEFT JOIN + agregación ──
  {
    id: "sqlserver-ventas-por-cliente",
    skillId: "sqlserver",
    kind: "sql",
    language: "sql",
    title: "Ventas por cliente, incluidos los que no compraron",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "El equipo comercial quiere un reporte con **todos** los clientes, también los que todavía no tienen pedidos. Devuelve las columnas `nombre`, `pedidos` (cantidad de pedidos) y `total` (suma de `pedidos.total`, o `0` si no tiene pedidos).",
      },
      {
        type: "p",
        text: "Ordena por `total` descendente y, a igualdad de total, por `nombre` ascendente. La consulta se ejecuta en SQLite, pero es exactamente la misma que escribirías en SQL Server.",
      },
      {
        type: "code",
        lang: "text",
        code: `nombre | pedidos | total
Beto   | 1       | 300
Ana    | 2       | 150
...
Dani   | 0       | 0`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Con `LEFT JOIN`, cuenta una columna de la tabla derecha (`COUNT(p.id)`) y no `COUNT(*)`, o los clientes sin pedidos aparecerán con 1.",
      },
    ],
    hints: ["`COALESCE(SUM(p.total), 0)` convierte el NULL de los clientes sin pedidos en 0."],
    schema: `CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL REFERENCES clientes(id), total INTEGER NOT NULL);
INSERT INTO clientes VALUES (1,'Ana'),(2,'Beto'),(3,'Caro'),(4,'Dani');
INSERT INTO pedidos VALUES (1,1,100),(2,1,50),(3,2,300),(4,3,20),(5,3,30);`,
    starterCode: `SELECT c.nombre
FROM clientes c
JOIN pedidos p ON p.cliente_id = c.id;
`,
    solution: `SELECT c.nombre,
       COUNT(p.id) AS pedidos,
       COALESCE(SUM(p.total), 0) AS total
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
GROUP BY c.id, c.nombre
ORDER BY total DESC, c.nombre;
`,
    tests: [
      {
        name: "datos base",
        expected: {
          columns: ["nombre", "pedidos", "total"],
          rows: [["Beto", 1, 300], ["Ana", 2, 150], ["Caro", 2, 50], ["Dani", 0, 0]],
        },
        ordered: true,
      },
      {
        name: "empate de totales se ordena por nombre",
        setup: "INSERT INTO pedidos VALUES (6,3,100);",
        expected: { rows: [["Beto", 1, 300], ["Ana", 2, 150], ["Caro", 3, 150], ["Dani", 0, 0]] },
        ordered: true,
      },
    ],
    hiddenTests: [
      {
        name: "sin ningún pedido",
        setup: "DELETE FROM pedidos;",
        expected: { rows: [["Ana", 0, 0], ["Beto", 0, 0], ["Caro", 0, 0], ["Dani", 0, 0]] },
        ordered: true,
      },
      {
        name: "cliente nuevo sin pedidos",
        setup: "INSERT INTO clientes VALUES (5,'Eva');",
        expected: { rows: [["Beto", 1, 300], ["Ana", 2, 150], ["Caro", 2, 50], ["Dani", 0, 0], ["Eva", 0, 0]] },
        ordered: true,
      },
      {
        name: "muchos pedidos de un cliente",
        setup: "INSERT INTO pedidos VALUES (6,4,1000),(7,4,1000),(8,4,1);",
        expected: { rows: [["Dani", 3, 2001], ["Beto", 1, 300], ["Ana", 2, 150], ["Caro", 2, 50]] },
        ordered: true,
      },
    ],
  },

  // ── 2) T-SQL específico: TOP WITH TIES ──
  {
    id: "sqlserver-top-con-empates",
    skillId: "sqlserver",
    kind: "config",
    language: "text",
    title: "Los productos más caros con TOP WITH TIES",
    difficulty: 1,
    minutes: 8,
    prompt: [
      {
        type: "p",
        text: "Escribe una consulta T-SQL que devuelva `ProductoId`, `Nombre` y `Precio` de la tabla `dbo.Productos` con los **3 productos más caros**, incluyendo los que empaten en precio con el tercero.",
      },
      {
        type: "list",
        items: [
          "Usa la sintaxis de SQL Server: `TOP (3)` con `WITH TIES`. No uses `LIMIT`.",
          "Ordena por `Precio` de mayor a menor (`WITH TIES` exige `ORDER BY`).",
          "Lista las columnas explícitamente; no uses `SELECT *`.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Este ejercicio se valida por su sintaxis, no se ejecuta. Escribe una sola consulta.",
      },
    ],
    hints: ["La forma es `SELECT TOP (n) WITH TIES columnas FROM tabla ORDER BY columna DESC;`."],
    starterCode: `SELECT * FROM dbo.Productos
ORDER BY Precio
LIMIT 3;
`,
    solution: `SELECT TOP (3) WITH TIES ProductoId, Nombre, Precio
FROM dbo.Productos
ORDER BY Precio DESC;
`,
    checks: [
      {
        name: "usa TOP (3)",
        test: ({ raw }) => /\bSELECT\s+TOP\s*\(?\s*3\s*\)?\s/i.test(limpiar(raw)) || "Empieza con `SELECT TOP (3) ...`.",
      },
      {
        name: "no usa LIMIT",
        test: ({ raw }) => !/\bLIMIT\b/i.test(limpiar(raw)) || "`LIMIT` no existe en T-SQL; usa `TOP`.",
      },
    ],
    hiddenChecks: [
      {
        name: "incluye WITH TIES",
        test: ({ raw }) => /\bTOP\s*\(?\s*3\s*\)?\s+WITH\s+TIES\b/i.test(limpiar(raw)) || "Agrega `WITH TIES` justo después de `TOP (3)`.",
      },
      {
        name: "ordena por Precio descendente",
        test: ({ raw }) => /\bORDER\s+BY\s+\[?Precio\]?\s+DESC\b/i.test(limpiar(raw)) || "Ordena con `ORDER BY Precio DESC`.",
      },
      {
        name: "lee de dbo.Productos",
        test: ({ raw }) => /\bFROM\s+\[?dbo\]?\.\[?Productos\]?/i.test(limpiar(raw)) || "La tabla es `dbo.Productos` (incluye el esquema).",
      },
      {
        name: "columnas explícitas",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          if (/\bSELECT\b[^;]*\*/i.test(sql.split(/\bFROM\b/i)[0] ?? "")) return "No uses `SELECT *`; lista ProductoId, Nombre y Precio.";
          const sel = sql.split(/\bFROM\b/i)[0] ?? "";
          return ["ProductoId", "Nombre", "Precio"].every((c) => new RegExp(`\\b${c}\\b`, "i").test(sel)) || "Selecciona ProductoId, Nombre y Precio.";
        },
      },
    ],
  },

  // ── 3) T-SQL específico: índice de cobertura con INCLUDE ──
  {
    id: "sqlserver-indice-de-cobertura-include",
    skillId: "sqlserver",
    kind: "config",
    language: "text",
    title: "Diseña un índice de cobertura con INCLUDE",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "La API de pedidos ejecuta miles de veces por minuto esta consulta y el plan muestra un Index Scan con Key Lookups:" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT PedidoId, CreadoEnUtc, Total, Moneda
FROM dbo.Pedidos
WHERE ClienteId = @clienteId AND Estado = @estado
ORDER BY CreadoEnUtc DESC;`,
      },
      {
        type: "p",
        text: "`PedidoId` es la clave del índice clustered. Escribe **un** `CREATE NONCLUSTERED INDEX` que permita resolverla con un Index Seek, sin Key Lookups y sin un operador Sort.",
      },
      {
        type: "list",
        items: [
          "El nombre del índice debe empezar con `IX_Pedidos`.",
          "Las columnas de igualdad (`ClienteId`, `Estado`) van primero en la clave, en cualquier orden, seguidas de `CreadoEnUtc`.",
          "Las columnas que solo se devuelven van en `INCLUDE`, no en la clave.",
          "Créalo con `WITH (ONLINE = ON)` para no bloquear la tabla en producción.",
        ],
      },
      { type: "callout", tone: "tip", text: "No hace falta incluir `PedidoId`: la clave clustered ya viaja en cada fila del índice nonclustered." },
    ],
    hints: [
      "Estructura: `CREATE NONCLUSTERED INDEX nombre ON dbo.Pedidos (claves) INCLUDE (columnas) WITH (ONLINE = ON);`",
      "Poner `CreadoEnUtc DESC` en la clave hace que las filas ya salgan en el orden pedido.",
    ],
    starterCode: `CREATE NONCLUSTERED INDEX IX_Pedidos_Cliente
ON dbo.Pedidos (ClienteId);
`,
    solution: `CREATE NONCLUSTERED INDEX IX_Pedidos_Cliente_Estado_Fecha
ON dbo.Pedidos (ClienteId, Estado, CreadoEnUtc DESC)
INCLUDE (Total, Moneda)
WITH (ONLINE = ON);
`,
    checks: [
      {
        name: "es un CREATE NONCLUSTERED INDEX sobre dbo.Pedidos",
        test: ({ raw }) => {
          const i = indiceInfo(raw);
          if (!i) return "Escribe `CREATE NONCLUSTERED INDEX nombre ON dbo.Pedidos (...)`.";
          if (i.tabla !== "dbo.pedidos") return "El índice debe crearse sobre `dbo.Pedidos`.";
          return /^IX_Pedidos/i.test(i.nombre) || "El nombre del índice debe empezar con `IX_Pedidos`.";
        },
      },
      {
        name: "las columnas de igualdad van primero",
        test: ({ raw }) => {
          const i = indiceInfo(raw);
          if (!i) return "No se encontró el índice.";
          const primeras = i.claves.slice(0, 2).sort().join(",");
          return primeras === "clienteid,estado" || "Las dos primeras columnas de la clave deben ser ClienteId y Estado.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "CreadoEnUtc es la tercera columna de la clave",
        test: ({ raw }) => {
          const i = indiceInfo(raw);
          return i?.claves[2] === "creadoenutc" || "Después de las columnas de igualdad, agrega CreadoEnUtc a la clave para evitar el Sort.";
        },
      },
      {
        name: "Total y Moneda están en INCLUDE",
        test: ({ raw }) => {
          const i = indiceInfo(raw);
          if (!i) return "No se encontró el índice.";
          return (i.incluidas.includes("total") && i.incluidas.includes("moneda")) || "Agrega `INCLUDE (Total, Moneda)` para evitar los Key Lookups.";
        },
      },
      {
        name: "la clave no lleva columnas que solo se devuelven",
        test: ({ raw }) => {
          const i = indiceInfo(raw);
          if (!i) return "No se encontró el índice.";
          if (i.claves.length !== 3) return "La clave debe tener exactamente ClienteId, Estado y CreadoEnUtc; el resto va en INCLUDE.";
          return !i.incluidas.some((c) => i.claves.includes(c)) || "No repitas columnas de la clave en INCLUDE.";
        },
      },
      {
        name: "se crea en línea",
        test: ({ raw }) => {
          const i = indiceInfo(raw);
          return (!!i && /WITH\s*\([^)]*ONLINE\s*=\s*ON/i.test(i.resto)) || "Agrega `WITH (ONLINE = ON)` al final.";
        },
      },
    ],
  },

  // ── 4) SQL portable: top N por grupo con funciones de ventana ──
  {
    id: "sqlserver-top-n-por-categoria",
    skillId: "sqlserver",
    kind: "sql",
    language: "sql",
    title: "Los 2 productos más vendidos de cada categoría",
    difficulty: 3,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Para cada categoría, devuelve los **2 productos con más unidades vendidas** (suma de `ventas.cantidad`). Columnas: `categoria`, `producto`, `unidades` y `posicion` (1 o 2).",
      },
      {
        type: "list",
        items: [
          "Solo cuentan los productos con al menos una venta; una categoría sin ventas no aparece.",
          "Si dos productos empatan en unidades, gana el de `nombre` alfabéticamente menor.",
          "Ordena el resultado por `categoria` y luego por `posicion`.",
        ],
      },
      {
        type: "code",
        lang: "text",
        code: `categoria | producto | unidades | posicion
Juegos    | Catan    | 10       | 1
Juegos    | Go       | 2        | 2
Libros    | Dune     | 8        | 1
Libros    | Ulises   | 7        | 2`,
      },
      {
        type: "callout",
        tone: "info",
        text: "En SQL Server resolverías el «top N por grupo» igual, con `ROW_NUMBER() OVER (PARTITION BY ...)`, o con `CROSS APPLY (SELECT TOP (2) ...)`. Aquí se ejecuta en SQLite, así que usa la versión con funciones de ventana.",
      },
    ],
    hints: [
      "Primero agrega en una CTE las unidades por producto; después numera con `ROW_NUMBER()` particionando por categoría.",
      "El desempate va en el `ORDER BY` de la ventana: `ORDER BY unidades DESC, producto`.",
    ],
    schema: `CREATE TABLE categorias (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, categoria_id INTEGER NOT NULL REFERENCES categorias(id));
CREATE TABLE ventas (id INTEGER PRIMARY KEY, producto_id INTEGER NOT NULL REFERENCES productos(id), cantidad INTEGER NOT NULL);
INSERT INTO categorias VALUES (1,'Libros'),(2,'Juegos'),(3,'Música');
INSERT INTO productos VALUES (1,'Dune',1),(2,'Emma',1),(3,'Ulises',1),(4,'Catan',2),(5,'Go',2),(6,'Jazz',3);
INSERT INTO ventas VALUES (1,1,5),(2,1,3),(3,2,4),(4,3,6),(5,3,1),(6,4,10),(7,5,2);`,
    starterCode: `SELECT c.nombre AS categoria, p.nombre AS producto, SUM(v.cantidad) AS unidades
FROM ventas v
JOIN productos p ON p.id = v.producto_id
JOIN categorias c ON c.id = p.categoria_id
GROUP BY p.id;
`,
    solution: `WITH totales AS (
  SELECT c.nombre AS categoria, p.nombre AS producto, SUM(v.cantidad) AS unidades
  FROM ventas v
  JOIN productos p ON p.id = v.producto_id
  JOIN categorias c ON c.id = p.categoria_id
  GROUP BY p.id, c.nombre, p.nombre
), ranking AS (
  SELECT categoria, producto, unidades,
         ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY unidades DESC, producto) AS posicion
  FROM totales
)
SELECT categoria, producto, unidades, posicion
FROM ranking
WHERE posicion <= 2
ORDER BY categoria, posicion;
`,
    tests: [
      {
        name: "datos base",
        expected: {
          columns: ["categoria", "producto", "unidades", "posicion"],
          rows: [
            ["Juegos", "Catan", 10, 1],
            ["Juegos", "Go", 2, 2],
            ["Libros", "Dune", 8, 1],
            ["Libros", "Ulises", 7, 2],
          ],
        },
        ordered: true,
      },
      {
        name: "una categoría con un solo producto vendido",
        setup: "INSERT INTO ventas VALUES (8,6,1);",
        expected: {
          rows: [
            ["Juegos", "Catan", 10, 1],
            ["Juegos", "Go", 2, 2],
            ["Libros", "Dune", 8, 1],
            ["Libros", "Ulises", 7, 2],
            ["Música", "Jazz", 1, 1],
          ],
        },
        ordered: true,
      },
    ],
    hiddenTests: [
      {
        name: "empate en unidades se desempata por nombre",
        setup: "INSERT INTO ventas VALUES (8,2,4);",
        expected: {
          rows: [
            ["Juegos", "Catan", 10, 1],
            ["Juegos", "Go", 2, 2],
            ["Libros", "Dune", 8, 1],
            ["Libros", "Emma", 8, 2],
          ],
        },
        ordered: true,
      },
      {
        name: "cambia el líder de una categoría",
        setup: "INSERT INTO ventas VALUES (8,5,20);",
        expected: {
          rows: [
            ["Juegos", "Go", 22, 1],
            ["Juegos", "Catan", 10, 2],
            ["Libros", "Dune", 8, 1],
            ["Libros", "Ulises", 7, 2],
          ],
        },
        ordered: true,
      },
      {
        name: "sin ventas",
        setup: "DELETE FROM ventas;",
        expected: { rows: [] },
      },
      {
        name: "suma varias ventas del mismo producto",
        setup: "INSERT INTO ventas VALUES (8,2,1),(9,2,1),(10,2,1),(11,2,1),(12,2,1);",
        expected: {
          rows: [
            ["Juegos", "Catan", 10, 1],
            ["Juegos", "Go", 2, 2],
            ["Libros", "Emma", 9, 1],
            ["Libros", "Dune", 8, 2],
          ],
        },
        ordered: true,
      },
    ],
  },

  // ── 5) T-SQL específico: TRY/CATCH con transacción ──
  {
    id: "sqlserver-transferencia-try-catch",
    skillId: "sqlserver",
    kind: "config",
    language: "text",
    title: "Procedimiento de transferencia con TRY/CATCH y THROW",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Escribe el procedimiento `dbo.usp_Transferir` que mueve dinero entre dos filas de `dbo.Cuentas (CuentaId int, Saldo decimal(19,4))` de forma atómica.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Créalo con `CREATE OR ALTER PROCEDURE dbo.usp_Transferir` y los parámetros `@Origen int`, `@Destino int` y `@Monto decimal(19,4)`.",
          "Activa `SET NOCOUNT ON` y `SET XACT_ABORT ON`.",
          "Si `@Monto <= 0`, lanza un error propio con `THROW` y un número mayor o igual a 50000, antes de abrir la transacción.",
          "Dentro de `BEGIN TRY` abre la transacción, ejecuta dos `UPDATE dbo.Cuentas` (restar en origen y sumar en destino) y confirma con `COMMIT`.",
          "En `BEGIN CATCH`, haz `ROLLBACK` solo si hay transacción (`XACT_STATE()` o `@@TRANCOUNT`) y relanza el error original con `THROW;` sin argumentos.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "No uses `RAISERROR` para relanzar: `THROW;` conserva el número y el mensaje del error original.",
      },
    ],
    hints: [
      "La instrucción anterior a `THROW` debe terminar en punto y coma.",
      "El orden es: BEGIN TRY → BEGIN TRANSACTION → UPDATE → UPDATE → COMMIT → END TRY → BEGIN CATCH → ROLLBACK → THROW → END CATCH.",
    ],
    starterCode: `CREATE PROCEDURE dbo.usp_Transferir
    @Origen int, @Destino int, @Monto decimal(19,4)
AS
BEGIN
    UPDATE dbo.Cuentas SET Saldo = Saldo - @Monto WHERE CuentaId = @Origen;
    UPDATE dbo.Cuentas SET Saldo = Saldo + @Monto WHERE CuentaId = @Destino;
END;
`,
    solution: `CREATE OR ALTER PROCEDURE dbo.usp_Transferir
    @Origen  int,
    @Destino int,
    @Monto   decimal(19,4)
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    IF @Monto <= 0
        THROW 50001, N'El monto debe ser positivo', 1;

    BEGIN TRY
        BEGIN TRANSACTION;

        UPDATE dbo.Cuentas SET Saldo = Saldo - @Monto WHERE CuentaId = @Origen;
        UPDATE dbo.Cuentas SET Saldo = Saldo + @Monto WHERE CuentaId = @Destino;

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION;
        THROW;
    END CATCH;
END;
`,
    checks: [
      {
        name: "CREATE OR ALTER con los tres parámetros",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          if (!/\bCREATE\s+OR\s+ALTER\s+PROC(EDURE)?\s+\[?dbo\]?\.\[?usp_Transferir\]?/i.test(sql)) return "Usa `CREATE OR ALTER PROCEDURE dbo.usp_Transferir`.";
          return ["@Origen", "@Destino", "@Monto"].every((p) => new RegExp(`${p}\\s+(int|decimal)`, "i").test(sql)) || "Declara @Origen int, @Destino int y @Monto decimal(19,4).";
        },
      },
      {
        name: "usa BEGIN TRY y BEGIN CATCH",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          return (/\bBEGIN\s+TRY\b/i.test(sql) && /\bEND\s+TRY\b/i.test(sql) && /\bBEGIN\s+CATCH\b/i.test(sql) && /\bEND\s+CATCH\b/i.test(sql)) || "Envuelve la lógica en `BEGIN TRY ... END TRY BEGIN CATCH ... END CATCH`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "SET NOCOUNT ON y SET XACT_ABORT ON",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          return (/\bSET\s+NOCOUNT\s+ON\b/i.test(sql) && /\bSET\s+XACT_ABORT\s+ON\b/i.test(sql)) || "Agrega `SET NOCOUNT ON;` y `SET XACT_ABORT ON;` al inicio del cuerpo.";
        },
      },
      {
        name: "valida el monto con THROW propio antes de la transacción",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          const v = pos(sql, /\bIF\s+@Monto\s*<=?\s*0\b/i);
          const t = pos(sql, /\bTHROW\s+5\d{4}\s*,/i);
          const tran = pos(sql, /\bBEGIN\s+TRAN(SACTION)?\b/i);
          if (v < 0 || t < 0) return "Valida `IF @Monto <= 0` y lanza `THROW 50001, N'mensaje', 1;`.";
          return (t > v && (tran < 0 || t < tran)) || "La validación del monto debe ir antes de `BEGIN TRANSACTION`.";
        },
      },
      {
        name: "la transacción vive dentro del TRY en el orden correcto",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          const orden = [
            pos(sql, /\bBEGIN\s+TRY\b/i),
            pos(sql, /\bBEGIN\s+TRAN(SACTION)?\b/i),
            pos(sql, /\bUPDATE\s+\[?dbo\]?\.\[?Cuentas\]?/i),
            pos(sql, /\bCOMMIT(\s+TRAN(SACTION)?)?\b/i),
            pos(sql, /\bEND\s+TRY\b/i),
          ];
          if (orden.some((x) => x < 0)) return "Faltan piezas: BEGIN TRY, BEGIN TRANSACTION, UPDATE dbo.Cuentas, COMMIT y END TRY.";
          const updates = sql.match(/\bUPDATE\s+\[?dbo\]?\.\[?Cuentas\]?/gi)?.length ?? 0;
          if (updates < 2) return "Necesitas dos `UPDATE dbo.Cuentas`: uno para el origen y otro para el destino.";
          return orden.every((x, i) => i === 0 || x > orden[i - 1]!) || "El orden debe ser BEGIN TRY → BEGIN TRANSACTION → UPDATE → COMMIT → END TRY.";
        },
      },
      {
        name: "el CATCH hace rollback condicional y relanza con THROW;",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          const ini = pos(sql, /\bBEGIN\s+CATCH\b/i);
          const fin = pos(sql, /\bEND\s+CATCH\b/i);
          if (ini < 0 || fin < ini) return "Falta el bloque BEGIN CATCH ... END CATCH.";
          const cuerpo = sql.slice(ini, fin);
          if (!/\b(XACT_STATE\s*\(\s*\)|@@TRANCOUNT)/i.test(cuerpo)) return "En el CATCH, verifica `XACT_STATE()` o `@@TRANCOUNT` antes del ROLLBACK.";
          if (!/\bROLLBACK\b/i.test(cuerpo)) return "Haz ROLLBACK de la transacción dentro del CATCH.";
          if (/\bRAISERROR\b/i.test(cuerpo)) return "Usa `THROW;` en lugar de RAISERROR para relanzar.";
          return /\bTHROW\s*;/i.test(cuerpo) || "Relanza el error original con `THROW;` sin argumentos.";
        },
      },
    ],
  },

  // ── 6) T-SQL específico: MERGE con OUTPUT ──
  {
    id: "sqlserver-merge-sincronizar-precios",
    skillId: "sqlserver",
    kind: "config",
    language: "text",
    title: "Sincroniza precios con MERGE y audita con OUTPUT",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Cada noche llega el catálogo del proveedor a `staging.Precios (Sku, Precio)`. Escribe **una** instrucción `MERGE` que sincronice `dbo.Precios (Sku, Precio)`:",
      },
      {
        type: "list",
        items: [
          "Destino `dbo.Precios` con la pista `WITH (HOLDLOCK)`, origen `staging.Precios`, emparejados por `Sku`.",
          "`WHEN MATCHED` **solo si el precio cambió** (agrega una condición con `AND`): actualiza `Precio`.",
          "`WHEN NOT MATCHED BY TARGET`: inserta el producto nuevo.",
          "`WHEN NOT MATCHED BY SOURCE`: bórralo con `DELETE`.",
          "Agrega `OUTPUT` con `$action`, el Sku y los precios anterior (`deleted.`) y nuevo (`inserted.`).",
          "Termina la instrucción con punto y coma (en `MERGE` es obligatorio).",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Sin la condición extra en `WHEN MATCHED`, actualizarías todas las filas aunque no cambiaran, generando log y bloqueos innecesarios.",
      },
    ],
    hints: [
      "Usa alias: `MERGE dbo.Precios WITH (HOLDLOCK) AS d USING staging.Precios AS o ON d.Sku = o.Sku`.",
      "El `OUTPUT` va después de todas las cláusulas `WHEN`.",
    ],
    starterCode: `MERGE dbo.Precios AS d
USING staging.Precios AS o
    ON d.Sku = o.Sku
WHEN MATCHED THEN
    UPDATE SET d.Precio = o.Precio
`,
    solution: `MERGE dbo.Precios WITH (HOLDLOCK) AS d
USING staging.Precios AS o
    ON d.Sku = o.Sku
WHEN MATCHED AND d.Precio <> o.Precio THEN
    UPDATE SET d.Precio = o.Precio
WHEN NOT MATCHED BY TARGET THEN
    INSERT (Sku, Precio) VALUES (o.Sku, o.Precio)
WHEN NOT MATCHED BY SOURCE THEN
    DELETE
OUTPUT $action AS Accion, COALESCE(inserted.Sku, deleted.Sku) AS Sku,
       deleted.Precio AS PrecioAnterior, inserted.Precio AS PrecioNuevo;
`,
    checks: [
      {
        name: "MERGE sobre dbo.Precios con HOLDLOCK",
        test: ({ raw }) => /^MERGE\s+(INTO\s+)?\[?dbo\]?\.\[?Precios\]?\s+WITH\s*\(\s*HOLDLOCK\s*\)/i.test(limpiar(raw)) || "Empieza con `MERGE dbo.Precios WITH (HOLDLOCK) AS d`.",
      },
      {
        name: "usa staging.Precios y empareja por Sku",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          if (!/\bUSING\s+\[?staging\]?\.\[?Precios\]?/i.test(sql)) return "El origen debe ser `USING staging.Precios AS o`.";
          return /\bON\s+\[?\w+\]?\.\[?Sku\]?\s*=\s*\[?\w+\]?\.\[?Sku\]?/i.test(sql) || "Empareja con `ON d.Sku = o.Sku`.";
        },
      },
      {
        name: "termina con punto y coma",
        test: ({ raw }) => /;\s*$/.test(limpiar(raw)) || "`MERGE` debe terminar con `;`.",
      },
    ],
    hiddenChecks: [
      {
        name: "WHEN MATCHED filtra los precios sin cambios",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          return /\bWHEN\s+MATCHED\s+AND\s+[^]*?\bPrecio\b[^]*?\bTHEN\s+UPDATE\b/i.test(sql) || "Agrega una condición: `WHEN MATCHED AND d.Precio <> o.Precio THEN UPDATE ...`.";
        },
      },
      {
        name: "inserta los productos nuevos",
        test: ({ raw }) => /\bWHEN\s+NOT\s+MATCHED(\s+BY\s+TARGET)?\s+THEN\s+INSERT\b/i.test(limpiar(raw)) || "Agrega `WHEN NOT MATCHED BY TARGET THEN INSERT (Sku, Precio) VALUES (...)`.",
      },
      {
        name: "borra los que ya no envía el proveedor",
        test: ({ raw }) => /\bWHEN\s+NOT\s+MATCHED\s+BY\s+SOURCE\s+THEN\s+DELETE\b/i.test(limpiar(raw)) || "Agrega `WHEN NOT MATCHED BY SOURCE THEN DELETE`.",
      },
      {
        name: "OUTPUT con $action, deleted e inserted después de los WHEN",
        test: ({ raw }) => {
          const sql = limpiar(raw);
          const o = pos(sql, /\bOUTPUT\b/i);
          if (o < 0) return "Falta la cláusula `OUTPUT`.";
          const ultimoWhen = sql.toUpperCase().lastIndexOf("WHEN ");
          if (ultimoWhen > o) return "`OUTPUT` debe ir después de todas las cláusulas `WHEN`.";
          const out = sql.slice(o);
          if (!/\$action\b/i.test(out)) return "Incluye `$action` en el OUTPUT.";
          return (/\bdeleted\.\[?Precio\]?/i.test(out) && /\binserted\.\[?Precio\]?/i.test(out)) || "Devuelve `deleted.Precio` e `inserted.Precio` en el OUTPUT.";
        },
      },
    ],
  },
];

export default exercises;
