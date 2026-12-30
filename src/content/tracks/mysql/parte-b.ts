import type { Lesson } from "../../types";

/** MySQL (formato guiado): lecciones 9–16. Plan: docs/curriculum/mysql.md */
const lessons: Lesson[] = [
  {
    slug: "mysql-ctes-y-lateral",
    title: "Consultas por pasos: CTEs, recursión y LATERAL",
    summary: "Divide una consulta en pasos con WITH, genera los días de un mes con una CTE recursiva y trae los últimos N pedidos por cliente con LATERAL.",
    skillId: "mysql",
    level: "intermedio",
    minutes: 8,
    module: "Consultar y modificar",
    objective: "dividir una consulta en pasos con `WITH`, generar series con una CTE recursiva y pedir «los N últimos por grupo» con `LATERAL`.",
    blocks: [
      {
        type: "p",
        text: `La gerencia pide un gráfico de ventas por día de noviembre. Armas un \`GROUP BY\` por fecha y el gráfico sale con huecos: los días sin ventas no aparecen, y la línea salta del 3 al 5 como si el 4 no existiera. Para que aparezcan, necesitas una lista de todos los días, haya o no ventas.`,
      },
      {
        type: "term",
        term: "CTE (expresión de tabla común)",
        definition: `una subconsulta con nombre que se escribe al principio con \`WITH\` y se usa después como si fuera una tabla. Sirve para resolver un problema en pasos.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Una CTE es como preparar los ingredientes antes de cocinar: primero picas la cebolla y la dejas en un bol con su etiqueta; después la usas en la receta. La consulta final queda corta y cada paso se entiende por separado.`,
      },
      { type: "h2", text: "WITH: ponerle nombre a un paso" },
      {
        type: "code",
        lang: "sql",
        code: `WITH ventas_por_cliente AS (
  SELECT cliente_id, SUM(total) AS gastado
  FROM pedidos
  WHERE estado = 'pagado'
  GROUP BY cliente_id
)
SELECT c.nombre, v.gastado
FROM ventas_por_cliente v
JOIN clientes c ON c.id = v.cliente_id
WHERE v.gastado > 100000;`,
      },
      {
        type: "p",
        text: `Primero se calcula cuánto gastó cada cliente y ese resultado se llama \`ventas_por_cliente\`. Después se une con \`clientes\` y se filtra. Podrías escribirlo con una subconsulta dentro del \`FROM\`, pero con \`WITH\` cada paso tiene nombre y se lee de arriba hacia abajo.`,
      },
      {
        type: "check",
        question: `¿Qué ventaja principal tiene escribir la consulta de arriba con \`WITH\` en lugar de una subconsulta en el \`FROM\`?`,
        options: [
          `Que siempre es más rápida, porque MySQL ejecuta cada paso del \`WITH\` por separado y en paralelo.`,
          `Que cada paso tiene un nombre y se lee en orden, lo que facilita revisarla y cambiarla.`,
          `Que guarda el resultado en una tabla para siempre, así las próximas consultas no lo recalculan.`,
        ],
        answer: 1,
        explanation: `Una CTE es sobre todo una herramienta de claridad. MySQL puede ejecutarla igual que la subconsulta equivalente, y su resultado dura solo lo que dura la consulta.`,
      },
      { type: "h2", text: "CTE recursiva: generar los días que faltan" },
      {
        type: "term",
        term: "CTE recursiva",
        definition: `una CTE que se usa a sí misma: parte de una fila inicial y repite un paso para agregar filas nuevas hasta que se cumple una condición de corte.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `WITH RECURSIVE dias AS (
  SELECT DATE('2026-11-01') AS dia              -- fila inicial
  UNION ALL
  SELECT dia + INTERVAL 1 DAY FROM dias         -- paso que se repite
  WHERE dia < '2026-11-30'                      -- condición de corte
)
SELECT d.dia, COALESCE(SUM(p.total), 0) AS ventas
FROM dias d
LEFT JOIN pedidos p
  ON p.creado_en >= d.dia AND p.creado_en < d.dia + INTERVAL 1 DAY
GROUP BY d.dia
ORDER BY d.dia;`,
      },
      {
        type: "p",
        text: `La CTE arranca con el 1 de noviembre y suma un día por vuelta hasta el 30. Después, el \`LEFT JOIN\` conserva todos los días, y \`COALESCE\` cambia el \`NULL\` de los días sin ventas por un 0. Fíjate que el join compara un rango de horas en lugar de usar \`DATE(p.creado_en)\`: así puede aprovechar un índice sobre la fecha, algo que verás en el módulo de índices.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Si olvidas la condición de corte, la recursión no termina. MySQL la detiene al llegar a \`cte_max_recursion_depth\`, que por defecto son 1000 vueltas, y devuelve un error. Si de verdad necesitas más, puedes subir ese valor solo en tu sesión.`,
      },
      {
        type: "try",
        prompt: `Las CTE recursivas también recorren jerarquías. Con la tabla \`categorias(id, nombre, padre_id)\`, ¿cómo empezarías una CTE que liste todas las subcategorías de «Electrónica» (id 1)?`,
        answer: `Fila inicial: \`SELECT id, nombre FROM categorias WHERE id = 1\`. Paso recursivo: \`SELECT c.id, c.nombre FROM categorias c JOIN arbol a ON c.padre_id = a.id\`. Corta sola cuando una vuelta ya no encuentra hijos nuevos.`,
      },
      { type: "h2", text: "LATERAL: los N últimos de cada grupo" },
      {
        type: "p",
        text: `Otra pregunta frecuente: «los tres últimos pedidos de cada cliente». Con un join normal no puedes poner \`LIMIT 3\` por cliente. Desde MySQL 8.0.14 existe \`LATERAL\`, que deja a una subconsulta del \`FROM\` usar columnas de las tablas anteriores.`,
      },
      {
        type: "term",
        term: "LATERAL",
        definition: `una palabra que permite que una subconsulta dentro del \`FROM\` se calcule una vez por cada fila de la tabla anterior, usando sus valores.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT c.nombre, ult.id, ult.total
FROM clientes c
JOIN LATERAL (
  SELECT id, total
  FROM pedidos p
  WHERE p.cliente_id = c.id        -- usa la fila actual de clientes
  ORDER BY creado_en DESC
  LIMIT 3
) AS ult ON TRUE;`,
      },
      {
        type: "check",
        question: `Con la consulta \`LATERAL\` de arriba, ¿qué pasa con un cliente que no tiene pedidos?`,
        options: [
          `Aparece con tres filas en \`NULL\`, una por cada pedido que le faltaría para completar el top.`,
          `No aparece, porque el \`JOIN\` es interno; para conservarlo usarías \`LEFT JOIN LATERAL\`.`,
          `La consulta da error, porque \`LATERAL\` exige que todos los clientes tengan pedidos.`,
        ],
        answer: 1,
        explanation: `\`JOIN LATERAL\` se comporta como un \`INNER JOIN\`: si la subconsulta no devuelve filas, el cliente no aparece. Con \`LEFT JOIN LATERAL (…) ON TRUE\` aparece una vez, con \`NULL\` en los datos del pedido.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Hay otra forma de resolver «el último por grupo», muy usada en reportes: las funciones de ventana. En la próxima lección las usas para numerar compras, armar rankings y calcular acumulados.`,
      },
    ],
    keyTakeaways: [
      `\`WITH\` le pone nombre a cada paso de una consulta y la hace legible.`,
      `Una CTE recursiva necesita fila inicial, paso repetido y condición de corte.`,
      `Para reportes sin huecos, genera la serie de días y únela con \`LEFT JOIN\`.`,
      `\`LATERAL\` resuelve «los N últimos de cada grupo» usando columnas de la fila anterior.`,
    ],
  },
  {
    slug: "mysql-funciones-de-ventana",
    title: "Funciones de ventana: rankings y acumulados",
    summary: "Numera, rankea y acumula por grupo con OVER (PARTITION BY … ORDER BY …) en MySQL, y elige el marco correcto para no sumar de más.",
    skillId: "mysql",
    level: "intermedio",
    minutes: 8,
    module: "Consultar y modificar",
    objective: "numerar, rankear y acumular por grupo con `OVER (PARTITION BY … ORDER BY …)` y elegir el marco correcto.",
    practice: ["mysql-gasto-acumulado-por-cliente"],
    blocks: [
      {
        type: "p",
        text: `El equipo de fidelización quiere ver, para cada pedido, qué número de compra era para ese cliente y cuánto llevaba gastado hasta ese momento. Con \`GROUP BY\` obtienes un total por cliente, pero pierdes el detalle de cada pedido. Necesitas las dos cosas a la vez.`,
      },
      {
        type: "term",
        term: "Función de ventana",
        definition: `un cálculo que, para cada fila, mira un grupo de filas relacionadas (su «ventana») sin juntarlas en una sola. Se reconoce por la palabra \`OVER\`.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en la tabla de posiciones de un campeonato por zonas. Cada equipo sigue en su fila, pero al lado aparece su puesto dentro de su zona. \`GROUP BY\` sería quedarte solo con un resumen por zona; una función de ventana agrega el puesto sin borrar a nadie.`,
      },
      { type: "h2", text: "PARTITION BY y ORDER BY" },
      {
        type: "term",
        term: "PARTITION BY",
        definition: `la parte de \`OVER\` que divide las filas en grupos independientes, por ejemplo uno por cliente. El cálculo vuelve a empezar en cada grupo.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT cliente_id, id, creado_en, total,
       ROW_NUMBER() OVER (PARTITION BY cliente_id ORDER BY creado_en) AS n_compra,
       SUM(total)   OVER (PARTITION BY cliente_id ORDER BY creado_en
                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado,
       LAG(total)   OVER (PARTITION BY cliente_id ORDER BY creado_en) AS total_anterior
FROM pedidos
ORDER BY cliente_id, creado_en;`,
      },
      {
        type: "list",
        items: [
          `\`ROW_NUMBER()\` numera 1, 2, 3… dentro de cada cliente, en el orden de \`ORDER BY\`.`,
          `\`SUM(total) OVER (…)\` suma desde el primer pedido del cliente hasta la fila actual: el acumulado.`,
          `\`LAG(total)\` trae el valor de la fila anterior del mismo cliente; en la primera da \`NULL\`.`,
        ],
      },
      {
        type: "check",
        question: `En la consulta de arriba, ¿qué valor tiene \`n_compra\` en el primer pedido de cada cliente?`,
        options: [
          `1, porque \`PARTITION BY cliente_id\` reinicia la numeración en cada cliente.`,
          `El número de fila dentro de toda la tabla, contando los pedidos de todos los clientes.`,
          `\`NULL\`, porque no hay un pedido anterior con el que comparar en ese cliente.`,
        ],
        answer: 0,
        explanation: `\`PARTITION BY\` hace que cada cliente tenga su propia ventana, así que la numeración arranca en 1 para cada uno. \`NULL\` en la primera fila es lo que devuelve \`LAG\`, no \`ROW_NUMBER\`.`,
      },
      { type: "h2", text: "El marco: hasta dónde mira la ventana" },
      {
        type: "term",
        term: "Marco (frame)",
        definition: `qué filas de la ventana entran en el cálculo para la fila actual. \`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\` significa «desde la primera hasta esta».`,
      },
      {
        type: "p",
        text: `Si pones \`ORDER BY\` en la ventana y no escribes el marco, MySQL usa uno por defecto basado en \`RANGE\`, que incluye las filas **empatadas** en el orden. Dos pedidos del mismo cliente con la misma fecha reciben entonces el mismo acumulado: la suma de ambos.`,
      },
      {
        type: "compare",
        caption: `Un cliente con dos pedidos el mismo día (100 y 50), ordenados solo por fecha`,
        columns: ["Marco por defecto (RANGE)", "ROWS … CURRENT ROW"],
        rows: [
          { label: "Pedido de 100", values: ["150: incluye al empatado", "100"] },
          { label: "Pedido de 50", values: ["150", "150"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: confiar en el marco por defecto para un acumulado. Escribe \`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\` y agrega un desempate al \`ORDER BY\` (por ejemplo \`ORDER BY creado_en, id\`) para que el orden no dependa de la suerte.`,
      },
      { type: "h2", text: "Rankings y «el último por grupo»" },
      {
        type: "p",
        text: `\`RANK()\` y \`DENSE_RANK()\` también numeran, pero dan el mismo puesto a los empates: \`RANK\` salta números (1, 1, 3) y \`DENSE_RANK\` no (1, 1, 2). Un detalle importante: las funciones de ventana se calculan después del \`WHERE\`, así que no puedes filtrar por ellas en la misma consulta.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Último pedido de cada cliente
WITH numerados AS (
  SELECT p.*,
         ROW_NUMBER() OVER (PARTITION BY cliente_id ORDER BY creado_en DESC, id DESC) AS rn
  FROM pedidos p
)
SELECT * FROM numerados WHERE rn = 1;`,
      },
      {
        type: "try",
        prompt: `Quieres el top 3 de productos más vendidos de cada categoría, y si dos empatan en el tercer puesto quieres mostrar a ambos. ¿Qué función usas y cómo filtras?`,
        answer: `Usa \`RANK()\` (o \`DENSE_RANK()\`) con \`OVER (PARTITION BY categoria_id ORDER BY unidades DESC)\` dentro de una CTE, y afuera filtra \`WHERE puesto <= 3\`. \`ROW_NUMBER\` cortaría a uno de los empatados al azar.`,
      },
      {
        type: "check",
        question: `Escribes \`SELECT …, ROW_NUMBER() OVER (…) AS rn FROM pedidos WHERE rn = 1;\` y MySQL da error. ¿Por qué?`,
        options: [
          `Porque \`ROW_NUMBER\` no existe en MySQL; solo está disponible en PostgreSQL y SQL Server.`,
          `Porque el \`WHERE\` se evalúa antes que las funciones de ventana: hay que calcularlas en una CTE y filtrar fuera.`,
          `Porque falta un \`GROUP BY\` por cliente, que es lo que necesita \`ROW_NUMBER\` para saber qué numerar.`,
        ],
        answer: 1,
        explanation: `El orden de evaluación es \`FROM\`, \`WHERE\`, \`GROUP BY\`, \`HAVING\`, ventanas y recién después \`ORDER BY\` y \`LIMIT\`. Por eso se envuelve en una CTE o subconsulta y se filtra en el nivel de afuera.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Hasta ahora solo leíste datos. En la próxima lección vas a cambiarlos: actualizar, borrar e insertar o actualizar en un solo paso, sin que un \`UPDATE\` olvidado te arruine la tarde.`,
      },
    ],
    keyTakeaways: [
      `Las funciones de ventana calculan por fila mirando un grupo, sin colapsar filas.`,
      `\`PARTITION BY\` define los grupos y \`ORDER BY\` el orden dentro de cada uno.`,
      `Para acumulados, escribe el marco \`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\` y desempata el orden.`,
      `Para filtrar por una función de ventana, calcúlala en una CTE y filtra afuera.`,
    ],
  },
  {
    slug: "mysql-modificar-datos-y-upsert",
    title: "Modificar datos sin sustos: UPDATE, DELETE y upsert",
    summary: "Actualiza y borra sin accidentes, inserta o actualiza con ON DUPLICATE KEY UPDATE y limpia duplicados con un DELETE con join en MySQL.",
    skillId: "mysql",
    level: "intermedio",
    minutes: 8,
    module: "Consultar y modificar",
    objective: "actualizar y borrar de forma segura, escribir un upsert con `ON DUPLICATE KEY UPDATE` y limpiar duplicados con un `DELETE` con join.",
    practice: ["mysql-eliminar-suscriptores-duplicados"],
    blocks: [
      {
        type: "p",
        text: `Un viernes, alguien quiere subir un 10 % el precio de un producto. Escribe \`UPDATE productos SET precio = precio * 1.1;\`, presiona Enter y se da cuenta de que faltó el \`WHERE\`. Todos los precios de la tienda subieron. Esta lección es para que eso no te pase, y para las otras formas comunes de modificar datos en MySQL.`,
      },
      { type: "h2", text: "UPDATE y DELETE con red de seguridad" },
      {
        type: "list",
        ordered: true,
        items: [
          `Escribe primero el \`SELECT\` con el mismo \`WHERE\` y mira cuántas filas devuelve.`,
          `Recién después cambia \`SELECT …\` por \`UPDATE … SET\` o \`DELETE\`.`,
          `Revisa el mensaje de MySQL: «Rows matched: 1 Changed: 1». Si dice 4.000, algo salió mal.`,
        ],
      },
      {
        type: "term",
        term: "Filas afectadas",
        definition: `cuántas filas cambió una sentencia. MySQL lo informa en el cliente y tu app lo puede leer (por ejemplo, con \`ROW_COUNT()\` o el resultado del driver).`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Red de seguridad en el cliente: rechaza UPDATE/DELETE sin WHERE por clave
SET SESSION sql_safe_updates = 1;

UPDATE productos SET precio = precio * 1.10 WHERE id = 42;

-- Borrar mucho, por tandas, para no bloquear la tabla durante minutos
DELETE FROM eventos
WHERE creado_en < '2025-01-01'
ORDER BY id
LIMIT 5000;`,
      },
      {
        type: "p",
        text: `\`sql_safe_updates\` hace que MySQL rechace un \`UPDATE\` o \`DELETE\` que no filtre por una columna con índice ni tenga \`LIMIT\`. Conviene activarlo cuando trabajas a mano contra una base real. El \`DELETE\` con \`LIMIT\` se repite hasta que no borre nada: muchas tandas chicas molestan menos que una gigante.`,
      },
      {
        type: "check",
        question: `Tienes que borrar 20 millones de eventos viejos de una tabla que la app usa todo el tiempo. ¿Qué haces?`,
        options: [
          `Un único \`DELETE … WHERE creado_en < …\` y esperar, porque así se hace todo en una sola transacción.`,
          `Borrar por tandas con \`LIMIT\`, repitiendo hasta que no queden filas.`,
          `Desactivar las claves foráneas y borrar todo junto, que es más rápido que revisar cada fila.`,
        ],
        answer: 1,
        explanation: `Un \`DELETE\` gigante es una transacción enorme: bloquea filas durante mucho tiempo, infla los registros internos y, si falla, tarda lo mismo en deshacerse. Las tandas chicas dejan respirar a la app.`,
      },
      { type: "h2", text: "Upsert: insertar o actualizar en un paso" },
      {
        type: "term",
        term: "Upsert",
        definition: `una sola sentencia que inserta una fila si no existe y la actualiza si ya existe. Viene de «update» más «insert».`,
      },
      {
        type: "p",
        text: `Caso típico: el stock por producto y almacén. Si ya hay una fila, sumas; si no, la creas. Hacerlo en dos pasos («consulto si existe y después inserto») falla cuando dos pedidos llegan a la vez: ambos ven que no existe y ambos intentan insertar. En MySQL se resuelve con \`ON DUPLICATE KEY UPDATE\`.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Requiere una clave única sobre (producto_id, almacen_id)
INSERT INTO inventario (producto_id, almacen_id, stock)
VALUES (7, 2, 5) AS nuevo
ON DUPLICATE KEY UPDATE stock = inventario.stock + nuevo.stock;`,
      },
      {
        type: "p",
        text: `Si la fila (7, 2) no existe, se inserta con stock 5. Si existe, choca con la clave única y MySQL ejecuta el \`UPDATE\`: suma 5 al stock actual. \`AS nuevo\` le pone nombre a los valores que intentabas insertar. Verás código viejo con \`VALUES(stock)\` para lo mismo: funciona, pero está obsoleto.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Cuidado con \`INSERT IGNORE\`: parece un upsert «que no molesta», pero convierte muchos errores en simples avisos, incluidos datos inválidos o claves foráneas rotas. Si lo usas, revisa los avisos con \`SHOW WARNINGS\`. Y \`REPLACE INTO\` no actualiza: borra la fila y la vuelve a crear, lo que puede disparar borrados en cascada.`,
      },
      { type: "h2", text: "Limpiar duplicados" },
      {
        type: "p",
        text: `Una tabla \`suscriptores\` nunca tuvo un \`UNIQUE\` y se llenó de emails repetidos. Quieres dejar solo el de menor \`id\` de cada email. El reflejo es \`DELETE … WHERE id NOT IN (SELECT MIN(id) FROM suscriptores GROUP BY email)\`, pero MySQL lo rechaza con el error 1093: no deja leer en una subconsulta la misma tabla que estás borrando.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Borra s1 si existe otra fila s2 con el mismo email y un id menor
DELETE s1
FROM suscriptores s1
JOIN suscriptores s2
  ON s1.email = s2.email AND s1.id > s2.id;

-- Que no vuelva a pasar
ALTER TABLE suscriptores ADD UNIQUE KEY uk_email (email);`,
      },
      {
        type: "try",
        prompt: `La tabla tiene (1, 'ana@x.com'), (3, 'ANA@x.com') y (6, 'Ana@X.com'), con la collation por defecto. ¿Qué filas borra el \`DELETE\` con join de arriba?`,
        answer: `Borra la 3 y la 6. Con \`utf8mb4_0900_ai_ci\`, los tres emails son iguales, así que cada uno encuentra otra fila con id menor, salvo la 1. En un motor que distingue mayúsculas tendrías que comparar \`LOWER(s1.email) = LOWER(s2.email)\`.`,
      },
      {
        type: "check",
        question: `Después de limpiar los duplicados, ¿por qué es importante el \`ALTER TABLE … ADD UNIQUE KEY\`?`,
        options: [
          `Porque acelera el \`DELETE\` que ya terminó y deja la tabla ordenada para futuras limpiezas.`,
          `Porque sin él la app puede volver a insertar duplicados mañana; el índice único hace que MySQL los rechace.`,
          `Porque MySQL exige un \`UNIQUE\` en todas las columnas de texto antes de aceptar nuevos \`INSERT\`.`,
        ],
        answer: 1,
        explanation: `Limpiar sin poner la restricción es secar el piso con la canilla abierta. El \`UNIQUE\` además habilita el upsert con \`ON DUPLICATE KEY UPDATE\` sobre esa columna.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Varias veces apareció la palabra índice. En el próximo módulo vas a ver qué es de verdad, empezando por una idea que cambia cómo piensas en MySQL: en InnoDB, la tabla misma es un índice.`,
      },
    ],
    keyTakeaways: [
      `Antes de un \`UPDATE\` o \`DELETE\`, ejecuta el \`SELECT\` con el mismo \`WHERE\`.`,
      `Borra grandes volúmenes por tandas con \`LIMIT\`.`,
      `El upsert de MySQL es \`INSERT … AS nuevo ON DUPLICATE KEY UPDATE\` y necesita una clave única.`,
      `Para borrar duplicados usa un \`DELETE\` con self-join y después agrega el \`UNIQUE\`.`,
    ],
  },
  // ───────────────────────── Índices y consultas rápidas ─────────────────────────
  {
    slug: "mysql-indice-clustered-y-clave-primaria",
    title: "La tabla es un índice: cómo guarda InnoDB tus filas",
    summary: "Cómo InnoDB ordena la tabla por la clave primaria, qué guarda un índice secundario y por qué un UUID aleatorio como clave castiga el rendimiento.",
    skillId: "mysql",
    level: "intermedio",
    minutes: 8,
    module: "Índices y consultas rápidas",
    objective: "explicar el índice clustered y los secundarios, y elegir una clave primaria que no castigue el rendimiento.",
    blocks: [
      {
        type: "p",
        text: `Una tabla de clientes tiene diez millones de filas. Buscar por \`id\` es instantáneo; buscar por \`email\` tarda varios segundos. Agregas un índice en \`email\` y pasa a ser instantáneo también. Para entender por qué, y para no cometer errores caros al diseñar, tienes que saber cómo guarda InnoDB las filas en el disco.`,
      },
      {
        type: "term",
        term: "Página",
        definition: `el bloque de datos con el que trabaja InnoDB: 16 KB que contienen varias filas. Lee y escribe páginas enteras, nunca filas sueltas.`,
      },
      {
        type: "term",
        term: "Árbol B+",
        definition: `una estructura de páginas ordenadas en niveles, como un árbol invertido. Bajando unos pocos niveles se llega a cualquier valor, aunque haya millones.`,
      },
      { type: "h2", text: "El índice clustered: la tabla ordenada por la clave" },
      {
        type: "p",
        text: `En InnoDB, las filas completas viven ordenadas por la clave primaria dentro de un árbol B+. No hay una «tabla» por un lado y un índice por otro: la tabla **es** ese índice. Por eso buscar por \`id\` es tan rápido: son unos pocos saltos de página.`,
      },
      {
        type: "term",
        term: "Índice clustered",
        definition: `el índice que guarda las filas completas ordenadas por la clave primaria. Cada tabla InnoDB tiene exactamente uno.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un diccionario: las palabras están ordenadas y al lado de cada una está toda su definición. Ese orden es el índice clustered. Si quisieras buscar «todas las palabras de origen griego», tendrías que leer el diccionario entero… a menos que tengas un índice aparte.`,
      },
      {
        type: "check",
        question: `Creas una tabla InnoDB sin clave primaria ni columnas \`UNIQUE NOT NULL\`. ¿Qué hace InnoDB?`,
        options: [
          `Guarda las filas sin ningún orden, una detrás de otra según van llegando.`,
          `Crea una clave oculta para ordenar las filas, que tú no puedes usar en tus consultas.`,
          `Rechaza el \`CREATE TABLE\`, porque en InnoDB la clave primaria es obligatoria.`,
        ],
        answer: 1,
        explanation: `InnoDB siempre necesita un índice clustered. Sin clave primaria usa una oculta, que no puedes usar para buscar ni para unir tablas, y que trae problemas más adelante cuando la base crece. Siempre define una clave primaria.`,
      },
      { type: "h2", text: "Índices secundarios: un segundo salto" },
      {
        type: "term",
        term: "Índice secundario",
        definition: `cualquier otro índice de la tabla. Guarda las columnas indexadas y, al lado, la clave primaria de la fila, no la fila completa.`,
      },
      {
        type: "p",
        text: `Buscar por un índice secundario tiene dos pasos: en el índice de \`email\` encuentras el \`id\` de la fila; con ese \`id\` bajas por el índice clustered y traes la fila completa. Es mucho mejor que revisar diez millones de filas, pero cuesta un salto extra por cada fila encontrada.`,
      },
      {
        type: "diagram",
        caption: `Buscar por email: el índice secundario da el id, y el índice clustered da la fila completa.`,
        layout: "flow",
        nodes: [
          { label: "WHERE email = …" },
          { label: "Índice de email", sub: "email → id", highlight: true },
          { label: "Índice clustered", sub: "id → fila completa", highlight: true },
          { label: "Fila" },
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE INDEX idx_clientes_email ON clientes (email);

SELECT id, nombre FROM clientes WHERE email = 'ana@mail.com';  -- usa el índice
SHOW INDEX FROM clientes;                                      -- lista los índices`,
      },
      { type: "h2", text: "Elegir bien la clave primaria" },
      {
        type: "p",
        text: `Como la tabla está ordenada por la clave primaria y cada índice secundario la copia, esa clave influye en todo. Una clave chica y que crece en orden, como un \`BIGINT AUTO_INCREMENT\`, hace que las filas nuevas vayan siempre al final y que los índices secundarios ocupen poco.`,
      },
      {
        type: "compare",
        caption: `Tres claves primarias posibles para una tabla de pedidos`,
        columns: ["Inserciones", "Tamaño en cada índice"],
        rows: [
          { label: "BIGINT AUTO_INCREMENT", values: ["Siempre al final: ordenadas", "8 bytes"] },
          { label: "UUID aleatorio como texto", values: ["En cualquier lugar: parten páginas", "36 caracteres"] },
          { label: "UUID en BINARY(16) con UUID_TO_BIN(UUID(), 1)", values: ["Casi en orden", "16 bytes"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: usar un UUID aleatorio guardado como texto como clave primaria «porque es moderno». Cada inserción cae en un lugar al azar del árbol, las páginas se parten y se llenan a medias, y todos los índices crecen. Si necesitas UUID, guárdalo en \`BINARY(16)\` con \`UUID_TO_BIN(…, 1)\`, que reordena sus partes para que crezca en orden.`,
      },
      {
        type: "check",
        question: `Una tabla tiene clave primaria compuesta por tres columnas \`VARCHAR(100)\` y cinco índices secundarios. ¿Por qué ocupan tanto los índices?`,
        options: [
          `Porque los índices secundarios copian la clave primaria en cada entrada, y esta es enorme.`,
          `Porque InnoDB comprime mal el texto y cada \`VARCHAR(100)\` ocupa siempre 100 caracteres completos.`,
          `Porque cinco índices siempre ocupan más que la tabla, sin importar cómo sea la clave.`,
        ],
        answer: 0,
        explanation: `Cada entrada de cada índice secundario lleva la clave primaria para poder llegar a la fila. Una clave de 300 caracteres se repite en los cinco índices. Con un \`BIGINT\` serían 8 bytes por entrada.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Un índice de una columna es solo el comienzo. Las consultas reales filtran por varias columnas y ordenan por otra. En la próxima lección vas a diseñar índices compuestos y a lograr que MySQL responda sin tocar la tabla.`,
      },
    ],
    keyTakeaways: [
      `En InnoDB, la tabla es un árbol B+ ordenado por la clave primaria: el índice clustered.`,
      `Un índice secundario guarda la clave primaria y necesita un segundo salto para traer la fila.`,
      `Elige una clave primaria corta y creciente, como \`BIGINT UNSIGNED AUTO_INCREMENT\`.`,
      `Si necesitas UUID, guárdalo en \`BINARY(16)\` con \`UUID_TO_BIN(…, 1)\`.`,
    ],
  },
  {
    slug: "mysql-indices-compuestos-y-cubrientes",
    title: "Índices compuestos y cubrientes",
    summary: "Diseña índices de varias columnas con la regla del prefijo izquierdo, haz que cubran la consulta y evita las funciones que los anulan.",
    skillId: "mysql",
    level: "intermedio",
    minutes: 8,
    module: "Índices y consultas rápidas",
    objective: "diseñar un índice compuesto con la regla del prefijo izquierdo y hacerlo cubriente para la consulta más frecuente.",
    blocks: [
      {
        type: "p",
        text: `La pantalla «Mis pedidos» de una app muestra los pedidos pagados de un cliente, del más nuevo al más viejo. Hay un índice en \`cliente_id\` y otro en \`estado\`, pero la consulta sigue lenta en clientes con muchos pedidos. Tener índices no alcanza: tienen que coincidir con la forma de la consulta.`,
      },
      {
        type: "term",
        term: "Índice compuesto",
        definition: `un índice sobre varias columnas a la vez, ordenado primero por la primera columna, después por la segunda dentro de cada valor de la primera, y así.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Una guía telefónica está ordenada por apellido y, dentro de cada apellido, por nombre. Encontrar «García, Ana» es fácil. Encontrar «todas las Ana» no: tendrías que leer la guía entera, porque los nombres solo están ordenados dentro de cada apellido.`,
      },
      { type: "h2", text: "La regla del prefijo izquierdo" },
      {
        type: "term",
        term: "Prefijo izquierdo",
        definition: `las primeras columnas de un índice compuesto, en orden. MySQL puede usar el índice si la consulta filtra por un prefijo: la primera, o la primera y la segunda, etcétera.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `ALTER TABLE pedidos
  ADD INDEX idx_cliente_estado_fecha (cliente_id, estado, creado_en);

-- Usa las tres columnas y ya devuelve las filas ordenadas
SELECT id, estado, creado_en FROM pedidos
WHERE cliente_id = 42 AND estado = 'pagado'
ORDER BY creado_en DESC
LIMIT 20;

-- No puede usarlo para filtrar: falta la primera columna
SELECT id FROM pedidos WHERE estado = 'pagado';`,
      },
      {
        type: "p",
        text: `En la primera consulta, MySQL baja directo a «cliente 42, estado pagado» y ahí las filas ya están ordenadas por fecha: lee las 20 más nuevas y termina. En la segunda falta \`cliente_id\`, como buscar por nombre en la guía: el índice no sirve para filtrar.`,
      },
      {
        type: "list",
        items: [
          `Primero, las columnas que se comparan por **igualdad** (\`=\`).`,
          `Al final, la columna de **rango** u **orden** (\`>\`, \`BETWEEN\`, \`ORDER BY\`).`,
          `Después de una columna usada con rango, las siguientes ya no ayudan a buscar en el índice.`,
        ],
      },
      {
        type: "check",
        question: `La consulta es \`WHERE cliente_id = ? AND creado_en >= ? AND estado = 'pagado'\`. ¿Qué orden de columnas conviene?`,
        options: [
          `\`(creado_en, cliente_id, estado)\``,
          `\`(cliente_id, estado, creado_en)\``,
          `\`(estado, creado_en, cliente_id)\``,
        ],
        answer: 1,
        explanation: `Las dos igualdades van primero y el rango de fechas al final. Si \`creado_en\` fuera primera, el rango cortaría el uso del índice y las otras columnas no ayudarían a buscar. El orden en el \`WHERE\` no importa: importa el del índice.`,
      },
      { type: "h2", text: "Índices cubrientes: no tocar la tabla" },
      {
        type: "term",
        term: "Índice cubriente",
        definition: `un índice que contiene todas las columnas que la consulta necesita, así MySQL responde sin ir a buscar la fila completa al índice clustered.`,
      },
      {
        type: "p",
        text: `Recuerda que todo índice secundario guarda también la clave primaria. La primera consulta pide \`id\`, \`estado\` y \`creado_en\`: todo está en el índice, y MySQL no hace el segundo salto. Si agregas \`total\` al \`SELECT\`, tendría que visitar la tabla por cada fila. Si esa consulta es la más frecuente, puedes agregar \`total\` al final del índice.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Aplicar una función a una columna indexada anula el índice: \`WHERE DATE(creado_en) = '2026-05-01'\` obliga a calcular \`DATE()\` en cada fila. Reescríbelo como rango: \`creado_en >= '2026-05-01' AND creado_en < '2026-05-02'\`. Lo mismo pasa al comparar un \`VARCHAR\` con un número.`,
      },
      {
        type: "try",
        prompt: `Tu consulta más frecuente es \`SELECT id, total FROM pedidos WHERE cliente_id = ? ORDER BY creado_en DESC LIMIT 10\`. Diseña un índice que la resuelva sin ordenar aparte y sin visitar la tabla.`,
        answer: `\`(cliente_id, creado_en, total)\`. \`cliente_id\` por igualdad, \`creado_en\` para leer ya ordenado y \`total\` al final para que sea cubriente. \`id\` no hace falta: ya está en todo índice secundario por ser la clave primaria.`,
      },
      {
        type: "p",
        text: `Los índices no son gratis: cada \`INSERT\`, \`UPDATE\` o \`DELETE\` tiene que actualizarlos todos, y ocupan memoria. Un índice que ninguna consulta usa solo cuesta. Antes de borrar uno, MySQL permite volverlo invisible (\`ALTER TABLE pedidos ALTER INDEX idx_x INVISIBLE\`) para comprobar que nada se pone lento.`,
      },
      {
        type: "check",
        question: `Tienes \`(cliente_id)\` y \`(cliente_id, estado, creado_en)\` en la misma tabla. ¿Qué haces con el primero?`,
        options: [
          `Dejarlo: más índices siempre es mejor, porque MySQL elige el más chico para cada consulta.`,
          `Probablemente borrarlo: el compuesto ya sirve para buscar por \`cliente_id\` solo, porque es su prefijo izquierdo.`,
          `Convertirlo en índice clustered, para que las filas queden ordenadas por \`cliente_id\`.`,
        ],
        answer: 1,
        explanation: `Un índice que es prefijo de otro suele ser redundante: el compuesto cubre esas búsquedas. Hazlo invisible primero, mira que nada empeore y después bórralo.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `¿Cómo sabes si MySQL usa de verdad el índice que diseñaste? Se lo preguntas. En la próxima lección vas a leer planes de ejecución con \`EXPLAIN\` y a encontrar las consultas lentas de una app real.`,
      },
    ],
    keyTakeaways: [
      `Un índice compuesto sirve para cualquier prefijo izquierdo de sus columnas.`,
      `Ordena las columnas: igualdades primero, rango u orden al final.`,
      `Un índice cubriente evita visitar la tabla; la clave primaria ya está incluida.`,
      `Funciones sobre columnas indexadas anulan el índice: usa rangos.`,
    ],
  },
  {
    slug: "mysql-explain-y-consultas-lentas",
    title: "EXPLAIN: preguntarle a MySQL cómo piensa",
    summary: "Lee EXPLAIN y EXPLAIN ANALYZE en MySQL, encuentra las consultas que más tiempo consumen y corrige los patrones lentos típicos.",
    skillId: "mysql",
    level: "intermedio",
    minutes: 9,
    module: "Índices y consultas rápidas",
    objective: "leer un `EXPLAIN`, encontrar las consultas que más tiempo consumen y arreglar los patrones lentos típicos.",
    practice: ["mysql-indice-compuesto-cubriente"],
    blocks: [
      {
        type: "p",
        text: `El endpoint de pedidos de tu API tarda tres segundos y los usuarios se quejan. Podrías agregar índices al azar y cruzar los dedos, pero hay una forma mejor: preguntarle a MySQL qué piensa hacer con esa consulta, y preguntarle cuáles son las consultas que más tiempo le consumen.`,
      },
      {
        type: "term",
        term: "Optimizador",
        definition: `la parte de MySQL que, antes de ejecutar una consulta, decide qué índices usar y en qué orden leer las tablas, según estadísticas de los datos.`,
      },
      {
        type: "term",
        term: "Plan de ejecución",
        definition: `el camino que eligió el optimizador para resolver una consulta. \`EXPLAIN\` te lo muestra sin ejecutarla.`,
      },
      { type: "h2", text: "Leer un EXPLAIN" },
      {
        type: "code",
        lang: "sql",
        code: `EXPLAIN
SELECT id, total
FROM pedidos
WHERE cliente_id = 42 AND estado = 'pagado'
ORDER BY creado_en DESC
LIMIT 20;`,
      },
      {
        type: "p",
        text: `El resultado tiene una fila por tabla. Al principio, mira cuatro columnas: \`type\` (cómo accede), \`key\` (qué índice eligió), \`rows\` (cuántas filas estima revisar) y \`Extra\` (trabajo adicional). Con eso detectas la mayoría de los problemas.`,
      },
      {
        type: "compare",
        caption: `Valores de la columna type, de mejor a peor`,
        columns: ["Qué significa", "¿Preocupa?"],
        rows: [
          { label: "const / eq_ref", values: ["Una fila por clave primaria o única", "No"] },
          { label: "ref", values: ["Varias filas por igualdad en un índice", "No"] },
          { label: "range", values: ["Un rango de un índice", "Normalmente no"] },
          { label: "index", values: ["Recorre el índice entero", "En tablas grandes, sí"] },
          { label: "ALL", values: ["Revisa la tabla completa", "En tablas grandes, mucho"] },
        ],
      },
      {
        type: "term",
        term: "filesort",
        definition: `cuando en \`Extra\` aparece «Using filesort», MySQL tuvo que ordenar las filas aparte porque ningún índice se las daba ya ordenadas.`,
      },
      {
        type: "list",
        items: [
          `\`Using index\`: índice cubriente, no visitó la tabla. Buena señal.`,
          `\`Using filesort\`: ordena aparte. Caro si son muchas filas.`,
          `\`Using temporary\`: armó una tabla temporal, típico en \`GROUP BY\` o \`DISTINCT\` sin índice adecuado.`,
        ],
      },
      {
        type: "check",
        question: `El \`EXPLAIN\` de una consulta sobre una tabla de 30 millones de filas muestra \`type: ALL\`, \`key: NULL\` y \`rows: 29800000\`. ¿Qué significa?`,
        options: [
          `Que la consulta usa el mejor índice posible y que \`ALL\` significa que encontró todas las filas que buscabas.`,
          `Que no encontró un índice útil y va a revisar casi toda la tabla: falta un índice o la consulta lo anula.`,
          `Que la tabla está dañada y MySQL no puede usar sus índices hasta que la repares con \`REPAIR TABLE\`.`,
        ],
        answer: 1,
        explanation: `\`ALL\` con \`key\` vacío es un escaneo completo. Revisa si existe un índice que empiece por las columnas del \`WHERE\` y si alguna función o conversión de tipos lo está anulando.`,
      },
      { type: "h2", text: "EXPLAIN ANALYZE: lo que pasó de verdad" },
      {
        type: "p",
        text: `\`EXPLAIN\` muestra estimaciones. \`EXPLAIN ANALYZE\` **ejecuta** la consulta y muestra, para cada paso, el tiempo real y cuántas filas pasaron de verdad. Cuando la estimación y la realidad están muy lejos, el optimizador se está guiando por estadísticas viejas: \`ANALYZE TABLE pedidos;\` las actualiza.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `\`EXPLAIN ANALYZE\` ejecuta la consulta completa. Sobre una consulta pesada en producción puede tardar minutos y cargar al servidor. Pruébalo en una réplica o en una copia con datos parecidos. Y si es un \`UPDATE\` o \`DELETE\`, recuerda que de verdad modifica.`,
      },
      { type: "h2", text: "Encontrar las consultas que importan" },
      {
        type: "term",
        term: "Slow query log",
        definition: `un registro donde MySQL anota las consultas que tardaron más que un umbral que tú eliges, para revisarlas después.`,
      },
      {
        type: "p",
        text: `No optimices por intuición. Activa el slow query log con un umbral bajo (\`long_query_time = 0.5\` segundos) o consulta \`performance_schema\`, que agrupa las consultas iguales aunque cambien los valores. Ordenar por tiempo total muestra qué arreglar primero: una consulta de 50 ms que se ejecuta un millón de veces pesa más que una de 5 segundos al día.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT digest_text                     AS consulta,
       count_star                      AS veces,
       ROUND(sum_timer_wait / 1e12, 1) AS segundos_totales,
       sum_rows_examined               AS filas_revisadas
FROM performance_schema.events_statements_summary_by_digest
ORDER BY sum_timer_wait DESC
LIMIT 5;`,
      },
      {
        type: "try",
        prompt: `En el top de \`performance_schema\` aparece \`SELECT … FROM pedidos ORDER BY id DESC LIMIT 50 OFFSET 200000\`, de la paginación de un listado. ¿Por qué es lenta y cómo la cambiarías?`,
        answer: `Con \`OFFSET 200000\`, MySQL lee y descarta 200.000 filas para devolver 50, y cada página es más lenta que la anterior. La solución es paginar por cursor: recordar el último \`id\` mostrado y pedir \`WHERE id < ? ORDER BY id DESC LIMIT 50\`, que va directo al lugar con el índice.`,
      },
      {
        type: "check",
        question: `Una consulta tiene un buen índice, pero el \`EXPLAIN\` muestra que MySQL no lo elige. ¿Qué pruebas primero?`,
        options: [
          `Forzar el índice con un hint en todas las consultas de la app, para que MySQL nunca vuelva a dudar de cuál usar.`,
          `Actualizar las estadísticas con \`ANALYZE TABLE\` y revisar que el \`WHERE\` no use funciones ni compare tipos distintos.`,
          `Reiniciar el servidor, para que el optimizador olvide los planes viejos y vuelva a elegir el índice correcto.`,
        ],
        answer: 1,
        explanation: `Los hints como \`FORCE INDEX\` congelan una decisión que puede dejar de ser buena cuando cambian los datos. Primero arregla las causas: estadísticas viejas o una condición que anula el índice.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes hacer consultas rápidas. Ahora, el otro gran tema de cualquier base con muchos usuarios: qué pasa cuando varias operaciones tocan los mismos datos a la vez. Empiezas por las transacciones.`,
      },
    ],
    keyTakeaways: [
      `En \`EXPLAIN\` mira \`type\`, \`key\`, \`rows\` y \`Extra\`; \`ALL\` y \`Using filesort\` en tablas grandes son alertas.`,
      `\`EXPLAIN ANALYZE\` ejecuta la consulta y muestra tiempos y filas reales.`,
      `Prioriza por tiempo total con el slow query log o \`performance_schema\`.`,
      `Evita \`OFFSET\` grandes: pagina por cursor con \`WHERE id < ?\`.`,
    ],
  },
  // ───────────────────────── Concurrencia ─────────────────────────
  {
    slug: "mysql-transacciones-y-autocommit",
    title: "Transacciones: todo o nada",
    summary: "Agrupa cambios en una transacción con START TRANSACTION, COMMIT y ROLLBACK, desde SQL y desde tu app, y evita los commits implícitos de MySQL.",
    skillId: "mysql",
    level: "intermedio",
    minutes: 8,
    module: "Concurrencia",
    objective: "agrupar cambios en una transacción desde SQL y desde tu app, y saber qué sentencias hacen commit sin avisar.",
    blocks: [
      {
        type: "p",
        text: `Una billetera virtual transfiere 100 pesos de Ana a Beto: resta 100 a Ana, suma 100 a Beto y registra el movimiento. Si la app se cae justo después del primer paso, Ana perdió 100 pesos y Beto no recibió nada. Las tres operaciones tienen que ocurrir todas juntas o ninguna.`,
      },
      {
        type: "term",
        term: "Transacción",
        definition: `un grupo de cambios que la base trata como uno solo: o se confirman todos (\`COMMIT\`) o se deshacen todos (\`ROLLBACK\`).`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Una transacción es como un carrito de compras: vas agregando productos, pero nada es tuyo hasta que pagas. Si te arrepientes o se corta la luz antes de pagar, el carrito se vacía y los productos vuelven a la góndola.`,
      },
      { type: "h2", text: "Autocommit y transacciones explícitas" },
      {
        type: "term",
        term: "Autocommit",
        definition: `el modo por defecto de MySQL: cada sentencia suelta se confirma sola apenas termina, como si fuera una transacción de un solo paso.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `START TRANSACTION;

UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1 AND saldo >= 100;
-- Si ROW_COUNT() es 0, no había saldo: la app hace ROLLBACK
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;
INSERT INTO movimientos (origen, destino, monto) VALUES (1, 2, 100);

COMMIT;`,
      },
      {
        type: "p",
        text: `\`START TRANSACTION\` apaga el autocommit hasta el próximo \`COMMIT\` o \`ROLLBACK\`. Fíjate en el primer \`UPDATE\`: la condición \`saldo >= 100\` está dentro de la misma sentencia. Si Ana no tiene saldo, cambia 0 filas y la app lo detecta. Si la conexión se corta antes del \`COMMIT\`, MySQL deshace todo solo.`,
      },
      {
        type: "check",
        question: `Ejecutas los dos \`UPDATE\` de arriba, pero antes del \`COMMIT\` el servidor se reinicia. ¿Cómo quedan los saldos?`,
        options: [
          `Ana con 100 menos y Beto con 100 más, porque los dos \`UPDATE\` ya se habían ejecutado.`,
          `Como estaban antes de empezar: la transacción no se confirmó y se deshace al recuperarse.`,
          `Ana con 100 menos y Beto igual, porque solo el primer \`UPDATE\` llegó a escribirse en disco.`,
        ],
        answer: 1,
        explanation: `Lo que no se confirmó con \`COMMIT\` no cuenta. Al arrancar, InnoDB deshace las transacciones a medias. Lo confirmado, en cambio, sobrevive aunque se corte la luz un instante después.`,
      },
      { type: "h2", text: "Transacciones desde tu app" },
      {
        type: "p",
        text: `En la práctica las transacciones las abre tu código. El patrón es el mismo en cualquier lenguaje: tomar una conexión, empezar, hacer los cambios, confirmar y, ante cualquier error, deshacer. Este ejemplo usa Node.js con la librería \`mysql2\`:`,
      },
      {
        type: "code",
        lang: "javascript",
        code: `const conn = await pool.getConnection();
try {
  await conn.beginTransaction();
  const [r] = await conn.execute(
    "UPDATE cuentas SET saldo = saldo - ? WHERE id = ? AND saldo >= ?", [monto, origen, monto]);
  if (r.affectedRows !== 1) throw new Error("saldo insuficiente");
  await conn.execute("UPDATE cuentas SET saldo = saldo + ? WHERE id = ?", [monto, destino]);
  await conn.commit();
} catch (e) {
  await conn.rollback();
  throw e;
} finally {
  conn.release();   // devuelve la conexión al pool
}`,
      },
      {
        type: "p",
        text: `Todas las sentencias de una transacción deben ir por la **misma conexión**. \`pool\` es un grupo de conexiones abiertas que la app reutiliza (lo vas a ver en la lección de conexión segura); \`getConnection()\` toma una y la reserva para esta transacción. \`affectedRows\` es la cantidad de filas cambiadas. Y el \`finally\` devuelve la conexión al pool pase lo que pase.`,
      },
      {
        type: "term",
        term: "Commit implícito",
        definition: `un \`COMMIT\` que MySQL hace solo, sin que lo escribas, antes de ciertas sentencias. Lo que tenías pendiente queda confirmado.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `En MySQL, los cambios de estructura (\`CREATE\`, \`ALTER\`, \`DROP TABLE\`) no son transaccionales: provocan un commit implícito de la transacción en curso. No puedes envolver una migración de varios pasos en una transacción y hacer \`ROLLBACK\` si falla el tercero. Cada sentencia es atómica por separado, pero el conjunto no.`,
      },
      {
        type: "try",
        prompt: `Una transacción abre una conexión, actualiza un pedido y después llama a la API de un proveedor de pagos que tarda 20 segundos en responder antes del \`COMMIT\`. ¿Qué problema ves?`,
        answer: `La transacción queda abierta 20 segundos con filas bloqueadas, y otras operaciones sobre ese pedido esperan. Las transacciones deben ser cortas: llama al proveedor antes o después, y guarda en la base solo lo necesario dentro de la transacción.`,
      },
      {
        type: "check",
        question: `Dentro de una transacción haces un \`INSERT\`, después un \`ALTER TABLE\` y después un \`ROLLBACK\`. ¿Qué pasa con el \`INSERT\`?`,
        options: [
          `Se deshace con el \`ROLLBACK\`, como todo lo que pasa entre el \`BEGIN\` y el final.`,
          `Queda confirmado: el \`ALTER TABLE\` hizo un commit implícito antes de ejecutarse.`,
          `MySQL rechaza el \`ALTER TABLE\` dentro de una transacción y el \`INSERT\` sigue pendiente.`,
        ],
        answer: 1,
        explanation: `El \`ALTER TABLE\` confirmó todo lo pendiente antes de empezar, así que el \`ROLLBACK\` ya no tiene nada que deshacer. Por eso las migraciones no se mezclan con cambios de datos en la misma transacción.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Las transacciones garantizan todo o nada. Pero, ¿qué ve una transacción cuando otra está cambiando los mismos datos al mismo tiempo? Esa es la pregunta de la próxima lección, y la respuesta de InnoDB sorprende a más de uno.`,
      },
    ],
    keyTakeaways: [
      `Una transacción confirma todos sus cambios con \`COMMIT\` o los deshace con \`ROLLBACK\`.`,
      `Por defecto MySQL está en autocommit: cada sentencia suelta se confirma sola.`,
      `Desde la app, usa una sola conexión por transacción y haz \`ROLLBACK\` ante cualquier error.`,
      `\`CREATE\`, \`ALTER\` y \`DROP\` hacen commit implícito: no se pueden deshacer con \`ROLLBACK\`.`,
    ],
  },
  {
    slug: "mysql-mvcc-y-aislamiento",
    title: "Qué ve cada transacción: MVCC y aislamiento",
    summary: "Cómo InnoDB muestra una foto consistente con MVCC, qué cambia entre REPEATABLE READ y READ COMMITTED y cómo evitar actualizaciones perdidas.",
    skillId: "mysql",
    level: "avanzado",
    minutes: 9,
    module: "Concurrencia",
    objective: "predecir qué lee una transacción en `REPEATABLE READ`, evitar actualizaciones perdidas con `FOR UPDATE` y decidir cuándo usar `READ COMMITTED`.",
    blocks: [
      {
        type: "p",
        text: `Queda una sola entrada para un recital. Dos personas tocan «Comprar» en el mismo segundo. Las dos transacciones leen \`stock = 1\`, las dos deciden que hay lugar y las dos restan uno. Resultado: dos entradas vendidas y stock en −1. Para evitarlo tienes que saber qué ve cada transacción mientras la otra trabaja.`,
      },
      {
        type: "term",
        term: "MVCC",
        definition: `control de concurrencia multiversión: InnoDB guarda versiones anteriores de las filas modificadas para que cada transacción lea una foto coherente sin esperar a las demás.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Un \`SELECT\` normal es como mirar una foto de la góndola tomada al empezar tu compra: aunque alguien reponga o se lleve productos, tu foto no cambia. Una lectura con bloqueo es ir a la góndola real y poner la mano sobre el producto para que nadie más lo tome.`,
      },
      { type: "h2", text: "Lecturas consistentes: la foto" },
      {
        type: "p",
        text: `Gracias a MVCC, un \`SELECT\` común no bloquea nada y nadie lo bloquea: lee una foto de los datos armada con las versiones guardadas. Por eso, en InnoDB, los que leen no frenan a los que escriben. Lo que cambia según la configuración es **cuándo** se toma esa foto.`,
      },
      {
        type: "term",
        term: "Nivel de aislamiento",
        definition: `la regla que define qué cambios de otras transacciones puede ver la tuya y cuándo. El de MySQL por defecto es \`REPEATABLE READ\`.`,
      },
      {
        type: "compare",
        caption: `Los dos niveles que vas a usar en la práctica`,
        columns: ["REPEATABLE READ (por defecto)", "READ COMMITTED"],
        rows: [
          { label: "Cuándo se toma la foto", values: ["En la primera lectura de la transacción", "En cada sentencia"] },
          { label: "Dos SELECT iguales", values: ["Devuelven lo mismo", "Pueden devolver distinto"] },
          { label: "Bloqueos de huecos", values: ["Sí, en lecturas con bloqueo", "Casi nunca: menos esperas"] },
        ],
      },
      {
        type: "p",
        text: `Existen otros dos niveles. \`READ UNCOMMITTED\` deja ver cambios que todavía no se confirmaron y casi nunca está justificado. \`SERIALIZABLE\` convierte cada \`SELECT\` en una lectura con bloqueo: es el más estricto, pero con mucha concurrencia genera muchas esperas.`,
      },
      {
        type: "check",
        question: `En \`REPEATABLE READ\`, tu transacción lee el stock (10). Otra transacción lo cambia a 3 y confirma. Vuelves a hacer el mismo \`SELECT\` normal. ¿Qué ves?`,
        options: [
          `3, porque el cambio ya se confirmó y cada \`SELECT\` lee el último valor guardado.`,
          `10, porque sigues leyendo la foto tomada en tu primera lectura.`,
          `Un error de concurrencia, porque otra transacción cambió una fila que leíste.`,
        ],
        answer: 1,
        explanation: `En \`REPEATABLE READ\`, la foto se toma en la primera lectura y se mantiene hasta el final de tu transacción. En \`READ COMMITTED\` verías 3.`,
      },
      { type: "h2", text: "La gran sorpresa: UPDATE no lee la foto" },
      {
        type: "p",
        text: `Los \`UPDATE\`, \`DELETE\` y los \`SELECT … FOR UPDATE\` no leen la foto: leen la versión más reciente confirmada y la **bloquean** hasta el final de tu transacción. Por eso, en una misma transacción, un \`SELECT\` y un \`UPDATE\` pueden ver valores distintos de la misma fila.`,
      },
      {
        type: "term",
        term: "Lectura con bloqueo",
        definition: `una lectura que trae el valor actual (no la foto) y bloquea esas filas para que nadie más las cambie hasta tu \`COMMIT\`. Se pide con \`FOR UPDATE\` o \`FOR SHARE\`.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Forma 1: leer con bloqueo, decidir y escribir
START TRANSACTION;
SELECT stock FROM entradas WHERE id = 7 FOR UPDATE;  -- la otra compra espera aquí
-- si stock > 0, la app sigue:
UPDATE entradas SET stock = stock - 1 WHERE id = 7;
COMMIT;

-- Forma 2: la condición dentro del UPDATE, y revisar filas afectadas
UPDATE entradas SET stock = stock - 1 WHERE id = 7 AND stock > 0;`,
      },
      {
        type: "p",
        text: `Con \`FOR UPDATE\`, la segunda compra espera a que la primera termine y después lee el stock real: 0. La forma 2 es todavía más simple: si el stock ya es 0, el \`UPDATE\` cambia 0 filas y tu app sabe que no hay lugar. Leer con un \`SELECT\` normal y escribir después es la receta de la **actualización perdida**.`,
      },
      {
        type: "try",
        prompt: `Un sistema de cupones hace \`SELECT usos FROM cupones WHERE codigo = 'VERANO'\`; si \`usos < 100\`, hace \`UPDATE cupones SET usos = usos + 1\`. En la promoción se usaron 130 veces. Reescríbelo para que nunca pase de 100.`,
        answer: `Con una sola sentencia condicional: \`UPDATE cupones SET usos = usos + 1 WHERE codigo = 'VERANO' AND usos < 100;\` y aplicar el descuento solo si cambió 1 fila. Otra opción es leer con \`FOR UPDATE\` dentro de una transacción antes de decidir.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Muchos equipos con mucha escritura concurrente configuran \`transaction_isolation = 'READ-COMMITTED'\`: hay menos bloqueos de huecos y menos deadlocks. Si te quedas en \`REPEATABLE READ\`, está bien; solo recuerda que la foto dura toda la transacción. Y evita transacciones largas: obligan a InnoDB a guardar versiones viejas durante más tiempo.`,
      },
      {
        type: "check",
        question: `Dos transacciones descuentan del mismo saldo con \`UPDATE cuentas SET saldo = saldo - 50 WHERE id = 1\`. ¿Se pierde alguno de los dos descuentos?`,
        options: [
          `Sí, porque las dos leen la foto con el saldo original y cada una guarda su propio resultado.`,
          `No: el \`UPDATE\` lee el valor actual y bloquea la fila; la segunda espera y resta sobre el resultado de la primera.`,
          `Depende de cuál termine primero: la que confirma última pisa el descuento de la otra.`,
        ],
        answer: 1,
        explanation: `El \`UPDATE\` hace una lectura con bloqueo del valor actual. La segunda transacción espera el \`COMMIT\` de la primera y resta sobre el saldo ya descontado. El problema aparece solo si calculas el nuevo saldo con un \`SELECT\` normal y lo escribes como número fijo.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Viste que los \`UPDATE\` bloquean filas y que otras transacciones esperan. A veces esperan demasiado, o dos transacciones se esperan mutuamente para siempre. En la próxima lección vas a ver cómo bloquea InnoDB por dentro y qué hacer con los deadlocks.`,
      },
    ],
    keyTakeaways: [
      `Con MVCC, un \`SELECT\` normal lee una foto y no bloquea a nadie.`,
      `En \`REPEATABLE READ\` (por defecto), la foto se toma en la primera lectura y dura toda la transacción.`,
      `\`UPDATE\`, \`DELETE\` y \`FOR UPDATE\` leen el valor actual y bloquean las filas.`,
      `Para «leer, decidir y escribir», usa \`FOR UPDATE\` o pon la condición dentro del \`UPDATE\`.`,
    ],
  },
];

export default lessons;
