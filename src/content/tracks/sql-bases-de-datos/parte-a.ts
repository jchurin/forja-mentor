import type { Lesson } from "../../types";

/**
 * SQL: "Primeros pasos", "Diseñar tablas" y el comienzo de "Combinar y resumir" (lecciones 1–8).
 * Plan: docs/curriculum/sql-y-bases-de-datos-relacionales.md
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "sql-que-es-una-base-de-datos-relacional",
    title: "Qué es una base de datos relacional",
    summary: "Por qué las apps guardan sus datos en una base de datos y no en una planilla, qué son las tablas y cómo se le pide algo con SQL.",
    skillId: "sql",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve una base de datos relacional frente a una planilla y leer una consulta SQL simple.",
    blocks: [
      {
        type: "p",
        text: "Imagina una tienda online pequeña que anota sus pedidos en una planilla compartida. Al principio funciona. Después son tres personas editando a la vez, alguien escribe «Bs. As.» y otro «Buenos Aires», el email de un cliente aparece copiado en cuarenta filas y nadie sabe cuál es el correcto.",
      },
      {
        type: "p",
        text: "Y llegan las preguntas: ¿cuánto vendimos en marzo?, ¿qué clientes no compran hace seis meses? Con 50.000 filas, responderlas a mano lleva horas. Y la app de la tienda necesita leer y guardar datos cientos de veces por minuto, sin pisarse ni perder nada.",
      },
      {
        type: "term",
        term: "Base de datos",
        definition: "un programa especializado en guardar datos de forma ordenada y segura, y en responder preguntas sobre ellos muy rápido, aunque muchas personas o apps los usen a la vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como el fichero de una biblioteca, pero estricto. Hay un cajón para libros, otro para socios y otro para préstamos. Cada ficha de un cajón tiene exactamente los mismos casilleros, y la ficha de un préstamo no copia los datos del socio: anota su número de socio. Donde se rompe la analogía: las fichas de un cajón no tienen un orden fijo.",
      },
      { type: "h2", text: "De la planilla a las tablas" },
      {
        type: "p",
        text: "Una base de datos **relacional** guarda la información en tablas. Se parecen a una hoja de planilla, pero con reglas: cada columna tiene un tipo (texto, número, fecha) y no acepta cualquier cosa. Las tablas se conectan entre sí por números de identificación, igual que el préstamo apunta al socio.",
      },
      {
        type: "term",
        term: "Tabla, fila y columna",
        definition: "una tabla guarda un tipo de cosa (clientes, pedidos). Cada fila es una cosa concreta (un cliente) y cada columna es un dato de esa cosa (su email).",
      },
      {
        type: "compare",
        caption: "Una planilla compartida frente a una base de datos relacional",
        columns: ["Planilla", "Base de datos relacional"],
        rows: [
          { label: "Qué se puede escribir en una celda", values: ["Cualquier cosa", "Solo lo que permite el tipo de la columna"] },
          { label: "Varias personas a la vez", values: ["Se pisan los cambios", "Cada cambio se aplica entero o no se aplica"] },
          { label: "Datos repetidos", values: ["Copias que se desactualizan", "Cada dato vive en un lugar y se referencia"] },
          { label: "Preguntas sobre millones de filas", values: ["Lentas o imposibles", "Respuestas en milisegundos"] },
        ],
      },
      {
        type: "check",
        question: "La tienda guarda el email del cliente copiado en cada fila de pedidos. El cliente cambia su email. ¿Cuál es el problema?",
        options: [
          "Ninguno: basta con cambiarlo en el último pedido, que es el que la tienda usa para escribirle.",
          "Hay que cambiarlo en todas las filas, y si se escapa una, los datos se contradicen.",
          "El email no se puede cambiar una vez guardado.",
        ],
        answer: 1,
        explanation: "Cuando un dato está copiado en muchos lugares, cada cambio obliga a actualizar todas las copias. Una base relacional lo guarda una sola vez, en la tabla de clientes, y los pedidos solo anotan el número del cliente.",
      },
      { type: "h2", text: "SQL: describes lo que quieres" },
      {
        type: "term",
        term: "SQL",
        definition: "el idioma que se usa para hablar con una base de datos relacional: crear tablas, guardar datos y hacerle preguntas. Se pronuncia «ese-cu-ele» o «sicuel».",
      },
      {
        type: "p",
        text: "Con SQL no le explicas a la base **cómo** buscar, fila por fila. Le describes **qué** resultado quieres y ella decide la forma más rápida de conseguirlo. Mira esta consulta:",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Nombre y precio de los libros que cuestan menos de 30
SELECT nombre, precio
FROM productos
WHERE categoria = 'libros'
  AND precio < 30;`,
      },
      {
        type: "p",
        text: "Se lee casi como una frase: «selecciona nombre y precio, de la tabla productos, donde la categoría sea libros y el precio menor que 30». Las líneas que empiezan con `--` son comentarios: la base las ignora. El punto y coma marca el final de la consulta.",
      },
      {
        type: "try",
        prompt: "Sin saber más SQL, intenta adivinar qué devuelve esto: `SELECT email FROM clientes WHERE pais = 'CL';`",
        answer: "Devuelve una lista con el email de cada cliente cuyo país es `CL` (Chile). Una columna, tantas filas como clientes chilenos haya. Si no hay ninguno, devuelve cero filas, no un error.",
      },
      { type: "h2", text: "Muchos motores, un mismo idioma" },
      {
        type: "term",
        term: "Motor de base de datos",
        definition: "el programa concreto que implementa la base de datos, como PostgreSQL, MySQL, SQLite o SQL Server. Todos entienden SQL, con pequeñas diferencias.",
      },
      {
        type: "p",
        text: "PostgreSQL y MySQL corren como un servidor al que se conecta tu app. SQLite, en cambio, es un archivo dentro de la propia app: lo usan los celulares y muchos programas de escritorio. Lo que aprendas aquí sirve en todos. Cuando algo cambie entre motores, la lección te lo va a avisar. Los ejercicios de Forja se ejecutan en SQLite.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: creer que una tabla «recuerda» el orden en que guardaste las filas. No es así. Si no pides un orden explícito, la base puede devolverlas en cualquier orden, y ese orden puede cambiar de un día para otro.",
      },
      {
        type: "check",
        question: "Una app de delivery para celular necesita guardar el historial de pedidos del usuario dentro del teléfono, sin conexión. ¿Qué motor encaja mejor?",
        options: [
          "PostgreSQL, porque es el más completo y se puede instalar en cualquier dispositivo.",
          "SQLite, porque es un archivo que vive dentro de la app y no necesita un servidor.",
          "Ninguno: en un celular no se puede usar SQL.",
        ],
        answer: 1,
        explanation: "SQLite está pensado justamente para eso: una base de datos completa en un archivo local. PostgreSQL necesita un servidor aparte, que no tiene sentido dentro de un teléfono.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es una base de datos y cómo luce una consulta. En la próxima lección vas a escribir tus propias consultas: elegir columnas, combinar condiciones y ordenar el resultado.",
      },
    ],
    keyTakeaways: [
      "Una base de datos guarda datos de forma ordenada y segura y responde preguntas rápido, aunque la usen muchos a la vez.",
      "En una base relacional los datos viven en tablas con columnas tipadas, conectadas por números de identificación.",
      "Con SQL describes qué resultado quieres; el motor decide cómo conseguirlo.",
      "Las filas de una tabla no tienen un orden propio: si necesitas uno, hay que pedirlo.",
    ],
  },
  {
    slug: "sql-select-where-y-order-by",
    title: "Tu primera consulta: SELECT, WHERE y ORDER BY",
    summary: "Escribe consultas que eligen columnas, filtran filas con varias condiciones, ordenan el resultado y traen solo las primeras filas.",
    skillId: "sql",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "escribir una consulta que elige columnas, filtra filas con varias condiciones y ordena el resultado.",
    blocks: [
      {
        type: "p",
        text: "El equipo de marketing de la tienda te pide «los 10 libros más baratos entre 10 y 50 pesos que tengan SQL en el título». Tienes una tabla `productos` con miles de filas. En una planilla usarías filtros y un orden con el mouse. Con SQL lo escribes en una sola consulta que cualquiera puede repetir.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como pedir en una heladería: eliges los gustos (las columnas), pones condiciones («sin maní», el filtro), dices cómo lo quieres servido (el orden) y cuántas bolas (el límite). El heladero no necesita que le expliques cómo se arma el cucurucho.",
      },
      { type: "h2", text: "Las partes de una consulta" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT nombre,
       precio,
       precio * 1.21 AS precio_con_iva
FROM productos
WHERE categoria = 'libros'
  AND precio BETWEEN 10 AND 50
  AND nombre LIKE '%SQL%'
ORDER BY precio ASC, nombre
LIMIT 10;`,
      },
      {
        type: "list",
        items: [
          "`SELECT` dice qué columnas quieres. También puedes calcular valores, como el precio con IVA.",
          "`AS` le pone un nombre a una columna calculada: es un **alias**.",
          "`FROM` dice de qué tabla salen las filas.",
          "`WHERE` deja pasar solo las filas que cumplen la condición.",
          "`ORDER BY` ordena y `LIMIT` se queda con las primeras filas.",
        ],
      },
      {
        type: "term",
        term: "Consulta",
        definition: "una pregunta escrita en SQL. La base la lee y responde con un resultado que también tiene forma de tabla: columnas y filas.",
      },
      {
        type: "check",
        question: "Quieres los productos de la categoría `hogar` o `jardin` que cuesten más de 100. ¿Qué condición es correcta?",
        options: [
          "`WHERE categoria = 'hogar' OR categoria = 'jardin' AND precio > 100`",
          "`WHERE categoria IN ('hogar', 'jardin') AND precio > 100`",
          "`WHERE categoria = 'hogar' AND categoria = 'jardin' AND precio > 100`",
        ],
        answer: 1,
        explanation: "`IN` es la forma corta de varios `OR` sobre la misma columna. La primera opción falla porque `AND` se evalúa antes que `OR`: trae todo `hogar` sin mirar el precio. La tercera nunca se cumple: una fila no puede tener dos categorías a la vez.",
      },
      { type: "h2", text: "Filtrar con precisión" },
      {
        type: "p",
        text: "Dentro del `WHERE` combinas condiciones con `AND` (se cumplen todas) y `OR` (se cumple alguna). Si mezclas los dos, usa paréntesis: `AND` tiene prioridad y el resultado puede sorprenderte. Los textos van entre comillas simples, como `'libros'`; los números, sin comillas.",
      },
      {
        type: "compare",
        caption: "Operadores de filtro que vas a usar todos los días",
        columns: ["Operador", "Ejemplo y qué significa"],
        rows: [
          { label: "Comparar", values: ["`=`, `<>`, `<`, `>=`", "`precio <> 0`: distinto de cero"] },
          { label: "Rango", values: ["`BETWEEN 10 AND 50`", "De 10 a 50, incluidos los dos extremos"] },
          { label: "Lista", values: ["`IN ('AR', 'CL')`", "Igual a alguno de los valores"] },
          { label: "Patrón de texto", values: ["`LIKE 'Ana%'`", "`%` es cualquier texto; `_`, un solo carácter"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un alias definido en el `SELECT` no existe todavía en el `WHERE`. `WHERE precio_con_iva > 50` da error. La base filtra las filas **antes** de calcular las columnas del `SELECT`, aunque tú escribas el `SELECT` primero.",
      },
      {
        type: "diagram",
        caption: "El orden en que la base evalúa la consulta. Por eso el alias del SELECT sirve en ORDER BY, pero no en WHERE.",
        layout: "flow",
        nodes: [
          { label: "FROM", sub: "de qué tabla" },
          { label: "WHERE", sub: "qué filas pasan" },
          { label: "SELECT", sub: "calcula columnas y alias", highlight: true },
          { label: "ORDER BY", sub: "ordena (ya ve los alias)" },
          { label: "LIMIT", sub: "recorta" },
        ],
      },
      { type: "h2", text: "Ordenar y quedarse con las primeras" },
      {
        type: "p",
        text: "`ORDER BY` ordena de menor a mayor (`ASC`, el valor por defecto) o de mayor a menor (`DESC`). Puedes ordenar por varias columnas: `ORDER BY precio DESC, nombre` ordena por precio y, a igual precio, por nombre. Esa segunda columna desempata.",
      },
      {
        type: "p",
        text: "`LIMIT 10` devuelve como máximo diez filas. Solo tiene sentido con un `ORDER BY`: sin orden, «los primeros diez» son diez cualesquiera. Y si alguna vez ves `SELECT *`, significa «todas las columnas»: sirve para mirar datos en la consola, pero en el código de una app conviene nombrar las columnas que usas.",
      },
      {
        type: "try",
        prompt: "Escribe la consulta para mostrar `nombre` y `stock` de los 5 productos con menos stock de la categoría `celulares`, desempatando por nombre.",
        answer: "`SELECT nombre, stock FROM productos WHERE categoria = 'celulares' ORDER BY stock ASC, nombre LIMIT 5;` El `ASC` es opcional porque es el valor por defecto, pero escribirlo ayuda a leer.",
      },
      {
        type: "check",
        question: "Ejecutas `SELECT nombre FROM productos LIMIT 3;` dos veces y obtienes los mismos tres productos. ¿Qué puedes concluir?",
        options: [
          "Que esos son los tres productos más antiguos de la tabla, porque se insertaron primero.",
          "Nada seguro: sin `ORDER BY` el orden no está garantizado y puede cambiar.",
          "Que la tabla está ordenada alfabéticamente.",
        ],
        answer: 1,
        explanation: "Hoy la base devuelve esas filas por cómo están guardadas en disco, pero eso puede cambiar tras una actualización o un índice nuevo. Si el orden importa, siempre va un `ORDER BY`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus consultas ya filtran y ordenan. Pero hay un valor especial que rompe filtros que parecen perfectos: `NULL`, el dato que falta. En la próxima lección vas a ver por qué se comporta distinto y cómo tratarlo.",
      },
    ],
    keyTakeaways: [
      "Una consulta tiene partes con un rol fijo: SELECT elige columnas, FROM la tabla, WHERE filtra filas, ORDER BY ordena y LIMIT recorta.",
      "La base evalúa FROM y WHERE antes que SELECT: por eso un alias no existe todavía en el WHERE.",
      "Cuando mezcles AND y OR, usa paréntesis; para varios valores de una columna, usa IN.",
      "Sin ORDER BY no hay orden garantizado, y LIMIT sin orden devuelve filas cualesquiera.",
    ],
  },
  {
    slug: "sql-null-el-valor-desconocido",
    title: "NULL: el valor desconocido",
    summary: "Qué significa NULL, por qué una comparación con NULL no es ni verdadera ni falsa y cómo filtrar y mostrar datos que pueden faltar.",
    skillId: "sql",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "filtrar y mostrar datos que pueden faltar sin perder filas por culpa de `NULL`.",
    blocks: [
      {
        type: "p",
        text: "La tienda quiere ver los productos que **no están agotados**. Escribes `WHERE stock <> 0` y parece perfecto. Pero faltan productos: los que todavía no tienen inventario cargado. Su stock no es cero, simplemente nadie lo sabe aún. Y tu filtro los dejó afuera sin avisarte.",
      },
      {
        type: "term",
        term: "NULL",
        definition: "la marca que usa SQL para decir «este dato falta o no se conoce». No es cero, no es texto vacío: es la ausencia de un valor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario de inscripción donde alguien dejó «edad» en blanco. Si te preguntan «¿esta persona tiene más de 18?», la respuesta honesta no es sí ni no: es «no sé». SQL razona igual con `NULL`.",
      },
      { type: "h2", text: "Sí, no y «no sé»" },
      {
        type: "p",
        text: "Cualquier comparación con `NULL` da como resultado **desconocido**. `stock <> 0` con un stock `NULL` no es verdadero ni falso. El `WHERE` solo deja pasar las filas donde la condición es verdadera, así que las desconocidas quedan afuera, igual que las falsas.",
      },
      {
        type: "compare",
        caption: "Qué devuelve cada comparación cuando stock es NULL",
        columns: ["Condición", "Resultado", "¿La fila pasa el WHERE?"],
        rows: [
          { label: "Comparar", values: ["`stock <> 0`", "desconocido", "No"] },
          { label: "Igualar a NULL", values: ["`stock = NULL`", "desconocido", "No, nunca"] },
          { label: "Preguntar si falta", values: ["`stock IS NULL`", "verdadero", "Sí"] },
          { label: "Combinar", values: ["`stock <> 0 OR stock IS NULL`", "verdadero", "Sí"] },
        ],
      },
      {
        type: "p",
        text: "Para preguntar si un dato falta, SQL tiene un operador propio: `IS NULL`, y su opuesto `IS NOT NULL`. Escribir `= NULL` es el error más común: no da error, simplemente nunca devuelve filas.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Productos no agotados, incluidos los de stock desconocido
SELECT nombre, stock
FROM productos
WHERE stock <> 0 OR stock IS NULL;

-- Clientes sin teléfono cargado
SELECT nombre FROM clientes WHERE telefono IS NULL;`,
      },
      {
        type: "check",
        question: "La tabla `clientes` tiene 100 filas: 60 con `pais = 'AR'`, 30 con otro país y 10 con `pais` en `NULL`. ¿Cuántas filas devuelve `WHERE pais <> 'AR'`?",
        options: ["40", "30", "100"],
        answer: 1,
        explanation: "Las 10 filas con `NULL` dan «desconocido» en la comparación y el `WHERE` las descarta. Si también las quieres, agrega `OR pais IS NULL`.",
      },
      { type: "h2", text: "Mostrar algo en lugar del vacío" },
      {
        type: "p",
        text: "A veces no quieres filtrar, sino mostrar un valor por defecto. `COALESCE` recibe varios valores y devuelve el primero que no sea `NULL`. Funciona igual en todos los motores.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT nombre,
       COALESCE(telefono, 'sin teléfono') AS contacto,
       COALESCE(descuento, 0) AS descuento
FROM clientes;`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con `NOT IN` si la lista tiene un `NULL`: `pais NOT IN ('AR', NULL)` devuelve **cero filas**, porque comparar con ese `NULL` siempre da desconocido. Pasa también cuando la lista sale de otra consulta. Lo vas a resolver con `NOT EXISTS` más adelante.",
      },
      {
        type: "p",
        text: "Al ordenar, cada motor ubica los `NULL` en un lugar distinto: PostgreSQL los pone al final en orden ascendente, y SQLite y MySQL al principio. Si importa, PostgreSQL y SQLite aceptan `ORDER BY stock NULLS LAST` para decidirlo tú.",
      },
      {
        type: "try",
        prompt: "La tabla `pedidos` tiene una columna `cupon` que es `NULL` cuando no se usó cupón. Escribe una consulta que liste `id` y `cupon` de los pedidos que **no** usaron el cupón `'VERANO'`, incluidos los que no usaron ninguno.",
        answer: "`SELECT id, cupon FROM pedidos WHERE cupon <> 'VERANO' OR cupon IS NULL;` Sin el `OR cupon IS NULL`, los pedidos sin cupón desaparecerían del resultado.",
      },
      {
        type: "check",
        question: "Ves en el código `WHERE fecha_baja = NULL` y la consulta nunca devuelve nada, aunque hay usuarios sin fecha de baja. ¿Cómo se arregla?",
        options: [
          "Cambiándolo por `WHERE fecha_baja = ''`.",
          "Cambiándolo por `WHERE fecha_baja IS NULL`.",
          "Cambiándolo por `WHERE fecha_baja = 0`.",
        ],
        answer: 1,
        explanation: "`= NULL` siempre da desconocido. Para preguntar por la ausencia de un valor existe `IS NULL`. Comparar con texto vacío o con cero busca otro valor, no la ausencia.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes consultar con cuidado tablas que otros crearon. Ahora te toca crear las tuyas: elegir tipos, claves y reglas para que la base rechace los datos inválidos antes de que entren.",
      },
    ],
    keyTakeaways: [
      "NULL significa que el dato falta o no se conoce; no es cero ni texto vacío.",
      "Comparar con NULL da «desconocido», y el WHERE descarta esas filas igual que las falsas.",
      "Para preguntar por la ausencia usa IS NULL o IS NOT NULL, nunca = NULL.",
      "COALESCE muestra un valor por defecto, y NOT IN con un NULL en la lista no devuelve nada.",
    ],
    practice: ["sql-catalogo-filtrado-y-orden"],
  },

  // ───────────────────────────── Diseñar tablas ─────────────────────────────
  {
    slug: "sql-crear-tablas-tipos-y-claves",
    title: "Crear tablas: tipos, claves y restricciones",
    summary: "Crea una tabla con CREATE TABLE, elige tipos para dinero y fechas, define la clave primaria y agrega reglas que rechazan datos inválidos.",
    skillId: "sql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas",
    objective: "crear una tabla con tipos adecuados (incluidos dinero y fechas), clave primaria y restricciones `NOT NULL`, `UNIQUE`, `CHECK` y `DEFAULT`.",
    blocks: [
      {
        type: "p",
        text: "La tienda va a tener su tabla de clientes. Un programador apurado la crea con todas las columnas como texto y sin reglas. Al mes hay dos clientes con el mismo email, uno sin nombre y un pedido con precio negativo. Nadie lo hizo a propósito: la tabla simplemente lo permitió.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario en papel frente a uno web bien hecho. En papel, alguien escribe «quince» en el casillero de edad o deja el DNI vacío. El formulario web no te deja enviar hasta que el DNI tenga números y el email tenga una arroba. Las restricciones convierten tu tabla en ese formulario exigente.",
      },
      { type: "h2", text: "La tabla y su clave primaria" },
      {
        type: "term",
        term: "Clave primaria",
        definition: "la columna (o columnas) que identifica cada fila sin repetirse nunca, como el número de documento de una persona. Casi siempre es un `id` numérico que la base genera sola.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE clientes (
  id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email     TEXT NOT NULL UNIQUE,
  nombre    TEXT NOT NULL,
  pais      CHAR(2) NOT NULL DEFAULT 'AR',
  saldo     NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (saldo >= 0),
  creado_en TIMESTAMPTZ NOT NULL DEFAULT now()
);`,
        caption: "Sintaxis de PostgreSQL. En SQLite, el id sería INTEGER PRIMARY KEY.",
      },
      {
        type: "p",
        text: "`CREATE TABLE` define el nombre de la tabla y sus columnas, cada una con su tipo. La columna `id` pide que la base genere el número sola: 1, 2, 3… En SQLite se logra con `id INTEGER PRIMARY KEY`. `CHAR(2)` guarda un texto de exactamente dos letras, como el código de país `AR`. Con ese número, otras tablas podrán referirse a un cliente sin copiar sus datos.",
      },
      {
        type: "check",
        question: "¿Por qué casi todas las tablas usan un `id` generado como clave primaria en lugar de, por ejemplo, el email?",
        options: [
          "Porque el email no se puede guardar en una clave primaria por tener caracteres como @.",
          "Porque el email puede cambiar, y una clave primaria debería ser estable para siempre.",
          "Porque los números ocupan más espacio y eso hace la tabla más segura.",
        ],
        answer: 1,
        explanation: "Otras tablas apuntan a la clave primaria. Si el cliente cambia su email y ese era la clave, habría que actualizar cada referencia. Un `id` generado nunca necesita cambiar. El email sigue siendo único, pero con `UNIQUE`.",
      },
      { type: "h2", text: "Reglas que la base hace cumplir" },
      {
        type: "term",
        term: "Restricción",
        definition: "una regla escrita en la tabla que la base verifica en cada escritura. Si un dato no la cumple, la base rechaza el cambio con un error.",
      },
      {
        type: "list",
        items: [
          "`NOT NULL`: la columna siempre tiene valor. Debería ser lo normal; deja sin ella solo lo realmente opcional.",
          "`UNIQUE`: no se repite el valor entre filas, como el email.",
          "`CHECK (...)`: una condición que cada fila debe cumplir, como `saldo >= 0`.",
          "`DEFAULT`: el valor que se usa si al insertar no indicas uno.",
        ],
      },
      {
        type: "p",
        text: "Tu app también debería validar los datos, porque así puede mostrar mensajes amables. Pero solo la base protege los datos frente a todo lo demás: un script manual, otro servicio, un error en el código o dos pedidos que llegan al mismo tiempo.",
      },
      {
        type: "try",
        prompt: "Escribe una tabla `productos` con `id`, `nombre` obligatorio, `sku` obligatorio y único, `precio` que no pueda ser negativo y `stock` que empiece en 0 si no se indica.",
        answer: "Por ejemplo: `CREATE TABLE productos (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, nombre TEXT NOT NULL, sku TEXT NOT NULL UNIQUE, precio NUMERIC(10, 2) NOT NULL CHECK (precio >= 0), stock INTEGER NOT NULL DEFAULT 0);` En SQLite, el id sería `INTEGER PRIMARY KEY`.",
      },
      { type: "h2", text: "Tipos que evitan bugs" },
      {
        type: "p",
        text: "Elegir bien el tipo evita errores que aparecen meses después. Dos casos merecen atención especial desde el primer día: el dinero y las fechas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca guardes dinero en `FLOAT` ni `REAL`. Esos tipos guardan aproximaciones y `0.1 + 0.2` no da exactamente `0.3`. Usa `NUMERIC(12, 2)`, que guarda decimales exactos, o un entero en centavos. Si vendes en varias monedas, guarda también la moneda.",
      },
      {
        type: "p",
        text: "Para fechas con hora, guarda el instante en UTC con un tipo que entienda zonas horarias, como `TIMESTAMPTZ` en PostgreSQL, y conviértelo a la hora local recién al mostrarlo. SQLite no tiene tipo de fecha: se usa texto con formato `2026-03-15 14:30:00`, que se ordena bien.",
      },
      {
        type: "check",
        question: "Una app de pagos guarda los montos en una columna `REAL`. Un cliente reclama que su saldo muestra `99.99999999` en lugar de `100.00`. ¿Cuál es el arreglo correcto?",
        options: [
          "Redondear siempre al mostrar el saldo en pantalla.",
          "Cambiar la columna a `NUMERIC(12, 2)` o a enteros en centavos.",
          "Cambiar la columna a `TEXT` para guardar el número tal cual.",
        ],
        answer: 1,
        explanation: "Redondear al mostrar esconde el síntoma, pero los cálculos siguen acumulando error. `NUMERIC` o los centavos guardan el valor exacto. Como texto, la base ya no podría sumar ni validar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes una tabla sólida. Pero una tienda no es una sola tabla: los pedidos pertenecen a clientes y contienen productos. En la próxima lección vas a conectar tablas con claves foráneas.",
      },
    ],
    keyTakeaways: [
      "La clave primaria identifica cada fila para siempre; lo habitual es un id que genera la base.",
      "NOT NULL, UNIQUE, CHECK y DEFAULT son reglas que la base hace cumplir en cada escritura.",
      "Valida en la app para dar buenos mensajes y en la base para proteger los datos de verdad.",
      "El dinero va en NUMERIC o en centavos, nunca en FLOAT; las fechas, como instantes en UTC.",
    ],
  },
  {
    slug: "sql-relaciones-y-claves-foraneas",
    title: "Relaciones entre tablas y claves foráneas",
    summary: "Conecta tablas con claves foráneas, modela relaciones uno a muchos y muchos a muchos, y decide qué pasa con los hijos al borrar.",
    skillId: "sql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas",
    objective: "modelar relaciones uno a muchos y muchos a muchos con claves foráneas y elegir qué pasa al borrar.",
    blocks: [
      {
        type: "p",
        text: "Cada pedido de la tienda pertenece a un cliente. Podrías copiar el nombre y el email del cliente en cada pedido, pero ya viste el problema de las copias. La alternativa es que el pedido guarde solo el `id` del cliente. ¿Y qué impide que alguien guarde un pedido para el cliente 999, que no existe?",
      },
      {
        type: "term",
        term: "Clave foránea",
        definition: "una columna que guarda la clave primaria de otra tabla, como `pedidos.cliente_id`. La base verifica que ese valor exista en la otra tabla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el talón de un ticket de guardarropa. No llevas el abrigo encima: llevas un número que apunta a él. La clave foránea es ese número, y la base hace de encargado estricto: no te entrega un ticket para un perchero que no existe.",
      },
      { type: "h2", text: "Uno a muchos" },
      {
        type: "p",
        text: "Un cliente tiene muchos pedidos, y cada pedido es de un solo cliente. Esto se llama relación **uno a muchos**, y es la más común. La regla para modelarla es simple: la clave foránea va del lado de los «muchos», es decir, en `pedidos`.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE pedidos (
  id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cliente_id BIGINT NOT NULL REFERENCES clientes (id),
  total      NUMERIC(12, 2) NOT NULL CHECK (total >= 0),
  estado     TEXT NOT NULL DEFAULT 'pendiente'
             CHECK (estado IN ('pendiente', 'pagado', 'enviado', 'cancelado'))
);`,
      },
      {
        type: "p",
        text: "`REFERENCES clientes (id)` convierte a `cliente_id` en clave foránea. Si intentas insertar un pedido con un `cliente_id` que no existe, la base lo rechaza. El `CHECK` sobre `estado` limita los valores posibles: nadie podrá escribir «pagdo» por error.",
      },
      {
        type: "check",
        question: "En una app de cursos, un profesor dicta muchos cursos y cada curso tiene un solo profesor. ¿Dónde va la clave foránea?",
        options: [
          "En `profesores`, una columna `curso_id`.",
          "En `cursos`, una columna `profesor_id`.",
          "En las dos tablas, para que la relación funcione en ambos sentidos.",
        ],
        answer: 1,
        explanation: "La clave foránea va del lado de los muchos: cada curso anota su profesor. Si fuera al revés, un profesor solo podría tener un `curso_id`. Ponerla en las dos crea copias que pueden contradecirse.",
      },
      { type: "h2", text: "Muchos a muchos: la tabla intermedia" },
      {
        type: "p",
        text: "Un pedido tiene muchos productos y un producto aparece en muchos pedidos. Ninguna de las dos tablas puede guardar una sola clave foránea de la otra. La solución es una tercera tabla que guarda los pares, una fila por cada producto de cada pedido.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE lineas_pedido (
  pedido_id       BIGINT NOT NULL REFERENCES pedidos (id) ON DELETE CASCADE,
  producto_id     BIGINT NOT NULL REFERENCES productos (id),
  cantidad        INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario NUMERIC(12, 2) NOT NULL,
  PRIMARY KEY (pedido_id, producto_id)
);`,
      },
      {
        type: "diagram",
        caption: "La tabla intermedia une pedidos y productos. Su clave primaria es el par (pedido, producto): un producto no se repite dentro del mismo pedido.",
        layout: "flow",
        nodes: [
          { label: "pedidos", sub: "id, cliente_id, total" },
          { label: "lineas_pedido", sub: "pedido_id + producto_id", highlight: true },
          { label: "productos", sub: "id, nombre, precio" },
        ],
      },
      {
        type: "term",
        term: "Clave compuesta",
        definition: "una clave primaria formada por varias columnas juntas. Ninguna se repite como par, aunque cada una por separado sí se repita.",
      },
      {
        type: "p",
        text: "También existen las relaciones **uno a uno**, como un usuario y su perfil fiscal. Se modelan con una clave foránea que además es `UNIQUE`, y suelen servir para separar datos opcionales o sensibles en otra tabla.",
      },
      { type: "h2", text: "Qué pasa al borrar" },
      {
        type: "compare",
        caption: "Opciones de ON DELETE cuando se borra la fila a la que apuntan otras",
        columns: ["Qué hace", "Cuándo usarla"],
        rows: [
          { label: "Por defecto o RESTRICT", values: ["Impide el borrado si hay hijos", "Clientes con pedidos: no se borran por accidente"] },
          { label: "CASCADE", values: ["Borra también los hijos", "Líneas de un pedido, que no tienen sentido solas"] },
          { label: "SET NULL", values: ["Deja la referencia vacía", "Un ticket cuyo agente asignado se fue de la empresa"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "En SQLite las claves foráneas vienen **desactivadas** por compatibilidad. Si no ejecutas `PRAGMA foreign_keys = ON;` en cada conexión, la base acepta `REFERENCES` pero no lo verifica, y puedes llenarte de pedidos huérfanos sin enterarte.",
      },
      {
        type: "check",
        question: "Usas `ON DELETE CASCADE` de `pedidos` hacia `clientes`. Un empleado borra por error a un cliente con 5 años de historial. ¿Qué pasa?",
        options: [
          "La base rechaza el borrado porque el cliente tiene pedidos asociados a su `id`.",
          "Se borran el cliente y todos sus pedidos, y se pierde el historial de ventas.",
          "Los pedidos quedan con `cliente_id` en `NULL`.",
        ],
        answer: 1,
        explanation: "`CASCADE` arrastra a los hijos. Es cómodo para datos que pertenecen claramente al padre, como las líneas de un pedido, pero peligroso para historial valioso. Ahí conviene el comportamiento por defecto, que impide el borrado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conectas tablas. La siguiente pregunta es de diseño: ¿cómo sabes qué datos van en qué tabla? La normalización te da un método para detectar repeticiones antes de que se conviertan en datos contradictorios.",
      },
    ],
    keyTakeaways: [
      "Una clave foránea guarda el id de otra tabla y la base verifica que exista.",
      "En una relación uno a muchos, la clave foránea va del lado de los muchos.",
      "Las relaciones muchos a muchos necesitan una tabla intermedia, normalmente con clave compuesta.",
      "ON DELETE decide qué pasa con los hijos: impedir, borrar en cascada o dejar la referencia vacía.",
    ],
  },
  {
    slug: "sql-normalizacion-un-hecho-un-lugar",
    title: "Normalización: un hecho, un lugar",
    summary: "Detecta datos repetidos en un diseño, entiende las tres primeras formas normales y decide cuándo copiar un dato a propósito.",
    skillId: "sql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas",
    objective: "detectar datos repetidos en un diseño, llevarlo a tercera forma normal y decidir cuándo copiar a propósito.",
    blocks: [
      {
        type: "p",
        text: "Te pasan este diseño: una sola tabla `ventas` con `cliente_email`, `cliente_ciudad`, `codigo_postal`, `productos` (escritos como «teclado, mouse») y `total`. Parece práctico: todo en un lugar. Pero un cliente se muda, otro quiere saber cuántos mouse se vendieron, y la tabla empieza a contradecirse.",
      },
      {
        type: "term",
        term: "Normalización",
        definition: "un método para repartir los datos en tablas de forma que cada hecho del mundo real se guarde una sola vez. Evita que las copias se contradigan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la agenda de contactos del celular. El número de tu mamá está guardado una vez, y cada chat o llamada apunta a ese contacto. Si cambia de número, lo editas en un solo lugar y todo se actualiza. Imagina tener que cambiarlo en cada mensaje viejo: eso es una tabla sin normalizar.",
      },
      { type: "h2", text: "Los tres problemas de repetir datos" },
      {
        type: "list",
        items: [
          "**Al actualizar:** el email de un cliente está en 40 filas; cambias 39 y ahora hay dos versiones.",
          "**Al insertar:** no puedes registrar un producto nuevo hasta que alguien lo compre, porque solo existe dentro de las ventas.",
          "**Al borrar:** borras la única venta de un cliente y con ella desaparece todo lo que sabías de él.",
        ],
      },
      {
        type: "term",
        term: "Anomalía",
        definition: "un error de datos que aparece por culpa del diseño, no del código: copias desactualizadas o información imposible de guardar o que se pierde al borrar.",
      },
      {
        type: "check",
        question: "La tabla `cursos` guarda en cada fila el nombre y el teléfono del profesor. El profesor cambia de teléfono. ¿Qué anomalía puede aparecer?",
        options: [
          "De inserción: no se puede crear el curso.",
          "De actualización: algunas filas quedan con el teléfono viejo y otras con el nuevo.",
          "Ninguna, porque el teléfono no es clave primaria y se puede cambiar libremente en cada fila.",
        ],
        answer: 1,
        explanation: "El mismo hecho (el teléfono del profesor) está copiado en varias filas. Si una actualización se saltea alguna, los datos se contradicen. La solución es una tabla `profesores` y una clave foránea en `cursos`.",
      },
      { type: "h2", text: "Las tres primeras formas normales" },
      {
        type: "p",
        text: "Las formas normales son una lista de chequeo. Cada una pide lo de la anterior más una regla nueva. En la práctica, llegar a la tercera es el objetivo por defecto para los datos de una app.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Primera (1FN):** cada celda tiene un solo valor. Nada de `productos = 'teclado, mouse'`: si hay varios, van en otra tabla con una fila cada uno.",
          "**Segunda (2FN):** en tablas con clave compuesta, cada columna depende de la clave completa. El nombre del producto depende solo de `producto_id`, así que no va en `lineas_pedido`.",
          "**Tercera (3FN):** ninguna columna depende de otra que no sea la clave. La ciudad depende del código postal, no del cliente: va en otra tabla.",
        ],
      },
      {
        type: "diagram",
        caption: "La tabla «todo en uno» se reparte en tablas que guardan cada hecho una vez y se conectan por claves.",
        layout: "nested",
        root: {
          label: "ventas (todo en uno)",
          sub: "email, ciudad, productos, total",
          children: [
            { label: "clientes", sub: "email, codigo_postal", highlight: true },
            { label: "pedidos", sub: "cliente_id, total", highlight: true },
            { label: "lineas_pedido", sub: "pedido_id, producto_id", highlight: true },
            { label: "productos", sub: "nombre, precio", highlight: true },
          ],
        },
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Cada hecho en su tabla: la ciudad depende del código postal
CREATE TABLE codigos_postales (
  codigo TEXT PRIMARY KEY,
  ciudad TEXT NOT NULL
);

CREATE TABLE clientes (
  id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  codigo_postal TEXT NOT NULL REFERENCES codigos_postales (codigo)
);`,
        caption: "Si una ciudad cambia de nombre, se corrige en una sola fila de codigos_postales.",
      },
      {
        type: "try",
        prompt: "Una tabla `alumnos` tiene `id`, `nombre`, `carrera_id` y `carrera_nombre`. ¿Qué forma normal no cumple y cómo la arreglas?",
        answer: "No cumple la tercera: `carrera_nombre` depende de `carrera_id`, no del alumno. Se crea una tabla `carreras (id, nombre)` y en `alumnos` queda solo `carrera_id` como clave foránea. Así, renombrar una carrera es cambiar una sola fila.",
      },
      { type: "h2", text: "Cuándo copiar a propósito" },
      {
        type: "p",
        text: "Normalizar no es una religión. Guardar `precio_unitario` en cada línea de pedido parece una copia del precio del producto, pero no lo es: es un **hecho histórico**. El producto puede subir mañana, y el pedido tiene que recordar lo que se cobró ese día.",
      },
      {
        type: "p",
        text: "Otras veces se copia por rendimiento, por ejemplo un contador de comentarios en cada publicación para no contarlos en cada visita. Eso se llama **desnormalizar**. La regla: primero diseña normalizado, mide, y copia solo con un motivo concreto y un mecanismo que mantenga la copia al día.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: guardar listas como texto separado por comas, como `etiquetas = 'oferta,nuevo'`, para ahorrarte una tabla. Pierdes la validación, los índices y la posibilidad de preguntar «¿qué productos tienen la etiqueta oferta?» de forma simple y rápida.",
      },
      {
        type: "check",
        question: "¿Cuál de estas columnas en `lineas_pedido` es una copia **justificada**?",
        options: [
          "`nombre_producto`, para no tener que buscarlo en `productos`.",
          "`precio_unitario`, porque registra cuánto se cobró en ese momento.",
          "`email_cliente`, para mandar la factura más rápido.",
        ],
        answer: 1,
        explanation: "El precio cobrado es un hecho propio del pedido y no debe cambiar si cambia el catálogo. El nombre del producto y el email del cliente sí son copias de datos que viven en otra tabla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con los datos repartidos en varias tablas, casi cualquier pregunta interesante necesita combinarlas. En la próxima lección vas a escribir tu primer `JOIN` para volver a juntar lo que la normalización separó.",
      },
    ],
    keyTakeaways: [
      "Normalizar es guardar cada hecho una sola vez para que las copias no se contradigan.",
      "Repetir datos causa anomalías al actualizar, al insertar y al borrar.",
      "Tercera forma normal: un valor por celda y cada columna depende solo de la clave de su tabla.",
      "Copia a propósito solo los hechos históricos o lo que midas que hace falta, con un plan para mantenerlo.",
    ],
  },

  // ───────────────────────────── Combinar y resumir ─────────────────────────────
  {
    slug: "sql-inner-join-combinar-tablas",
    title: "INNER JOIN: combinar tablas",
    summary: "Une dos o tres tablas por sus claves con JOIN ... ON, usa alias cortos y entiende qué filas aparecen en el resultado y cuáles no.",
    skillId: "sql",
    level: "principiante",
    minutes: 8,
    module: "Combinar y resumir",
    objective: "unir dos o tres tablas por sus claves y leer el resultado fila por fila.",
    blocks: [
      {
        type: "p",
        text: "Atención al cliente necesita una lista de los pedidos de hoy con el **nombre** del cliente. Pero `pedidos` solo guarda `cliente_id`, un número. El nombre está en `clientes`. Necesitas una consulta que, para cada pedido, vaya a buscar su cliente y junte los datos en una sola fila.",
      },
      {
        type: "term",
        term: "JOIN",
        definition: "la operación que combina filas de dos tablas en una sola fila del resultado, según una condición que dice qué fila va con cuál.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en armar parejas para un baile de curso con dos listas: alumnos y números de pareja. Para cada alumno buscas en la otra lista quién tiene su mismo número. Un `INNER JOIN` arma solo las parejas completas: quien no encuentra pareja no baila, es decir, no aparece en el resultado.",
      },
      { type: "h2", text: "Tu primer JOIN" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT p.id AS pedido,
       c.nombre AS cliente,
       p.total
FROM pedidos AS p
JOIN clientes AS c ON c.id = p.cliente_id
WHERE p.estado = 'pagado'
ORDER BY p.id;`,
      },
      {
        type: "p",
        text: "`FROM pedidos AS p` le da a la tabla un apodo corto, `p`. Después, `JOIN clientes AS c` trae la segunda tabla y `ON c.id = p.cliente_id` dice la regla de emparejamiento: el `id` del cliente tiene que ser igual al `cliente_id` del pedido.",
      },
      {
        type: "p",
        text: "Con los apodos escribes `p.total` o `c.nombre` para dejar claro de qué tabla sale cada columna. Es obligatorio cuando las dos tablas tienen una columna con el mismo nombre, como `id`. Escribir solo `JOIN` es lo mismo que `INNER JOIN`.",
      },
      {
        type: "term",
        term: "Alias de tabla",
        definition: "un apodo corto para una tabla dentro de una consulta, como `p` para `pedidos`. Solo existe en esa consulta.",
      },
      {
        type: "diagram",
        caption: "Para cada pedido, la base busca el cliente con ese id y arma una fila con datos de los dos.",
        layout: "flow",
        nodes: [
          { label: "pedidos", sub: "id 7, cliente_id 3" },
          { label: "ON c.id = p.cliente_id", sub: "busca la pareja", highlight: true },
          { label: "clientes", sub: "id 3, Ana" },
          { label: "resultado", sub: "pedido 7, Ana, 120" },
        ],
      },
      {
        type: "check",
        question: "Hay 3 clientes. Ana tiene 2 pedidos, Beto tiene 1 y Caro ninguno. ¿Cuántas filas devuelve `pedidos JOIN clientes ON c.id = p.cliente_id`?",
        options: ["3, una por cliente", "3, una por pedido", "4, contando a Caro con datos vacíos"],
        answer: 1,
        explanation: "El resultado tiene una fila por cada pareja encontrada: dos de Ana y una de Beto. Caro no tiene pedidos, así que no tiene pareja y no aparece. Ana aparece dos veces, una por pedido.",
      },
      { type: "h2", text: "Tres tablas en una consulta" },
      {
        type: "p",
        text: "Puedes encadenar varios `JOIN`. Para ver qué productos lleva cada pedido, pasas de `pedidos` a `lineas_pedido` y de ahí a `productos`. Cada `JOIN` tiene su propio `ON`.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT p.id AS pedido,
       pr.nombre AS producto,
       l.cantidad,
       l.cantidad * l.precio_unitario AS subtotal
FROM pedidos AS p
JOIN lineas_pedido AS l ON l.pedido_id = p.id
JOIN productos AS pr ON pr.id = l.producto_id
WHERE p.id = 42;`,
      },
      {
        type: "try",
        prompt: "Escribe una consulta que muestre el `nombre` del cliente y el `nombre` de cada producto que compró en el pedido 42. Pista: necesitas cuatro tablas.",
        answer: "`SELECT c.nombre AS cliente, pr.nombre AS producto FROM pedidos p JOIN clientes c ON c.id = p.cliente_id JOIN lineas_pedido l ON l.pedido_id = p.id JOIN productos pr ON pr.id = l.producto_id WHERE p.id = 42;` La columna `nombre` existe en dos tablas, por eso los alias son imprescindibles.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Vas a ver código viejo con comas: `FROM pedidos, clientes WHERE ...`. Funciona, pero si olvidas la condición obtienes todas las combinaciones posibles: 1.000 pedidos por 1.000 clientes son un millón de filas. Usa siempre `JOIN ... ON`: la condición queda pegada a la tabla.",
      },
      {
        type: "check",
        question: "Escribes `JOIN clientes c ON c.id = p.id` en lugar de `ON c.id = p.cliente_id`. ¿Qué pasa?",
        options: [
          "La base detecta que comparaste dos columnas equivocadas y no ejecuta la consulta.",
          "La consulta corre, pero junta cada pedido con el cliente que tiene su mismo número de id: datos falsos.",
          "Devuelve cero filas siempre, porque un id de pedido nunca coincide con el id de un cliente.",
        ],
        answer: 1,
        explanation: "Para la base es una condición válida: compara dos números. El pedido 7 queda unido al cliente 7, que no tiene nada que ver. Es un error silencioso: revisa siempre que el `ON` una la clave foránea con la clave primaria correcta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El `INNER JOIN` deja afuera a quien no tiene pareja, como Caro. Pero muchas preguntas son justamente sobre ellos: ¿qué clientes no compraron nunca? En la próxima lección vas a conocer el `LEFT JOIN`.",
      },
    ],
    keyTakeaways: [
      "Un JOIN combina filas de dos tablas según la condición del ON, normalmente clave foránea igual a clave primaria.",
      "INNER JOIN devuelve solo las parejas encontradas: quien no tiene pareja no aparece.",
      "Una fila del lado «uno» se repite por cada pareja del lado «muchos».",
      "Usa alias cortos y la sintaxis JOIN ... ON; revisa que el ON una las columnas correctas.",
    ],
  },
  {
    slug: "sql-left-join-y-filas-sin-pareja",
    title: "LEFT JOIN y las filas sin pareja",
    summary: "Conserva las filas sin coincidencia con LEFT JOIN, ubica los filtros en el ON o en el WHERE según el caso y conoce los demás tipos de join.",
    skillId: "sql",
    level: "principiante",
    minutes: 9,
    module: "Combinar y resumir",
    objective: "conservar las filas sin coincidencia con `LEFT JOIN`, ubicar bien los filtros y reconocer los demás tipos de join.",
    blocks: [
      {
        type: "p",
        text: "Marketing quiere un listado de **todos** los clientes con cuántos pedidos pagados tiene cada uno, incluidos los que tienen cero. Con el `INNER JOIN` de la lección anterior, los clientes sin pedidos desaparecen del resultado, y son justamente a los que marketing quiere escribirles.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Vuelve al baile del curso. Con `LEFT JOIN`, todos los alumnos de la primera lista salen a la pista, tengan pareja o no. Quien no encontró pareja baila con una silla vacía: en el resultado, las columnas de la otra tabla aparecen en `NULL`.",
      },
      {
        type: "term",
        term: "LEFT JOIN",
        definition: "un join que conserva todas las filas de la tabla de la izquierda (la del `FROM`). Si una no tiene pareja, las columnas de la derecha vienen en `NULL`.",
      },
      { type: "h2", text: "Conservar a todos" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT c.nombre,
       COUNT(p.id) AS pedidos_pagados
FROM clientes AS c
LEFT JOIN pedidos AS p
       ON p.cliente_id = c.id
      AND p.estado = 'pagado'
GROUP BY c.id, c.nombre
ORDER BY pedidos_pagados DESC;`,
      },
      {
        type: "p",
        text: "`COUNT` y `GROUP BY` cuentan pedidos por cliente: los vas a ver a fondo en la próxima lección. Lo importante ahora son dos detalles. Primero, `COUNT(p.id)` cuenta solo los pedidos reales: para Caro, `p.id` es `NULL` y el conteo da 0.",
      },
      {
        type: "p",
        text: "Segundo, el filtro `p.estado = 'pagado'` está en el `ON`, no en el `WHERE`. En el `ON` significa «empareja solo con pedidos pagados». Los clientes sin pedidos pagados igual aparecen, con su silla vacía.",
      },
      {
        type: "check",
        question: "Mueves `p.estado = 'pagado'` del `ON` al `WHERE`. ¿Qué pasa con Caro, que no tiene pedidos?",
        options: [
          "Sigue apareciendo con 0 pedidos, porque el `LEFT JOIN` conserva a todos los clientes igual.",
          "Desaparece: su `p.estado` es `NULL`, la condición da desconocido y el `WHERE` la descarta.",
          "Aparece con todos los pedidos de la tabla.",
        ],
        answer: 1,
        explanation: "El `WHERE` se aplica después del join. Para Caro, las columnas de `pedidos` están en `NULL`, y `NULL = 'pagado'` no es verdadero. Tu `LEFT JOIN` termina comportándose como un `INNER JOIN`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Este es uno de los errores más comunes en revisiones de código: un filtro en el `WHERE` sobre la tabla de la derecha de un `LEFT JOIN` anula el `LEFT`. Si el filtro es sobre la tabla de la derecha, casi siempre va en el `ON`.",
      },
      { type: "h2", text: "Encontrar a los que no tienen pareja" },
      {
        type: "p",
        text: "Hay un caso donde filtrar la derecha en el `WHERE` es justo lo que quieres: buscar las filas **sin** pareja. Si después del `LEFT JOIN` pides que la clave de la derecha sea `NULL`, te quedas solo con las sillas vacías.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Clientes que nunca hicieron un pedido
SELECT c.nombre
FROM clientes AS c
LEFT JOIN pedidos AS p ON p.cliente_id = c.id
WHERE p.id IS NULL;`,
      },
      {
        type: "try",
        prompt: "Escribe una consulta que liste los productos que nunca aparecieron en ninguna línea de pedido. Tablas: `productos (id, nombre)` y `lineas_pedido (pedido_id, producto_id)`.",
        answer: "`SELECT pr.nombre FROM productos pr LEFT JOIN lineas_pedido l ON l.producto_id = pr.id WHERE l.pedido_id IS NULL;` Se filtra por una columna de la derecha que nunca es `NULL` en filas reales, como parte de su clave.",
      },
      { type: "h2", text: "Los otros tipos de join" },
      {
        type: "compare",
        caption: "Qué conserva cada tipo de join",
        columns: ["Cómo se escribe", "Qué devuelve"],
        rows: [
          { label: "INNER JOIN", values: ["`JOIN`", "Solo las parejas encontradas"] },
          { label: "LEFT JOIN", values: ["`LEFT JOIN`", "Toda la izquierda, con NULL donde falta pareja"] },
          { label: "RIGHT JOIN", values: ["`RIGHT JOIN`", "Toda la derecha; se suele reescribir como LEFT"] },
          { label: "FULL OUTER JOIN", values: ["`FULL JOIN`", "Todo de ambos lados; MySQL no lo tiene"] },
          { label: "CROSS JOIN", values: ["`CROSS JOIN`", "Cada fila con cada fila: todas las combinaciones"] },
        ],
      },
      {
        type: "p",
        text: "El `FULL JOIN` sirve para conciliar dos fuentes, como ventas del sistema y pagos del banco. El `CROSS JOIN` genera combinaciones a propósito, por ejemplo todas las tallas por todos los colores. Y una tabla puede unirse consigo misma con dos alias: es un **self join**, útil para ver cada empleado junto a su jefe.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Cada empleado con el nombre de su jefe (la directora no tiene)
SELECT e.nombre AS empleado, j.nombre AS jefe
FROM empleados AS e
LEFT JOIN empleados AS j ON j.id = e.jefe_id;`,
      },
      {
        type: "check",
        question: "Quieres ver cada empleado con su jefe, sin perder a la directora general, que no tiene jefe (`jefe_id` en `NULL`). ¿Qué join usas?",
        options: [
          "`JOIN empleados j ON j.id = e.jefe_id`",
          "`LEFT JOIN empleados j ON j.id = e.jefe_id`",
          "`CROSS JOIN empleados j`",
        ],
        answer: 1,
        explanation: "Con `INNER JOIN` la directora desaparece, porque su `jefe_id` no empareja con nadie. `LEFT JOIN` la conserva con `jefe` en `NULL`. `CROSS JOIN` combinaría a cada empleado con todos los demás.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En esta lección contaste pedidos por cliente casi sin darte cuenta. En la próxima vas a ver a fondo cómo resumir datos: contar, sumar y promediar por grupos con `GROUP BY`.",
      },
    ],
    keyTakeaways: [
      "LEFT JOIN conserva toda la tabla de la izquierda y rellena con NULL lo que no tiene pareja.",
      "Un filtro sobre la tabla de la derecha va en el ON; en el WHERE convierte el LEFT JOIN en INNER.",
      "LEFT JOIN con WHERE derecha.clave IS NULL encuentra las filas sin pareja.",
      "FULL JOIN concilia dos fuentes, CROSS JOIN genera combinaciones y el self join une una tabla consigo misma.",
    ],
  },
];

export default lessons;
