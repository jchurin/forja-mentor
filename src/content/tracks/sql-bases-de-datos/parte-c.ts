import type { Lesson } from "../../types";

/**
 * SQL: final de "Cambiar datos sin romper nada" y "En producción" (lecciones 17–24).
 * Plan: docs/curriculum/sql-y-bases-de-datos-relacionales.md
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Cambiar datos sin romper nada ─────────────────────────────
  {
    slug: "sql-upsert-insertar-o-actualizar",
    title: "Upsert: insertar o actualizar en un paso",
    summary: "Escribe upserts con ON CONFLICT para insertar o actualizar en una sola sentencia y entiende por qué evitan duplicados cuando llegan pedidos a la vez.",
    skillId: "sql",
    level: "intermedio",
    minutes: 8,
    module: "Cambiar datos sin romper nada",
    objective: "escribir un upsert con `ON CONFLICT` y explicar por qué evita duplicados que un `SELECT` previo no evita.",
    blocks: [
      {
        type: "p",
        text: "Llega un camión con mercadería y el sistema de depósito tiene que actualizar el inventario: si el producto ya está, sumarle unidades; si es nuevo, crearlo. El código hace un `SELECT` para ver si existe y después un `UPDATE` o un `INSERT`. Funciona en las pruebas. En producción, de vez en cuando, aparece el mismo producto dos veces.",
      },
      {
        type: "term",
        term: "Condición de carrera",
        definition: "un error que aparece solo cuando dos operaciones ocurren casi al mismo tiempo y el resultado depende de cuál llega primero.",
      },
      {
        type: "diagram",
        caption: "Dos pedidos preguntan casi a la vez. Los dos ven que el producto no existe y los dos lo insertan.",
        layout: "flow",
        nodes: [
          { label: "Pedido A: SELECT", sub: "no existe" },
          { label: "Pedido B: SELECT", sub: "no existe (A aún no insertó)" },
          { label: "A: INSERT", sub: "crea el producto" },
          { label: "B: INSERT", sub: "lo crea otra vez", highlight: true },
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos personas que miran la misma heladera vacía y cada una sale a comprar leche. Las dos tenían razón al mirar, pero el resultado es doble leche. La solución no es mirar más rápido: es que la acción «comprar si falta» sea una sola, que nadie pueda partir al medio.",
      },
      { type: "h2", text: "Upsert: un solo paso atómico" },
      {
        type: "term",
        term: "Upsert",
        definition: "una sentencia que inserta una fila y, si ya existe una con la misma clave única, la actualiza. El nombre junta «update» e «insert».",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- PostgreSQL y SQLite
INSERT INTO inventario (sku, stock)
VALUES ('LIB-001', 3)
ON CONFLICT (sku) DO UPDATE
SET stock = inventario.stock + excluded.stock;`,
      },
      {
        type: "p",
        text: "La base intenta insertar. Si choca con la restricción única de `sku`, en lugar de dar error ejecuta el `DO UPDATE`. Dentro, `inventario.stock` es el valor que ya estaba guardado y `excluded.stock` es el que intentaste insertar. Todo pasa en una sola operación: no hay hueco entre mirar y escribir.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El upsert necesita una restricción `UNIQUE` o una clave primaria sobre la columna del `ON CONFLICT`. Sin ella, la base no tiene con qué detectar el choque y da error. La restricción es la que realmente impide el duplicado.",
      },
      {
        type: "check",
        question: "¿Por qué el upsert evita el duplicado y el `SELECT` seguido de `INSERT` no?",
        options: [
          "Porque el upsert es más rápido y termina antes de que llegue el segundo pedido, así nunca llegan a cruzarse.",
          "Porque se apoya en la restricción única: la base detecta el choque en el mismo momento de escribir.",
          "Porque el upsert bloquea toda la tabla mientras corre, y nadie más puede escribir en ella.",
        ],
        answer: 1,
        explanation: "No es cuestión de velocidad: entre el `SELECT` y el `INSERT` siempre hay un hueco. El upsert elimina ese hueco porque la verificación la hace la restricción única al escribir. No necesita bloquear la tabla entera.",
      },
      { type: "h2", text: "Variantes que vas a usar" },
      {
        type: "list",
        items: [
          "`ON CONFLICT (sku) DO NOTHING`: si ya existe, no hace nada. Útil para registrar algo una sola vez.",
          "Upsert desde otra tabla: `INSERT INTO ... SELECT ... ON CONFLICT ...`. Si la tabla de origen repite claves, agrúpala antes.",
          "MySQL usa otra forma: `INSERT ... ON DUPLICATE KEY UPDATE`.",
          "El estándar SQL define `MERGE`, disponible en PostgreSQL, SQL Server y Oracle.",
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Reposición en lote: un sku puede venir varias veces en "entrada"
INSERT INTO inventario (sku, stock)
SELECT sku, SUM(cantidad)
FROM entrada
WHERE true            -- en SQLite evita una ambigüedad con ON CONFLICT
GROUP BY sku
ON CONFLICT (sku) DO UPDATE
SET stock = inventario.stock + excluded.stock;`,
      },
      {
        type: "p",
        text: "El `GROUP BY` es importante: si el mismo `sku` llegara dos veces en la misma sentencia, PostgreSQL daría error por intentar actualizar la misma fila dos veces. Al agrupar primero, cada `sku` llega una vez con la suma de sus cantidades.",
      },
      {
        type: "try",
        prompt: "Una app registra la primera vez que cada usuario abre un curso, en `vistas (usuario_id, curso_id, primera_vez)` con `UNIQUE (usuario_id, curso_id)`. Si ya estaba registrada, no hay que tocar nada. Escribe la sentencia.",
        answer: "`INSERT INTO vistas (usuario_id, curso_id, primera_vez) VALUES (7, 42, CURRENT_TIMESTAMP) ON CONFLICT (usuario_id, curso_id) DO NOTHING;` `DO NOTHING` conserva la fecha original; un `DO UPDATE` la pisaría con la nueva.",
      },
      {
        type: "check",
        question: "Un upsert en `puntos_usuarios` suma puntos: `ON CONFLICT (usuario_id) DO UPDATE SET puntos = excluded.puntos`. Los usuarios se quejan de que pierden los puntos acumulados. ¿Qué está mal?",
        options: [
          "Debería ser `SET puntos = puntos_usuarios.puntos + excluded.puntos`, sumando lo guardado y lo nuevo.",
          "Falta un `DO NOTHING`, para que el upsert no pise la fila que ya existe.",
          "El `ON CONFLICT` debería ir sobre `puntos`, que es la columna que cambia en cada upsert.",
        ],
        answer: 0,
        explanation: "`excluded.puntos` es solo el valor nuevo. Asignarlo reemplaza lo acumulado. Para sumar hay que referirse al valor guardado con el nombre de la tabla, en este caso `puntos_usuarios.puntos`, y sumarle el nuevo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El upsert resuelve un caso puntual. Pero muchas operaciones tienen varios pasos que deben ocurrir juntos, como una transferencia entre dos cuentas. Para eso están las transacciones.",
      },
    ],
    keyTakeaways: [
      "Mirar con SELECT y después insertar deja un hueco donde dos pedidos simultáneos crean duplicados.",
      "Un upsert inserta o actualiza en un solo paso, apoyado en una restricción UNIQUE.",
      "En ON CONFLICT DO UPDATE, el nombre de la tabla es el valor guardado y excluded el que intentaste insertar.",
      "Si insertas desde otra tabla con claves repetidas, agrúpalas antes del upsert.",
    ],
    practice: ["sql-upsert-de-inventario"],
  },
  {
    slug: "sql-transacciones-y-acid",
    title: "Transacciones: todo o nada",
    summary: "Agrupa varios cambios en una transacción con BEGIN, COMMIT y ROLLBACK, entiende qué garantiza ACID y por qué conviene que sean cortas.",
    skillId: "sql",
    level: "intermedio",
    minutes: 8,
    module: "Cambiar datos sin romper nada",
    objective: "agrupar cambios en una transacción, deshacerlos si algo falla y explicar qué garantiza ACID.",
    blocks: [
      {
        type: "p",
        text: "Una billetera virtual transfiere 100 pesos de Ana a Beto. Son dos cambios: restar a Ana y sumar a Beto. El servidor resta a Ana y, justo en ese momento, se corta la luz. Al volver, Ana tiene 100 pesos menos y Beto no recibió nada. El dinero desapareció.",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de cambios que la base trata como uno solo: se aplican todos juntos o no se aplica ninguno.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un carrito de compras online. Agregas productos, cambias cantidades, quitas uno. Nada se cobra hasta que tocas «pagar». Si cierras la pestaña antes, no se cobra nada. `BEGIN` abre el carrito, `COMMIT` es pagar y `ROLLBACK` es vaciarlo.",
      },
      { type: "h2", text: "BEGIN, COMMIT y ROLLBACK" },
      {
        type: "code",
        lang: "sql",
        code: `BEGIN;

UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1 AND saldo >= 100;
-- la app comprueba que se actualizó exactamente 1 fila; si no, ROLLBACK
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;
INSERT INTO movimientos (origen, destino, importe) VALUES (1, 2, 100);

COMMIT;`,
      },
      {
        type: "p",
        text: "`BEGIN` abre la transacción. Los cambios que siguen quedan pendientes: los demás usuarios todavía no los ven. `COMMIT` los confirma todos juntos. Si algo falla en el medio, `ROLLBACK` deshace todo lo hecho desde el `BEGIN`. Y si el servidor se cae antes del `COMMIT`, la base hace ese `ROLLBACK` sola al reiniciar.",
      },
      {
        type: "p",
        text: "Fíjate en `AND saldo >= 100` en el primer `UPDATE`. Si Ana no tiene saldo suficiente, el `UPDATE` no afecta ninguna fila. Tu app lo ve en el número de filas afectadas y hace `ROLLBACK` en lugar de seguir.",
      },
      {
        type: "check",
        question: "Dentro de una transacción ejecutas los dos `UPDATE` de la transferencia y después el `INSERT` en `movimientos` falla por una restricción. Haces `ROLLBACK`. ¿Cómo quedan los saldos?",
        options: [
          "Ana con 100 menos y Beto con 100 más, porque los `UPDATE` sí funcionaron.",
          "Como estaban antes del `BEGIN`: el `ROLLBACK` deshace todo.",
          "Ana con 100 menos y Beto igual.",
        ],
        answer: 1,
        explanation: "Ese es el sentido de la transacción: todo o nada. Aunque los `UPDATE` se ejecutaron, nunca se confirmaron. El `ROLLBACK` vuelve todo al estado anterior al `BEGIN`.",
      },
      { type: "h2", text: "Qué garantiza ACID" },
      {
        type: "term",
        term: "ACID",
        definition: "las cuatro garantías de una transacción en una base relacional: atomicidad, consistencia, aislamiento y durabilidad. Es la sigla en inglés.",
      },
      {
        type: "compare",
        caption: "Las cuatro letras de ACID, aplicadas a la transferencia",
        columns: ["Qué significa", "En la transferencia"],
        rows: [
          { label: "Atomicidad", values: ["Todo o nada", "No puede restarse a Ana sin sumarse a Beto"] },
          { label: "Consistencia", values: ["Se respetan las reglas", "El CHECK saldo >= 0 nunca se viola"] },
          { label: "Aislamiento", values: ["Las transacciones no se pisan", "Otro usuario no ve la transferencia a medias"] },
          { label: "Durabilidad", values: ["Lo confirmado sobrevive", "Tras el COMMIT, un corte de luz no la borra"] },
        ],
      },
      {
        type: "p",
        text: "Si no escribes `BEGIN`, la mayoría de los motores trabajan en modo **autocommit**: cada sentencia es su propia transacción y se confirma sola. Eso está bien para un cambio de una sola sentencia, pero no para operaciones de varios pasos.",
      },
      {
        type: "try",
        prompt: "Al confirmar una compra hay que: crear el pedido, crear sus líneas y descontar el stock de cada producto. ¿Qué pasa si no usas una transacción y el descuento de stock falla en el tercer producto?",
        answer: "Quedaría un pedido creado con todas sus líneas, pero con el stock descontado solo en los dos primeros productos. El inventario ya no coincide con lo vendido. Con una transacción, el fallo hace `ROLLBACK` y no queda ni el pedido ni ningún descuento a medias.",
      },
      {
        type: "term",
        term: "Bloqueo",
        definition: "una marca que la base pone sobre las filas que una transacción está modificando. Otra transacción que quiera modificarlas tiene que esperar a que la primera termine.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Mantén las transacciones cortas. Mientras una transacción está abierta, retiene bloqueos sobre las filas que modificó y otros tienen que esperar. Nunca llames a un servicio externo, como una pasarela de pagos o un envío de email, en medio de una transacción: hazlo antes o después.",
      },
      {
        type: "p",
        text: "Para procesos largos por lotes existe `SAVEPOINT`: un punto intermedio dentro de la transacción al que puedes volver con `ROLLBACK TO SAVEPOINT nombre`, sin perder el resto. Sirve, por ejemplo, para saltear un registro inválido en una importación y seguir con los demás.",
      },
      {
        type: "check",
        question: "Un endpoint abre una transacción, descuenta el stock, llama a la pasarela de pagos (que a veces tarda 30 segundos) y recién ahí hace `COMMIT`. ¿Qué problema causa?",
        options: [
          "Ninguno, mientras el pago termine bien: el `COMMIT` final guarda todo junto y en el orden correcto.",
          "Las filas de stock quedan bloqueadas mientras espera, y otras compras del producto se frenan detrás.",
          "El `COMMIT` se hace dos veces si la pasarela responde tarde y el endpoint reintenta.",
        ],
        answer: 1,
        explanation: "La transacción abierta retiene los bloqueos durante toda la espera. Con tráfico, las compras se encolan y el sistema se vuelve lento o se cae. El pago va fuera de la transacción, con un estado intermedio como «pago pendiente».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La «I» de ACID, el aislamiento, tiene matices: no todas las bases aíslan igual por defecto. En la próxima lección vas a ver qué pasa cuando dos usuarios tocan los mismos datos a la vez y cómo evitar los errores más comunes.",
      },
    ],
    keyTakeaways: [
      "Una transacción agrupa cambios que se aplican todos juntos o ninguno.",
      "BEGIN abre, COMMIT confirma y ROLLBACK deshace todo lo hecho desde el BEGIN.",
      "ACID: atomicidad, consistencia, aislamiento y durabilidad.",
      "Las transacciones deben ser cortas y nunca esperar llamadas a servicios externos.",
    ],
  },
  {
    slug: "sql-concurrencia-y-bloqueos",
    title: "Concurrencia: cuando dos usuarios tocan lo mismo",
    summary: "Reconoce condiciones de carrera al leer y escribir, conoce los niveles de aislamiento y elige entre update condicional, FOR UPDATE o versiones.",
    skillId: "sql",
    level: "avanzado",
    minutes: 9,
    module: "Cambiar datos sin romper nada",
    objective: "reconocer una condición de carrera y elegir entre update condicional, `FOR UPDATE`, versión optimista o `SERIALIZABLE`.",
    blocks: [
      {
        type: "p",
        text: "Queda **una** entrada para un recital. Dos personas tocan «comprar» al mismo tiempo. El sistema lee `libres = 1` para las dos, las dos pasan la verificación y las dos reciben su entrada. Ahora hay `libres = -1` y dos personas con el mismo asiento. Cada transacción, sola, era correcta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en dos personas editando a la vez el mismo documento en dos computadoras, sin edición compartida. Cada una abre la versión del lunes, hace sus cambios y guarda. El que guarda último pisa el trabajo del otro sin enterarse. A esto se le llama **actualización perdida**.",
      },
      { type: "h2", text: "Qué ve cada transacción" },
      {
        type: "term",
        term: "Nivel de aislamiento",
        definition: "la configuración que decide cuánto ve una transacción de los cambios que otras hacen al mismo tiempo. Más aislamiento evita más errores, pero puede obligar a reintentar.",
      },
      {
        type: "compare",
        caption: "Niveles de aislamiento del estándar SQL, de menos a más estricto",
        columns: ["Qué evita", "Quién lo usa por defecto"],
        rows: [
          { label: "READ UNCOMMITTED", values: ["Casi nada: puede ver cambios sin confirmar", "Casi nadie"] },
          { label: "READ COMMITTED", values: ["Ver cambios sin confirmar", "PostgreSQL y SQL Server"] },
          { label: "REPEATABLE READ", values: ["Además, que una fila cambie si la relees", "MySQL con InnoDB"] },
          { label: "SERIALIZABLE", values: ["Todo: como si fueran de a una", "Se pide a propósito"] },
        ],
      },
      {
        type: "p",
        text: "Con `READ COMMITTED`, el nivel por defecto en PostgreSQL, el caso del recital puede pasar: las dos transacciones leen 1 antes de que la otra confirme. Muchos motores usan **MVCC**: cada transacción ve una foto consistente de los datos, y quien lee no frena a quien escribe. SQLite es más simple: permite una sola transacción de escritura a la vez.",
      },
      {
        type: "term",
        term: "MVCC",
        definition: "control de concurrencia con varias versiones: la base guarda versiones de cada fila para que cada transacción vea una foto consistente sin bloquear a las demás.",
      },
      {
        type: "check",
        question: "Dos empleados ajustan a la vez el stock de un producto que tiene 10. Uno lee 10 y guarda 8 (vendió 2); el otro lee 10 y guarda 15 (repuso 5). ¿Cuánto debería quedar y qué quedó?",
        options: [
          "Debería quedar 13 y quedó 15 u 8, según quién guardó último: una actualización perdida.",
          "Quedó 13, porque la base suma los cambios sola cuando dos personas editan la misma fila.",
          "La base rechaza el segundo cambio siempre.",
        ],
        answer: 0,
        explanation: "Cada uno calculó en su app a partir de un valor viejo y lo escribió entero. El último pisa al primero. La solución más simple es que la base haga la cuenta: `SET stock = stock - 2` y `SET stock = stock + 5`.",
      },
      { type: "h2", text: "Cuatro herramientas, de la más simple a la más general" },
      {
        type: "code",
        lang: "sql",
        code: `-- 1. Update condicional: la base verifica y escribe en un paso
UPDATE eventos SET libres = libres - 1
WHERE id = 9 AND libres > 0;          -- si afecta 0 filas: agotado

-- 2. Bloqueo pesimista: los demás esperan hasta tu COMMIT
BEGIN;
SELECT libres FROM eventos WHERE id = 9 FOR UPDATE;
-- ... la app decide ...
UPDATE eventos SET libres = libres - 1 WHERE id = 9;
COMMIT;`,
        caption: "FOR UPDATE existe en PostgreSQL, MySQL y Oracle; SQLite no lo necesita porque escribe de a una transacción.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Update condicional:** la opción por defecto. La condición `libres > 0` se evalúa al escribir y miras cuántas filas afectó.",
          "**FOR UPDATE:** bloquea las filas leídas hasta el `COMMIT`. Úsalo cuando la decisión necesita lógica de la app.",
          "**Versión optimista:** una columna `version`; `UPDATE ... SET version = version + 1 WHERE id = 5 AND version = 3`. Si afecta 0 filas, alguien se adelantó: recarga y reintenta.",
          "**SERIALIZABLE:** la base detecta los conflictos y aborta una transacción con un error que tu código debe reintentar.",
        ],
      },
      {
        type: "p",
        text: "Recuerda también las restricciones: un `UNIQUE (evento_id, asiento)` hace imposible vender dos veces el mismo asiento, pase lo que pase en el código. La segunda transacción falla y tu app le muestra un mensaje al usuario.",
      },
      {
        type: "try",
        prompt: "Una app de turnos médicos permite que dos pacientes reserven el mismo horario a la vez. ¿Qué dos defensas combinarías y por qué?",
        answer: "Una restricción `UNIQUE (medico_id, horario)` en la tabla de turnos, que hace imposible el doble turno aunque el código falle. Y un `INSERT` directo que, si choca con la restricción, se traduce en «ese horario ya no está disponible». No hace falta un `SELECT` previo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un **deadlock** ocurre cuando dos transacciones esperan cada una un bloqueo que tiene la otra. La base lo detecta y aborta una de las dos. Para que pase menos, accede a las filas siempre en el mismo orden, por ejemplo por `id` ascendente, y prepara tu código para reintentar la transacción abortada.",
      },
      {
        type: "check",
        question: "Usas la versión optimista para editar un artículo. Al guardar, el `UPDATE ... WHERE id = 5 AND version = 3` afecta 0 filas. ¿Qué significa?",
        options: [
          "Que el artículo fue borrado seguro, porque un `UPDATE` que afecta 0 filas solo pasa así.",
          "Que otra persona guardó cambios después de que lo abriste: hay que recargar y decidir qué hacer.",
          "Que la base está caída o no respondió a tiempo.",
        ],
        answer: 1,
        explanation: "La versión subió a 4 cuando el otro guardó, así que tu condición `version = 3` ya no se cumple. En lugar de pisar su trabajo, tu app avisa del conflicto y recarga. Podría también estar borrado, por eso conviene revisar antes de reintentar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus datos ya son correctos aunque haya mucha gente a la vez. Ahora toca que sean rápidos: en la próxima lección vas a ver cómo un índice convierte una búsqueda de segundos en milisegundos.",
      },
    ],
    keyTakeaways: [
      "Leer, decidir en la app y escribir deja un hueco donde dos transacciones se pisan.",
      "El nivel de aislamiento decide cuánto ve cada transacción; PostgreSQL usa READ COMMITTED por defecto.",
      "Primero intenta un update condicional o una restricción UNIQUE; después FOR UPDATE, versiones o SERIALIZABLE con reintentos.",
      "Los deadlocks se reducen accediendo a las filas siempre en el mismo orden y reintentando.",
    ],
  },

  // ───────────────────────────── En producción ─────────────────────────────
  {
    slug: "sql-indices-como-funcionan",
    title: "Índices: cómo encontrar rápido",
    summary: "Qué es un índice B-tree, cuándo lo usa la base, cómo ordenar las columnas de un índice compuesto y qué cuesta tener demasiados.",
    skillId: "sql",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "decidir qué índice crear para una consulta, incluido el orden de un índice compuesto.",
    blocks: [
      {
        type: "p",
        text: "La pantalla «Mis pedidos» de la tienda tardaba 20 milisegundos cuando había mil pedidos. Hoy hay cinco millones y tarda cuatro segundos. La consulta es la misma: `WHERE cliente_id = 42`. El problema es que, para encontrar los pedidos del cliente 42, la base revisa los cinco millones uno por uno.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el índice alfabético al final de un libro de cocina. Para encontrar «empanadas» no lees las 400 páginas: vas al índice, que está ordenado, y salta a la página 87. Un índice de base de datos es eso: una lista ordenada de valores que dice dónde está cada fila.",
      },
      {
        type: "term",
        term: "Índice",
        definition: "una estructura aparte, ordenada por una o más columnas, que la base usa para encontrar filas sin recorrer toda la tabla.",
      },
      { type: "h2", text: "Crear un índice" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);

-- Ahora esta consulta salta directo a los pedidos del cliente 42
SELECT id, total FROM pedidos WHERE cliente_id = 42;`,
      },
      {
        type: "term",
        term: "B-tree",
        definition: "el tipo de índice por defecto en casi todos los motores: un árbol ordenado, ancho y poco profundo. Con millones de filas, llega a cualquier valor en pocos pasos.",
      },
      {
        type: "p",
        text: "Como el B-tree mantiene los valores ordenados, sirve para mucho más que la igualdad: rangos (`creado_en >= '2026-01-01'`), prefijos (`LIKE 'Ana%'`) y también para devolver filas ya ordenadas, sin que la base tenga que ordenarlas después.",
      },
      {
        type: "check",
        question: "Tienes un índice sobre `email`. ¿Cuál de estas consultas **no** puede aprovecharlo para buscar?",
        options: [
          "`WHERE email = 'ana@mail.com'`",
          "`WHERE email LIKE 'ana%'`",
          "`WHERE email LIKE '%@mail.com'`",
        ],
        answer: 2,
        explanation: "El índice está ordenado desde el principio del texto, como un diccionario. Puedes buscar todo lo que empieza con «ana», pero no lo que termina en «@mail.com»: eso obliga a revisar todo. Para búsquedas así existen índices de texto completo.",
      },
      { type: "h2", text: "Índices de varias columnas" },
      {
        type: "p",
        text: "Un índice sobre `(cliente_id, creado_en)` está ordenado primero por cliente y, dentro de cada cliente, por fecha. Es como una guía telefónica ordenada por apellido y después por nombre: encuentras rápido a todos los «Pérez», y entre ellos a «Pérez, Ana». Pero buscar a todas las «Ana» de cualquier apellido no se beneficia del orden.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE INDEX idx_pedidos_cliente_fecha ON pedidos (cliente_id, creado_en);

-- Lo aprovechan:
SELECT * FROM pedidos WHERE cliente_id = 42 ORDER BY creado_en DESC LIMIT 10;
SELECT * FROM pedidos WHERE cliente_id = 42 AND creado_en >= '2026-06-01';
-- No lo aprovecha bien (falta la primera columna):
SELECT * FROM pedidos WHERE creado_en >= '2026-06-01';`,
      },
      {
        type: "list",
        items: [
          "**Regla del prefijo:** el índice sirve si la consulta usa sus columnas desde la primera, en orden.",
          "**Igualdad primero, rango después:** `(cliente_id, creado_en)` y no al revés, para «cliente 42 desde junio».",
          "**Selectividad:** un índice rinde cuando el filtro deja pocas filas. Sobre una columna con dos valores, como `activo`, casi nunca ayuda.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si aplicas una función a la columna, el índice deja de servir: `WHERE lower(email) = 'ana@mail.com'` o `WHERE DATE(creado_en) = '2026-03-15'` recorren toda la tabla. Reescribe la fecha como un rango, o crea un índice sobre la expresión: `CREATE INDEX ... ON clientes (lower(email))`.",
      },
      {
        type: "try",
        prompt: "La consulta más usada de una app de delivery es: pedidos de un `restaurante_id` con `estado = 'pendiente'`, ordenados por `creado_en`. ¿Qué índice crearías?",
        answer: "`CREATE INDEX idx_pedidos_rest_estado_fecha ON pedidos (restaurante_id, estado, creado_en);` Las dos columnas de igualdad van primero y la de orden al final. Así la base salta directo a los pendientes de ese restaurante y los lee ya ordenados.",
      },
      { type: "h2", text: "Lo que cuestan" },
      {
        type: "p",
        text: "Los índices no son gratis. Ocupan espacio y cada `INSERT`, `UPDATE` o `DELETE` tiene que actualizar todos los índices de la tabla. Una tabla con quince índices lee rápido y escribe lento. Crea los índices que tus consultas reales necesitan, revisa periódicamente cuáles no se usan y bórralos.",
      },
      {
        type: "check",
        question: "¿Qué columna de `lineas_pedido` conviene indexar casi siempre, aunque nadie la busque directamente?",
        options: [
          "`cantidad`, porque se suma en muchos reportes y los índices aceleran el `SUM`.",
          "`pedido_id`, la clave foránea usada en joins y en borrados en cascada.",
          "Ninguna: las claves foráneas ya tienen índice siempre.",
        ],
        answer: 1,
        explanation: "Las claves foráneas se usan en casi todos los joins, y al borrar un pedido la base busca sus líneas por `pedido_id`. PostgreSQL no crea ese índice automáticamente; MySQL con InnoDB sí. Revísalo en tu motor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Cómo sabes si la base usa tu índice? No se adivina: se le pregunta. En la próxima lección vas a leer planes de ejecución y conocer otras causas comunes de lentitud.",
      },
    ],
    keyTakeaways: [
      "Un índice es una estructura ordenada que evita recorrer toda la tabla para encontrar filas.",
      "El B-tree sirve para igualdad, rangos, prefijos y para devolver filas ya ordenadas.",
      "En un índice compuesto importa el orden: columnas de igualdad primero, rango u orden después.",
      "Aplicar una función a la columna anula el índice, y cada índice extra hace más lentas las escrituras.",
    ],
  },
  {
    slug: "sql-planes-de-ejecucion-y-rendimiento",
    title: "Planes de ejecución y consultas rápidas",
    summary: "Lee un plan con EXPLAIN, detecta recorridos completos y estimaciones erróneas, usa índices parciales y de cobertura y pagina sin OFFSET.",
    skillId: "sql",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "leer un plan con `EXPLAIN`, detectar las causas típicas de lentitud y paginar listados grandes sin `OFFSET`.",
    blocks: [
      {
        type: "p",
        text: "Creaste un índice para la pantalla de pedidos, pero sigue lenta. ¿La base lo está usando? ¿El problema es otro? Cambiar cosas al azar y medir a ojo es la forma más lenta de mejorar. La base puede decirte exactamente qué hace con tu consulta.",
      },
      {
        type: "term",
        term: "Plan de ejecución",
        definition: "la receta que la base elige para resolver una consulta: qué índices usa, en qué orden lee las tablas y cómo las une.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el GPS antes de un viaje. Te muestra la ruta elegida, cuánto estima que tardarás y por dónde pasa. Si ves que te manda por un camino de tierra, sabes dónde está el problema antes de salir. `EXPLAIN` es pedirle a la base que te muestre su ruta.",
      },
      { type: "h2", text: "Pedir el plan" },
      {
        type: "code",
        lang: "sql",
        code: `-- PostgreSQL: ejecuta la consulta y muestra el plan con tiempos reales
EXPLAIN ANALYZE
SELECT id, total
FROM pedidos
WHERE cliente_id = 42
ORDER BY creado_en DESC
LIMIT 10;

-- SQLite: EXPLAIN QUERY PLAN SELECT ...`,
      },
      {
        type: "p",
        text: "`EXPLAIN` solo muestra el plan que la base piensa usar. `EXPLAIN ANALYZE`, en PostgreSQL y MySQL, además ejecuta la consulta y muestra cuántas filas pasaron por cada paso y cuánto tardó. Ojo: como la ejecuta de verdad, no lo uses con un `DELETE` o un `UPDATE` fuera de una transacción que vayas a deshacer.",
      },
      {
        type: "compare",
        caption: "Señales en un plan y qué suelen significar",
        columns: ["Lo que ves", "Qué suele pasar"],
        rows: [
          { label: "Recorrido completo", values: ["`Seq Scan` o `SCAN pedidos` en tabla grande", "Falta un índice o una función lo anula"] },
          { label: "Estimación errónea", values: ["Estima 10 filas y salen 500.000", "Estadísticas viejas: ejecuta `ANALYZE`"] },
          { label: "Ordenamiento caro", values: ["`Sort` o `USE TEMP B-TREE`", "Un índice con ese orden lo evitaría"] },
          { label: "Bucle anidado enorme", values: ["`Nested Loop` con millones de vueltas", "Falta un índice en la columna del join"] },
        ],
      },
      {
        type: "check",
        question: "El plan de `WHERE DATE(creado_en) = '2026-03-15'` muestra un recorrido completo, aunque hay índice sobre `creado_en`. ¿Qué haces?",
        options: [
          "Crear un segundo índice idéntico sobre `creado_en`, porque el primero no alcanza.",
          "Reescribir como rango: `creado_en >= '2026-03-15' AND creado_en < '2026-03-16'`.",
          "Agregar `LIMIT 1000` para que lea menos.",
        ],
        answer: 1,
        explanation: "La función `DATE()` sobre la columna impide usar el índice. El rango pide lo mismo sin tocar la columna, y la base puede saltar directo a ese día. Repetir el índice no cambia nada.",
      },
      { type: "h2", text: "Índices más finos" },
      {
        type: "code",
        lang: "sql",
        code: `-- Parcial: indexa solo lo que se consulta (PostgreSQL y SQLite)
CREATE INDEX idx_trabajos_pendientes
  ON trabajos (programado_para)
  WHERE estado = 'pendiente';

-- De cobertura: la consulta se responde sin leer la tabla (PostgreSQL)
CREATE INDEX idx_pedidos_cliente_cubre
  ON pedidos (cliente_id, creado_en) INCLUDE (total);`,
      },
      {
        type: "p",
        text: "Un índice **parcial** guarda solo las filas que cumplen una condición: si de diez millones de trabajos solo mil están pendientes, el índice es diminuto y rapidísimo. Un índice de **cobertura** contiene todas las columnas que pide la consulta, así que la base responde leyendo solo el índice.",
      },
      { type: "h2", text: "Paginar sin OFFSET y evitar el N+1" },
      {
        type: "p",
        text: "`LIMIT 20 OFFSET 100000` parece barato, pero la base tiene que leer y descartar 100.000 filas para llegar a la página. Cuanto más lejos, más lento. La alternativa es la **paginación por cursor**: recuerdas la última fila que mostraste y pides las siguientes.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Página siguiente después del artículo (fecha '2026-11-03 10:00', id 981)
SELECT id, titulo, creado_en
FROM articulos
WHERE (creado_en, id) < ('2026-11-03 10:00:00', 981)
ORDER BY creado_en DESC, id DESC
LIMIT 20;`,
        caption: "Con un índice en (creado_en, id), cada página cuesta lo mismo. El id desempata filas con la misma fecha.",
      },
      {
        type: "term",
        term: "Problema N+1",
        definition: "cuando el código hace una consulta para traer una lista y después una consulta más por cada elemento. Con 100 pedidos, 101 consultas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El N+1 es la causa de lentitud más común en apps reales, y no aparece en ningún plan: cada consulta es rápida, pero son cientos. Suele esconderse en un ORM que carga relaciones de a una. La solución es traer los datos relacionados en una sola consulta con `JOIN` o con `WHERE pedido_id IN (...)`.",
      },
      {
        type: "try",
        prompt: "La pantalla de un blog muestra 50 artículos, y para cada uno el nombre de su autor. Los logs muestran 51 consultas por cada visita. ¿Qué está pasando y cómo lo arreglas?",
        answer: "Es un N+1: una consulta trae los 50 artículos y después hay una consulta por artículo para buscar su autor. Se arregla con un `JOIN` entre artículos y autores en una sola consulta, o pidiendo todos los autores juntos con `WHERE id IN (...)`. En un ORM, activando la carga anticipada de la relación.",
      },
      {
        type: "check",
        question: "Mides una consulta con 100 filas de prueba y es instantánea. ¿Qué te garantiza eso para producción, donde hay 20 millones?",
        options: [
          "Que también será rápida, porque el plan que elige la base no cambia con la cantidad de filas de la tabla.",
          "Poco: con más datos la base puede elegir otro plan, y un recorrido completo que hoy no se nota mañana tarda mucho.",
          "Que hay que agregar índices a todas las columnas antes de subir, por las dudas.",
        ],
        answer: 1,
        explanation: "El plan depende del tamaño y la distribución de los datos. Con 100 filas, recorrer la tabla entera es lo más rápido. Mide con volúmenes realistas y con `EXPLAIN ANALYZE` antes de dar algo por rápido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes hacer consultas rápidas. La próxima lección es sobre guardar lógica dentro de la base: vistas, vistas materializadas, procedimientos y triggers, y cuándo conviene o no usarlos.",
      },
    ],
    keyTakeaways: [
      "EXPLAIN muestra el plan elegido; EXPLAIN ANALYZE además lo ejecuta y muestra tiempos y filas reales.",
      "Busca recorridos completos, estimaciones muy erradas, ordenamientos caros y joins sin índice.",
      "Los índices parciales indexan solo lo que importa y los de cobertura evitan leer la tabla.",
      "Pagina con cursor en lugar de OFFSET grande, y elimina el N+1 trayendo datos relacionados en una consulta.",
    ],
  },
  {
    slug: "sql-vistas-procedimientos-y-triggers",
    title: "Vistas, procedimientos y triggers",
    summary: "Guarda consultas como vistas, acelera reportes con vistas materializadas y decide cuándo un procedimiento o un trigger ayuda y cuándo estorba.",
    skillId: "sql",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "decidir cuándo guardar una consulta como vista, cuándo materializarla y cuándo un trigger ayuda o estorba.",
    blocks: [
      {
        type: "p",
        text: "La tienda dejó de borrar clientes: ahora los marca con una fecha en `eliminado_en`, para poder recuperarlos. El problema es que cada consulta del sistema tiene que acordarse de filtrar `eliminado_en IS NULL`. Alguien se olvida en un reporte y aparecen clientes «borrados». ¿Cómo evitas repetir el mismo filtro en cien lugares?",
      },
      {
        type: "term",
        term: "Vista",
        definition: "una consulta guardada con nombre que se usa como si fuera una tabla. No guarda datos propios: cada vez que la consultas, la base ejecuta su definición.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un filtro guardado en tu correo, como «facturas sin leer». No es otra bandeja con copias de los mails: es una forma de mirar la bandeja de entrada. Si llega un mail nuevo, aparece solo. Una vista es eso: una ventana con filtro sobre tablas reales.",
      },
      { type: "h2", text: "Vistas: consultas con nombre" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE VIEW clientes_vivos AS
SELECT id, nombre, email, creado_en
FROM clientes
WHERE eliminado_en IS NULL;

-- El email solo es único entre los no eliminados
CREATE UNIQUE INDEX uq_clientes_email_vivos
  ON clientes (email) WHERE eliminado_en IS NULL;

SELECT nombre FROM clientes_vivos WHERE email = 'ana@mail.com';`,
      },
      {
        type: "p",
        text: "Este patrón se llama **borrado lógico**: en lugar de borrar la fila, la marcas. Las consultas usan la vista y nadie tiene que recordar el filtro. El índice único parcial permite que un cliente se dé de baja y otro se registre después con el mismo email.",
      },
      {
        type: "p",
        text: "Las vistas también sirven de barrera de seguridad: puedes darle permiso al equipo de análisis sobre una vista sin columnas sensibles, y no sobre la tabla original. Las vistas simples, de una sola tabla y sin agregaciones, suelen aceptar `UPDATE` y el cambio llega a la tabla base.",
      },
      {
        type: "check",
        question: "Un cliente se dio de baja por borrado lógico y pide, por ley, que se eliminen sus datos personales. ¿Alcanza con que no aparezca en la vista `clientes_vivos`?",
        options: [
          "Sí, porque nadie de la app puede verlo a través de la vista, y eso equivale a haberlo eliminado.",
          "No: sus datos siguen guardados en la tabla. Hay que borrarlos o anonimizarlos de verdad.",
          "Sí, si además se le cambia el email por uno falso para que no lo contacten.",
        ],
        answer: 1,
        explanation: "El borrado lógico oculta, no elimina. Los datos siguen en la tabla, en las copias de seguridad y al alcance de cualquiera con acceso a la tabla. Para pedidos de eliminación de datos personales hace falta un borrado real o una anonimización.",
      },
      { type: "h2", text: "Vistas materializadas: guardar el resultado" },
      {
        type: "term",
        term: "Vista materializada",
        definition: "una vista que sí guarda su resultado en disco. Se lee tan rápido como una tabla, pero sus datos quedan congelados hasta que la refrescas.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- PostgreSQL
CREATE MATERIALIZED VIEW ventas_diarias AS
SELECT date_trunc('day', creado_en) AS dia, SUM(total) AS ventas
FROM pedidos
GROUP BY 1;

CREATE UNIQUE INDEX ON ventas_diarias (dia);
-- Refresca sin bloquear lecturas (necesita el índice único)
REFRESH MATERIALIZED VIEW CONCURRENTLY ventas_diarias;`,
      },
      {
        type: "p",
        text: "Son ideales para dashboards con agregados costosos que pueden tener unos minutos de atraso. El refresco se programa, por ejemplo, cada diez minutos. MySQL y SQLite no las tienen: se imitan con una tabla común que un proceso programado recalcula.",
      },
      { type: "h2", text: "Procedimientos y triggers" },
      {
        type: "p",
        text: "Los motores grandes permiten escribir **funciones** y **procedimientos almacenados**: programas que viven dentro de la base, en lenguajes como PL/pgSQL o T-SQL. Ahorran viajes de red, pero son más difíciles de versionar, testear y depurar. El criterio habitual: la lógica de negocio va en la app; en la base, lo que protege la integridad.",
      },
      {
        type: "term",
        term: "Trigger",
        definition: "código que la base ejecuta sola antes o después de un `INSERT`, `UPDATE` o `DELETE` en una tabla.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- SQLite: registrar cada cambio de precio
CREATE TRIGGER auditar_precio
AFTER UPDATE OF precio ON productos
WHEN OLD.precio IS NOT NEW.precio
BEGIN
  INSERT INTO historial_precios (producto_id, antes, despues)
  VALUES (NEW.id, OLD.precio, NEW.precio);
END;`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los triggers son lógica invisible: quien lee el código de la app no sabe que un `UPDATE` dispara otras escrituras. Úsalos para cosas acotadas como auditoría, documéntalos, evita triggers que disparan otros triggers y nunca llames servicios externos desde ellos.",
      },
      {
        type: "try",
        prompt: "Para cada caso, elige vista, vista materializada o trigger: (1) un dashboard que suma millones de ventas y puede tener 15 minutos de atraso; (2) que soporte no vea los emails de los clientes; (3) guardar quién cambió cada precio.",
        answer: "(1) Vista materializada, refrescada cada 15 minutos. (2) Vista sin la columna de email, con permisos sobre la vista y no sobre la tabla. (3) Un trigger de auditoría, o el mismo registro desde la app si todos los cambios pasan por ella.",
      },
      {
        type: "check",
        question: "Un trigger en `pedidos` llama a la API de envíos cada vez que se inserta un pedido. Un día la API tarda 20 segundos. ¿Qué pasa?",
        options: [
          "Nada: el trigger corre aparte del `INSERT`, en segundo plano, y el pedido se guarda al instante.",
          "Cada `INSERT` de pedido espera esos 20 segundos, con su transacción abierta y sus bloqueos.",
          "La base cancela el trigger y sigue.",
        ],
        answer: 1,
        explanation: "El trigger corre dentro de la misma transacción que el `INSERT`. Si espera, la transacción espera, y con ella todos los que necesitan esas filas. Las llamadas externas van en la app, idealmente en una cola de tareas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Una base rápida y bien diseñada todavía puede caer por un solo descuido en el código de la app. En la próxima lección vas a ver la inyección SQL, la vulnerabilidad más conocida de las bases de datos, y cómo cerrarle la puerta.",
      },
    ],
    keyTakeaways: [
      "Una vista es una consulta con nombre sin datos propios: centraliza filtros y limita qué columnas se ven.",
      "El borrado lógico se apoya en una vista y en índices únicos parciales, pero no elimina los datos personales.",
      "Una vista materializada guarda el resultado y se refresca; ideal para agregados costosos.",
      "Procedimientos y triggers acercan la lógica a los datos a costa de visibilidad: úsalos para integridad y auditoría.",
    ],
  },
  {
    slug: "sql-inyeccion-sql-y-seguridad",
    title: "Inyección SQL y seguridad de la base",
    summary: "Reconoce código vulnerable a inyección SQL, corrígelo con consultas parametrizadas y protege la base con mínimo privilegio y aislamiento.",
    skillId: "sql",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "reconocer código vulnerable a inyección SQL, corregirlo con consultas parametrizadas y aplicar mínimo privilegio.",
    blocks: [
      {
        type: "p",
        text: "Un formulario de login recibe el email y el código arma la consulta pegando el texto: `WHERE email = '` + lo que escribió el usuario + `'`. Alguien escribe en el campo `' OR '1'='1` y entra sin contraseña. Con una variante, podría leer toda la tabla de usuarios o borrarla.",
      },
      {
        type: "term",
        term: "Inyección SQL",
        definition: "un ataque en el que un usuario mete código SQL dentro de un dato, y la app lo ejecuta porque armó la consulta pegando textos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina un formulario en papel que dice «Autorizo a pagar a: ____». Si alguien escribe en la línea «Juan, y también vaciar la cuenta», y el banco lee la hoja completa como una orden, ejecuta las dos cosas. El problema no es lo que escribió, sino que el banco no distinguió el dato de la orden.",
      },
      { type: "h2", text: "Cómo funciona el ataque" },
      {
        type: "code",
        lang: "python",
        code: `# VULNERABLE: nunca armes SQL pegando datos del usuario
email = request.form["email"]
sql = f"SELECT id, nombre FROM usuarios WHERE email = '{email}'"
cursor.execute(sql)

# Si envían:  ' OR '1'='1
# la base recibe:
# SELECT id, nombre FROM usuarios WHERE email = '' OR '1'='1'`,
      },
      {
        type: "p",
        text: "La comilla que escribe el atacante cierra el texto antes de tiempo, y lo que sigue se interpreta como SQL. `'1'='1'` siempre es verdadero, así que la consulta devuelve todos los usuarios. Con la misma idea se puede usar `UNION SELECT` para leer otras tablas.",
      },
      { type: "h2", text: "La defensa: consultas parametrizadas" },
      {
        type: "term",
        term: "Consulta parametrizada",
        definition: "una consulta en la que el texto SQL lleva marcadores, como `?` o `$1`, y los valores viajan aparte. La base nunca los interpreta como código.",
      },
      {
        type: "code",
        lang: "python",
        code: `# Python con sqlite3 (psycopg usa %s en lugar de ?)
cursor.execute(
    "SELECT id, nombre FROM usuarios WHERE email = ?",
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
        type: "p",
        text: "El texto de la consulta es fijo: lo escribiste tú. El email llega por separado, como dato. Aunque contenga comillas o palabras como `OR`, la base lo compara como texto y punto. Los ORM usan parámetros en sus métodos normales; el riesgo vuelve si usas sus métodos de SQL crudo pegando textos.",
      },
      {
        type: "check",
        question: "¿Cuál de estas líneas en Python es segura?",
        options: [
          "`cursor.execute(f\"SELECT * FROM productos WHERE id = {id}\")`",
          "`cursor.execute(\"SELECT * FROM productos WHERE id = ?\", (id,))`",
          "`cursor.execute(\"SELECT * FROM productos WHERE id = '\" + id.replace(\"'\", \"\") + \"'\")`",
        ],
        answer: 1,
        explanation: "Solo la segunda separa el código del dato. La primera pega el valor sin control. La tercera intenta limpiar comillas a mano: depende de no olvidarse nunca y de detalles del motor, y no es una defensa fiable.",
      },
      {
        type: "p",
        text: "Los parámetros sirven para **valores**, no para nombres de tabla o columna ni para `ASC`/`DESC`. Si el usuario elige por qué columna ordenar, compara lo que pide contra una lista fija definida en tu código, y usa solo lo que tú escribiste.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `const COLUMNAS = { fecha: "creado_en", total: "total" } as const;

function ordenarPor(clave: string, desc: boolean): string {
  const columna = COLUMNAS[clave as keyof typeof COLUMNAS] ?? "creado_en";
  return \`ORDER BY \${columna} \${desc ? "DESC" : "ASC"}, id\`;
}`,
        caption: "El usuario elige una clave; el SQL solo contiene textos que escribiste tú.",
      },
      { type: "h2", text: "Defensa en profundidad" },
      {
        type: "p",
        text: "Los parámetros cierran la puerta principal. Las demás capas limitan el daño si algo falla, porque en un sistema grande algo siempre termina fallando.",
      },
      {
        type: "list",
        items: [
          "**Mínimo privilegio:** la app se conecta con un usuario que solo lee y escribe sus tablas; nada de permisos para `DROP`. Las migraciones usan otro usuario.",
          "**Secretos fuera del código:** la contraseña de la base va en variables de entorno o un gestor de secretos, nunca en el repositorio.",
          "**Red privada y cifrado:** la base no se expone a internet y la conexión usa TLS.",
          "**Errores discretos:** el usuario nunca ve el mensaje de error de la base, que revela tablas y columnas.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "En apps donde varias empresas comparten las mismas tablas, separadas por una columna `tenant_id`, PostgreSQL ofrece **Row Level Security**: una política que filtra sola las filas de cada empresa. Es una segunda barrera por si una consulta olvida el `WHERE tenant_id = ...`.",
      },
      {
        type: "try",
        prompt: "Revisas este código: `db.query(\"SELECT * FROM pedidos WHERE estado = '\" + req.query.estado + \"' ORDER BY \" + req.query.orden)`. Hay dos problemas. ¿Cómo arreglas cada uno?",
        answer: "El estado es un valor: va como parámetro (`WHERE estado = $1` con `[req.query.estado]`). El orden es un nombre de columna y no se puede parametrizar: se valida contra una lista fija de columnas permitidas y, si no está, se usa una por defecto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Agrega a tu CI un analizador estático, como Semgrep o CodeQL, con reglas que detecten SQL armado con concatenación o interpolación. Es barato y atrapa el error antes de la revisión humana.",
      },
      {
        type: "check",
        question: "La app usa consultas parametrizadas en todo el código, pero se conecta con el usuario administrador de la base. ¿Por qué igual conviene cambiarlo?",
        options: [
          "Porque el usuario administrador hace las consultas más lentas al revisar permisos extra en cada operación.",
          "Porque si se cuela una inyección o se filtran las credenciales, el atacante tendría permisos para todo, incluso borrar tablas.",
          "No hace falta: con consultas parametrizadas ya no hay ningún riesgo, use el usuario que use.",
        ],
        answer: 1,
        explanation: "La defensa en profundidad parte de suponer que una capa puede fallar: un método crudo olvidado, una dependencia vulnerable, una contraseña filtrada. Con mínimo privilegio, el daño posible queda acotado a lo que la app necesita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Falta la última pieza para trabajar en equipo: cambiar el esquema de una base que está en uso sin cortar el servicio, testear tus consultas y conocer los errores más comunes antes de cometerlos.",
      },
    ],
    keyTakeaways: [
      "La inyección SQL ocurre al armar consultas pegando datos del usuario en el texto SQL.",
      "Las consultas parametrizadas envían los valores aparte y son la defensa principal.",
      "Nombres de columna y direcciones de orden no se parametrizan: valídalos con una lista fija.",
      "Mínimo privilegio, secretos fuera del código, red privada y errores discretos limitan el daño si algo falla.",
    ],
  },
  {
    slug: "sql-migraciones-y-testing-en-equipo",
    title: "Migraciones, tests y errores comunes en equipo",
    summary: "Cambia el esquema en producción sin cortar el servicio con expandir y contraer, testea tus consultas con datos reales y evita los errores típicos.",
    skillId: "sql",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "cambiar un esquema en producción sin cortar el servicio, testear tus consultas y evitar los errores más comunes.",
    blocks: [
      {
        type: "p",
        text: "Hay que renombrar la columna `nombre` de `clientes` a `nombre_completo`. Ejecutas el `ALTER TABLE` y en ese mismo instante la versión de la app que está corriendo empieza a fallar: busca una columna que ya no existe. Mientras se despliega el código nuevo, la tienda está caída.",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un archivo con un cambio de esquema (crear una tabla, agregar una columna) que se guarda en el repositorio y se aplica en orden en cada entorno.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en cambiar las vías de un tren mientras siguen pasando trenes. No levantas la vía vieja y después pones la nueva: construyes la nueva al lado, desvías los trenes de a poco y recién cuando nadie usa la vieja, la sacas. Así se cambia un esquema en producción.",
      },
      { type: "h2", text: "Migraciones versionadas" },
      {
        type: "p",
        text: "Los cambios de esquema nunca se hacen a mano en la consola de producción. Se escriben como migraciones numeradas que viajan con el código, se revisan como cualquier otro cambio de código y se aplican igual en tu computadora, en pruebas y en producción. Herramientas como Flyway, Liquibase, Alembic, Prisma Migrate o las de tu framework llevan la cuenta de cuáles se aplicaron.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- migraciones/0042_agregar_nombre_completo.sql  (paso «expandir»)
ALTER TABLE clientes ADD COLUMN nombre_completo TEXT;

-- Relleno: un script que se repite hasta que afecte 0 filas
UPDATE clientes
SET nombre_completo = nombre
WHERE id IN (SELECT id FROM clientes
             WHERE nombre_completo IS NULL
             LIMIT 5000);`,
      },
      {
        type: "h2",
        text: "Expandir y contraer",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Expandir:** agrega la columna nueva, que acepta `NULL`. No renombres ni borres nada todavía.",
          "**Escribir en las dos:** despliega código que guarda en la columna vieja y en la nueva.",
          "**Rellenar:** copia los datos viejos por lotes pequeños, para no bloquear la tabla.",
          "**Leer de la nueva:** despliega código que ya solo usa `nombre_completo`.",
          "**Contraer:** cuando nada usa `nombre`, bórrala en una migración posterior.",
        ],
      },
      {
        type: "check",
        question: "¿Por qué el relleno se hace por lotes de 5.000 filas y no con un solo `UPDATE` de toda la tabla?",
        options: [
          "Porque un `UPDATE` no puede tocar más de 5.000 filas a la vez y da error si se pasa.",
          "Porque un `UPDATE` gigante en una sola transacción puede bloquear la tabla durante minutos y frenar a toda la app.",
          "Porque por lotes se escriben menos datos en total y el disco de la base se llena mucho más despacio.",
        ],
        answer: 1,
        explanation: "Un solo `UPDATE` sobre millones de filas mantiene bloqueos hasta terminar, y las escrituras de la app esperan detrás. Por lotes cortos, cada transacción termina rápido y el tráfico normal sigue pasando entre lote y lote.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Prueba cada migración contra una copia con datos de tamaño real antes de producción. Un `ALTER TABLE` que en tu computadora tarda un segundo puede reescribir una tabla enorme y bloquearla. En PostgreSQL, definir `lock_timeout` hace que la migración falle rápido en lugar de dejar a todo el tráfico esperando.",
      },
      { type: "h2", text: "Testear tus consultas" },
      {
        type: "p",
        text: "Una consulta con un error de lógica no da error: da números falsos. Por eso las consultas importantes se testean como cualquier código, con datos pequeños preparados a mano en los que sabes la respuesta. Usa el mismo motor que en producción: SQLite y PostgreSQL no se comportan igual, y un test que pasa en uno puede fallar en el otro.",
      },
      {
        type: "code",
        lang: "python",
        code: `import os, psycopg, pytest

@pytest.fixture
def db():
    with psycopg.connect(os.environ["TEST_DATABASE_URL"]) as conn:
        yield conn
        conn.rollback()  # cada test deja la base como la encontró

def test_inactivos_incluye_a_quien_nunca_compro(db):
    db.execute("INSERT INTO clientes (id, nombre) VALUES (1, 'Ana'), (2, 'Beto')")
    db.execute("INSERT INTO pedidos (cliente_id, creado_en, total) VALUES (1, '2026-07-01', 10)")
    filas = db.execute(CONSULTA_INACTIVOS, {"desde": "2026-06-01"}).fetchall()
    assert filas == [("Beto",)]`,
        caption: "pytest con psycopg: cada test corre dentro de una transacción que se deshace al final.",
      },
      {
        type: "p",
        text: "Cada test inserta sus propios datos, ejecuta la consulta (`CONSULTA_INACTIVOS` es su texto, con `%(desde)s` como parámetro) y compara el resultado. El `rollback` final deja la base limpia para el siguiente. Para levantar una base real de pruebas en la CI, es común usar un contenedor de Docker, por ejemplo con Testcontainers. Los casos que más rompen consultas: `NULL`, tablas vacías, empates y los extremos de un rango.",
      },
      {
        type: "try",
        prompt: "Vas a testear la consulta del ranking «top 2 vendedores por región». Piensa cuatro casos de prueba que puedan romperla.",
        answer: "Algunos buenos: (1) un empate en el segundo puesto, para ver que aparezcan los dos; (2) una región con un solo vendedor; (3) la tabla de ventas vacía, que debe devolver cero filas sin error; (4) todos los vendedores empatados. Son los mismos casos que usan los tests ocultos de los ejercicios de Forja.",
      },
      {
        type: "compare",
        caption: "Errores comunes en equipos y cómo evitarlos",
        columns: ["El error", "La costumbre que lo evita"],
        rows: [
          { label: "Datos", values: ["`UPDATE` sin `WHERE` en producción", "`SELECT COUNT(*)` previo y `BEGIN` antes de tocar"] },
          { label: "Consultas", values: ["`NOT IN` con `NULL` o filtro en el `WHERE` de un `LEFT JOIN`", "Tests con nulos y filas sin pareja"] },
          { label: "Rendimiento", values: ["N+1 y claves foráneas sin índice", "Revisar logs de consultas y `EXPLAIN`"] },
          { label: "Esquema", values: ["Cambios a mano o que rompen la versión en uso", "Migraciones versionadas con expandir y contraer"] },
        ],
      },
      {
        type: "check",
        question: "El equipo testea con SQLite en memoria porque es rápido, pero producción usa PostgreSQL. Una consulta pasa los tests y falla en producción. ¿Qué cambio previene esto?",
        options: [
          "Agregar más tests en SQLite, que cubran también los casos raros de esa consulta.",
          "Correr los tests contra el mismo motor y versión que producción, por ejemplo en un contenedor.",
          "Dejar de testear las consultas con SQLite y revisarlas a mano antes de cada despliegue a producción.",
        ],
        answer: 1,
        explanation: "Los motores difieren en tipos, funciones de fecha, orden de los `NULL` y en qué aceptan. Un test solo da confianza si corre sobre el mismo motor. Un contenedor con la misma versión de PostgreSQL arranca en segundos en la CI.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes diseñar tablas, escribir consultas que responden preguntas reales y llevar una base a producción con criterio. El siguiente paso es profundizar en tu motor, con las rutas de PostgreSQL, MySQL o SQLite, y practicar con los ejercicios de SQL.",
      },
    ],
    keyTakeaways: [
      "Los cambios de esquema se escriben como migraciones versionadas que se revisan y viajan con el código.",
      "Expandir y contraer evita romper la versión de la app que sigue corriendo durante el despliegue.",
      "Los rellenos grandes van por lotes pequeños y las migraciones se prueban con datos de tamaño real.",
      "Testea las consultas con datos preparados, incluyendo NULL, tablas vacías y empates, contra el mismo motor de producción.",
    ],
  },
];

export default lessons;
