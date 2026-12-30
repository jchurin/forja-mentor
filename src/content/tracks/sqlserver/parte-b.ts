import type { Lesson } from "../../types";

/**
 * SQL Server, parte B: programar en el servidor y rendimiento.
 * Plan: docs/curriculum/sqlserver.md
 */
const lessons: Lesson[] = [
  {
    slug: "sqlserver-variables-y-lotes",
    title: "Variables, lotes y control de flujo",
    summary: "Escribe scripts T-SQL con variables, IF y WHILE, entiende qué hace GO y por qué conviene pensar en conjuntos en lugar de filas sueltas.",
    skillId: "sqlserver",
    level: "intermedio",
    minutes: 8,
    module: "Programar en el servidor",
    objective: "escribir un script T-SQL con variables, decisiones y un bucle por lotes, y saber cuándo una variable deja de existir.",
    blocks: [
      {
        type: "p",
        text: "Cada noche hay que revisar cuántas facturas vencidas hay, avisar si son muchas y borrar los registros de eventos de hace más de 90 días. Una sola consulta no alcanza: necesitas guardar un resultado, tomar una decisión y repetir un trabajo. T-SQL te da lo básico de un lenguaje de programación para eso.",
      },
      {
        type: "term",
        term: "Lote (batch)",
        definition: "un grupo de instrucciones que tu herramienta envía junto al servidor. En SSMS, VS Code y sqlcmd, la palabra `GO` marca dónde termina cada lote.",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un espacio con nombre para guardar un valor mientras corre el lote. En T-SQL empieza con `@` y se declara con `DECLARE` y un tipo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en mensajes de radio que terminan con «cambio». Cada mensaje es un lote, y `GO` es el «cambio». Las variables son notas escritas en ese mensaje: el siguiente mensaje empieza con la hoja en blanco.",
      },
      { type: "h2", text: "Declarar, asignar y decidir" },
      {
        type: "code",
        lang: "sql",
        code: `DECLARE @hoy date = CAST(SYSUTCDATETIME() AS date),
        @vencidas int;

SELECT @vencidas = COUNT(*)
FROM dbo.Facturas
WHERE Vence < @hoy AND Pagada = 0;

IF @vencidas > 100
    PRINT N'Atención: ' + CAST(@vencidas AS nvarchar(10)) + N' facturas vencidas';
ELSE
    PRINT N'Todo en orden';
GO
-- Aquí @vencidas ya no existe: empezó otro lote`,
      },
      {
        type: "p",
        text: "`DECLARE` crea las variables y puede darles un valor inicial. `SELECT @vencidas = COUNT(*)` guarda el resultado de la consulta en la variable. `IF ... ELSE` decide; si un bloque tiene varias instrucciones, van entre `BEGIN` y `END`. `PRINT` muestra un mensaje en la pestaña de mensajes de tu herramienta.",
      },
      {
        type: "check",
        question: "Después del `GO` del ejemplo agregas `SELECT @vencidas;`. ¿Qué pasa?",
        options: [
          "Muestra el número de facturas vencidas, porque las variables duran toda la sesión.",
          "Da error: «Must declare the scalar variable», porque la variable vivía en el lote anterior.",
          "Muestra NULL, porque `GO` vacía las variables pero las deja declaradas para el lote siguiente.",
        ],
        answer: 1,
        explanation: "Las variables solo existen dentro del lote donde se declararon. `GO` cierra el lote, así que en el siguiente la variable no está declarada y SQL Server da error.",
      },
      { type: "h2", text: "SET o SELECT para asignar" },
      {
        type: "p",
        text: "Puedes asignar con `SET @x = (subconsulta)` o con `SELECT @x = columna FROM ...`. La diferencia aparece cuando la consulta devuelve varias filas: `SET` falla con un error, mientras que `SELECT` asigna en silencio el valor de una de ellas. Si esperas un único valor, `SET` te avisa cuando la realidad no coincide.",
      },
      {
        type: "check",
        question: "Haces `SELECT @email = Email FROM dbo.Clientes WHERE Nombre = N'Ana';` y hay tres clientas llamadas Ana. ¿Qué queda en `@email`?",
        options: [
          "Un error, porque hay varias filas.",
          "El email de una de ellas, sin ningún aviso.",
          "Los tres emails separados por comas, en una sola cadena.",
        ],
        answer: 1,
        explanation: "`SELECT` asigna fila por fila y queda el último valor procesado, sin error. Por eso es un bug silencioso. Con `SET @email = (SELECT Email FROM ...)` habrías recibido un error.",
      },
      { type: "h2", text: "Bucles con WHILE: pocos y por lotes" },
      {
        type: "p",
        text: "SQL Server está hecho para trabajar con **conjuntos**: un `UPDATE` que toca 10.000 filas de una vez es muchísimo más rápido que 10.000 `UPDATE` de una fila. Por eso, los bucles se usan poco. El caso clásico donde sí ayudan es partir un trabajo enorme en pedazos.",
      },
      {
        type: "code",
        lang: "sql",
        code: `DECLARE @filas int = 1;

WHILE @filas > 0
BEGIN
    DELETE TOP (5000) FROM dbo.EventosLog
    WHERE CreadoEnUtc < DATEADD(day, -90, SYSUTCDATETIME());

    SET @filas = @@ROWCOUNT;   -- filas que borró la última instrucción
END;`,
        caption: "Borra de a 5.000 filas hasta que no quede nada viejo.",
      },
      {
        type: "p",
        text: "Borrar 50 millones de filas en una sola instrucción llena el log y bloquea la tabla mucho tiempo. De a 5.000, cada vuelta es corta y deja trabajar al resto. `@@ROWCOUNT` dice cuántas filas afectó la instrucción anterior; cuando llega a 0, el bucle termina.",
      },
      {
        type: "compare",
        caption: "Dos formas de subir 5 % los precios de una categoría",
        columns: ["Fila por fila (bucle o cursor)", "Por conjunto"],
        rows: [
          { label: "Cómo se escribe", values: ["Recorrer cada producto y hacer un UPDATE", "Un solo `UPDATE ... WHERE CategoriaId = 7`"] },
          { label: "Velocidad", values: ["Lenta: un viaje por fila", "Rápida: el motor optimiza todo junto"] },
          { label: "Úsalo para", values: ["Casi nunca; sí para partir trabajos enormes en lotes", "Casi todo"] },
        ],
      },
      {
        type: "try",
        prompt: "Un script recorre con un `WHILE` cada producto de la categoría 7 y hace `UPDATE dbo.Productos SET Precio = Precio * 1.05 WHERE ProductoId = @id;`. Reescríbelo en una sola instrucción.",
        answer: "`UPDATE dbo.Productos SET Precio = Precio * 1.05 WHERE CategoriaId = 7;`. Hace lo mismo en una operación, y el motor puede usar índices y escribir el log de una vez.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Qué pasa si un script se corta a la mitad, después de restar dinero de una cuenta y antes de sumarla en otra? En la próxima lección vas a agrupar cambios en transacciones y a manejar los errores sin dejar nada a medias.",
      },
    ],
    keyTakeaways: [
      "`GO` separa lotes; las variables solo viven en su lote.",
      "Declara con `DECLARE @nombre tipo` y asigna con `SET` cuando esperas un solo valor.",
      "SQL Server rinde trabajando por conjuntos; evita recorrer filas una a una.",
      "Usa `WHILE` con `TOP` para partir trabajos enormes en lotes cortos.",
    ],
  },
  {
    slug: "sqlserver-transacciones-y-errores",
    title: "Transacciones y errores: todo o nada",
    summary: "Agrupa cambios con BEGIN TRANSACTION, COMMIT y ROLLBACK, y maneja errores con TRY/CATCH, XACT_ABORT y THROW sin dejar datos a medias.",
    skillId: "sqlserver",
    level: "intermedio",
    minutes: 10,
    module: "Programar en el servidor",
    objective: "escribir una operación de varios pasos que se confirma completa o se deshace completa, capturando y relanzando el error con TRY/CATCH y THROW.",
    blocks: [
      {
        type: "p",
        text: "Una billetera virtual transfiere 500 de Ana a Beto: resta de una cuenta y suma en la otra. Justo entre los dos pasos, la conexión se corta. Ana perdió 500 y Beto no recibió nada. El dinero se evaporó.",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de cambios que la base trata como uno solo: o se guardan todos (COMMIT) o no se guarda ninguno (ROLLBACK).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una transacción es como un carrito de compras. Vas agregando cosas y al final pagas todo junto o vacías el carrito: nunca te cobran la mitad. La analogía se rompe en un punto: mientras tu carrito está abierto, otros clientes pueden tener que esperar por los productos que tienes en él.",
      },
      { type: "h2", text: "BEGIN, COMMIT y ROLLBACK" },
      {
        type: "p",
        text: "Por defecto, SQL Server trabaja en modo **autocommit**: cada instrucción es su propia transacción y se confirma sola. Para agrupar varias, abres una con `BEGIN TRANSACTION` y la cierras con `COMMIT` (guardar) o `ROLLBACK` (deshacer todo desde el inicio).",
      },
      {
        type: "check",
        question: "Sin transacción explícita, el primer `UPDATE` resta 500 a Ana y el servidor se reinicia antes del segundo. ¿Qué queda en la base?",
        options: [
          "Nada cambió: SQL Server deshace los dos UPDATE porque se ejecutaron en el mismo script.",
          "La resta a Ana quedó guardada, porque en autocommit ese UPDATE ya se confirmó solo.",
          "Se completa el segundo UPDATE al reiniciar, porque SQL Server retoma el script donde quedó.",
        ],
        answer: 1,
        explanation: "En autocommit cada instrucción se confirma apenas termina. La base no sabe que los dos UPDATE eran una sola operación: para eso existe `BEGIN TRANSACTION`.",
      },
      { type: "h2", text: "El patrón completo con TRY/CATCH" },
      {
        type: "code",
        lang: "sql",
        code: `-- @origen, @destino y @monto llegan como parámetros
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    UPDATE dbo.Cuentas SET Saldo = Saldo - @monto WHERE CuentaId = @origen;
    IF @@ROWCOUNT = 0
        THROW 50001, N'La cuenta de origen no existe', 1;
    UPDATE dbo.Cuentas SET Saldo = Saldo + @monto WHERE CuentaId = @destino;
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
    THROW;   -- relanza el error original
END CATCH;`,
        caption: "El patrón que vas a ver en casi todo código serio de SQL Server.",
      },
      {
        type: "list",
        items: [
          "`SET XACT_ABORT ON`: ante un error, la transacción queda marcada para deshacerse en lugar de seguir a medias.",
          "`BEGIN TRY ... END TRY`: si algo falla adentro, la ejecución salta al bloque `CATCH`.",
          "`THROW 50001, N'mensaje', 1`: lanza un error propio; tus números empiezan en 50000.",
          "`XACT_STATE()`: vale 0 si no hay transacción abierta; en ese caso no hay nada que deshacer.",
          "`THROW;` sin nada más: relanza el error original para que la app se entere.",
        ],
      },
      {
        type: "diagram",
        caption: "Camino feliz y camino con error: en ninguno queda la transferencia a medias.",
        layout: "flow",
        nodes: [
          { label: "BEGIN TRANSACTION" },
          { label: "Restar en origen" },
          { label: "Sumar en destino" },
          { label: "¿Hubo error?", highlight: true },
          { label: "No: COMMIT", sub: "Sí: ROLLBACK y THROW" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos detalles que hacen tropezar: la instrucción anterior a `THROW` tiene que terminar en punto y coma, y no conviene relanzar con `RAISERROR`, que es la forma vieja. `THROW;` conserva el número y el mensaje del error original.",
      },
      {
        type: "p",
        text: "Las transacciones anidadas no existen de verdad en SQL Server. Un `BEGIN TRANSACTION` dentro de otro solo suma 1 a `@@TRANCOUNT`, y un `ROLLBACK` en cualquier nivel deshace **todo**. Si un procedimiento abre su transacción y llama a otro que también la abre, sigue siendo una sola.",
      },
      {
        type: "check",
        question: "En el `CATCH` quieres guardar el error en la tabla `dbo.ErroresLog`. ¿Dónde va ese INSERT?",
        options: [
          "Antes del `ROLLBACK`, para que el error quede registrado lo antes posible y no se pierda si algo más falla.",
          "Después del `ROLLBACK`: si lo haces antes, forma parte de la transacción y el ROLLBACK también lo borra.",
          "No se puede guardar nada dentro de un `CATCH`, porque la sesión queda en solo lectura hasta salir del bloque.",
        ],
        answer: 1,
        explanation: "Mientras la transacción siga abierta, todo lo que escribas forma parte de ella. Primero haces ROLLBACK, después registras el error (con `ERROR_NUMBER()` y `ERROR_MESSAGE()`) y por último `THROW;`.",
      },
      {
        type: "try",
        prompt: "Un compañero abre una transacción, muestra en pantalla «¿Confirmas la compra?» y espera a que el usuario toque el botón para hacer COMMIT. ¿Qué problema ves?",
        answer: "La transacción queda abierta mientras el usuario piensa, quizá minutos. Todo ese tiempo retiene las filas que tocó y otros pedidos tienen que esperar. Regla: nunca esperes al usuario ni a una API externa con una transacción abierta. Primero junta los datos y la confirmación; después abre, cambia y confirma en milisegundos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Este patrón no debería copiarse en cada app que toca la base. En la próxima lección vas a guardarlo en un procedimiento almacenado, para que todas lo usen igual.",
      },
    ],
    keyTakeaways: [
      "Una transacción agrupa cambios: COMMIT guarda todos, ROLLBACK deshace todos.",
      "Usa `SET XACT_ABORT ON`, TRY/CATCH, `XACT_STATE()` y `THROW;` para no dejar cambios a medias.",
      "Un ROLLBACK deshace toda la transacción, aunque haya `BEGIN TRANSACTION` anidados.",
      "Las transacciones deben durar milisegundos: nunca esperes al usuario con una abierta.",
    ],
  },
  {
    slug: "sqlserver-procedimientos-y-funciones",
    title: "Procedimientos almacenados y funciones",
    summary: "Guarda lógica en el servidor con CREATE OR ALTER PROCEDURE, elige entre funciones escalares e inline y evita las trampas de rendimiento.",
    skillId: "sqlserver",
    level: "intermedio",
    minutes: 9,
    module: "Programar en el servidor",
    objective: "crear un procedimiento almacenado con parámetros y manejo de errores, y elegir entre un procedimiento, una función escalar y una función inline.",
    blocks: [
      {
        type: "p",
        text: "La lógica de transferencias está copiada en la web, en la app del celular y en un proceso nocturno. Cada copia tiene una pequeña diferencia, y una de ellas olvidó el ROLLBACK. Si esa lógica viviera en un solo lugar, el error se arreglaría una vez.",
      },
      {
        type: "term",
        term: "Procedimiento almacenado",
        definition: "un bloque de T-SQL guardado en la base con nombre y parámetros, que las aplicaciones ejecutan con `EXEC`. Puede leer, modificar datos y manejar transacciones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un procedimiento es como una receta guardada en la cocina de un restaurante. Los mozos no entran a la cocina: piden «el plato 12» y la cocina lo prepara siempre igual. Del mismo modo, puedes dejar que una app ejecute un procedimiento sin darle acceso directo a las tablas.",
      },
      { type: "h2", text: "Anatomía de un procedimiento" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE OR ALTER PROCEDURE dbo.usp_PedidosDeCliente
    @ClienteId int,
    @Desde     date = NULL          -- parámetro opcional
AS
BEGIN
    SET NOCOUNT ON;
    SELECT PedidoId, CreadoEnUtc, Total
    FROM dbo.Pedidos
    WHERE ClienteId = @ClienteId
      AND (@Desde IS NULL OR CreadoEnUtc >= @Desde);
END;
GO
EXEC dbo.usp_PedidosDeCliente @ClienteId = 42, @Desde = '2026-01-01';`,
      },
      {
        type: "list",
        items: [
          "`CREATE OR ALTER` crea el procedimiento o lo reemplaza si ya existe, y conserva sus permisos.",
          "Un parámetro con `= NULL` es opcional.",
          "`SET NOCOUNT ON` evita los mensajes de «N filas afectadas», que algunos drivers confunden con resultados.",
          "Con `OUTPUT`, un parámetro devuelve un valor a quien llamó, por ejemplo el id del pedido creado.",
          "No uses el prefijo `sp_`: SQL Server busca esos nombres primero en `master`. Usa `usp_` o ninguno.",
        ],
      },
      {
        type: "check",
        question: "Un compañero llama a su procedimiento `dbo.sp_CrearPedido`. ¿Qué le recomiendas?",
        options: [
          "Nada, `sp_` es la convención oficial para procedimientos de usuario y ayuda a distinguirlos de las tablas.",
          "Cambiar el prefijo: los nombres `sp_` se buscan primero en `master`, lo que suma trabajo y puede chocar con uno del sistema.",
          "Agregarle `OUTPUT` al nombre, para que SQL Server sepa que el procedimiento devuelve el id del pedido creado.",
        ],
        answer: 1,
        explanation: "`sp_` está reservado en la práctica para procedimientos del sistema. Un nombre como `usp_CrearPedido` o `CrearPedido` evita la búsqueda extra y los choques.",
      },
      {
        type: "p",
        text: "Para enviar muchas filas de una sola vez, por ejemplo todas las líneas de un pedido, existen los **parámetros con valor de tabla**: defines un tipo con `CREATE TYPE ... AS TABLE` y el procedimiento lo recibe como `@Lineas dbo.LineaPedidoTipo READONLY`. Es una llamada en lugar de cien.",
      },
      { type: "h2", text: "Funciones: escalares o inline" },
      {
        type: "term",
        term: "Función inline con valor de tabla",
        definition: "una función que contiene un único SELECT y devuelve filas. SQL Server la expande dentro de la consulta que la usa, como si escribieras ese SELECT ahí mismo.",
      },
      {
        type: "compare",
        caption: "Procedimiento, función escalar y función inline",
        columns: ["Qué devuelve", "Dónde se usa"],
        rows: [
          { label: "Procedimiento", values: ["Resultados y parámetros OUTPUT; puede modificar datos", "Con `EXEC`, desde la app o un script"] },
          { label: "Función escalar", values: ["Un valor por fila", "Dentro de un SELECT; puede ser lenta en muchas filas"] },
          { label: "Función inline", values: ["Filas, como una vista con parámetros", "En el FROM o con `CROSS APPLY`; suele ser rápida"] },
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE OR ALTER FUNCTION dbo.fn_PedidosRecientes (@ClienteId int, @Dias int)
RETURNS TABLE
AS
RETURN
    SELECT PedidoId, CreadoEnUtc, Total
    FROM dbo.Pedidos
    WHERE ClienteId = @ClienteId
      AND CreadoEnUtc >= DATEADD(day, -@Dias, SYSUTCDATETIME());
GO
SELECT c.Nombre, r.PedidoId, r.Total
FROM dbo.Clientes AS c
CROSS APPLY dbo.fn_PedidosRecientes(c.ClienteId, 30) AS r;`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las funciones escalares que hacen consultas se ejecutan, en muchos casos, una vez por cada fila e impiden que la consulta use varios núcleos. Desde SQL Server 2019 algunas se optimizan solas, pero no todas califican. En reportes sobre millones de filas, prefiere funciones inline o la expresión escrita directamente.",
      },
      {
        type: "check",
        question: "Un reporte sobre 5 millones de ventas usa `dbo.fn_PrecioConIva(ProductoId)`, una función escalar que busca el precio en otra tabla. Tarda minutos. ¿Qué pruebas primero?",
        options: [
          "Agregar más memoria al servidor, para que la tabla de precios quede entera en caché y cada llamada sea instantánea.",
          "Reescribirla como función inline y usarla con `CROSS APPLY`, o hacer el JOIN directamente en la consulta.",
          "Convertirla en un procedimiento y llamarlo por cada fila desde la app, que reparte el trabajo entre varios servidores.",
        ],
        answer: 1,
        explanation: "El problema es ejecutar una consulta escondida por cada fila. Una función inline o un JOIN le permiten al optimizador resolver todo en una sola operación. Llamar un procedimiento por fila desde la app es aún peor.",
      },
      {
        type: "try",
        prompt: "Vas a escribir `dbo.usp_Transferir`, que mueve dinero entre dos cuentas. Antes de escribir código, haz la lista de las piezas que debería tener, según lo que viste en esta lección y en la anterior.",
        answer: "`CREATE OR ALTER PROCEDURE` con `@Origen`, `@Destino` y `@Monto`; `SET NOCOUNT ON` y `SET XACT_ABORT ON`; validar `@Monto <= 0` con un `THROW` propio antes de abrir la transacción; `BEGIN TRY`, `BEGIN TRANSACTION`, los dos UPDATE y `COMMIT`; y en el `CATCH`, ROLLBACK si `XACT_STATE() <> 0` y `THROW;`. Es exactamente el ejercicio de práctica.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya encapsulas lógica en el servidor. En la próxima lección vas a sincronizar una tabla completa con datos que llegan de afuera y a registrar qué cambió, con `MERGE` y `OUTPUT`.",
      },
    ],
    keyTakeaways: [
      "Un procedimiento guarda lógica en un solo lugar; se crea con `CREATE OR ALTER` y se ejecuta con `EXEC`.",
      "Empieza tus procedimientos con `SET NOCOUNT ON` y evita el prefijo `sp_`.",
      "Las funciones inline son las más eficientes; las escalares pueden ser un cuello de botella.",
      "Los parámetros con valor de tabla envían muchas filas en una sola llamada.",
    ],
    practice: ["sqlserver-transferencia-try-catch"],
  },
  {
    slug: "sqlserver-output-y-merge",
    title: "OUTPUT y MERGE: sincronizar datos y saber qué cambió",
    summary: "Captura las filas que cambiaste con OUTPUT y sincroniza una tabla con MERGE: actualiza, inserta y borra en una instrucción segura.",
    skillId: "sqlserver",
    level: "intermedio",
    minutes: 10,
    module: "Programar en el servidor",
    objective: "sincronizar una tabla con datos de otra usando MERGE de forma segura y registrar cada cambio con OUTPUT.",
    blocks: [
      {
        type: "p",
        text: "Cada noche el proveedor manda su catálogo completo de precios. Hay que actualizar los que cambiaron, agregar los productos nuevos y quitar los que ya no vende. Además, el área de finanzas quiere saber exactamente qué precio cambió y de cuánto a cuánto.",
      },
      {
        type: "term",
        term: "Tabla de staging",
        definition: "una tabla intermedia donde cargas los datos tal como llegan, antes de pasarlos a las tablas reales. Aquí, `staging.Precios`.",
      },
      {
        type: "term",
        term: "inserted y deleted",
        definition: "dos tablas virtuales que SQL Server arma durante un cambio: `deleted` tiene los valores de antes y `inserted`, los de después.",
      },
      { type: "h2", text: "OUTPUT: ver lo que acabas de cambiar" },
      {
        type: "code",
        lang: "sql",
        code: `DECLARE @cambios TABLE (ProductoId int, Antes decimal(19,4), Despues decimal(19,4));

UPDATE dbo.Productos
SET Precio = Precio * 1.05
OUTPUT inserted.ProductoId, deleted.Precio, inserted.Precio
INTO @cambios (ProductoId, Antes, Despues)
WHERE CategoriaId = 7;

-- En un INSERT de varias filas, OUTPUT devuelve todos los ids generados
INSERT INTO dbo.Clientes (Nombre, Email)
OUTPUT inserted.ClienteId, inserted.Email
VALUES (N'Lucía', 'lucia@ejemplo.com'), (N'Tomás', 'tomas@ejemplo.com');`,
      },
      {
        type: "p",
        text: "`OUTPUT` funciona con `INSERT`, `UPDATE`, `DELETE` y `MERGE`. Puedes devolver las filas a la app o guardarlas con `INTO` en una tabla o variable de tabla, que es una auditoría casi gratis. `SCOPE_IDENTITY()` solo da el último id generado; si insertas varias filas, `OUTPUT inserted.ClienteId` te da todos.",
      },
      {
        type: "check",
        question: "Insertas 3 clientes en una sola instrucción y la app necesita los 3 ids nuevos. ¿Qué usas?",
        options: ["`SCOPE_IDENTITY()`", "`OUTPUT inserted.ClienteId`", "`SELECT MAX(ClienteId)` después del INSERT"],
        answer: 1,
        explanation: "`SCOPE_IDENTITY()` devuelve solo el último. `MAX(ClienteId)` también da uno solo y, con otras sesiones insertando a la vez, podría ser de otra persona. `OUTPUT` devuelve exactamente las filas que insertaste tú.",
      },
      { type: "h2", text: "MERGE: tres casos en una instrucción" },
      {
        type: "callout",
        tone: "analogy",
        text: "`MERGE` es como actualizar tu agenda con la lista nueva de invitados de un evento: a los que están en las dos listas les corriges el dato que cambió, a los nuevos los agregas y a los que ya no figuran los tachas.",
      },
      {
        type: "compare",
        caption: "Cada caso del catálogo y la cláusula que lo resuelve",
        columns: ["Cláusula", "Acción"],
        rows: [
          { label: "Está en los dos y el precio cambió", values: ["`WHEN MATCHED AND ...`", "UPDATE"] },
          { label: "Solo está en el catálogo nuevo", values: ["`WHEN NOT MATCHED BY TARGET`", "INSERT"] },
          { label: "Solo está en tu tabla", values: ["`WHEN NOT MATCHED BY SOURCE`", "DELETE (o marcar inactivo)"] },
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `MERGE dbo.Precios WITH (HOLDLOCK) AS d
USING staging.Precios AS o
    ON d.Sku = o.Sku
WHEN MATCHED AND d.Precio <> o.Precio THEN
    UPDATE SET d.Precio = o.Precio
WHEN NOT MATCHED BY TARGET THEN
    INSERT (Sku, Precio) VALUES (o.Sku, o.Precio)
WHEN NOT MATCHED BY SOURCE THEN
    DELETE
OUTPUT $action AS Accion, COALESCE(inserted.Sku, deleted.Sku) AS Sku,
       deleted.Precio AS Antes, inserted.Precio AS Despues;`,
      },
      {
        type: "p",
        text: "`d` es el destino y `o` el origen, emparejados por `Sku`. La condición `AND d.Precio <> o.Precio` evita actualizar filas que no cambiaron. `$action` dice qué se hizo con cada fila: `INSERT`, `UPDATE` o `DELETE`. Y el punto y coma final es obligatorio en `MERGE`.",
      },
      {
        type: "p",
        text: "`WITH (HOLDLOCK)` resuelve un problema de concurrencia: sin él, dos sesiones podrían decidir a la vez que un Sku no existe e insertarlo dos veces. La pista mantiene protegido lo que leyó el MERGE hasta el final. Vas a ver los bloqueos en detalle más adelante.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el origen trae el mismo Sku dos veces, `MERGE` falla: limpia los duplicados antes. Además, `MERGE` tuvo errores conocidos en casos raros, y muchos equipos prefieren un `UPDATE` seguido de un `INSERT ... WHERE NOT EXISTS` para guardar una sola fila. Para sincronizar tablas enteras, `MERGE` es muy cómodo.",
      },
      {
        type: "check",
        question: "Quitas la condición `AND d.Precio <> o.Precio` del `WHEN MATCHED`. El resultado final de la tabla es el mismo. ¿Qué empeora?",
        options: [
          "Nada, solo es una forma de escribirlo: SQL Server ignora los `UPDATE` que dejan el mismo valor y no toca esas filas.",
          "Se actualizan todas las filas coincidentes aunque no cambien: más log, más bloqueos y una auditoría con cambios falsos.",
          "El `MERGE` deja de insertar productos nuevos, porque sin esa condición todas las filas entran por el `WHEN MATCHED`.",
        ],
        answer: 1,
        explanation: "Sin la condición, cada fila que coincide se reescribe con el mismo valor. El dato final es igual, pero SQL Server hace todo el trabajo de un cambio real, y el `OUTPUT` reporta miles de actualizaciones que no lo fueron.",
      },
      {
        type: "try",
        prompt: "En otra tabla, el precio puede ser NULL (producto sin precio todavía). ¿Qué falla en `WHEN MATCHED AND d.Precio <> o.Precio` y cómo lo arreglas?",
        answer: "Si uno de los dos es NULL, `<>` da «desconocido» y el cambio no se detecta. Con SQL Server 2022 escribes `WHEN MATCHED AND d.Precio IS DISTINCT FROM o.Precio`, que trata NULL como un valor comparable.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus consultas ya hacen mucho. Pero con millones de filas, la misma consulta puede tardar milisegundos o minutos según cómo esté guardada la tabla. El próximo módulo es sobre rendimiento, y empieza por los índices.",
      },
    ],
    keyTakeaways: [
      "`OUTPUT` devuelve o guarda las filas afectadas usando `inserted` y `deleted`.",
      "`MERGE` actualiza, inserta y borra en una instrucción; termina con punto y coma.",
      "Filtra `WHEN MATCHED` para no reescribir filas sin cambios.",
      "Usa `WITH (HOLDLOCK)` en MERGE para evitar duplicados por concurrencia.",
    ],
    practice: ["sqlserver-merge-sincronizar-precios"],
  },
  {
    slug: "sqlserver-indices-clustered-y-nonclustered",
    title: "Cómo guarda SQL Server una tabla: índices clustered y nonclustered",
    summary: "Qué es un índice por dentro: páginas, índice clustered, índices nonclustered y columnstore, y cuánto cuesta cada uno al escribir.",
    skillId: "sqlserver",
    level: "intermedio",
    minutes: 9,
    module: "Rendimiento",
    objective: "explicar cómo usa SQL Server un índice clustered y uno nonclustered para encontrar filas, y elegir una buena clave para la tabla.",
    blocks: [
      {
        type: "p",
        text: "La tabla de pedidos tiene 20 millones de filas. Buscar los pedidos de un cliente tarda 8 segundos y alguien dice: «le falta un índice». Para crear el índice correcto, primero necesitas saber cómo está guardada la tabla.",
      },
      {
        type: "term",
        term: "Página",
        definition: "un bloque de 8 KB: la unidad mínima que SQL Server lee y escribe. Todas las filas viven en páginas, y leer menos páginas es casi siempre ir más rápido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una guía telefónica ordenada por apellido es como un índice **clustered**: los datos mismos están en ese orden. El índice temático al final de un libro de cocina es como uno **nonclustered**: es una lista aparte que te dice en qué página está cada receta.",
      },
      { type: "h2", text: "El índice clustered es la tabla" },
      {
        type: "term",
        term: "Índice clustered",
        definition: "el orden en que se guardan las filas de la tabla según una clave. Como los datos solo pueden estar en un orden, hay uno solo por tabla.",
      },
      {
        type: "p",
        text: "SQL Server organiza el índice como un árbol: una página raíz, algunos niveles intermedios y, abajo, las hojas con las filas completas. Para encontrar un pedido por su id, lee la raíz, baja uno o dos niveles y llega a la hoja: unas pocas páginas en lugar de recorrer millones. Por defecto, la clave primaria crea el índice clustered.",
      },
      {
        type: "diagram",
        caption: "Buscar el pedido 7.500 baja por el árbol leyendo una página por nivel.",
        layout: "nested",
        root: {
          label: "Página raíz",
          sub: "1–5.000 | 5.001–10.000",
          children: [
            { label: "Nivel intermedio", sub: "1–5.000" },
            {
              label: "Nivel intermedio",
              sub: "5.001–10.000",
              highlight: true,
              children: [{ label: "Hoja con la fila completa", sub: "Pedido 7.500", highlight: true }],
            },
          ],
        },
      },
      {
        type: "list",
        items: [
          "**Angosta:** la clave se copia en todos los demás índices, así que cuanto más chica, mejor.",
          "**Única:** si no lo es, SQL Server agrega un dato interno para distinguir las filas.",
          "**Estable:** si la clave cambia, la fila se mueve y todos los índices se actualizan.",
          "**Creciente:** las filas nuevas van al final, sin reacomodar páginas en el medio.",
        ],
      },
      {
        type: "check",
        question: "¿Por qué un `int IDENTITY` suele ser mejor clave clustered que un GUID generado con `NEWID()`?",
        options: [
          "Porque los GUID no pueden ser clave primaria en SQL Server: solo sirven como columnas comunes con un índice aparte.",
          "Porque el IDENTITY es angosto y creciente: cada fila nueva va al final, y un GUID al azar cae en cualquier página y la parte.",
          "Porque el IDENTITY se busca más rápido por ser un número, mientras que comparar GUID exige convertirlos a texto primero.",
        ],
        answer: 1,
        explanation: "Un GUID puede ser clave primaria. El problema es el orden: valores al azar obligan a insertar en el medio de páginas llenas, que se parten en dos y dejan la tabla fragmentada. Además ocupa 16 bytes contra 4.",
      },
      { type: "h2", text: "Índices nonclustered" },
      {
        type: "term",
        term: "Índice nonclustered",
        definition: "una estructura aparte, ordenada por otras columnas, que en cada entrada guarda la clave clustered para llegar a la fila completa. Una tabla puede tener muchos.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- La búsqueda por cliente deja de recorrer los 20 millones de filas
CREATE NONCLUSTERED INDEX IX_Pedidos_ClienteId
ON dbo.Pedidos (ClienteId);`,
      },
      {
        type: "compare",
        caption: "Lo que ganas y lo que pagas con un índice nonclustered",
        columns: ["Sin índice en ClienteId", "Con índice en ClienteId"],
        rows: [
          { label: "Buscar los pedidos de un cliente", values: ["Lee todas las páginas de la tabla", "Lee unas pocas páginas del índice"] },
          { label: "Cada INSERT, UPDATE o DELETE", values: ["Actualiza solo la tabla", "Actualiza la tabla y también el índice"] },
          { label: "Espacio", values: ["Solo la tabla", "La tabla más el índice"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "No crees un índice por cada columna «por si acaso». Cada índice hace más lentas las escrituras y ocupa disco y memoria. Crea los que necesitan tus consultas frecuentes y revisa periódicamente cuáles nadie usa.",
      },
      { type: "h2", text: "Otra forma de guardar: columnstore" },
      {
        type: "p",
        text: "Los índices anteriores guardan filas completas, una al lado de la otra. Un índice **columnstore** guarda cada columna por separado y muy comprimida. Un reporte que suma `Total` de 100 millones de ventas lee solo esa columna y la procesa en bloques grandes: puede ser muchas veces más rápido.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Tabla de hechos para reportes: toda la tabla en formato columnar
CREATE CLUSTERED COLUMNSTORE INDEX CCI_HechosVentas
ON dbo.HechosVentas;`,
      },
      {
        type: "check",
        question: "¿En cuál de estos casos conviene un índice columnstore?",
        options: [
          "La API que busca un pedido por su id cientos de veces por segundo, con respuestas en milisegundos.",
          "Una tabla con cinco años de ventas sobre la que se hacen reportes mensuales por región y producto.",
          "Una tabla de configuración con 20 filas que se lee en cada pedido que llega a la API.",
        ],
        answer: 1,
        explanation: "Columnstore brilla cuando se leen pocas columnas de muchísimas filas, como en reportes. Para buscar una fila puntual, un índice de filas (rowstore) es lo adecuado, y en una tabla chica no hay nada que ganar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Creaste un índice por `ClienteId`, pero tu consulta también pide la fecha y el total, que no están en el índice. En la próxima lección vas a ver qué hace SQL Server en ese caso y cómo diseñar un índice que cubra la consulta completa.",
      },
    ],
    keyTakeaways: [
      "SQL Server lee y escribe páginas de 8 KB; un buen índice reduce las páginas que lee.",
      "El índice clustered es la tabla ordenada; su clave conviene angosta, única, estable y creciente.",
      "Un índice nonclustered es una lista aparte que apunta a la fila; acelera lecturas y cuesta en escrituras.",
      "Columnstore guarda por columna y acelera reportes sobre muchas filas.",
    ],
  },
  {
    slug: "sqlserver-indices-de-cobertura",
    title: "Índices de cobertura y consultas que sí usan el índice",
    summary: "Evita Key Lookups con INCLUDE, ordena bien las columnas de un índice, escribe filtros que lo aprovechen y usa índices filtrados.",
    skillId: "sqlserver",
    level: "intermedio",
    minutes: 10,
    module: "Rendimiento",
    objective: "diseñar un índice que cubra una consulta frecuente sin Key Lookups y reescribir filtros para que puedan usarlo.",
    blocks: [
      {
        type: "p",
        text: "Creaste un índice en `ClienteId` y la consulta de la API mejoró, pero no tanto como esperabas. El plan de ejecución muestra miles de **Key Lookups**. El índice encuentra los pedidos, pero no tiene todos los datos que la consulta pide.",
      },
      {
        type: "term",
        term: "Key Lookup",
        definition: "un viaje extra al índice clustered para buscar las columnas que faltan en el índice nonclustered. Se repite una vez por cada fila encontrada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el índice de un libro de cocina que dice «tarta de manzana: página 84», pero para saber los ingredientes tienes que ir a cada página. Si buscas 300 recetas, son 300 viajes. Un índice de cobertura es uno que ya anota los ingredientes al lado del nombre.",
      },
      { type: "h2", text: "INCLUDE: llevar las columnas en el índice" },
      {
        type: "code",
        lang: "sql",
        code: `-- Consulta frecuente de la API
SELECT PedidoId, CreadoEnUtc, Total
FROM dbo.Pedidos
WHERE ClienteId = @clienteId AND Estado = 'pagado'
ORDER BY CreadoEnUtc DESC;

CREATE NONCLUSTERED INDEX IX_Pedidos_Cliente_Estado_Fecha
ON dbo.Pedidos (ClienteId, Estado, CreadoEnUtc DESC)
INCLUDE (Total)
WITH (ONLINE = ON);`,
        caption: "PedidoId no hace falta: la clave clustered ya viaja en cada entrada del índice.",
      },
      {
        type: "term",
        term: "Índice de cobertura",
        definition: "un índice que contiene todas las columnas que usa una consulta, así que SQL Server la resuelve sin tocar la tabla.",
      },
      {
        type: "p",
        text: "Las columnas de la clave, entre paréntesis, sirven para buscar y ordenar. Las de `INCLUDE` solo viajan en las hojas del índice: no sirven para buscar, pero evitan el Key Lookup. `ONLINE = ON` crea el índice sin bloquear la tabla; está disponible en Enterprise, Developer y Azure SQL.",
      },
      {
        type: "p",
        text: "El orden de la clave importa: primero las columnas que se comparan por igualdad (`ClienteId`, `Estado`) y después la de rango u orden (`CreadoEnUtc`). Como las filas de un mismo cliente y estado ya están ordenadas por fecha, SQL Server ni siquiera necesita ordenar. Un índice en `(A, B)` sirve para filtrar por `A`, o por `A` y `B`, pero no por `B` sola.",
      },
      {
        type: "check",
        question: "Tienes un índice en `(ClienteId, Estado)`. ¿Cuál de estas consultas **no** puede buscar directamente en él?",
        options: [
          "`WHERE ClienteId = 42`",
          "`WHERE ClienteId = 42 AND Estado = 'pagado'`",
          "`WHERE Estado = 'pagado'`",
        ],
        answer: 2,
        explanation: "El índice está ordenado primero por cliente. Los pedidos «pagados» están repartidos dentro de cada cliente, como buscar en una guía telefónica a todos los que se llaman «Ana» sin saber el apellido: hay que recorrerla entera.",
      },
      { type: "h2", text: "Filtros que rompen el índice" },
      {
        type: "term",
        term: "SARGable",
        definition: "un filtro que SQL Server puede resolver buscando en un índice. Deja de serlo cuando la columna está envuelta en una función o en una conversión.",
      },
      {
        type: "compare",
        caption: "El mismo filtro, escrito para que use el índice",
        columns: ["Obliga a recorrer todo", "Puede usar el índice"],
        rows: [
          { label: "Pedidos de 2026", values: ["`WHERE YEAR(CreadoEnUtc) = 2026`", "`WHERE CreadoEnUtc >= '2026-01-01' AND CreadoEnUtc < '2027-01-01'`"] },
          { label: "Emails que empiezan con «ana»", values: ["`WHERE LEFT(Email, 3) = 'ana'`", "`WHERE Email LIKE 'ana%'`"] },
          { label: "Columna `varchar` con parámetro", values: ["Parámetro `nvarchar` (el valor por defecto de muchos drivers)", "Parámetro declarado como `varchar`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "La tercera fila es de las causas más comunes de lentitud en producción y no se ve en el código: el driver envía `nvarchar`, la columna es `varchar` y SQL Server convierte la columna en cada fila. En el plan aparece como una advertencia amarilla de conversión implícita.",
      },
      { type: "h2", text: "Índices filtrados" },
      {
        type: "code",
        lang: "sql",
        code: `-- Email único solo entre los usuarios que no fueron eliminados
CREATE UNIQUE NONCLUSTERED INDEX UX_Usuarios_Email_Activos
ON dbo.Usuarios (Email)
WHERE EliminadoEnUtc IS NULL;`,
      },
      {
        type: "p",
        text: "Un índice filtrado incluye solo las filas que cumplen su `WHERE`. Es más chico y sirve para reglas como la del ejemplo: una persona puede darse de baja y volver a registrarse con el mismo email, pero nunca habrá dos cuentas activas con ese email.",
      },
      {
        type: "check",
        question: "La consulta de la API de pedidos ahora también devuelve `Moneda`, que no está en el índice. ¿Qué haces para evitar que vuelvan los Key Lookups?",
        options: [
          "Crear otro índice solo con `Moneda`, para que la consulta los combine.",
          "Agregar `Moneda` al `INCLUDE` del índice existente.",
          "Agregar `Moneda` como primera columna de la clave.",
        ],
        answer: 1,
        explanation: "`Moneda` solo se devuelve, no se busca ni se ordena por ella, así que va en `INCLUDE`. Ponerla primera en la clave arruinaría la búsqueda por cliente, y otro índice aparte no evita el lookup.",
      },
      {
        type: "try",
        prompt: "Diseña un índice para `SELECT ProductoId, Nombre, Precio FROM dbo.Productos WHERE CategoriaId = @cat AND Activo = 1 ORDER BY Precio;`, sabiendo que `ProductoId` es la clave clustered.",
        answer: "`CREATE NONCLUSTERED INDEX IX_Productos_Categoria_Activo_Precio ON dbo.Productos (CategoriaId, Activo, Precio) INCLUDE (Nombre);`. Igualdades primero, después la columna de orden, y en `INCLUDE` lo que solo se devuelve. `ProductoId` ya viaja en el índice.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Cómo sabes si SQL Server de verdad usó tu índice? Mirando el plan de ejecución. En la próxima lección vas a aprender a leerlo y a medir una consulta con números.",
      },
    ],
    keyTakeaways: [
      "Un Key Lookup es un viaje extra por fila para buscar columnas que faltan en el índice.",
      "En la clave, primero igualdades y después rango u orden; en `INCLUDE`, lo que solo se devuelve.",
      "Funciones sobre la columna y conversiones implícitas impiden buscar en el índice.",
      "Un índice filtrado cubre solo algunas filas y permite unicidad condicional.",
    ],
    practice: ["sqlserver-indice-de-cobertura-include"],
  },
  {
    slug: "sqlserver-planes-de-ejecucion",
    title: "Leer un plan de ejecución",
    summary: "Mira qué decidió SQL Server para tu consulta: plan estimado y real, estadísticas, Seek contra Scan y cómo medir con STATISTICS IO.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 9,
    module: "Rendimiento",
    objective: "medir una consulta con lecturas lógicas y encontrar en su plan de ejecución la causa más probable de su lentitud.",
    blocks: [
      {
        type: "p",
        text: "«La consulta del reporte está lenta». Puedes probar índices al azar hasta que algo mejore, o puedes preguntarle a SQL Server qué hizo exactamente. Esa respuesta existe y se llama plan de ejecución.",
      },
      {
        type: "term",
        term: "Plan de ejecución",
        definition: "la receta paso a paso que SQL Server eligió para resolver tu consulta: qué índices lee, en qué orden une las tablas y cuántas filas espera en cada paso.",
      },
      {
        type: "term",
        term: "Estadísticas",
        definition: "resúmenes que SQL Server guarda sobre cómo se distribuyen los valores de una columna, por ejemplo cuántos pedidos hay por estado. Las usa para estimar cuántas filas va a encontrar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El optimizador es como una app de mapas. Le das el destino (tu consulta) y elige la ruta según el tráfico que conoce (las estadísticas). Si la información de tráfico es vieja, te manda por una autopista que hoy está cortada.",
      },
      { type: "h2", text: "Cómo se elige un plan" },
      {
        type: "diagram",
        caption: "El optimizador compara rutas posibles usando estadísticas y guarda el plan elegido para reutilizarlo.",
        layout: "flow",
        nodes: [
          { label: "Tu consulta" },
          { label: "Optimizador", sub: "estima costos con estadísticas", highlight: true },
          { label: "Plan elegido", sub: "se guarda en caché" },
          { label: "Ejecución" },
          { label: "Resultado" },
        ],
      },
      {
        type: "p",
        text: "SQL Server no prueba todos los planes ejecutándolos: estima el costo de varias alternativas y elige la más barata. Si las estadísticas dicen que habrá 10 filas y en realidad hay 500.000, elige un plan pensado para 10. Por eso, casi todos los planes malos empiezan con una mala estimación.",
      },
      { type: "h2", text: "Medir con números" },
      {
        type: "code",
        lang: "sql",
        code: `SET STATISTICS IO, TIME ON;

SELECT c.Nombre, SUM(p.Total) AS Total
FROM dbo.Clientes AS c
JOIN dbo.Pedidos  AS p ON p.ClienteId = c.ClienteId
WHERE p.CreadoEnUtc >= '2026-06-01'
GROUP BY c.Nombre;

-- En Mensajes: Table 'Pedidos'. Scan count 1, logical reads 18432 ...
-- SQL Server Execution Times: CPU time = 250 ms, elapsed time = 310 ms.`,
      },
      {
        type: "p",
        text: "Las **lecturas lógicas** son las páginas que leyó la consulta. Son la medida más estable para comparar dos versiones: el tiempo cambia según lo que haya en memoria o lo ocupado que esté el servidor, pero las páginas leídas no.",
      },
      {
        type: "check",
        question: "Pruebas dos versiones de una consulta en tu entorno. A: 18.000 lecturas lógicas y 300 ms. B: 40 lecturas lógicas y 320 ms. ¿Cuál es mejor?",
        options: [
          "A, porque tardó menos, y el tiempo es lo único que siente el usuario al usar la API.",
          "B: lee 450 veces menos páginas; con datos reales y el servidor ocupado, eso pesa mucho más que 20 ms.",
          "Son iguales, porque los tiempos son parecidos y las lecturas lógicas vienen de memoria, que no cuesta nada.",
        ],
        answer: 1,
        explanation: "En tu entorno los datos ya estaban en memoria y el tiempo casi no se diferencia. Las lecturas lógicas muestran el trabajo real: B hace una fracción mínima, y en producción eso se traduce en menos memoria, menos disco y menos espera.",
      },
      { type: "h2", text: "Qué mirar en el plan" },
      {
        type: "list",
        items: [
          "**Filas estimadas contra reales:** una diferencia de 10 veces o más es la pista principal.",
          "**Scan donde esperabas Seek:** falta un índice, el filtro no es SARGable o hay una conversión implícita.",
          "**Key Lookup con muchas ejecuciones:** candidato a agregar columnas en `INCLUDE`.",
          "**Advertencias amarillas:** conversiones implícitas o datos que no entraron en memoria y se volcaron a tempdb.",
        ],
      },
      {
        type: "compare",
        caption: "Los dos operadores que más vas a ver",
        columns: ["Index Seek", "Index Scan"],
        rows: [
          { label: "Qué hace", values: ["Baja por el árbol directo a las filas", "Recorre el índice o la tabla completa"] },
          { label: "Es bueno cuando", values: ["Buscas pocas filas", "Necesitas casi todas las filas"] },
          { label: "Señal de alarma", values: ["Se ejecuta miles de veces en un bucle", "Aparece para traer 5 filas de 20 millones"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "En SSMS, el plan estimado (Ctrl+L) no ejecuta la consulta: muestra lo que SQL Server haría. El plan real (Ctrl+M) la ejecuta y agrega las filas reales de cada paso. Para diagnosticar, usa el real siempre que puedas.",
      },
      {
        type: "check",
        question: "En el plan real, un operador estimó 1 fila y leyó 250.000. Ayer se cargaron 250.000 pedidos nuevos. ¿Qué pruebas primero?",
        options: [
          "Reiniciar el servidor, para que la caché de planes se vacíe y el optimizador vuelva a calcular todo.",
          "Actualizar las estadísticas de la tabla con `UPDATE STATISTICS dbo.Pedidos;` y volver a mirar el plan.",
          "Borrar el índice que usa ese operador, porque un índice con estimaciones malas siempre está dañado.",
        ],
        answer: 1,
        explanation: "La estimación se basa en estadísticas que todavía no conocen la carga de ayer. Actualizarlas le da al optimizador la información nueva. SQL Server las actualiza solo cada tanto, pero después de cargas grandes conviene hacerlo a mano.",
      },
      {
        type: "try",
        prompt: "Ejecuta una consulta con `SET STATISTICS IO ON;`, anota las lecturas lógicas, crea el índice que creas que falta y vuelve a ejecutar. ¿Qué número esperas que cambie y qué otra cosa revisarías en el plan?",
        answer: "Deberían bajar mucho las lecturas lógicas de la tabla. En el plan, el Scan debería convertirse en Seek y, si el índice cubre la consulta, desaparecer el Key Lookup. Si nada cambió, revisa si el filtro es SARGable o si hay una conversión implícita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "A veces la misma consulta va rápida a la mañana y lenta a la tarde, sin que nadie cambie nada. En la próxima lección vas a ver por qué pasa y cómo Query Store te ayuda a encontrarlo y corregirlo.",
      },
    ],
    keyTakeaways: [
      "El plan de ejecución muestra qué decidió SQL Server; casi todos los malos planes nacen de malas estimaciones.",
      "Compara versiones de una consulta por lecturas lógicas, no solo por tiempo.",
      "Mira filas estimadas contra reales, Scans inesperados, Key Lookups y advertencias.",
      "Después de cargas grandes, actualiza las estadísticas.",
    ],
  },
  {
    slug: "sqlserver-parameter-sniffing-y-query-store",
    title: "Parameter sniffing y Query Store",
    summary: "Por qué una consulta a veces vuela y a veces se arrastra, cómo lo mitiga SQL Server 2022 y cómo usar Query Store para corregir regresiones.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 9,
    module: "Rendimiento",
    objective: "reconocer un caso de parameter sniffing, elegir un remedio y usar Query Store para encontrar y estabilizar una consulta con regresión.",
    blocks: [
      {
        type: "p",
        text: "El procedimiento que lista los pedidos de un cliente responde en milisegundos durante días. Un lunes, después de un reinicio, tarda 40 segundos para todos. Nadie cambió el código ni los índices. ¿Qué pasó?",
      },
      {
        type: "term",
        term: "Caché de planes",
        definition: "la memoria donde SQL Server guarda los planes que ya armó, para reutilizarlos sin volver a optimizar cada vez que llega la misma consulta.",
      },
      {
        type: "term",
        term: "Parameter sniffing",
        definition: "cuando SQL Server arma el plan, «olfatea» los valores de los parámetros de esa primera ejecución y optimiza para ellos. Ese plan se reutiliza después con cualquier valor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina un sastre que hace un único molde según el primer cliente del día y después le hace el traje a todos con ese molde. Si los clientes son parecidos, funciona y ahorra tiempo. Si el primero era un niño, al jugador de básquet el traje no le cierra.",
      },
      { type: "h2", text: "Por qué pasa" },
      {
        type: "diagram",
        caption: "El plan se arma una vez con el primer valor y se reutiliza con todos los demás.",
        layout: "flow",
        nodes: [
          { label: "Primera ejecución", sub: "cliente 7: 3 pedidos" },
          { label: "Plan para pocas filas", sub: "Seek + Key Lookup" },
          { label: "Se guarda en caché" },
          { label: "Llega el cliente 900", sub: "2 millones de pedidos", highlight: true },
          { label: "Mismo plan: lentísimo" },
        ],
      },
      {
        type: "p",
        text: "El olfateo en sí es bueno: casi siempre produce planes ajustados a datos reales. El problema aparece cuando los datos son muy desiguales, como clientes con 3 pedidos y otros con millones. Un reinicio, un cambio de estadísticas o la presión de memoria vacían la caché, y el próximo valor que llegue decide el plan para todos.",
      },
      {
        type: "check",
        question: "¿Cuál de estas situaciones es más probable que sea parameter sniffing?",
        options: [
          "Una consulta siempre lenta, con cualquier parámetro y en cualquier momento, aunque el servidor esté tranquilo.",
          "El mismo procedimiento es rápido para unos clientes y lento para otros, y eso cambia después de un reinicio.",
          "Una consulta lenta solo la primera vez del día y rápida después, porque recién entonces carga los datos del disco.",
        ],
        answer: 1,
        explanation: "La firma del sniffing es la inestabilidad: un plan bueno para unos valores y malo para otros, que cambia cuando el plan se vuelve a armar. Lo siempre lento suele ser un índice faltante; lo lento solo la primera vez suele ser leer datos del disco antes de que estén en memoria.",
      },
      { type: "h2", text: "Remedios" },
      {
        type: "compare",
        caption: "Opciones de menor a mayor intervención",
        columns: ["Qué hace", "Costo"],
        rows: [
          { label: "Optimización PSP (2022)", values: ["Con nivel de compatibilidad 160, guarda varios planes según cuántas filas trae el valor", "Ninguno: es automática"] },
          { label: "`OPTION (RECOMPILE)`", values: ["Arma un plan nuevo en cada ejecución", "CPU extra en cada llamada"] },
          { label: "`OPTIMIZE FOR UNKNOWN`", values: ["Optimiza para un valor promedio, no el olfateado", "Un plan estable, a veces mediocre"] },
          { label: "Forzar un plan con Query Store", values: ["Obliga a usar un plan que funcionó bien", "Hay que vigilarlo en el tiempo"] },
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Habilita las mejoras del optimizador de SQL Server 2022 (incluida PSP)
ALTER DATABASE Tienda SET COMPATIBILITY_LEVEL = 160;

-- Recompilar solo una consulta puntual
SELECT PedidoId, Total
FROM dbo.Pedidos
WHERE ClienteId = @ClienteId
OPTION (RECOMPILE);`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Subir el nivel de compatibilidad cambia el comportamiento del optimizador para toda la base. Hazlo con Query Store activado, para poder comparar el antes y el después y detectar consultas que empeoraron.",
      },
      { type: "h2", text: "Query Store: la caja negra de tu base" },
      {
        type: "term",
        term: "Query Store",
        definition: "una función de SQL Server que guarda, dentro de cada base, el historial de consultas, sus planes y cuánto tardaron, para que puedas comparar en el tiempo.",
      },
      {
        type: "code",
        lang: "sql",
        code: `ALTER DATABASE Tienda SET QUERY_STORE = ON (OPERATION_MODE = READ_WRITE);

-- Volver al plan que funcionaba bien
EXEC sys.sp_query_store_force_plan @query_id = 4711, @plan_id = 52;

-- SQL Server 2022: agregar una pista sin tocar el código de la app
EXEC sys.sp_query_store_set_hints @query_id = 4711,
     @query_hints = N'OPTION (RECOMPILE)';`,
      },
      {
        type: "p",
        text: "En SQL Server 2022, Query Store viene activado en las bases nuevas. Desde SSMS, sus informes muestran las consultas que más recursos usan y las que empeoraron. Ahí encuentras el `query_id` y el `plan_id` de la consulta problemática.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Forzar un plan es un parche, no la solución. Si mañana alguien borra el índice que ese plan usa, el forzado falla. Anota cada plan forzado y revísalos cada tanto.",
      },
      {
        type: "check",
        question: "Una consulta generada por un ORM que no puedes modificar mejora mucho con `OPTION (RECOMPILE)`. ¿Cómo se lo aplicas?",
        options: [
          "Reescribiendo el ORM para que agregue `OPTION (RECOMPILE)` a cada consulta que genera.",
          "Con una pista de Query Store (`sp_query_store_set_hints`) sobre esa consulta.",
          "Reiniciando el servidor cada mañana, que borra los planes y produce el mismo efecto que `RECOMPILE`.",
        ],
        answer: 1,
        explanation: "Las pistas de Query Store se aplican a una consulta identificada por su `query_id` sin cambiar el texto que envía la app. Reiniciar solo vacía la caché y vuelve a tirar los dados.",
      },
      {
        type: "try",
        prompt: "Un procedimiento de búsqueda tiene clientes con 3 pedidos y otros con 2 millones. Ordena estos pasos para investigar: forzar plan, mirar Query Store, revisar la compatibilidad 160, comparar planes del mismo query_id.",
        answer: "1) Mirar en Query Store si esa consulta tiene varios planes y cuál es malo. 2) Comparar los planes del mismo `query_id`. 3) Revisar si la base está en compatibilidad 160 para que PSP pueda actuar. 4) Si nada de eso alcanza, forzar el plan bueno y anotarlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "No todo lo lento es un mal plan: a veces las consultas esperan a que otra transacción termine. El próximo módulo es sobre lo que pasa cuando muchos usuarios trabajan a la vez.",
      },
    ],
    keyTakeaways: [
      "El plan se arma con los primeros valores olfateados y se reutiliza para todos.",
      "Con datos muy desiguales, el sniffing produce planes inestables.",
      "SQL Server 2022 con compatibilidad 160 mitiga el problema con PSP; también existen RECOMPILE y OPTIMIZE FOR.",
      "Query Store guarda el historial de planes y permite forzarlos o agregar pistas sin tocar la app.",
    ],
  },
];

export default lessons;
