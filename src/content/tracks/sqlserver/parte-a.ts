import type { Lesson } from "../../types";

/**
 * SQL Server, parte A: primeros pasos y consultas en T-SQL.
 * Plan: docs/curriculum/sqlserver.md
 */
const lessons: Lesson[] = [
  {
    slug: "sqlserver-que-es-y-tu-primer-entorno",
    title: "Qué es SQL Server y cómo lo pruebas en tu computadora",
    summary: "Qué es SQL Server, qué es una instancia, qué edición elegir y cómo levantar uno propio con Docker para practicar sin romper nada.",
    skillId: "sqlserver",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "explicar qué es una instancia de SQL Server, elegir la edición adecuada para practicar y levantar una en tu computadora con Docker.",
    blocks: [
      {
        type: "p",
        text: "Entras a un equipo que mantiene el sistema de facturación de una cadena de farmacias. En tu primer día te dicen: «los datos están en SQL Server, conéctate a la base `Facturacion`». ¿Qué es exactamente eso, y cómo practicas sin tocar los datos reales?",
      },
      {
        type: "p",
        text: "SQL Server es el motor de bases de datos relacionales de Microsoft. Guarda la información en tablas, con filas y columnas, y tú le hablas con un idioma llamado **T-SQL**. Es muy común en bancos, empresas grandes y aplicaciones hechas con .NET.",
      },
      {
        type: "term",
        term: "Motor de base de datos",
        definition: "el programa que guarda los datos en disco, responde las consultas y cuida que dos personas no se pisen cuando modifican lo mismo a la vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una biblioteca con bibliotecario. Tú no entras a los estantes: le pides un libro con una ficha. Él sabe dónde está, te lo trae y anota quién se llevó qué. SQL Server es ese bibliotecario, y la ficha es tu consulta. La diferencia: este bibliotecario atiende a miles de personas al mismo tiempo.",
      },
      { type: "h2", text: "Instancias y bases de datos" },
      {
        type: "term",
        term: "Instancia",
        definition: "una copia de SQL Server en funcionamiento: un programa que escucha conexiones (por defecto en el puerto 1433) y administra varias bases de datos.",
      },
      {
        type: "p",
        text: "Una misma instancia puede guardar muchas bases: la de facturación, la de inventario, la de recursos humanos. Cada base tiene sus propias tablas, sus usuarios y sus archivos en disco. Cuando alguien te da un «servidor» y una «base», te está diciendo a qué instancia conectarte y qué base usar dentro de ella.",
      },
      {
        type: "diagram",
        caption: "Una máquina ejecuta una instancia, y la instancia contiene varias bases de datos independientes.",
        layout: "nested",
        root: {
          label: "Servidor sql-prod-01",
          sub: "la máquina",
          children: [
            {
              label: "Instancia SQL Server",
              sub: "escucha en el puerto 1433",
              children: [
                { label: "Base Facturacion", highlight: true },
                { label: "Base Inventario" },
                { label: "Bases del sistema", sub: "master, model, msdb, tempdb" },
              ],
            },
          ],
        },
      },
      {
        type: "check",
        question: "Te piden revisar la tabla de clientes de la base `Inventario`, que vive en el mismo servidor que `Facturacion`. ¿Qué necesitas?",
        options: [
          "Instalar otro SQL Server, porque cada base necesita su propio motor.",
          "Conectarte a la misma instancia y elegir la base `Inventario`.",
          "Copiar la tabla de clientes a la base `Facturacion`.",
        ],
        answer: 1,
        explanation: "Una instancia administra muchas bases. Con la misma conexión al servidor eliges con qué base trabajar; no hace falta otro motor ni copiar datos.",
      },
      { type: "h2", text: "Versiones y ediciones" },
      {
        type: "p",
        text: "SQL Server se publica en versiones con año: 2019, 2022, 2025. Esta ruta usa **SQL Server 2022** como base porque es la más instalada en empresas; casi todo lo que aprendas funciona igual en 2025, y te avisamos cuando algo cambia. Además, cada versión viene en varias ediciones:",
      },
      {
        type: "compare",
        caption: "Las ediciones que vas a encontrar",
        columns: ["Para qué sirve", "Costo"],
        rows: [
          { label: "Developer", values: ["Todas las funciones, solo para desarrollo y pruebas", "Gratis"] },
          { label: "Express", values: ["Apps pequeñas en producción, con límites de tamaño y memoria", "Gratis"] },
          { label: "Standard y Enterprise", values: ["Producción; Enterprise trae las funciones más avanzadas", "Licencia paga"] },
          { label: "Azure SQL", values: ["El mismo motor como servicio en la nube de Microsoft", "Pagas por uso"] },
        ],
      },
      { type: "h2", text: "Tu entorno en un minuto con Docker" },
      {
        type: "term",
        term: "Contenedor",
        definition: "un paquete con un programa ya instalado y listo para correr, aislado del resto de tu computadora. Docker es la herramienta que los ejecuta.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Descarga y arranca SQL Server 2022 (edición Developer) en un contenedor
docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=Cambia.Esto.2026!" \\
  -p 1433:1433 --name sql2022 -d mcr.microsoft.com/mssql/server:2022-latest

# Conéctate con sqlcmd y pregunta qué versión tienes
sqlcmd -S localhost -U sa -P "Cambia.Esto.2026!" -C -Q "SELECT @@VERSION;"`,
        caption: "Con esto tienes una instancia propia para practicar. Si la rompes, borras el contenedor y creas otro.",
      },
      {
        type: "p",
        text: "`ACCEPT_EULA=Y` acepta la licencia. `MSSQL_SA_PASSWORD` define la contraseña de `sa`, el administrador; tiene que ser fuerte o el contenedor no arranca. `-p 1433:1433` abre el puerto para que puedas conectarte. En `sqlcmd`, la opción `-C` acepta el certificado de prueba que trae el contenedor.",
      },
      {
        type: "p",
        text: "Para trabajar a diario tienes dos herramientas gráficas: **SQL Server Management Studio (SSMS)**, la clásica en Windows, y **Visual Studio Code con la extensión MSSQL**, que funciona en cualquier sistema. Si ves tutoriales con Azure Data Studio, esa herramienta fue retirada: usa VS Code. Para scripts y automatización, `sqlcmd`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`sa` puede hacer absolutamente todo en la instancia. Úsalo solo en tu contenedor local. Ninguna aplicación debería conectarse como `sa`: más adelante vas a crear usuarios con los permisos justos.",
      },
      {
        type: "try",
        prompt: "Con el contenedor corriendo, ejecuta `SELECT name FROM sys.databases;`. Todavía no creaste ninguna base: ¿qué nombres aparecen y por qué crees que están ahí?",
        answer: "Aparecen `master`, `tempdb`, `model` y `msdb`. Son las bases del sistema: SQL Server las crea solo y las necesita para funcionar. En la próxima lección vas a ver para qué sirve cada una.",
      },
      {
        type: "check",
        question: "Quieres practicar en tu notebook todas las funciones de SQL Server, incluidas las avanzadas, sin pagar. ¿Qué edición eliges?",
        options: [
          "Express, porque es gratis y trae las mismas funciones avanzadas que las ediciones pagas.",
          "Developer, porque es gratis y trae todas las funciones, aunque solo para desarrollo.",
          "Enterprise, porque es la única con todas las funciones y tiene una prueba gratuita sin límite.",
          "Ninguna: SQL Server solo funciona en servidores de empresa, no en una notebook personal.",
        ],
        answer: 1,
        explanation: "Express también es gratis, pero tiene límites y le faltan funciones. Developer tiene todo lo de Enterprise sin costo, con la condición de no usarla en producción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una instancia. En la próxima lección vas a crear tu primera base, ordenarla con esquemas y entender qué son esas bases del sistema que aparecieron solas.",
      },
    ],
    keyTakeaways: [
      "SQL Server es el motor de bases de datos relacionales de Microsoft; se le habla en T-SQL.",
      "Una instancia es un SQL Server en funcionamiento y puede contener muchas bases de datos.",
      "Para practicar usa la edición Developer: gratis, completa y solo para desarrollo.",
      "Con Docker levantas una instancia local en un minuto; `sa` es solo para tu entorno de práctica.",
    ],
  },
  {
    slug: "sqlserver-bases-esquemas-y-tablas",
    title: "Bases, esquemas y tablas: dónde vive cada cosa",
    summary: "Crea una base y un esquema, entiende qué es dbo, para qué sirven master, model, msdb y tempdb, y qué hace el log de transacciones.",
    skillId: "sqlserver",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear una base con un esquema y una tabla, escribir nombres completos de objetos y explicar para qué sirven las bases del sistema y el log.",
    blocks: [
      {
        type: "p",
        text: "Abres el proyecto de la farmacia y ves tablas con nombres como `dbo.Clientes` y `ventas.Pedidos`. ¿Qué es ese `dbo` y por qué una tabla está en `ventas`? Antes de crear nada, conviene entender cómo se organiza una base por dentro.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de oficinas. La **base** es el edificio, cada **esquema** es un piso con su propia cerradura y las **tablas** son los armarios de cada piso. Puedes darle a alguien la llave de un piso entero sin darle la de todo el edificio.",
      },
      {
        type: "term",
        term: "Esquema",
        definition: "una carpeta dentro de una base que agrupa tablas y otros objetos. Sirve para ordenar y para dar permisos en bloque. El esquema por defecto se llama `dbo`.",
      },
      { type: "h2", text: "Crear una base, un esquema y una tabla" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE DATABASE Farmacia;
GO
USE Farmacia;
GO
CREATE SCHEMA ventas;   -- debe ir solo en su lote
GO
CREATE TABLE ventas.Clientes (
    ClienteId int           NOT NULL PRIMARY KEY,
    Nombre    nvarchar(100) NOT NULL,
    Email     varchar(200)  NULL
);
SELECT ClienteId, Nombre FROM Farmacia.ventas.Clientes;`,
        caption: "Base, esquema y tabla. El nombre completo de un objeto tiene tres partes: base.esquema.objeto.",
      },
      {
        type: "p",
        text: "`USE Farmacia` cambia la base activa. `GO` no es una instrucción de SQL: le dice a tu herramienta que envíe lo anterior como un bloque separado (lo verás en detalle más adelante). `CREATE SCHEMA` exige ir solo en su bloque, por eso lleva un `GO` antes y después.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Escribe siempre el esquema: `dbo.Clientes`, no `Clientes`. Evitas ambigüedades, y SQL Server reutiliza mejor el trabajo que hace para ejecutar tus consultas.",
      },
      {
        type: "check",
        question: "La tabla existe como `ventas.Clientes`, pero `SELECT * FROM Clientes;` falla con «Invalid object name 'Clientes'». ¿Por qué?",
        options: [
          "Porque la tabla está vacía, y SQL Server responde con ese error cuando no hay filas para devolver.",
          "Porque sin esquema SQL Server busca en tu esquema por defecto, normalmente `dbo`, y ahí no hay `Clientes`.",
          "Porque los nombres de tabla distinguen mayúsculas y minúsculas, y hay que escribir `CLIENTES` como se creó.",
        ],
        answer: 1,
        explanation: "Una tabla vacía no da error, y los nombres normalmente no distinguen mayúsculas. Si omites el esquema, SQL Server prueba con tu esquema por defecto; la tabla está en `ventas`, así que hay que escribir `ventas.Clientes`.",
      },
      { type: "h2", text: "Las bases del sistema" },
      {
        type: "compare",
        caption: "Las cuatro bases que toda instancia trae de fábrica",
        columns: ["Qué guarda", "Qué hacer con ella"],
        rows: [
          { label: "master", values: ["La configuración de la instancia y los logins", "No crear ahí tablas de tu app"] },
          { label: "model", values: ["La plantilla que se copia al crear una base nueva", "Casi nunca se toca"] },
          { label: "msdb", values: ["Tareas programadas e historial de respaldos", "Respaldarla: ahí viven tus tareas"] },
          { label: "tempdb", values: ["Tablas temporales y trabajo intermedio de todas las bases", "Se vacía cada vez que el servicio reinicia"] },
        ],
      },
      {
        type: "p",
        text: "Las tareas programadas de `msdb`, como un respaldo cada noche, las ejecuta el **SQL Server Agent**, un servicio que acompaña al motor (la edición Express no lo trae). `tempdb` es compartida por toda la instancia, así que si una consulta abusa de ella, todas las bases lo sienten.",
      },
      { type: "h2", text: "Dos archivos por base: datos y log" },
      {
        type: "term",
        term: "Log de transacciones",
        definition: "el archivo (`.ldf`) donde SQL Server anota cada cambio antes de aplicarlo en los datos (`.mdf`), como una bitácora que permite rehacer o deshacer cambios después de un corte de luz.",
      },
      {
        type: "diagram",
        caption: "Al confirmar un cambio, SQL Server solo espera a que quede anotado en el log; los datos se actualizan en disco más tarde.",
        layout: "flow",
        nodes: [
          { label: "Tu INSERT", sub: "cambia una fila en memoria" },
          { label: "Se anota en el log", sub: "archivo .ldf", highlight: true },
          { label: "Confirmado", sub: "la app recibe el OK" },
          { label: "Se escribe en datos", sub: "archivo .mdf, más tarde" },
        ],
      },
      {
        type: "check",
        question: "Para ahorrar, un equipo pone el archivo de log de su base en el disco más lento que tiene. ¿Qué van a notar?",
        options: [
          "Nada: el log solo se usa cuando hay un corte de luz, así que su disco no afecta el trabajo diario.",
          "Que cada confirmación de cambios tarda más, porque SQL Server espera a que el log se escriba en disco.",
          "Que las consultas de lectura se vuelven más lentas, porque cada `SELECT` también se anota en el log.",
        ],
        answer: 1,
        explanation: "El log se escribe en cada cambio confirmado, no solo en emergencias. Si ese disco es lento, cada `INSERT`, `UPDATE` o `DELETE` confirmado espera más.",
      },
      {
        type: "try",
        prompt: "En tu base `Farmacia`, crea un esquema `inventario` y dentro una tabla `Productos` con `ProductoId` (entero, clave primaria) y `Nombre` (texto de hasta 150 caracteres, obligatorio).",
        answer: "`CREATE SCHEMA inventario;` seguido de `GO`, y después `CREATE TABLE inventario.Productos (ProductoId int NOT NULL PRIMARY KEY, Nombre nvarchar(150) NOT NULL);`. Fíjate en usar el nombre con esquema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Usaste `int`, `nvarchar` y `varchar` sin pensarlo mucho. En la próxima lección vas a ver por qué elegir bien el tipo de cada columna evita errores con dinero, acentos y fechas.",
      },
    ],
    keyTakeaways: [
      "Una base se organiza en esquemas; el esquema por defecto es `dbo`.",
      "Escribe los nombres con esquema: `ventas.Clientes`.",
      "master, model, msdb y tempdb son bases del sistema; tus tablas no van ahí.",
      "Cada cambio se anota primero en el log; un log lento hace lenta cada confirmación.",
    ],
  },
  {
    slug: "sqlserver-tipos-de-datos",
    title: "Tipos de datos: elegir bien desde el principio",
    summary: "Elige tipos de SQL Server que no te traicionen: decimal para dinero, nvarchar para texto con acentos y datetime2 para fechas.",
    skillId: "sqlserver",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "elegir el tipo adecuado para dinero, texto y fechas en una tabla de SQL Server y explicar qué falla si eliges mal.",
    blocks: [
      {
        type: "p",
        text: "Una tienda guarda sus precios en una columna `float`. A fin de mes, la suma de ventas da 1999,9999999 en lugar de 2000. En otra tabla, el cliente «Ñandú 😀» aparece como «Ñandú ??». Ninguno de los dos es un error de la app: es el tipo de dato de la columna.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Elegir un tipo es como elegir cajas para una mudanza. Una caja enorme para una taza ocupa lugar en el camión, y una bolsa para copas de vidrio termina mal. En SQL Server, un tipo demasiado grande ocupa más disco y memoria; uno equivocado rompe los datos.",
      },
      { type: "h2", text: "Números: exactos y aproximados" },
      {
        type: "list",
        items: [
          "`int` (hasta unos 2.100 millones) es el entero por defecto; `bigint` para contadores enormes; `tinyint` y `smallint` para rangos chicos.",
          "`decimal(p, s)` es exacto: úsalo para dinero y cantidades.",
          "`float` es aproximado: sirve para mediciones científicas, nunca para saldos.",
          "`bit` guarda 0 o 1: el booleano de SQL Server.",
        ],
      },
      {
        type: "term",
        term: "decimal(p, s)",
        definition: "un número exacto con `p` dígitos en total y `s` después de la coma. `decimal(19, 4)` admite hasta 15 dígitos enteros y 4 decimales.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT
  IIF(CAST(0.1 AS float) + CAST(0.2 AS float) = 0.3, 'igual', 'distinto') AS con_float,
  IIF(CAST(0.1 AS decimal(19, 4)) + CAST(0.2 AS decimal(19, 4)) = 0.3, 'igual', 'distinto') AS con_decimal;
-- con_float: distinto    con_decimal: igual`,
        caption: "float guarda una aproximación binaria de 0,1 y 0,2; decimal guarda los dígitos exactos.",
      },
      {
        type: "p",
        text: "Existe un tipo `money`, pero redondea de forma sorprendente al multiplicar y dividir, y la mayoría de los equipos prefiere `decimal`. La regla práctica: si representa dinero, `decimal`.",
      },
      {
        type: "check",
        question: "Vas a guardar el saldo de la billetera virtual de cada usuario. ¿Qué tipo eliges?",
        options: ["`float`, porque admite decimales.", "`decimal(19, 4)`, porque es exacto.", "`int`, guardando los pesos sin centavos.", "`varchar(20)`, para guardar el número tal como se escribe."],
        answer: 1,
        explanation: "`float` acumula errores de redondeo, `int` pierde los centavos y `varchar` no permite sumar ni validar. `decimal` es exacto y es el estándar para dinero.",
      },
      { type: "h2", text: "Texto: varchar, nvarchar y la letra N" },
      {
        type: "p",
        text: "`nvarchar(n)` guarda texto **Unicode**: cualquier idioma, acentos y emojis. `varchar(n)` guarda solo los caracteres que admite la configuración de idioma de la columna. Los textos Unicode escritos en una consulta llevan una `N` delante: `N'Ñandú'`. Sin la `N`, lo que no entra se convierte en signos de pregunta.",
      },
      {
        type: "code",
        lang: "sql",
        code: `DECLARE @a varchar(20)  = 'Ñandú 😀',
        @b nvarchar(20) = N'Ñandú 😀';
SELECT @a AS sin_unicode, @b AS con_unicode;
-- sin_unicode: Ñandú ??    con_unicode: Ñandú 😀`,
      },
      {
        type: "term",
        term: "Collation",
        definition: "las reglas que usa SQL Server para comparar y ordenar texto: por ejemplo, si «ana» es igual a «ANA» (CI, sin distinguir mayúsculas) o si «José» es distinto de «Jose» (AS, distingue acentos).",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Muchos drivers envían los textos como `nvarchar`. Si la columna es `varchar`, SQL Server tiene que convertir la columna en cada fila para comparar, y puede dejar de usar los índices. Elige un tipo y úsalo igual en la tabla y en los parámetros.",
      },
      { type: "h2", text: "Fechas y horas" },
      {
        type: "compare",
        caption: "Tipos de fecha más usados",
        columns: ["Guarda", "Úsalo para"],
        rows: [
          { label: "date", values: ["Solo la fecha", "Cumpleaños, vencimientos"] },
          { label: "datetime2(n)", values: ["Fecha y hora con precisión configurable", "La opción por defecto en tablas nuevas"] },
          { label: "datetimeoffset(n)", values: ["Fecha, hora y diferencia con UTC", "Cuando importa la zona horaria original"] },
          { label: "datetime", values: ["Fecha y hora con precisión de unos 3 ms", "Solo en sistemas viejos que ya lo usan"] },
        ],
      },
      {
        type: "p",
        text: "Escribe las fechas en formato ISO, `'2026-03-05'`, que SQL Server interpreta igual en cualquier configuración regional. Para registrar cuándo pasó algo, guarda la hora en UTC con `SYSUTCDATETIME()` y conviértela a la hora local recién al mostrarla.",
      },
      {
        type: "try",
        prompt: "Diseña las columnas de una tabla `Pagos`: monto, moneda (como ARS o MXN), nota escrita por el cliente y momento del pago. ¿Qué tipo usarías para cada una?",
        answer: "Una opción sólida: `Monto decimal(19, 4)`, `Moneda char(3)` (siempre 3 letras, sin acentos), `Nota nvarchar(500)` (puede traer acentos o emojis) y `PagadoEnUtc datetime2(3)` con la hora en UTC.",
      },
      {
        type: "check",
        question: "Una app tiene usuarios en México, Colombia y Argentina. ¿Cómo guardas el momento exacto de cada pago?",
        options: [
          "En `varchar(20)` con el formato `05/03/2026 10:00`, que es el que entienden los tres países.",
          "En `datetime2` con la hora en UTC (o en `datetimeoffset` si necesitas la zona original).",
          "En `date`, porque la hora no importa para un pago y así la columna ocupa menos.",
        ],
        answer: 1,
        explanation: "Un texto como `05/03/2026` es ambiguo (¿5 de marzo o 3 de mayo?) y no se puede ordenar bien. Guardar en UTC con `datetime2` da un único reloj para todos; `datetimeoffset` conserva además la zona de cada usuario.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con buenos tipos, la base ya rechaza parte de los datos raros. En la próxima lección vas a sumar reglas: claves, valores únicos, controles y valores por defecto para que la base se defienda sola.",
      },
    ],
    keyTakeaways: [
      "Para dinero usa `decimal`; `float` es aproximado.",
      "`nvarchar` guarda Unicode, y los textos Unicode llevan prefijo `N`.",
      "Usa el mismo tipo de texto en la columna y en los parámetros para no perder índices.",
      "`datetime2` en UTC es la opción por defecto para fechas y horas nuevas.",
    ],
  },
  {
    slug: "sqlserver-claves-identity-y-restricciones",
    title: "Claves y restricciones: que la base se defienda sola",
    summary: "Clave primaria, IDENTITY, claves foráneas, UNIQUE, CHECK y DEFAULT con nombre propio para que los datos inválidos nunca entren.",
    skillId: "sqlserver",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear una tabla con clave primaria autonumérica y restricciones con nombre que rechacen datos inválidos, y elegir entre IDENTITY, SEQUENCE y GUID.",
    blocks: [
      {
        type: "p",
        text: "La app de la farmacia tuvo un error: guardó un pedido con total negativo y dos clientes con el mismo email. El código se arregló, pero los datos malos ya estaban adentro. La base podría haberlos rechazado si tuviera sus propias reglas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las restricciones son como el control de seguridad de un aeropuerto: no importa qué aerolínea te vendió el pasaje, nadie pasa con lo que está prohibido. Aunque una app tenga un error, la base revisa cada fila en la puerta.",
      },
      { type: "h2", text: "Una tabla que se protege" },
      {
        type: "term",
        term: "IDENTITY",
        definition: "una propiedad de una columna numérica que genera el siguiente número automáticamente en cada INSERT: 1, 2, 3…",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE ventas.Pedidos (
    PedidoId    int IDENTITY(1, 1) NOT NULL
                CONSTRAINT PK_Pedidos PRIMARY KEY,
    ClienteId   int NOT NULL
                CONSTRAINT FK_Pedidos_Clientes REFERENCES ventas.Clientes (ClienteId),
    Codigo      varchar(20) NOT NULL CONSTRAINT UQ_Pedidos_Codigo UNIQUE,
    Total       decimal(19, 4) NOT NULL CONSTRAINT CK_Pedidos_Total CHECK (Total >= 0),
    CreadoEnUtc datetime2(3) NOT NULL
                CONSTRAINT DF_Pedidos_Creado DEFAULT SYSUTCDATETIME()
);`,
      },
      {
        type: "list",
        items: [
          "`PRIMARY KEY`: identifica cada fila; no admite repetidos ni vacíos.",
          "`REFERENCES` (clave foránea): el `ClienteId` tiene que existir en `ventas.Clientes`.",
          "`UNIQUE`: no puede haber dos pedidos con el mismo código.",
          "`CHECK`: la condición tiene que cumplirse; aquí, total no negativo.",
          "`DEFAULT`: el valor que se usa si el INSERT no lo indica.",
        ],
      },
      {
        type: "check",
        question: "La app intenta `INSERT INTO ventas.Pedidos (ClienteId, Codigo, Total) VALUES (7, 'A-100', -5);`. ¿Qué pasa?",
        options: [
          "Se guarda, y la fecha queda vacía porque no se indicó ningún valor en el `INSERT`.",
          "Falla por la restricción `CK_Pedidos_Total`, y la fila no se guarda.",
          "Se guarda con total 0, porque SQL Server corrige el valor.",
        ],
        answer: 1,
        explanation: "La restricción `CHECK` rechaza la fila completa y devuelve un error con su nombre. SQL Server nunca corrige el valor por su cuenta; la fecha, en cambio, se habría completado sola gracias al `DEFAULT`.",
      },
      { type: "h2", text: "Ponle nombre a cada restricción" },
      {
        type: "p",
        text: "Si no nombras una restricción, SQL Server inventa uno como `PK__Pedidos__C5705…`, distinto en cada servidor. Cuando después quieras modificarla con un script, no sabrás cómo se llama en producción. Con nombres como `CK_Pedidos_Total`, además, el mensaje de error dice exactamente qué regla falló.",
      },
      { type: "h2", text: "IDENTITY, SEQUENCE o GUID" },
      {
        type: "compare",
        caption: "Tres formas de generar identificadores",
        columns: ["Qué es", "Cuándo usarlo"],
        rows: [
          { label: "IDENTITY", values: ["Contador propio de una columna", "La opción por defecto: compacto y creciente"] },
          { label: "SEQUENCE", values: ["Contador independiente: `NEXT VALUE FOR`", "Cuando varias tablas comparten la numeración o necesitas el número antes de insertar"] },
          { label: "uniqueidentifier", values: ["GUID de 16 bytes, único en cualquier lugar", "Cuando los ids se generan fuera de la base, por ejemplo en apps sin conexión"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si usas GUID como clave primaria, evita `NEWID()` como valor por defecto: genera valores al azar y cada fila nueva cae en un lugar distinto de la tabla, lo que la fragmenta. Prefiere `NEWSEQUENTIALID()` o GUID ordenables generados por la app. En la lección de índices vas a ver el porqué.",
      },
      {
        type: "p",
        text: "Un detalle que sorprende: `IDENTITY` puede dejar huecos. Si una transacción hace un INSERT y luego se deshace, o si el servidor se reinicia, ese número no se reutiliza. Para un id interno no importa; para numeración legal sin saltos, no sirve.",
      },
      {
        type: "check",
        question: "La ley exige que las facturas tengan números correlativos sin huecos. Un compañero propone usar `IDENTITY` en `NumeroFactura`. ¿Qué le dices?",
        options: [
          "Perfecto: IDENTITY nunca salta números, porque SQL Server asigna el siguiente solo cuando la fila se confirma.",
          "No alcanza: IDENTITY puede dejar huecos tras un rollback o un reinicio; el número se genera en la transacción de la factura.",
          "Mejor un GUID generado por la base, que también sale correlativo y además no se repite entre servidores.",
        ],
        answer: 1,
        explanation: "IDENTITY garantiza números únicos y crecientes, pero no consecutivos. Un GUID tampoco es correlativo. La numeración sin huecos se resuelve, por ejemplo, con una tabla de numeración que se actualiza dentro de la misma transacción.",
      },
      {
        type: "try",
        prompt: "Con la tabla de arriba, alguien intenta borrar un cliente que tiene pedidos. ¿Qué crees que hace SQL Server por defecto?",
        answer: "Rechaza el `DELETE` con un error de la restricción `FK_Pedidos_Clientes`: no deja pedidos huérfanos. Si quisieras otro comportamiento, la clave foránea admite `ON DELETE CASCADE` (borra los pedidos también), aunque en datos de ventas casi siempre conviene el rechazo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes tablas con buenos tipos y reglas. Es hora de sacarles datos: en la próxima lección vas a escribir consultas en T-SQL y a ver en qué se diferencia de otros dialectos de SQL.",
      },
    ],
    keyTakeaways: [
      "Las restricciones (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, DEFAULT) protegen los datos aunque la app falle.",
      "Nombra cada restricción para poder modificarla y entender los errores.",
      "IDENTITY es la clave por defecto: compacta y creciente, pero puede dejar huecos.",
      "Evita GUID aleatorios con NEWID() como clave de la tabla.",
    ],
  },
  {
    slug: "sqlserver-select-top-y-paginacion",
    title: "Consultas en T-SQL: TOP, ORDER BY y paginación",
    summary: "Trae las primeras filas con TOP y WITH TIES, pagina con OFFSET/FETCH y usa paginación por clave cuando la tabla es grande.",
    skillId: "sqlserver",
    level: "principiante",
    minutes: 8,
    module: "Consultar con T-SQL",
    objective: "escribir consultas que devuelven las primeras filas con TOP, incluyen empates con WITH TIES y paginan resultados con OFFSET/FETCH o por clave.",
    blocks: [
      {
        type: "p",
        text: "Copias de un tutorial `SELECT * FROM productos ORDER BY precio LIMIT 10;`, lo ejecutas en SQL Server y recibes un error de sintaxis. No escribiste mal: SQL Server no usa `LIMIT`. Tiene su propio dialecto, y conviene conocer sus diferencias.",
      },
      {
        type: "term",
        term: "T-SQL",
        definition: "Transact-SQL, el dialecto de SQL de Microsoft: el SQL estándar más extras propios como `TOP`, variables y manejo de errores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Pedir `TOP (3)` sin `ORDER BY` es como pedir «los tres primeros de la fila» en una plaza donde nadie hace fila: te van a traer tres personas cualquiera. `ORDER BY` es lo que arma la fila.",
      },
      { type: "h2", text: "TOP siempre con ORDER BY" },
      {
        type: "code",
        lang: "sql",
        code: `-- Los 5 productos más caros
SELECT TOP (5) ProductoId, Nombre, Precio
FROM dbo.Productos
ORDER BY Precio DESC;

-- Los 5 más caros, más los que empaten con el quinto
SELECT TOP (5) WITH TIES ProductoId, Nombre, Precio
FROM dbo.Productos
ORDER BY Precio DESC;`,
      },
      {
        type: "p",
        text: "`TOP (n)` va justo después de `SELECT`. Los paréntesis son opcionales con un número fijo, pero obligatorios con una variable, así que conviene usarlos siempre. `WITH TIES` agrega las filas que empatan con la última según el `ORDER BY`, y por eso exige tener uno. Lista las columnas que necesitas en lugar de `SELECT *`.",
      },
      {
        type: "check",
        question: "Los precios ordenados de mayor a menor son 100, 90, 80, 80 y 70. ¿Cuántas filas devuelve `SELECT TOP (3) WITH TIES ... ORDER BY Precio DESC`?",
        options: ["3", "4", "5"],
        answer: 1,
        explanation: "La tercera fila tiene precio 80 y la cuarta también: `WITH TIES` la incluye. La de 70 no empata, así que quedan 4 filas.",
      },
      { type: "h2", text: "Paginar con OFFSET y FETCH" },
      {
        type: "code",
        lang: "sql",
        code: `DECLARE @pagina int = 3, @tamano int = 20;

SELECT ProductoId, Nombre, Precio
FROM dbo.Productos
ORDER BY Nombre, ProductoId          -- desempate único
OFFSET (@pagina - 1) * @tamano ROWS
FETCH NEXT @tamano ROWS ONLY;`,
        caption: "Página 3 de 20 elementos: salta 40 filas y trae las 20 siguientes.",
      },
      {
        type: "p",
        text: "`OFFSET` dice cuántas filas saltar y `FETCH NEXT` cuántas traer. El `ORDER BY` es obligatorio. Fíjate en `ProductoId` al final: si dos productos se llaman igual, sin un desempate único podrían aparecer en dos páginas o en ninguna.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con `OFFSET` alto, la base igual lee y descarta todas las filas anteriores. La página 5.000 de una tabla grande es lenta aunque solo muestre 20 filas.",
      },
      { type: "h2", text: "Paginación por clave para tablas grandes" },
      {
        type: "p",
        text: "En un scroll infinito, la app ya sabe cuál fue la última fila que mostró. En lugar de «salta 100.000 filas», puedes pedir «las 20 que vienen después de esta». Eso se llama paginación por clave (keyset) y, con un índice adecuado, va directo al punto.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT TOP (20) ProductoId, Nombre, Precio
FROM dbo.Productos
WHERE Nombre > @ultimoNombre
   OR (Nombre = @ultimoNombre AND ProductoId > @ultimoId)
ORDER BY Nombre, ProductoId;`,
      },
      {
        type: "compare",
        caption: "Dos formas de paginar",
        columns: ["OFFSET / FETCH", "Por clave (keyset)"],
        rows: [
          { label: "Saltar a la página 37", values: ["Sí, directo", "No: solo «siguiente»"] },
          { label: "Velocidad en páginas lejanas", values: ["Empeora cuanto más lejos", "Igual de rápida siempre"] },
          { label: "Ideal para", values: ["Listados chicos con números de página", "Scroll infinito y APIs con mucho volumen"] },
        ],
      },
      {
        type: "try",
        prompt: "Traduce a T-SQL esta consulta de otro motor: `SELECT * FROM dbo.Productos ORDER BY Precio LIMIT 3;`. Bonus: que devuelva solo `Nombre` y `Precio`.",
        answer: "`SELECT TOP (3) Nombre, Precio FROM dbo.Productos ORDER BY Precio;`. `TOP` va después de `SELECT` y el `ORDER BY` decide cuáles son «los primeros».",
      },
      {
        type: "check",
        question: "Una app de delivery muestra el historial de pedidos con scroll infinito y algunos clientes tienen miles de pedidos. ¿Qué paginación conviene?",
        options: [
          "`OFFSET/FETCH`, porque es la sintaxis estándar y su costo no crece con el número de página.",
          "Por clave: pedir los siguientes después del último pedido mostrado.",
          "Traer todos los pedidos y que la app los corte, así se hace una sola consulta.",
        ],
        answer: 1,
        explanation: "El scroll infinito siempre pide «los siguientes», que es justo lo que hace la paginación por clave, y su velocidad no depende de cuánto bajó el usuario. Traer todo satura la red y la memoria del teléfono.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora consultaste una sola tabla. En la próxima lección vas a combinar clientes con pedidos y resumirlos en un reporte, incluidos los clientes que nunca compraron.",
      },
    ],
    keyTakeaways: [
      "SQL Server usa `TOP (n)`, no `LIMIT`, y siempre con `ORDER BY`.",
      "`WITH TIES` incluye las filas que empatan con la última.",
      "`OFFSET/FETCH` pagina con números de página; agrega un desempate único al `ORDER BY`.",
      "Para tablas grandes y scroll infinito, pagina por clave.",
    ],
    practice: ["sqlserver-top-con-empates"],
  },
  {
    slug: "sqlserver-joins-y-agregaciones",
    title: "Combinar y resumir: JOIN y GROUP BY",
    summary: "Une clientes con pedidos, conserva a los que no compraron con LEFT JOIN y resume con COUNT, SUM, GROUP BY y HAVING en T-SQL.",
    skillId: "sqlserver",
    level: "principiante",
    minutes: 9,
    module: "Consultar con T-SQL",
    objective: "escribir un reporte que combina dos tablas con LEFT JOIN, resume con GROUP BY y muestra 0 en lugar de NULL para los que no tienen datos.",
    blocks: [
      {
        type: "p",
        text: "El equipo comercial pide un reporte: cuántos pedidos hizo cada cliente y cuánto gastó en total, **incluidos los que todavía no compraron**, porque quieren mandarles un cupón. Los datos están repartidos en dos tablas: `dbo.Clientes` y `dbo.Pedidos`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `LEFT JOIN` es como pasar lista con la planilla de invitados a una fiesta y anotar quién trajo regalo. Todos los invitados siguen en la planilla; al lado de los que no trajeron nada, el espacio queda vacío. En SQL ese vacío se llama `NULL`.",
      },
      {
        type: "term",
        term: "JOIN",
        definition: "la operación que combina filas de dos tablas que coinciden en una condición, por ejemplo el pedido con el cliente que lo hizo.",
      },
      { type: "h2", text: "INNER JOIN o LEFT JOIN" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT c.Nombre, p.PedidoId, p.Total
FROM dbo.Clientes AS c
LEFT JOIN dbo.Pedidos AS p ON p.ClienteId = c.ClienteId;
-- Ana  | 1    | 100
-- Ana  | 2    | 50
-- Dani | NULL | NULL   <- sin pedidos, pero aparece`,
      },
      {
        type: "compare",
        caption: "Qué pasa con una clienta sin pedidos",
        columns: ["INNER JOIN", "LEFT JOIN"],
        rows: [
          { label: "Clientes con pedidos", values: ["Una fila por pedido", "Una fila por pedido"] },
          { label: "Clientes sin pedidos", values: ["Desaparecen", "Aparecen una vez, con NULL en las columnas del pedido"] },
          { label: "Úsalo cuando", values: ["Solo te importan los que tienen pareja", "Quieres a todos los de la tabla de la izquierda"] },
        ],
      },
      {
        type: "check",
        question: "Cambias el `LEFT JOIN` de arriba por `INNER JOIN`. ¿Qué pasa con Dani, que no tiene pedidos?",
        options: ["Aparece con NULL en el pedido.", "Desaparece del resultado.", "Aparece con total 0."],
        answer: 1,
        explanation: "`INNER JOIN` solo deja filas que tienen pareja en ambas tablas. Dani no tiene pedidos, así que no aparece; para conservarla necesitas `LEFT JOIN`.",
      },
      { type: "h2", text: "Resumir con GROUP BY" },
      {
        type: "term",
        term: "Función de agregado",
        definition: "una función que resume muchas filas en un solo valor: `COUNT` cuenta, `SUM` suma, `AVG` promedia, `MIN` y `MAX` buscan extremos.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT c.Nombre,
       COUNT(p.PedidoId)          AS Pedidos,
       COALESCE(SUM(p.Total), 0)  AS Total
FROM dbo.Clientes AS c
LEFT JOIN dbo.Pedidos AS p ON p.ClienteId = c.ClienteId
GROUP BY c.ClienteId, c.Nombre
ORDER BY Total DESC, c.Nombre;`,
      },
      {
        type: "p",
        text: "`GROUP BY` junta las filas de cada cliente y las funciones de agregado las resumen. `COUNT(p.PedidoId)` cuenta solo los pedidos reales, porque ignora los `NULL`; `COUNT(*)` contaría la fila vacía de Dani como 1. `COALESCE` cambia el `NULL` de la suma por 0. Agrupar por `ClienteId` evita mezclar a dos clientes que se llamen igual.",
      },
      {
        type: "p",
        text: "En T-SQL también verás `ISNULL(valor, 0)`, que hace algo parecido a `COALESCE` pero solo acepta dos argumentos y usa el tipo del primero. `COALESCE` es estándar y admite varios valores; si dudas, usa `COALESCE`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: con `LEFT JOIN`, poner un filtro de la tabla de la derecha en el `WHERE`, como `WHERE p.Estado = 'pagado'`. Las filas de los clientes sin pedidos tienen `NULL` en `Estado`, el filtro las descarta y el `LEFT JOIN` se comporta como un `INNER JOIN`. Ese filtro va en el `ON`.",
      },
      {
        type: "check",
        question: "Quieres a todos los clientes con la suma de sus pedidos **pagados**. ¿Dónde pones la condición `p.Estado = 'pagado'`?",
        options: [
          "En el `WHERE`, después del `LEFT JOIN`, para que el filtro se aplique al resultado ya unido con todos los clientes.",
          "En el `ON`: `LEFT JOIN dbo.Pedidos AS p ON p.ClienteId = c.ClienteId AND p.Estado = 'pagado'`.",
          "En el `ORDER BY`, para que los pedidos pagados aparezcan primero y el resto quede al final de cada cliente.",
        ],
        answer: 1,
        explanation: "En el `ON`, la condición decide qué pedidos se emparejan, y los clientes sin pedidos pagados siguen apareciendo con 0. En el `WHERE`, esos clientes se pierden.",
      },
      { type: "h2", text: "Filtrar grupos con HAVING" },
      {
        type: "p",
        text: "`WHERE` filtra filas antes de agrupar; `HAVING` filtra grupos después de resumir. Para quedarte con los clientes que gastaron más de 1.000, agregas `HAVING SUM(p.Total) > 1000` después del `GROUP BY`.",
      },
      {
        type: "try",
        prompt: "Escribe una consulta que devuelva el nombre de los clientes con **más de 2 pedidos** y la cantidad de pedidos de cada uno.",
        answer: "`SELECT c.Nombre, COUNT(*) AS Pedidos FROM dbo.Clientes AS c JOIN dbo.Pedidos AS p ON p.ClienteId = c.ClienteId GROUP BY c.ClienteId, c.Nombre HAVING COUNT(*) > 2;`. Aquí alcanza con `JOIN`: un cliente sin pedidos nunca tendría más de 2.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora el comercial quiere algo más difícil: los dos productos más vendidos **de cada categoría**. `TOP` solo no alcanza. En la próxima lección vas a usar funciones de ventana y `APPLY`.",
      },
    ],
    keyTakeaways: [
      "`LEFT JOIN` conserva todas las filas de la izquierda; las que no tienen pareja traen NULL.",
      "Con `LEFT JOIN`, cuenta una columna de la derecha y convierte la suma vacía en 0 con `COALESCE`.",
      "Los filtros sobre la tabla de la derecha van en el `ON`, no en el `WHERE`.",
      "`WHERE` filtra filas antes de agrupar; `HAVING` filtra grupos después.",
    ],
    practice: ["sqlserver-ventas-por-cliente"],
  },
  {
    slug: "sqlserver-ctes-ventanas-y-apply",
    title: "Top N por grupo: CTE, funciones de ventana y APPLY",
    summary: "Resuelve «los mejores de cada grupo» con CTEs, ROW_NUMBER con PARTITION BY y CROSS APPLY, y elige entre ROW_NUMBER, RANK y DENSE_RANK.",
    skillId: "sqlserver",
    level: "intermedio",
    minutes: 9,
    module: "Consultar con T-SQL",
    objective: "obtener los N primeros de cada grupo con una CTE y ROW_NUMBER o con CROSS APPLY, y decidir cómo tratar los empates.",
    blocks: [
      {
        type: "p",
        text: "La portada de la tienda quiere mostrar los 2 productos más vendidos de cada categoría. Con `TOP (2)` obtienes los 2 más vendidos de toda la tienda, no de cada categoría. Este problema, «los mejores de cada grupo», aparece todo el tiempo en reportes y APIs.",
      },
      {
        type: "term",
        term: "CTE",
        definition: "una consulta con nombre (`WITH Nombre AS (...)`) que usas como si fuera una tabla dentro de la misma instrucción. Sirve para escribir una consulta difícil en pasos.",
      },
      {
        type: "term",
        term: "Función de ventana",
        definition: "una función que calcula algo para cada fila mirando un grupo de filas relacionadas (su «ventana»), sin juntarlas en una sola como hace GROUP BY.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una maratón con categorías por edad. Todos corren juntos, pero el podio se arma por categoría: cada una tiene su primero, su segundo y su tercero. `PARTITION BY` arma las categorías y `ORDER BY` decide quién llegó primero dentro de cada una.",
      },
      { type: "h2", text: "ROW_NUMBER con PARTITION BY" },
      {
        type: "code",
        lang: "sql",
        code: `WITH Totales AS (
    SELECT p.CategoriaId, p.Nombre AS Producto, SUM(v.Cantidad) AS Unidades
    FROM dbo.Ventas AS v
    JOIN dbo.Productos AS p ON p.ProductoId = v.ProductoId
    GROUP BY p.CategoriaId, p.ProductoId, p.Nombre
), Ranking AS (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY CategoriaId
                                 ORDER BY Unidades DESC, Producto) AS Posicion
    FROM Totales
)
SELECT CategoriaId, Producto, Unidades, Posicion
FROM Ranking
WHERE Posicion <= 2;`,
      },
      {
        type: "p",
        text: "El primer paso, `Totales`, suma las unidades por producto. El segundo, `Ranking`, numera los productos dentro de cada categoría: el que más vendió recibe 1. El `Producto` en el `ORDER BY` de la ventana desempata por nombre. Al final te quedas con las posiciones 1 y 2.",
      },
      {
        type: "p",
        text: "¿Por qué no filtrar `ROW_NUMBER()` directamente en el `WHERE`? Porque SQL Server calcula las funciones de ventana después del `WHERE`. Por eso se numera en un paso y se filtra en el siguiente.",
      },
      {
        type: "compare",
        caption: "Cómo numeran tres funciones cuando hay empates (unidades: 10, 8, 8, 5)",
        columns: ["Resultado", "Úsala cuando"],
        rows: [
          { label: "ROW_NUMBER", values: ["1, 2, 3, 4", "Quieres exactamente N filas, con desempate"] },
          { label: "RANK", values: ["1, 2, 2, 4", "Los empatados comparten puesto y se salta el siguiente"] },
          { label: "DENSE_RANK", values: ["1, 2, 2, 3", "Los empatados comparten puesto sin saltos"] },
        ],
      },
      {
        type: "check",
        question: "Dos productos empatan en el segundo lugar de su categoría y el negocio quiere mostrar **los dos**. ¿Qué cambias?",
        options: [
          "Nada: `ROW_NUMBER` ya les da el mismo número a los empatados, así que los dos aparecen en la posición 2.",
          "Usar `RANK` o `DENSE_RANK` en lugar de `ROW_NUMBER`, para que compartan la posición 2.",
          "Quitar el `PARTITION BY`, para que la numeración sea una sola y los empates se resuelvan solos.",
        ],
        answer: 1,
        explanation: "`ROW_NUMBER` nunca repite números: a uno le toca 2 y al otro 3. `RANK` y `DENSE_RANK` dan el mismo número a los empatados. Sin `PARTITION BY` perderías la separación por categoría.",
      },
      { type: "h2", text: "CROSS APPLY: una subconsulta por cada fila" },
      {
        type: "term",
        term: "APPLY",
        definition: "un operador de T-SQL que ejecuta una subconsulta por cada fila de la tabla de la izquierda y puede usar sus columnas. `CROSS APPLY` descarta las filas sin resultado; `OUTER APPLY` las conserva.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT c.Nombre AS Categoria, t.Producto, t.Unidades
FROM dbo.Categorias AS c
CROSS APPLY (
    SELECT TOP (2) p.Nombre AS Producto, SUM(v.Cantidad) AS Unidades
    FROM dbo.Productos AS p
    JOIN dbo.Ventas AS v ON v.ProductoId = p.ProductoId
    WHERE p.CategoriaId = c.CategoriaId          -- usa la fila de afuera
    GROUP BY p.ProductoId, p.Nombre
    ORDER BY Unidades DESC, p.Nombre
) AS t;`,
      },
      {
        type: "p",
        text: "Se lee casi como el pedido original: «para cada categoría, trae sus 2 más vendidos». Con un buen índice sobre `CategoriaId`, suele ser muy rápida cuando hay pocas categorías y muchos productos.",
      },
      {
        type: "check",
        question: "Una categoría nueva todavía no tiene ventas, pero quieres que aparezca en la portada con un mensaje de «sin ventas». ¿Qué usas?",
        options: ["`CROSS APPLY`", "`OUTER APPLY`", "`TOP (2) WITH TIES`"],
        answer: 1,
        explanation: "`OUTER APPLY` conserva la categoría aunque la subconsulta no devuelva nada, con NULL en las columnas: es el equivalente de `LEFT JOIN`. `CROSS APPLY` la haría desaparecer.",
      },
      {
        type: "try",
        prompt: "Las funciones de ventana también acumulan. ¿Cómo calcularías, para cada pedido, el total gastado por ese cliente hasta ese pedido inclusive?",
        answer: "`SUM(Total) OVER (PARTITION BY ClienteId ORDER BY CreadoEnUtc, PedidoId ROWS UNBOUNDED PRECEDING) AS Acumulado`. La ventana es «todos los pedidos anteriores de este cliente más el actual». `ROWS UNBOUNDED PRECEDING` lo deja explícito y suele ser más eficiente que el marco por defecto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya combinas, resumes y rankeas. En la próxima lección vas a sumar las herramientas de todos los días: agrupar por mes, unir y separar textos y leer JSON, con varias funciones nuevas de SQL Server 2022.",
      },
    ],
    keyTakeaways: [
      "Una CTE permite escribir una consulta difícil en pasos con nombre.",
      "`ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)` numera dentro de cada grupo; se filtra en el paso siguiente.",
      "`RANK` y `DENSE_RANK` dan el mismo puesto a los empates; `ROW_NUMBER` no.",
      "`CROSS APPLY` ejecuta una subconsulta por fila; `OUTER APPLY` conserva las filas sin resultado.",
    ],
    practice: ["sqlserver-top-n-por-categoria"],
  },
  {
    slug: "sqlserver-fechas-texto-y-json",
    title: "Fechas, texto y JSON: las funciones del día a día",
    summary: "Agrupa por mes con DATETRUNC, filtra fechas sin perder filas, une y separa textos, lee JSON y usa las novedades de SQL Server 2022.",
    skillId: "sqlserver",
    level: "intermedio",
    minutes: 9,
    module: "Consultar con T-SQL",
    objective: "agrupar ventas por período, filtrar rangos de fechas correctamente, unir y separar textos y extraer datos de un JSON con T-SQL.",
    blocks: [
      {
        type: "p",
        text: "Tres pedidos llegan el mismo día: un reporte de ventas por mes, una lista de etiquetas que viene como texto separado por comas («rojo,verde,azul») y un JSON que manda la pasarela de pagos. Los tres se resuelven con funciones que T-SQL ya trae.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Agrupar por mes es como archivar facturas: no importa si una es del 3 y otra del 28 de marzo, las dos van a la carpeta «marzo 2026». `DATETRUNC` es la mano que pone a cada factura la etiqueta del primer día de su mes.",
      },
      { type: "h2", text: "Agrupar y filtrar fechas" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT DATETRUNC(month, CreadoEnUtc) AS Mes,
       SUM(Total) AS Ventas
FROM dbo.Pedidos
WHERE CreadoEnUtc >= '2026-01-01'
  AND CreadoEnUtc <  '2027-01-01'
GROUP BY DATETRUNC(month, CreadoEnUtc)
ORDER BY Mes;`,
        caption: "DATETRUNC es nuevo en SQL Server 2022. En versiones anteriores: DATEFROMPARTS(YEAR(f), MONTH(f), 1).",
      },
      {
        type: "p",
        text: "`DATETRUNC(month, fecha)` lleva cada fecha al primer instante de su mes. Para sumar o restar tiempo usas `DATEADD(day, -30, SYSUTCDATETIME())`, y para medir distancias, `DATEDIFF(day, inicio, fin)`. Fíjate en el filtro: «desde el 1 de enero, hasta antes del 1 de enero siguiente».",
      },
      {
        type: "check",
        question: "Un reporte anual usa `WHERE CreadoEnUtc BETWEEN '2026-01-01' AND '2026-12-31'` sobre una columna `datetime2`. ¿Qué problema tiene?",
        options: [
          "Ninguno: `BETWEEN` incluye los dos extremos, así que el 31 de diciembre entra completo hasta las 23:59.",
          "Pierde los pedidos del 31 de diciembre posteriores a las 00:00, porque `'2026-12-31'` es el comienzo de ese día.",
          "Incluye pedidos de 2027, porque `BETWEEN` en `datetime2` agrega un día de margen al extremo final del rango.",
        ],
        answer: 1,
        explanation: "Una fecha sin hora vale medianoche. Un pedido del 31 de diciembre a las 15:00 es mayor que `'2026-12-31 00:00'`, así que queda afuera. El patrón `>= inicio AND < fin_exclusivo` no pierde nada.",
      },
      { type: "h2", text: "Unir y separar textos" },
      {
        type: "code",
        lang: "sql",
        code: `-- Separar: una fila por etiqueta, con su posición (ordinal, nuevo en 2022)
SELECT value AS Etiqueta, ordinal
FROM STRING_SPLIT(N'rojo,verde,azul', N',', 1);

-- Unir: los nombres de cada categoría en una sola línea
SELECT CategoriaId,
       STRING_AGG(Nombre, N', ') WITHIN GROUP (ORDER BY Nombre) AS Productos
FROM dbo.Productos
GROUP BY CategoriaId;`,
      },
      {
        type: "p",
        text: "`STRING_SPLIT` convierte un texto en filas; el tercer argumento `1` agrega la columna `ordinal` con la posición de cada parte. `STRING_AGG` hace lo contrario: junta muchas filas en un texto. También vas a usar `CONCAT`, que trata los `NULL` como texto vacío, y `TRIM` para quitar espacios.",
      },
      { type: "h2", text: "Leer JSON" },
      {
        type: "term",
        term: "JSON",
        definition: "un formato de texto para datos con estructura, como `{\"nombre\": \"Ana\"}`. Es lo que intercambian casi todas las APIs web.",
      },
      {
        type: "code",
        lang: "sql",
        code: `DECLARE @j nvarchar(max) = N'{"cliente":{"nombre":"Ana"},
  "items":[{"sku":"A1","cant":2},{"sku":"B7","cant":1}]}';

SELECT JSON_VALUE(@j, '$.cliente.nombre') AS Cliente;   -- Ana

SELECT sku, cant
FROM OPENJSON(@j, '$.items')
     WITH (sku varchar(20) '$.sku', cant int '$.cant');  -- una fila por ítem`,
      },
      {
        type: "p",
        text: "`JSON_VALUE` saca un valor suelto siguiendo una ruta que empieza con `$`. `OPENJSON` convierte una lista del JSON en filas con columnas tipadas. En SQL Server 2022 el JSON se guarda en una columna `nvarchar(max)`, idealmente con `CHECK (ISJSON(Columna) = 1)`; SQL Server 2025 agrega un tipo `json` propio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El JSON es cómodo para datos que llegan de afuera y casi no consultas. Si vas a filtrar, unir u ordenar por un dato, ese dato merece su propia columna con su tipo: buscar dentro de un texto JSON en millones de filas es lento.",
      },
      { type: "h2", text: "Otras novedades útiles de SQL Server 2022" },
      {
        type: "list",
        items: [
          "`GREATEST(a, b, c)` y `LEAST(...)`: el mayor y el menor entre columnas de la misma fila.",
          "`GENERATE_SERIES(1, 31)`: genera una fila por número, sin tablas auxiliares.",
          "`a IS DISTINCT FROM b`: compara tratando `NULL` como un valor más.",
          "La cláusula `WINDOW` permite nombrar una ventana y reutilizarla en varias funciones.",
        ],
      },
      {
        type: "check",
        question: "Quieres detectar si cambió el teléfono de un cliente, y la columna puede ser NULL. Usas `WHERE Telefono <> @nuevo`. Si el teléfono era NULL y ahora es «555-1234», ¿lo detecta?",
        options: [
          "Sí, porque NULL es distinto de cualquier número y `<>` devuelve verdadero en ese caso.",
          "No: `NULL <> '555-1234'` da «desconocido», no verdadero. Hace falta `Telefono IS DISTINCT FROM @nuevo`.",
          "Sí, pero solo si la columna es `nvarchar`, que trata NULL como un texto vacío al comparar.",
        ],
        answer: 1,
        explanation: "Cualquier comparación común con NULL da «desconocido» y el WHERE descarta la fila. `IS DISTINCT FROM` considera que NULL y un valor son distintos, y que dos NULL son iguales.",
      },
      {
        type: "try",
        prompt: "Quieres un gráfico de ventas por día de marzo de 2026 en el que aparezcan también los días sin ventas, con 0. ¿Cómo lo armarías con `GENERATE_SERIES`?",
        answer: "Genera los 31 días y une las ventas con `LEFT JOIN`: `SELECT DATEADD(day, s.value - 1, CAST('2026-03-01' AS date)) AS Dia, COALESCE(SUM(p.Total), 0) AS Ventas FROM GENERATE_SERIES(1, 31) AS s LEFT JOIN dbo.Pedidos AS p ON CAST(p.CreadoEnUtc AS date) = DATEADD(day, s.value - 1, CAST('2026-03-01' AS date)) GROUP BY s.value ORDER BY Dia;`",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta aquí escribiste consultas sueltas. En el próximo módulo vas a programar dentro de SQL Server: variables, decisiones, transacciones y procedimientos que se ejecutan en el servidor.",
      },
    ],
    keyTakeaways: [
      "Agrupa por período con `DATETRUNC` y filtra fechas con `>= inicio AND < fin`.",
      "`STRING_SPLIT` separa texto en filas y `STRING_AGG` une filas en texto.",
      "`JSON_VALUE` saca un valor y `OPENJSON` convierte listas en filas; en 2022 el JSON vive en `nvarchar(max)`.",
      "Para comparar columnas que pueden ser NULL, usa `IS DISTINCT FROM`.",
    ],
  },
];

export default lessons;
