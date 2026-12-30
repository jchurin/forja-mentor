import type { Lesson } from "../../types";

/** Diseño de sistemas, formato guiado. Caché avanzada, CDN, datos a escala y API (lecciones 9–15). Plan: docs/curriculum/diseno-de-sistemas.md */
const lessons: Lesson[] = [
  {
    slug: "diseno-sistemas-invalidacion-de-cache",
    title: "Invalidar la caché sin servir datos viejos",
    summary: "Cómo lograr que la caché se entere cuando un dato cambia: TTL, borrado explícito y claves versionadas, más la estampida y qué no cachear.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 8,
    module: "Escalar la aplicación",
    objective: "elegir una estrategia de invalidación para un dato cacheado, evitar la estampida al vencer una clave popular y decidir qué no cachear.",
    blocks: [
      {
        type: "p",
        text: `Un vendedor baja el precio de una notebook de 1.000 a 800 dólares. En la base de datos ya figura 800, pero durante cinco minutos los clientes siguen viendo 1.000 porque la página sale de la caché. Algunos se van a otra tienda. La caché hizo exactamente lo que le pediste: el problema es que nadie le avisó del cambio.`,
      },
      {
        type: "term",
        term: "Invalidar",
        definition: `marcar o borrar una copia en la caché porque dejó de coincidir con el dato original, para que la próxima lectura traiga el valor nuevo.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Vuelve al papel con el número de la pizzería pegado en la heladera. Puedes tirarlo cada mes por las dudas (TTL), tirarlo apenas te enteras de que cambió (borrado explícito) o escribir uno nuevo con la fecha y dejar de mirar el viejo (versionado).`,
      },
      { type: "h2", text: "Tres herramientas" },
      {
        type: "list",
        ordered: true,
        items: [
          "**TTL:** el dato vence solo. Acota cuánto puede estar viejo. Ponlo siempre, aunque uses otra estrategia.",
          "**Borrado al escribir:** cuando cambias el dato en la base, borras su entrada en la caché.",
          "**Claves versionadas:** la clave incluye una versión (`producto:42:v7`); al cambiar el dato, cambia la versión y la copia vieja deja de leerse.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `async function cambiarPrecio(id: string, precio: number) {
  await db.productos.actualizar(id, { precio }); // 1. primero la fuente
  await redis.del(\`producto:\${id}\`);           // 2. después borrar la copia
  // La próxima lectura no la encuentra y la recarga con el precio nuevo.
}`,
        caption: "Se borra la entrada; no se reescribe. La lectura siguiente la reconstruye desde la base.",
      },
      {
        type: "p",
        text: `¿Por qué borrar y no escribir directamente el precio nuevo en la caché? Porque si dos cambios llegan casi a la vez, pueden escribir la caché en un orden distinto al de la base y dejar el valor viejo para siempre. Borrar es más seguro: la próxima lectura trae lo que diga la base.`,
      },
      {
        type: "check",
        question: "Tu app cambia un dato en la base y después borra la entrada de la caché, pero el servidor se reinicia justo entre los dos pasos. ¿Qué te protege?",
        options: [
          "Nada: la caché queda con el dato viejo para siempre.",
          "El TTL: la copia vieja vence sola en unos minutos.",
          "La base de datos avisa sola a la caché.",
        ],
        answer: 1,
        explanation: `Por eso el TTL se pone siempre, incluso si invalidas a mano: es la red de seguridad cuando algo falla entre pasos. La base de datos no avisa a la caché por su cuenta.`,
      },
      { type: "h2", text: "La estampida" },
      {
        type: "term",
        term: "Estampida (thundering herd)",
        definition: `cuando una clave muy pedida vence y miles de pedidos simultáneos no la encuentran y van todos juntos a la base de datos.`,
      },
      {
        type: "p",
        text: `Imagina la página principal de un diario el día de una elección. Recibe miles de visitas por segundo. Si su copia vence, en ese segundo miles de pedidos consultan la base a la vez para reconstruir lo mismo. La base se satura y la página se cae justo cuando más se la necesita.`,
      },
      {
        type: "list",
        items: [
          "**Un solo reconstructor:** un bloqueo hace que solo un pedido recalcule; los demás esperan o usan la copia anterior.",
          "**TTL con variación:** en lugar de 300 segundos exactos, entre 270 y 330, para que no venza todo junto.",
          "**Refresco anticipado:** renovar la copia un poco antes de que venza.",
        ],
      },
      {
        type: "try",
        prompt: "Al arrancar la tienda a las 9:00 cargas 10.000 productos en la caché, todos con TTL de una hora. ¿Qué pasa a las 10:00 y cómo lo evitarías?",
        answer: `A las 10:00 vencen los 10.000 a la vez y todas las lecturas van a la base en el mismo momento: una estampida masiva. Se evita sumando una variación aleatoria al TTL (por ejemplo, entre 50 y 70 minutos), para que los vencimientos se repartan.`,
      },
      { type: "h2", text: "Cuando la caché se llena" },
      {
        type: "p",
        text: `La memoria es limitada. Cuando la caché se llena, tiene que descartar algo. La política más usada es **LRU**: descartar lo que hace más tiempo que nadie pide. Funciona bien en la mayoría de los casos, porque lo popular se mantiene y lo olvidado se va.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `No todo se cachea. Saldos de cuentas, stock en el momento de pagar o permisos de acceso son datos donde una copia vieja tiene consecuencias graves: cobrar dos veces o dejar entrar a alguien a quien le quitaste el acceso. Esos se leen de la fuente.`,
      },
      {
        type: "check",
        question: "Le quitas a un empleado el permiso de administrador, pero los permisos están cacheados una hora. ¿Cuál es el riesgo y qué conviene?",
        options: [
          "Ninguno: el cambio se aplica al instante porque la base ya lo tiene y la caché la consulta en cada pedido.",
          "Que siga siendo administrador hasta una hora; conviene no cachear permisos o invalidarlos al cambiarlos.",
          "Que pierda todos sus permisos durante una hora, incluso los de un empleado común, hasta que la caché venza.",
        ],
        answer: 1,
        explanation: `La caché sigue respondiendo lo viejo hasta que vence o se invalida. Con permisos, una hora de acceso indebido es un riesgo de seguridad: se invalidan en el momento o se leen siempre de la fuente.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `La caché más eficaz para imágenes, estilos y videos no está en tus servidores, sino repartida por el mundo cerca de tus usuarios. En la próxima lección vas a ver las CDN y dónde guardar los archivos que suben tus usuarios.`,
      },
    ],
    keyTakeaways: [
      "Invalidar es avisar a la caché que una copia dejó de ser válida.",
      "Borra la entrada al escribir en la base, y pon siempre un TTL como red de seguridad.",
      "Evita la estampida con un solo reconstructor, TTL con variación o refresco anticipado.",
      "No caches datos donde una copia vieja es peligrosa: saldos, stock al pagar, permisos.",
    ],
  },
  {
    slug: "diseno-sistemas-cdn-y-archivos-estaticos",
    title: "CDN y almacenamiento de archivos",
    summary: "Dónde guardar fotos, videos y archivos estáticos: almacenamiento de objetos para guardarlos y una CDN para servirlos rápido en todo el mundo.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 7,
    module: "Escalar la aplicación",
    objective: "servir los archivos estáticos y las subidas de los usuarios desde un almacenamiento de objetos y una CDN, con cabeceras de caché correctas.",
    blocks: [
      {
        type: "p",
        text: `Tu tienda tiene sus servidores en São Paulo. Un cliente en México abre una página con 30 fotos de productos. Cada foto viaja miles de kilómetros, y además tus servidores gastan tiempo y ancho de banda en mandar imágenes en lugar de procesar compras. La página tarda en cargar y tu factura de red sube.`,
      },
      { type: "h2", text: "Dónde guardar los archivos" },
      {
        type: "term",
        term: "Almacenamiento de objetos",
        definition: `un servicio para guardar archivos de cualquier tamaño, cada uno con un nombre único, que crece sin límite práctico y es muy durable. Ejemplos: Amazon S3, Google Cloud Storage.`,
      },
      {
        type: "p",
        text: `Ya viste que los archivos no pueden quedar en el disco de un servidor. Tampoco conviene meterlos en la base de datos: la agrandan, la hacen lenta y es cara. La regla habitual: el archivo va al almacenamiento de objetos y la base guarda solo su nombre o dirección.`,
      },
      {
        type: "code",
        lang: "typescript",
        code: `// El servidor no recibe la foto: genera un permiso temporal para subirla.
app.post("/fotos/permiso", async (req, res) => {
  const clave = \`fotos/\${req.usuario.id}/\${crypto.randomUUID()}.jpg\`;
  const url = await almacenamiento.urlFirmadaParaSubir(clave, {
    expiraEnSegundos: 300,
    tipo: "image/jpeg",
  });
  res.json({ url, clave }); // el celular sube la foto directo a esa url
});`,
        caption: "Subida directa: el archivo va del cliente al almacenamiento sin pasar por tus servidores.",
      },
      {
        type: "p",
        text: `Este patrón ahorra mucho trabajo. Tu servidor solo arma una dirección firmada que vale cinco minutos y permite subir un único archivo. El celular sube la foto directo al almacenamiento. Tu servidor no gasta memoria ni red en archivos de varios megas.`,
      },
      {
        type: "check",
        question: "Una app de recetas guarda cada foto como un campo binario dentro de la tabla de recetas. ¿Cuál es el principal problema?",
        options: [
          "Que las fotos se ven con menos calidad, porque la base de datos las comprime al guardarlas como binario.",
          "Que la base crece muy rápido, sus copias de seguridad se vuelven lentas y cada consulta mueve megas de más.",
          "Que no se pueden borrar las fotos sin borrar también la receta completa, con sus ingredientes y pasos.",
        ],
        answer: 1,
        explanation: `La base es la pieza más difícil de escalar: llenarla de archivos la hace grande y lenta. El almacenamiento de objetos está hecho para eso y la base solo guarda la referencia.`,
      },
      { type: "h2", text: "La CDN: copias cerca de cada usuario" },
      {
        type: "term",
        term: "CDN",
        definition: `«red de distribución de contenido»: muchos servidores repartidos por el mundo que guardan copias de tus archivos y los entregan desde el lugar más cercano a cada usuario.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como una editorial que, en lugar de mandar cada libro desde su única imprenta, deja ejemplares en librerías de cada ciudad. El lector lo compra cerca de su casa. Si la librería no lo tiene, lo pide una vez a la editorial y se queda con copias para los próximos lectores.`,
      },
      {
        type: "diagram",
        caption: "La primera visita en México va hasta el origen; las siguientes salen del nodo de la CDN más cercano.",
        layout: "flow",
        nodes: [
          { label: "Usuario en México" },
          { label: "Nodo CDN en México", sub: "¿tengo la copia?", highlight: true },
          { label: "Origen", sub: "almacenamiento en São Paulo" },
        ],
      },
      { type: "h2", text: "Cuánto tiempo guardar cada archivo" },
      {
        type: "p",
        text: `La CDN y el navegador deciden cuánto guardar un archivo según la cabecera HTTP \`Cache-Control\`. Para archivos que nunca cambian, como el JavaScript de tu web con un hash en el nombre (\`app.3f9a1c.js\`, un código corto calculado a partir del contenido), se puede guardar un año. Si cambias el código, el nombre cambia y se pide el nuevo.`,
      },
      {
        type: "compare",
        caption: "Cabeceras de caché habituales según el tipo de contenido",
        columns: ["Cabecera", "Por qué"],
        rows: [
          { label: "`app.3f9a1c.js`", values: ["`Cache-Control: public, max-age=31536000, immutable`", "El nombre cambia con cada versión: puede guardarse un año"] },
          { label: "Foto de producto", values: ["`Cache-Control: public, max-age=86400`", "Cambia poco; un día está bien"] },
          { label: "`index.html`", values: ["`Cache-Control: no-cache`", "Siempre se revisa, para que apunte a los archivos nuevos"] },
          { label: "Datos de la cuenta", values: ["`Cache-Control: private, no-store`", "Son de una persona: ninguna CDN debe guardarlos"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error grave: cachear en la CDN una respuesta con datos personales. Si la página «Mi cuenta» de una persona queda guardada como pública, el siguiente usuario puede recibirla. Todo lo que depende de quién está conectado va con \`private\` o \`no-store\`.`,
      },
      {
        type: "try",
        prompt: "Publicaste una versión nueva de tu web, pero algunos usuarios siguen viendo la vieja durante horas. Tus archivos se llaman `app.js` y `estilos.css` y tienen max-age de un día. ¿Qué cambiarías?",
        answer: `Pondría un hash del contenido en el nombre de cada archivo (\`app.8c2e.js\`), que las herramientas de build generan solas. Así cada versión tiene nombres nuevos y se pueden cachear un año. El \`index.html\` va con \`no-cache\` para que siempre apunte a los nombres actuales.`,
      },
      {
        type: "check",
        question: "Tu CDN tiene una tasa de aciertos alta. ¿Qué gana tu sistema además de velocidad para los usuarios lejanos?",
        options: [
          "Nada más: la CDN solo sirve para usuarios de otros países, y para los locales no cambia nada.",
          "Tus servidores y tu almacenamiento reciben muchos menos pedidos, así que aguantan más y cuestan menos.",
          "La base de datos se vuelve más rápida para las escrituras, porque la CDN guarda una copia de cada cambio.",
        ],
        answer: 1,
        explanation: `Cada acierto de la CDN es un pedido que no llega al origen. Eso alivia tus servidores y suele bajar el costo de transferencia. Las escrituras en la base no cambian.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya aliviaste a los servidores y a la base con caché y CDN. Ahora toca el corazón del sistema: los datos. En la próxima lección vas a ver cómo elegir el tipo de base de datos según cómo se van a leer y escribir.`,
      },
    ],
    keyTakeaways: [
      "Los archivos van a un almacenamiento de objetos; la base guarda solo su referencia.",
      "Con URL firmadas, el cliente sube los archivos directo sin pasar por tus servidores.",
      "Una CDN entrega copias desde cerca del usuario y descarga al origen.",
      "`Cache-Control` decide cuánto se guarda: nombres con hash un año, datos personales nunca.",
    ],
  },
  {
    slug: "diseno-sistemas-elegir-la-base-de-datos",
    title: "Elegir la base de datos",
    summary: "Relacional, documental o clave-valor: cómo elegir según los patrones de acceso de tu sistema y por qué una base relacional suele ser el punto de partida.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 8,
    module: "Datos a escala",
    objective: "elegir entre una base relacional, documental o clave-valor según los patrones de acceso de un sistema y justificar la elección.",
    blocks: [
      {
        type: "p",
        text: `En una reunión alguien dice: «usemos MongoDB, que escala mejor». Otra persona responde: «no, PostgreSQL es más serio». Ninguno preguntó cómo va a usar los datos la app. Elegir la base de datos por moda o por costumbre es una de las decisiones más caras de deshacer en un sistema.`,
      },
      {
        type: "term",
        term: "Patrón de acceso",
        definition: `cómo la app lee y escribe sus datos: qué consultas hace, con qué frecuencia, por qué campo busca y si necesita combinar varios tipos de datos.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como elegir dónde guardar cosas en casa. Una biblioteca con fichas sirve si buscas libros por autor, tema o año (relacional). Una caja por mudanza sirve si siempre abres todo junto (documental). Un llavero con etiquetas sirve si siempre sabes exactamente qué llave quieres (clave-valor).`,
      },
      { type: "h2", text: "Los tres tipos más comunes" },
      {
        type: "compare",
        caption: "Tipos de base de datos y para qué patrón de acceso brillan",
        columns: ["Cómo guarda", "Brilla cuando…"],
        rows: [
          { label: "Relacional (PostgreSQL, MySQL)", values: ["Tablas con relaciones y transacciones", "Hay datos relacionados, consultas variadas y reglas que no pueden romperse"] },
          { label: "Documental (MongoDB)", values: ["Documentos JSON flexibles", "Lees y escribes una entidad completa y su forma varía"] },
          { label: "Clave-valor (Redis, DynamoDB)", values: ["Un valor por cada clave", "Siempre buscas por una clave conocida, con muchísimo volumen"] },
        ],
      },
      {
        type: "term",
        term: "Transacción",
        definition: `un grupo de cambios que se aplica completo o no se aplica nada. Si una transferencia descuenta de una cuenta, también acredita en la otra, o ninguna de las dos.`,
      },
      {
        type: "check",
        question: "Un sistema de reservas de hotel necesita que nunca haya dos reservas para la misma habitación y noche, y hace reportes por fecha, hotel y cliente. ¿Qué base conviene como punto de partida?",
        options: [
          "Una clave-valor, porque es la más rápida y las reservas siempre se buscan por número de habitación.",
          "Una relacional, porque tiene transacciones, restricciones y consultas flexibles.",
          "Una documental, porque cada reserva es un documento con los datos del cliente y del hotel adentro.",
        ],
        answer: 1,
        explanation: `Las reglas que no pueden romperse y las consultas por varios campos son el fuerte de una relacional: una restricción de unicidad impide la doble reserva. Una clave-valor no puede hacer esos reportes sin mucho trabajo extra.`,
      },
      { type: "h2", text: "Diseñar desde las consultas" },
      {
        type: "p",
        text: `El método es escribir primero las consultas más frecuentes y después elegir. En una app de mensajería, la consulta reina es «los últimos 50 mensajes de esta conversación». Siempre por conversación, ordenados por fecha. Eso se resuelve bien con una tabla relacional con el índice correcto, o con una clave-valor ordenada.`,
      },
      {
        type: "term",
        term: "Índice",
        definition: `una estructura extra que la base mantiene para encontrar filas por un campo sin revisar la tabla entera, como el índice alfabético al final de un libro.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE mensajes (
  id              BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  conversacion_id BIGINT      NOT NULL,
  autor_id        BIGINT      NOT NULL,
  texto           TEXT        NOT NULL,
  creado_en       TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- La consulta reina: últimos mensajes de una conversación
CREATE INDEX mensajes_conv_fecha ON mensajes (conversacion_id, creado_en DESC);`,
        caption: "El índice coincide con la consulta más frecuente: filtrar por conversación y ordenar por fecha.",
      },
      {
        type: "p",
        text: `El índice combinado tiene primero la conversación y después la fecha en orden descendente. Así la base va directo a esa conversación y lee los mensajes ya ordenados, sin recorrer millones de filas. Un índice bien elegido suele resolver más problemas de rendimiento que cambiar de base.`,
      },
      {
        type: "try",
        prompt: "Una app guarda la configuración de cada usuario (tema, idioma, notificaciones) y la lee en cada pedido, siempre por id de usuario. Nunca la combina con otros datos. ¿Qué tipo de base o almacenamiento usarías?",
        answer: `Es un patrón clave-valor perfecto: siempre se busca por una clave conocida (el id del usuario) y se lee el valor entero. Puede vivir en una tabla simple de la base relacional que ya tienes, con caché delante; solo con un volumen enorme conviene una clave-valor dedicada.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: elegir una base «que escala» antes de necesitarlo y perder transacciones, restricciones y consultas flexibles. Una relacional bien indexada, con réplicas, atiende a muchísimos sistemas. Agrega otra base cuando un patrón de acceso concreto lo justifique, no por las dudas.`,
      },
      {
        type: "check",
        question: "Un sistema registra millones de eventos de sensores por minuto, siempre se escriben y se leen por id de sensor y fecha, y nunca se actualizan. ¿Qué conclusión es razonable?",
        options: [
          "Una relacional sin índices alcanza, porque los datos son simples y nunca se actualizan después de escribirse.",
          "Es un caso donde una base pensada para escrituras masivas por clave (o de series temporales) puede justificarse.",
          "Hay que guardar los eventos solo en la caché, que es más rápida y no necesita escribir en disco.",
        ],
        answer: 1,
        explanation: `Volumen enorme de escrituras, acceso siempre por la misma clave y sin actualizaciones: es el patrón donde una base especializada rinde. La caché no es un lugar durable para datos que no puedes perder.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Elijas la base que elijas, una sola máquina tarde o temprano no alcanza o se convierte en un punto único de falla. La primera respuesta es tener copias de los datos en varias máquinas: la replicación.`,
      },
    ],
    keyTakeaways: [
      "Elige la base por los patrones de acceso, no por moda.",
      "Relacional para datos relacionados y reglas estrictas; documental para entidades que se leen enteras; clave-valor para búsquedas por clave a gran volumen.",
      "Escribe primero las consultas frecuentes y crea índices que coincidan con ellas.",
      "Una relacional bien indexada es un excelente punto de partida para la mayoría de los sistemas.",
    ],
  },
  {
    slug: "diseno-sistemas-replicacion",
    title: "Replicación: copias de tus datos",
    summary: "Cómo funciona la replicación líder-seguidores, la diferencia entre síncrona y asíncrona y por qué un usuario puede no ver lo que acaba de guardar.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 7,
    module: "Datos a escala",
    objective: "explicar la replicación líder-seguidores, elegir entre replicación síncrona y asíncrona y evitar que un usuario no vea lo que acaba de escribir.",
    blocks: [
      {
        type: "p",
        text: `Tu base de datos atiende todas las lecturas y escrituras de la tienda. Dos problemas: el 90 % del trabajo son lecturas que la saturan, y si la máquina se rompe, la tienda se queda sin datos. Las dos cosas tienen la misma solución: tener varias copias de los datos en distintas máquinas.`,
      },
      {
        type: "term",
        term: "Réplica",
        definition: `una copia completa de la base de datos en otra máquina, que se mantiene actualizada recibiendo los cambios de la base principal.`,
      },
      { type: "h2", text: "Líder y seguidores" },
      {
        type: "term",
        term: "Líder (o primaria)",
        definition: `la única copia que acepta escrituras. Aplica cada cambio y lo envía a las demás copias, llamadas seguidoras o réplicas.`,
      },
      {
        type: "diagram",
        caption: "Las escrituras van al líder; las lecturas se reparten entre las réplicas.",
        layout: "nested",
        root: {
          label: "Base de datos replicada",
          children: [
            { label: "Líder", sub: "recibe todas las escrituras", highlight: true },
            { label: "Réplica 1", sub: "solo lecturas" },
            { label: "Réplica 2", sub: "solo lecturas, otra zona" },
          ],
        },
      },
      {
        type: "p",
        text: `Así ganas dos cosas. Las lecturas se reparten entre varias máquinas. Y si el líder se rompe, una réplica puede tomar su lugar: ese cambio se llama failover y, en las bases gestionadas de la nube, suele ser automático.`,
      },
      {
        type: "check",
        question: "Tu app tiene 95 % de lecturas y la base está saturada. Agregas dos réplicas. ¿Qué mejora y qué no?",
        options: [
          "Mejoran las lecturas, que se reparten; las escrituras siguen yendo todas al líder.",
          "Mejoran las lecturas y las escrituras por igual, porque ahora hay tres máquinas trabajando.",
          "No mejora nada, porque todas las copias tienen los mismos datos y hacen el mismo trabajo.",
        ],
        answer: 0,
        explanation: `Las réplicas escalan lecturas. Cada escritura igual tiene que pasar por el líder, y además copiarse a las réplicas. Para escalar escrituras hace falta otra técnica: el particionado, en la próxima lección.`,
      },
      { type: "h2", text: "¿Esperar a la réplica o no?" },
      {
        type: "compare",
        caption: "Dos formas de copiar cada cambio",
        columns: ["Síncrona", "Asíncrona"],
        rows: [
          { label: "Cómo funciona", values: ["El líder espera que la réplica confirme antes de responder", "El líder responde ya y copia después"] },
          { label: "Velocidad de escritura", values: ["Más lenta", "Más rápida"] },
          { label: "Si el líder se rompe", values: ["La réplica tiene todo", "Se pueden perder los últimos cambios"] },
          { label: "Lecturas en réplicas", values: ["Al día", "Pueden ir algo atrasadas"] },
        ],
      },
      {
        type: "term",
        term: "Retraso de replicación (replication lag)",
        definition: `el tiempo que tarda un cambio del líder en llegar a una réplica asíncrona. Suele ser de milisegundos, pero bajo carga puede llegar a segundos.`,
      },
      {
        type: "p",
        text: `En la práctica es común una mezcla: una réplica síncrona para no perder datos y otras asíncronas para repartir lecturas. Lo que importa es saber cuál usas, porque cambia lo que ven los usuarios.`,
      },
      { type: "h2", text: "Leer lo que acabas de escribir" },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como mandar un cambio de domicilio por correo a tres oficinas. Si vas a la oficina que todavía no recibió la carta, te dicen la dirección vieja, aunque tú ya la cambiaste. Con el tiempo todas se enteran, pero ese rato confunde.`,
      },
      {
        type: "p",
        text: `Un usuario cambia su foto de perfil y recarga la página. La escritura fue al líder, pero la lectura cayó en una réplica atrasada: ve la foto vieja y piensa que la app no funciona. La solución habitual es leer del líder lo que el usuario acaba de cambiar, durante unos segundos después de escribir.`,
      },
      {
        type: "try",
        prompt: "Una app de banco muestra el saldo en la pantalla principal y lo lee de una réplica asíncrona. Un usuario transfiere dinero y vuelve al inicio. ¿Qué puede ver? ¿Qué cambiarías?",
        answer: `Puede ver el saldo anterior a la transferencia durante unos instantes y asustarse o repetir la operación. Conviene leer el saldo del líder después de una operación del propio usuario (o siempre, por ser un dato crítico), y dejar las réplicas para cosas como el historial antiguo o reportes.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: mandar todas las lecturas a las réplicas sin pensar cuáles toleran atraso. Revisa cada pantalla: el catálogo o un reporte aguantan segundos de atraso; el saldo, el stock al pagar o lo que el usuario acaba de editar, no.`,
      },
      {
        type: "check",
        question: "¿Qué ventaja te da una réplica en otra zona de disponibilidad, además de repartir lecturas?",
        options: [
          "Que las escrituras sean más rápidas, porque cada zona escribe en la réplica que tiene más cerca.",
          "Que, si la zona del líder falla, la réplica pueda pasar a ser el nuevo líder y el sistema siga andando.",
          "Que ya no necesites copias de seguridad, porque la réplica guarda todo lo que se borra en el líder.",
        ],
        answer: 1,
        explanation: `Una réplica en otra zona permite el failover ante la caída del líder. Pero no reemplaza las copias de seguridad: si alguien borra una tabla por error, el borrado también se replica.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Las réplicas resuelven lecturas y fallas, pero todas las escrituras siguen pasando por una sola máquina, y todos los datos tienen que caber en ella. Para eso hace falta repartir los datos mismos: el particionado.`,
      },
    ],
    keyTakeaways: [
      "En líder-seguidores, el líder recibe las escrituras y las réplicas reparten lecturas.",
      "Las réplicas escalan lecturas y permiten el failover, pero no escalan escrituras.",
      "La replicación asíncrona es rápida pero tiene retraso; la síncrona no pierde datos pero es más lenta.",
      "Lee del líder lo que el usuario acaba de cambiar y los datos críticos.",
    ],
  },
  {
    slug: "diseno-sistemas-particionado",
    title: "Particionado (sharding)",
    summary: "Repartir los datos entre varias bases para escalar escrituras y almacenamiento: por rango, por hash, hashing consistente y cómo elegir la clave.",
    skillId: "diseno-sistemas",
    level: "avanzado",
    minutes: 8,
    module: "Datos a escala",
    objective: "elegir una clave de particionado que reparta la carga y haga baratas las consultas frecuentes, y reconocer un shard caliente.",
    blocks: [
      {
        type: "p",
        text: `Tu app de mensajería recibe 12.000 mensajes por segundo y acumula 150 TB. Las réplicas no ayudan: cada una tiene todos los datos y todas las escrituras pasan por el líder. Ninguna máquina aguanta eso sola. Hay que repartir los datos mismos entre varias bases.`,
      },
      {
        type: "term",
        term: "Particionado (sharding)",
        definition: `dividir los datos en partes y guardar cada parte en una base distinta, de modo que cada una tenga solo una porción de los datos y de las escrituras.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como el padrón electoral repartido en mesas por apellido: A–F en la mesa 1, G–M en la 2, y así. Cada mesa atiende solo a sus votantes y nadie hace una fila enorme. Pero si tienes que encontrar a todos los que nacieron en 1990, tienes que preguntar en todas las mesas.`,
      },
      { type: "h2", text: "La clave de particionado" },
      {
        type: "term",
        term: "Clave de particionado",
        definition: `el campo que decide en qué parte (shard) va cada dato, por ejemplo el id de la conversación o del usuario.`,
      },
      {
        type: "list",
        items: [
          "**Por rango:** apellidos A–M en un shard, N–Z en otro, o por fechas. Facilita consultas por rango, pero puede concentrar la carga.",
          "**Por hash:** se calcula un número a partir de la clave y se reparte según ese número. Reparte parejo, pero las consultas por rango tocan todos los shards.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { createHash } from "node:crypto";

const SHARDS = ["db-a", "db-b", "db-c", "db-d"];

function shardPara(conversacionId: string): string {
  const hash = createHash("sha256").update(conversacionId).digest();
  return SHARDS[hash.readUInt32BE(0) % SHARDS.length];
}

// Todos los mensajes de una conversación quedan en el mismo shard.
shardPara("conv-42"); // siempre el mismo resultado`,
        caption: "Reparto por hash: el mismo id siempre da el mismo shard.",
      },
      {
        type: "p",
        text: `La función calcula un hash del id, toma sus primeros bytes como número y usa el resto de dividir por la cantidad de shards. El mismo id siempre cae en el mismo lugar, y los ids distintos se reparten parejo. Como la clave es la conversación, «últimos mensajes de la conversación 42» consulta un único shard.`,
      },
      {
        type: "check",
        question: "Particionas los mensajes por id de conversación. ¿Qué consulta se vuelve cara?",
        options: [
          "Los últimos 50 mensajes de una conversación, ordenados por fecha.",
          "Todos los mensajes que un usuario escribió en todas sus conversaciones.",
          "Agregar un mensaje nuevo a una conversación que ya tiene miles de mensajes.",
        ],
        answer: 1,
        explanation: `Los mensajes de un usuario están repartidos en las conversaciones de todos los shards, así que hay que preguntarles a todos y juntar los resultados. La clave decide qué consultas son baratas: elígela por la consulta más frecuente.`,
      },
      { type: "h2", text: "El shard caliente" },
      {
        type: "p",
        text: `Una mala clave concentra el trabajo. Si particionas por país y la mitad de tus usuarios está en Brasil, el shard de Brasil recibe la mitad de la carga y limita todo el sistema. Lo mismo pasa si particionas por fecha: todas las escrituras de hoy caen en el mismo shard.`,
      },
      {
        type: "try",
        prompt: "En una red social, particionas las publicaciones por id de autor. Una cantante famosa con 50 millones de seguidores publica y todos leen su publicación a la vez. ¿Qué pasa y qué podrías hacer?",
        answer: `Su shard recibe una avalancha de lecturas: es un shard caliente. Las publicaciones populares se sirven desde una caché delante de la base, y para cuentas extremas se pueden usar réplicas extra o repartir sus datos con una clave compuesta. Las celebridades suelen recibir un tratamiento especial en estos diseños.`,
      },
      { type: "h2", text: "Agregar shards sin mover todo" },
      {
        type: "p",
        text: `El reparto con resto de la división tiene un problema: si pasas de 4 a 5 shards, casi todas las claves cambian de lugar y hay que mover casi todos los datos. El **hashing consistente** ubica shards y claves como puntos en un reloj: cada clave va al primer shard que encuentra avanzando. Al sumar un shard, solo se mudan las claves del tramo que ocupa.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Particionar complica mucho: las consultas que cruzan shards son lentas, las transacciones entre shards son difíciles y los cambios de esquema se multiplican. Antes, agota lo simple: índices, caché, réplicas y una máquina más grande. Particiona cuando los números lo exijan.`,
      },
      {
        type: "check",
        question: "Una app de facturación para pymes tiene 3.000 clientes y cada uno consulta solo sus facturas. Algún día podría necesitar sharding. ¿Qué clave elegirías?",
        options: [
          "La fecha de la factura, para repartir por mes y que cada partición tenga un tamaño parecido.",
          "El id del cliente (la pyme), porque casi todas las consultas son de un solo cliente.",
          "El monto de la factura, para que las facturas grandes y las chicas queden en particiones distintas.",
        ],
        answer: 1,
        explanation: `Cada consulta es «las facturas de este cliente», así que con el id del cliente tocas un único shard. Por fecha, todas las escrituras de hoy irían al mismo shard y las consultas de un cliente cruzarían muchos.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Con datos copiados y repartidos en muchas máquinas aparece una pregunta inevitable: ¿qué pasa cuando esas máquinas no pueden hablar entre sí? La respuesta es el teorema CAP, la próxima lección.`,
      },
    ],
    keyTakeaways: [
      "El particionado reparte datos y escrituras entre varias bases; las réplicas, no.",
      "La clave de particionado decide qué consultas son baratas: elígela por la consulta más frecuente.",
      "Una mala clave crea shards calientes que limitan todo el sistema.",
      "El hashing consistente permite sumar shards moviendo solo una parte de los datos.",
    ],
  },
  {
    slug: "diseno-sistemas-cap-y-consistencia",
    title: "CAP y modelos de consistencia",
    summary: "Qué dice el teorema CAP, cuándo priorizar consistencia o disponibilidad y qué agrega PACELC sobre latencia, con casos reales.",
    skillId: "diseno-sistemas",
    level: "avanzado",
    minutes: 7,
    module: "Datos a escala",
    objective: "decidir, para cada parte de un sistema, si ante una falla de red conviene priorizar la consistencia o la disponibilidad.",
    blocks: [
      {
        type: "p",
        text: `Tu tienda tiene la base de datos copiada en dos centros de datos. Un día se corta la conexión entre ellos: los dos siguen funcionando, pero no pueden hablar. Llega un cliente a uno de ellos a comprar el último televisor en stock. ¿Le vendes, sin saber si el otro centro ya lo vendió, o le dices que espere?`,
      },
      {
        type: "term",
        term: "Partición de red",
        definition: `una falla en la que partes del sistema siguen funcionando pero no pueden comunicarse entre sí, por ejemplo por un cable cortado entre centros de datos.`,
      },
      { type: "h2", text: "Qué dice CAP" },
      {
        type: "p",
        text: `El teorema CAP dice que, cuando ocurre una partición de red, un sistema con datos copiados tiene que elegir entre dos cosas:`,
      },
      {
        type: "list",
        items: [
          "**Consistencia (C):** toda lectura ve la última escritura confirmada. Si no puede garantizarlo, prefiere no responder.",
          "**Disponibilidad (A):** toda parte que funciona responde, aunque sea con un dato que quizá no esté al día.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Dos sucursales de un banco se quedan sin conexión. Una opción: no dejar retirar dinero hasta que vuelva la línea (consistencia). Otra: dejar retirar y reconciliar las cuentas después, aceptando algún descubierto (disponibilidad). Ninguna es incorrecta; depende de qué es peor para el negocio.`,
      },
      {
        type: "p",
        text: `La P no es opcional: en un sistema repartido en varias máquinas, las fallas de red pasan. Por eso la elección real no es «cuáles dos de tres», sino qué hacer cuando la red falle: rechazar pedidos para no mostrar datos viejos, o responder igual y arreglarlo después.`,
      },
      {
        type: "check",
        question: "Durante una partición de red, un sistema de reservas de asientos de avión debe evitar vender dos veces el mismo asiento. ¿Qué prioriza?",
        options: [
          "Disponibilidad: es mejor vender y después ver qué hacer con los pasajeros que quedan sin asiento.",
          "Consistencia: es mejor rechazar algunas reservas un rato que vender un asiento dos veces.",
          "Ninguna: CAP no aplica a reservas, porque cada asiento es un dato chico que se guarda en un solo lugar.",
        ],
        answer: 1,
        explanation: `Vender dos veces el mismo asiento es un problema serio con el pasajero. Rechazar o demorar reservas durante la falla es molesto pero recuperable. Por eso este sistema elige consistencia (CP).`,
      },
      { type: "h2", text: "Consistencia eventual" },
      {
        type: "term",
        term: "Consistencia eventual",
        definition: `la promesa de que, si dejan de llegar cambios, todas las copias terminarán mostrando el mismo valor, aunque por un rato muestren valores distintos.`,
      },
      {
        type: "compare",
        caption: "Qué conviene priorizar en distintas partes de un mismo sistema",
        columns: ["Prioriza", "Por qué"],
        rows: [
          { label: "Saldo y pagos", values: ["Consistencia", "Un dato viejo puede cobrar dos veces"] },
          { label: "Stock al confirmar la compra", values: ["Consistencia", "No vender lo que no hay"] },
          { label: "Contador de «me gusta»", values: ["Disponibilidad", "Que tarde unos segundos no importa"] },
          { label: "Carrito de compras", values: ["Disponibilidad", "Mejor dejar agregar y unir los cambios después"] },
        ],
      },
      {
        type: "p",
        text: `Fíjate que la tabla mezcla decisiones dentro de un mismo sistema. No eliges CP o AP para toda tu empresa: lo eliges para cada dato según el costo de equivocarse. Muchas bases permiten ajustar esto por consulta.`,
      },
      { type: "h2", text: "PACELC: también cuando todo funciona bien" },
      {
        type: "p",
        text: `CAP solo habla de las fallas. PACELC completa la idea: si hay partición (P), eliges entre disponibilidad y consistencia (A o C); si no (E, de «else»), eliges entre latencia y consistencia (L o C). Esperar a que varias copias confirmen da consistencia, pero cada operación tarda más.`,
      },
      {
        type: "try",
        prompt: "Diseñas una app de delivery. Piensa en tres datos: la ubicación del repartidor en el mapa, el estado de pago del pedido y la lista de restaurantes abiertos. ¿Qué priorizarías para cada uno?",
        answer: `Ubicación del repartidor: disponibilidad y baja latencia; si se ve unos segundos atrasada, no pasa nada. Estado de pago: consistencia; no puedes mostrar «pagado» si no lo está ni cobrar dos veces. Restaurantes abiertos: disponibilidad con caché; un atraso de un minuto es tolerable.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: decir «elijo una base AP porque es más disponible» para todo el sistema. Lo que importa es identificar qué datos no toleran estar viejos y protegerlos, y dejar que el resto priorice velocidad y disponibilidad.`,
      },
      {
        type: "check",
        question: "Un compañero dice: «nuestra base es CA, así que no tenemos que preocuparnos por CAP». ¿Qué le responderías?",
        options: [
          "Que tiene razón si usan una base relacional, porque esas garantizan consistencia y disponibilidad a la vez.",
          "Que si el sistema está repartido en varias máquinas, las particiones pasan igual: importa qué hace la base entonces.",
          "Que CAP solo aplica a bases documentales, así que con una relacional no tienen de qué preocuparse.",
        ],
        answer: 1,
        explanation: `No se puede elegir «no tener particiones»: las redes fallan. Un sistema que dice ser CA en realidad está decidiendo algo cuando la red se corta, aunque no lo sepa. Conviene saber qué decide.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Terminaste el bloque de datos. Ahora vas a ver cómo se comunican las partes del sistema, empezando por la cara que ven los clientes: la API.`,
      },
    ],
    keyTakeaways: [
      "Ante una partición de red, un sistema elige entre consistencia y disponibilidad.",
      "Las particiones pasan siempre: la decisión real es qué hacer cuando ocurren.",
      "Se elige por dato: pagos y stock priorizan consistencia; contadores y carritos, disponibilidad.",
      "PACELC: incluso sin fallas hay un trade-off entre latencia y consistencia.",
    ],
  },
  {
    slug: "diseno-sistemas-disenar-la-api",
    title: "Diseñar la API del sistema",
    summary: "Definir las operaciones principales de un sistema, paginar con cursor, aceptar reintentos sin duplicar y elegir entre REST, WebSocket y gRPC.",
    skillId: "diseno-sistemas",
    level: "intermedio",
    minutes: 7,
    module: "Comunicación entre servicios",
    objective: "definir las operaciones principales de un sistema, paginar con cursor y elegir entre REST, WebSocket y gRPC según el caso.",
    blocks: [
      {
        type: "p",
        text: `Ya tienes requisitos y estimaciones del chat de soporte. Antes de dibujar cajas, falta decir con precisión qué entra y qué sale del sistema. Escribir la API te obliga a concretar: ¿cómo se envía un mensaje? ¿Cómo se pide el historial? ¿Cómo se entera el operador de que llegó algo nuevo?`,
      },
      {
        type: "term",
        term: "API",
        definition: `el contrato que dice qué operaciones ofrece un sistema a quien lo usa, qué datos recibe cada una y qué devuelve.`,
      },
      { type: "h2", text: "Tres o cuatro operaciones bastan" },
      {
        type: "code",
        lang: "http",
        code: `POST /conversaciones/{id}/mensajes        → envía un mensaje
     { "texto": "Hola, mi pedido no llegó" }
     ← 201 { "id": "m_981", "creadoEn": "2026-12-01T21:04:00Z" }

GET  /conversaciones/{id}/mensajes?limite=50&cursor=m_931
     ← 200 { "mensajes": [ ... ], "siguienteCursor": "m_881" }

WS   /tiempo-real                         → mensajes nuevos al instante`,
        caption: "Lo mínimo para el chat: enviar, leer el historial y recibir en tiempo real.",
      },
      {
        type: "p",
        text: `No hace falta escribir toda la API en una entrevista o en un primer diseño. Con las operaciones que cubren los requisitos funcionales alcanza. Mira que el historial no devuelve todo: devuelve 50 mensajes y un cursor para pedir los siguientes.`,
      },
      { type: "h2", text: "Paginar con cursor" },
      {
        type: "term",
        term: "Paginación con cursor",
        definition: `devolver los resultados por partes, con una marca (el cursor) que indica dónde seguir, en lugar de un número de página.`,
      },
      {
        type: "p",
        text: `La alternativa clásica es \`?pagina=3\`, que la base traduce como «salta los primeros 100». Con muchos datos, saltar se vuelve lento, porque la base igual recorre lo que salta. Y si llegan mensajes nuevos mientras paginas, se corre todo y ves repetidos. El cursor dice «dame los anteriores a este», que con un índice es rápido y estable.`,
      },
      {
        type: "check",
        question: "Un feed con millones de publicaciones usa `?pagina=N`. Los usuarios se quejan de que ven publicaciones repetidas al bajar. ¿Qué lo explica mejor?",
        options: [
          "Un error en el navegador del usuario, que guarda en caché la página anterior y la vuelve a mostrar.",
          "Entre una página y la siguiente llegaron publicaciones nuevas y corrieron todo; un cursor lo evitaría.",
          "Que la base de datos duplica publicaciones cuando muchos usuarios publican en el mismo segundo.",
        ],
        answer: 1,
        explanation: `Con números de página, cada publicación nueva empuja las demás un lugar. La página siguiente repite lo que ya viste. Un cursor ancla la posición en un elemento concreto y no se corre.`,
      },
      { type: "h2", text: "Reintentar sin duplicar" },
      {
        type: "p",
        text: `El celular manda un pago, la red se corta y no llega la respuesta. ¿Se cobró o no? Si la app reintenta, puede cobrar dos veces. La solución es que el cliente mande un identificador único por operación, una clave de idempotencia, y que el servidor no repita lo que ya hizo con esa clave.`,
      },
      {
        type: "term",
        term: "Idempotente",
        definition: `una operación que da el mismo resultado si se hace una vez o varias: repetirla no tiene efectos extra.`,
      },
      {
        type: "try",
        prompt: "¿Cuáles de estas operaciones son naturalmente idempotentes? Leer un perfil, poner la foto de perfil en X, sumar 100 pesos al saldo, borrar el mensaje 42.",
        answer: `Leer un perfil, poner la foto en X y borrar el mensaje 42 son idempotentes: repetirlas deja todo igual. Sumar 100 pesos no lo es: cada repetición suma otra vez. Esa necesita una clave de idempotencia para poder reintentarse sin riesgo.`,
      },
      { type: "h2", text: "REST, WebSocket o gRPC" },
      {
        type: "compare",
        caption: "Tres estilos de comunicación y cuándo conviene cada uno",
        columns: ["Cómo funciona", "Úsalo para"],
        rows: [
          { label: "REST sobre HTTP", values: ["El cliente pide y el servidor responde", "La mayoría de las APIs públicas y web"] },
          { label: "WebSocket", values: ["Una conexión abierta por la que el servidor puede enviar cuando quiera", "Chats, notificaciones y datos en vivo"] },
          { label: "gRPC", values: ["Llamadas tipadas con un formato binario compacto", "Comunicación interna entre servicios de tu sistema"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: usar consultas repetidas cada segundo («¿hay mensajes nuevos?») para algo en tiempo real. Con miles de usuarios, son miles de pedidos por segundo que casi siempre responden «no». Para eso existen WebSocket o los eventos enviados por el servidor.`,
      },
      {
        type: "check",
        question: "Diseñas la API de una app de delivery. ¿Qué combinación es más razonable?",
        options: [
          "Todo con WebSocket, incluso crear el pedido y consultar el menú, para tener una sola conexión abierta.",
          "REST para crear pedidos y consultar el menú, y WebSocket para seguir al repartidor en el mapa.",
          "Que la app consulte por REST la ubicación del repartidor cada 100 milisegundos.",
        ],
        answer: 1,
        explanation: `Crear un pedido o ver el menú son pedidos puntuales: REST encaja. La ubicación cambia todo el tiempo y el servidor tiene que avisar: WebSocket. Consultar cada 100 ms multiplica la carga sin necesidad.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `No todo lo que dispara una operación tiene que pasar mientras el usuario espera. En la próxima lección vas a ver cómo las colas y los eventos sacan trabajo del camino crítico.`,
      },
    ],
    keyTakeaways: [
      "La API es el contrato: con las tres o cuatro operaciones principales alcanza para diseñar.",
      "Pagina con cursor: es más rápido y no repite elementos cuando llegan datos nuevos.",
      "Las operaciones que no son idempotentes necesitan una clave de idempotencia para reintentarse.",
      "REST para pedidos puntuales, WebSocket para tiempo real, gRPC entre servicios internos.",
    ],
  },
];

export default lessons;
