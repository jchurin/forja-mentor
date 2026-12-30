import type { Lesson } from "../../types";

/** RAG y búsqueda semántica — Buscar mejor y En producción (lecciones 15–21). */
const lessons: Lesson[] = [
  // ───────────────────────── 15 ─────────────────────────
  {
    slug: "rag-reescribir-la-consulta",
    title: "Reescribir la consulta en una conversación",
    summary: "Convierte preguntas de seguimiento como «¿y para Chile?» en consultas completas que la búsqueda entiende, y sabe cuándo no buscar.",
    skillId: "rag",
    level: "intermedio",
    minutes: 7,
    module: "Buscar mejor",
    objective: "convertir preguntas de seguimiento en consultas que se entienden solas antes de buscar, y decidir cuándo vale la pena hacerlo.",
    blocks: [
      {
        type: "p",
        text: "Un cliente pregunta «¿cuánto tarda un envío a Córdoba?» y tu asistente responde bien. Después escribe: «¿y a Santiago de Chile?». Tu sistema busca exactamente ese texto, «¿y a Santiago de Chile?», y trae fragmentos sobre turismo en Santiago. La pregunta tenía sentido en la conversación, pero no sola.",
      },
      {
        type: "term",
        term: "Pregunta de seguimiento",
        definition: "una pregunta que depende de lo que se habló antes: «¿y para Chile?», «¿y si es en cuotas?», «¿eso aplica también a empresas?».",
      },
      {
        type: "term",
        term: "Reescritura de la consulta",
        definition: "usar un modelo para transformar la pregunta del usuario, junto con la conversación, en una consulta completa y clara para la búsqueda.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina que atiendes un teléfono y tienes que pasarle el pedido a un compañero del depósito que no escuchó la llamada. No le dices «¿y a Chile?»: le dices «¿cuánto tarda un envío a Santiago de Chile?». La reescritura es eso: traducir la conversación a un pedido que se entienda solo.",
      },
      { type: "h2", text: "Reescribir antes de buscar" },
      {
        type: "diagram",
        caption: "La búsqueda recibe la consulta reescrita; el modelo final recibe la pregunta original y la conversación.",
        layout: "flow",
        nodes: [
          { label: "Conversación", sub: "últimos mensajes" },
          { label: "Reescribir", sub: "modelo chico y rápido", highlight: true },
          { label: "Consulta completa", sub: "«envío a Santiago de Chile»" },
          { label: "Búsqueda", sub: "híbrida + re-ranking" },
        ],
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Pedirle a un modelo una consulta autónoma (llamarAlModelo representa tu cliente de API)",
        code: `async function consultaAutonoma(historial: Mensaje[], pregunta: string) {
  if (historial.length === 0) return pregunta; // primera pregunta: no hace falta
  const ultimos = historial.slice(-6).map((m) => m.rol + ": " + m.texto).join("\\n");
  const instruccion =
    "Reescribe la última pregunta para que se entienda sin la conversación. " +
    "Conserva nombres, códigos y números exactos. Devuelve solo la pregunta reescrita.";
  return llamarAlModelo({
    system: instruccion,
    user: "Conversación:\\n" + ultimos + "\\n\\nÚltima pregunta: " + pregunta,
  });
}`,
      },
      {
        type: "p",
        text: "Solo reescribes si hay conversación previa. Tomas los últimos mensajes, no toda la historia, para que sea rápido y barato. La instrucción pide conservar nombres y códigos exactos: un modelo que «mejora» `PAY-0193` a «error de pago» arruina la búsqueda por palabras clave. Para este paso suele alcanzar un modelo chico.",
      },
      {
        type: "check",
        question: "Conversación: «¿El plan Pyme Plus incluye factura electrónica?» → «Sí…» → «¿Y cuánto cuesta?». ¿Cuál es la mejor consulta reescrita?",
        options: [
          "«¿Y cuánto cuesta?»",
          "«¿Cuánto cuesta el plan Pyme Plus?»",
          "«Precios de planes con factura electrónica»",
        ],
        answer: 1,
        explanation: "La primera no dice qué cuesta. La tercera cambia el sentido: busca todos los planes con factura electrónica. La buena conserva el nombre exacto y lo que se pregunta.",
      },
      { type: "h2", text: "Otras transformaciones y sus costos" },
      {
        type: "list",
        items: [
          "**Varias consultas:** generar dos o tres formas de preguntar lo mismo, buscar con todas y fusionar con RRF. Ayuda con preguntas ambiguas.",
          "**Separar preguntas compuestas:** «¿cuánto cuesta y cuánto tarda?» se busca mejor como dos consultas.",
          "**No buscar:** un «gracias» o «hola» no necesita búsqueda; puedes detectarlo y ahorrarte el paso.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cada transformación es una llamada más a un modelo antes de buscar: suma latencia y costo en cada pregunta, y puede equivocarse. Agrégalas una a una, midiendo si mejoran tu evaluación. Registra siempre la consulta reescrita en tus logs: sin ella, depurar es imposible.",
      },
      {
        type: "p",
        text: "Un paso más allá es dejar que el modelo decida cuándo buscar, qué buscar y si necesita buscar otra vez con lo que encontró. Eso es usar la búsqueda como una **herramienta** de un agente, y se ve en la ruta *Agentes de IA*. Es más flexible, pero más difícil de controlar y de medir.",
      },
      {
        type: "try",
        prompt: "Reescribe estas preguntas de seguimiento. Conversación: el usuario preguntó por la tarjeta Black del banco y su costo de mantenimiento. Ahora pregunta: a) «¿tiene seguro de viaje?», b) «¿y la Gold?», c) «ok, gracias».",
        answer: "a) «¿La tarjeta Black incluye seguro de viaje?». b) «¿Cuál es el costo de mantenimiento de la tarjeta Gold?»: la pregunta cambia de tarjeta pero conserva el tema. c) No hace falta buscar: es un cierre de conversación. Si tu reescritura intenta buscar «ok gracias», está gastando dinero y puede traer fragmentos sin sentido.",
      },
      {
        type: "check",
        question: "Después de agregar la reescritura, las búsquedas por códigos de error empeoraron. ¿Qué es lo más probable?",
        options: [
          "Que el modelo de reescritura está cambiando o «explicando» los códigos en vez de copiarlos tal cual.",
          "Que la base vectorial no soporta consultas reescritas y vuelve en silencio a la búsqueda por palabras.",
          "Que el re-ranker dejó de funcionar porque las consultas reescritas son más largas.",
        ],
        answer: 0,
        explanation: "Es una falla clásica: el modelo parafrasea `E-4012` como «error de conexión» y la búsqueda por palabras clave pierde la coincidencia exacta. Pide en la instrucción conservar códigos y compara la consulta original con la reescrita en tus logs.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu búsqueda ya es buena. Ahora empieza el módulo de producción, y lo primero no es calidad sino seguridad: asegurarte de que ninguna búsqueda devuelva datos que la persona no puede ver.",
      },
    ],
    keyTakeaways: [
      "Las preguntas de seguimiento no se entienden solas: reescríbelas con la conversación antes de buscar.",
      "La reescritura debe conservar nombres, códigos y números exactos.",
      "Varias consultas o preguntas separadas pueden ayudar, pero cada paso suma costo y latencia: mide.",
      "Registra la consulta reescrita: es imprescindible para depurar.",
    ],
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    slug: "rag-filtros-por-permisos",
    title: "Filtros por permisos: que nadie vea lo ajeno",
    summary: "Cómo garantizar que cada búsqueda devuelva solo lo que esa persona puede ver: filtrar por cliente y permisos antes de recuperar, nunca después.",
    skillId: "rag",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "aplicar filtros de cliente y permisos en la recuperación para que el modelo nunca reciba datos que el usuario no puede ver.",
    blocks: [
      {
        type: "p",
        text: "Tu asistente de RR. HH. indexa todos los documentos de la empresa, incluidas las planillas de sueldos. Un empleado pregunta «¿cuánto gana mi jefe?». La búsqueda encuentra la planilla, se la pasa al modelo y el modelo responde con el número exacto. Nadie hackeó nada: el sistema hizo lo que se le pidió.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un archivo con carpetas bajo llave. Una buena secretaria no saca la carpeta confidencial, la lee y después decide no contarte lo que dice: directamente no la saca si no tienes la llave. El modelo es como alguien que cuenta todo lo que tiene en la mano; la única protección es no dárselo.",
      },
      {
        type: "term",
        term: "Control de acceso",
        definition: "las reglas que dicen quién puede ver qué. En RAG, se aplican en la búsqueda para que solo se recuperen fragmentos que esa persona tiene permitido leer.",
      },
      {
        type: "term",
        term: "Aislamiento entre clientes (multi-tenant)",
        definition: "garantizar que los datos de cada cliente queden separados, de modo que una consulta de la empresa A nunca pueda devolver datos de la empresa B.",
      },
      { type: "h2", text: "La regla: filtrar antes, no después" },
      {
        type: "compare",
        caption: "Dónde se puede aplicar el permiso y qué tan seguro es",
        columns: ["Cómo funciona", "¿Es seguro?"],
        rows: [
          { label: "En el prompt", values: ["«No reveles datos de sueldos»", "No: el modelo ya tiene el dato y puede soltarlo"] },
          { label: "Después de buscar, en código", values: ["Buscas top 50 y descartas lo prohibido", "Frágil: un error y se filtra; y puedes quedarte sin resultados"] },
          { label: "Dentro de la búsqueda", values: ["El `WHERE` solo deja pasar lo permitido", "Sí: lo prohibido nunca sale de la base"] },
        ],
      },
      {
        type: "code",
        lang: "sql",
        caption: "El filtro de permisos va en la misma consulta que la búsqueda vectorial",
        code: `SELECT id, doc_id, texto, url
FROM fragmentos
WHERE tenant_id = $2                          -- solo la empresa de quien pregunta
  AND (visibilidad = 'publica'
       OR grupos_permitidos && $3::text[])    -- o algún grupo del usuario
  AND modelo = $4
ORDER BY embedding <=> $1
LIMIT 40;`,
      },
      {
        type: "p",
        text: "`$2` y `$3` no vienen de lo que escribe el usuario: salen de su sesión autenticada en tu backend. El operador `&&` de Postgres es verdadero si los dos arrays comparten algún elemento (`::text[]` le indica que `$3` es un array de textos). Así, un fragmento se recupera solo si es público dentro de la empresa o si el usuario pertenece a alguno de los grupos autorizados.",
      },
      {
        type: "check",
        question: "Tu API recibe `{ pregunta, tenantId }` desde el navegador y usa ese `tenantId` para filtrar. ¿Cuál es el problema?",
        options: [
          "Ninguno: el filtro por cliente está en la consulta SQL, así que la búsqueda nunca mezcla empresas.",
          "Que cualquiera puede cambiar el `tenantId` en la petición y ver datos de otra empresa; debe salir de la sesión.",
          "Que el `tenantId` debería ir en el prompt y no en el SQL, para que el modelo sepa a quién responde.",
        ],
        answer: 1,
        explanation: "El filtro está bien ubicado, pero confía en un dato que controla el usuario. La identidad y los permisos siempre se obtienen en el servidor, de la sesión, nunca del cuerpo de la petición.",
      },
      { type: "h2", text: "Los detalles donde se escapan los datos" },
      {
        type: "list",
        items: [
          "**Todas las búsquedas filtran:** la vectorial, la de palabras clave y cualquier caché de resultados.",
          "**Permisos sincronizados:** si alguien pierde acceso a un documento en el sistema de origen, el índice tiene que enterarse.",
          "**Cachés por usuario:** una respuesta guardada para un gerente no puede servirse a un empleado que pregunta lo mismo.",
          "**Logs con cuidado:** los fragmentos recuperados son datos sensibles; no los guardes donde los lee cualquiera.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si tus clientes exigen un aislamiento muy fuerte, hay opciones más estrictas que un `WHERE`: una tabla, un esquema o incluso una base por cliente, o la seguridad a nivel de fila de Postgres (RLS), que aplica el filtro aunque alguien se olvide de escribirlo. Son más trabajo de operar, pero reducen el impacto de un error.",
      },
      {
        type: "try",
        prompt: "Escribe tres pruebas automáticas que agregarías para tener confianza en que tu RAG no filtra datos entre clientes ni entre grupos.",
        answer: "Por ejemplo: 1) indexar un documento con una frase única en el cliente A y verificar que una búsqueda de esa frase desde el cliente B devuelve cero resultados; 2) un documento solo para «gerencia» no aparece para un usuario sin ese grupo, aunque la pregunta sea idéntica a su título; 3) después de quitarle a un usuario el acceso a un documento y sincronizar, ese documento deja de aparecer. Corre estas pruebas en cada despliegue.",
      },
      {
        type: "check",
        question: "Para «simplificar», un compañero propone buscar sin filtro y pedirle al modelo: «solo usa los fragmentos del cliente actual». ¿Qué le respondes?",
        options: [
          "Que está bien si el modelo es grande y sigue bien las instrucciones del mensaje de sistema al pie de la letra.",
          "Que el modelo recibiría datos de otros clientes sin garantía de que no los use; el filtro va en la búsqueda.",
          "Que está bien si además se registra en los logs qué cliente preguntó y qué fragmentos usó.",
        ],
        answer: 1,
        explanation: "Las instrucciones son probabilísticas: el modelo puede equivocarse o ser manipulado con una inyección de prompt. Un control de acceso tiene que ser determinista, y eso solo lo da el filtro en la búsqueda.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con la seguridad resuelta, la pregunta es otra: ¿cómo sabes si tu búsqueda es buena? Probar a mano con cinco preguntas no alcanza. En la próxima lección vas a medirla con números.",
      },
    ],
    keyTakeaways: [
      "Lo que el modelo recibe puede terminar en la respuesta: el permiso se aplica antes de recuperar.",
      "Filtra por cliente y permisos dentro de la consulta, con datos que salen de la sesión autenticada.",
      "Todas las búsquedas, cachés y logs tienen que respetar los mismos permisos.",
      "Prueba el aislamiento con tests automáticos en cada despliegue.",
    ],
    practice: ["rag-recuperacion-segura"],
  },

  // ───────────────────────── 17 ─────────────────────────
  {
    slug: "rag-evaluar-la-recuperacion",
    title: "Evaluar la recuperación: recall@k y precisión@k",
    summary: "Mide tu búsqueda con números: arma un set de preguntas con sus fragmentos correctos y calcula recall@k y precisión@k antes de cambiar nada.",
    skillId: "rag",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "armar un set de evaluación y calcular recall@k y precisión@k para decidir si un cambio en la búsqueda la mejora.",
    blocks: [
      {
        type: "p",
        text: "Cambiaste el tamaño de los fragmentos de 300 a 500 tokens. Probaste cinco preguntas y «parece que anda mejor». Una semana después, soporte avisa que ahora fallan las preguntas sobre facturación. Sin una medida, cada cambio es una apuesta y cada arreglo puede romper otra cosa.",
      },
      {
        type: "term",
        term: "Set de evaluación",
        definition: "una lista de preguntas reales, cada una con los fragmentos o documentos que deberían recuperarse para responderla. Es tu examen fijo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una red de pesca. Te importan dos cosas: cuántos de los peces que buscabas atrapaste (recall) y cuánto de lo que sacaste son esos peces y no basura (precisión). Una red gigante atrapa todo pero trae mucha basura; una red chiquita trae poco y limpio, pero se le escapan peces.",
      },
      { type: "h2", text: "Las dos medidas" },
      {
        type: "term",
        term: "Recall@k",
        definition: "de todos los fragmentos relevantes para una pregunta, qué fracción aparece entre los primeros k resultados.",
      },
      {
        type: "term",
        term: "Precisión@k",
        definition: "de los primeros k resultados, qué fracción es relevante.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Recall@k y precisión@k para una pregunta",
        code: `function medir(recuperados: string[], relevantes: string[], k: number) {
  const topK = recuperados.slice(0, k);
  const aciertos = topK.filter((id) => relevantes.includes(id)).length;
  return {
    recall: aciertos / relevantes.length,  // ¿encontré lo que había?
    precision: aciertos / k,               // ¿cuánto de lo que traje sirve?
  };
}

// Relevantes: F2 y F8. La búsqueda trajo F5, F2, F9, F1, F8.
medir(["F5", "F2", "F9", "F1", "F8"], ["F2", "F8"], 3); // recall 0.5, precision ≈ 0.33
medir(["F5", "F2", "F9", "F1", "F8"], ["F2", "F8"], 5); // recall 1,   precision 0.4`,
      },
      {
        type: "p",
        text: "Con k = 3 encontraste uno de los dos relevantes: recall 0,5. De los 3 que trajiste, solo uno servía: precisión de un tercio. Con k = 5 encontraste los dos, pero trajiste más ruido. Fíjate que subir k casi siempre sube el recall y baja la precisión. Calculas esto para cada pregunta y promedias.",
      },
      {
        type: "check",
        question: "En RAG, ¿por qué suele importar más el recall@k que la precisión@k en la etapa de búsqueda?",
        options: [
          "Porque la precisión no se puede medir en búsquedas semánticas, ya que no hay una respuesta exacta.",
          "Porque si el fragmento correcto no se recupera, el modelo no puede responder bien; algo de ruido se tolera.",
          "Porque el recall siempre es más alto que la precisión, así que es la métrica que mejor se ve en los informes.",
        ],
        answer: 1,
        explanation: "Un fragmento que no llegó no se puede usar. Por eso se busca un recall alto en la búsqueda amplia y después el re-ranker sube la precisión de lo que se entrega al modelo.",
      },
      { type: "h2", text: "Cómo armar el set" },
      {
        type: "list",
        ordered: true,
        items: [
          "Junta preguntas reales: logs del buscador, tickets, consultas a soporte. Unas decenas para empezar, más con el tiempo.",
          "Para cada una, marca qué documentos o fragmentos la responden. Mejor si lo hace alguien que conoce el tema.",
          "Incluye casos difíciles: códigos, siglas, preguntas sin respuesta en los documentos y de distintos clientes.",
          "Corre la evaluación antes y después de cada cambio, y guarda los resultados para comparar.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Marca relevantes por **documento** además de por fragmento. Si cambias cómo fragmentas, los ids de fragmento cambian y tu set queda obsoleto; los ids de documento se mantienen. También puedes usar un modelo para proponer preguntas a partir de tus documentos, pero revísalas: tienden a copiar las palabras exactas del texto y resultan más fáciles que las reales.",
      },
      {
        type: "try",
        prompt: "Con tu set de 80 preguntas, el cambio A da recall@5 de 0,72 y el cambio B, de 0,74. B además suma un segundo de latencia. ¿Lo adoptas? ¿Qué más mirarías?",
        answer: "Con 80 preguntas, una diferencia de 0,02 puede ser ruido (son una o dos preguntas). Miraría qué preguntas cambiaron de resultado: si B arregla casos importantes, como códigos de error frecuentes, puede valer el segundo extra; si no, me quedo con A. Una mejora chica en promedio no justifica sola un costo fijo en cada pregunta.",
      },
      {
        type: "p",
        text: "Esto mide la **recuperación**. La respuesta final se evalúa aparte: si es correcta, si es fiel al contexto, si cita bien. Para eso se usan otras técnicas, como un modelo que juzga respuestas, y se ven en la ruta *Evals, seguridad y LLMOps*. Separar las dos evaluaciones te dice en qué mitad está el problema.",
      },
      {
        type: "check",
        question: "Tu recall@10 es 0,95 pero las respuestas siguen siendo malas. ¿Qué conclusión sacas?",
        options: [
          "Que la búsqueda es el problema y hay que cambiar de base vectorial por una que traiga mejores fragmentos.",
          "Que la búsqueda trae lo necesario; el problema está después: cuántos fragmentos llegan al prompt, su orden o el modelo.",
          "Que recall@10 es una mala métrica para RAG y conviene reemplazarla por la cantidad de fragmentos.",
        ],
        answer: 1,
        explanation: "Con recall alto, la información está entre los candidatos. Hay que mirar si sobrevive al re-ranking y al recorte, y qué hace el modelo con ella. La métrica te ahorró buscar en el lugar equivocado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las métricas te dicen que algo falla; no siempre dónde. En la próxima lección vas a seguir una respuesta mala paso a paso por el pipeline hasta encontrar el punto exacto donde se perdió la información.",
      },
    ],
    keyTakeaways: [
      "Un set de evaluación con preguntas reales y sus fragmentos correctos convierte opiniones en números.",
      "Recall@k: cuánto de lo relevante encontraste. Precisión@k: cuánto de lo que trajiste es relevante.",
      "En la búsqueda importa sobre todo el recall; el re-ranking mejora la precisión de lo que se entrega.",
      "Evalúa la recuperación separada de la respuesta final para saber en qué mitad está el problema.",
    ],
    practice: ["rag-recall-y-precision"],
  },

  // ───────────────────────── 18 ─────────────────────────
  {
    slug: "rag-depurar-fallas-tipicas",
    title: "Fallas típicas y cómo depurarlas",
    summary: "Sigue una respuesta mala paso a paso por el pipeline: indexación, búsqueda, re-ranking, prompt y modelo, hasta encontrar dónde se perdió la información.",
    skillId: "rag",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "localizar en qué paso del pipeline se pierde la respuesta correcta y aplicar el arreglo que corresponde a ese paso.",
    blocks: [
      {
        type: "p",
        text: "Un usuario reporta: «Pregunté si puedo pagar la cuota en efectivo y el asistente dijo que no; en la web dice que sí». La reacción típica es cambiar el prompt. A veces funciona; muchas veces, no, porque el problema estaba en otro lado. Depurar un RAG es encontrar **en qué paso** se perdió la información.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como buscar una pérdida de agua en una cañería. No cambias todos los caños: abres las llaves de paso de a una, desde el tanque hasta la canilla, y te fijas dónde deja de llegar agua. En RAG, la información correcta tiene que llegar desde el documento hasta la respuesta.",
      },
      {
        type: "term",
        term: "Traza",
        definition: "el registro de todo lo que pasó en una consulta: pregunta, consulta reescrita, fragmentos recuperados con sus puntajes, prompt enviado y respuesta.",
      },
      { type: "h2", text: "La escalera de preguntas" },
      {
        type: "diagram",
        caption: "Revisa en este orden: el primer «no» te dice dónde está el problema.",
        layout: "flow",
        nodes: [
          { label: "¿Está indexado?", sub: "el doc y su versión actual" },
          { label: "¿El fragmento está entero?", sub: "sin cortes ni ruido" },
          { label: "¿Está en los candidatos?", sub: "top 40 de la búsqueda" },
          { label: "¿Llegó al prompt?", sub: "después del re-ranking" },
          { label: "¿El modelo lo usó?", sub: "respuesta y citas", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Para subir esa escalera necesitas trazas. Si solo guardas la pregunta y la respuesta, no puedes saber si el fragmento correcto estuvo en los candidatos. Guarda los ids y puntajes de cada etapa, respetando los permisos: las trazas contienen datos sensibles.",
      },
      {
        type: "check",
        question: "En la traza ves que el fragmento correcto estaba en el puesto 3 de la búsqueda, pero no aparece en el prompt. ¿Dónde está el problema?",
        options: [
          "En la indexación: el documento no está en el índice o se guardó sin embeddings.",
          "Entre la búsqueda y el prompt: el re-ranking o el recorte lo dejaron afuera.",
          "En el modelo: tuvo el fragmento disponible y decidió ignorarlo.",
        ],
        answer: 1,
        explanation: "Si estaba en los candidatos y no llegó al prompt, se perdió en el re-ranking o al recortar a los k finales. El modelo no puede ignorar algo que nunca recibió.",
      },
      { type: "h2", text: "Síntomas frecuentes y su arreglo" },
      {
        type: "compare",
        caption: "Fallas típicas, cómo se ven en la traza y qué hacer",
        columns: ["Cómo se ve", "Arreglo"],
        rows: [
          { label: "Documento viejo o borrado", values: ["Recupera la versión anterior", "Revisar la sincronización y el borrado por `docId`"] },
          { label: "Fragmento cortado o ruidoso", values: ["El dato está partido o mezclado con menús", "Mejorar extracción y fragmentación"] },
          { label: "Códigos o nombres no encontrados", values: ["El fragmento no está en los candidatos", "Búsqueda híbrida; revisar la reescritura"] },
          { label: "Correcto, pero en el puesto 12", values: ["Está en los candidatos, no en el prompt", "Re-ranking o más candidatos"] },
          { label: "Está en el prompt y el modelo no lo usa", values: ["Contexto correcto, respuesta mala", "Prompt, orden de fragmentos o menos ruido"] },
        ],
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Una traza mínima por consulta, para poder subir la escalera después",
        code: `await guardarTraza({
  consultaId,
  usuarioId, tenantId,
  pregunta,
  consultaReescrita,
  candidatos: candidatos.map((c) => ({ id: c.id, docId: c.docId, puntaje: c.score })),
  enviadosAlModelo: finales.map((c) => c.id),
  citasValidas, citasInventadas,
  modelo: MODELO_LLM, modeloEmbedding: MODELO_EMBEDDING,
  latenciaMs,
});`,
      },
      {
        type: "p",
        text: "Guardas ids y puntajes, no el texto completo, para que la traza sea liviana y no duplique datos sensibles. Con el `consultaId` puedes reconstruir todo desde el índice. Registrar los modelos usados es clave: muchas fallas aparecen justo después de cambiar uno.",
      },
      {
        type: "try",
        prompt: "Vuelve al caso del inicio: «¿puedo pagar la cuota en efectivo?» y el asistente dijo que no. En la traza ves que el fragmento recuperado en primer lugar dice «No se aceptan pagos en efectivo en sucursales» y otro, en el puesto 18, dice «Puedes pagar en efectivo en comercios adheridos». ¿Qué pasó y qué arreglarías?",
        answer: "La búsqueda trajo los dos, pero el más relevante quedó en el puesto 18 y no llegó al prompt; el modelo respondió bien con lo que recibió. Arreglos posibles: un re-ranker que entienda que la pregunta no menciona sucursales, anteponer títulos y secciones a los fragmentos para que el embedding distinga «sucursales» de «comercios adheridos», y agregar esta pregunta a tu set de evaluación para que no vuelva a pasar.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Cada falla real que depuras es una pregunta nueva para tu set de evaluación. Así tu examen crece con los casos que de verdad importan y evitas que un arreglo futuro reabra un problema ya resuelto.",
      },
      {
        type: "check",
        question: "Ayer cambiaste el modelo de embeddings y hoy la búsqueda devuelve resultados raros para casi todas las preguntas, sin errores en los logs. ¿Qué revisas primero?",
        options: [
          "Que todos los fragmentos se hayan reindexado con el modelo nuevo y que la consulta filtre por ese modelo.",
          "Que el prompt tenga las instrucciones de citas, porque sin ellas el modelo elige los fragmentos casi al azar.",
          "Que el re-ranker tenga suficientes candidatos, porque con el modelo nuevo llegan menos fragmentos.",
        ],
        answer: 0,
        explanation: "Comparar una pregunta embebida con el modelo nuevo contra fragmentos del modelo viejo da resultados casi al azar y sin errores. Es la primera sospecha cuando todo empeora de golpe después de un cambio de modelo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un RAG que responde bien también tiene que ser sostenible. En la próxima lección vas a ver qué partes cuestan dinero, en la indexación y en cada consulta, y cómo bajar la cuenta sin perder calidad.",
      },
    ],
    keyTakeaways: [
      "Depurar es encontrar en qué paso se perdió la información, no cambiar el prompt a ciegas.",
      "Sube la escalera en orden: indexado, fragmento entero, en candidatos, en el prompt, usado por el modelo.",
      "Guarda una traza por consulta con ids, puntajes, consulta reescrita y modelos usados.",
      "Cada falla real que depuras se suma a tu set de evaluación.",
    ],
  },

  // ───────────────────────── 19 ─────────────────────────
  {
    slug: "rag-costos-de-indexar-y-consultar",
    title: "Costos de indexar y consultar",
    summary: "Qué cuesta dinero en un RAG, en la indexación y en cada pregunta, y las palancas para bajar la cuenta sin perder calidad.",
    skillId: "rag",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "identificar qué partes de un RAG generan costos y elegir las palancas para reducirlos sin empeorar las respuestas.",
    blocks: [
      {
        type: "p",
        text: "El piloto del asistente fue un éxito con 50 empleados. Ahora lo quieren abrir a 20.000 clientes. Tu jefa pregunta: «¿cuánto nos va a costar por mes?». Para responder, tienes que saber qué partes cobran, cuáles se pagan una vez y cuáles en cada pregunta.",
      },
      {
        type: "term",
        term: "Costo fijo y costo variable",
        definition: "el fijo se paga aunque nadie use el sistema (servidores, almacenamiento); el variable crece con cada pregunta o cada documento procesado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. Armar la cocina y cargar la despensa se paga antes de abrir: es la indexación. Cada plato que sale consume ingredientes y tiempo del cocinero: es la consulta. Si tienes muchos clientes, lo que más pesa es el costo por plato, no la cocina.",
      },
      { type: "h2", text: "Dónde se va el dinero" },
      {
        type: "compare",
        caption: "Qué cuesta en cada fase (los precios concretos se consultan en la documentación de cada proveedor)",
        columns: ["Indexación", "Consulta (cada pregunta)"],
        rows: [
          { label: "Modelos", values: ["Embeddings de todos los fragmentos; frases de contexto si las generas", "Embedding de la pregunta, reescritura, re-ranker y el modelo que responde"] },
          { label: "Almacenamiento", values: ["Vectores, texto y metadatos", "—"] },
          { label: "Cómputo", values: ["Construir el índice", "Búsqueda y memoria del índice"] },
          { label: "Cuándo se repite", values: ["Al cambiar documentos o de modelo", "Siempre"] },
        ],
      },
      {
        type: "p",
        text: "En la mayoría de los sistemas con uso real, lo más caro es la generación: el modelo que responde cobra por los tokens que entran y los que salen, y los fragmentos que le pasas son buena parte de lo que entra. Los embeddings suelen ser mucho más baratos por token, aunque reindexar un corpus enorme no es gratis.",
      },
      {
        type: "check",
        question: "Tu asistente pasa 15 fragmentos largos al modelo en cada pregunta. ¿Qué cambio probablemente baje más el costo por pregunta?",
        options: [
          "Usar un modelo de embeddings más barato, ya que se llama en cada pregunta del usuario.",
          "Mejorar la selección (por ejemplo con re-ranking) para pasar 4 o 5 fragmentos en lugar de 15.",
          "Guardar los vectores en un disco más barato, porque el almacenamiento es lo que más se paga en RAG.",
        ],
        answer: 1,
        explanation: "Los tokens del contexto se pagan en cada pregunta y suelen ser la mayor parte de la cuenta. Pasar menos fragmentos, pero mejores, baja el costo y muchas veces mejora la respuesta.",
      },
      { type: "h2", text: "Las palancas" },
      {
        type: "list",
        items: [
          "**Menos contexto, mejor elegido:** re-ranking y un k final chico.",
          "**El modelo justo para cada paso:** uno chico para reescribir, el más capaz solo para responder.",
          "**Caché:** de embeddings de preguntas repetidas, de respuestas frecuentes (por usuario o con cuidado de permisos) y el caché de prompts del proveedor, si lo ofrece.",
          "**Indexar solo lo que cambió**, con el hash por documento.",
          "**Vectores más livianos:** menos dimensiones o menor precisión por número, si tu evaluación lo permite.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Estimar el costo mensual de la generación con los precios de tu proveedor como parámetros",
        code: `function costoMensualGeneracion(p: {
  preguntasPorMes: number;
  tokensEntradaPorPregunta: number; // instrucciones + fragmentos + pregunta
  tokensSalidaPorPregunta: number;
  precioEntradaPorMillon: number;   // de la página de precios del proveedor
  precioSalidaPorMillon: number;
}) {
  const entrada = (p.preguntasPorMes * p.tokensEntradaPorPregunta / 1e6) * p.precioEntradaPorMillon;
  const salida = (p.preguntasPorMes * p.tokensSalidaPorPregunta / 1e6) * p.precioSalidaPorMillon;
  return entrada + salida;
}`,
      },
      {
        type: "p",
        text: "Los precios no van escritos en el código porque cambian seguido: los tomas de la documentación vigente. Los tokens por pregunta los sacas de tus trazas, no de suposiciones. Con esta función puedes comparar escenarios, por ejemplo cuánto ahorras pasando de 15 a 5 fragmentos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Pon límites antes de abrir al público: tope de preguntas por usuario, alertas de gasto en el proveedor y un máximo de tokens por respuesta. Un bot que alguien usa en un bucle, o un error que reintenta sin fin, puede generar una factura enorme en horas.",
      },
      {
        type: "try",
        prompt: "Con tus trazas descubres que el 30 % de las preguntas son casi iguales («¿cuál es el horario de atención?»). Propón cómo aprovecharlo para bajar costos y qué riesgo tienes que cuidar.",
        answer: "Cachear la respuesta de preguntas frecuentes (por texto normalizado o por similitud de embedding) y servirla sin llamar al modelo. Riesgos: servir una respuesta vieja después de que cambió el documento, lo que se resuelve invalidando el caché al reindexar; y servirle a alguien una respuesta generada con documentos que no puede ver, lo que se resuelve con una clave de caché que incluya cliente y permisos.",
      },
      {
        type: "check",
        question: "Quieres cambiar a un modelo de embeddings nuevo. ¿Qué costo tienes que incluir en la decisión además del precio por token?",
        options: [
          "Ninguno: los embeddings son baratos, y el índice viejo sigue sirviendo con el modelo nuevo.",
          "Reindexar todos los documentos, convivir un tiempo con los dos índices y volver a evaluar la búsqueda.",
          "Pagar de nuevo las respuestas que el asistente ya dio, porque se recalculan con el modelo nuevo.",
        ],
        answer: 1,
        explanation: "Cambiar de modelo de embeddings obliga a recalcular todo el índice, y durante la migración suele haber doble almacenamiento. También necesitas tiempo para evaluar que el cambio mejora.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los modelos aceptan cada vez más texto de entrada, y algunos se preguntan si RAG sigue haciendo falta. En la próxima lección vas a comparar RAG, contexto largo y ajuste fino, y a decidir cuál usar en cada caso.",
      },
    ],
    keyTakeaways: [
      "La indexación se paga al cargar o cambiar documentos; la consulta, en cada pregunta.",
      "En uso real, lo más caro suele ser la generación, y los fragmentos son gran parte de lo que entra.",
      "Las palancas: menos contexto mejor elegido, el modelo justo para cada paso, caché e indexar solo lo que cambió.",
      "Estima con tus trazas y precios vigentes, y pon límites de gasto antes de abrir al público.",
    ],
  },

  // ───────────────────────── 20 ─────────────────────────
  {
    slug: "rag-vs-contexto-largo-vs-ajuste-fino",
    title: "RAG, contexto largo o ajuste fino",
    summary: "Cuándo conviene RAG, cuándo pasarle todo el documento al modelo y cuándo un ajuste fino. Cómo decidir según datos, costo, permisos y frescura.",
    skillId: "rag",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "elegir entre RAG, contexto largo y ajuste fino para un caso concreto y justificar la decisión.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo discute. Uno dice: «los modelos nuevos aceptan muchísimo texto, pasémosle todos los manuales y listo». Otra propone: «entrenemos un modelo con nuestros documentos, así los sabe de memoria». Tú armaste un RAG. ¿Quién tiene razón? Depende del caso, y vale la pena saber argumentarlo.",
      },
      {
        type: "term",
        term: "Ventana de contexto",
        definition: "la cantidad máxima de tokens que un modelo puede recibir en una sola llamada. Varía mucho según el modelo y se consulta en su documentación.",
      },
      {
        type: "term",
        term: "Ajuste fino (fine-tuning)",
        definition: "seguir entrenando un modelo con tus propios ejemplos para cambiar su comportamiento: su estilo, su formato o cómo resuelve cierta tarea.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en tres formas de preparar a un empleado nuevo. RAG: le das acceso al archivo y le enseñas a buscar. Contexto largo: le das la carpeta completa cada vez que le haces una pregunta. Ajuste fino: lo mandas a un curso para que aprenda cómo se trabaja en la empresa. El curso enseña el oficio, pero no le dice qué cambió en la política esta mañana.",
      },
      { type: "h2", text: "Qué resuelve cada uno" },
      {
        type: "compare",
        caption: "Tres estrategias frente a lo que suele importar en un producto",
        columns: ["RAG", "Contexto largo", "Ajuste fino"],
        rows: [
          { label: "Datos que cambian seguido", values: ["Muy bien: actualizas el índice", "Bien: mandas la versión actual", "Mal: hay que reentrenar"] },
          { label: "Muchos documentos", values: ["Muy bien", "Limitado por la ventana y el costo", "No es su propósito"] },
          { label: "Permisos por usuario", values: ["Sí, filtrando la búsqueda", "Solo si eliges qué mandar a cada uno", "No: lo aprendido lo ve todo usuario"] },
          { label: "Citar la fuente", values: ["Sí", "Sí, si pides citas", "No"] },
          { label: "Costo por pregunta", values: ["Bajo: pocos fragmentos", "Alto: mucho texto cada vez", "Bajo, pero con costo de entrenamiento"] },
          { label: "Enseñar estilo o formato", values: ["No", "Con ejemplos en el prompt", "Muy bien"] },
        ],
      },
      {
        type: "check",
        question: "Un estudio jurídico quiere un asistente que responda sobre sus 30.000 expedientes, cada abogado puede ver solo los de sus clientes y los expedientes cambian todos los días. ¿Qué estrategia es la base?",
        options: [
          "Ajuste fino con todos los expedientes.",
          "RAG con filtros por permisos.",
          "Pasarle todos los expedientes al modelo en cada pregunta.",
        ],
        answer: 1,
        explanation: "Muchos documentos, permisos por persona y cambios diarios son exactamente el terreno de RAG. Un ajuste fino mezclaría datos de todos los clientes en el modelo y quedaría viejo enseguida.",
      },
      { type: "h2", text: "Cuándo gana cada uno" },
      {
        type: "list",
        items: [
          "**Contexto largo:** cuando la tarea es sobre uno o pocos documentos completos, como resumir un contrato o comparar dos versiones, y hace falta razonar sobre el todo.",
          "**RAG:** cuando hay muchos documentos, cada pregunta necesita una parte chica, los datos cambian, hay permisos o necesitas citas.",
          "**Ajuste fino:** cuando quieres cambiar cómo responde el modelo (tono, formato, una tarea muy repetida), no qué sabe.",
        ],
      },
      {
        type: "p",
        text: "No son excluyentes. Un caso común: RAG para encontrar los tres documentos relevantes y, como las ventanas son grandes, pasarlos completos en vez de en fragmentos. Otro: un modelo ajustado para responder con el formato de la empresa, alimentado por RAG. Con contexto largo, recuerda que los modelos pueden aprovechar peor lo que queda en medio de mucho texto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error más frecuente es usar ajuste fino para «enseñarle los datos» al modelo. No es una forma confiable de sumar hechos: puede seguir inventando, no puede citar, no respeta permisos y hay que repetirlo cada vez que algo cambia. Para conocimiento, primero RAG.",
      },
      {
        type: "try",
        prompt: "Elige una estrategia (o combinación) para cada caso: a) resumir el informe anual de 120 páginas que sube un analista; b) un asistente de soporte para 5.000 artículos de ayuda; c) que todas las respuestas sigan el formato de ficha clínica de un hospital.",
        answer: "a) Contexto largo: es un documento, se necesita la vista completa y se usa una vez. b) RAG: muchos artículos, cada pregunta necesita poco, y cambian. c) Primero ejemplos e instrucciones en el prompt; si no alcanza y el volumen es grande, ajuste fino para el formato, combinado con RAG para los datos del paciente con permisos estrictos.",
      },
      {
        type: "check",
        question: "Una empresa de software quiere que su asistente responda siempre en un formato JSON con campos muy específicos, y los ejemplos en el prompt no alcanzan. ¿Qué tiene más sentido evaluar?",
        options: [
          "Más fragmentos en el RAG, para que el modelo vea más ejemplos del formato en el contexto.",
          "Primero la salida estructurada del proveedor y, si no alcanza, un ajuste fino para el formato.",
          "Pasar toda la documentación del formato en el contexto, así el modelo tiene cada campo a mano.",
        ],
        answer: 1,
        explanation: "Es un problema de comportamiento, no de conocimiento. Muchos proveedores permiten exigir un esquema de salida, que es lo más simple; el ajuste fino es la opción para formatos o tareas que eso no cubre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes todas las piezas y sabes cuándo usarlas. En la última lección vas a juntarlas en el diseño completo de un asistente real, listo para producción, con una lista de control para tu propio proyecto.",
      },
    ],
    keyTakeaways: [
      "RAG brilla con muchos documentos, datos que cambian, permisos por usuario y necesidad de citas.",
      "El contexto largo sirve para razonar sobre pocos documentos completos, a mayor costo por pregunta.",
      "El ajuste fino cambia cómo responde el modelo, no es una forma confiable de enseñarle datos.",
      "Las estrategias se combinan: RAG para elegir qué mandar, contexto largo para mandarlo completo.",
    ],
  },

  // ───────────────────────── 21 ─────────────────────────
  {
    slug: "rag-arquitectura-de-un-asistente-completo",
    title: "La arquitectura de un asistente completo",
    summary: "Junta todo en el diseño de un asistente real con RAG: ingesta, búsqueda híbrida, permisos, re-ranking, citas, trazas, evaluación y costos.",
    skillId: "rag",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "diseñar de punta a punta un asistente con RAG listo para producción y revisarlo con una lista de control.",
    blocks: [
      {
        type: "p",
        text: "Una fintech de la región te encarga un asistente para su equipo de atención al cliente. Hay 8.000 artículos de ayuda, políticas internas por país (Argentina, Chile, México) y manuales que solo ve el área de fraudes. Las políticas cambian cada semana y quieren lanzarlo en un mes. Vas a diseñarlo con todo lo que aprendiste.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Diseñar un sistema así es como planificar una cocina profesional: no basta con tener buenos ingredientes. Necesitas proveedores confiables (ingesta), una despensa ordenada (índice), cocineros con roles claros (búsqueda, re-ranking, modelo), control de calidad (evaluación) y una caja que no se descontrole (costos).",
      },
      { type: "h2", text: "El diseño completo" },
      {
        type: "diagram",
        caption: "Las piezas del asistente. La ingesta corre aparte; la consulta pasa por la API con la identidad del usuario.",
        layout: "nested",
        root: {
          label: "Asistente de atención",
          children: [
            {
              label: "Ingesta (en segundo plano)",
              sub: "cola + trabajadores",
              children: [
                { label: "Extraer y limpiar", sub: "ayuda, políticas, manuales" },
                { label: "Fragmentar + metadatos", sub: "país, área, docId, hash" },
              ],
            },
            {
              label: "Postgres + pgvector",
              sub: "texto, vectores, permisos",
              highlight: true,
            },
            {
              label: "API de consulta",
              sub: "con la sesión del usuario",
              children: [
                { label: "Reescribir + híbrida", sub: "filtrada por país y área" },
                { label: "Re-ranking", sub: "40 → 5" },
                { label: "Modelo + citas", sub: "verificadas en código" },
              ],
            },
            { label: "Trazas y evaluación", sub: "recall@k, costos, fallas" },
          ],
        },
      },
      {
        type: "p",
        text: "Cada fragmento lleva país, área autorizada, `docId`, fecha, hash y modelo de embeddings. La API toma el país y el área de la sesión del agente, nunca del navegador, y filtra con eso las dos búsquedas. La ingesta corre en una cola aparte, así una carga grande de documentos no hace lenta la atención.",
      },
      {
        type: "check",
        question: "Un agente de Chile pregunta por el plazo para desconocer un cargo. El índice tiene políticas de los tres países con plazos distintos. ¿Qué garantiza que reciba la de Chile?",
        options: [
          "Pedirle al modelo en el prompt que responda siempre con la política de Chile cuando el agente sea de allí.",
          "El filtro por país en la búsqueda, tomado de la sesión del agente, y el país en el título del fragmento.",
          "Que el agente escriba «Chile» en su pregunta, así la búsqueda semántica prioriza esa política.",
        ],
        answer: 1,
        explanation: "Si solo recuperas fragmentos de Chile, el modelo no puede confundirse con los otros países. Depender del prompt o de que el agente escriba el país deja la respuesta librada al azar.",
      },
      { type: "h2", text: "Lo que vas a medir desde el día uno" },
      {
        type: "list",
        items: [
          "**Calidad de búsqueda:** recall@k con un set de preguntas reales por país, corrido en cada cambio.",
          "**Citas:** proporción de respuestas sin citas o con citas inventadas.",
          "**«No lo encontré»:** cuántas veces pasa y sobre qué temas: te muestra qué documentos faltan.",
          "**Latencia y costo por pregunta**, desglosados por etapa.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        caption: "La consulta completa, con cada pieza que construiste en la ruta",
        code: `async function responder(sesion: Sesion, historial: Mensaje[], pregunta: string) {
  const filtros = { tenantId: sesion.empresa, pais: sesion.pais, grupos: sesion.grupos };
  const consulta = await consultaAutonoma(historial, pregunta);
  const candidatos = await busquedaHibrida(consulta, filtros, 40);
  const finales = await reRankearYCortar(consulta, candidatos, 5);
  if (finales.length === 0) return { texto: "No encontré información sobre eso.", fuentes: [] };

  const respuesta = await generar(armarPrompt(pregunta, finales, historial));
  const citas = verificarCitas(respuesta, mapaPorId(finales));
  await guardarTraza({ sesion, pregunta, consulta, candidatos, finales, citas });
  return { texto: respuesta, fuentes: citas.fuentes, revisar: citas.inventadas.length > 0 };
}`,
      },
      {
        type: "p",
        text: "Los filtros salen de la sesión. Se reescribe la consulta, se busca en forma híbrida y filtrada, se reordena y se corta. Si no queda nada relevante, se responde honestamente sin llamar al modelo, lo que además ahorra dinero. Al final se verifican las citas, se guarda la traza y se marca para revisión cualquier respuesta con citas inventadas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Lánzalo primero para un grupo chico de agentes, con un botón de «esta respuesta está mal». Ese botón, unido a las trazas, es tu mejor fuente de casos para el set de evaluación. Y deja claro en la interfaz que el asistente puede equivocarse y que las fuentes están para comprobarlo.",
      },
      {
        type: "try",
        prompt: "Arma tu lista de control de 6 puntos para revisar antes de poner en producción cualquier RAG, usando lo que viste en la ruta.",
        answer: "Una posible: 1) permisos y cliente filtrados en todas las búsquedas, tomados de la sesión, con tests de aislamiento; 2) ingesta que actualiza y borra por `docId`, con hash y modelo guardados; 3) búsqueda híbrida y, si la evaluación lo justifica, re-ranking; 4) prompt que permite «no lo sé» y trata el contexto como datos; 5) citas verificadas en código; 6) trazas, set de evaluación, límites de gasto y alertas.",
      },
      {
        type: "check",
        question: "A las dos semanas, la métrica de «no lo encontré» se dispara en preguntas sobre un producto nuevo. ¿Qué es lo más probable y qué haces?",
        options: [
          "El modelo empeoró con el tiempo: hay que cambiarlo por uno más grande que conozca el producto nuevo.",
          "Faltan documentos del producto en el índice o no se sincronizan; revisas la ingesta y sumas esas preguntas a la evaluación.",
          "Los usuarios preguntan mal sobre el producto nuevo: hay que capacitarlos y darles ejemplos de preguntas.",
        ],
        answer: 1,
        explanation: "Un aumento de «no lo encontré» concentrado en un tema casi siempre indica un hueco en los datos. Es el sistema funcionando bien: no inventa y te avisa qué falta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta de RAG. El siguiente paso natural es *Agentes de IA*, donde la búsqueda pasa a ser una herramienta que el modelo decide cuándo usar, y *Evals, seguridad y LLMOps*, donde vas a evaluar las respuestas completas y defender tu sistema en producción.",
      },
    ],
    keyTakeaways: [
      "Un asistente real combina ingesta en segundo plano, índice con permisos, búsqueda híbrida, re-ranking, citas y trazas.",
      "Los filtros salen siempre de la sesión del usuario y se aplican en todas las búsquedas.",
      "Si no hay contexto relevante, responde con honestidad sin llamar al modelo.",
      "Mide desde el día uno: recall@k, citas, «no lo encontré», latencia y costo por pregunta.",
    ],
  },
];

export default lessons;
