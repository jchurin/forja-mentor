import type { Lesson } from "../../types";

/** SQLite: En producción (lecciones 20–24). Ver docs/curriculum/sqlite.md */
const lessons: Lesson[] = [
  {
    slug: "sqlite-testing-con-bases-en-memoria",
    title: "Tests con SQLite",
    summary: "Escribe tests aislados con bases en memoria, prueba tus migraciones y tu configuración, y sabe cuándo SQLite no sirve para testear.",
    skillId: "sqlite",
    level: "intermedio",
    minutes: 7,
    module: "En producción",
    objective: "escribir tests aislados con una base en memoria, probar tus migraciones y saber cuándo SQLite no sirve para testear.",
    blocks: [
      {
        type: "p",
        text: "Tus tests comparten un archivo `test.db`. Un test inserta un usuario, otro cuenta los usuarios y espera cero, y falla o pasa según el orden en que corren. Además, borrar el archivo entre tests es lento y a veces queda a medias. Cada test necesita su propia base, limpia y descartable.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una base en memoria para cada test es como darle a cada estudiante una hoja en blanco para su examen, en lugar de pasarse la misma hoja borrando lo anterior. Nadie hereda los errores del otro, y al terminar la hoja se tira.",
      },
      { type: "h2", text: "Una base nueva por test" },
      {
        type: "term",
        term: "Fixture",
        definition: "en pytest, una función que prepara lo que un test necesita (por ejemplo, una base con el esquema cargado) y lo limpia al terminar.",
      },
      {
        type: "code",
        lang: "python",
        code: `import sqlite3
import pytest
from app.db import migrar        # la misma función que usa producción

@pytest.fixture
def db():
    con = sqlite3.connect(":memory:")
    con.execute("PRAGMA foreign_keys = ON")
    migrar(con)
    yield con
    con.close()

def test_rechaza_prioridad_invalida(db):
    with pytest.raises(sqlite3.IntegrityError):
        db.execute("INSERT INTO tareas (titulo, prioridad) VALUES ('x', 9)")`,
        caption: "Cada test recibe una base en memoria con el esquema real, creada en milisegundos.",
      },
      {
        type: "p",
        text: "`:memory:` crea una base que vive solo en la RAM y desaparece al cerrar la conexión. La fixture la crea, aplica tus migraciones reales y se la entrega al test con `yield`. Al terminar, la cierra. Usar `migrar` y no un esquema escrito aparte garantiza que pruebas lo mismo que corre en producción.",
      },
      {
        type: "check",
        question: "Dos tests usan la fixture `db` de arriba. El primero inserta 3 tareas. ¿Cuántas tareas ve el segundo?",
        options: ["3, porque comparten la base durante toda la sesión de tests.", "0: cada test recibe una base en memoria nueva.", "Depende del orden en que corran, porque la base se limpia al final."],
        answer: 1,
        explanation: "Cada llamada a la fixture abre una conexión nueva a `:memory:`, que es una base distinta y vacía. Así los tests no dependen del orden.",
      },
      { type: "h2", text: "Qué más conviene probar" },
      {
        type: "list",
        items: [
          "**Las restricciones:** que `CHECK`, `NOT NULL` y las claves foráneas rechacen datos inválidos.",
          "**Las migraciones desde versiones viejas:** crea una base con el esquema de la versión anterior, migra y verifica los datos.",
          "**La configuración de conexión:** abre la base como lo hace tu app y lee `foreign_keys`, `journal_mode` y `busy_timeout`.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe en palabras un test que detecte si alguien borra por error el `PRAGMA foreign_keys = ON` de la función `abrir()` de tu app.",
        answer: "El test abre una base temporal con `abrir()`, ejecuta `PRAGMA foreign_keys` y verifica que devuelve 1. Un segundo test, más realista, crea un pedido con un `cliente_id` inexistente y espera un `IntegrityError`. Si alguien quita el pragma, los dos fallan.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Una base `:memory:` no usa WAL ni archivos. Si quieres probar algo que depende del disco, como la concurrencia entre dos conexiones o el comportamiento de WAL, usa un archivo en una carpeta temporal (en pytest, la fixture `tmp_path`).",
      },
      { type: "h2", text: "Cuándo SQLite no sirve para testear" },
      {
        type: "p",
        text: "Es tentador usar SQLite en los tests aunque producción use PostgreSQL, porque es rápido y no requiere nada. Pero los dos motores difieren en tipos, en funciones de JSON y fechas, en el manejo de concurrencia y en muchos detalles de SQL. Un test que pasa en SQLite puede fallar en PostgreSQL, y al revés.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usa SQLite en tus tests cuando producción también es SQLite. Si producción es PostgreSQL, testea contra un PostgreSQL real, por ejemplo levantado en un contenedor con Testcontainers. Si no, tus tests prueban otra base de datos.",
      },
      {
        type: "check",
        question: "Tu backend usa PostgreSQL en producción y las consultas usan `JSONB` y funciones de fecha propias de PostgreSQL. Un compañero propone correr los tests de integración con SQLite en memoria para que sean más rápidos. ¿Qué le respondes?",
        options: [
          "Buena idea: SQL es estándar y da igual el motor, así que los resultados de SQLite valen para PostgreSQL.",
          "Que esos tests no probarían lo que corre en producción: conviene un PostgreSQL real en un contenedor.",
          "Que solo hay que cambiar `JSONB` por `TEXT` en producción, y así los dos motores quedan equivalentes.",
        ],
        answer: 1,
        explanation: "Cada motor tiene su dialecto. Con funciones propias de PostgreSQL, las consultas ni siquiera funcionarían igual en SQLite. La velocidad no sirve si el test prueba otra cosa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests te dicen que tu app hace lo que debe. La próxima pregunta es qué pasa si alguien intenta que haga lo que no debe: en la próxima lección ves la seguridad específica de SQLite.",
      },
    ],
    keyTakeaways: [
      "Una base `:memory:` por test da aislamiento total y se crea en milisegundos.",
      "Carga el esquema con tus migraciones reales, no con un esquema escrito aparte.",
      "Prueba restricciones, migraciones desde versiones viejas y la configuración de conexión.",
      "Si producción usa otro motor, testea contra ese motor, no contra SQLite.",
    ],
  },
  {
    slug: "sqlite-seguridad",
    title: "Seguridad: inyección, archivo, cifrado y bases no confiables",
    summary: "SQLite no tiene usuarios ni permisos. Protégela con parámetros, permisos de archivo, cifrado y cuidado con archivos ajenos.",
    skillId: "sqlite",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "evitar inyección SQL, proteger el archivo de la base, decidir si cifrarla y abrir con cuidado archivos que no creaste.",
    blocks: [
      {
        type: "p",
        text: "En PostgreSQL, un atacante necesita usuario y contraseña para entrar a la base. En SQLite no hay usuarios: quien puede leer el archivo lee todos los datos, y quien puede escribirlo, los cambia. La seguridad se muda a otros lugares: tu código, los permisos del archivo, el cifrado y los archivos que abres.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una base SQLite es como un cuaderno, no como una caja fuerte. El cuaderno no pide contraseña: lo protege dónde lo guardas, quién tiene la llave del cajón y, si hace falta, escribirlo en clave. Y si alguien te da un cuaderno ajeno, lo revisas antes de seguir sus instrucciones.",
      },
      { type: "h2", text: "Inyección SQL: siempre parámetros" },
      {
        type: "term",
        term: "Inyección SQL",
        definition: "un ataque en el que un texto escrito por el usuario termina dentro de una consulta y cambia lo que hace, por ejemplo para leer o borrar datos ajenos.",
      },
      {
        type: "code",
        lang: "python",
        code: `# Vulnerable: el texto del usuario se vuelve parte del SQL
con.execute(f"SELECT * FROM notas WHERE autor = '{autor}'")

# Correcto: el valor viaja aparte
con.execute("SELECT * FROM notas WHERE autor = ?", (autor,))

# Nombres de columna no pueden ser parámetros: usa una lista permitida
COLUMNAS = {"fecha", "titulo"}
if orden not in COLUMNAS:
    raise ValueError("orden inválido")
con.execute(f"SELECT * FROM notas ORDER BY {orden}")`,
        caption: "Valores, con parámetros; nombres de tablas o columnas, con una lista cerrada.",
      },
      {
        type: "p",
        text: "Los parámetros sirven para **valores**, no para nombres de tablas o columnas. Si el usuario elige por qué columna ordenar, compara su elección contra una lista fija antes de armar el SQL. Así, lo único que puede llegar a la consulta es algo que tú escribiste.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`executescript()` en Python, y funciones parecidas en otros drivers, ejecutan varias sentencias seguidas y no aceptan parámetros. Una inyección ahí permite encadenar un `DROP TABLE`. Nunca les pases texto que contenga datos externos.",
      },
      {
        type: "check",
        question: "Un buscador arma `f\"SELECT * FROM productos WHERE nombre LIKE '%{q}%'\"` con la búsqueda del usuario. ¿Cómo lo arreglas?",
        options: [
          "Quitando las comillas simples del texto del usuario con `replace` antes de armar el `LIKE`.",
          "Con un parámetro: `\"... WHERE nombre LIKE ?\"` y el valor `f\"%{q}%\"` aparte.",
          "Activando `PRAGMA foreign_keys`, que bloquea las consultas con texto sospechoso.",
        ],
        answer: 1,
        explanation: "Limpiar a mano siempre deja algún caso afuera. Con parámetros, el valor (incluidos los `%`) viaja separado y nunca se interpreta como SQL.",
      },
      { type: "h2", text: "Proteger el archivo" },
      {
        type: "list",
        items: [
          "**Permisos:** que solo el usuario del proceso pueda leer el archivo y su carpeta. Los `-wal`, `-shm` y `-journal` también tienen datos.",
          "**Fuera de la carpeta pública:** nunca guardes la base donde tu servidor web sirve archivos estáticos: bastaría una descarga para llevársela.",
          "**Copias de seguridad:** tienen los mismos datos; cífralas y limita quién accede.",
          "**Datos borrados:** pueden quedar en páginas libres; `PRAGMA secure_delete = ON` los sobrescribe con ceros.",
        ],
      },
      {
        type: "p",
        text: "SQLite estándar **no cifra** el archivo. En teléfonos y computadoras que pueden perderse, la primera defensa es el cifrado de disco del sistema operativo, activo por defecto en iOS y Android modernos. Si necesitas más, **SQLCipher** cifra cada página de la base y se usa casi igual que SQLite.",
      },
      {
        type: "term",
        term: "SQLCipher",
        definition: "una versión de SQLite de código abierto que cifra todo el archivo con una clave. Sin la clave, el archivo parece ruido.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "La clave de cifrado nunca va escrita en el código: cualquiera que descompile la app la encontraría. Guárdala en el almacén seguro del sistema: Keychain en iOS, Keystore en Android.",
      },
      { type: "h2", text: "Abrir bases que no creaste" },
      {
        type: "p",
        text: "Si tu app importa archivos SQLite que sube el usuario, trátalos como hostiles. Un archivo manipulado puede traer vistas y triggers con SQL inesperado, o estructuras dañadas a propósito para provocar fallos.",
      },
      {
        type: "try",
        prompt: "Tu app de notas permite importar un backup `.db` que el usuario sube. Haz una lista de 3 precauciones antes de leer su contenido.",
        answer: "1) Limitar el tamaño del archivo aceptado. 2) Abrirlo con `PRAGMA trusted_schema = OFF` (para que vistas y triggers del archivo no ejecuten funciones con efectos) y, si tu driver lo permite, en modo defensivo. 3) Correr `PRAGMA integrity_check` antes de procesarlo. Además: no habilitar la carga de extensiones y leer solo las tablas que esperas.",
      },
      {
        type: "check",
        question: "Tu app usa la versión de SQLite que trae el sistema operativo de un servidor de hace cinco años. ¿Por qué importa para la seguridad?",
        options: [
          "No importa: SQLite nunca tiene fallos de seguridad, porque corre dentro de tu proceso y no abre puertos.",
          "Porque cada año se corrigen fallos que se explotan con SQL o archivos maliciosos; conviene una versión actual.",
          "Porque las versiones viejas no admiten contraseñas, y sin contraseña cualquiera puede leer la base del servidor.",
        ],
        answer: 1,
        explanation: "SQLite está muy probada, pero no es perfecta. Mantenerla actualizada importa, sobre todo si procesas archivos o SQL que vienen de afuera.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con la seguridad cubierta, toca la pregunta que todo equipo se hace tarde o temprano: ¿cuánto aguanta SQLite? En la próxima lección ves cómo exprimir su rendimiento y cuáles son sus límites reales.",
      },
    ],
    keyTakeaways: [
      "SQLite no tiene usuarios: la seguridad depende de tu código, los permisos del archivo y el cifrado.",
      "Usa parámetros para valores y listas cerradas para nombres de columnas; nunca datos externos en `executescript`.",
      "Cifra con SQLCipher si el dispositivo puede caer en otras manos, con la clave en el almacén seguro del sistema.",
      "Abre archivos ajenos con `trusted_schema = OFF`, `integrity_check` previo y SQLite actualizada.",
    ],
  },
  {
    slug: "sqlite-rendimiento-y-limites",
    title: "Rendimiento y límites",
    summary: "Ordena por impacto las palancas de rendimiento de SQLite, mide antes de optimizar y reconoce cuándo un límite exige otra base.",
    skillId: "sqlite",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "ordenar las palancas de rendimiento de SQLite por impacto y reconocer cuándo un límite real exige otra base.",
    blocks: [
      {
        type: "p",
        text: "Tu app con SQLite empezó a ir lenta y alguien en el equipo ya dice: «SQLite no escala, migremos a PostgreSQL». Antes de una migración de semanas, conviene una tarde de medir. En la mayoría de los casos, el cuello de botella está en cómo se usa la base, no en el motor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Optimizar sin medir es como cambiar el motor de un auto que anda lento sin revisar si tiene el freno de mano puesto. Las palancas de SQLite tienen un orden: primero se suelta el freno de mano (transacciones e índices), después se ajusta el motor (caché y memoria).",
      },
      { type: "h2", text: "Las palancas, en orden de impacto" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Agrupar escrituras en transacciones:** puede multiplicar por cientos la velocidad de carga.",
          "**Índices correctos:** verificados con `EXPLAIN QUERY PLAN` sobre las consultas reales.",
          "**WAL con `synchronous = NORMAL`:** lecturas y escrituras a la vez, con menos `fsync`.",
          "**Sentencias preparadas reutilizadas:** no volver a analizar el mismo SQL miles de veces.",
          "**Caché y memoria:** `cache_size`, `mmap_size` y `temp_store`, solo al final.",
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `import time

inicio = time.perf_counter()
filas = con.execute("SELECT * FROM pedidos WHERE cliente_id = ?", (42,)).fetchall()
ms = (time.perf_counter() - inicio) * 1000
if ms > 50:   # umbral elegido por tu equipo
    plan = con.execute("EXPLAIN QUERY PLAN SELECT * FROM pedidos WHERE cliente_id = ?", (42,))
    print(f"Consulta lenta: {ms:.1f} ms", plan.fetchall())`,
        caption: "Registrar las consultas lentas junto a su plan te dice dónde mirar.",
      },
      {
        type: "p",
        text: "El código mide cuánto tarda una consulta y, si pasa un umbral, guarda su plan. En una app real lo pondrías en la capa que ejecuta todas las consultas, y lo mandarías a tus logs. Así encuentras el `SCAN` sobre una tabla grande o la transacción que debería agrupar mil inserciones.",
      },
      {
        type: "check",
        question: "Un proceso nocturno inserta 200.000 filas con un `INSERT` por transacción y tarda una hora. ¿Qué cambio probarías primero?",
        options: [
          "Subir `cache_size` a varios gigabytes, para que todas las filas quepan en memoria.",
          "Agrupar las inserciones en transacciones grandes, por ejemplo de 10.000 filas.",
          "Migrar a PostgreSQL, porque SQLite no está pensado para cargas de ese tamaño.",
        ],
        answer: 1,
        explanation: "Con una transacción por fila, el costo es un `fsync` por fila. Agrupar es la palanca de mayor impacto y no cuesta nada. La caché no ayuda con ese problema, y migrar no lo resolvería: PostgreSQL también sufre con un commit por fila.",
      },
      { type: "h2", text: "Ajustes de memoria" },
      {
        type: "term",
        term: "Caché de páginas",
        definition: "la memoria donde SQLite guarda partes del archivo que leyó hace poco, para no volver a leerlas del disco. Cada conexión tiene la suya.",
      },
      {
        type: "p",
        text: "`PRAGMA cache_size = -64000` pide unos 64 MB de caché (un número negativo se mide en KiB). `PRAGMA mmap_size` deja que SQLite lea el archivo a través de la memoria del sistema operativo, lo que puede acelerar lecturas en bases grandes. `PRAGMA temp_store = MEMORY` hace los ordenamientos temporales en RAM. Todos son por conexión.",
      },
      { type: "h2", text: "Límites reales" },
      {
        type: "compare",
        caption: "Límites que conviene conocer (valores por defecto)",
        columns: ["Límite", "Qué significa en la práctica"],
        rows: [
          { label: "Tamaño de la base", values: ["Teórico de cientos de terabytes", "Funciona bien con decenas o cientos de GB en disco local rápido"] },
          { label: "Texto o blob", values: ["Hasta unos mil millones de bytes", "Guardar videos o archivos grandes adentro rara vez es buena idea"] },
          { label: "Parámetros por sentencia", values: ["32.766 `?`", "Para listas enormes, mejor `json_each(?)` o una tabla temporal"] },
          { label: "Escritores", values: ["Uno a la vez", "El límite que más importa"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu equipo duda entre seguir con SQLite o migrar. Datos: una sola máquina, 30 GB de base, 2.000 lecturas y 50 escrituras por segundo, y el año que viene necesitarán tres servidores web escribiendo. ¿Qué recomendarías y por qué?",
        answer: "Hoy SQLite aguanta esa carga sin problema: un disco local, tamaño cómodo y pocas escrituras. El dato que decide es el futuro: tres servidores escribiendo en la misma base es justo lo que SQLite no hace. Recomendaría planificar la migración a PostgreSQL para ese momento, no por rendimiento, sino por la cantidad de máquinas que escriben.",
      },
      {
        type: "check",
        question: "Para filtrar por 50.000 ids, tu código arma `WHERE id IN (?, ?, ?, ...)` con 50.000 parámetros y falla. ¿Qué alternativa propones?",
        options: [
          "Pegar los ids directamente en el texto del SQL, que no tiene límite de largo ni de cantidad de valores.",
          "Pasar los ids como un solo parámetro JSON: `WHERE id IN (SELECT value FROM json_each(?))`.",
          "Hacer 50.000 consultas, una por id, dentro de un bucle en la app.",
        ],
        answer: 1,
        explanation: "Supera el límite de parámetros. Con `json_each(?)` pasas un solo parámetro con todo el array, sin perder la protección contra inyección. Pegar los ids en el SQL abre la puerta a la inyección, y 50.000 consultas son lentísimas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Una base rápida que se pierde no sirve de nada. En la próxima lección aprendes a hacer copias de seguridad correctas de una base en uso y a replicarla de forma continua.",
      },
    ],
    keyTakeaways: [
      "Mide antes de optimizar: registra las consultas lentas junto a su plan.",
      "Las palancas por orden: transacciones, índices, WAL, sentencias preparadas y, al final, memoria.",
      "`cache_size`, `mmap_size` y `temp_store` son ajustes por conexión.",
      "El límite que más importa no es el tamaño: es que haya un solo escritor y una sola máquina.",
    ],
  },
  {
    slug: "sqlite-backups-y-replicacion",
    title: "Backups y replicación",
    summary: "Copia una base SQLite en uso sin corromperla, verifica cada copia y replícala de forma continua a la nube con Litestream.",
    skillId: "sqlite",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "hacer copias consistentes de una base en uso, verificarlas y replicarla de forma continua con Litestream.",
    blocks: [
      {
        type: "p",
        text: "Como la base es un archivo, la primera idea para el backup es obvia: `cp app.db backup.db` cada noche. Un día restauras la copia y está corrupta, o le faltan las ventas de la última hora. Copiar el archivo mientras la app escribe no es un backup confiable.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Copiar con `cp` una base en uso es como fotografiar una página mientras alguien la está escribiendo: puedes capturar media palabra. Y en modo WAL es peor: es fotografiar el libro sin la hoja de correcciones pegada al final, donde están los cambios más nuevos.",
      },
      { type: "h2", text: "Por qué cp no alcanza" },
      {
        type: "list",
        items: [
          "Si una transacción se confirma durante la copia, parte del archivo es de antes y parte de después.",
          "En WAL, lo confirmado puede estar todavía en `app.db-wal`: copiar solo `app.db` lo pierde.",
          "Copiar `.db`, `-wal` y `-shm` uno por uno tampoco es atómico.",
        ],
      },
      { type: "h2", text: "Formas correctas de copiar" },
      {
        type: "code",
        lang: "bash",
        code: `# 1) API de backup: copia consistente aunque la app esté escribiendo
sqlite3 /data/app.db ".backup '/backups/app-$(date +%F).db'"

# 2) VACUUM INTO: copia consistente y compactada, sin espacio libre
sqlite3 /data/app.db "VACUUM INTO '/backups/app-compacta.db'"

# 3) Verificar la copia antes de darla por buena
sqlite3 /backups/app-compacta.db "PRAGMA integrity_check;"   # debe decir: ok`,
        caption: "Dos formas seguras de copiar y una de verificar.",
      },
      {
        type: "p",
        text: "La **API de backup** copia la base desde adentro de SQLite, dentro de una transacción de lectura, así que obtienes una foto consistente que incluye lo que está en el WAL. En la CLI es `.backup`; en Python, `con.backup(destino)`. `VACUUM INTO` hace lo mismo y además deja un archivo compacto, a menudo más chico.",
      },
      {
        type: "check",
        question: "Tu base usa WAL y tu script de backup hace `cp app.db /backups/`. ¿Qué riesgo concreto tiene?",
        options: [
          "Ninguno, si el script corre de noche: con poco tráfico el archivo principal ya tiene todos los datos.",
          "Perder transacciones confirmadas que siguen en `app.db-wal`, además de copiar un archivo a medio escribir.",
          "Que el backup quede cifrado con la clave del modo WAL y solo se pueda abrir desde el mismo servidor.",
        ],
        answer: 1,
        explanation: "Aunque sea de noche, la app puede estar escribiendo, y lo último confirmado puede no estar aún en `app.db`. `.backup` o `VACUUM INTO` resuelven las dos cosas.",
      },
      { type: "h2", text: "Replicación continua con Litestream" },
      {
        type: "term",
        term: "RPO",
        definition: "cuántos datos puedes permitirte perder si todo falla, medido en tiempo. Con un backup diario, el RPO es de hasta un día.",
      },
      {
        type: "p",
        text: "**Litestream** es una herramienta de código abierto que corre junto a tu app, sigue el WAL a medida que crece y envía los cambios a un almacenamiento de objetos, como S3, cada pocos segundos. Si el servidor muere, restauras la base a un momento muy reciente. Tu RPO baja de un día a segundos.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `# /etc/litestream.yml
dbs:
  - path: /data/app.db
    replica:
      url: s3://mi-empresa-backups/app

# Restaurar en un servidor nuevo:
#   litestream restore -o /data/app.db s3://mi-empresa-backups/app`,
        caption: "Una base, una réplica en S3. Las credenciales van en variables de entorno, no en el archivo.",
      },
      {
        type: "check",
        question: "Tu servidor se incendia a las 15:42. Usas Litestream y además un `.backup` cada noche. ¿Desde dónde restauras para perder lo menos posible?",
        options: [
          "Desde el `.backup` de anoche, porque es una copia completa y la de Litestream puede estar incompleta.",
          "Desde la réplica de Litestream, que tiene los cambios hasta unos segundos antes de las 15:42.",
          "Desde el archivo `app.db-wal` del servidor incendiado, que guarda los últimos cambios aparte.",
        ],
        answer: 1,
        explanation: "La réplica continua tiene los cambios casi hasta el momento del fallo. El backup nocturno es la segunda red de seguridad, por si la réplica también tuviera un problema. El servidor incendiado ya no es una opción.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Desde la versión 3.47, SQLite incluye `sqlite3_rsync`, que mantiene una copia en otra máquina transfiriendo solo las partes que cambiaron. Para réplicas de lectura en varios servidores existen herramientas como LiteFS o los servicios basados en libSQL.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un backup que nunca restauraste es solo una esperanza. Automatiza una prueba periódica: restaura la última copia en un entorno aparte, corre `PRAGMA integrity_check` y compara algunos conteos con producción.",
      },
      {
        type: "try",
        prompt: "Tu tienda online puede perder como máximo 1 minuto de pedidos y volver a funcionar en menos de 30 minutos. ¿Alcanza con un `.backup` cada noche? ¿Qué armarías?",
        answer: "No alcanza: un backup nocturno puede perder hasta 24 horas. Armaría Litestream replicando a un almacenamiento de objetos (pierde segundos), más un `.backup` o `VACUUM INTO` diario como segunda copia independiente, y un ensayo mensual de restauración cronometrado para confirmar que se cumple el objetivo de los 30 minutos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu base ya está protegida. Falta la última pieza: desplegar la app con SQLite en un servidor o contenedor sin perder datos, mantenerla sana y evitar los errores más comunes de los equipos.",
      },
    ],
    keyTakeaways: [
      "No copies con `cp` una base en uso: puedes obtener una copia inconsistente y, en WAL, incompleta.",
      "Usa la API de backup (`.backup`, `con.backup`) o `VACUUM INTO`, y verifica con `integrity_check`.",
      "Litestream replica el WAL a almacenamiento de objetos y baja la pérdida posible a segundos.",
      "Ensaya restauraciones de forma periódica: un backup sin probar no es un backup.",
    ],
  },
  {
    slug: "sqlite-despliegue-y-errores-comunes",
    title: "Despliegue, mantenimiento y errores comunes",
    summary: "Despliega una app con SQLite en un contenedor sin perder datos, mantén la base sana y evita los errores más comunes de los equipos.",
    skillId: "sqlite",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "desplegar una app con SQLite en un contenedor sin perder datos, monitorizarla y evitar los errores más comunes.",
    blocks: [
      {
        type: "p",
        text: "Despliegas tu app en un contenedor, todo funciona y los usuarios cargan datos durante una semana. Haces un deploy con una corrección menor y la base aparece vacía. No hubo ningún error en los logs: la base vivía dentro del contenedor, y el contenedor viejo se borró con ella.",
      },
      {
        type: "term",
        term: "Volumen",
        definition: "un espacio de disco que se conecta a un contenedor pero vive fuera de él, así que sus archivos sobreviven cuando el contenedor se reemplaza.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un contenedor es como una habitación de hotel: cada deploy te dan una nueva, limpia. Si guardaste tus cosas en el cajón de la mesita de noche, se quedan allí cuando te mudas. El volumen es la caja de seguridad del hotel: sigue siendo tuya, cambies de habitación las veces que cambies.",
      },
      { type: "h2", text: "La base en un volumen persistente" },
      {
        type: "code",
        lang: "yaml",
        code: `# compose.yaml
services:
  app:
    image: mi-tienda:1.4.0
    environment:
      DATABASE_PATH: /data/app.db
    volumes:
      - datos:/data        # la carpeta /data vive fuera del contenedor

volumes:
  datos:`,
        caption: "La base y sus archivos -wal y -shm quedan en /data, que sobrevive a cada deploy.",
      },
      {
        type: "list",
        items: [
          "**Disco local:** el volumen debe ser un disco de la misma máquina, no una carpeta de red.",
          "**Una sola instancia:** si la plataforma levanta varias réplicas de tu app, cada una tendría su base o competirían por el mismo archivo.",
          "**Migraciones al arrancar:** la app aplica las migraciones pendientes antes de aceptar tráfico.",
        ],
      },
      {
        type: "check",
        question: "Tu app con SQLite va lenta y alguien sube la cantidad de réplicas de 1 a 3 en la plataforma de despliegue. ¿Qué es lo más probable?",
        options: [
          "Que todo vaya tres veces más rápido, porque cada réplica atiende un tercio de las visitas y de las escrituras.",
          "Que cada réplica quede con su propia base, o que el mismo volumen no se pueda montar en las tres: datos separados o deploy fallido.",
          "Que SQLite reparta las escrituras entre las tres automáticamente, sincronizando el archivo por la red interna de la plataforma.",
        ],
        answer: 1,
        explanation: "SQLite vive en un archivo de una máquina. Escalar con réplicas es una estrategia de bases cliente-servidor. Con SQLite, se escala la máquina (más CPU, disco más rápido) o se cambia de base.",
      },
      { type: "h2", text: "Mantenimiento: espacio y salud" },
      {
        type: "p",
        text: "Cuando borras filas, SQLite reutiliza ese espacio, pero el archivo no se achica. `VACUUM` reconstruye la base y devuelve el espacio, pero bloquea las escrituras mientras dura y necesita espacio libre temporal. Para bases grandes, `PRAGMA auto_vacuum = INCREMENTAL` (configurado al crear la base) permite liberar espacio poco a poco con `PRAGMA incremental_vacuum`.",
      },
      {
        type: "compare",
        caption: "Qué monitorizar en producción",
        columns: ["Qué mirar", "Qué te dice"],
        rows: [
          { label: "Tamaño de `-wal`", values: ["Si crece sin parar", "Hay lecturas que impiden el checkpoint"] },
          { label: "Errores `SQLITE_BUSY`", values: ["Cuántos y cuándo", "Escritores que compiten o transacciones largas"] },
          { label: "Consultas lentas", values: ["Las que pasan un umbral, con su plan", "Índices faltantes"] },
          { label: "Disco libre y `quick_check`", values: ["Margen y resultado `ok`", "Si hay lugar para crecer y si la base está sana"] },
        ],
      },
      { type: "h2", text: "Los errores más comunes" },
      {
        type: "list",
        ordered: true,
        items: [
          "Olvidar `PRAGMA foreign_keys = ON` en cada conexión.",
          "Escribir con `BEGIN` normal y sin `busy_timeout`, y sufrir `SQLITE_BUSY`.",
          "Un `INSERT` por transacción en cargas grandes.",
          "Base dentro del contenedor, en una carpeta de red o sincronizada.",
          "Backups con `cp` y sin restauraciones ensayadas.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe la lista de verificación de 5 puntos que revisarías antes del primer deploy de una app con SQLite. Usa lo que aprendiste en toda la ruta.",
        answer: "1) La base está en un volumen persistente, en disco local, con una sola instancia escribiendo. 2) La función que abre conexiones activa `foreign_keys`, `busy_timeout`, WAL y `synchronous`, y un test lo verifica. 3) Las migraciones corren al arrancar y están probadas desde la versión anterior. 4) Hay replicación continua (por ejemplo, Litestream) y una restauración ensayada. 5) Se monitorizan el tamaño del `-wal`, los `SQLITE_BUSY`, las consultas lentas y el disco.",
      },
      {
        type: "check",
        question: "Después de borrar millones de registros viejos, el archivo de la base sigue ocupando 40 GB. ¿Qué pasa y qué haces?",
        options: [
          "La base está corrupta: un archivo que no se achica después de borrar indica páginas dañadas; hay que restaurar un backup.",
          "SQLite reutiliza el espacio pero no achica el archivo; para recuperar disco, `VACUUM` con poco tráfico (o `VACUUM INTO` a otro archivo).",
          "Hay que borrar el archivo `-wal` a mano, porque ahí quedaron guardadas las filas borradas y SQLite no lo limpia solo.",
        ],
        answer: 1,
        explanation: "No es un error: las páginas libres se reutilizan en futuras escrituras. Si de verdad necesitas el espacio, `VACUUM` lo devuelve. Borrar el `-wal` a mano puede perder transacciones confirmadas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: sabes cuándo elegir SQLite, diseñar tablas que se defienden solas, configurar conexiones, manejar concurrencia, acelerar consultas y operarla en producción. El siguiente paso es practicar con los ejercicios y usarla en un proyecto propio.",
      },
    ],
    keyTakeaways: [
      "En contenedores, la base va en un volumen persistente de disco local, nunca dentro del contenedor.",
      "Con SQLite se escala la máquina, no la cantidad de réplicas que escriben.",
      "`VACUUM` devuelve espacio al disco; úsalo en momentos de poco tráfico.",
      "Monitoriza el `-wal`, los `SQLITE_BUSY`, las consultas lentas, el disco y la integridad.",
    ],
  },
];

export default lessons;
